#!/bin/bash
#SBATCH -J pads27-build
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 1
#SBATCH -t 01:00:00
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/build_%j.out
# Verified 2026-12-08: job 6119842 built every step (results section 287).
# Stage A builds on Frontier (MACHINES.md, sections 4 and 7.3): the paper's
# runtime (Charm++ 9d6a55780, Reconverse 75719d5, LCI 82ff447 with only its
# ofi backend), Charades r6 (9f7480a, htram 978e065), ROSS pads27 (cray-mpich)
# and Devastator pads27 (GASNet ofi conduit, cxi provider, Cray PMI), all with
# gcc 13 (gcc-native/13.2), on one compute node.
# The sources are cloned beforehand into $P (clone_stageA.sh); builds stay in
# $P (project home), logs go to Lustre ($L).
# Usage: sbatch build_stageA.sh [steps]   steps: any of runtime charades ross deva
#   (default: all four, in that order; a later step needs the runtime only).
# Devastator layouts: DEVA_LAYOUTS (procs:workers per binary; sbatch --export is
# not used, so a wrapper sets it: build_stageC.sh). Default: 2 nodes at 8 x 7
# and at 4 x 14. DEVA_LOG names the Devastator step's log (default deva_build.log).
set -u
P=/ccs/proj/csc710/$USER/pads27
L=/lustre/orion/csc710/proj-shared/$USER/pads27/logs
STEPS=${*:-runtime charades ross deva}
DEVA_LAYOUTS=${DEVA_LAYOUTS:-"16:7 8:14"}
DEVA_LOG=${DEVA_LOG:-deva_build.log}
NCPU=32
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) echo "refusing to build on a login node"; exit 1 ;; esac
mkdir -p $L
# `module` is not defined in batch shells; never pipe a module command (the
# pipe runs it in a subshell and the load is lost)
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
# /usr/bin/c++ is gcc 7.5: name the compilers, or CMake picks it
export CC=gcc CXX=g++
log "node $(hostname -s); steps: $STEPS; $(gcc --version | head -1); $(cmake --version | head -1); $(python3 --version)"
log "modules: $(module -t list 2>&1 | tr '\n' ' ')"
[ "$(gcc -dumpversion | cut -d. -f1)" = 13 ] || { log "gcc is not 13: stopping"; exit 1; }
case "$(python3 --version)" in "Python 3.10."*) ;; *) log "python3 is not 3.10: stopping"; exit 1 ;; esac
for d in charm-pads charm-pads/contrib/reconverse lci-pads27 htram charades-r6 devastator-src ROSS; do
  log "$(printf '%-30s' $d) $(git -C $P/$d log --oneline -1 | cut -c1-60)"
done
RT=$P/charm-pads/reconverse-linux-x86_64

for step in $STEPS; do
case $step in
runtime)
  # Every -D in one --with-cmake-args: a bare -D on the build line becomes a
  # compiler flag
  log "runtime: ./build (production, LCI from $P/lci-pads27, ofi backend only)"
  ( cd $P/charm-pads && ./build charm++ reconverse-linux-x86_64 --with-production -j$NCPU \
      "--with-cmake-args=-DFETCHCONTENT_SOURCE_DIR_LCI=$P/lci-pads27 -DLCI_NETWORK_BACKENDS=ofi -DHWLOC_ROOT_DIR=$OLCF_HWLOC_ROOT" \
      > $L/runtime_build.log 2>&1 )
  log "runtime build rc=$?; $(tail -1 $L/runtime_build.log)"
  grep -E "^(RECONVERSE_ENABLE_CPU_AFFINITY|LCI_NETWORK_BACKENDS|CMAKE_BUILD_TYPE|HWLOC_ROOT_DIR|HWLOC_INCLUDE_DIR|CMAKE_CXX_COMPILER)[:=]" $RT/CMakeCache.txt
  [ -x $RT/bin/charmc ] || { log "no charmc: stopping"; exit 1; }
  grep -q "^RECONVERSE_ENABLE_CPU_AFFINITY:BOOL=ON" $RT/CMakeCache.txt || { log "CPU affinity compiled out: stopping"; exit 1; }
  for f in $(ls $RT/lib/liblci*.so* $RT/lib/libreconverse*.so* 2>/dev/null | head -4); do
    log "$f: $(ldd $f | grep -E 'fabric|pmi|hwloc' | awk '{print $3}' | tr '\n' ' ')"
  done
  ;;
