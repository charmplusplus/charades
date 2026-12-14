#!/bin/bash
#SBATCH -J pads27-C
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -t 02:00:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/C_%j.out
# Verified in part: pre16 and pre ran clean (jobs 6130840 and 6131213, results
# sections 300 and 301); the timing jobs are not yet verified. Stage C on Frontier (results section 297, design): the
# series at 1-64 nodes, three engines, the F1 pattern. First argument, the job:
#   pre16  sbatch -N 16 -q debug scripts/frontier/stageC.sh pre16
#          preflight in 16 nodes: streams of 8, 4, 2 and 1 nodes side by side
#          (node 0 idle), then 16 alone; all five workloads, every arm once,
#          quarter-length runs; phase 2 only if phase 1 had no failure
#   pre    sbatch -N 64 scripts/frontier/stageC.sh pre
#          the same in 64 nodes: 32, 16, 8, 4, 2 and 1 side by side, then 64
#   p1     sbatch -N 64 ... p1   sigma 2,000 and uniform, 5 reps (ROSS 3)
#   p2     sbatch -N 64 ... p2   sigma 100 and lookahead 10 sigma 2,000
#   d      sbatch -N 64 ... d    dragonfly at 1-32 nodes (phase 1 only)
#   d64    sbatch -N 64 ... d64  dragonfly at 64 nodes (phase 2 only)
# After pre16 (section 300) the timing jobs drop two ROSS arms that pre16 showed
# redundant (sigma 100 optimistic at 2+ nodes: 0.24-0.25 of conservative; the
# second dragonfly window: W 10,000 within 1% of 20,000), and every grid whose
# best sat at an edge gains a step (Charades W 600 on sigma 2,000 and uniform,
# 40,000 on dragonfly; Devastator 250 on sigma 100, 4,000 on uniform). The pre
# jobs keep every arm. After pre (section 301): p1 and p2 are split by
# workload as above (p1 projected 109 min as sigma 2,000, uniform and sigma
# 100), Charades and Devastator caps rise from 150 to 240 s (Charades'
# controller on wps:512, uniform, 64 nodes projected 122 s), Devastator gains
# W 5,000 on dragonfly (its best was W 10,000, the grid's edge, at 32 and 64
# nodes; W 5,000 ran clean at 2 nodes in job 6121965), and ROSS's caps come
# from stageC_caps.txt. After p1 (section 308): Charades runs with --chdir=/tmp,
# so its per-PE statistics files (gvt_<pe>.out, unused) go to node-local /tmp
# rather than Lustre (582,369 files in p1); its inputs are all absolute paths.
# Section 315 (2026-12-11) adds 128 and 256 nodes, each alone in its own job,
# with each engine's headline arms only (Charades' controller and its 64-node
# best fixed W; Devastator's 64-node best W and the runner-up; ROSS's one arm;
# no ROSS dragonfly at 256 nodes, whose 1.92M LPs its model refuses):
#   x2       sbatch -N 2 -q debug -t 0:30:00 ... x2   smoke test of these code
#            paths at 2 nodes (quarter length, one rep, its own 2-node probe)
#   x128pre  sbatch -N 128 -t 0:45:00 ... x128pre     quarter length, one rep;
#            records the 128-node probe reference
#   x128     sbatch -N 128 -t 2:30:00 ... x128        full length, 3 reps
#   x256pre  sbatch -N 256 -t 1:00:00 ... x256pre
#   x256     sbatch -N 256 -t 3:00:00 ... x256
# Above 64 nodes Charades runs with PMI_MAX_KVS_ENTRIES = 2 x processes^2 (the
# paper's LCI writes one PMI key per pair of processes; ACIC ran 8.4M at 2,048
# processes), and the Charades and Devastator cap is 480 s (LCI's start takes
# about 15-18 s at 1,024 processes and 104-113 s at 2,048).
# Dry run (login node): bash scripts/frontier/stageC.sh <job> [nodes]: checks
# the builds and prints every run the job would make, without running any.
# Settings (section 297): 8 x 7 per node, default NIC, LCI pool 16,384
# (env.sh); ROSS per section 289's option (b) with software matching; ROSS's
# dragonfly window 20,000 (sections 299, 300). Engines and arms are
# interleaved per workload, the order reversed in even reps. Probes first:
# Charades sigma 2,000 htram W 400 on nodes 1-2 (stop below 96.4 M ev/s) and
# on every node (pre jobs record the reference; later jobs stop below 0.90 of
# it). A wrong count or a failed run stops the job; a stall in rep 1 skips
# that arm after; a time guard keeps every job inside its limit. No
# diagnostics. Submit from the repository root.
set -u
JOB=${1:?usage: stageC.sh pre16|pre|p1|p2|d|d64|x2|x128pre|x128|x256pre|x256 [nodes, dry run only]}
case $JOB in pre16) WANT=16 ;; pre|p1|p2|d|d64) WANT=64 ;; x2) WANT=2 ;; x128pre|x128) WANT=128 ;; x256pre|x256) WANT=256 ;;
  *) echo "usage: stageC.sh pre16|pre|p1|p2|d|d64|x2|x128pre|x128|x256pre|x256"; exit 1 ;; esac
