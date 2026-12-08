#!/bin/bash
#SBATCH -J pads27-rosscal
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 01:15:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/rosscal_%j.out
# Ran as job 6120471 (results section 289). Its dragonfly cap (450 s) was too
# short: raise it to 900 s for a rerun. ROSS's transport on Slingshot (results section 288, design):
# 2 nodes x 56 ranks, sigma 2,000 PHOLD at the gate's size (14,336 LPs, end
# 2,048,000), optimistic batch 16 / GVT interval 64, eight arms:
#   stock ROSS pads27 (348e12f) at --read-buffer=1 with software matching, and
#   ROSS pads27-early-anti (0151c04: pads27 + the anti-message fix) at
#   --read-buffer 1 (software), 16, 64, 256 (hardware and software matching)
# 2 reps, arms interleaved, order flipped each rep; an arm that stalls in
# rep 1 is skipped after. Then dragonfly (a = 17, h = 6) on the two fastest
# arms that committed the right count in every run, 2 reps, cap 900 s.
# Starts with a probe: Charades sigma 2,000 htram W 400 at 8 x 7, stopping
# the job (exit 0) below 0.90 of the gate's 106.5 M ev/s (job 6119896, the
# only 2-node measurement so far).
# Every run must commit 440,561,386 (PHOLD) or 982,861,907 (dragonfly).
# No diagnostics in any arm. Submit from the repository root:
#   sbatch scripts/frontier/rosscal_stageB.sh
set -u
R=/autofs/nccs-svm1_home2/$USER/charades
P=/ccs/proj/csc710/$USER/pads27
F=$R/scripts/frontier
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/rosscal_${SLURM_JOB_ID:-dry}; mkdir -p $OUT/ross
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
S=$R/scripts/stampede3/ctl_sweep.sh
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
PH_COUNT=440561386 DF_COUNT=982861907 PROBE_MIN=95.8
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; out $OUT"
log "repo $(git -C $R log --oneline -1 | cut -c1-60)"
log "ROSS stock $(git -C $P/ROSS log --oneline -1 | cut -c1-40); early $(git -C $P/ROSS-early log --oneline -1 | cut -c1-40)"
log "modules: $(module -t list 2>&1 | tr '\n' ' ')"
[ "$(git -C $P/ROSS rev-parse --short=7 HEAD)" = 348e12f ] || { log "ROSS not at 348e12f"; exit 1; }
[ "$(git -C $P/ROSS-early rev-parse --short=7 HEAD)" = 0151c04 ] || { log "ROSS-early not at 0151c04"; exit 1; }
for t in ROSS ROSS-early; do for m in phold-gauss dragonfly; do
  b=$P/$t/build/models/$m/$m; [ -x $b ] || { log "missing $b"; exit 1; }
  ldd $b | grep -q "not found" && { log "$b: unresolved libraries"; exit 1; }
done; done
strings $P/ROSS-early/build/models/phold-gauss/phold-gauss | grep -q "Anti-messages received before their event" || { log "ROSS-early lacks the fix"; exit 1; }
strings $P/ROSS/build/models/phold-gauss/phold-gauss | grep -q "Anti-messages received before their event" && { log "stock ROSS has the fix"; exit 1; }
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }

# ---- probe: Charades, the gate's sigma 2,000 htram arm without diagnostics
( export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=charades-r6 NODES=2 PPN=8 PEPP=7 CPT=7 LPS_PER_PE=128 LPC=16 START=15 \
    AGG=pp:512 WORKLOADS=gauss:100:1000:2000 ARMS=w:400 END=2048000 BUCKETS=8 CAP=120 RUNS=$OUT/probe \
    SRUN_ARGS="--ntasks-per-node=8 --cpu-bind=none -m block:block --network=job_vni" \
    EXTRA_ARGS="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
  bash $S 1 $OUT/probe.csv 2>&1 | grep -E " (ok|fail|stall) " )
rate=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%.2f", $h["event_rate"]/1e6}' $OUT/probe.csv)
cnt=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {print $h["committed"]}' $OUT/probe.csv)
log "PROBE rate ${rate:-none} M ev/s (stop below $PROBE_MIN), committed ${cnt:-none}"
[ "$cnt" = $PH_COUNT ] || { log "PROBE committed the wrong count: stopping"; exit 1; }
if [ -z "$rate" ] || awk -v r=$rate -v m=$PROBE_MIN 'BEGIN{exit !(r < m)}'; then log "PROBE below $PROBE_MIN: slow allocation, stopping"; exit 0; fi

