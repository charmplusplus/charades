#!/bin/bash
#SBATCH -J pads27-T
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -t 00:45:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/T_%j.out
# t2 and t128 ran clean (jobs 6179357 and 6179397, results section 329), a2
# and a128 (jobs 6179945 and 6179957, section 332), and k2 and k128 (jobs
# 6189644 and 6189660, section 339; their results.txt "wall=" holds a flag,
# fixed since: the wall time is in each run's CSV); w2 and w128 (section 340)
# not yet run. Why Charades' GVT round grows with process count on
# Frontier (results section 328, design): Charades on the allgather build
# (section 320) at 8 x 7 and 4 x 14 per node, sigma 2,000 and uniform at stage
# C's quarter length and fixed W 600, untraced (3 reps), --gvt-trace=4 (2 reps)
# and --gvt-trace=5 (1 rep). After every run each node's trace files are tarred
# from /tmp into the run's directory (one .tgz and one .lst per node) and
# Charades' files in /tmp are deleted; trace_summary.py reads the tarballs.
#   t2    sbatch -N 2 -q debug -t 0:20:00 scripts/frontier/traceG.sh t2
#         smoke test: every arm once at 2 nodes, then the summary on it
#   t128  sbatch -N 128 -t 0:45:00 scripts/frontier/traceG.sh t128
#         64 nodes (nodes 0-63, the rest idle), then 128 nodes; the summary
#         is run afterwards on a login node, not on the job's 128 nodes
#   a2    sbatch -N 2 -q debug -t 0:20:00 scripts/frontier/traceG.sh a2
#   a128  sbatch -N 128 -t 0:40:00 scripts/frontier/traceG.sh a128
#         section 330: the default count-wave reduction against
#         --gvt-wave-allreduce=1 at 64 nodes 8 x 7 and 128 nodes 8 x 7 and
#         4 x 14 (a2: 2 nodes, both layouts), untraced (3 reps) and
#         --gvt-trace=4 (1 rep); every run goes through argv_wrap.sh, whose
#         "ARGV:" line in the run's log shows which reduction it ran
#   k2    sbatch -N 2 -q debug -t 0:20:00 scripts/frontier/traceG.sh k2
#   k128  sbatch -N 128 -t 0:45:00 scripts/frontier/traceG.sh k128
#         section 333: a128's cells with four arms, each reduction with
#         --gvt-ask-ahead off and at -1 (nw, ar, nwk, ark); the ARGV line
#         must show exactly the arm's two flags
#   w2    sbatch -N 2 -q debug -t 0:20:00 scripts/frontier/traceG.sh w2
#   w128  sbatch -N 128 -t 0:40:00 scripts/frontier/traceG.sh w128
#         section 340: 128 nodes 8 x 7 only (w2: 2 nodes), sigma 2,000 and
#         uniform at fixed W 600, 1,200, 2,400, 4,800, the controller (stage C's
#         --ctl=3 --ctl-bracket=1) and the controller with --ctl-period=32
#         --ctl-settle=8; untraced (3 reps) and level 4 (1 rep); then sigma 2,000
#         W 600 at level 5 without and with --gvt-ask-ahead=-1 in reps 1-2.
#         The ARGV line must show the arm's window or controller flags.
#         Level 4 and level 5 runs add --blocked-time=1 (pe_stats' blocked_s;
#         the CSV's blocked_pct), and untraced runs must not: w2 6190192 ran
#         without it, and w128 6190986 was cancelled unrun to add it
# Dry run (login node): bash scripts/frontier/traceG.sh <job>: checks, then the
# plan. Submit from the repository root.
set -u
JOB=${1:?usage: traceG.sh t2|t128|a2|a128|k2|k128|w2|w128}
case $JOB in
  t2) WANT=2; NLIST="2"; REPS=1 ;;
  t128) WANT=128; NLIST="64 128"; REPS=3 ;;
  a2) WANT=2; NLIST="2"; REPS=1 ;;
  a128) WANT=128; NLIST="64 128"; REPS=3 ;;
  k2) WANT=2; NLIST="2"; REPS=1 ;;
  k128) WANT=128; NLIST="64 128"; REPS=3 ;;
  w2) WANT=2; NLIST="2"; REPS=1 ;;
  w128) WANT=128; NLIST="128"; REPS=3 ;;
  *) echo "usage: traceG.sh t2|t128|a2|a128|k2|k128|w2|w128"; exit 1 ;;
