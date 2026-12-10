#!/bin/bash
#SBATCH -J pads27-smoke
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 00:15:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/smoke_%j.out
# Smoke test for stage C's Charades launch with --chdir=/tmp (results section
# 308): the same ctl_sweep.sh call as stageC.sh's cs(), on 2 nodes (job_vni) and
# on 1 node at --relative=1 (single_node_vni), sigma 2,000 htram W 400, full
# end time. Passes if both runs are ok with the right count (440,561,386 and
# 220,284,136, as in job 6132314) and process count, no gvt_*.out lands in the
# Lustre run directory, the per-PE files are in each node's /tmp, and the
# cleanup step empties them. Submit from the repository root:
#   sbatch scripts/frontier/smoke_chdir.sh
set -u
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
S=$R/scripts/stampede3/ctl_sweep.sh
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/smoke_${SLURM_JOB_ID}
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
L8="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
log "job $SLURM_JOB_ID on $SLURM_JOB_NODELIST; repo $(git -C $R log --oneline -1 | cut -c1-60)"
FAIL=0
run() { # tag nodes rel want_count
  local tag=$1 N=$2 rel=$3 want=$4 net=--network=job_vni d=$OUT/n$2
  [ $N = 1 ] && net=--network=single_node_vni
  mkdir -p $d
  ( export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=charades-r6 NODES=$N PPN=8 PEPP=7 CPT=7 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=pp:512 WORKLOADS=gauss:100:1000:2000 ARMS=w:400 END=2048000 BUCKETS=8 CAP=240 RUNS=$d/$tag \
      SRUN_ARGS="--relative=$rel --ntasks-per-node=8 --cpu-bind=none -m block:block --chdir=/tmp $net" EXTRA_ARGS="$L8"
    bash $S 1 $d/$tag.csv > $d/$tag.sweep.log 2>&1 )
  local lf=$(ls $d/$tag/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  local right=$(grep -c "Starting Reconverse with $((8 * N)) process" $lf 2>/dev/null)
  local line=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%s %s %.2f %s", $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["wall_s"]}' $d/$tag.csv 2>/dev/null)
  local st co ra wa; read -r st co ra wa <<< "$line"
  local lustre=$(find $d/$tag -name 'gvt_*.out' | wc -l)
  log "$tag: status=${st:-none} committed=$co (want $want) M_ev_s=$ra wall=$wa; Reconverse banner with $((8 * N)) processes: ${right:-0}; gvt_*.out on Lustre: $lustre"
  [ "${st:-}" = ok ] && [ "$co" = "$want" ] && [ "$right" = 1 ] && [ "$lustre" = 0 ] || FAIL=1; }
run smoke_n2 2 0 440561386
run smoke_n1 1 1 220284136
# per-PE files in node-local /tmp: node 0 holds PEs 0-55, node 1 PEs 56-111 and (from the 1-node run) 0-55
log "gvt_*.out in /tmp per node:"
srun -N 2 --ntasks-per-node=1 --network=job_vni bash -c 'echo "  $(hostname -s): $(ls /tmp/gvt_*.out 2>/dev/null | wc -l)"' | sort
n=$(srun -N 2 --ntasks-per-node=1 --network=job_vni bash -c 'ls /tmp/gvt_*.out 2>/dev/null | wc -l' | paste -sd+ | bc)
[ "$n" = 168 ] || { log "expected 168 files in /tmp across both nodes, found $n"; FAIL=1; }
# the cleanup stageC.sh runs at its end
timeout 120 srun -N 2 --ntasks-per-node=1 --network=job_vni bash -c 'rm -f /tmp/gvt_*.out'
n=$(srun -N 2 --ntasks-per-node=1 --network=job_vni bash -c 'ls /tmp/gvt_*.out 2>/dev/null | wc -l' | paste -sd+ | bc)
log "after cleanup: $n files"
[ "$n" = 0 ] || FAIL=1
[ $FAIL = 0 ] && log "SMOKE PASS" || log "SMOKE FAIL"
