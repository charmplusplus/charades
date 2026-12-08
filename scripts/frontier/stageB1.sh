#!/bin/bash
#SBATCH -J pads27-B1
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 00:50:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/B1_%j.out
# NOT YET VERIFIED. Stage B part 1 on Frontier (results section 290, design):
# each engine's process layout and NIC at 2 nodes, and LCI's packet pool.
# Workloads at the gate's sizes, each engine at one fixed window (Stampede3's
# best: Charades W 400 / 10,000, Devastator W 1,000 / 20,000):
#   sigma 2,000 PHOLD (Charades htram PP 512), uniform PHOLD (Charades padded
#   local 1: PP 512, --agg-pp-local=1 --agg-pp-pad=1), dragonfly a = 17, h = 6
#   (Charades WPs 512, buckets of 1,000 ps)
# Arms:
#   Charades 8 x 7 and 4 x 14 (+lci_ndevices = PEs per process), each with
#     the default NIC and with nic_wrap.sh (the NIC on the process's NUMA
#     domain); on the two PHOLD workloads also 8 x 7 with 8,192 and 32,768
#     LCI packets (env.sh: 16,384)
#   Devastator p16w7 (8 x 7) and p8w14 (4 x 14), default and nearest NIC
# 3 reps, arms interleaved, order reversed in rep 2. Probe first (Charades
# sigma 2,000 htram W 400 at 8 x 7, default NIC): stop (exit 0) below 95.8 M
# ev/s. Every run of a workload must commit one count (sigma 2,000:
# 440,561,386; dragonfly: 982,861,907; uniform: one value). No diagnostics.
# Submit from the repository root: sbatch scripts/frontier/stageB1.sh
set -u
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/B1_${SLURM_JOB_ID:-dry}; mkdir -p $OUT/charades $OUT/deva
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
S=$R/scripts/stampede3/ctl_sweep.sh; DB=$P/deva/bin/ofi-cxi; C=$P/charades-r6
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; out $OUT"
log "repo $(git -C $R log --oneline -1 | cut -c1-60); charades-r6 $(git -C $C log --oneline -1 | cut -c1-30)"
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $DB/phold-gauss-p16w7 $DB/phold-gauss-p8w14 $DB/dragonfly-p16w7 $DB/dragonfly-p8w14; do
  [ -x $b ] || { log "missing $b"; exit 1; }
done
[ -x $F/nic_wrap.sh ] || { log "missing nic_wrap.sh"; exit 1; }
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }

M8="--ntasks-per-node=8 --cpu-bind=none -m block:block --network=job_vni"
M4="--ntasks-per-node=4 --cpu-bind=none -m block:block --network=job_vni"
L8="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
L4="+pemap $PEMAP +lci_ndevices 14 +backend_poll_thread 1 +mempool_remote_free"
cs() { # tag ppn pepp agg workload arm end buckets [bin_wrap]
  local m=$M8 l=$L8; [ $2 = 4 ] && { m=$M4; l=$L4; }
  ( export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=charades-r6 NODES=2 PPN=$2 PEPP=$3 CPT=$((56 / $2)) LPS_PER_PE=128 LPC=16 \
      START=15 AGG=$4 WORKLOADS=$5 ARMS=$6 END=$7 BUCKETS=$8 CAP=120 RUNS=$OUT/charades/$1 SRUN_ARGS="$m" EXTRA_ARGS="$l" BIN_WRAP="${9:-}"
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" )
  awk -F, -v t=$1 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "engine=charades tag=%s status=%s committed=%s M_ev_s=%.2f exec_s=%s\n", t, $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"]}' \
    $OUT/charades/$1.csv | tee -a $OUT/results.txt; }
dv() { # tag binary window near args...
  local tag=$1 bin=$2 w=$3 near=$4; shift 4
  ( export RUNS=$OUT/deva CAP=120 WINDOW=$w NEAR_NIC=$near LABEL=$tag; bash $F/run_deva.sh $bin 2 "$@" ) | head -1 \
    | sed "s/^engine=deva label=/engine=deva tag=/" | tee -a $OUT/results.txt; }

# ---- probe
cs probe 8 7 pp:512 gauss:100:1000:2000 w:400 2048000 8
rate=$(awk '/tag=probe /{sub(/.*M_ev_s=/,""); print $1}' $OUT/results.txt)
log "PROBE $rate M ev/s (stop below 95.8)"
grep -q "tag=probe status=ok committed=440561386 " $OUT/results.txt || { log "PROBE failed or wrong count: stopping"; exit 1; }
awk -v r=$rate 'BEGIN{exit !(r < 95.8)}' && { log "PROBE below 95.8: slow allocation, stopping"; exit 0; }

G=gauss:100:1000:2000; U=steady:100:1000:1.0; DF=dragonfly:17:6:4:1:500:300000
GA="--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=2000 --end-time=2048000 --rng=clcg4"
UA="--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --remote=1.0 --end-time=2048000 --rng=clcg4"
DA="--routers-per-group=17 --global-channels=6 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end-time=310000000 --rng=clcg4"
NW=$F/nic_wrap.sh
arm() { # workload arm rep
  local w=$1 a=$2 r=$3 agg end bk carm cw dw dargs
  case $w in
    g) agg=pp:512; cw=$G; end=2048000; bk=8; carm=w:400; dw=1000; dargs=$GA; db=phold-gauss ;;
    u) agg=pp:512:l1:p1; cw=$U; end=2048000; bk=8; carm=w:400; dw=1000; dargs=$UA; db=phold-gauss ;;
    d) agg=wps:512; cw=$DF; end=310000000; bk=1000; carm=w:10000; dw=20000; dargs=$DA; db=dragonfly ;;
  esac
  case $a in
    c8d) cs ${w}_c8d_r$r 8 7 $agg $cw $carm $end $bk ;;
    c8n) cs ${w}_c8n_r$r 8 7 $agg $cw $carm $end $bk $NW ;;
    c4d) cs ${w}_c4d_r$r 4 14 $agg $cw $carm $end $bk ;;
    c4n) cs ${w}_c4n_r$r 4 14 $agg $cw $carm $end $bk $NW ;;
    c8p8k)  ( export LCI_ATTR_NPACKETS=8192;  cs ${w}_c8p8k_r$r 8 7 $agg $cw $carm $end $bk ) ;;
    c8p32k) ( export LCI_ATTR_NPACKETS=32768; cs ${w}_c8p32k_r$r 8 7 $agg $cw $carm $end $bk ) ;;
    d16d) dv ${w}_d16d_r$r $DB/$db-p16w7 $dw 0 $dargs ;;
    d16n) dv ${w}_d16n_r$r $DB/$db-p16w7 $dw 1 $dargs ;;
    d8d)  dv ${w}_d8d_r$r $DB/$db-p8w14 $dw 0 $dargs ;;
    d8n)  dv ${w}_d8n_r$r $DB/$db-p8w14 $dw 1 $dargs ;;
  esac; }
rev() { local a=($1) out=() i; for ((i=${#a[@]}-1; i>=0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }
ARMS_PH="c8d d16d c8n d16n c4d d8d c4n d8n c8p8k c8p32k"
ARMS_DF="c8d d16d c8n d16n c4d d8d c4n d8n"
for r in 1 2 3; do
  for w in g u d; do
    list=$ARMS_PH; [ $w = d ] && list=$ARMS_DF
    [ $r = 2 ] && list=$(rev "$list")
    for a in $list; do arm $w $a $r; done
  done
  log "REP $r DONE"
done

# ---- summary: one count per workload, then the median rate per arm
log "counts per workload (each must hold one value):"
for w in g u d; do
  printf '  %s: %s\n' $w "$(grep -E "tag=${w}_" $OUT/results.txt | grep -o 'committed=[0-9]*' | sort | uniq -c | tr '\n' ' ')"
done
grep -E "tag=[gud]_" $OUT/results.txt | grep -v "status=ok" | head
log "median M ev/s per workload and arm (higher is better):"
for w in g u d; do
  for a in c8d c8n c4d c4n c8p8k c8p32k d16d d16n d8d d8n; do
    v=$(grep -E "tag=${w}_${a}_r[123] " $OUT/results.txt | grep -o 'M_ev_s=[0-9.]*' | cut -d= -f2 | sort -n | paste -sd' ')
    [ -n "$v" ] && echo "  $w $a: $v  median $(echo $v | awk '{n=split($0,x," "); print x[int((n+1)/2)]}')"
  done
done
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "B1 DONE"
