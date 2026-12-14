#!/bin/bash -l
#SBATCH -J dls309
#SBATCH -A TG-ASC050039N
#SBATCH -o /scratch/09863/rrao/charades-jobs/dls309_%j.out
# Job DLS (charades results/baselines.md section 309; user decision
# 2026-12-10 after section 307: rerun Devastator's columns in its best
# process layouts at 1-64 nodes, with Charades in the same allocation).
# Workloads: F1's sigma 2,000, sigma 4,000, uniform and lookahead 10 sigma
# 2,000, and F5's dragonfly, at F1's and F5's sizes (128 LPs per Charades PE
# or Devastator worker; dragonfly's shape per node count, as F5 and A64).
#   Devastator (CLCG4), processes x workers per node: 2 x 23 (F1's and F5's
#     binaries) and 6 x 7; uniform and dragonfly also 4 x 11 and 8 x 5.
#     Windows: 500 / 1,000 / 2,000 (lookahead 10: 100 / 200 / 400);
#     dragonfly 10,000 / 20,000 / 40,000 at 2 x 23 and 20,000 / 40,000 /
#     80,000 in the smaller layouts (section 307: 40,000 was the edge).
#   Charades: phold from charades-r6 (9f7480a), dragonfly from charades-r5
#     (85a2aad, F5's and A64's binary); its controller (mb:0) with the
#     paper's htram setting in each cell (RESULTS.md settings table), the
#     paper launch (+lci_ndevices 23, pemap, +mempool_remote_free, numactl
#     --localalloc).
# Modes (first argument):
#   smoke  2 nodes (skx-dev): build the 36 new Devastator binaries from the
#          paper's source; stage on $SCRATCH every binary the timing jobs
#          use, run_phold.sh, and Charades (binaries, their $WORK libraries
#          patched to the staged copies, the bucket config, ctl_sweep.sh,
#          env.sh); preflight at 2 and 1 nodes (a short run of every arm);
#          full-length sigma 2,000 in both engines at 2 nodes against F1's
#          count and rates; Charades' per-PE files must land in /tmp.
#          On any failure or a slow run it cancels the jobs queued after it
#          and exits (1 on a failure, 0 on a slow run).
#   16 <smoke job id>  16 nodes: preflight and probe at 16 nodes; the 8-, 4-,
#          2- and 1-node series side by side on nodes 1-15 (node 0 idle,
#          section 261), each with its own preflight, 3 reps; then 16 nodes,
#          3 reps
#   32 <smoke job id>  32 nodes: preflight, probe, 5 reps
#   64 <smoke job id>  64 nodes: preflight, probe, 5 reps; since 2026-12-11
#          (section 318) with wider windows: dragonfly W 10,000 also in 4 x 11,
#          6 x 7 and 8 x 5; uniform W 4,000 also in 4 x 11, 6 x 7 and 8 x 5;
#          sigma 4,000 W 4,000 also in 6 x 7.
#          Since 2026-12-14 (section 334; Ritvik: "yes, change the DLS job"),
#          Devastator's slow phases (sections 321-331) are detected and set aside:
#          - every Devastator run prints rank 0's status line once a second
#            (deva_chitter_secs=1; section 331: no measurable cost);
#          - slowcls.py (written below into the job's folder) classifies each
#            timing run. Slow line: under 0.15 x the run's highest status line,
#            its first and last lines ignored. Slow phase: 2 or more consecutive
#            slow lines. Set aside: a slow phase and a simulation more than 1.3 x
#            and more than 3 s longer than its cell's fastest run;
#          - probe: if Devastator's run is below its stop line and has a slow
#            phase, it is run once more and the rerun decides;
#          - a rep starts only with 45 min left (was 35); after the 5 reps, up
#            to 4 top-up rounds: each cell with fewer than 3 runs not set aside
#            (or a slow phase in every run) runs once more per round, each run
#            only with 6 min left;
#          - the summary gives medians over the runs not set aside, and over all.
#   e32 <smoke job id>  32 nodes (section 318): the windows at section 317's
#          grid edges at 8-32 nodes, with each cell's best from section 317 and
#          Charades' controller: sigma 4,000 6 x 7 W 1,000 / 2,000 / 4,000;
#          uniform 4 x 11 W 4,000, 6 x 7 and 8 x 5 W 2,000 / 4,000; dragonfly
#          4 x 11 and 6 x 7 W 10,000, 8 x 5 W 10,000 / 20,000. Preflight and
#          probe on all 32 nodes; then the 16- and 8-node series side by side on
#          nodes 1-24 (node 0 idle), each after its own preflight, 3 reps; then
#          32 nodes, 5 reps
# Every timing job checks at the end, with sacct, that each step ran on the
# nodes of a series of its size (section 316: on Anvil srun --relative did not).
# Timing jobs read only the smoke job's staged copies on $SCRATCH (no $WORK).
# Runs are placed with srun --relative (no node names anywhere). Charades runs
# with srun --chdir=/tmp, so its per-PE statistics files go to node-local /tmp
# (removed at the end), not to $SCRATCH.
# Probe (timing jobs): sigma 2,000 on the whole allocation, Devastator 2 x 23
# W 1,000 and Charades' controller (PP 512); both must commit F1's or P64's
# count (else exit 1) and run at 0.90 of F1's or P64's median or more (else
# the job stops before the timing runs, exit 0).
# In a rep, workloads, layouts and windows run in reverse order in even reps,
# and Charades runs before Devastator in odd reps and after it in even ones.
# A run that fails stops the job; a run that hits its time cap is recorded as
# a stall and that arm is skipped in later reps; a rep starts only if enough
# time is left. Every Devastator run's committed count must equal the first
# count of its key (nodes, workload, layout, end time; dragonfly: nodes and end
# time, one count across layouts); a different count stops the job.
# Exit crashes (Ritvik, 2026-12-11, after 3814184): a Devastator run that
# printed its result line and then crashed in GASNet's exit ("signal 11
# received during exit", in gasnetc_ofi_exit) counts as done when its count
# passes that check; it is flagged (exit=crash in results.txt) and tallied in
# exit_crash.txt and the summary. Any other nonzero exit is a failure.
# Submit (no node choice, no --export; the timing jobs wait for the smoke):
#   S=$(sbatch --parsable -p skx-dev -N 2 -n 96 -t 00:45:00 dls309.slurm smoke)
#   sbatch -p skx -N 16 -n 768  -t 02:45:00 --dependency=afterok:$S dls309.slurm 16 $S
#   sbatch -p skx -N 32 -n 1536 -t 02:30:00 --dependency=afterok:$S dls309.slurm 32 $S
#   sbatch -p skx -N 64 -n 3072 -t 02:45:00 --dependency=afterok:$S dls309.slurm 64 $S
# Section 318 (after the smoke job 3814182 passed):
#   sbatch -p skx -N 64 -n 3072 -t 03:00:00 dls309.slurm 64 3814182
#   sbatch -p skx -N 32 -n 1536 -t 01:45:00 dls309.slurm e32 3814182
# Section 334 (64 nodes with slow phases set aside):
#   sbatch -p skx -N 64 -n 3072 -t 04:30:00 dls309.slurm 64 3814182
set -u
MODE=${1:-}
case $MODE in
  smoke) NEED=2; SMOKE=${SLURM_JOB_ID:-none} ;;
  16|32|64) NEED=$MODE; SMOKE=${2:-} ;;
  e32) NEED=32; SMOKE=${2:-} ;;
  *) echo "usage: dls309.slurm smoke | 16|32|64|e32 <smoke job id>"; exit 1 ;;