esac
MODE=${JOB:0:1}   # t: section 328's design; a: section 330's; k: section 333's; w: section 340's
lays_for() { case $JOB:$1 in a128:64|k128:64|w*) echo "8x7" ;; *) echo "8x7 4x14" ;; esac; }
reds_for() { case $MODE in a) echo "nw ar" ;; k) echo "nw ar nwk ark" ;; w) echo "w600 w1200 w2400 w4800 ctl ctlL" ;; esac; }
BW=""
DRY=0; [ -z "${SLURM_JOB_ID:-}" ] && DRY=1
NA=${SLURM_JOB_NUM_NODES:-$WANT}
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
[ $MODE != t ] && BW=$F/argv_wrap.sh
BASE=/lustre/orion/csc710/proj-shared/$USER/pads27; REF=$BASE/stageC_refs
OUT=$BASE/T${JOB}_${SLURM_JOB_ID:-dry}; RES=$OUT/results.txt
log() { echo "[$(date +%T)] $*"; }
[ $NA = $WANT ] || { log "job $JOB needs $WANT nodes, has $NA"; exit 1; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
CTREE=charades-r6-ag; C=$P/$CTREE; RT=$P/charm-pads-ag
S=$R/scripts/stampede3/ctl_sweep.sh; SUM=$R/jobs/charades-data/frontier/trace_summary.py
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
# Charades' per-run files in a node's /tmp (section 308 and the trace levels)
CLEAN='rm -f /tmp/gvt_* /tmp/exec_parts_* /tmp/recv_parts_* /tmp/pe_stats.csv /tmp/commit_digest.csv'
TFILES='gvt_trace.csv pe_stats.csv gvt_waves_*.csv gvt_rec_*.csv gvt_pe_*.csv gvt_ranks_*.csv exec_parts_*.csv recv_parts_*.csv'

# ---- checks (dry runs too)
case "$(git -C $C rev-parse HEAD 2>/dev/null)" in 9f7480a*) ;; *) log "$C not at 9f7480a"; exit 1 ;; esac
for b in $C/models/phold/simple/phold; do
  [ -x $b ] || { log "missing $b"; exit 1; }
  ldd $b 2>/dev/null | grep -q "$RT/reconverse-linux-x86_64" || { log "$b does not link $RT"; exit 1; }
done
for f in $S $F/env.sh $SUM ${BW:-}; do [ -e $f ] || { log "missing $f"; exit 1; }; done
[ -z "$BW" ] || [ -x $BW ] || { log "$BW is not executable"; exit 1; }
python3 -I -c 'import ast, sys; ast.parse(open(sys.argv[1]).read())' $SUM || { log "$SUM does not parse"; exit 1; }
for n in $NLIST; do [ $n = 2 ] || [ -e $REF/probe_n$n.txt ] || { log "no probe reference $REF/probe_n$n.txt"; exit 1; }; done
want() { # workload nodes -> committed count (stage C's quarter-length runs; probes full length)
  case $1_$2 in
    g2000_2) echo 110135271 ;; uni_2) echo 110135912 ;;
    g2000_64) echo 3524293521 ;; uni_64) echo 3524285377 ;;
    g2000_128) echo 7048589833 ;; uni_128) echo 7048592857 ;;
    probe_2) echo 440561386 ;; probe_64) echo 14099202974 ;; probe_128) echo 28198373248 ;;
  esac; }