XA=0; case $JOB in x*) XA=1 ;; esac   # section 315: headline arms, one node count alone
PRE=0; case $JOB in pre16|pre|x2|x128pre|x256pre) PRE=1 ;; esac
DRY=0; [ -z "${SLURM_JOB_ID:-}" ] && DRY=1
NA=${SLURM_JOB_NUM_NODES:-${2:-$WANT}}
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
BASE=/lustre/orion/csc710/proj-shared/$USER/pads27; REF=$BASE/stageC_refs
OUT=$BASE/C${JOB}_${SLURM_JOB_ID:-dry}
log() { echo "[$(date +%T)] $*"; }
[ $NA = $WANT ] || { log "job $JOB needs $WANT nodes, has $NA"; exit 1; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
# Charades' build: the paper's, except x256pre and x256, which run the build on LCI
# pads27-psm2-allgather (cfa1ba3 = 82ff447 + upstream 0674802: one PMI key per
# process at start-up, not one per pair; 2-node A/B check job 6164510, rates
# 0.990-1.008 of the paper's build; results section 320)
CTREE=charades-r6; case $JOB in x256pre|x256) CTREE=charades-r6-ag ;; esac
S=$R/scripts/stampede3/ctl_sweep.sh; DB=$P/deva/bin/ofi-cxi; C=$P/$CTREE
RE=$P/ROSS-early/build/models/phold-gauss/phold-gauss; RS=$P/ROSS/build/models/phold-gauss/phold-gauss; RD=$P/ROSS/build/models/dragonfly/dragonfly
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
L8="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
# streams: nodes:first relative node; phase 1 side by side (node 0 idle), phase 2 alone
if [ $NA = 16 ]; then PH1="8:1 4:9 2:13 1:15"; PH2="16:0"; else PH1="32:1 16:33 8:49 4:57 2:61 1:63"; PH2="64:0"; fi
[ $XA = 1 ] && PH1="" PH2="$NA:0"
REPS=5 RREPS=3 Q=1 DO1=1 DO2=1 WLS=""
case $JOB in
  pre16|pre) WLS="g100 g2000 uni l10 df"; REPS=1 RREPS=1 Q=4 ;;
  p1) WLS="g2000 uni" ;;
  p2) WLS="g100 l10" ;;
  d)  WLS="df"; DO2=0 ;;
  d64) WLS="df"; DO1=0 ;;
  x2|x128pre|x256pre) WLS="g2000 uni g100 l10 df"; DO1=0; REPS=1 RREPS=1 Q=4 ;;
  x128|x256) WLS="g2000 uni g100 l10 df"; DO1=0; REPS=3 RREPS=3 ;;
