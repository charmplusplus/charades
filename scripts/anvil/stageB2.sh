#!/bin/bash -l
#SBATCH -J pads27-B2
#SBATCH -A asc050025
#SBATCH -p wide
#SBATCH -N 2
#SBATCH --exclusive
#SBATCH -t 01:45:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/B2_%j.out
# NOT YET RUN (written 2026-12-09; results section 306 has the design).
# Stage B part 2 on Anvil (MACHINES.md, sections 6.4 and 9): each engine's
# window grid at 2 nodes, at the layouts Ritvik chose after part 1 (section
# 304, option (a): each engine at its own best layout):
#   Charades 8 x 15 per node (+pemap 1-15,17-31,...,113-127, +lci_ndevices 15)
#   Devastator 16 x 7 (p32w7) and 32 x 3 (p64w3, new: past part 1's edge)
#   ROSS 120 ranks per node under mvapich2's mpiexec, on Charades' 120 cores
#     (MV2_CPU_MAPPING), so its PHOLD LP count equals Charades'
# Workloads at the gate's sizes, PHOLD at 128 LPs per PE or worker:
#   sigma 2,000 PHOLD, uniform PHOLD, dragonfly a = 22, h = 8, p = 4
# Arms per workload:
#   Charades (htram as part 1: PP 512; uniform padded local 1; dragonfly
#     WPs 512): the controller and fixed W 200, 300, 400, 600, 800, 1,200
#     (dragonfly 2,500, 5,000, 10,000, 20,000, 40,000); direct sends at W 400
#     on PHOLD and at every dragonfly W
#   Devastator, both layouts: W 250 to 8,000 in factors of 2 on PHOLD, 5,000
#     to 80,000 on dragonfly
#   ROSS (stock pads27, --read-buffer=1): PHOLD optimistic batch 16 / GVT
#     interval 64 without a window and with windows 500 and 2,000, and
#     conservative; dragonfly optimistic batch 2 / GVT interval 64 without a
#     window and with windows 2,500, 5,000 and 7,500. An arm that stalls is
#     skipped in later reps.
# Steps; the job stops at the first failure:
#   0. Devastator p64w3 (phold-gauss, dragonfly), built by build_stageA.sh if
#      missing
#   1. preflight: per engine and layout, short runs of each workload. Each
#      finishes; Charades launches 16 processes; ROSS prints one summary and
#      commits Charades' count; Devastator 16 x 7 commits part 1's counts;
#      dragonfly commits one count everywhere; no GASNet memory probe
#   2. probe: Charades sigma 2,000 htram W 400 at 8 x 15; stop below 180.8 M
#      ev/s (0.90 of part 1's median there, 200.86) or on a count other than
#      944,120,483
#   3. 3 reps; engines and windows in reverse order in rep 2
# No diagnostics in any run.
# Submit (from the Mac): scp scripts/anvil/{env.sh,run_deva.sh,build_stageA.sh,stageB2.sh}
# to $P/scripts/, then on Anvil: sbatch /anvil/scratch/x-rrao/pads27/scripts/stageB2.sh
set -u
P=/anvil/scratch/x-rrao/pads27
F=$P/scripts
OUT=$P/B2_${SLURM_JOB_ID:-dry}
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) [ -n "${SLURM_JOB_ID:-}" ] && { echo "refusing to run on a login node"; exit 1; } ;; esac
module purge >/dev/null 2>&1
source $F/env.sh
unset SLURM_NTASKS_PER_NODE SLURM_CPUS_PER_TASK   # the batch shell's geometry must not leak into the steps
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ibv; RB=$P/ROSS/build/models
S=$F/ctl_sweep.sh
CPPN=8; CPE=15                                   # Charades: processes per node, PEs per process
CMAP=1-15,17-31,33-47,49-63,65-79,81-95,97-111,113-127
RCORES=$(for k in 0 1 2 3 4 5 6 7; do seq $((16 * k + 1)) $((16 * k + 15)); done | paste -sd: -)   # the same 120 cores
DLAYS="16:7 32:3"                                # Devastator: processes per node : workers
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; cores here $(nproc); out $OUT"
log "charades-r6 $(git -C $C log --oneline -1 | cut -c1-40)"
log "modules: $(module -t list 2>&1 | tr '\n' ' ')"
log "scripts: $(cd $F && md5sum env.sh run_deva.sh ctl_sweep.sh build_stageA.sh stageB2.sh | awk '{printf "%s %s; ", $2, substr($1,1,8)}')"