log "job ${SLURM_JOB_ID:-dry} $JOB; $NA nodes ${SLURM_JOB_NODELIST:-}; out $OUT; node counts $NLIST; reps $REPS"
log "repo $(git -C $R log --oneline -1 | cut -c1-70)"
log "Charades: $C, runtime $RT"
mkdir -p $OUT

if [ $DRY = 0 ]; then
  END_EPOCH=$(date -d "$(squeue -h -j $SLURM_JOB_ID -o %e)" +%s) || { log "no job end time"; exit 1; }
  timeout 120 srun -N $NA --ntasks-per-node=1 --network=job_vni bash -c "$CLEAN" >/dev/null 2>&1 || log "initial /tmp cleanup failed (rc $?)"
fi
left() { echo $(( END_EPOCH - $(date +%s) )); }

# ---- after each run: tar a traced run's files per node, then empty /tmp
collect() { # nodes rel dir arm
  local N=$1 rel=$2 dir=$3 arm=$4 cmd="$CLEAN"
  if [ $arm != U ]; then
    mkdir -p $dir
    cmd="cd /tmp && f=\$(ls $TFILES 2>/dev/null); h=\$(hostname -s); printf '%s\n' \$f > $dir/\$h.lst; [ -z \"\$f\" ] || tar czf $dir/\$h.tgz \$f; $CLEAN"
  fi
  timeout 300 srun -N $N --relative=$rel --ntasks-per-node=1 --network=job_vni bash -c "$cmd" >/dev/null 2>&1 || log "collect step after $dir failed (rc $?)"; }