esac
[[ $SMOKE =~ ^[0-9]+$ ]] || { echo "dls309.slurm: need the smoke job's id (got '$SMOKE')"; exit 1; }
W=/work2/09863/rrao/stampede3
SCR=/scratch/09863/rrao
BASE=$SCR/charades-runs/dls309
ST=$BASE/stage_j$SMOKE          # staged by the smoke job; timing jobs only read it
SB=$ST/bin/ofi-psm2             # run_phold.sh reads the conduit from this folder's name
CT=$ST/charades                 # ctl_sweep.sh runs $WORK/$TREE: WORK=$ST TREE=charades
OUT=$BASE/${MODE}_j${SLURM_JOB_ID:-none}
T0=$(date +%s)
log() { echo "[$(date +%T)] $*"; }
[ -n "${SLURM_JOB_ID:-}" ] || { echo "dls309.slurm runs only as a batch job"; exit 1; }
case "$(hostname -s)" in login*) echo "not on a login node"; exit 1 ;; esac
module use /opt/apps/modulefiles >/dev/null 2>&1
module load gcc/13.2.0 cmake >/dev/null 2>&1
NL=($(scontrol show hostnames $SLURM_JOB_NODELIST))
NN=${#NL[@]}
mkdir -p $OUT || exit 1
log "job $SLURM_JOB_ID mode $MODE (staging of job $SMOKE); $NN nodes: ${NL[*]}; out $OUT"
[ $NN = $NEED ] || { log "mode $MODE needs $NEED nodes, got $NN"; exit 1; }
# the job's time limit, from Slurm ([d-]h:m:s, m:s or m); the planned limit if unreadable
limit_s() {
  local l d=0 h=0 m=0 s=0 a b c
  l=$(squeue -h -j $SLURM_JOB_ID -o %l 2>/dev/null | head -1)
  [[ $l == *-* ]] && { d=${l%%-*}; l=${l#*-}; }
  IFS=: read -r a b c <<< "$l"
  if [ -n "${c:-}" ]; then h=$a m=$b s=$c; elif [ -n "${b:-}" ]; then m=$a s=$b; else m=${a:-0}; fi
  [[ "$d$h$m$s" =~ ^[0-9]+$ ]] || { echo 0; return; }
  echo $(( ((10#$d * 24 + 10#$h) * 60 + 10#$m) * 60 + 10#$s )); }
LIMIT=$(limit_s)
if [ $LIMIT -lt 1200 ]; then
  case $MODE in smoke) LIMIT=2700 ;; 32) LIMIT=9000 ;; e32) LIMIT=6300 ;; 64) LIMIT=16200 ;; *) LIMIT=9900 ;; esac
  log "time limit unreadable from squeue; using the planned $((LIMIT / 60)) min"
fi
left_min() { echo $(( (LIMIT - ($(date +%s) - T0)) / 60 )); }
log "time limit $((LIMIT / 60)) min"

# ---- what runs where
NS_ALL="1 2 4 8 16 32 64"
LAYS_ALL="2:23 4:11 6:7 8:5"         # processes:workers per node
BENCHES="phold-gauss dragonfly"
WLS="g2000 g4000 uni l10g2000 df"; [ $MODE = e32 ] && WLS="g4000 uni df"
CHIT=0; [ $MODE = 64 ] && CHIT=1     # section 334: Devastator's status lines; slow phases set aside
TOPUP_MIN=6                          # section 334: a top-up run starts only with this many minutes left
# e32's own arms apply to its timing runs only; preflight (PF=1) runs the usual layouts
lays() { # workload -> Devastator layouts
  if [ $MODE = e32 ] && [ "${PF:-0}" = 0 ]; then case $1 in uni|df) echo "4:11 6:7 8:5" ;; g4000) echo "6:7" ;; esac; return; fi
  case $1 in uni|df) echo "2:23 4:11 6:7 8:5" ;; *) echo "2:23 6:7" ;; esac; }
grid() { # workload layout -> Devastator windows
  if [ $MODE = e32 ] && [ "${PF:-0}" = 0 ]; then
    case $1:$2 in df:8:5) echo "10000 20000" ;; df:*) echo "10000" ;; uni:4:11) echo "4000" ;; uni:*) echo "2000 4000" ;; g4000:6:7) echo "1000 2000 4000" ;; esac
    return; fi
  local wide=0; [ $MODE = 64 ] && [ $2 != 2:23 ] && wide=1   # section 318
  case $1 in
    l10g2000) echo "100 200 400" ;;
    df) if [ $2 = 2:23 ]; then echo "10000 20000 40000"; elif [ $wide = 1 ]; then echo "10000 20000 40000 80000"; else echo "20000 40000 80000"; fi ;;
    uni) [ $wide = 1 ] && echo "500 1000 2000 4000" || echo "500 1000 2000" ;;
    g4000) [ $wide = 1 ] && echo "500 1000 2000 4000" || echo "500 1000 2000" ;;
    *) echo "500 1000 2000" ;;
  esac; }
agg() { # workload nodes -> Charades' htram setting (RESULTS.md, settings table)
  case $1 in
    g2000|g4000) echo pp:512 ;;
    df) echo wps:512 ;;
    uni) case $2 in 1|32) echo wps:512 ;; 16|64) echo pp:512:l1:p1 ;; *) echo pp:512 ;; esac ;;
    l10g2000) case $2 in 8|16) echo pp:512 ;; *) echo wps:512 ;; esac ;;
  esac; }
spec() { # PHOLD workload -> SIG REM LA MEAN END (Devastator) and CW (Charades)
  SIG=0; REM=0; LA=100; MEAN=1000; END=2048000
  case $1 in
    g2000) SIG=2000; CW=gauss:100:1000:2000 ;;
    g4000) SIG=4000; CW=gauss:100:1000:4000 ;;
    uni)   REM=1.0;  CW=steady:100:1000:1.0 ;;
    l10g2000) SIG=2000; LA=10; MEAN=200; END=512000; CW=gauss:10:200:2000 ;;
  esac; }