# ---- checks before anything runs
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ -z "$(git -C $C status --porcelain --untracked-files=no -- src models)" ] || { log "charades-r6 src/models modified"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  [ "$(nm $b | grep -c -E ' g_tw_(ctl_reach_buckets|msg_pool)$')" = 2 ] || { log "$b lacks the r6 variables"; exit 1; }
  ldd $b | grep -q "$RT/lib" || { log "$b does not link $RT"; exit 1; }
  ldd $b | grep -q "not found" && { log "$b: unresolved libraries"; exit 1; }
done
for b in $RB/phold-gauss/phold-gauss $RB/dragonfly/dragonfly; do [ -x $b ] || { log "missing $b"; exit 1; }; done
grep -q 'GASNET_PHYSMEM_MAX' $F/run_deva.sh || { log "run_deva.sh does not set GASNET_PHYSMEM_MAX"; exit 1; }
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S || { log "$S lacks ENV_SH/SRUN_MPI"; exit 1; }
[ "$(tr ':' '\n' <<< "$RCORES" | wc -l)" = 120 ] || { log "ROSS core list is not 120 cores"; exit 1; }
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }
[ "$(nproc)" = 128 ] || { log "only $(nproc) cores on the batch node: not a whole node"; exit 1; }
mkdir -p $OUT/charades $OUT/deva $OUT/ross