esac
NODELIST=""; [ $DO1 = 1 ] && NODELIST="$NODELIST $(for s in $PH1; do printf '%s ' ${s%%:*}; done)"; [ $DO2 = 1 ] && NODELIST="$NODELIST ${PH2%%:*}"
# dragonfly shapes for 56 PEs per node (MACHINES.md section 7.4): nodes -> a:h
shape() { case $1 in 1) echo 12:6 ;; 2) echo 17:6 ;; 4) echo 21:8 ;; 8) echo 24:12 ;; 16) echo 33:12 ;; 32) echo 45:14 ;; 64) echo 45:28 ;; 128) echo 56:34 ;; 256) echo 75:38 ;; esac; }
log "job ${SLURM_JOB_ID:-dry} $JOB; $NA nodes ${SLURM_JOB_NODELIST:-}; out $OUT; workloads $WLS; node counts$NODELIST; reps $REPS (ROSS $RREPS); end / $Q"
log "repo $(git -C $R log --oneline -1 | cut -c1-60)"
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "$CTREE not at 9f7480a"; exit 1; }
RTW=charm-pads; [ $CTREE = charades-r6-ag ] && RTW=charm-pads-ag
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  ldd $b 2>/dev/null | grep -q "$P/$RTW/reconverse-linux-x86_64" || { log "$b does not link $P/$RTW"; exit 1; }
done
log "Charades: $C, runtime $P/$RTW"
[ "$(git -C $P/ROSS rev-parse --short=7 HEAD)" = 348e12f ] || { log "ROSS not at 348e12f"; exit 1; }
[ "$(git -C $P/ROSS-early rev-parse --short=7 HEAD)" = 0151c04 ] || { log "ROSS-early not at 0151c04"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $RE $RS $RD; do [ -x $b ] || { log "missing $b"; exit 1; }; done
for n in $NODELIST; do for bench in phold-gauss dragonfly; do
  [ -x $DB/$bench-p$((8 * n))w7 ] || { log "missing $DB/$bench-p$((8 * n))w7"; exit 1; }
done; done
# Charades and Devastator cap (s): 150 in the pre jobs, 240 after (section 301)
CDCAP=240; [ $Q != 1 ] && CDCAP=150
[ $XA = 1 ] && CDCAP=480   # section 315: LCI's start grows with processes^2
# ROSS caps (s): pre jobs fixed; timing jobs from stageC_caps.txt (set from the
# preflight's times; lines "<workload> <nodes> <cap>", workload g100 g2000 uni l10 df)
CAPS=$F/stageC_caps.txt
rcap() { # workload nodes
  if [ $Q != 1 ]; then [ $1 = df ] && echo 900 || echo 600; return; fi
  awk -v w=$1 -v n=$2 '$1 == w && $2 == n {print $3; f=1} END {exit !f}' $CAPS 2>/dev/null || { [ $DRY = 1 ] && echo "?"; }; }
# every timing job, dry runs included (x256 6166660 stopped here on df at 256
# nodes, which a dry run did not check; section 315: ROSS runs no dragonfly there)
if [ $Q = 1 ]; then for w in $WLS; do for n in $NODELIST; do
  [ $XA = 1 ] && [ $w = df ] && [ $n -ge 256 ] && continue
  awk -v w=$w -v n=$n '$1 == w && $2 == n {f=1} END {exit !f}' $CAPS 2>/dev/null || { log "no ROSS cap for $w at $n nodes in $CAPS"; exit 1; }
done; done; fi
[ $DRY = 1 ] && log "dry run: checks passed; the runs:"
mkdir -p $OUT $REF

# ---- one run per engine; each prints one result line and appends it to $RES
ok_count() { # tag workload nodes committed status -> status (sets the cell's count on its first ok run)
  local f=$OUT/count_$2_n$3
  [ $5 = ok ] || { echo $5; return; }
  [ -z "$4" ] && { echo no_count; return; }
  [ -e $f ] || echo $4 > $f
  [ "$(cat $f)" = "$4" ] && echo ok || echo wrong_count; }
cs() { # tag nodes rel workload agg charades-workload arm end buckets
  local tag=$1 N=$2 rel=$3 wl=$4 agg=$5 cw=$6 arm=$7 end=$8 bk=$9 net=--network=job_vni d=$OUT/n$2/charades
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel charades $tag agg=$agg $cw $arm end=$end buckets=$bk"; return; }
  [ $N = 1 ] && net=--network=single_node_vni
  mkdir -p $d
  local kvs=300000; [ $N -gt 64 ] && [ $CTREE = charades-r6 ] && kvs=$((2 * 64 * N * N))   # the paper's LCI: 2 x (8 N)^2 keys above 64 nodes (section 315)
  ( export PMI_MAX_KVS_ENTRIES=$kvs ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=$CTREE NODES=$N PPN=8 PEPP=7 CPT=7 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=$agg WORKLOADS=$cw ARMS=$arm END=$end BUCKETS=$bk CAP=$CDCAP RUNS=$d/$tag \
      SRUN_ARGS="--relative=$rel --ntasks-per-node=8 --cpu-bind=none -m block:block --chdir=/tmp $net" EXTRA_ARGS="$L8"
    bash $S 1 $d/$tag.csv > $d/$tag.sweep.log 2>&1 )
  local lf=$(ls $d/$tag/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  local starts=$(grep -c "Starting Reconverse with" $lf 2>/dev/null) right=$(grep -c "Starting Reconverse with $((8 * N)) process" $lf 2>/dev/null)
  local line=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%s %s %.2f %s %s %s", $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"], $h["wall_s"], $h["mean_window"]}' $d/$tag.csv 2>/dev/null)
  local st co ra ex wa mw; read -r st co ra ex wa mw <<< "$line"
  st=${st:-fail}; [ $st = ok ] && { [ "$starts" = 1 ] && [ "$right" = 1 ] || st=wrong_procs; }
  st=$(ok_count $tag $wl $N "$co" $st)
  echo "engine=charades n=$N tag=$tag status=$st committed=$co M_ev_s=$ra exec_s=$ex wall=$wa mean_window=$mw" | tee -a $RES; }