shape() { case $1 in 1) echo "13 4" ;; 2) echo "15 6" ;; 4) echo "16 10" ;; 8) echo "22 12" ;; 16) echo "28 14" ;; 32) echo "36 18" ;; 64) echo "46 22" ;; esac; }
DF_GEN=300000 DF_END=310000000
L="+lci_ndevices 23 +pemap 2-46:2,3-47:2 +mempool_remote_free"
field() { tr ' ' '\n' <<< "$1" | sed -n "s/^$2=//p" | head -1; }   # line key
rev() { local a=($1) o=() i; for ((i=${#a[@]}-1; i>=0; i--)); do o+=(${a[i]}); done; echo "${o[*]}"; }
ord() { if [ $(($2 % 2)) = 1 ]; then echo "$1"; else rev "$1"; fi; }
cancel_deps() { # the jobs queued with --dependency=afterok on this one
  local ids
  ids=$(squeue -h -u $USER -o "%i %E" 2>/dev/null | awk -v j=$SLURM_JOB_ID 'index($2, "afterok:" j) {print $1}' | paste -sd' ' -)
  [ -n "$ids" ] && scancel $ids && log "cancelled the jobs queued after this one: $ids"; }

# ---- Devastator's counts and exit crashes (see the header)
dcount() { # key committed label -> 0 if it equals the key's first count (which it sets)
  local f=$OUT/counts/$1; mkdir -p $OUT/counts
  [ -n "$2" ] || { log "$3: no committed count"; return 1; }
  [ -e $f ] || echo "$2 $3" > $f
  [ "$(cut -d' ' -f1 $f)" = "$2" ] || { log "$3: committed $2, but $(cut -d' ' -f2 $f) committed $(cut -d' ' -f1 $f) (key $1): wrong count"; return 1; }; }
exit_crash() { # out-file rc -> 0 if the run printed its result and then crashed in GASNet's exit
  [ "$2" != 0 ] && [ "$2" != 124 ] && grep -q -E '^[A-Z_]+_RESULT ' $1 && grep -q 'received during exit' $1; }
dcheck() { # nodes label result-line key results-file: an ok run's count; tally an accepted exit crash
  [ "$(field "$3" status)" = ok ] || return 0
  dcount $4 "$(field "$3" committed)" "n$1 $2" || { sed -i "/label=$2 /s/ status=ok / status=wrong_count /" $5; return 1; }
  [ "$(field "$3" exit)" = crash ] || return 0
  echo "n$1 $2 rc=$(field "$3" rc)" >> $OUT/exit_crash.txt
  log "n$1 $2: result printed, then a crash in GASNet's exit (rc $(field "$3" rc)); count matches: counted, flagged exit=crash"; }

# ---- run helpers; each returns 0 (ok), 2 (stall: hit its cap) or 1 (failed)
cs() { # tag nodes rel agg workload end bucket cap: Charades' controller, one run
  [ -e $OUT/STOP ] && return 1
  local d=$OUT/n$2/charades row st cw
  mkdir -p $d
  ( export WORK=$ST TREE=charades NODES=$2 PPN=2 PEPP=23 CPT=24 LPS_PER_PE=128 LPC=16 START=15 \
      AGG=$4 WORKLOADS="$5" ARMS=mb:0 END=$6 BUCKETS=$7 CAP=$8 EXTRA_ARGS="$L" \
      SRUN_ARGS="--relative=$3 --chdir=/tmp" RUNS=$d/$1
    bash $CT/scripts/stampede3/ctl_sweep.sh 1 $d/$1.csv 2>> $d/$1.err | grep -E " (ok|fail|stall) " | sed "s/^/n$2 $1 /" )
  row=$(awk -F, 'NR == 2' $d/$1.csv 2>/dev/null)
  st=$(echo "$row" | awk -F, '{print $11}'); cw=$(echo "$row" | awk -F, '{print $26}')
  case $st in
    ok) [[ $cw =~ ^[1-9][0-9]*$ ]] || { log "n$2 $1: no count waves (a config read on defaults?)"; return 1; }; return 0 ;;
    stall) return 2 ;;
    *) return 1 ;;
  esac; }
crate() { awk -F, 'NR == 2 {printf "%.2f", $17 / 1e6}' $OUT/n$1/charades/$2.csv 2>/dev/null; }   # nodes tag
ccount() { awk -F, 'NR == 2 {print $14}' $OUT/n$1/charades/$2.csv 2>/dev/null; }
dph() { # tag workload ppn workers window end nodes rel [affinity]: Devastator PHOLD
  [ -e $OUT/STOP ] && return 1
  local extra=() N=$7 l st
  spec $2
  [ "$REM" != 0 ] && extra=(--remote=$REM)
  ( export WINDOW=$5 RUNS=$OUT/n$N/deva LPS_PER_RANK=128 START=15 LOOKAHEAD=$LA MEAN=$MEAN SIGMA=$SIG END=$6 CAP=200 \
      AFFINITY=${9:-0} LABEL=$1 SRUN_EXTRA="--relative=$8"
    [ $CHIT = 1 ] && export CHITTER=1   # run_phold.sh sets deva_chitter_secs
    bash $ST/run_phold.sh $SB/phold-gauss-p$(($3 * N))w$4 $N --rng=clcg4 ${extra[@]+"${extra[@]}"} | awk 'NR == 1' | cut -c1-110 | sed "s/^/n$N /" )
  l=$(grep "label=$1 " $OUT/n$N/deva/results.txt 2>/dev/null | tail -1); st=$(field "$l" status)
  if [[ $st == ok_rc* ]] && exit_crash $OUT/n$N/deva/$1.out "$(field "$l" rc)"; then
    sed -i "/label=$1 /s/ status=$st / status=ok exit=crash /" $OUT/n$N/deva/results.txt
    l=$(grep "label=$1 " $OUT/n$N/deva/results.txt | tail -1); st=$(field "$l" status)
  fi
  dcheck $N $1 "$l" n${N}_${2}_${3}x${4}_e$6 $OUT/n$N/deva/results.txt || return 1
  case $st in ok) return 0 ;; stall) return 2 ;; *) return 1 ;; esac; }
dlast() { grep "label=$2 " $OUT/n$1/deva/results.txt 2>/dev/null | tail -1; }   # nodes tag
margs() { set -- $(shape $1)
  echo "--routers-per-group=$1 --global-channels=$2 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=$DF_GEN"; }