# ---- ROSS runs
PH="--synch=3 --start-events=15 --sigma=2000 --remote=0 --extramem=800000 --num-lps=14336 --lookahead=100 --mean=1000 --end=2048000 --batch=16 --gvt-interval=64"
DF="--synch=3 --extramem=800000 --batch=2 --gvt-interval=64 --max-opt-lookahead=5000 --routers-per-group=17 --global-channels=6 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end=310000000"
RES=$OUT/ross/results.txt
run() { # model arm rep cap   (arm = tree:read_buffer:matching)
  local model=$1 arm=$2 rep=$3 cap=$4 tree rb mode
  IFS=: read -r tree rb mode <<< "$arm"
  local dir=$P/ROSS; [ $tree = early ] && dir=$P/ROSS-early
  local tag=${model}_${tree}_rb${rb}_${mode}_r$rep f=$OUT/ross/${model}_${tree}_rb${rb}_${mode}_r$rep.out want=$PH_COUNT args=$PH
  [ $model = df ] && { want=$DF_COUNT; args=$DF; }
  local bin=$dir/build/models/phold-gauss/phold-gauss; [ $model = df ] && bin=$dir/build/models/dragonfly/dragonfly
  [ -e $OUT/ross/skip_${model}_$arm ] && { echo "$tag skipped (stalled in rep 1)"; return; }
  # ROSS writes ross_all_lp_stats/ into its working directory
  ( cd $OUT/ross
    unset FI_PROVIDER FI_CXI_RX_MATCH_MODE FI_MR_CACHE_MONITOR LCI_ATTR_BACKEND LCI_ATTR_OFI_PROVIDER_NAME LCI_ATTR_PACKET_SIZE LCI_ATTR_NPACKETS SLURM_CPU_BIND SRUN_CPU_BIND
    [ $mode = software ] && export FI_CXI_RX_MATCH_MODE=software
    t0=$(date +%s.%N)
    timeout -s TERM $cap srun --network=job_vni --kill-on-bad-exit=1 -J rc_$tag -N 2 -n 112 --ntasks-per-node=56 -c 1 --cpu-bind=cores \
      $bin --read-buffer=$rb $args > $f 2>&1
    rc=$?; wall=$(printf %.1f "$(echo "$(date +%s.%N) - $t0" | bc)")
    n=$(awk '/Net Events Processed/{print $NF; exit}' $f)
    st=ok; [ $rc = 124 ] && st=stall; [ $st = ok ] && [ "$n" != $want ] && st=wrong_count
    [ $st = ok ] && [ $rc != 0 ] && st=fail_rc$rc
    [ $st = stall ] && [ $rep = 1 ] && touch $OUT/ross/skip_${model}_$arm
    echo "model=$model arm=$arm rep=$rep status=$st rc=$rc wall=$wall committed=$n M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) allreduce_per_gvt=$(awk '/Average Reduction/{print $NF; exit}' $f) held_anti=$(awk '/Anti-messages received before/{print $NF; exit}' $f) rollbacks=$(awk '/Total Roll Backs/{print $NF; exit}' $f) run_s=$(awk '/Running Time/{print $(NF-1); exit}' $f)" \
      | tee -a $RES )
}
ARMS="stock:1:software early:1:software early:16:hardware early:16:software early:64:hardware early:64:software early:256:hardware early:256:software"
rev() { local a=($1) out=() i; for ((i=${#a[@]}-1; i>=0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }
for rep in 1 2; do
  order=$ARMS; [ $rep = 2 ] && order=$(rev "$ARMS")
  for a in $order; do run ph $a $rep 150; done
  log "PHOLD REP $rep DONE"
done
# the two fastest PHOLD arms (mean of the reps) whose every run committed the right count
top=$(awk '/^model=ph /{split($0,f," "); for(i in f){split(f[i],kv,"="); v[kv[1]]=kv[2]}
  if (v["status"] != "ok") bad[v["arm"]]=1; else {s[v["arm"]]+=v["M_ev_s"]; n[v["arm"]]++}}
  END {for (a in s) if (!(a in bad) && n[a] == 2) printf "%s %.3f\n", a, s[a]/n[a]}' $RES | sort -k2 -nr | head -2 | awk '{print $1}' | paste -sd' ')
log "PHOLD ranking (mean M ev/s, every run right):"
awk '/^model=ph /{split($0,f," "); for(i in f){split(f[i],kv,"="); v[kv[1]]=kv[2]} s[v["arm"]]+=v["M_ev_s"]; n[v["arm"]]++; st[v["arm"]]=st[v["arm"]] v["status"] ","}
  END {for (a in s) printf "  %-22s mean %7.2f over %d runs; statuses %s\n", a, s[a]/n[a], n[a], st[a]}' $RES | sort -k3 -nr
log "dragonfly arms: ${top:-none}"
for rep in 1 2; do
  order=$top; [ $rep = 2 ] && order=$(rev "$top")
  for a in $order; do run df $a $rep 900; done
done
grep -h -E "status=(stall|wrong_count|fail)" $RES | head
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "ROSSCAL DONE"