dv() { # tag nodes rel workload window args...
  local tag=$1 N=$2 rel=$3 wl=$4 w=$5; shift 5
  local bin=$DB/phold-gauss-p$((8 * N))w7; [ $wl = df ] && bin=$DB/dragonfly-p$((8 * N))w7
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel deva $tag $(basename $bin) W=$w $*"; return; }
  local line=$( ( export RUNS=$OUT/n$N/deva CAP=$CDCAP WINDOW=$w NEAR_NIC=0 LABEL=$tag SRUN_EXTRA="--relative=$rel"
      bash $F/run_deva.sh $bin $N "$@" ) | head -1)
  local st=$(sed -n 's/.* status=\([^ ]*\).*/\1/p' <<< "$line") co=$(sed -n 's/.* committed=\([^ ]*\).*/\1/p' <<< "$line")
  st=${st:-fail}
  [ $st = ok ] && { grep -q "gasnet, $((8 * N)) process(es) x 7 worker" $OUT/n$N/deva/$tag.out || st=wrong_procs; }
  st=$(ok_count $tag $wl $N "$co" $st)
  echo "engine=deva n=$N tag=$tag status=$st $(sed 's/.* rc=/rc=/' <<< "$line")" | tee -a $RES; }
ross() { # tag nodes rel workload cap binary args...
  local tag=$1 N=$2 rel=$3 wl=$4 cap=$5 bin=$6; shift 6
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel ross $tag cap=$cap $(sed "s|$P/||" <<< $bin) $*"; return; }
  local d=$OUT/n$N/ross net=--network=job_vni; mkdir -p $d; local f=$d/$tag.out
  [ $N = 1 ] && net=--network=single_node_vni
  ( cd $d
    unset FI_PROVIDER FI_MR_CACHE_MONITOR LCI_ATTR_BACKEND LCI_ATTR_OFI_PROVIDER_NAME LCI_ATTR_PACKET_SIZE LCI_ATTR_NPACKETS SLURM_CPU_BIND SRUN_CPU_BIND
    export FI_CXI_RX_MATCH_MODE=software
    timeout -s TERM $cap srun $net --relative=$rel --kill-on-bad-exit=1 -J rc_$tag -N $N -n $((56 * N)) --ntasks-per-node=56 -c 1 --cpu-bind=cores \
      $bin "$@" > $f 2>&1 )
  local rc=$? st=ok
  [ $rc = 124 ] && { st=stall; local sid=$(squeue -h -s -j $SLURM_JOB_ID -o "%i %j" | awk -v j=rc_$tag '$2==j {print $1}'); [ -n "$sid" ] && scancel $sid; }
  local co=$(awk '/Net Events Processed/{print $NF; exit}' $f)
  [ $st = ok ] && [ $rc != 0 ] && st=fail_rc$rc
  [ $st = ok ] && { grep -q "Found world size to be $((56 * N)) " $f || st=wrong_procs; }
  st=$(ok_count $tag $wl $N "$co" $st)
  echo "engine=ross n=$N tag=$tag status=$st rc=$rc committed=$co M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) efficiency=$(awk '/Efficiency/{print $(NF-1); exit}' $f) run_s=$(awk '/: Running Time =/{print $(NF-1); exit}' $f)" | tee -a $RES; }

