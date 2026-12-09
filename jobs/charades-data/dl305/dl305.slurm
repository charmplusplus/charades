#!/bin/bash -l
#SBATCH -J dl305
#SBATCH -p skx-dev
#SBATCH -N 2
#SBATCH -n 96
#SBATCH -t 01:55:00
#SBATCH -A TG-ASC050039N
#SBATCH -o /scratch/09863/rrao/charades-jobs/dl305_%j.out
# Job DL (charades results/baselines.md section 305; user decision 2026-12-09:
# check Devastator's process layout on Stampede3). Every Stampede3 table ran
# Devastator at 2 processes x 23 workers per node (one process per socket);
# on Anvil (section 304) it ran 2.5-5.6x faster in smaller processes. This job
# runs Devastator alone at 2 nodes in four layouts per node:
#   2 x 23 (p4w23, F1's and F5's binaries), 4 x 11 (p8w11), 6 x 7 (p12w7),
#   8 x 5 (p16w5); each process has workers + 1 cores (its master thread)
# on F1's eight PHOLD workloads and F5's dragonfly and traffic, each over F1's
# or F5's window grid, 3 reps, F1's and F5's sizes and launch, 128 LPs per
# worker (so the PHOLD LP count follows the layout), --rng=clcg4.
# Steps, each stopping the job on failure:
#   0. checks; build the three new layouts (phold-gauss, dragonfly, traffic)
#      with build_stampede3.sh on node 0, from the source the F1 binaries were
#      built from; stage every binary and run_phold.sh on $SCRATCH
#   1. preflight: per layout, short sigma 2,000, dragonfly and traffic runs;
#      each finishes, and dragonfly commits one count across layouts (traffic's
#      grid follows the rank count: 64 intersections per rank)
#   2. probe: sigma 2,000 at 2 x 23, W 1,000, full length; stop below 45.1 M
#      ev/s (0.90 of F1's 2-node median, 50.1) or on a count other than F1's
#   3. timing: 3 reps; layouts and windows in reverse order in rep 2; a rep
#      starts only if 30 minutes remain
# One stream on both nodes (node 0 runs the job's only stream; results
# section 261). Output on $SCRATCH; nothing is read from $WORK after step 0.
# Submit (no node choice, no --export): sbatch dl305.slurm
set -u
W=/work2/09863/rrao/stampede3; export WORK=$W
SCR=/scratch/09863/rrao
D=$W/devastator; DB=$D/bin/ofi-psm2; SRC=$D/devastator
OUT=$SCR/charades-runs/dl305/j${SLURM_JOB_ID:-none}
N=2
log() { echo "[$(date +%T)] $*"; }
[ -n "${SLURM_JOB_ID:-}" ] || { echo "dl305.slurm runs only as a batch job"; exit 1; }
case "$(hostname -s)" in login*) echo "not on a login node"; exit 1 ;; esac
module use /opt/apps/modulefiles >/dev/null 2>&1
module load gcc/13.2.0 cmake >/dev/null 2>&1
SB=$OUT/bin/ofi-psm2   # run_phold.sh reads the conduit from the binary's folder name
mkdir -p $SB $OUT/deva $OUT/apps || exit 1
NL=($(scontrol show hostnames $SLURM_JOB_NODELIST))
log "job $SLURM_JOB_ID; nodes ${NL[*]}; out $OUT"
[ ${#NL[@]} = $N ] || { log "need $N nodes, got ${#NL[@]}"; exit 1; }

# ---- 0. checks, build, staging
LAYOUTS="2:23 4:11 6:7 8:5"            # per node: processes:workers
BENCHES="phold-gauss dragonfly traffic"
bin() { echo $DB/$1-p$(($2 * N))w$3; } # bench ppn workers
REF=$DB/phold-gauss-p4w23              # F1's 2-node binary
[ -x $REF ] || { log "missing $REF"; exit 1; }
for b in $BENCHES; do [ -x $(bin $b 2 23) ] || { log "missing $(bin $b 2 23)"; exit 1; }; done
# the new layouts must build from the source of the paper's binaries: no file
# newer than each bench's 2 x 23 binary, apart from the other benches' sources
for b in $BENCHES; do
  newer=$(find $SRC -newer $(bin $b 2 23) -type f -not -path '*/.brutal/*' -not -path '*/.git/*' 2>/dev/null | grep -v -E "/bench/[^/]+\.cxx$" | head -5)
  [ -z "$newer" ] && [ ! $SRC/bench/$b.cxx -nt $(bin $b 2 23) ] || { log "source changed after $(bin $b 2 23) was built: $newer"; exit 1; }
done
log "devastator source $(git -C $SRC log --oneline -1 2>/dev/null | cut -c1-60); no file newer than the 2 x 23 binaries; build_stampede3.sh $(md5sum $D/build_stampede3.sh | cut -c1-8) $(stat -c %y $D/build_stampede3.sh | cut -c1-19)"
missing=0; present=0
for lw in 4:11 6:7 8:5; do for b in $BENCHES; do
  if [ -x $(bin $b ${lw%%:*} ${lw##*:}) ]; then present=$((present + 1)); else missing=$((missing + 1)); fi
done; done
if [ $missing = 9 ]; then
  log "building p8w11 p12w7 p16w5 ($BENCHES)"
  LAYOUTS="8:11 12:7 16:5" BENCHES="$BENCHES" STOCK=0 PAR=0 bash $D/build_stampede3.sh ofi-psm2 > $OUT/build.log 2>&1
  tail -5 $OUT/build.log
elif [ $present = 9 ]; then log "new layouts already built"
else log "some new-layout binaries exist and some do not ($present of 9): stopping"; exit 1; fi
for lw in $LAYOUTS; do for b in $BENCHES; do
  f=$(bin $b ${lw%%:*} ${lw##*:})
  [ -x $f ] || { log "BUILD FAILED: missing $f"; exit 1; }
  cp $f $SB/ || exit 1
  g=$SB/$(basename $f)
  ldd $g | grep -q "not found" && { log "$g: library not found"; ldd $g; exit 1; }
  ldd $g | grep -q /work2 && { log "$g reads a library from /work2"; exit 1; }
  for l in libfabric libpsm2 libpmi2; do ldd $g | grep -q $l || { log "$g lacks $l"; exit 1; }; done
done; done
cp $D/run_phold.sh $OUT/run_phold.sh || exit 1
log "staged $(ls $SB | wc -l) binaries in $SB and run_phold.sh in $OUT"

# ---- run helpers
PH="g100 g500 g1000 g2000 g4000 uni l10g500 l10g2000"
APPS="df tr"
spec() { # PHOLD workload -> SIG REM LA MEAN END DW
  SIG=0; REM=0; LA=100; MEAN=1000; END=2048000; DW="500 1000 2000"
  case $1 in
    g100) SIG=100 ;; g500) SIG=500 ;; g1000) SIG=1000 ;; g2000) SIG=2000 ;; g4000) SIG=4000 ;;
    uni) REM=1.0 ;;
    l10g500)  SIG=500;  LA=10; MEAN=200; END=512000; DW="100 200 400" ;;
    l10g2000) SIG=2000; LA=10; MEAN=200; END=512000; DW="100 200 400" ;;
  esac; }
