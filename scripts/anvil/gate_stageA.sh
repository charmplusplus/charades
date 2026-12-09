#!/bin/bash -l
#SBATCH -J pads27-gate
#SBATCH -A asc050025
#SBATCH -p debug
#SBATCH -N 2
#SBATCH --exclusive
#SBATCH -t 01:30:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/gate_%j.out
# NOT YET RUN (written 2026-12-09; results section 298 has the design).
# The stage A gate on Anvil (MACHINES.md, section 8), on the builds of
# build_stageA.sh (job 22616018), 2 whole nodes on debug:
#   0. preflight, one short run per engine at 2 nodes; the job stops at the
#      first failure. ROSS is tried under srun --mpi=pmi2 and, if its ranks
#      do not join (one summary per rank), under mvapich2's mpiexec.
#   1. Charades' test tier (F1's gate configs, Simple PHOLD), --launcher srun
#      (srun --mpi=pmi2); it stops the job on any failure or timeout
#   2. counts: sigma 2,000 PHOLD and dragonfly at 2 nodes (2 x 63 per node,
#      32,256 PHOLD LPs; dragonfly a = 22, h = 8: 3,894 routers, 15.45 per PE)
#      in Charades (htram and direct sends, fixed W), Devastator (fixed W)
#      and ROSS (optimistic), against Charades in one process (126 PEs) at
#      the same size; dragonfly's commit digests within Charades
#   3. readbacks: the process-count line, the CPU affinity print, ldd
# Diagnostics in this job (+showcpuaffinity, --commit-digest) make it
# unusable for timing; its rates are not results.
# The scripts it uses are copies of the repository's files in $P/scripts
# (Anvil has no clone of main): env.sh, run_deva.sh (scripts/anvil/),
# ctl_sweep.sh (scripts/stampede3/) and test.py (tests/).
# Submit (from the Mac): scp the five files to $P/scripts/, then on Anvil
#   sbatch /anvil/scratch/x-rrao/pads27/scripts/gate_stageA.sh
set -u
P=/anvil/scratch/x-rrao/pads27
F=$P/scripts
OUT=$P/gate_${SLURM_JOB_ID:-dry}; mkdir -p $OUT
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) [ -n "${SLURM_JOB_ID:-}" ] && { echo "refusing to run on a login node"; exit 1; } ;; esac
module purge >/dev/null 2>&1
source $F/env.sh
# The batch shell's task geometry must not leak into the steps
unset SLURM_NTASKS_PER_NODE SLURM_CPUS_PER_TASK
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ibv; RB=$P/ROSS/build/models
S=$F/ctl_sweep.sh
PEMAP=1-63,65-127
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; cores here $(nproc); out $OUT"
log "charades-r6 $(git -C $C log --oneline -1 | cut -c1-40)"
log "modules: $(module -t list 2>&1 | tr '\n' ' ')"
log "scripts: $(cd $F && md5sum env.sh run_deva.sh ctl_sweep.sh test.py gate_stageA.sh | awk '{printf "%s %s; ", $2, substr($1,1,8)}')"

# ---- checks before anything runs
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ -z "$(git -C $C status --porcelain --untracked-files=no -- src models)" ] || { log "charades-r6 src/models modified"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  # GCC 11 builds short option names from 16-byte pieces, so `strings` cannot
  # find them (section 298); check the variables and a long string instead
  [ "$(nm $b | grep -c -E ' g_tw_(ctl_reach_buckets|msg_pool)$')" = 2 ] || { log "$b lacks the r6 variables"; exit 1; }
  grep -a -q "Commit Digest" $b || { log "$b lacks 'Commit Digest'"; exit 1; }
  ldd $b | grep -q "$RT/lib" || { log "$b does not link $RT"; exit 1; }
done
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $DB/phold-gauss-p4w63 $DB/dragonfly-p4w63; do
  [ -x $b ] || { log "missing $b"; exit 1; }
  ldd $b | grep -q "not found" && { log "$b: unresolved libraries"; ldd $b | grep "not found"; exit 1; }
done
for b in $RB/phold-gauss/phold-gauss $RB/dragonfly/dragonfly; do [ -x $b ] || { log "missing $b"; exit 1; }; done
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S || { log "$S lacks ENV_SH/SRUN_MPI"; exit 1; }
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }
[ "$(nproc)" = 128 ] || { log "only $(nproc) cores on the batch node: not a whole node"; exit 1; }

