#!/bin/bash
#SBATCH -J htram-ab
#SBATCH -p skx-dev
#SBATCH -N 2
#SBATCH -n 2
#SBATCH -t 00:50:00
#SBATCH -A TG-ASC050039N
#SBATCH -o /scratch/09863/rrao/charades-jobs/htram_ab_%j.out
#
# SSSP parity check before htram pdes is merged into master (the gate agreed
# on 2026-10-20): ACIC's sssp_smp (charm_graph_code main, see ACIC_COMMIT)
# built twice against the paper runtime (charm-pads-perf), once with htram
# master d877a09 and once with htram pdes 978e065. Graphs and settings are
# ACIC's own A/B defaults (scripts/ab_delta.sbatch, scripts/diagnose.sh):
# scale 2^20, uniform / mesh / RMAT, sources from graph_convert, p_tram 0.999,
# p_pq 0.005, 16 PEs per process, 5 reps; at 1 node (one process) and at
# 2 nodes (one process per node). Reps interleave the two builds, and their
# order flips every rep. One --verify run per (nodes, graph, build) after the
# timing reps gives the digests.
# Pass: identical digests in every pair, every run ok, and the geometric mean
# of pdes / master compute time at most 1.02 at each node count.
# DRY=1: print the srun commands instead of running them (login-node check).
set -u
module use /opt/apps/modulefiles >/dev/null 2>&1; module load gcc/13.2.0 >/dev/null 2>&1
AB=$WORK/acic-ab; OUT=$AB/run_${SLURM_JOB_ID:-dry}; mkdir -p $OUT/logs
export XPORT=psm2 LCI_ATTR_PACKET_SIZE=65536 HFI_NO_CPUAFFINITY=1
source $WORK/charades-r5/scripts/stampede3/env.sh
DRY=${DRY:-0}
SCALE=20; PPN=16; REPS=5
PE="+ppn $PPN +pemap 6-36:2 +lci_ndevices $PPN"
V=$((1 << SCALE)); E=$((V * 16))
MS=$(python3 -c "import math;print(math.isqrt($V))"); MV=$((MS * MS))
log() { echo "[$(date +%T)] $*"; }
log "job ${SLURM_JOB_ID:-dry} nodes ${SLURM_JOB_NODELIST:-none}; acic $(cat $AB/acic-master/ACIC_COMMIT); htram master $(git -C $AB/htram-master rev-parse --short HEAD), pdes $(git -C $AB/htram-pdes rev-parse --short HEAD)"
for v in master pdes; do
  [ -x $AB/acic-$v/sssp_smp ] || { log "missing acic-$v/sssp_smp"; exit 1; }
  strings $AB/acic-$v/sssp_smp | grep -q "htram-$v" || { log "acic-$v/sssp_smp does not name htram-$v"; exit 1; }
done
[ "$(git -C $AB/htram-master rev-parse --short=7 HEAD)" = d877a09 ] && [ "$(git -C $AB/htram-pdes rev-parse --short=7 HEAD)" = 978e065 ] || { log "htram clones not at d877a09 / 978e065"; exit 1; }
cd $AB/acic-master
SRC_U=$(./graph_convert source 1 $V 16 1 2>/dev/null); SRC_M=$(./graph_convert source 2 $MV 0 1 2>/dev/null); SRC_R=$(./graph_convert source 3 $V $E 1 2>/dev/null)
log "sources: uniform $SRC_U mesh $SRC_M rmat $SRC_R (V $V, E $E, mesh ${MS}x$MS)"
[ -n "$SRC_U" ] && [ -n "$SRC_M" ] && [ -n "$SRC_R" ] || { log "graph_convert gave no source"; exit 1; }
GRAPHS=("uniform $V $E 1 $SRC_U" "mesh $MV 0 2 $SRC_M" "rmat $V $E 3 $SRC_R")
printf 'nodes\tgraph\tbuild\trep\tstatus\tcompute_s\trejected_per_edge\tdigest\n' > $OUT/runs.tsv
run() { # nodes graph build rep extra...
  local n=$1 g=$2 b=$3 r=$4; shift 4
  local name vv a2 mode src; read -r name vv a2 mode src <<< "$(printf '%s\n' "${GRAPHS[@]}" | grep "^$g ")"
  local lg=$OUT/logs/n${n}_${g}_${b}_r$r.log
  local cmd="srun --mpi=pmi2 --kill-on-bad-exit=1 -N $n -n $n --ntasks-per-node=1 -c 48 --cpu-bind=none -J ab_$b $AB/acic-$b/sssp_smp $vv $a2 1 $src $mode 0.999 0.005 --timeout 600 $* $PE"
  if [ $DRY = 1 ]; then echo "$cmd"; return; fi
  timeout -s TERM 900 $cmd > $lg 2>&1; local rc=$?
  local t; t=$(sed -n 's/^Compute time: *//p' $lg | head -1)
  local st=ok; [ $rc = 0 ] && [ -n "$t" ] || st="fail($rc)"
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' $n $g $b $r "$st" "${t:-}" "$(sed -n 's/^Rejected updates normalized to |E|: *//p' $lg | head -1)" \
    "$(grep -m1 'VERIFY parallel digest' $lg | sed 's/.*digest //')" >> $OUT/runs.tsv
  [ "$*" = --verify ] && ! grep -q '^VERIFY PASS' $lg && st="$st,noverify"
  log "n$n $g $b rep $r: $st ${t:-}"
}
for n in 1 2; do
  for r in $(seq $REPS); do
    order="master pdes"; [ $((r % 2)) = 0 ] && order="pdes master"
    for g in uniform mesh rmat; do for b in $order; do run $n $g $b $r; done; done
  done
  for g in uniform mesh rmat; do for b in master pdes; do run $n $g $b v --verify; done; done
done
log "done"