dph() { # tag workload ppn workers window end [affinity]
  local extra=(); spec $2
  [ "$REM" != 0 ] && extra=(--remote=$REM)
  ( export WINDOW=$5 RUNS=$OUT/deva LPS_PER_RANK=128 START=15 LOOKAHEAD=$LA MEAN=$MEAN SIGMA=$SIG END=$6 CAP=200 AFFINITY=${7:-0} LABEL=$1
    bash $OUT/run_phold.sh $SB/phold-gauss-p$(($3 * N))w$4 $N --rng=clcg4 ${extra[@]+"${extra[@]}"} | awk 'NR == 1' | cut -c1-110 ); }   # awk reads to the end: no broken pipe
DF_GEN=300000 DF_END=310000000 TR_END=12000000 CAPX=300
margs() { # model ranks. Dragonfly: F5's 2-node shape in every layout. Traffic: 64
  # intersections per rank (Devastator's port needs the grid to divide by the
  # rank count), so num-y = ranks; at 2 x 23 that is F5's 2-node grid (64 x 92)
  if [ $1 = traffic ]; then echo "--num-x=64 --num-y=$2 --total-cars=$(($2 * 64 * 16)) --lookahead=100 --mean=1000 --trip-radius=3"
  else echo "--routers-per-group=15 --global-channels=6 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=$DF_GEN"; fi; }