# ---- 0. Devastator binaries
need=""
for lw in $DLAYS; do for b in phold-gauss dragonfly; do
  [ -x $DB/$b-p$((2 * ${lw%%:*}))w${lw##*:} ] || need="$need $((2 * ${lw%%:*})):${lw##*:}"
done; done
need=$(tr ' ' '\n' <<< "$need" | grep . | sort -u | paste -sd' ' -)
if [ -n "$need" ]; then
  log "building Devastator layouts: $need"
  ( DEVA_LAYOUTS="$need" bash $F/build_stageA.sh deva ) > $OUT/deva_build.log 2>&1
  tail -6 $OUT/deva_build.log
fi
for lw in $DLAYS; do for b in phold-gauss dragonfly; do
  x=$DB/$b-p$((2 * ${lw%%:*}))w${lw##*:}
  [ -x $x ] || { log "BUILD FAILED: no $x; stopping"; exit 1; }
  ldd $x | grep -q "not found" && { log "$x: unresolved libraries; stopping"; exit 1; }
done; done
log "Devastator binaries present: $DLAYS"

# ---- run wrappers; every run appends one line to $OUT/results.txt
cs() { # tag agg workload arms end buckets cap  (one line per arm: tag_<arm>)
  local f np
  ( export ENV_SH=$F/env.sh WORK=$P TREE=charades-r6 XPORT=ibv NODES=2 PPN=$CPPN PEPP=$CPE CPT=16 \
      LPS_PER_PE=128 LPC=16 START=15 AGG=$2 WORKLOADS=$3 ARMS="$4" END=$5 BUCKETS=$6 CAP=$7 RUNS=$OUT/charades/$1 \
      SRUN_ARGS="--ntasks-per-node=$CPPN --cpu-bind=none -m block:block" \
      EXTRA_ARGS="+pemap $CMAP +lci_ndevices $CPE +mempool_remote_free"
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" )
  f=$(ls $OUT/charades/$1/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  np=$(grep -o "Starting Reconverse with [0-9]* process" "$f" 2>/dev/null | awk '{print $4}' | paste -sd'+' -)
  awk -F, -v t=$1 -v np="${np:-none}" 'NR == 1 {for (i = 1; i <= NF; i++) h[$i] = i; next}
    {a = $h["arm"]; gsub(":", "", a); r = t; if (t ~ /_r[123]$/) {r = substr(t, 1, length(t) - 3); s = substr(t, length(t) - 2)} else s = ""
     printf "engine=charades tag=%s_%s%s status=%s procs=%s lps=%s committed=%s M_ev_s=%.2f exec_s=%s wall_s=%s mean_w=%s\n",
      r, a, s, $h["status"], np, $h["lps"], $h["committed"], $h["event_rate"] / 1e6, $h["exec_s"], $h["wall_s"], $h["mean_window"]}' \
    $OUT/charades/$1.csv | tee -a $OUT/results.txt; }
dv() { # tag binary window cap bench-args...
  local tag=$1 bin=$2 w=$3 cap=$4; shift 4
  ( export RUNS=$OUT/deva CAP=$cap WINDOW=$w LABEL=$tag; bash $F/run_deva.sh $bin 2 "$@" ) | head -1 \
    | sed "s/^engine=deva label=/engine=deva tag=/" | tee -a $OUT/results.txt; }
ross() { # tag cap binary args...
  local tag=$1 cap=$2 bin=$3 f=$OUT/ross/$1.out rc st; shift 3
  ( module swap openmpi mvapich2/2.3.6 >/dev/null 2>&1 || module load mvapich2/2.3.6 >/dev/null 2>&1
    unset LCI_ATTR_BACKEND LCI_ATTR_PACKET_SIZE SLURM_CPU_BIND SRUN_CPU_BIND
    cd $OUT/ross
    MV2_ENABLE_AFFINITY=1 MV2_CPU_MAPPING=$RCORES MV2_SHOW_CPU_BINDING=${SHOWBIND:-0} \
      timeout -s TERM $cap mpiexec -n 240 -ppn 120 $bin "$@" > $f 2>&1
    rc=$?; st=ok; [ $rc = 124 ] && st=stall
    [ "$(grep -c 'Net Events Processed' $f)" = 1 ] || { [ $st = ok ] && st=fail; }
    echo "engine=ross tag=$tag status=$st rc=$rc committed=$(awk '/Net Events Processed/{print $NF; exit}' $f) M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) efficiency=$(awk '/Efficiency/{print $(NF-1); exit}' $f) run_s=$(awk '/Running Time/{print $(NF-1); exit}' $f)" \
      | tee -a $OUT/results.txt ); }
G=gauss:100:1000:2000; U=steady:100:1000:1.0; DF=dragonfly:22:8:4:1:500:300000
ga() { echo "--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=2000 --end-time=$1 --rng=clcg4"; }
ua() { echo "--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --remote=1.0 --end-time=$1 --rng=clcg4"; }
da() { echo "--routers-per-group=22 --global-channels=8 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end-time=$1 --rng=clcg4"; }
rpa() { # sigma remote end: ROSS PHOLD at Charades' LP count (240 ranks x 128)
  echo "--read-buffer=1 --start-events=15 --sigma=$1 --remote=$2 --extramem=800000 --num-lps=30720 --lookahead=100 --mean=1000 --end=$3"; }
rda() { echo "--read-buffer=1 --extramem=800000 --routers-per-group=22 --global-channels=8 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end=$1"; }
field() { grep "tag=$1 " $OUT/results.txt | tail -1 | tr ' ' '\n' | sed -n "s/^$2=//p"; }
rev() { local a=($1) out=() i; for ((i = ${#a[@]} - 1; i >= 0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }
ord() { [ $2 = 2 ] && rev "$1" || echo "$1"; }   # list rep: reversed in rep 2

# ---- arms: run_arm workload engine-arm rep end-choice (0 full, 1 short)
PHW="w:200 w:300 w:400 w:600 w:800 w:1200"; DFW="w:2500 w:5000 w:10000 w:20000 w:40000"
DVP="250 500 1000 2000 4000 8000"; DVD="5000 10000 20000 40000 80000"
ROP="opt optw500 optw2000 cons"; ROD="opt optw2500 optw5000 optw7500"
SKIP=$OUT/ross/skip.txt; touch $SKIP
endof() { case $1 in g|u) [ $2 = 1 ] && echo 64000 || echo 2048000 ;; d) [ $2 = 1 ] && echo 31000000 || echo 310000000 ;; esac; }
charades_w() { # workload rep short
  local w=$1 r=$2 s=$3 e=$(endof $1 $3) sfx=_r$2 pf="" arms
  [ $s = 1 ] && { sfx=""; pf=pf_; }
  case $w in
    g) arms="mb:0 $PHW"; [ $s = 1 ] && arms=w:400
       cs ${pf}g_c$sfx pp:512 $G "$(ord "$arms" $r)" $e 8 120
       cs ${pf}g_cx$sfx off $G w:400 $e 8 120 ;;
    u) arms="mb:0 $PHW"; [ $s = 1 ] && arms=w:400
       cs ${pf}u_c$sfx pp:512:l1:p1 $U "$(ord "$arms" $r)" $e 8 120
       cs ${pf}u_cx$sfx off $U w:400 $e 8 120 ;;
    d) arms="mb:0 $DFW"; [ $s = 1 ] && arms=w:10000
       cs ${pf}d_c$sfx wps:512 $DF "$(ord "$arms" $r)" $e 1000 180
       [ $s = 1 ] && arms=w:10000 || arms=$DFW
       cs ${pf}d_cx$sfx off $DF "$(ord "$arms" $r)" $e 1000 180 ;;
  esac; }
deva_w() { # workload layout(ppn:workers) rep short
  local w=$1 n=${2%%:*} k=${2##*:} r=$3 s=$4 e=$(endof $1 $4) x list bench args
  local p=$((2 * n)) pre=${w}_d$n
  case $w in g) bench=phold-gauss; list=$DVP; [ $s = 1 ] && list=1000 ;;
             u) bench=phold-gauss; list=$DVP; [ $s = 1 ] && list=1000 ;;
             d) bench=dragonfly;   list=$DVD; [ $s = 1 ] && list=20000 ;; esac
  for x in $(ord "$list" $r); do
    case $w in g) args=$(ga $e) ;; u) args=$(ua $e) ;; d) args=$(da $e) ;; esac
    if [ $s = 1 ]; then dv pf_$pre $DB/$bench-p${p}w$k $x 240 $args
    else dv ${pre}_w${x}_r$r $DB/$bench-p${p}w$k $x 300 $args; fi
  done; }
