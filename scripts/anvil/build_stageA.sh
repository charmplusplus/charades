#!/bin/bash -l
#SBATCH -J pads27-build
#SBATCH -A asc050025
#SBATCH -p shared
#SBATCH -N 1 -n 1 -c 64
#SBATCH -t 02:00:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/build_%j.out
# NOT YET VERIFIED. Job 22609967 (2026-12-08) failed in the runtime step:
# LCI's vendored ucx sets C_STANDARD 17, which needs CMake >= 3.21, and
# Anvil's only module is cmake/3.20.0. Fix: a user-level pip CMake,
#   module load python/3.9.5; python3 -m pip install --user "cmake==3.28.*"
# (done for x-rrao 2026-12-08, 3.28.4 in ~/.local/bin), put first on PATH
# below. See MACHINES.md, sections 3 and 6.3.
# Stage A builds on Anvil (MACHINES.md, sections 4 and 6.3): the paper's
# runtime (Charm++ 9d6a55780, Reconverse 75719d5, LCI 82ff447), Charades r6
# (9f7480a, htram 978e065), ROSS pads27 (mvapich2) and Devastator pads27
# (GASNet ibv conduit), all with gcc 11.2.0, on one compute node.
# The sources are cloned beforehand into $P (clone_stageA.sh).
# Usage: sbatch build_stageA.sh [steps]   steps: any of runtime charades ross deva
#   (default: all four, in that order; a later step needs the runtime only).
# Devastator layouts: DEVA_LAYOUTS (procs:workers per binary; default the
# gate's 2 x 63 per node at 1 and 2 nodes).
set -u
P=/anvil/scratch/x-rrao/pads27
STEPS=${*:-runtime charades ross deva}
DEVA_LAYOUTS=${DEVA_LAYOUTS:-"2:63 4:63"}
NCPU=${SLURM_CPUS_PER_TASK:-16}
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) echo "refusing to build on a login node"; exit 1 ;; esac
module purge >/dev/null 2>&1
module load modtree/cpu gcc/11.2.0 python/3.9.5 hwloc numactl >/dev/null 2>&1
export PATH=$HOME/.local/bin:$PATH   # pip CMake 3.28 (LCI needs >= 3.21)
cmake --version | head -1 | awk '{split($3,v,"."); exit !(v[1]>3 || (v[1]==3 && v[2]>=21))}' \
  || { echo "cmake $(cmake --version | head -1) is older than 3.21: install the pip cmake (see the header)"; exit 1; }
log "node $(hostname -s); steps: $STEPS; $(gcc --version | head -1); $(cmake --version | head -1); $(python3 --version)"
for d in charm-pads charm-pads/contrib/reconverse lci-pads27 htram charades-r6 devastator-src ROSS; do
  log "$(printf '%-30s' $d) $(git -C $P/$d log --oneline -1 | cut -c1-60)"
done
RT=$P/charm-pads/reconverse-linux-x86_64

for step in $STEPS; do
case $step in
runtime)
  # charm's ./build refuses an existing build directory, and with --force it
  # empties it (rm -rf): move a failed tree aside by hand instead.
  [ -e $RT ] && { log "$RT exists: move it aside (mv) before rebuilding"; exit 1; }
  log "runtime: ./build (production, LCI from $P/lci-pads27)"
  ( cd $P/charm-pads && ./build charm++ reconverse-linux-x86_64 --with-production -j$NCPU \
      "--with-cmake-args=-DFETCHCONTENT_SOURCE_DIR_LCI=$P/lci-pads27" > $P/logs/runtime_build.log 2>&1 )
  log "runtime build rc=$?; $(tail -1 $P/logs/runtime_build.log)"
  grep -E "^(RECONVERSE_ENABLE_CPU_AFFINITY|LCI_NETWORK_BACKENDS|CMAKE_BUILD_TYPE|LCI_USE_REG_CACHE|HWLOC_INCLUDE_DIR)[:=]" $RT/CMakeCache.txt
  [ -x $RT/bin/charmc ] || { log "no charmc: stopping"; exit 1; }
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
  ( cd $C/src && (make -j16 > $P/logs/charades_src.log 2>&1 || make -j1 >> $P/logs/charades_src.log 2>&1) ) || { log "charades src FAILED"; tail -15 $P/logs/charades_src.log; exit 1; }
  for m in phold/simple dragonfly traffic; do
    ( cd $C/models/$m && (make -j8 > $P/logs/charades_${m//\//_}.log 2>&1 || make -j1 >> $P/logs/charades_${m//\//_}.log 2>&1) ) \
      || { log "charades $m FAILED"; tail -15 $P/logs/charades_${m//\//_}.log; }
  done
  for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $C/models/traffic/traffic; do
    printf '%-60s %s; reach-buckets %s; spare list %s; agg-pp-local %s; runtime %s\n' $b "$([ -x $b ] && echo built || echo MISSING)" \
      $(strings $b 2>/dev/null | grep -c ctl-reach-buckets) $(strings $b 2>/dev/null | grep -c "PER-PE WITH A SHARED SPARE LIST") \
      $(strings $b 2>/dev/null | grep -c agg-pp-local) $(ldd $b 2>/dev/null | grep -c "$RT")
  done
  ;;
ross)
  module swap openmpi mvapich2/2.3.6 >/dev/null 2>&1 || module load mvapich2/2.3.6 >/dev/null 2>&1
  log "ross: $(module -t list 2>&1 | grep -E 'mvapich|openmpi' | tr '\n' ' ')"
  ( cd $P/ROSS && rm -rf build && cmake -S . -B build -DROSS_BUILD_MODELS=ON -DCMAKE_BUILD_TYPE=Release > $P/logs/ross_cmake.log 2>&1 \
      && cmake --build build -j16 > $P/logs/ross_build.log 2>&1 )
  log "ross build rc=$?"; tail -2 $P/logs/ross_build.log
  ls -la $P/ROSS/build/models/*/phold-gauss $P/ROSS/build/models/*/dragonfly $P/ROSS/build/models/*/traffic 2>&1 | awk '{print $NF}'
  module swap mvapich2 openmpi/4.0.6 >/dev/null 2>&1
  ;;
deva)
  D=$P/deva; mkdir -p $D
  [ -e $D/devastator ] || ln -s $P/devastator-src $D/devastator
  [ -e $D/downloads ] || ln -s $P/downloads $D/downloads
  log "devastator: ibv conduit, layouts $DEVA_LAYOUTS"
  D=$D SKIP_MODULES=1 PAR=0 STOCK=0 BENCHES="phold-gauss dragonfly" LAYOUTS="$DEVA_LAYOUTS" \
    PYTHON_FOR_BRUTAL=$(command -v python3) BUILD_ROOT=/tmp/deva_build_$USER \
    bash $P/devastator-src/stampede3/build_stampede3.sh ibv
  tail -6 $D/logs/build-summary.txt
  ;;
*) log "unknown step $step" ;;
esac
done
log "BUILD_STAGEA DONE"