# ---- ROSS's environment (mvapich2 2.3.6, as built), in a subshell per run
ross_env() {
  module swap openmpi mvapich2/2.3.6 >/dev/null 2>&1 || module load mvapich2/2.3.6 >/dev/null 2>&1
  unset LCI_ATTR_BACKEND LCI_ATTR_PACKET_SIZE SLURM_CPU_BIND SRUN_CPU_BIND
}
RL=srun   # ROSS's launcher: srun (--mpi=pmi2) or mpiexec (mvapich2's hydra)
ross_launch() { # cap binary args...
  local cap=$1; shift
  if [ $RL = srun ]; then
    MV2_ENABLE_AFFINITY=0 timeout -s TERM $cap srun --mpi=pmi2 --kill-on-bad-exit=1 -J ross -N 2 -n 252 --ntasks-per-node=126 -c 1 --cpu-bind=cores "$@"
  else
    MV2_ENABLE_AFFINITY=1 timeout -s TERM $cap mpiexec -n 252 -ppn 126 "$@"
  fi
}
mkdir -p $OUT/ross
ross() { # tag cap binary args...
  local tag=$1 cap=$2 bin=$3 f=$OUT/ross/$1.out; shift 3
  ( ross_env; cd $OUT/ross; ross_launch $cap $bin "$@" > $f 2>&1
    echo "engine=ross label=$tag launcher=$RL rc=$? summaries=$(grep -c 'Net Events Processed' $f) committed=$(awk '/Net Events Processed/{print $NF; exit}' $f) M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) run_s=$(awk '/Running Time/{print $(NF-1); exit}' $f)" \
      | tee -a $OUT/ross/results.txt ); }
ross_ok() { grep "label=$1 " $OUT/ross/results.txt | tail -1 | grep -q " rc=0 summaries=1 committed=[0-9]"; }

# ---- 3 (part). ldd readback
{ echo "== ldd phold"; ldd $C/models/phold/simple/phold | grep -E "reconverse|lci|lct|ibverbs|pmi|hwloc"
  echo "== ldd liblci"; ldd $(ls $RT/lib/liblci.so* | head -1) 2>/dev/null | grep -E "ibverbs|fabric|pmi"
  echo "== ldd devastator"; ldd $DB/phold-gauss-p4w63 | grep -E "ibverbs|pmi"
  echo "== ldd ROSS"; ( ross_env; ldd $RB/phold-gauss/phold-gauss | grep -E "mpi|ibverbs" ); } > $OUT/ldd.txt 2>&1
cat $OUT/ldd.txt

