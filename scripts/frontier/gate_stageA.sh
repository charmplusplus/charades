#!/bin/bash
#SBATCH -J pads27-gate
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 01:00:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/gate_%j.out
# Run once as job 6119896 (2026-12-08): everything passed but ROSS's dragonfly
# run, which hit the 360 s cap; the ROSS lines below carry the fix from
# allocation 6120080 (results section 287) and have not run in this script.
# The stage A gate on Frontier (MACHINES.md, section 8), on
# the builds of build_stageA.sh, 2 nodes:
#   1. Charades' test tier (F1's gate configs, Simple PHOLD) with
#      --launcher srun-plain; it stops the job on any failure or timeout
#   2. counts: sigma 2,000 PHOLD and dragonfly at 2 nodes (8 x 7 per node,
#      14,336 PHOLD LPs; dragonfly a = 17, h = 6: 1,751 routers, 15.6 per PE)
#      in Charades (htram and direct sends, fixed W), Devastator (fixed W)
#      and ROSS (optimistic), against Charades in one process (56 PEs) at the
#      same size; dragonfly's commit digests within Charades
#   3. readbacks: the process-count line, the CPU affinity print, ldd
# Diagnostics in this job (+showcpuaffinity, --commit-digest) make it
# unusable for timing; its rates are not results.
# Submit: sbatch scripts/frontier/gate_stageA.sh   (from the repository root)
set -u
R=/autofs/nccs-svm1_home2/$USER/charades          # this repository (main)
P=/ccs/proj/csc710/$USER/pads27
F=$R/scripts/frontier
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/gate_${SLURM_JOB_ID:-dry}; mkdir -p $OUT
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ofi-cxi; RB=$P/ROSS/build/models
S=$R/scripts/stampede3/ctl_sweep.sh
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; out $OUT"
log "repo $(git -C $R log --oneline -1 | cut -c1-60); charades-r6 $(git -C $C log --oneline -1 | cut -c1-40)"
log "modules: $(module -t list 2>&1 | tr '\n' ' ')"

# ---- checks before anything runs
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  for s in ctl-reach-buckets "the base before and after" "PER-PE WITH A SHARED SPARE LIST" "Commit Digest"; do
    strings $b | grep -q "$s" || { log "$b lacks '$s'"; exit 1; }
  done
  ldd $b | grep -q "$RT/lib" || { log "$b does not link $RT"; exit 1; }
done
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $DB/phold-gauss-p16w7 $DB/dragonfly-p16w7 \
         $RB/phold-gauss/phold-gauss $RB/dragonfly/dragonfly; do
  [ -x $b ] || { log "missing $b"; exit 1; }
  ldd $b | grep -q "not found" && { log "$b: unresolved libraries"; ldd $b | grep "not found"; exit 1; }
done
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S || { log "$S lacks ENV_SH/SRUN_MPI"; exit 1; }
# the r6 tree's test runner = main's (they differ only by srun-plain)
cmp -s $R/tests/test.py $C/tests/test.py || { cp $R/tests/test.py $C/tests/test.py && log "copied main's tests/test.py into charades-r6"; }
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }

# ---- 3 (part). ldd readback
{ echo "== ldd phold"; ldd $C/models/phold/simple/phold | grep -E "reconverse|lci|lct|fabric|pmi|hwloc"
  echo "== ldd liblci"; ldd $(ls $RT/lib/liblci.so* | head -1) 2>/dev/null | grep -E "fabric|pmi"
  echo "== ldd devastator"; ldd $DB/phold-gauss-p16w7 | grep -E "fabric|pmi"
  echo "== ldd ROSS"; ldd $RB/phold-gauss/phold-gauss | grep -E "mpi|fabric"; } > $OUT/ldd.txt 2>&1
cat $OUT/ldd.txt

# ---- 1. test tier
( source $F/env.sh; cd $C/tests; export CHARADES_RUN_ARGS="+mempool_remote_free"
  python3 test.py --tier change --no-build --launcher srun-plain --nodes 2 --model "Simple PHOLD" \
    agg_deadline_bucket_pp agg_inputbuf_bucket_wps bucket_window agg_bucket_pp agg_ctl_measured_bucket_pp ctl_measured_bucket \
    > $OUT/tier.txt 2>&1 )
tail -4 $OUT/tier.txt; grep -E "FAIL|TIMEOUT" $OUT/tier.txt | head
if grep -q "Failed: *0/" $OUT/tier.txt && grep -q "Timed out: *0/" $OUT/tier.txt && grep -q "Passed: *[1-9]" $OUT/tier.txt; then
  log "TIER PASS"
else
  log "TIER FAILED: stopping"; exit 1
fi