tcount() { # dir -> gvt_waves gvt_rec exec_parts gvt_trace pe_stats
  cat $1/*.lst 2>/dev/null | awk '/^gvt_waves_/{w++} /^gvt_rec_/{r++} /^exec_parts_/{e++} /^gvt_trace\.csv$/{t++} /^pe_stats\.csv$/{p++} END{printf "%d %d %d %d %d", w, r, e, t, p}'; }

# ---- one Charades run; prints one result line and appends it to $RES
cs() { # tag nodes rel layout workload arm(U|T4|T5) [variant: nw|ar|nwk|ark, or w<W>, w<W>k (with ask-ahead), ctl, ctlL]
  local tag=$1 N=$2 rel=$3 lay=$4 wl=$5 arm=$6 red=${7:-nw} net=--network=job_vni ppn pepp cw agg w end tr=""
  case $lay in 8x7) ppn=8 pepp=7 ;; 4x14) ppn=4 pepp=14 ;; esac
  case $wl in
    g2000) cw=gauss:100:1000:2000 agg=pp:512 w=600 end=512000 ;;
    uni) cw=steady:100:1000:1.0 agg=pp:512:l1:p1 w=600 end=512000 ;;
    probe) cw=gauss:100:1000:2000 agg=pp:512 w=400 end=2048000 ;;
  esac
  case $arm in T4) tr="--gvt-trace=4 --pe-stats=1" ;; T5) tr="--gvt-trace=5 --pe-stats=1" ;; esac
  local want_ar=0 want_ak=0 want_bt=0 carm=w:$w
  [ $MODE = w ] && [ $arm != U ] && want_bt=1   # section 340: time blocked at the window's edge
  case $red in ar|ark) want_ar=1 ;; esac
  case $red in nwk|ark|w*k) want_ak=1 ;; esac
  case $red in w*k) carm=w:${red:1:-1} ;; w[0-9]*) carm=w:${red#w} ;; ctl|ctlL) carm=mb:0 ;; esac
  [ $want_ar = 1 ] && tr="$tr --gvt-wave-allreduce=1"
  [ $want_ak = 1 ] && tr="$tr --gvt-ask-ahead=-1"
  [ $red = ctlL ] && tr="$tr --ctl-period=32 --ctl-settle=8"
  [ $want_bt = 1 ] && tr="$tr --blocked-time=1"
  [ $DRY = 1 ] && { echo "plan n=$N rel=$rel $lay $tag $cw agg=$agg arm=$carm end=$end red=$red ${tr:-untraced}"; return; }
  local d=$OUT/n$N/$lay; mkdir -p $d
  ( export PMI_MAX_KVS_ENTRIES=300000 ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=$CTREE NODES=$N PPN=$ppn PEPP=$pepp CPT=$pepp LPS_PER_PE=128 LPC=16 \
      START=15 AGG=$agg WORKLOADS=$cw ARMS=$carm END=$end BUCKETS=8 CAP=240 RUNS=$d/$tag BIN_WRAP=$BW \
      SRUN_ARGS="--relative=$rel --ntasks-per-node=$ppn --cpu-bind=none -m block:block --chdir=/tmp $net" \
      EXTRA_ARGS="+pemap $PEMAP +lci_ndevices $pepp +backend_poll_thread 1 +mempool_remote_free $tr"
    bash $S 1 $d/$tag.csv > $d/$tag.sweep.log 2>&1 )
  collect $N $rel $d/$tag/trace $arm
  local lf=$(ls $d/$tag/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  local starts=$(grep -c "Starting Reconverse with" $lf 2>/dev/null) right=$(grep -c "Starting Reconverse with $((ppn * N)) processes" $lf 2>/dev/null)
  local line=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%s %s %.2f %s %s %s %s %s %s", $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"], $h["wall_s"], $h["gvts"], $h["agg_events_per_msg"], $h["efficiency"], $h["mean_window"]; printf " %s\n", ($h["blocked_pct"] == "" ? "-" : $h["blocked_pct"])}' $d/$tag.csv 2>/dev/null)
  local st co ra ex wa gv em ef mw bp tf=-; read -r st co ra ex wa gv em ef mw bp <<< "$line"
  st=${st:-fail}
  [ $st = ok ] && { [ "$starts" = 1 ] && [ "$right" = 1 ] || st=wrong_procs; }
  [ $st = ok ] && [ "$co" != "$(want $wl $N)" ] && st=wrong_count
  if [ $MODE != t ]; then   # sections 330, 333 and 340: the arm each run ran, from argv_wrap.sh
    local ag=$(grep -c '^ARGV: ' $lf 2>/dev/null) av=$(grep -c '^ARGV: .*--gvt-wave-allreduce=1' $lf 2>/dev/null) fb=$(grep -c 'is not a power of two' $lf 2>/dev/null)
    local ak=$(grep -c '^ARGV: .*--gvt-ask-ahead=-1' $lf 2>/dev/null)
    [ $st = ok ] && [ "$ag" != 1 ] && st=no_argv
    [ $st = ok ] && [ $want_ar = 1 ] && { [ "$av" = 1 ] && [ "$fb" = 0 ] || st=no_allreduce; }
    [ $st = ok ] && [ $want_ar = 0 ] && [ "$av" != 0 ] && st=wrong_reduction
    [ $st = ok ] && [ "$ak" != $want_ak ] && st=wrong_ask_ahead
    if [ $MODE = w ] && [ $st = ok ]; then   # section 340: the window or the controller
      local ow=$(grep -cE "^ARGV: .*--optimism-window=${carm#w:}( |$)" $lf 2>/dev/null) oc=$(grep -c '^ARGV: .*--ctl=3 --ctl-bracket=1' $lf 2>/dev/null) op=$(grep -c '^ARGV: .*--ctl-period=32 --ctl-settle=8' $lf 2>/dev/null)
      case $red in
        w*) [ "$ow" = 1 ] && [ "$oc" = 0 ] && [ "$op" = 0 ] || st=wrong_window ;;
        ctl) [ "$oc" = 1 ] && [ "$op" = 0 ] || st=wrong_window ;;
        ctlL) [ "$oc" = 1 ] && [ "$op" = 1 ] || st=wrong_window ;;
      esac
      local ob=$(grep -c '^ARGV: .*--blocked-time=1' $lf 2>/dev/null)
      if [ $want_bt = 1 ]; then [ "$ob" = 1 ] && [ "${bp:--}" != - ] || st=no_blocked_time
      else [ "$ob" = 0 ] || st=wrong_blocked_time; fi
    fi
  fi
  if [ $arm != U ]; then
    local c=($(tcount $d/$tag/trace)) we=$((ppn * N)) pe=$((56 * N)) ee=0; [ $arm = T5 ] && ee=$((56 * N))
    if [ "${c[0]}" = $we ] && [ "${c[1]}" = $pe ] && [ "${c[2]}" = $ee ] && [ "${c[3]}" = 1 ] && [ "${c[4]}" = 1 ]; then tf=ok
    else tf="incomplete:${c[0]}/$we,${c[1]}/$pe,${c[2]}/$ee,${c[3]},${c[4]}"; fi
  fi
  local ms=$(awk -v e="${ex:-0}" -v g="${gv:-0}" 'BEGIN{if (g > 0) printf "%.4f", 1000 * e / g; else print "nan"}')
  echo "engine=charades n=$N layout=$lay wl=$wl arm=$arm red=$red tag=$tag status=$st committed=$co M_ev_s=$ra exec_s=$ex wall=$wa gvts=$gv ms_round=$ms ev_msg=$em eff=$ef trace=$tf mean_W=${mw:-}$([ $MODE = w ] && echo " blocked_pct=${bp:--}")" | tee -a $RES; }

stop() { # message, exit status
  log "$1"
  [ $DRY = 0 ] && { timeout 120 srun -N $NA --ntasks-per-node=1 --network=job_vni bash -c "$CLEAN" >/dev/null 2>&1; }
  exit $2; }
probe() { # nodes rel
  local N=$1 rel=$2 line rate ref
  line=$(RES=$OUT/probes.txt; cs probe_n$N $N $rel 8x7 probe U)
  [[ "$line" == *"status=ok "* ]] || stop "PROBE at $N nodes failed or miscounted: stopping" 1
  rate=$(sed -n 's/.* M_ev_s=\([^ ]*\).*/\1/p' <<< "$line")
  if [ $N = 2 ]; then
    log "PROBE 2 nodes: $rate M ev/s (stop below 96.4)"
    awk -v r=$rate 'BEGIN{exit !(r < 96.4)}' && stop "PROBE below 96.4: slow allocation, stopping" 0
  else
    ref=$(cat $REF/probe_n$N.txt)
    log "PROBE $N nodes: $rate M ev/s (stage C's reference $ref; stop below $(awk -v r=$ref 'BEGIN{printf "%.1f", 0.9 * r}'))"
    awk -v r=$rate -v f=$ref 'BEGIN{exit !(r < 0.9 * f)}' && stop "PROBE below 0.90 of the reference: stopping" 0
  fi; }