dap() { # tag ppn workers window end nodes rel: Devastator dragonfly
  [ -e $OUT/STOP ] && return 1
  local N=$6 d=$OUT/n$6/apps st l
  mkdir -p $d
  ( f=$d/$1.out
    export GASNET_BACKTRACE=1 GASNET_OFI_SPAWNER=pmi FI_PROVIDER=psm2 deva_static_look_dt=$4; unset FI_PROVIDER_PATH
    [ $CHIT = 1 ] && export deva_chitter_secs=1
    t0=$(date +%s.%N)
    timeout -s TERM 300 srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J dv_$1 --relative=$7 -N $N -n $(($2 * N)) \
      --ntasks-per-node=$2 -c $(($3 + 1)) --cpu-bind=cores -m block:block \
      stdbuf -oL $SB/dragonfly-p$(($2 * N))w$3 $(margs $N) --end-time=$5 --rng=clcg4 > $f 2>&1
    rc=$?; wall=$(printf %.1f "$(echo "$(date +%s.%N) - $t0" | bc)")
    line=$(grep -m1 '^DRAGONFLY_RESULT' $f)
    v() { tr ' ' '\n' <<< "$line" | sed -n "s/^$1=//p"; }
    st=ok xc=""; [ -z "$line" ] && st=fail; [ $rc = 124 ] && st=stall
    if [ $st = ok ] && [ $rc != 0 ]; then
      if exit_crash $f $rc; then xc=" exit=crash"; else st=fail; fi
    fi
    echo "label=$1 app=dragonfly nodes=$N layout=${2}x$3 window=$4 status=$st rc=$rc wall=$wall committed=$(v committed) executed=$(v executed) rolled_back=$(v rolled_back) run_s=$(v wall_s) M_ev_s=$(awk -v r="$(v committed_per_s)" 'BEGIN{if (r != "") printf "%.2f", r / 1e6}')$xc" \
      >> $d/results.txt
    tail -1 $d/results.txt | cut -c1-150 | sed "s/^/n$N /" )
  l=$(grep "label=$1 " $d/results.txt | tail -1); st=$(field "$l" status)
  dcheck $N $1 "$l" n${N}_df_e$5 $d/results.txt || return 1
  case $st in ok) return 0 ;; stall) return 2 ;; *) return 1 ;; esac; }

# ---- one cell of a rep; a stall marks the arm to skip in later reps; a failure stops the job
stop() { touch $OUT/STOP; log "STOP: $*"; return 1; }
skipped() { [ -e $OUT/n$1/skip_$2 ]; }   # nodes key
handle() { # rc nodes key what
  case $1 in
    0) return 0 ;;
    2) touch $OUT/n$2/skip_$3; log "n$2 $4: stalled; skipped in later reps"; return 0 ;;
    *) stop "n$2 $4 failed" ;;
  esac; }
c_cell() { # workload nodes rel rep
  local wl=$1 N=$2 rel=$3 rep=$4 a t
  a=$(agg $wl $N); t=${wl}_${a//:/}_r$rep
  skipped $N c_$wl && return 0
  if [ $wl = df ]; then
    set -- $(shape $N)
    cs $t $N $rel $a dragonfly:$1:$2:4:1:500:$DF_GEN $DF_END 1000 300
  else
    spec $wl; cs $t $N $rel $a $CW $END 8 150
  fi
  handle $? $N c_$wl "Charades $t"; }
d_cell() { # workload procs workers window nodes rel rep [tag letter: r rep (default), t top-up round]
  local wl=$1 p=$2 k=$3 w=$4 N=$5 rel=$6 rep=$7 key t
  key=d_${wl}_${p}x${k}_w$w; t=${wl}_${p}x${k}_w${w}_${8:-r}$rep
  skipped $N $key && return 0
  if [ $wl = df ]; then dap $t $p $k $w $DF_END $N $rel
  else spec $wl; dph $t $wl $p $k $w $END $N $rel; fi
  handle $? $N $key "Devastator $t"; }

# ---- preflight: a short run of every arm at one node count
preflight() { # nodes rel [affinity]
  local N=$1 rel=$2 aff=${3:-0} wl lw p k a pend ws c1 c2 PF=1
  for wl in g2000 g4000 uni l10g2000; do
    spec $wl; pend=128000; [ $LA = 10 ] && pend=32000
    for lw in $(lays $wl); do
      p=${lw%%:*} k=${lw##*:}; ws=($(grid $wl $lw))
      dph pf_${wl}_${p}x$k $wl $p $k ${ws[1]} $pend $N $rel $aff || { log "PREFLIGHT FAILED: Devastator $wl at $N nodes, $p x $k"; return 1; }
    done
    a=$(agg $wl $N)
    cs pf_${wl}_${a//:/} $N $rel $a $CW $pend 8 120 || { log "PREFLIGHT FAILED: Charades $wl at $N nodes ($a)"; return 1; }
  done
  c1=$(field "$(dlast $N pf_g2000_2x23)" committed); c2=$(ccount $N pf_g2000_pp512)
  log "n$N preflight sigma 2,000 committed: Devastator 2 x 23 $c1, Charades $c2 (the same LPs; equal expected)"
  for lw in $(lays df); do
    p=${lw%%:*} k=${lw##*:}
    dap pf_df_${p}x$k $p $k 20000 31000000 $N $rel || { log "PREFLIGHT FAILED: Devastator dragonfly at $N nodes, $p x $k"; return 1; }
  done
  [ $(grep "label=pf_df_" $OUT/n$N/apps/results.txt | grep -oE " committed=[0-9]+" | sort -u | wc -l) = 1 ] \
    || { log "PREFLIGHT FAILED: Devastator's dragonfly counts differ across layouts at $N nodes"; return 1; }
  set -- $(shape $N)
  cs pf_df_wps512 $N $rel wps:512 dragonfly:$1:$2:4:1:500:$DF_GEN 31000000 1000 120 \
    || { log "PREFLIGHT FAILED: Charades dragonfly at $N nodes"; return 1; }
  log "n$N preflight dragonfly committed: Devastator $(grep "label=pf_df_2x23 " $OUT/n$N/apps/results.txt | grep -oE " committed=[0-9]+" | tail -1), Charades $(ccount $N pf_df_wps512)"
  log "n$N PREFLIGHT PASS"; }

# ---- probe: sigma 2,000 at full length in both engines; 0 pass, 3 slow, 1 failed
probe() { # nodes
  local N=$1 cnt dmin cmin dr dc cr cc pd=probe_d sr
  case $N in
    2)  cnt=361891283;   dmin=45.1;   cmin=69.7 ;;    # F1 2-node medians 50.1 / 77.4
    16) cnt=2895361550;  dmin=327.9;  cmin=535.2 ;;   # F1 16-node 364.3 / 594.7
    32) cnt=5790760168;  dmin=629.6;  cmin=1047.2 ;;  # F1 32-node 699.5 / 1,163.5
    64) cnt=11581451841; dmin=1218.8; cmin=2076.7 ;;  # P64 1,354.2 / 2,307.4
  esac
  dph probe_d g2000 2 23 1000 2048000 $N 0 || { log "PROBE: Devastator run failed"; return 1; }
  if [ $CHIT = 1 ]; then   # section 334: a probe below its line with a slow phase is run once more
    dr=$(awk -v r="$(field "$(dlast $N probe_d)" committed_per_s)" 'BEGIN {printf "%.2f", r / 1e6}')
    sr=$(python3 $OUT/slowcls.py --one $OUT/n$N/deva/probe_d.out) || { log "PROBE: slow-phase check failed"; return 1; }
    log "PROBE n$N: Devastator $dr M ev/s (stop below $dmin); longest run of slow status lines: $sr"
    if awk -v d=$dr -v dm=$dmin 'BEGIN {exit !(d < dm)}' && [ $sr -ge 2 ]; then
      log "PROBE: Devastator below its stop line with a slow phase; one rerun decides (section 334)"
      dph probe_d2 g2000 2 23 1000 2048000 $N 0 || { log "PROBE: Devastator rerun failed"; return 1; }
      pd=probe_d2
      log "PROBE n$N: rerun's longest run of slow status lines: $(python3 $OUT/slowcls.py --one $OUT/n$N/deva/probe_d2.out)"
    fi
  fi
  cs probe_c $N 0 pp:512 gauss:100:1000:2000 2048000 8 150 || { log "PROBE: Charades run failed"; return 1; }
  dr=$(awk -v r="$(field "$(dlast $N $pd)" committed_per_s)" 'BEGIN {printf "%.2f", r / 1e6}')
  dc=$(field "$(dlast $N $pd)" committed); cr=$(crate $N probe_c); cc=$(ccount $N probe_c)
  log "PROBE n$N: Devastator ($pd) $dr M ev/s (stop below $dmin), committed $dc; Charades $cr M ev/s (stop below $cmin), committed $cc; F1's count $cnt"
  [ "$dc" = $cnt ] && [ "$cc" = $cnt ] || { log "PROBE: a count differs from F1's"; return 1; }
  awk -v d=$dr -v dm=$dmin -v c=$cr -v cm=$cmin 'BEGIN {exit !(d >= dm && c >= cm)}' || return 3
  return 0; }