# ---- arms of a workload at N nodes in rep r: one token per run, engines interleaved
arms() { # workload nodes rep
  local wl=$1 N=$2 r=$3 c="" d="" o="" a
  if [ $XA = 1 ]; then   # section 315: each engine's headline arms
    case $wl in
      g2000) c="ctl:pp:512 w600:pp:512"; d="2000 4000"; o="opt" ;;
      uni) c="ctl:pp:512:l1:p1 w600:pp:512:l1:p1"; d="1000 2000"; o="opt" ;;
      g100) c="ctl:pp:2048 w600:pp:2048"; d="500 1000"; o="cons" ;;
      l10) c="ctl:wps:512 w100:wps:512"; d="400 800"; o="opt" ;;
      df) c="ctl:wps:512 w20000:wps:512"; d="10000 20000"; o="dw20000"; [ $N -ge 256 ] && o="" ;;
    esac
  else
  case $wl in
    g100) c="ctl:pp:2048 w200:pp:2048 w300:pp:2048 w400:pp:2048 w600:pp:2048 dir300:off"; d="250 500 1000 2000 4000"; o="opt cons"
          [ $Q = 1 ] && [ $N -gt 1 ] && o="cons" ;;
    g2000) c="ctl:pp:512 w200:pp:512 w300:pp:512 w400:pp:512 w600:pp:512 dir300:off"; d="1000 2000 4000"; o="opt" ;;
    uni) c="ctl:pp:512:l1:p1 w200:pp:512:l1:p1 w300:pp:512:l1:p1 w400:pp:512:l1:p1 w600:pp:512:l1:p1 ctl:wps:512 w300:wps:512 ctl:pp:512 w300:pp:512 dir300:off"; d="500 1000 2000 4000"; o="opt" ;;
    l10) c="ctl:wps:512 w25:wps:512 w35:wps:512 w50:wps:512 w70:wps:512 w100:wps:512 ctl:pp:512 w50:pp:512"; d="100 200 400 800"; o="opt cons" ;;
    df) c="ctl:wps:512 w5000:wps:512 w10000:wps:512 w20000:wps:512 w40000:wps:512 dir10000:off"; d="10000 20000 40000"; o="dw20000 dw10000"
        [ $Q = 1 ] && o="dw20000" && d="5000 $d" ;;
  esac
  fi
  [ $N = 1 ] && [ $wl != df ] && o="$o sopt scons"
  [ $r -gt $RREPS ] && o=""
  local -a A=($c) B=($d) O=($o) out=(); local i n=${#A[@]}
  [ ${#B[@]} -gt $n ] && n=${#B[@]}; [ ${#O[@]} -gt $n ] && n=${#O[@]}
  for ((i = 0; i < n; i++)); do
    [ $i -lt ${#A[@]} ] && out+=(c:${A[i]}); [ $i -lt ${#B[@]} ] && out+=(d:${B[i]}); [ $i -lt ${#O[@]} ] && out+=(r:${O[i]})
  done
  echo "${out[*]}"; }
rev() { local a=($1) out=() i; for ((i=${#a[@]}-1; i>=0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }
# one run of token t (c:<arm>:<agg>, d:<W>, r:<arm>) of workload wl at N nodes, rep r
run_tok() { # token workload nodes rel rep
  local t=$1 wl=$2 N=$3 rel=$4 r=$5 cw lam mean sig rem end bk ah
  case $wl in
    g100) cw=gauss:100:1000:100; lam=100 mean=1000 sig=100 rem=0 end=2048000 bk=8 ;;
    g2000) cw=gauss:100:1000:2000; lam=100 mean=1000 sig=2000 rem=0 end=2048000 bk=8 ;;
    uni) cw=steady:100:1000:1.0; lam=100 mean=1000 sig=0 rem=1.0 end=2048000 bk=8 ;;
    l10) cw=gauss:10:200:2000; lam=10 mean=200 sig=2000 rem=0 end=512000 bk=8 ;;
    df) ah=$(shape $N); cw=dragonfly:${ah%%:*}:${ah##*:}:4:1:500:300000; end=310000000 bk=1000 ;;
  esac
  end=$((end / Q))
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
       local ph=""; [ $wl != df ] && ph="--start-events=15 --extramem=800000 --num-lps=$((56 * N * 128)) --lookahead=$lam --mean=$mean --end=$end --sigma=$sig --remote=$rem"
       case $rest in
         opt)  ross $tag $N $rel $wl $cap $RE --read-buffer=64 $ph --synch=3 --batch=16 --gvt-interval=64 ;;
         cons) ross $tag $N $rel $wl $cap $RE --read-buffer=64 $ph --synch=2 --batch=16 --gvt-interval=16 ;;
         sopt) ross $tag $N $rel $wl $cap $RS --read-buffer=1 $ph --synch=3 --batch=16 --gvt-interval=64 ;;
         scons) ross $tag $N $rel $wl $cap $RS --read-buffer=1 $ph --synch=2 --batch=16 --gvt-interval=16 ;;
         dw*)  ross $tag $N $rel $wl $cap $RD --synch=3 --read-buffer=1 --extramem=800000 --batch=2 --gvt-interval=64 --max-opt-lookahead=${rest#dw} \
                 --routers-per-group=${ah%%:*} --global-channels=${ah##*:} --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end=$end ;;
       esac ;;
  esac; }
tok_cap() { # token workload nodes: the run's cap (s), for the time guard
  case ${1%%:*} in c|d) echo $CDCAP ;; r) [ $DRY = 1 ] && echo 0 || rcap $2 $3 ;; esac; }
