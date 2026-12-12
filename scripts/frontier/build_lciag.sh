#!/bin/bash
#SBATCH -J pads27-buildAG
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 1
#SBATCH -t 00:45:00
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/buildAG_%j.out
# NOT YET VERIFIED. A second runtime and Charades build whose only difference
# from the paper's is LCI's start-up exchange (Ritvik, 2026-12-12; results
# section 315's follow-up): LCI pads27-psm2-allgather (cfa1ba3) = the paper's
# 82ff447 + a cherry-pick of upstream 0674802 "Use allgather for OFI bootstrap"
# (the same patch-id). Each process then publishes one PMI key, not one per
# peer. Every other commit is the paper's (Charm++ 9d6a55780, Reconverse
# 75719d5, Charades r6 9f7480a, htram 978e065), in clean clones beside the
# paper's trees, which this script does not touch:
#   $P/lci-pads27-ag  $P/charm-pads-ag  $P/charades-r6-ag  $P/htram-ag
# The steps are build_stageA.sh's runtime and charades steps with these paths
# (htram has its own clone because Charades' make writes htram's generated
# .decl.h/.def.h into it). Logs go to $L with an "_ag" suffix.
# Usage (from the repository root): sbatch scripts/frontier/build_lciag.sh
set -u
P=/ccs/proj/csc710/$USER/pads27
L=/lustre/orion/csc710/proj-shared/$USER/pads27/logs
LCI=$P/lci-pads27-ag CH=$P/charm-pads-ag C=$P/charades-r6-ag H=$P/htram-ag
RT=$CH/reconverse-linux-x86_64
NCPU=32
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) echo "refusing to build on a login node"; exit 1 ;; esac
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
export CC=gcc CXX=g++
log "node $(hostname -s); $(gcc --version | head -1); $(cmake --version | head -1); $(python3 --version)"
[ "$(gcc -dumpversion | cut -d. -f1)" = 13 ] || { log "gcc is not 13: stopping"; exit 1; }
want() { case "$(git -C $1 rev-parse HEAD)" in $2*) ;; *) log "$1 is not at $2: stopping"; exit 1 ;; esac; log "$(printf '%-40s' $1) $(git -C $1 log --oneline -1 | cut -c1-60)"; }
want $LCI cfa1ba3; want $CH 9d6a557; want $CH/contrib/reconverse 75719d5; want $C 9f7480a; want $H 978e065
[ -e $RT ] && { log "$RT exists: stopping (build into a fresh tree only)"; exit 1; }

# ---- runtime (build_stageA.sh's step, LCI from $LCI)
log "runtime: ./build (production, LCI from $LCI, ofi backend only)"
( cd $CH && ./build charm++ reconverse-linux-x86_64 --with-production -j$NCPU \
    "--with-cmake-args=-DFETCHCONTENT_SOURCE_DIR_LCI=$LCI -DLCI_NETWORK_BACKENDS=ofi -DHWLOC_ROOT_DIR=$OLCF_HWLOC_ROOT" \
    > $L/runtime_build_ag.log 2>&1 )
log "runtime build rc=$?; $(tail -1 $L/runtime_build_ag.log)"
grep -E "^(RECONVERSE_ENABLE_CPU_AFFINITY|LCI_NETWORK_BACKENDS|CMAKE_BUILD_TYPE|HWLOC_ROOT_DIR|HWLOC_INCLUDE_DIR|CMAKE_CXX_COMPILER|FETCHCONTENT_SOURCE_DIR_LCI)[:=]" $RT/CMakeCache.txt
[ -x $RT/bin/charmc ] || { log "no charmc: stopping"; exit 1; }
grep -q "^RECONVERSE_ENABLE_CPU_AFFINITY:BOOL=ON" $RT/CMakeCache.txt || { log "CPU affinity compiled out: stopping"; exit 1; }
for f in $(ls $RT/lib/liblci*.so* $RT/lib/libreconverse*.so* 2>/dev/null | head -4); do
  log "$f: $(ldd $f | grep -E 'fabric|pmi|hwloc' | awk '{print $3}' | tr '\n' ' ')"
done
# the new exchange must be in the library: lci::bootstrap::allgather, called from the ofi backend
n=$(nm -C $(ls $RT/lib/liblci*.so* | head -1) 2>/dev/null | grep -c "lci::bootstrap::allgather")
log "lci::bootstrap::allgather symbols in liblci: $n"
[ "$n" -ge 1 ] || { log "the allgather bootstrap is not in liblci: stopping"; exit 1; }

# ---- Charades (build_stageA.sh's step, against $RT and $H)
sed -e "s#^CHARADES_SRC *=.*#CHARADES_SRC  = $C/src#" -e "s#^CHARM_DIR *=.*#CHARM_DIR = $RT#" \
    -e "s#^CFLAGS = -O3\$#CFLAGS = -O3 -DNDEBUG#" \
    -e "s#^\#HTRAM_DIR *=.*#HTRAM_DIR = $H#" $C/src/config.mk.template > $C/src/config.mk
printf 'HTRAM_FLAGS = -DPDES -DBUCKETS_BY_DEST -DPDES_PAYLOAD_BYTES=24 -DNDEBUG\n' >> $C/src/config.mk
grep -E "^(CHARADES_SRC|CHARM_DIR|HTRAM_DIR|HTRAM_FLAGS|CFLAGS =)" $C/src/config.mk
grep -q "^CFLAGS = -O3 -DNDEBUG$" $C/src/config.mk || { log "config.mk lacks CFLAGS = -O3 -DNDEBUG"; exit 1; }
grep -q "^HTRAM_DIR = $H$" $C/src/config.mk || { log "config.mk lacks HTRAM_DIR"; exit 1; }
( cd $C/src && (make -j16 > $L/charades_src_ag.log 2>&1 || make -j1 >> $L/charades_src_ag.log 2>&1) ) || { log "charades src FAILED"; tail -15 $L/charades_src_ag.log; exit 1; }
for m in phold/simple dragonfly; do
  ( cd $C/models/$m && (make -j8 > $L/charades_${m//\//_}_ag.log 2>&1 || make -j1 >> $L/charades_${m//\//_}_ag.log 2>&1) ) \
    || { log "charades $m FAILED"; tail -15 $L/charades_${m//\//_}_ag.log; exit 1; }
done
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  printf '%-60s %s; reach-buckets %s; spare list %s; agg-pp-local %s; links %s: %s\n' $b "$([ -x $b ] && echo built || echo MISSING)" \
    $(strings $b 2>/dev/null | grep -c ctl-reach-buckets) $(strings $b 2>/dev/null | grep -c "PER-PE WITH A SHARED SPARE LIST") \
    $(strings $b 2>/dev/null | grep -c agg-pp-local) "$RT" $(ldd $b 2>/dev/null | grep -c "$RT")
  [ -x $b ] && ldd $b | grep -q "$RT" && ! ldd $b | grep -q "$P/charm-pads/" || { log "$b missing or linked to the paper's runtime: stopping"; exit 1; }
done
# the same strings counts as the paper's binaries (the same source and flags)
for m in phold/simple/phold dragonfly/dragonfly; do
  a=$(strings $P/charades-r6/models/$m | grep -cE "ctl-reach-buckets|PER-PE WITH A SHARED SPARE LIST|agg-pp-local") b=$(strings $C/models/$m | grep -cE "ctl-reach-buckets|PER-PE WITH A SHARED SPARE LIST|agg-pp-local")
  log "$m feature strings: paper's $a, this build's $b"; [ "$a" = "$b" ] || { log "feature strings differ: stopping"; exit 1; }
done
log "BUILD_LCIAG DONE"
