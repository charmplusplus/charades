#!/bin/bash -l
#SBATCH -J pads27-C
#SBATCH -A asc050025
#SBATCH -p wide
#SBATCH -N 16
#SBATCH --exclusive
#SBATCH -t 00:50:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/C_%j.out
# Written 2026-12-10; Cpre ran as 22643111. Placement by --nodelist since
# 2026-12-11 (see below). Stage C on Anvil (results section 312,
# design approved by Ritvik 2026-12-10): the series at 1-16 nodes, three
# engines, the F1 pattern, adapted from scripts/frontier/stageC.sh with the
# launch wrappers of scripts/anvil/stageB2.sh. First argument, the job:
#   pre  sbatch scripts/anvil/stageC.sh pre        (16 nodes, at most 50 min)
#        quarter-length runs, one rep: per workload Charades' controller, one
#        fixed W and direct sends, one Devastator W, one ROSS setting, plus a
#        full-length ROSS check at 2 nodes; records the 16-node probe
#   a    sbatch -t <limit> scripts/anvil/stageC.sh a   sigma 2,000, uniform,
#        dragonfly; 5 reps (ROSS 3)
#   b    sbatch -t <limit> scripts/anvil/stageC.sh b   sigma 100, lookahead
#        10 sigma 2,000; 5 reps (ROSS 3)
#   pre1 sbatch -t 00:25:00 scripts/anvil/stageC.sh pre1   pre's phase 1 and
#        ROSS check only, after the placement fix (Cpre's phase 2 and 16-node
#        reference were alone on the allocation and stand)
# Layout: phase 1, streams of 8, 4, 2 and 1 nodes side by side on nodes 1-15
# (node 0 idle); phase 2, 16 nodes alone (only if phase 1 had no failure).
# Each stream's steps name its nodes, taken from this job's own node list:
# srun --nodelist for Charades and Devastator, mpiexec -hosts for ROSS (which
# starts only under mvapich2's mpiexec, section 302). On Anvil srun
# --relative=<i> did not keep a step on nodes i.. (Cpre 22643111: the 8-node
# stream's steps landed on the other streams' nodes), so Ritvik approved
# --nodelist inside this allocation on 2026-12-11 (Anvil only; the job itself
# never requests nodes). sacct checks every step's nodes after the first probe
# (a wrong placement stops the job) and at the end.
# Settings (sections 304 and 311): Charades 8 x 15 per node (+pemap
# 1-15,17-31,...,113-127 +lci_ndevices 15 +mempool_remote_free, srun
# --mpi=pmi2, --chdir=/tmp so its per-PE files stay off scratch); Devastator
# 16 x 7 (p<16N>w7, GASNet ibv); ROSS stock pads27, 120 ranks per node on
# Charades' 120 cores (MV2_CPU_MAPPING), 1 read buffer. 128 LPs per PE,
# worker or rank; 15 start events per LP; CLCG4.
# Probes first: Charades sigma 2,000 htram W 400 on nodes 1-2 (stop below
# 180.8 M ev/s or on a count other than 944,120,483) and on all 16 nodes
# (pre records the reference; a and b stop below 0.90 of it). A slow probe
# stops the job with exit 0. A wrong count, a wrong process count, a wrong
# ROSS binding or a failed run stops the stream and skips phase 2; a stall
# in rep 1 skips that arm after; a time guard keeps the job inside its
# limit. No diagnostics in any run.
# Dry run (on the Mac with stubs, or on Anvil): bash stageC.sh <job> prints
# every run the job would make, without running any.
# Submit: copy scripts/anvil/{env.sh,run_deva.sh,stageC.sh,stageC_caps.txt}
# and scripts/stampede3/ctl_sweep.sh to $P/scripts/, then on Anvil:
#   sbatch /anvil/scratch/x-rrao/pads27/scripts/stageC.sh pre
set -u
JOB=${1:?usage: stageC.sh pre|pre1|a|b}
case $JOB in pre|pre1|a|b) ;; *) echo "usage: stageC.sh pre|pre1|a|b"; exit 1 ;; esac
PRE=0; case $JOB in pre*) PRE=1 ;; esac
DRY=0; [ -z "${SLURM_JOB_ID:-}" ] && DRY=1
NA=${SLURM_JOB_NUM_NODES:-16}
P=${STAGEC_ROOT:-/anvil/scratch/x-rrao/pads27}; F=$P/scripts; REF=$P/stageC_refs
OUT=$P/C${JOB}_${SLURM_JOB_ID:-dry}
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) [ $DRY = 0 ] && { echo "refusing to run a job on a login node"; exit 1; } ;; esac
[ $NA = 16 ] || { log "job $JOB needs 16 nodes, has $NA"; exit 1; }
module purge >/dev/null 2>&1
source $F/env.sh
unset SLURM_NTASKS_PER_NODE SLURM_CPUS_PER_TASK   # the batch shell's geometry must not leak into the steps
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ibv; RB=$P/ROSS/build/models
S=$F/ctl_sweep.sh
CMAP=1-15,17-31,33-47,49-63,65-79,81-95,97-111,113-127
RCORES=$(for k in 0 1 2 3 4 5 6 7; do seq $((16 * k + 1)) $((16 * k + 15)); done | paste -sd: -)   # the same 120 cores
PH1="8:1 4:9 2:13 1:15"; PH2="16:0"                # nodes:first relative node
NODELIST="8 4 2 1 16"
REPS=5 RREPS=3 Q=1 WLS=""
case $JOB in
  pre|pre1) WLS="g100 g2000 uni l10 df"; REPS=1 RREPS=1 Q=4 ;;
  a) WLS="g2000 uni df" ;;
  b) WLS="g100 l10" ;;