ross_w() { # workload rep short
  local w=$1 r=$2 s=$3 e=$(endof $1 $3) a list t args
  case $w in g|u) list=$ROP ;; d) list=$ROD ;; esac
  [ $s = 1 ] && list=opt
  for a in $(ord "$list" $r); do
    t=${w}_r_${a}_r$r; [ $s = 1 ] && t=pf_${w}_r
    grep -qx "${w}_r$a" $SKIP && { log "skipping ROSS $w $a (stalled earlier)"; continue; }
    case $w in g) args="$(rpa 2000 0 $e)" ;; u) args="$(rpa 0 1.0 $e)" ;; d) args="$(rda $e)" ;; esac
    case $w:$a in
      [gu]:opt)  ross $t 600 $RB/phold-gauss/phold-gauss --synch=3 --batch=16 --gvt-interval=64 $args ;;
      [gu]:cons) ross $t 600 $RB/phold-gauss/phold-gauss --synch=2 --batch=16 --gvt-interval=16 $args ;;
      [gu]:optw*) ross $t 600 $RB/phold-gauss/phold-gauss --synch=3 --batch=16 --gvt-interval=64 --max-opt-lookahead=${a#optw} $args ;;
      d:opt)     ross $t 900 $RB/dragonfly/dragonfly --synch=3 --batch=2 --gvt-interval=64 $args ;;
      d:optw*)   ross $t 900 $RB/dragonfly/dragonfly --synch=3 --batch=2 --gvt-interval=64 --max-opt-lookahead=${a#optw} $args ;;
    esac
    [ $s = 0 ] && [ "$(field $t status)" = stall ] && echo "${w}_r$a" >> $SKIP
  done; }

# ---- 1. preflight (short runs; every engine and layout)
for w in g u d; do
  charades_w $w 1 1
  for lw in $DLAYS; do deva_w $w $lw 1 1; done
  SHOWBIND=1 ross_w $w 1 1
done
# expected short counts: Charades at 8 x 15 (part 1's preflight; ROSS runs the
# same LPs), Devastator at 16 x 7 (part 1's), dragonfly everywhere
pfexp() { case $1 in g_c|g_cx|g_r) echo 29461881 ;; u_c|u_cx|u_r) echo 29461465 ;; d_*) echo 225189680 ;;
                     g_d16) echo 27497435 ;; u_d16) echo 27498707 ;; *) echo "" ;; esac; }