dap() { # tag model ppn workers window end
  local f=$OUT/apps/$1.out t0 rc wall line st
  ( export GASNET_BACKTRACE=1 GASNET_OFI_SPAWNER=pmi FI_PROVIDER=psm2 deva_static_look_dt=$5; unset FI_PROVIDER_PATH
    t0=$(date +%s.%N)
    timeout -s TERM $CAPX srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J dv_$1 -N $N -n $(($3 * N)) \
      --ntasks-per-node=$3 -c $(($4 + 1)) --cpu-bind=cores -m block:block \
      stdbuf -oL $SB/$2-p$(($3 * N))w$4 $(margs $2 $(($3 * $4 * N))) --end-time=$6 --rng=clcg4 > $f 2>&1
    rc=$?; wall=$(printf %.1f "$(echo "$(date +%s.%N) - $t0" | bc)")
    line=$(grep -m1 -E '^(TRAFFIC|DRAGONFLY)_RESULT' $f)
    v() { tr ' ' '\n' <<< "$line" | sed -n "s/^$1=//p"; }
    st=ok; [ -z "$line" ] && st=fail; [ $rc = 124 ] && st=stall
    echo "label=$1 app=$2 layout=${3}x$4 window=$5 status=$st rc=$rc wall=$wall committed=$(v committed) executed=$(v executed) rolled_back=$(v rolled_back) run_s=$(v wall_s) M_ev_s=$(awk -v r="$(v committed_per_s)" 'BEGIN{if (r != "") printf "%.2f", r / 1e6}')" \
      | tee -a $OUT/apps/results.txt | cut -c1-200 ); }