END_EPOCH=0
if [ $DRY = 0 ]; then END_EPOCH=$(date -d "$(squeue -h -j $SLURM_JOB_ID -o %e)" +%s) || { log "no job end time"; exit 1; }; fi
left() { echo $((END_EPOCH - $(date +%s))); }

# ---- a stream: the job's workloads at N nodes, all reps
stream() { # nodes rel
  local N=$1 rel=$2 r wl t list longest=0 lcd=0 lr=0 tcd tr t0 t1 tag arm need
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
        t1=$(date +%s)
        local line=$(run_tok $t $wl $N $rel $r)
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
  [ $1 = 2 ] && [[ "$line" != *"committed=440561386 "* ]] && return 0
  sed -n 's/.*M_ev_s=\([^ ]*\).*/\1/p' <<< "$line"; }
if [ $DRY = 0 ]; then
  if [ $NA = 2 ]; then rate=$(probe 2 0); else rate=$(probe 2 1); fi
  log "PROBE 2 nodes: ${rate:-failed} M ev/s (stop below 96.4)"
  [ -n "$rate" ] || { log "PROBE failed or wrong count: stopping"; exit 1; }
  awk -v r=$rate 'BEGIN{exit !(r < 96.4)}' && { log "PROBE below 96.4: slow allocation, stopping"; exit 0; }
  if [ $NA = 2 ]; then log "PROBE at $NA nodes: the 2-node probe above"; else
  rate=$(probe $NA 0)
  [ -n "$rate" ] || { log "PROBE at $NA nodes failed: stopping"; exit 1; }
  ref=$(cat $REF/probe_n$NA.txt 2>/dev/null)
  if [ $PRE = 1 ]; then
    echo $rate > $REF/probe_n$NA.txt; log "PROBE $NA nodes: $rate M ev/s (recorded as the reference)"
  else
    [ -n "$ref" ] || { log "no $NA-node probe reference ($REF/probe_n$NA.txt): stopping"; exit 1; }
    log "PROBE $NA nodes: $rate M ev/s (reference $ref; stop below $(awk -v r=$ref 'BEGIN{printf "%.1f", 0.9 * r}'))"
    awk -v r=$rate -v f=$ref 'BEGIN{exit !(r < 0.9 * f)}' && { log "PROBE below 0.90 of the reference: stopping"; exit 0; }
  fi
  fi
