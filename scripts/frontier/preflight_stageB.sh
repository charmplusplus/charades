#!/bin/bash
#SBATCH -J pads27-preB
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 00:20:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/preB_%j.out
# Preflight for stage B part 1 on Frontier (results section 290): short runs
# (end 256,000; their rates mean nothing) of every new launch variant at 2
# nodes, checking that each starts and that the counts agree:
#   - the NIC on each NUMA domain (sysfs), on both nodes
#   - Charades sigma 2,000 htram W 400 at 8 x 7 and 4 x 14, each with the
#     default NIC and with nic_wrap.sh (nearest NIC); at 8 x 7 also 32,768
#     LCI packets, and a made-up device name (must fail: shows LCI reads it)
#   - Charades uniform with padded local 1 at 8 x 7
#   - Devastator sigma 2,000 and uniform at p16w7 and p8w14, default and
#     nearest NIC (GASNET_OFI_LIST_DEVICES=1 once), and a made-up device (must fail)
set -u
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/preB_${SLURM_JOB_ID:-dry}; mkdir -p $OUT
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
S=$R/scripts/stampede3/ctl_sweep.sh; DB=$P/deva/bin/ofi-cxi
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; repo $(git -C $R log --oneline -1 | cut -c1-50)"
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run"; exit 0; }

log "NIC -> NUMA domain on each node:"
srun --network=job_vni -N 2 --ntasks-per-node=1 bash -c 'for c in /sys/class/cxi/cxi*; do echo "$(hostname -s) ${c##*/} numa $(cat $c/device/numa_node)"; done'

END=256000
cs() { # tag ppn pepp agg workload srun_args extra_args [bin_wrap]
  ( export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=charades-r6 NODES=2 PPN=$2 PEPP=$3 CPT=$((56 / $2)) LPS_PER_PE=128 \
      LPC=16 START=15 AGG=$4 WORKLOADS=$5 ARMS=w:400 END=$END BUCKETS=8 CAP=90 RUNS=$OUT/charades/$1 SRUN_ARGS="$6" EXTRA_ARGS="$7" BIN_WRAP="${8:-}"
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" )
  local f=$(ls $OUT/charades/$1/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  log "$1: committed $(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {print $h["committed"]}' $OUT/charades/$1.csv) processes '$(grep -o 'Starting Reconverse with [0-9]* process' $f | awk '{print $4}' | paste -sd' ')'"
  grep -h "nic_wrap" $f | sort | head -16
  grep -h -i -E "No space left|register_memory|Assert|device" $f | head -3; }
M8="--ntasks-per-node=8 --cpu-bind=none -m block:block --network=job_vni"
M4="--ntasks-per-node=4 --cpu-bind=none -m block:block --network=job_vni"
L8="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
L4="+pemap $PEMAP +lci_ndevices 14 +backend_poll_thread 1 +mempool_remote_free"
G=gauss:100:1000:2000; U=steady:100:1000:1.0
mkdir -p $OUT/charades
cs c8_default 8 7 pp:512 $G "$M8" "$L8"
cs c8_near 8 7 pp:512 $G "$M8" "$L8" "env NIC_WRAP_SHOW=1 $F/nic_wrap.sh"
( export LCI_ATTR_DEVICE_NAME=cxi9; cs c8_bogus 8 7 pp:512 $G "$M8" "$L8" )
( export LCI_ATTR_NPACKETS=32768; cs c8_np32768 8 7 pp:512 $G "$M8" "$L8" )
cs c4_default 4 14 pp:512 $G "$M4" "$L4"
cs c4_near 4 14 pp:512 $G "$M4" "$L4" "env NIC_WRAP_SHOW=1 $F/nic_wrap.sh"
cs c8_uni 8 7 pp:512:l1:p1 $U "$M8" "$L8"

mkdir -p $OUT/deva
GA="--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=2000 --end-time=$END --rng=clcg4"
UA="--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --remote=1.0 --end-time=$END --rng=clcg4"
dv() { ( export RUNS=$OUT/deva CAP=90 WINDOW=1000 LABEL=$1; shift; bash $F/run_deva.sh "$@" ); }
dv d16_default $DB/phold-gauss-p16w7 2 $GA
( export NEAR_NIC=1 GASNET_OFI_LIST_DEVICES=1; dv d16_near $DB/phold-gauss-p16w7 2 $GA )
( export GASNET_OFI_DEVICE=cxi9; dv d16_bogus $DB/phold-gauss-p16w7 2 $GA )
dv d8_default $DB/phold-gauss-p8w14 2 $GA
( export NEAR_NIC=1; dv d8_near $DB/phold-gauss-p8w14 2 $GA )
dv d16_uni $DB/phold-gauss-p16w7 2 $UA
log "GASNet device readback (d16_near):"; grep -i -E "device|cxi" $OUT/deva/d16_near.out | head -20
log "PREFLIGHT B DONE"