# ---- Charades runs through ctl_sweep.sh
L2="+pemap $PEMAP +lci_ndevices 63 +mempool_remote_free +showcpuaffinity"
L1="+pemap $PEMAP +lci_ndevices 63 +backend_poll_thread 2 +mempool_remote_free +showcpuaffinity"
M2="--ntasks-per-node=2 --cpu-bind=none -m block:block"
M1="--cpu-bind=none"
DF=dragonfly:22:8:4:1:500:300000
cs() { # tag nodes ppn pepp lps_per_pe agg workload arm end buckets srun_args launch_args cap
  ( export ENV_SH=$F/env.sh WORK=$P TREE=charades-r6 XPORT=ibv NODES=$2 PPN=$3 PEPP=$4 CPT=$((128 / $3)) \
      LPS_PER_PE=$5 LPC=16 START=15 AGG=$6 WORKLOADS=$7 ARMS=$8 END=$9 BUCKETS=${10} SRUN_ARGS="${11}" \
      EXTRA_ARGS="${12}" CAP=${13:-300} RUNS=$OUT/charades/$1
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" ) ; }
col() { awk -F, -v k=$2 'NR == 1 {for (i = 1; i <= NF; i++) if ($i == k) c = i; next} {print $c}' $1; }
mkdir -p $OUT/charades $OUT/deva

# ---- 0. preflight: one short run per engine at 2 nodes; stop at the first failure
cs pf 2 2 63 128 pp:512 gauss:100:1000:2000 w:400 64000 8 "$M2" "$L2" 180
st=$(col $OUT/charades/pf.csv status); f=$(ls $OUT/charades/pf/ctl_sweep/logs/*.out | head -1)
got=$(grep -o "Starting Reconverse with [0-9]* process" $f | awk '{print $4}' | paste -sd' ')
log "preflight charades: status=$st processes='$got' committed=$(col $OUT/charades/pf.csv committed)"
[ "$st" = ok ] && [ "$got" = 4 ] || { log "PREFLIGHT FAILED (charades): stopping"; tail -30 $f; exit 1; }
( export RUNS=$OUT/deva CAP=180
  WINDOW=1000 LABEL=pf AFFINITY=1 bash $F/run_deva.sh $DB/phold-gauss-p4w63 2 --lp-per-rank=128 --start-events=15 \
    --lookahead=100 --mean=1000 --sigma=2000 --end-time=64000 --rng=clcg4 ) || { log "PREFLIGHT FAILED (devastator): stopping"; exit 1; }
RPF=(--synch=3 --read-buffer=1 --start-events=15 --sigma=2000 --remote=0 --extramem=800000 --num-lps=32256 --lookahead=100 --mean=1000 --end=64000 --batch=16 --gvt-interval=64)
ross pf_srun 180 $RB/phold-gauss/phold-gauss "${RPF[@]}"
if ! ross_ok pf_srun; then
  log "ROSS under srun --mpi=pmi2 did not give one run of 252 ranks; trying mvapich2's mpiexec"; head -20 $OUT/ross/pf_srun.out
  RL=mpiexec; ross pf_mpiexec 180 $RB/phold-gauss/phold-gauss "${RPF[@]}"
  ross_ok pf_mpiexec || { log "PREFLIGHT FAILED (ross, both launchers): stopping"; head -40 $OUT/ross/pf_mpiexec.out; exit 1; }
fi
log "PREFLIGHT PASS (ROSS launcher: $RL)"

# ---- 1. test tier
( cd $C/tests; cmp -s $F/test.py test.py || { cp $F/test.py test.py && echo "copied main's tests/test.py into charades-r6"; }
  export CHARADES_RUN_ARGS="+mempool_remote_free"
  python3 test.py --tier change --no-build --launcher srun --nodes 2 --model "Simple PHOLD" \
    agg_deadline_bucket_pp agg_inputbuf_bucket_wps bucket_window agg_bucket_pp agg_ctl_measured_bucket_pp ctl_measured_bucket \
    > $OUT/tier.txt 2>&1 )
tail -4 $OUT/tier.txt; grep -E "FAIL|TIMEOUT" $OUT/tier.txt | head
if grep -q "Failed: *0/" $OUT/tier.txt && grep -q "Timed out: *0/" $OUT/tier.txt && grep -q "Passed: *[1-9]" $OUT/tier.txt; then
  log "TIER PASS"
else
  log "TIER FAILED: stopping"; exit 1
fi

# ---- 2. counts
cs ph_htram 2 2 63 128 pp:512 gauss:100:1000:2000 w:400 2048000 8 "$M2" "$L2"
cs ph_direct 2 2 63 128 off gauss:100:1000:2000 w:400 2048000 8 "$M2" "$L2"
cs ph_one 1 1 126 256 off gauss:100:1000:2000 w:400 2048000 8 "$M1" "$L1"
cs df_htram 2 2 63 128 wps:512 $DF w:10000 310000000 1000 "$M2" "$L2 --commit-digest=1"
cs df_direct 2 2 63 128 off $DF w:10000 310000000 1000 "$M2" "$L2 --commit-digest=1"
cs df_one 1 1 126 128 off $DF w:10000 310000000 1000 "$M1" "$L1 --commit-digest=1"
( export RUNS=$OUT/deva CAP=300
  WINDOW=1000 LABEL=ph_w1000 bash $F/run_deva.sh $DB/phold-gauss-p4w63 2 --lp-per-rank=128 --start-events=15 \
    --lookahead=100 --mean=1000 --sigma=2000 --end-time=2048000 --rng=clcg4
  WINDOW=20000 LABEL=df_w20000 bash $F/run_deva.sh $DB/dragonfly-p4w63 2 --routers-per-group=22 --global-channels=8 \
    --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end-time=310000000 --rng=clcg4 )
ross ph_opt 900 $RB/phold-gauss/phold-gauss --synch=3 --read-buffer=1 --start-events=15 --sigma=2000 --remote=0 --extramem=800000 \
  --num-lps=32256 --lookahead=100 --mean=1000 --end=2048000 --batch=16 --gvt-interval=64
ross df_optw5000 900 $RB/dragonfly/dragonfly --synch=3 --read-buffer=1 --extramem=800000 --batch=2 --gvt-interval=64 --max-opt-lookahead=5000 \
  --routers-per-group=22 --global-channels=8 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end=310000000

# ---- compare: one count per workload across every run, one digest per
# dragonfly run in Charades
verdict=PASS
for w in ph df; do
  counts=""
  for a in htram direct one; do
    f=$OUT/charades/${w}_$a.csv
    st=$(col $f status); n=$(col $f committed); d=$(col $f digest)
    log "$w charades $a: status=$st committed=$n digest=${d:--}"
    [ "$st" = ok ] || verdict=FAIL
    counts="$counts $n"
    [ $w = df ] && digests="${digests:-} $d"
  done
  t=$([ $w = ph ] && echo ph_w1000 || echo df_w20000)
  n=$(grep "label=$t " $OUT/deva/results.txt | tr ' ' '\n' | sed -n 's/^committed=//p'); log "$w devastator: committed=$n"
  counts="$counts $n"
  t=$([ $w = ph ] && echo ph_opt || echo df_optw5000)
  ross_ok $t || { log "$w ross: run not right ($(grep "label=$t " $OUT/ross/results.txt))"; verdict=FAIL; }
  n=$(grep "label=$t " $OUT/ross/results.txt | tr ' ' '\n' | sed -n 's/^committed=//p'); log "$w ross: committed=$n"
  counts="$counts $n"
  u=$(tr ' ' '\n' <<< "$counts" | grep -v '^$' | sort -u)
  if [ $(grep -c . <<< "$u") = 1 ] && [ $(wc -w <<< "$counts") = 5 ]; then log "$w COUNTS EQUAL: $u"
  else log "$w COUNTS DIFFER:$counts"; verdict=FAIL; fi
done
u=$(tr ' ' '\n' <<< "$digests" | grep -v '^$' | sort -u)
if [ $(grep -c . <<< "$u") = 1 ] && [ $(wc -w <<< "$digests") = 3 ]; then log "df DIGESTS EQUAL: $u"
else log "df DIGESTS DIFFER:$digests"; verdict=FAIL; fi

# ---- 3. readbacks: the process-count line, once per run with the launched
# count, and the affinity print
for f in $OUT/charades/*/ctl_sweep/logs/*.out; do
  want=4; [[ $f == */ph_one/* || $f == */df_one/* ]] && want=1
  got=$(grep -o "Starting Reconverse with [0-9]* process" $f | awk '{print $4}' | paste -sd' ')
  [ "$got" = $want ] || { log "PROCESS COUNT $f: '$got', want $want"; verdict=FAIL; }
done
f=$(ls $OUT/charades/ph_htram/ctl_sweep/logs/*.out | head -1)
log "affinity readback ($f):"; grep -i -E "affinity|PE-core map|set PE" $f | head -12
grep "# affinity" $OUT/deva/pf.out | head -8
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "GATE $verdict"