esac
# dragonfly shapes for 120 PEs per node (section 312): nodes -> a:h
shape() { case $1 in 1) echo 17:6 ;; 2) echo 21:8 ;; 4) echo 25:12 ;; 8) echo 32:14 ;; 16) echo 39:20 ;; esac; }
if [ $DRY = 1 ]; then HOSTS=($(for i in $(seq 0 15); do printf 'a%03d ' $((900 + i)); done))
else HOSTS=($(scontrol show hostnames "$SLURM_JOB_NODELIST")); fi
hosts() { local rel=$1 n=$2 i out=""; for ((i = rel; i < rel + n; i++)); do out="$out,${HOSTS[i]}"; done; echo ${out#,}; }   # rel nodes
# every step of this job so far must sit on the nodes of a stream (or probe) of
# its size; prints each step that does not and returns 1 (sacct, run here)
place_check() { # label
  local id nn nl got s ok n=0 bad=0
  while IFS='|' read -r id nn nl; do
    case $id in *.batch|*.extern|*.interactive) continue ;; *.*) ;; *) continue ;; esac
    n=$((n + 1)) got=$(scontrol show hostnames "$nl" 2>/dev/null | sort | paste -sd, -) ok=0
    for s in $PH1 $PH2 2:1; do
      [ "${s%%:*}" = "$nn" ] && [ "$(hosts ${s##*:} $nn | tr , '\n' | sort | paste -sd, -)" = "$got" ] && ok=1
    done
    [ $ok = 1 ] || { log "PLACEMENT $1: step $id on $nn nodes $nl, not a stream's nodes"; bad=1; }
  done < <(sacct -j $SLURM_JOB_ID -n -P -o JobID,NNodes,NodeList 2>/dev/null)
  log "PLACEMENT $1: $n steps checked, $([ $bad = 0 ] && echo 'all on their stream' || echo 'some misplaced')"
  [ $n -gt 0 ] && [ $bad = 0 ]; }
log "job ${SLURM_JOB_ID:-dry} $JOB; nodes ${SLURM_JOB_NODELIST:-none} (${#HOSTS[@]}); out $OUT; workloads $WLS; reps $REPS (ROSS $RREPS); end / $Q"
log "charades-r6 $(git -C $C log --oneline -1 2>/dev/null | cut -c1-50); ROSS $(git -C $P/ROSS log --oneline -1 2>/dev/null | cut -c1-50)"
log "scripts: $(cd $F && md5sum env.sh run_deva.sh ctl_sweep.sh stageC.sh 2>/dev/null | awk '{printf "%s %s; ", $2, substr($1,1,8)}')"