charades)
  C=$P/charades-r6
  # config.mk: the template with this tree's paths and the flags of the
  # paper's charades-r6/src/config.mk on Stampede3 (read 2026-12-08):
  # CFLAGS = -O3 -DNDEBUG; HTRAM_FLAGS = -DPDES -DBUCKETS_BY_DEST
  # -DPDES_PAYLOAD_BYTES=24 -DNDEBUG (no PDES_TIMED).
  sed -e "s#^CHARADES_SRC *=.*#CHARADES_SRC  = $C/src#" -e "s#^CHARM_DIR *=.*#CHARM_DIR = $RT#" \
      -e "s#^CFLAGS = -O3\$#CFLAGS = -O3 -DNDEBUG#" \
      -e "s#^\#HTRAM_DIR *=.*#HTRAM_DIR = $P/htram#" $C/src/config.mk.template > $C/src/config.mk
  printf 'HTRAM_FLAGS = -DPDES -DBUCKETS_BY_DEST -DPDES_PAYLOAD_BYTES=24 -DNDEBUG\n' >> $C/src/config.mk
  grep -E "^(CHARADES_SRC|CHARM_DIR|HTRAM_DIR|HTRAM_FLAGS|CFLAGS =)" $C/src/config.mk
  grep -q "^CFLAGS = -O3 -DNDEBUG$" $C/src/config.mk || { log "config.mk lacks CFLAGS = -O3 -DNDEBUG"; exit 1; }
  grep -q "^HTRAM_DIR = $P/htram$" $C/src/config.mk || { log "config.mk lacks HTRAM_DIR"; exit 1; }
  ( cd $C/src && (make -j16 > $L/charades_src.log 2>&1 || make -j1 >> $L/charades_src.log 2>&1) ) || { log "charades src FAILED"; tail -15 $L/charades_src.log; exit 1; }
  for m in phold/simple dragonfly traffic; do
    ( cd $C/models/$m && (make -j8 > $L/charades_${m//\//_}.log 2>&1 || make -j1 >> $L/charades_${m//\//_}.log 2>&1) ) \
      || { log "charades $m FAILED"; tail -15 $L/charades_${m//\//_}.log; }
  done
  for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $C/models/traffic/traffic; do
    printf '%-60s %s; reach-buckets %s; spare list %s; agg-pp-local %s; runtime %s\n' $b "$([ -x $b ] && echo built || echo MISSING)" \
      $(strings $b 2>/dev/null | grep -c ctl-reach-buckets) $(strings $b 2>/dev/null | grep -c "PER-PE WITH A SHARED SPARE LIST") \
      $(strings $b 2>/dev/null | grep -c agg-pp-local) $(ldd $b 2>/dev/null | grep -c "$RT")
  done
  ;;
ross)
  # cray-mpich (PrgEnv-gnu); CMake's FindMPI finds it through its mpicc. The
  # compilers stay gcc/g++ (never CC=mpicc)
  log "ross: $(module -t list 2>&1 | grep -E 'mpich' | tr '\n' ' ')"
  ( cd $P/ROSS && rm -rf build && cmake -S . -B build -DROSS_BUILD_MODELS=ON -DCMAKE_BUILD_TYPE=Release > $L/ross_cmake.log 2>&1 \
      && cmake --build build -j16 > $L/ross_build.log 2>&1 )
  log "ross build rc=$?"; tail -2 $L/ross_build.log
  grep -E "^MPI_C_(LIB_NAMES|COMPILER|HEADER_DIR)" $P/ROSS/build/CMakeCache.txt
  for b in $(ls $P/ROSS/build/models/*/phold-gauss $P/ROSS/build/models/*/dragonfly $P/ROSS/build/models/*/traffic 2>/dev/null); do
    log "$b: $(ldd $b | grep -E 'mpi' | awk '{print $3}' | tr '\n' ' ')"
  done
  ;;
deva)
  # The fork's stampede3/build_stampede3.sh has no cxi conduit, so its
  # brutal calls are repeated here: GASNet's ofi conduit, provider cxi (the
  # fork's own default, written for Perlmutter), spawned through Cray PMI
  # (GASNet picks --with-pmi-version=cray on HPE Cray EX), no MPI.
  # Devastator's build tool needs Python 3.9 or 3.10 (cray-python/3.10.10).
  # Compute nodes reach the internet only through OLCF's proxy; nothing
  # should be downloaded (GASNet is the local tarball, jemalloc is off).
  export http_proxy=http://proxy.ccs.ornl.gov:3128/ https_proxy=http://proxy.ccs.ornl.gov:3128/ no_proxy='localhost,127.0.0.0/8,*.ccs.ornl.gov'
  D=$P/deva; tag=ofi-cxi; mkdir -p $D/bin/$tag
  tree=/tmp/deva_build_$USER/$tag; rm -rf $tree; mkdir -p $tree
  rsync -a --exclude .brutal $P/devastator-src/ $tree/devastator/ || { log "copy FAILED"; exit 1; }
  log "devastator: $tag, layouts $DEVA_LAYOUTS, tree $tree"
  (
    cd $tree/devastator || exit 1
    export BRUTAL_THREADS=$NCPU
    export DEVA_GASNET=$P/downloads/GASNet-2025.8.0.tar.gz DEVA_GASNET_CONDUIT=ofi
    export DEVA_GASNET_CONFIGURE_FLAGS="--disable-parsync --disable-mpi --without-mpicc --disable-ucx --enable-pmi --enable-ofi --with-ofi-home=/opt/cray/libfabric/2.3.1 --with-ofi-provider=cxi --with-ofi-spawner=pmi --disable-ibv --disable-udp"
    echo "DEVA_GASNET_CONFIGURE_FLAGS=$DEVA_GASNET_CONFIGURE_FLAGS"
    set +u   # sourceme and brutal() read unset variables
    . ./sourceme
    for lw in $DEVA_LAYOUTS; do
      p=${lw%%:*} w=${lw##*:}
      for bench in phold-gauss dragonfly; do
        echo "--- $bench procs=$p workers=$w"
        out=$(brutal world=gasnet procs=$p workers=$w exe bench/$bench.cxx) && e=$(printf '%s\n' "$out" | tail -n 1)
        if [ -n "${e:-}" ] && [ -x "$e" ]; then
          cp "$e" $D/bin/$tag/$bench-p${p}w$w && echo "OK   $tag $bench p${p}w$w $D/bin/$tag/$bench-p${p}w$w"
          ldd $D/bin/$tag/$bench-p${p}w$w | grep -E "fabric|pmi" || true
        else
          echo "FAIL $tag $bench p${p}w$w"; printf '%s\n' "$out" | tail -20
          [ $bench = phold-gauss ] && exit 1   # GASNet's configure or build failed
        fi
        e=
      done
    done
    # GASNet's configure result: the PMI it found
    grep -h -E "PMI spawner|pmi-version|PMI_SPAWNER_LIBS" $(find .brutal -name config.log -path '*gasnet-build*' | head -1) 2>/dev/null | head -5
  ) > $L/$DEVA_LOG 2>&1
  log "devastator build rc=$?"; grep -E "^(OK|FAIL)" $L/$DEVA_LOG
  ;;
*) log "unknown step $step" ;;
esac
done
log "BUILD_STAGEA DONE"