fi

# ---- the job
[ $DO1 = 1 ] && { log "PHASE 1: $PH1"; phase "$PH1"; log "PHASE 1 DONE"; }
if [ $DO2 = 1 ]; then
  if [ -e $OUT/STOP ]; then log "PHASE 2 not run: $(cat $OUT/STOP)"
  elif [ $DRY = 0 ] && [ $DO1 = 1 ] && [ $(left) -lt $(( $(cat $OUT/longest_rep_n${PH1%%:*} 2>/dev/null || echo 600) * 13 / 10 + 300 )) ]; then
    log "TIME GUARD: $(left) s left: phase 2 not run"
  else log "PHASE 2: $PH2"; phase "$PH2"; log "PHASE 2 DONE"; fi
fi
if [ $DRY = 1 ]; then
  for f in $OUT/plan_n*.txt; do n=${f##*_n}; n=${n%.txt}; printf '  n=%-3s %4d runs (charades %d, deva %d, ross %d)\n' $n $(grep -c '^plan' $f) $(grep -c ' charades ' $f) $(grep -c ' deva ' $f) $(grep -c ' ross ' $f); done
  log "dry run: plans in $OUT/plan_n*.txt"; exit 0
fi

# ---- remove Charades' per-PE files from every node's /tmp (section 308)
[ $DRY = 0 ] && { timeout 120 srun -N $NA --ntasks-per-node=1 --network=job_vni bash -c 'rm -f /tmp/gvt_*.out' >/dev/null 2>&1 || log "cleanup of /tmp failed (rc $?)"; }

# ---- summary
cat $OUT/results_n*.txt > $OUT/results.txt 2>/dev/null
log "counts per workload and node count (each must hold one value):"
for f in $OUT/count_*; do printf '  %s: %s\n' ${f##*/count_} "$(cat $f)"; done
grep -h -v "status=ok " $OUT/results.txt | head -20
log "median M ev/s per arm (higher is better):"
for n in $NODELIST; do
  for t in $(grep " n=$n " $OUT/results.txt | grep -o 'tag=[^ ]*' | sed -E 's/tag=//; s/_r[0-9]+$//' | sort -u); do
    v=$(grep -E " n=$n tag=${t}_r[0-9] " $OUT/results.txt | grep "status=ok " | grep -o 'M_ev_s=[0-9.]*' | cut -d= -f2 | sort -n | paste -sd' ')
    printf '  n=%-3s %-24s %s  median %s\n' $n $t "${v:--}" "$(echo "${v:-}" | awk '{n=split($0,x," "); if (!n) print "-"; else if (n%2) print x[(n+1)/2]; else printf "%.3f\n", (x[n/2]+x[n/2+1])/2}')"
  done
done
[ -e $OUT/STOP ] && log "STOPPED: $(cat $OUT/STOP)"
[ -e $OUT/time_guard ] && log "time guard ended streams: $(tr '\n' ' ' < $OUT/time_guard)"
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed
if [ $JOB = x2 ]; then   # section 315: env.sh must keep a PMI_MAX_KVS_ENTRIES set before it, and srun must pass it on
  v=$( ( export PMI_MAX_KVS_ENTRIES=4194304; source $F/env.sh; srun -N 1 -n 1 --network=job_vni printenv PMI_MAX_KVS_ENTRIES ) 2>&1 | tail -1)
  [ "$v" = 4194304 ] && log "KVS CHECK ok: a step sees PMI_MAX_KVS_ENTRIES=$v" || log "KVS CHECK FAIL: a step sees '$v', not 4194304"
fi
case $JOB in pre16|pre|x2|x128pre|x256pre) [ -e $OUT/STOP ] && log "PREFLIGHT FAIL" || log "PREFLIGHT runs done: check counts, stalls and the plan of every node count" ;; esac
log "STAGE C $JOB DONE"