# ---- the job
NPLAN=0
[ $DRY = 0 ] && { if [ $NA = 2 ]; then probe 2 0; else probe 2 1; fi; }
if [ $MODE = t ]; then NLIST_T=$NLIST; NLIST_A=""; else NLIST_T=""; NLIST_A=$NLIST; fi
for N in $NLIST_A; do
  [ $DRY = 0 ] && [ $N != 2 ] && probe $N 0
  log "NODES $N"
  for ((r = 1; r <= REPS; r++)); do
    wls="g2000 uni" lays="$(lays_for $N)" reds="$(reds_for)"
    rev() { echo $1 | awk '{for (i = NF; i > 0; i--) printf "%s%s", $i, (i > 1 ? " " : "")}'; }
    [ $((r % 2)) = 0 ] && { wls="uni g2000"; lays=$(rev "$lays"); reds=$(rev "$reds"); }
    for wl in $wls; do for lay in $lays; do for red in $reds; do
      arms="U"; [ $r = 1 ] && arms="U T4"
      for a in $arms; do
        [ $DRY = 0 ] && [ $(left) -lt 240 ] && { log "TIME GUARD: $(left) s left; remaining runs skipped"; break 6; }
        line=$(cs ${wl}_${lay}_${red}_${a}_r$r $N 0 $lay $wl $a $red)
        [ $DRY = 1 ] && { echo "$line"; NPLAN=$((NPLAN + 1)); continue; }
        [[ "$line" == *"status=ok "* ]] || stop "FAILED: $line; stopping" 1
      done
    done; done; done
    if [ $MODE = w ] && [ $r -le 2 ]; then   # section 340's level-5 pair: sigma 2,000 W 600 without and with ask-ahead
      pv="w600 w600k"; [ $r = 2 ] && pv="w600k w600"
      for v in $pv; do
        [ $DRY = 0 ] && [ $(left) -lt 240 ] && { log "TIME GUARD: $(left) s left; remaining runs skipped"; break 3; }
        line=$(cs g2000_8x7_${v}_T5_r$r $N 0 8x7 g2000 T5 $v)
        [ $DRY = 1 ] && { echo "$line"; NPLAN=$((NPLAN + 1)); continue; }
        [[ "$line" == *"status=ok "* ]] || stop "FAILED: $line; stopping" 1
      done
    fi
  done