lastph() { grep "label=$1 " $OUT/deva/results.txt | tail -1; }          # tag
field() { tr ' ' '\n' <<< "$1" | sed -n "s/^$2=//p" | head -1; }      # line key
phok() { local l=$(lastph $1); [ "$(field "$l" status)" = ok ]; }
apok() { grep "label=$1 " $OUT/apps/results.txt | tail -1 | grep -q "status=ok"; }
rev() { local a=($1) o=() i; for ((i=${#a[@]}-1; i>=0; i--)); do o+=(${a[i]}); done; echo "${o[*]}"; }
ord() { [ $(($2 % 2)) = 1 ] && echo "$1" || rev "$1"; }

# ---- 1. preflight
for lw in $LAYOUTS; do
  p=${lw%%:*} w=${lw##*:}
  dph pf_g2000_${p}x$w g2000 $p $w 1000 128000 1
  phok pf_g2000_${p}x$w || { log "PREFLIGHT FAILED: sigma 2,000 at ${p} x $w"; exit 1; }
  dap pf_df_${p}x$w dragonfly $p $w 20000 31000000; apok pf_df_${p}x$w || { log "PREFLIGHT FAILED: dragonfly at $p x $w"; exit 1; }
  dap pf_tr_${p}x$w traffic $p $w 2000 1200000;     apok pf_tr_${p}x$w || { log "PREFLIGHT FAILED: traffic at $p x $w"; exit 1; }
  grep -h "^# affinity" $OUT/deva/pf_g2000_${p}x$w.out | head -$((p * N))
done
k=$(grep -E "label=pf_df_" $OUT/apps/results.txt | grep -oE "committed=[0-9]+" | sort -u | wc -l)
[ $k = 1 ] || { log "PREFLIGHT FAILED: dragonfly commits $k different counts across layouts"; exit 1; }
log "PREFLIGHT PASS"

# ---- 2. probe
dph probe g2000 2 23 1000 2048000
l=$(lastph probe); r=$(field "$l" committed_per_s); c=$(field "$l" committed)
rate=$(awk -v r="${r:-0}" 'BEGIN {printf "%.2f", r / 1e6}')
log "PROBE $rate M ev/s, committed $c (stop below 45.1 or on a count other than 361891283)"
awk -v r=$rate 'BEGIN {exit !(r >= 45.1)}' && [ "$c" = 361891283 ] || { log "PROBE FAILED"; exit 1; }

# ---- 3. timing
fail=0
for rep in 1 2 3; do
  [ $SECONDS -gt $(( (115 - 30) * 60 )) ] && { log "REP $rep SKIPPED: $((SECONDS / 60)) minutes used"; break; }
  for wl in $(ord "$PH $APPS" $rep); do
    for lw in $(ord "$LAYOUTS" $rep); do
      p=${lw%%:*} w=${lw##*:}
      case $wl in
        df) for x in $(ord "10000 20000 40000" $rep); do t=df_${p}x${w}_w${x}_r$rep; dap $t dragonfly $p $w $x $DF_END; apok $t || { fail=1; break; }; done ;;
        tr) for x in $(ord "1000 2000 4000" $rep); do t=tr_${p}x${w}_w${x}_r$rep; dap $t traffic $p $w $x $TR_END; apok $t || { fail=1; break; }; done ;;
        *)  spec $wl
            for x in $(ord "$DW" $rep); do t=${wl}_${p}x${w}_w${x}_r$rep; dph $t $wl $p $w $x $END; phok $t || { fail=1; break; }; done ;;
      esac
      [ $fail = 1 ] && { log "TIMING RUN FAILED: $t; stopping"; break 3; }
    done
  done
  log "REP $rep DONE"
done

# ---- summary: counts and medians per workload, layout and window
log "counts (each workload and layout must hold one value; 2 x 23 equals F1's or F5's):"
for wl in $PH; do for lw in $LAYOUTS; do
  echo "  $wl ${lw/:/ x }: $(grep -E "label=${wl}_${lw/:/x}_w" $OUT/deva/results.txt | grep -oE ' committed=[0-9]+' | sort | uniq -c | tr '\n' ' ')"
done; done
for m in df tr; do echo "  $m: $(grep -E "label=${m}_" $OUT/apps/results.txt | grep -oE ' committed=[0-9]+' | sort | uniq -c | tr '\n' ' ')"; done
log "median M ev/s per workload, layout and window (higher is better):"
{ grep -h "PHOLD_GAUSS_RESULT" $OUT/deva/results.txt | grep -v -E "label=(pf_|probe)" | \
    awk '{for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]} split(v["label"], t, "_"); print t[1], t[2], t[3], v["committed_per_s"] / 1e6}'
  grep -v -E "label=pf_" $OUT/apps/results.txt | \
    awk '{for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]} split(v["label"], t, "_"); print t[1], t[2], t[3], v["M_ev_s"]}'
} | sort -k1,1 -k2,2 -k3,3 -k4,4g | awk '{k = $1 " " $2 " " $3; r[k] = r[k] " " $4; n[k]++}
  END {for (k in r) {m = split(substr(r[k], 2), a, " "); printf "  %-26s %s  median %.2f\n", k, substr(r[k], 2), a[int((m + 1) / 2)]}}' | sort
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%30,Elapsed
log "DL305 DONE"