# ---- checks before anything runs
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ -z "$(git -C $C status --porcelain --untracked-files=no -- src models)" ] || { log "charades-r6 src/models modified"; exit 1; }
[ "$(git -C $P/ROSS rev-parse --short=7 HEAD)" = 348e12f ] || { log "ROSS not at 348e12f"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  [ "$(nm $b | grep -c -E ' g_tw_(ctl_reach_buckets|msg_pool)$')" = 2 ] || { log "$b lacks the r6 variables"; exit 1; }
  ldd $b | grep -q "$RT/lib" || { log "$b does not link $RT"; exit 1; }
  ldd $b | grep -q "not found" && { log "$b: unresolved libraries"; exit 1; }
done
for b in $RB/phold-gauss/phold-gauss $RB/dragonfly/dragonfly; do [ -x $b ] || { log "missing $b"; exit 1; }; done
miss=0
for n in $NODELIST; do for bench in phold-gauss dragonfly; do
  x=$DB/$bench-p$((16 * n))w7
  if [ ! -x $x ] || ldd $x | grep -q "not found"; then log "missing or unresolved $x"; miss=1; fi
done; done
[ $miss = 1 ] && [ $DRY = 0 ] && { log "Devastator binaries missing: run the build job first"; exit 1; }
grep -q 'GASNET_PHYSMEM_MAX' $F/run_deva.sh && grep -q 'SRUN_EXTRA' $F/run_deva.sh || { log "run_deva.sh lacks GASNET_PHYSMEM_MAX or SRUN_EXTRA"; exit 1; }
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S || { log "$S lacks ENV_SH/SRUN_MPI"; exit 1; }
[ "$(tr ':' '\n' <<< "$RCORES" | wc -l | tr -d ' ')" = 120 ] || { log "ROSS core list is not 120 cores"; exit 1; }
# caps (s): Charades and Devastator 150 in pre, 240 after; ROSS 600 / 900 in
# pre, after it from stageC_caps.txt (lines "<workload> <nodes> <cap>")
CDCAP=240; [ $Q != 1 ] && CDCAP=150
CAPS=$F/stageC_caps.txt
rcap() { # workload nodes
  if [ $Q != 1 ]; then [ $1 = df ] && echo 900 || echo 600; return; fi
  awk -v w=$1 -v n=$2 '$1 == w && $2 == n {print $3; f=1} END {exit !f}' $CAPS 2>/dev/null || { [ $DRY = 1 ] && echo "?"; }; }
if [ $Q = 1 ] && [ $DRY = 0 ]; then for w in $WLS; do for n in $NODELIST; do
  rcap $w $n >/dev/null || { log "no ROSS cap for $w at $n nodes in $CAPS"; exit 1; }
done; done; fi
if [ $DRY = 0 ]; then
  [ "$(nproc)" = 128 ] || { log "only $(nproc) cores on the batch node: not a whole node"; exit 1; }
  [ ${#HOSTS[@]} = 16 ] || { log "${#HOSTS[@]} host names for 16 nodes"; exit 1; }
  ( module swap openmpi mvapich2/2.3.6 >/dev/null 2>&1 || module load mvapich2/2.3.6 >/dev/null 2>&1
    log "ROSS launcher: $(command -v mpiexec); $(mpiexec -info 2>/dev/null | grep -i -m2 'launcher\|version' | tr -s ' \t' ' ' | paste -sd';' -)" )
fi
[ $DRY = 1 ] && log "dry run: checks done; the runs:"
mkdir -p $OUT $REF

# ---- one run per engine; each prints one result line and appends it to $RES
ok_count() { # tag workload nodes class committed status -> status (the first ok run sets the count)
  local f=$OUT/count_$2_n$3_$4${CK:-}
  [ $6 = ok ] || { echo $6; return; }
  [ -z "$5" ] && { echo no_count; return; }
  [ -e $f ] || echo $5 > $f
  [ "$(cat $f)" = "$5" ] && echo ok || echo wrong_count; }
cls() { [ $1 = df ] && echo all || echo $2; }   # count class: dragonfly one count for all engines; PHOLD cr (Charades, ROSS) or d
cs() { # tag nodes rel workload agg charades-workload arm end buckets
  local tag=$1 N=$2 rel=$3 wl=$4 agg=$5 cw=$6 arm=$7 end=$8 bk=$9 d=$OUT/n$2/charades
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel hosts=$(hosts $rel $N) charades $tag agg=$agg $cw $arm end=$end buckets=$bk"; return; }
  mkdir -p $d
  ( export ENV_SH=$F/env.sh WORK=$P TREE=charades-r6 XPORT=ibv NODES=$N PPN=8 PEPP=15 CPT=16 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=$agg WORKLOADS=$cw ARMS=$arm END=$end BUCKETS=$bk CAP=$CDCAP RUNS=$d/$tag \
      SRUN_ARGS="--nodelist=$(hosts $rel $N) --ntasks-per-node=8 --cpu-bind=none -m block:block --chdir=/tmp" \
      EXTRA_ARGS="+pemap $CMAP +lci_ndevices 15 +mempool_remote_free"
    bash $S 1 $d/$tag.csv > $d/$tag.sweep.log 2>&1 )
  local lf=$(ls $d/$tag/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  local starts=$(grep -c "Starting Reconverse with" $lf 2>/dev/null) right=$(grep -c "Starting Reconverse with $((8 * N)) process" $lf 2>/dev/null)
  local line=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%s %s %.2f %s %s %s", $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"], $h["wall_s"], $h["mean_window"]}' $d/$tag.csv 2>/dev/null)
  local st co ra ex wa mw; read -r st co ra ex wa mw <<< "$line"
  st=${st:-fail}; [ $st = ok ] && { [ "$starts" = 1 ] && [ "$right" = 1 ] || st=wrong_procs; }
  st=$(ok_count $tag $wl $N $(cls $wl cr) "$co" $st)
  echo "engine=charades n=$N tag=$tag status=$st committed=$co M_ev_s=$ra exec_s=$ex wall=$wa mean_window=$mw" | tee -a $RES; }
dv() { # tag nodes rel workload window args...
  local tag=$1 N=$2 rel=$3 wl=$4 w=$5; shift 5
  local bin=$DB/phold-gauss-p$((16 * N))w7; [ $wl = df ] && bin=$DB/dragonfly-p$((16 * N))w7
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel hosts=$(hosts $rel $N) deva $tag $(basename $bin) W=$w $*"; return; }
  local line=$( ( export RUNS=$OUT/n$N/deva CAP=$CDCAP WINDOW=$w LABEL=$tag SRUN_EXTRA="--nodelist=$(hosts $rel $N)"
      bash $F/run_deva.sh $bin $N "$@" ) | head -1)
  local st=$(sed -n 's/.* status=\([^ ]*\).*/\1/p' <<< "$line") co=$(sed -n 's/.* committed=\([^ ]*\).*/\1/p' <<< "$line")
  st=${st:-fail}
  [ $st = ok ] && { grep -q "gasnet, $((16 * N)) process(es) x 7 worker" $OUT/n$N/deva/$tag.out || st=wrong_procs; }
  [ $st = ok ] && grep -q 'Probe of max pinnable memory' $OUT/n$N/deva/$tag.out && st=memory_probe
  st=$(ok_count $tag $wl $N $(cls $wl d) "$co" $st)
  echo "engine=deva n=$N tag=$tag status=$st $(sed 's/.* rc=/rc=/' <<< "$line")" | tee -a $RES; }
ross() { # tag nodes rel workload cap showbind binary args...
  local tag=$1 N=$2 rel=$3 wl=$4 cap=$5 sb=$6 bin=$7; shift 7
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel ross $tag cap=$cap hosts=$(hosts $rel $N) bind=$sb $(sed "s|$P/||" <<< $bin) $*"; return; }
  local d=$OUT/n$N/ross; mkdir -p $d; local f=$d/$tag.out rc
  ( module swap openmpi mvapich2/2.3.6 >/dev/null 2>&1 || module load mvapich2/2.3.6 >/dev/null 2>&1
    unset LCI_ATTR_BACKEND LCI_ATTR_PACKET_SIZE SLURM_CPU_BIND SRUN_CPU_BIND
    cd $d
    MV2_ENABLE_AFFINITY=1 MV2_CPU_MAPPING=$RCORES MV2_SHOW_CPU_BINDING=$sb \
      timeout -s TERM $cap mpiexec -hosts $(hosts $rel $N) -n $((120 * N)) -ppn 120 $bin "$@" > $f 2>&1 )
  rc=$?
  local st=ok co=$(awk '/Net Events Processed/{print $NF; exit}' $f)
  [ $rc = 124 ] && st=stall
  [ $st = ok ] && [ "$(grep -c 'Net Events Processed' $f)" != 1 ] && st=fail_rc$rc
  [ $st = ok ] && { grep -q "Found world size to be $((120 * N)) " $f || st=wrong_procs; }
  if [ $st = ok ] && [ $sb = 1 ]; then   # rank 0's node: 120 ranks, one per core, on exactly RCORES
    [ "$(grep '^RANK:' $f | awk '{print $NF}' | sort -n | paste -sd: -)" = "$RCORES" ] || st=wrong_binding
  fi
  st=$(ok_count $tag $wl $N $(cls $wl cr) "$co" $st)
  echo "engine=ross n=$N tag=$tag status=$st rc=$rc committed=$co M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) efficiency=$(awk '/Efficiency/{print $(NF-1); exit}' $f) run_s=$(awk '/: Running Time =/{print $(NF-1); exit}' $f)" | tee -a $RES; }

# ---- arms of a workload at N nodes in rep r: one token per run, engines interleaved
arms() { # workload nodes rep
  local wl=$1 N=$2 r=$3 c="" d="" o=""
  case $wl in
    g100) c="ctl:pp:2048 w200:pp:2048 w300:pp:2048 w400:pp:2048 w600:pp:2048 dir300:off"; d="500 1000 2000 4000"; o="opt cons"
          [ $Q != 1 ] && c="ctl:pp:2048 w300:pp:2048 dir300:off" d=1000 o=opt ;;
    g2000) c="ctl:pp:512 w300:pp:512 w400:pp:512 w600:pp:512 dir400:off"; d="1000 2000 4000"; o="w2000 cons"
          [ $Q != 1 ] && c="ctl:pp:512 w400:pp:512 dir400:off" d=2000 o=w2000 ;;
    uni) c="ctl:pp:512:l1:p1 w200:pp:512:l1:p1 w300:pp:512:l1:p1 w400:pp:512:l1:p1 ctl:pp:512 w300:pp:512 ctl:wps:512 w300:wps:512 dir300:off"
         d="1000 2000 4000 8000"; o="w2000 cons"
          [ $Q != 1 ] && c="ctl:pp:512:l1:p1 w300:pp:512:l1:p1 dir300:off" d=4000 o=w2000 ;;
    l10) c="ctl:wps:512 w25:wps:512 w35:wps:512 w50:wps:512 w70:wps:512 w100:wps:512 ctl:pp:512 w50:pp:512"; d="100 200 400 800"; o="opt cons"
          [ $Q != 1 ] && c="ctl:wps:512 w50:wps:512" d=200 o=opt ;;
    df) c="ctl:wps:512 w10000:wps:512 w20000:wps:512 w40000:wps:512 dir20000:off"; d="20000 40000 80000"; o="dw1250 dw2500 dw5000"
          [ $Q != 1 ] && c="ctl:wps:512 w20000:wps:512 dir20000:off" d=40000 o=dw2500 ;;
  esac
  [ $r -gt $RREPS ] && o=""
  local -a A=($c) B=($d) O=($o) out=(); local i n=${#A[@]}
  [ ${#B[@]} -gt $n ] && n=${#B[@]}; [ ${#O[@]} -gt $n ] && n=${#O[@]}
  for ((i = 0; i < n; i++)); do
    [ $i -lt ${#A[@]} ] && out+=(c:${A[i]}); [ $i -lt ${#B[@]} ] && out+=(d:${B[i]}); [ $i -lt ${#O[@]} ] && out+=(r:${O[i]})
  done
  echo "${out[*]}"; }
rev() { local a=($1) out=() i; for ((i = ${#a[@]} - 1; i >= 0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }
# one run of token t (c:<arm>:<agg>, d:<W>, r:<arm>) of workload wl at N nodes, rep r
run_tok() { # token workload nodes rel rep [showbind]
  local t=$1 wl=$2 N=$3 rel=$4 r=$5 sb=${6:-0} cw lam mean sig rem end bk ah
  case $wl in
    g100) cw=gauss:100:1000:100; lam=100 mean=1000 sig=100 rem=0 end=2048000 bk=8 ;;
    g2000) cw=gauss:100:1000:2000; lam=100 mean=1000 sig=2000 rem=0 end=2048000 bk=8 ;;
    uni) cw=steady:100:1000:1.0; lam=100 mean=1000 sig=0 rem=1.0 end=2048000 bk=8 ;;
    l10) cw=gauss:10:200:2000; lam=10 mean=200 sig=2000 rem=0 end=512000 bk=8 ;;
    df) ah=$(shape $N); cw=dragonfly:${ah%%:*}:${ah##*:}:4:1:500:300000; end=310000000 bk=1000 ;;
  esac
  [ "${FULL:-0}" = 1 ] || end=$((end / Q))
  local kind=${t%%:*} rest=${t#*:} tag
  case $kind in
    c) local arm=${rest%%:*} agg=${rest#*:} carm
       case $arm in ctl) carm=mb:0 ;; dir*) carm=w:${arm#dir} ;; w*) carm=w:${arm#w} ;; esac
       tag=${wl}_c${arm}_${agg//:/}_r$r
       cs $tag $N $rel $wl $agg $cw $carm $end $bk ;;
    d) tag=${wl}_d${rest}_r$r
       if [ $wl = df ]; then dv $tag $N $rel $wl $rest --routers-per-group=${ah%%:*} --global-channels=${ah##*:} --terminals-per-router=4 \
           --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end-time=$end --rng=clcg4
       else local ex=""; [ $wl = uni ] && ex="--remote=1.0"
         dv $tag $N $rel $wl $rest --lp-per-rank=128 --start-events=15 --lookahead=$lam --mean=$mean --sigma=$sig $ex --end-time=$end --rng=clcg4
       fi ;;
    r) tag=${wl}_r${rest}_r$r; local cap=$(rcap $wl $N)
       local ph=""; [ $wl != df ] && ph="--read-buffer=1 --start-events=15 --extramem=800000 --num-lps=$((120 * N * 128)) --lookahead=$lam --mean=$mean --end=$end --sigma=$sig --remote=$rem"
       case $rest in
         opt)  ross $tag $N $rel $wl $cap $sb $RB/phold-gauss/phold-gauss --synch=3 --batch=16 --gvt-interval=64 $ph ;;
         w*)   ross $tag $N $rel $wl $cap $sb $RB/phold-gauss/phold-gauss --synch=3 --batch=16 --gvt-interval=64 --max-opt-lookahead=${rest#w} $ph ;;
         cons) ross $tag $N $rel $wl $cap $sb $RB/phold-gauss/phold-gauss --synch=2 --batch=16 --gvt-interval=16 $ph ;;
         dw*)  ross $tag $N $rel $wl $cap $sb $RB/dragonfly/dragonfly --synch=3 --batch=2 --gvt-interval=64 --max-opt-lookahead=${rest#dw} \
                 --read-buffer=1 --extramem=800000 --routers-per-group=${ah%%:*} --global-channels=${ah##*:} --terminals-per-router=4 \
                 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end=$end ;;
       esac ;;
  esac; }
tok_cap() { # token workload nodes: the run's cap (s), for the time guard
  case ${1%%:*} in c|d) echo $CDCAP ;; r) [ $DRY = 1 ] && echo 0 || rcap $2 $3 ;; esac; }
END_EPOCH=0
if [ $DRY = 0 ]; then END_EPOCH=$(date -d "$(squeue -h -j $SLURM_JOB_ID -o %e)" +%s) || { log "no job end time"; exit 1; }; fi
left() { echo $((END_EPOCH - $(date +%s))); }

# ---- a stream: the job's workloads at N nodes, all reps
stream() { # nodes rel
  local N=$1 rel=$2 r wl t list longest=0 lcd=0 lr=0 tcd tr t0 t1 arm need sb bound=0
  RES=$OUT/results_n$N.txt
  for ((r = 1; r <= REPS; r++)); do
    # the next rep needs 1.3 x (its Charades and Devastator part + its ROSS part, if any) + 5 min
    need=$lcd; [ $r -le $RREPS ] && need=$((need + lr)); need=$((need * 13 / 10 + 300))
    if [ $DRY = 0 ] && [ $r -gt 1 ] && [ $(left) -lt $need ]; then
      log "TIME GUARD n=$N: $(left) s left, rep needs about $need s: reps $r-$REPS dropped"; echo "n=$N reps $r-$REPS" >> $OUT/time_guard; break
    fi
    t0=$(date +%s) tcd=0 tr=0
    local wls=$WLS; [ $((r % 2)) = 0 ] && wls=$(rev "$WLS")
    for wl in $wls; do
      list=$(arms $wl $N $r); [ $((r % 2)) = 0 ] && list=$(rev "$list")
      for t in $list; do
        [ -e $OUT/STOP ] && { log "n=$N: STOP ($(cat $OUT/STOP)); stream ends"; return; }
        arm=${wl}_${t//:/}
        [ -e $OUT/skip_n${N}_$arm ] && { echo "skip n=$N $t ($wl): stalled in rep 1"; continue; }
        if [ $DRY = 0 ] && [ $(left) -lt $(( $(tok_cap $t $wl $N) + 180 )) ]; then
          log "TIME GUARD n=$N: $(left) s left, below this run's cap + 180 s: stream ends"; echo "n=$N" >> $OUT/time_guard; return
        fi
        sb=0; case $t in r:*) [ $bound = 0 ] && sb=1 bound=1 ;; esac   # the stream's first ROSS run prints its binding
        t1=$(date +%s)
        local line=$(run_tok $t $wl $N $rel $r $sb)
        echo "$line"
        case $t in r:*) tr=$((tr + $(date +%s) - t1)) ;; *) tcd=$((tcd + $(date +%s) - t1)) ;; esac
        [ $DRY = 1 ] && continue
        case "$line" in
          *status=ok\ *) ;;
          *status=stall*) [ $r = 1 ] && touch $OUT/skip_n${N}_$arm ;;
          *) echo "n=$N $wl $t rep $r: $(sed -n 's/.*\(status=[^ ]*\).*/\1/p' <<< "$line")" >> $OUT/STOP; log "n=$N: FAILED: $line"; return ;;
        esac
      done
    done
    # pre: a full-length ROSS run at 2 nodes, side by side with the other streams,
    # against section 311's 39.39 M ev/s (sigma 2,000, optimistic W 2,000)
    if [ $PRE = 1 ] && [ $N = 2 ]; then
      local line=$(CK=_full FULL=1 run_tok r:w2000 g2000 2 $rel full 0); echo "$line"
      [ $DRY = 0 ] && log "ROSS CHECK 2 nodes, full length: $(grep -o 'M_ev_s=[^ ]*' <<< "$line") (section 311: 39.39; placement passes at 33.5-45.3); $(grep -o 'status=[^ ]*' <<< "$line"); $(grep -o 'committed=[^ ]*' <<< "$line") (expect 944120483)"
    fi
    local dt=$(( $(date +%s) - t0 )); [ $dt -gt $longest ] && longest=$dt
    [ $tcd -gt $lcd ] && lcd=$tcd; [ $tr -gt $lr ] && lr=$tr
    echo $longest > $OUT/longest_rep_n$N
    log "n=$N REP $r DONE (${dt} s)"
  done; }