done
for N in $NLIST_T; do
  [ $DRY = 0 ] && [ $N != 2 ] && probe $N 0
  log "NODES $N"
  for ((r = 1; r <= REPS; r++)); do
    wls="g2000 uni" lays="8x7 4x14"; [ $((r % 2)) = 0 ] && { wls="uni g2000"; lays="4x14 8x7"; }
    for wl in $wls; do for lay in $lays; do
      arms="U"; [ $r -le 2 ] && arms="$arms T4"; [ $r = 1 ] && arms="$arms T5"
      [ $((r % 2)) = 0 ] && arms=$(echo $arms | awk '{for (i = NF; i > 0; i--) printf "%s%s", $i, (i > 1 ? " " : "")}')
      for a in $arms; do
        [ $DRY = 0 ] && [ $(left) -lt 240 ] && { log "TIME GUARD: $(left) s left; remaining runs skipped"; break 5; }
        line=$(cs ${wl}_${lay}_${a}_r$r $N 0 $lay $wl $a)
        [ $DRY = 1 ] && { echo "$line"; NPLAN=$((NPLAN + 1)); continue; }
        [[ "$line" == *"status=ok "* ]] || stop "FAILED: $line; stopping" 1
      done
    done; done
  done
done
if [ $DRY = 1 ]; then
  log "dry run: checks passed; $NPLAN runs planned (plus the probes)"; exit 0
fi

# ---- empty every node's /tmp, check it, and summarize
timeout 120 srun -N $NA --ntasks-per-node=1 --network=job_vni bash -c "$CLEAN" >/dev/null 2>&1 || log "final /tmp cleanup failed (rc $?)"
left_n=$(timeout 120 srun -N $NA --ntasks-per-node=1 --network=job_vni bash -c 'ls /tmp/gvt_* /tmp/exec_parts_* /tmp/recv_parts_* /tmp/pe_stats.csv 2>/dev/null | wc -l' | paste -sd+ | bc)
log "Charades files left in /tmp across $NA nodes: ${left_n:-unknown}"
inc=$(grep -c 'trace=incomplete' $RES)
log "traced runs with incomplete files: $inc"
if [ $JOB = t2 ] || [ $JOB = a2 ] || [ $JOB = k2 ] || [ $JOB = w2 ]; then
  python3 -I $SUM $OUT > $OUT/summary.txt 2>&1; src=$?
  log "trace_summary.py exit $src; $OUT/summary.txt:"
  cat $OUT/summary.txt
  [ "${left_n:-1}" = 0 ] && [ $inc = 0 ] && [ $src = 0 ] && ! grep -q 'NO TRACE\|ERROR' $OUT/summary.txt && log "SMOKE PASS" || { log "SMOKE FAIL"; exit 1; }
fi
log "TRACE $JOB DONE"