# ---- a series at one node count
stream() { # nodes rel reps minutes-a-rep-needs preflight(1/0)
  local N=$1 rel=$2 reps=$3 need=$4 rep wl lw p k w
  if [ $5 = 1 ]; then preflight $N $rel || { stop "n$N preflight"; return 1; }; fi
  for rep in $(seq $reps); do
    [ -e $OUT/STOP ] && return 1
    [ $(left_min) -ge $need ] || { log "n$N REP $rep SKIPPED: $(left_min) min left"; break; }
    for wl in $(ord "$WLS" $rep); do
      if [ $((rep % 2)) = 1 ]; then c_cell $wl $N $rel $rep || return 1; fi
      for lw in $(ord "$(lays $wl)" $rep); do
        p=${lw%%:*} k=${lw##*:}
        for w in $(ord "$(grid $wl $lw)" $rep); do d_cell $wl $p $k $w $N $rel $rep || return 1; done
      done
      if [ $((rep % 2)) = 0 ]; then c_cell $wl $N $rel $rep || return 1; fi
    done
    log "n$N REP $rep DONE"
  done; }

# ---- Charades' per-PE files: count and remove them in every node's /tmp
clean_tmp() {
  srun --mpi=none -N $NN --ntasks-per-node=1 -c 1 -J clean_tmp bash -c \
    'n=$(ls /tmp/ | grep -c "^gvt_"); rm -f /tmp/gvt_*; echo "$(hostname -s):$n"' 2>&1 | sort | paste -sd' ' - > $OUT/clean_tmp.txt
  log "per-PE files removed from /tmp (node:count): $(cut -c1-300 $OUT/clean_tmp.txt)"; }

# ---- summary: counts and medians (M committed ev/s, higher is better)
summary() {
  { for f in $OUT/n*/deva/results.txt; do
      [ -e $f ] || continue
      grep -v -E "label=(pf_|probe)" $f | awk '{for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]}
        n = split(v["label"], t, "_"); print v["nodes"], "D", t[1], t[2], t[3], v["status"], v["committed"], v["committed_per_s"] / 1e6, v["label"]}'
    done
    for f in $OUT/n*/apps/results.txt; do
      [ -e $f ] || continue
      grep -v "label=pf_" $f | awk '{for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]}
        split(v["label"], t, "_"); print v["nodes"], "D", t[1], t[2], t[3], v["status"], v["committed"], v["M_ev_s"], v["label"]}'
    done
    for f in $OUT/n*/charades/*_r[0-9]*.csv; do
      [ -e $f ] || continue
      b=$(basename $f .csv); awk -F, -v b=$b 'NR == 2 {split(b, t, "_"); print $2, "C", t[1], t[2], "ctl", $11, $14, $17 / 1e6, b}' $f
    done; } > $OUT/runs.txt
  log "runs: $(wc -l < $OUT/runs.txt); not ok: $(awk '$6 != "ok"' $OUT/runs.txt | wc -l)"
  log "Devastator exit crashes after a result (counted, flagged): $(cat $OUT/exit_crash.txt 2>/dev/null | wc -l)$([ -e $OUT/exit_crash.txt ] && echo ": $(paste -sd';' $OUT/exit_crash.txt)")"
  log "committed counts per node count, workload and layout (one value each):"
  awk '$6 == "ok" {k = $1 " " $3 " " ($2 == "C" ? "charades" : $4); if (!((k, $7) in s)) {s[k, $7] = 1; c[k] = c[k] " " $7}}
    END {for (k in c) print "  n" k ":" c[k]}' $OUT/runs.txt | sort -V
  log "median per node count, engine, workload, layout and window ($([ $CHIT = 1 ] && echo 'all runs' || echo 'reps in order')):"
  medians $OUT/runs.txt
  [ $CHIT = 1 ] || return 0
  # section 334: the medians over the runs not set aside
  python3 $OUT/slowcls.py $OUT $NN || { log "slow-phase classifier failed"; return 0; }
  awk 'NR == FNR {if ($9 == 1) a[$1] = 1; next} !($9 in a)' $OUT/slow_runs.txt $OUT/runs.txt > $OUT/runs_normal.txt
  log "Devastator timing runs: $(grep -vc '^#' $OUT/slow_runs.txt); set aside (a slow phase and over time): $(awk '!/^#/ && $9 == 1' $OUT/slow_runs.txt | wc -l); a slow phase but not over time: $(awk '!/^#/ && $7 == 1 && $8 == 0' $OUT/slow_runs.txt | wc -l); over time without a slow phase: $(awk '!/^#/ && $7 == 0 && $8 == 1' $OUT/slow_runs.txt | wc -l)"
  log "cells short of 3 runs not set aside (or a slow phase in every run): $(awk '!/^#/ && $7 == 1' $OUT/slow_cells.txt | wc -l)$(awk '!/^#/ && $7 == 1 {printf " %s(%d of %d)", $1, $3, $2}' $OUT/slow_cells.txt)"
  log "median per node count, engine, workload, layout and window, runs not set aside (section 334):"
  medians $OUT/runs_normal.txt; }
medians() { # runs file -> median of M ev/s per key, ok runs only
  sort -k1,1n -k2,2 -k3,3 -k4,4 -k5,5 -k8,8g $1 | awk '$6 == "ok" {k = sprintf("n%-3s %s %-9s %-7s %-7s", $1, $2, $3, $4, $5); r[k] = r[k] " " $8; n[k]++}
    END {for (k in r) {m = split(substr(r[k], 2), a, " "); printf "  %s median %8.2f  (%d reps)\n", k, a[int((m + 1) / 2)], m}}' | sort -V; }

# ---- section 334: top-up rounds for cells short of 3 runs not set aside
topup() {
  local r c wl lay p k w n
  for r in 1 2 3 4; do
    [ -e $OUT/STOP ] && return 1
    python3 $OUT/slowcls.py $OUT $NN || { stop "slow-phase classifier failed"; return 1; }
    n=$(awk '!/^#/ && $7 == 1' $OUT/slow_cells.txt | wc -l)
    log "TOPUP round $r: $n cells short$(awk '!/^#/ && $7 == 1 {printf " %s(%d of %d)", $1, $3, $2}' $OUT/slow_cells.txt)"
    [ $n = 0 ] && return 0
    for c in $(awk '!/^#/ && $7 == 1 {print $1}' $OUT/slow_cells.txt); do
      [ $(left_min) -ge $TOPUP_MIN ] || { log "TOPUP: $(left_min) min left; no more runs"; return 0; }
      wl=${c%%_*} lay=${c#*_}; lay=${lay%%_*}; p=${lay%x*} k=${lay#*x} w=${c##*_w}
      d_cell $wl $p $k $w $NN 0 $r t || return 1
    done
  done
  python3 $OUT/slowcls.py $OUT $NN || { stop "slow-phase classifier failed"; return 1; }
  log "TOPUP: after 4 rounds, $(awk '!/^#/ && $7 == 1' $OUT/slow_cells.txt | wc -l) cells still short"; }

# every step on the nodes of a series of its size (sacct); logs each one that is not
place_check() {
  local id nn nl got s st ok n=0 bad=0 sets
  case $MODE in 16) sets="8:1 4:9 2:13 1:15 16:0" ;; e32) sets="16:1 8:17 32:0" ;; *) sets="$NN:0" ;; esac
  while IFS='|' read -r id nn nl; do
    case $id in *.batch|*.extern) continue ;; *.*) ;; *) continue ;; esac
    n=$((n + 1)) got=$(scontrol show hostnames "$nl" 2>/dev/null | sort | paste -sd, -) ok=0
    for s in $sets; do
      st=${s##*:}
      [ "${s%%:*}" = "$nn" ] && [ "$(printf '%s\n' "${NL[@]:$st:$nn}" | sort | paste -sd, -)" = "$got" ] && ok=1
    done
    [ $ok = 1 ] || { log "PLACEMENT: step $id on $nn nodes $nl, not a series' nodes"; bad=1; }
  done < <(sacct -j $SLURM_JOB_ID -n -P -o JobID,NNodes,NodeList 2>/dev/null)
  log "PLACEMENT: $n steps checked, $([ $bad = 0 ] && echo 'each on its series' || echo 'SOME MISPLACED')"
  [ $bad = 0 ] || touch $OUT/PLACEMENT_BAD; }

finish() { # exit code
  clean_tmp
  place_check
  summary
  sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed 2>/dev/null
  log "DLS309 $MODE DONE (exit $1)"
  exit $1; }

# ======================================================================
if [ $MODE = smoke ]; then
  fail() { log "SMOKE FAILED: $*"; cancel_deps; exit 1; }
  D=$W/devastator; DB=$D/bin/ofi-psm2; SRC=$D/devastator
  CR6=$W/charades-r6; CR5=$W/charades-r5
  PB=$CR6/models/phold/simple/phold; DFB=$CR5/models/dragonfly/dragonfly
  # ---- 0a. the files checked on 2026-12-10 (md5 from the login node; scripts equal git 9f7480a)
  chk() { [ "$(md5sum < $2 | cut -c1-32)" = $1 ] || fail "$2 is not the file checked on 2026-12-10"; }
  chk 13153dc197a4c931897280126b1d51f1 $PB
  chk f95a983246c48fd26217eb82ce61de20 $DFB
  chk 081699450b3549a48c6c8f11c0a32691 $CR6/scripts/stampede3/ctl_sweep.sh
  chk 7378d15ced98826cf2f6d1ab65d8649e $CR6/scripts/stampede3/env.sh
  chk 3db2454cd543bca17ed9ea1e2af1e407 $CR6/tests/test_configs/bucket
  chk 39d95a2474a47df8ea767e1fb24e5d56 $D/run_phold.sh
  [ "$(git -C $CR6 rev-parse --short=7 HEAD)" = 9f7480a ] || fail "charades-r6 is not at 9f7480a"
  [ "$(git -C $CR5 rev-parse --short=7 HEAD)" = 85a2aad ] || fail "charades-r5 is not at 85a2aad"
  for s in ctl-reach-buckets "the base before and after" "PER-PE WITH A SHARED SPARE LIST"; do
    strings $PB | grep -q "$s" && strings $DFB | grep -q "$s" || fail "a Charades binary lacks '$s'"
  done
  strings $PB | grep -q agg-pp-local || fail "$PB lacks --agg-pp-local"
  for b in $PB $DFB; do ldd $b | grep -q charm-pads-perf/ || fail "$b does not link charm-pads-perf"; done
  log "charades-r6 $(git -C $CR6 log --oneline -1 | cut -c1-60); charades-r5 $(git -C $CR5 log --oneline -1 | cut -c1-60)"
  # ---- 0b. Devastator: build the missing layouts from the paper's source
  dbin() { echo $DB/$1-p$(($2 * $4))w$3; }   # bench ppn workers nodes
  for b in $BENCHES; do
    [ -x $DB/$b-p4w23 ] || fail "missing $DB/$b-p4w23"
    newer=$(find $SRC -newer $DB/$b-p4w23 -type f -not -path '*/.brutal/*' -not -path '*/.git/*' 2>/dev/null | grep -v -E "/bench/[^/]+\.cxx$" | head -5)
    [ -z "$newer" ] && [ ! $SRC/bench/$b.cxx -nt $DB/$b-p4w23 ] || fail "source changed after $DB/$b-p4w23 was built: $newer"
  done
  log "devastator source $(git -C $SRC log --oneline -1 2>/dev/null | cut -c1-60); no file newer than the 2 x 23 binaries; build_stampede3.sh $(md5sum < $D/build_stampede3.sh | cut -c1-8)"
  build=""
  for N in $NS_ALL; do for lw in $LAYS_ALL; do
    p=${lw%%:*} k=${lw##*:}; have=0
    for b in $BENCHES; do [ -x $(dbin $b $p $k $N) ] && have=$((have + 1)); done
    case $have in
      0) [ $lw = 2:23 ] && fail "missing F1's or F5's 2 x 23 binaries at $N nodes"; build="$build $((p * N)):$k" ;;
      1) fail "only one of $BENCHES exists for p$((p * N))w$k" ;;
    esac
  done; done
  build=${build# }
  if [ -n "$build" ]; then
    log "building $(echo $build | wc -w) layouts x 2 benches: $build"
    LAYOUTS="$build" BENCHES="$BENCHES" STOCK=0 PAR=0 bash $D/build_stampede3.sh ofi-psm2 > $OUT/build.log 2>&1
    tail -3 $OUT/build.log
  else log "every layout already built"; fi
  # ---- 0c. stage Devastator
  mkdir -p $SB $CT/lib $CT/models/phold/simple $CT/models/dragonfly $CT/tests/test_configs $CT/scripts/stampede3 || fail "mkdir"
  for N in $NS_ALL; do for lw in $LAYS_ALL; do for b in $BENCHES; do
    f=$(dbin $b ${lw%%:*} ${lw##*:} $N)
    [ -x $f ] || fail "BUILD: missing $f"
    cp $f $SB/ || fail "cp $f"
    g=$SB/$(basename $f)
    ldd $g | grep -q "not found" && { ldd $g; fail "$g: library not found"; }
    ldd $g | grep -q /work2 && fail "$g reads a library from /work2"
    for l in libfabric libpsm2 libpmi2; do ldd $g | grep -q $l || fail "$g lacks $l"; done
  done; done; done
  cp $D/run_phold.sh $ST/run_phold.sh || fail "cp run_phold.sh"
  log "staged $(ls $SB | wc -l) Devastator binaries in $SB"
  # ---- 0d. stage Charades: binaries, their $WORK libraries (DT_RPATH beats
  # LD_LIBRARY_PATH, so the copies are patched to point at each other)
  cp $PB $CT/models/phold/simple/phold && cp $DFB $CT/models/dragonfly/dragonfly || fail "cp Charades binaries"
  cp $CR6/tests/test_configs/bucket $CT/tests/test_configs/ || fail "cp bucket"
  cp $CR6/scripts/stampede3/ctl_sweep.sh $CR6/scripts/stampede3/env.sh $CT/scripts/stampede3/ || fail "cp scripts"
  for b in $PB $DFB; do ldd $b | awk '$3 ~ /^\/work2\// {print $3}'; done | sort -u > $OUT/charades_libs.txt
  [ -s $OUT/charades_libs.txt ] || fail "no \$WORK libraries found for the Charades binaries"
  [ $(sed 's#.*/##' $OUT/charades_libs.txt | sort -u | wc -l) = $(wc -l < $OUT/charades_libs.txt) ] \
    || fail "two \$WORK libraries share a name: $(cat $OUT/charades_libs.txt)"
  while read -r l; do cp $l $CT/lib/ || fail "cp $l"; done < $OUT/charades_libs.txt
  for b in $CT/models/phold/simple/phold $CT/models/dragonfly/dragonfly; do patchelf --set-rpath $CT/lib $b || fail "patchelf $b"; done
  for l in $CT/lib/*; do patchelf --set-rpath '$ORIGIN' $l || fail "patchelf $l"; done
  for b in $CT/models/phold/simple/phold $CT/models/dragonfly/dragonfly; do
    if ldd $b | grep -E "not found|/work2"; then fail "$b: libraries missing or still read from \$WORK"; fi
  done
  log "staged Charades with $(ls $CT/lib | wc -l) libraries: $(ls $CT/lib | paste -sd' ' -)"
  ( cd $ST && find . -type f | sort | while read -r f; do md5sum $f; done ) > $OUT/md5.txt && cp $OUT/md5.txt $ST/md5.txt || fail "md5 list"
  log "STAGED: $(wc -l < $ST/md5.txt) files in $ST"
  # ---- 1. preflight at 2 and 1 nodes; per-PE files must land in /tmp, not $SCRATCH
  preflight 2 0 1 || fail "preflight at 2 nodes"
  grep -h "^# affinity" $OUT/n2/deva/pf_uni_*.out   # each layout's CPU lists
  preflight 1 0 || fail "preflight at 1 node"
  n=$(find $OUT -name 'gvt_*' | wc -l)
  [ $n = 0 ] || fail "$n per-PE files were written under $OUT"
  # ---- 2. full-length sigma 2,000 at 2 nodes against F1
  probe 2; rc=$?
  [ $rc = 1 ] && fail "the 2-node check"
  clean_tmp
  [ "$(tr ' ' '\n' < $OUT/clean_tmp.txt | awk -F: '{s += $2} END {print s + 0}')" -gt 0 ] || fail "no per-PE files in /tmp: --chdir=/tmp did not reach Charades"
  if [ $rc = 3 ]; then log "SMOKE: a 2-node run below 0.90 of F1; stopping the timing jobs"; cancel_deps; exit 0; fi
  echo "smoke job $SLURM_JOB_ID passed $(date '+%F %T')" > $ST/SMOKE_PASS
  log "SMOKE PASS"
  exit 0
fi

# ======================================================================
# timing jobs: 16, 32, 64
[ -e $ST/SMOKE_PASS ] || { log "no $ST/SMOKE_PASS: the smoke job $SMOKE did not pass"; exit 1; }
( cd $ST && md5sum -c --quiet md5.txt ) || { log "staged files differ from the smoke job's list"; exit 1; }
log "staging of job $SMOKE: $(cat $ST/SMOKE_PASS); $(wc -l < $ST/md5.txt) files unchanged"
if [ $CHIT = 1 ]; then   # section 334: the slow-phase classifier, part of this script
  command -v python3 > /dev/null || { log "no python3 for the slow-phase classifier"; exit 1; }
  cat > $OUT/slowcls.py <<'PYEOF'
#!/usr/bin/env python3
"""Devastator slow phases (charades results/baselines.md section 334).
Usage: slowcls.py <out dir> <nodes>  -> <out>/slow_runs.txt and <out>/slow_cells.txt
       slowcls.py --one <run .out>   -> the run's longest run of consecutive slow lines
A run's status lines are rank 0's 'commits/sec = x' lines (deva_chitter_secs=1).
  slow line:  under 0.15 x the run's highest line; the first and the last line are
              ignored (start-up; dragonfly's drain after generation stops)
  slow phase: 2 or more consecutive slow lines
  set aside:  a slow phase, and a simulation more than 1.3 x and more than 3 s longer
              than the fastest run of its cell (section 321's criterion)
  cell:       label without its _r<rep> or _t<round> suffix (workload, layout, window)
  short cell: fewer than 3 runs not set aside, or a slow phase in every run
Only runs with status ok count; preflight (pf_) and probe runs are not classified."""
import sys, os, re
FRAC, NEED = 0.15, 3

def fields(line):
    return dict(x.split('=', 1) for x in line.split() if '=' in x)

def rates(path):
    r = []
    try:
        for ln in open(path, errors='replace'):
            m = re.match(r'\s*commits/sec = (\S+)', ln)
            if m:
                try: r.append(float(m.group(1)))
                except ValueError: pass
    except OSError: pass
    return r

def slow_run(path):   # -> (longest run of consecutive slow lines, lines used)
    r = rates(path)[1:-1]
    if len(r) < 2: return 0, len(r)
    lim = FRAC * max(r); best = cur = 0
    for x in r:
        cur = cur + 1 if x < lim else 0
        best = max(best, cur)
    return best, len(r)

if sys.argv[1] == '--one':
    print(slow_run(sys.argv[2])[0]); sys.exit(0)
out, N = sys.argv[1], sys.argv[2]
runs = []
for sub, simkey in (('deva', 'wall_s'), ('apps', 'run_s')):
    res = os.path.join(out, 'n' + N, sub, 'results.txt')
    if not os.path.exists(res): continue
    last = {}
    for ln in open(res):
        f = fields(ln)
        lab = f.get('label', '')
        if not lab or lab.startswith('pf_') or lab.startswith('probe'): continue
        last[lab] = f            # a label's last line counts
    for lab, f in last.items():
        if f.get('status') != 'ok': continue
        try: sim = float(f[simkey])
        except (KeyError, ValueError): continue
        cell = re.sub(r'_[rt]\d+$', '', lab)
        mr, nl = slow_run(os.path.join(out, 'n' + N, sub, lab + '.out'))
        runs.append(dict(label=lab, cell=cell, sim=sim, run=mr, lines=nl))

cells = {}
for r in runs: cells.setdefault(r['cell'], []).append(r)
with open(os.path.join(out, 'slow_runs.txt'), 'w') as fo:
    fo.write('# label cell simulation_s fastest_s status_lines_used longest_slow_run slow_phase over_time set_aside\n')
    for c, rs in sorted(cells.items()):
        fast = min(r['sim'] for r in rs)
        for r in sorted(rs, key=lambda r: r['label']):
            r['sp'] = int(r['run'] >= 2)
            r['ot'] = int(r['sim'] > 1.3 * fast and r['sim'] > fast + 3)
            r['aside'] = int(r['sp'] and r['ot'])
            fo.write('%s %s %.3f %.3f %d %d %d %d %d\n' % (r['label'], c, r['sim'], fast, r['lines'], r['run'], r['sp'], r['ot'], r['aside']))
with open(os.path.join(out, 'slow_cells.txt'), 'w') as fo:
    fo.write('# cell runs normal set_aside slow_phase_runs over_time_only short\n')
    for c, rs in sorted(cells.items()):
        normal = sum(1 for r in rs if not r['aside'])
        sp = sum(r['sp'] for r in rs)
        oto = sum(1 for r in rs if r['ot'] and not r['sp'])
        short = int(normal < NEED or sp == len(rs))
        fo.write('%s %d %d %d %d %d %d\n' % (c, len(rs), normal, len(rs) - normal, sp, oto, short))
PYEOF
  log "slow-phase classifier: $OUT/slowcls.py ($(md5sum < $OUT/slowcls.py | cut -c1-8)), $(python3 --version 2>&1)"
fi
preflight $NN 0 || { stop "preflight at $NN nodes"; finish 1; }
probe $NN; rc=$?
case $rc in
  0) log "PROBE PASS" ;;
  3) log "PROBE: below 0.90 of F1 or P64; stopping before the timing runs"; finish 0 ;;
  *) stop "probe"; finish 1 ;;
esac
if [ $MODE = 16 ]; then
  # node 0 idle while the four series run side by side (section 261)
  stream 8 1 3 90 1 > $OUT/stream_n8.log 2>&1 &
  stream 4 9 3 90 1 > $OUT/stream_n4.log 2>&1 &
  stream 2 13 3 90 1 > $OUT/stream_n2.log 2>&1 &
  stream 1 15 3 90 1 > $OUT/stream_n1.log 2>&1 &
  wait
  grep -h -E "PREFLIGHT|REP|STOP|stall" $OUT/stream_n[1248].log
  log "1/2/4/8 DONE"
  [ -e $OUT/STOP ] || stream 16 0 3 25 0 > $OUT/stream_n16.log 2>&1
  grep -h -E "REP|STOP|stall" $OUT/stream_n16.log
elif [ $MODE = e32 ]; then
  # node 0 idle while the 16- and 8-node series run side by side on nodes 1-24
  stream 16 1 3 45 1 > $OUT/stream_n16.log 2>&1 &
  stream 8 17 3 45 1 > $OUT/stream_n8.log 2>&1 &
  wait
  grep -h -E "PREFLIGHT|REP|STOP|stall" $OUT/stream_n16.log $OUT/stream_n8.log
  log "16/8 DONE"
  [ -e $OUT/STOP ] || stream 32 0 5 12 0 > $OUT/stream_n32.log 2>&1
  grep -h -E "REP|STOP|stall" $OUT/stream_n32.log
else
  stream $NN 0 5 $([ $MODE = 64 ] && echo 45 || echo 25) 0 > $OUT/stream_n$NN.log 2>&1
  grep -h -E "REP|STOP|stall" $OUT/stream_n$NN.log
  if [ $CHIT = 1 ] && [ ! -e $OUT/STOP ]; then   # section 334
    topup > $OUT/topup.log 2>&1
    grep -h -E "TOPUP|STOP|stall" $OUT/topup.log
  fi
fi
if [ -e $OUT/STOP ]; then finish 1; else finish 0; fi