phase() { # "nodes:rel ..."
  local s
  for s in $1; do
    if [ $DRY = 1 ]; then stream ${s%%:*} ${s##*:} > $OUT/plan_n${s%%:*}.txt; else stream ${s%%:*} ${s##*:} > $OUT/stream_n${s%%:*}.log 2>&1 & fi
  done
  wait; }

# ---- probes
probe() { # nodes rel -> M ev/s (empty if the run failed or miscounted)
  RES=$OUT/probes.txt
  local line=$(cs probe_n$1 $1 $2 probe pp:512 gauss:100:1000:2000 w:400 2048000 8)
  echo "$line" >&2
  [[ "$line" == *"status=ok "* ]] || return 0
  [ $1 = 2 ] && [[ "$line" != *"committed=944120483 "* ]] && return 0
  sed -n 's/.*M_ev_s=\([^ ]*\).*/\1/p' <<< "$line"; }
if [ $DRY = 0 ]; then
  rate=$(probe 2 1)
  log "PROBE 2 nodes: ${rate:-failed} M ev/s (stop below 180.8)"
  [ -n "$rate" ] || { log "PROBE failed or wrong count: stopping"; exit 1; }
  awk -v r=$rate 'BEGIN{exit !(r < 180.8)}' && { log "PROBE below 180.8: slow allocation, stopping"; exit 0; }
  place_check "after the probe" || { sleep 30; place_check "after the probe, again" || { log "the probe's step is not on nodes 1-2 (or sacct failed): stopping"; exit 1; }; }
  if [ $PRE = 0 ]; then   # pre probes 16 nodes after phase 1; pre1 keeps pre's reference (Charades' first runs beyond 2 nodes here)
    rate=$(probe 16 0)
    [ -n "$rate" ] || { log "PROBE at 16 nodes failed: stopping"; exit 1; }
    ref=$(cat $REF/probe_n16.txt 2>/dev/null)
    [ -n "$ref" ] || { log "no 16-node probe reference ($REF/probe_n16.txt): stopping"; exit 1; }
    log "PROBE 16 nodes: $rate M ev/s (reference $ref; stop below $(awk -v r=$ref 'BEGIN{printf "%.1f", 0.9 * r}'))"
    awk -v r=$rate -v f=$ref 'BEGIN{exit !(r < 0.9 * f)}' && { log "PROBE below 0.90 of the reference: stopping"; exit 0; }
  fi
fi
pre_probe16() { # pre only, after phase 1: record the 16-node reference; a failure stops phase 2
  [ $DRY = 1 ] && { echo "plan n=16 rel=0 charades probe_n16 (the reference)"; return 0; }
  local rate=$(probe 16 0)
  [ -n "$rate" ] || { echo "probe at 16 nodes failed" >> $OUT/STOP; log "PROBE at 16 nodes failed"; return; }
  echo $rate > $REF/probe_n16.txt; log "PROBE 16 nodes: $rate M ev/s (recorded as the reference)"; }

# ---- the job
log "PHASE 1: $PH1"; phase "$PH1"; log "PHASE 1 DONE"
[ $JOB = pre ] && [ ! -e $OUT/STOP ] && pre_probe16
if [ $JOB = pre1 ]; then log "PHASE 2 not run: pre1 is phase 1 only"
elif [ -e $OUT/STOP ]; then log "PHASE 2 not run: $(cat $OUT/STOP)"
elif [ $DRY = 0 ] && [ $(left) -lt $(( $(cat $OUT/longest_rep_n8 2>/dev/null || echo 600) * 13 / 10 + 300 )) ]; then
  log "TIME GUARD: $(left) s left: phase 2 not run"; echo "phase 2" >> $OUT/time_guard
else log "PHASE 2: $PH2"; phase "$PH2"; log "PHASE 2 DONE"; fi
if [ $DRY = 1 ]; then
  for f in $OUT/plan_n*.txt; do n=${f##*_n}; n=${n%.txt}; printf '  n=%-3s %4d runs (charades %d, deva %d, ross %d)\n' $n $(grep -c '^plan' $f) $(grep -c ' charades ' $f) $(grep -c ' deva ' $f) $(grep -c ' ross ' $f); done
  log "dry run: plans in $OUT/plan_n*.txt"; exit 0
fi

# ---- remove Charades' per-PE files from every node's /tmp
timeout 120 srun -N $NA --ntasks-per-node=1 bash -c 'rm -f /tmp/gvt_*.out' >/dev/null 2>&1 || log "cleanup of /tmp failed (rc $?)"

# ---- summary
place_check "at the end" || echo "placement: steps outside their stream's nodes (see the log)" >> $OUT/STOP
cat $OUT/results_n*.txt > $OUT/results.txt 2>/dev/null
log "counts per workload, node count and class (each must hold one value):"
for f in $OUT/count_*; do printf '  %s: %s\n' ${f##*/count_} "$(cat $f)"; done
grep -h -v "status=ok " $OUT/results.txt | head -20
log "median M ev/s per arm (higher is better):"
for n in $NODELIST; do
  for t in $(grep " n=$n " $OUT/results.txt | grep -o 'tag=[^ ]*' | sed -E 's/tag=//; s/_r[0-9a-z]+$//' | sort -u); do
    v=$(grep -E " n=$n tag=${t}_r[0-9a-z]+ " $OUT/results.txt | grep "status=ok " | grep -o 'M_ev_s=[0-9.]*' | cut -d= -f2 | sort -n | paste -sd' ' -)
    printf '  n=%-3s %-26s %s  median %s\n' $n $t "${v:--}" "$(echo "${v:-}" | awk '{n=split($0,x," "); if (!n) print "-"; else if (n%2) print x[(n+1)/2]; else printf "%.3f\n", (x[n/2]+x[n/2+1])/2}')"
  done
done
log "longest rep per stream (s): $(for n in $NODELIST; do printf 'n=%s %s; ' $n "$(cat $OUT/longest_rep_n$n 2>/dev/null || echo -)"; done)"
[ -e $OUT/STOP ] && log "STOPPED: $(cat $OUT/STOP)"
[ -e $OUT/time_guard ] && log "time guard ended streams: $(tr '\n' ' ' < $OUT/time_guard)"
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed
[ $PRE = 1 ] && { [ -e $OUT/STOP ] && log "PREFLIGHT FAIL" || log "PREFLIGHT runs done: check counts, bindings, the ROSS check and the times"; }
log "STAGE C $JOB DONE"
[ -e $OUT/STOP ] && exit 1   # a failed run or a wrong count; a slow probe exits 0 above
exit 0