bad=0
for t in $(grep -oE "tag=pf_[^ ]+" $OUT/results.txt | cut -d= -f2 | sort -u); do
  st=$(field $t status); c=$(field $t committed); k=${t#pf_}; k=${k%_w*}
  exp=$(pfexp $k)
  log "preflight $t: status=$st committed=$c${exp:+ (expect $exp)} procs=$(field $t procs)"
  [ "$st" = ok ] || bad=1
  [ -n "$exp" ] && [ "$c" != "$exp" ] && bad=1
  [[ $t == pf_*_c* ]] && [ "$(field $t procs)" != 16 ] && bad=1
done
for lw in $DLAYS; do n=${lw%%:*}; for w in g u d; do
  [ "$(grep -c 'Probe of max pinnable memory' $OUT/deva/pf_${w}_d$n.out 2>/dev/null)" = 0 ] || { log "Devastator probed memory ($w, $lw)"; bad=1; }
done; done
for w in g u; do
  k=$(grep -E "tag=pf_${w}_d32 " $OUT/results.txt | grep -oE 'committed=[0-9]+' | sort -u | wc -l)
  [ $k = 1 ] || { log "Devastator 32 x 3 $w: no single count"; bad=1; }
done
grep -m3 -i "rank.*core\|binding" $OUT/ross/pf_g_r.out | head -3
[ $bad = 0 ] || { log "PREFLIGHT FAILED: stopping"; exit 1; }
log "PREFLIGHT PASS"

# ---- 2. probe
cs probe pp:512 $G w:400 2048000 8 120
rate=$(field probe_w400 M_ev_s)
log "PROBE $rate M ev/s, committed $(field probe_w400 committed) (stop below 180.8 or on a count other than 944120483)"
[ "$(field probe_w400 status)" = ok ] && [ "$(field probe_w400 committed)" = 944120483 ] || { log "PROBE failed or wrong count: stopping"; exit 1; }
awk -v r=$rate 'BEGIN{exit !(r < 180.8)}' && { log "PROBE below 180.8: slow allocation, stopping"; exit 0; }

# ---- 3. timing runs
for r in 1 2 3; do
  for w in g u d; do
    for e in $(ord "c d16 d32 r" $r); do
      case $e in
        c)   charades_w $w $r 0 ;;
        d16) deva_w $w 16:7 $r 0 ;;
        d32) deva_w $w 32:3 $r 0 ;;
        r)   ross_w $w $r 0 ;;
      esac
    done
  done
  log "REP $r DONE"
done

# ---- summary: counts, then the median rate per workload and arm
log "counts (one value per workload and engine; PHOLD: Charades and ROSS equal):"
for w in g u d; do for e in c cx d16 d32 r; do
  v=$(grep -E "tag=${w}_${e}_[^ ]*_r[123] " $OUT/results.txt | grep -o 'committed=[0-9]*' | sort | uniq -c | tr '\n' ' ')
  [ -n "$v" ] && echo "  $w $e: $v"
done; done
grep -E "tag=[gud]_" $OUT/results.txt | grep -v "status=ok" | head
log "median M ev/s per workload and arm (higher is better):"
grep -E "tag=[gud]_[^ ]*_r[123] " $OUT/results.txt | grep "status=ok" \
  | sed -E 's/.*tag=([^ ]*)_r[123] .*M_ev_s=([0-9.]+).*/\1 \2/' | sort -k1,1 -k2,2g \
  | awk '{v[$1] = v[$1] " " $2} END {for (k in v) {n = split(substr(v[k], 2), x, " "); printf "  %-22s %s  median %s\n", k, substr(v[k], 2), x[int((n + 1) / 2)]}}' | sort
log "Devastator time outside the simulation (wall - run_s, s):"
grep -E "^engine=deva tag=[gud]_" $OUT/results.txt | awk '{for (i = 1; i <= NF; i++) {split($i, kv, "="); v[kv[1]] = kv[2]} printf "%.1f\n", v["wall"] - v["run_s"]}' \
  | sort -n | awk '{x[NR] = $1} END {if (NR) printf "  n=%d min %.1f median %.1f max %.1f\n", NR, x[1], x[int((NR + 1) / 2)], x[NR]}'
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "B2 DONE"