# ---- 2. counts
L2="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free +showcpuaffinity"
L1="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 8 +mempool_remote_free +showcpuaffinity"
DF=dragonfly:17:6:4:1:500:300000
cs() { # tag nodes ppn pepp lps_per_pe agg workload arm end buckets srun_args launch_args
  ( export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=charades-r6 NODES=$2 PPN=$3 PEPP=$4 CPT=$((56 / $3)) \
      LPS_PER_PE=$5 LPC=16 START=15 AGG=$6 WORKLOADS=$7 ARMS=$8 END=$9 BUCKETS=${10} SRUN_ARGS="${11}" \
      EXTRA_ARGS="${12}" CAP=300 RUNS=$OUT/charades/$1
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" ) ; }
M2="--ntasks-per-node=8 --cpu-bind=none -m block:block --network=job_vni"
M1="--cpu-bind=none --network=single_node_vni"
mkdir -p $OUT/charades
cs ph_htram 2 8 7 128 pp:512 gauss:100:1000:2000 w:400 2048000 8 "$M2" "$L2"
cs ph_direct 2 8 7 128 off gauss:100:1000:2000 w:400 2048000 8 "$M2" "$L2"
cs ph_one 1 1 56 256 off gauss:100:1000:2000 w:400 2048000 8 "$M1" "$L1"
cs df_htram 2 8 7 128 wps:512 $DF w:10000 310000000 1000 "$M2" "$L2 --commit-digest=1"
cs df_direct 2 8 7 128 off $DF w:10000 310000000 1000 "$M2" "$L2 --commit-digest=1"
cs df_one 1 1 56 128 off $DF w:10000 310000000 1000 "$M1" "$L1 --commit-digest=1"
mkdir -p $OUT/deva
( export RUNS=$OUT/deva CAP=300
  WINDOW=1000 LABEL=ph_w1000 AFFINITY=1 bash $F/run_deva.sh $DB/phold-gauss-p16w7 2 --lp-per-rank=128 --start-events=15 \
    --lookahead=100 --mean=1000 --sigma=2000 --end-time=2048000 --rng=clcg4
  WINDOW=20000 LABEL=df_w20000 bash $F/run_deva.sh $DB/dragonfly-p16w7 2 --routers-per-group=17 --global-channels=6 \
    --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end-time=310000000 --rng=clcg4 )
mkdir -p $OUT/ross
ross() { # tag binary args...
  local tag=$1 bin=$2 f=$OUT/ross/$1.out; shift 2
  # FI_CXI_RX_MATCH_MODE=software: with --read-buffer=1 and the NIC's matching,
  # ROSS's GVT took 368 allreduces per GVT and dragonfly passed its cap (job
  # 6119896; results section 287). ROSS writes ross_all_lp_stats/ into the
  # working directory, so it runs in its output directory.
  ( unset FI_PROVIDER FI_MR_CACHE_MONITOR LCI_ATTR_BACKEND LCI_ATTR_OFI_PROVIDER_NAME LCI_ATTR_PACKET_SIZE LCI_ATTR_NPACKETS SLURM_CPU_BIND SRUN_CPU_BIND
    export FI_CXI_RX_MATCH_MODE=software; cd $OUT/ross
    timeout -s TERM 900 srun --kill-on-bad-exit=1 -J ross_$tag -N 2 -n 112 --ntasks-per-node=56 -c 1 --cpu-bind=cores $bin "$@" > $f 2>&1
    echo "engine=ross label=$tag rc=$? committed=$(awk '/Net Events Processed/{print $NF; exit}' $f) M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) run_s=$(awk '/Running Time/{print $(NF-1); exit}' $f)" \
      | tee -a $OUT/ross/results.txt ); }
ross ph_opt $RB/phold-gauss/phold-gauss --synch=3 --read-buffer=1 --start-events=15 --sigma=2000 --remote=0 --extramem=800000 \
  --num-lps=14336 --lookahead=100 --mean=1000 --end=2048000 --batch=16 --gvt-interval=64
ross df_optw5000 $RB/dragonfly/dragonfly --synch=3 --read-buffer=1 --extramem=800000 --batch=2 --gvt-interval=64 --max-opt-lookahead=5000 \
  --routers-per-group=17 --global-channels=6 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end=310000000

# ---- compare: one count per workload across every run, one digest per
# dragonfly run in Charades
col() { awk -F, -v k=$2 'NR == 1 {for (i = 1; i <= NF; i++) if ($i == k) c = i; next} {print $c}' $1; }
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
  want=16; [[ $f == */ph_one/* || $f == */df_one/* ]] && want=1
  got=$(grep -o "Starting Reconverse with [0-9]* process" $f | awk '{print $4}' | paste -sd' ')
  [ "$got" = $want ] || { log "PROCESS COUNT $f: '$got', want $want"; verdict=FAIL; }
done
f=$(ls $OUT/charades/ph_htram/ctl_sweep/logs/*.out | head -1)
log "affinity readback ($f):"; grep -i -E "affinity|PE-core map|set PE" $f | head -12
grep "# affinity" $OUT/deva/ph_w1000.out | head -16
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "GATE $verdict"
