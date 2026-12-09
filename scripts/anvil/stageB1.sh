#!/bin/bash -l
#SBATCH -J pads27-B1
#SBATCH -A asc050025
#SBATCH -p wide
#SBATCH -N 2
#SBATCH --exclusive
#SBATCH -t 01:30:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/B1_%j.out
# NOT YET RUN (written 2026-12-09; results section 303 has the design).
# Stage B part 1 on Anvil (MACHINES.md, sections 6.4 and 9): each engine's
# process layout per node, at 2 nodes. The window grids follow in part 2.
#   Layouts (processes per node x PEs per process; one core per process
#   left free, Devastator's extra thread on it):
#     2 x 63 (one process per socket; the gate's), 4 x 31, 8 x 15 (one per
#     NUMA domain), 16 x 7 (one per L3 cache, Frontier's best shape)
#   Charades: +pemap inside each process's cores, +lci_ndevices = PEs per
#   process. Devastator: p<2 x ppn>w<PEs per process>, -c 128 / ppn.
#   ROSS is not in this job: its rank count follows the chosen layout.
# Workloads at the gate's sizes; PHOLD at 128 LPs per PE, so its LP count
# follows the layout (32,256 / 31,744 / 30,720 / 28,672 at 2 nodes):
#   sigma 2,000 PHOLD: Charades htram PP 512, W 400; Devastator W 1,000
#   uniform PHOLD: Charades padded local 1 (PP 512, --agg-pp-local=1
#     --agg-pp-pad=1), W 400; Devastator --sigma=0 --remote=1.0, W 1,000
#   dragonfly a = 22, h = 8, p = 4: Charades WPs 512 and direct sends,
#     W 10,000, buckets of 1,000 ps; Devastator W 20,000
# Steps; the job stops at the first failure:
#   0. Devastator binaries for the new layouts (p8w31, p16w15, p32w7), built
#      on the batch node by build_stageA.sh's deva step if missing
#   1. preflight: per layout and workload, one short run per engine (PHOLD
#      to 64,000, dragonfly to 31,000,000 ps). Each must finish, Charades must
#      print the launched process count, both engines must commit one count,
#      and Devastator must not probe pinnable memory (run_deva.sh sets
#      GASNET_PHYSMEM_MAX; section 302)
#   2. probe: Charades sigma 2,000 htram W 400 at 2 x 63; stop (exit 0)
#      below 166.3 M ev/s (0.90 of the gate's 184.8) or on a count other
#      than the gate's 991,333,099
#   3. 3 reps, engines and layouts interleaved, order reversed in rep 2
# No diagnostics (no +showcpuaffinity, no digests): the rates are results.
# Submit (from the Mac): scp scripts/anvil/{env.sh,run_deva.sh,build_stageA.sh,stageB1.sh}
# to $P/scripts/, then on Anvil: sbatch /anvil/scratch/x-rrao/pads27/scripts/stageB1.sh
set -u
P=/anvil/scratch/x-rrao/pads27
F=$P/scripts
OUT=$P/B1_${SLURM_JOB_ID:-dry}
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) [ -n "${SLURM_JOB_ID:-}" ] && { echo "refusing to run on a login node"; exit 1; } ;; esac
module purge >/dev/null 2>&1
source $F/env.sh
# The batch shell's task geometry must not leak into the steps
unset SLURM_NTASKS_PER_NODE SLURM_CPUS_PER_TASK
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ibv
S=$F/ctl_sweep.sh
PPNS="2 4 8 16"                      # processes per node; PEs per process = 128 / ppn - 1
pepp() { echo $((128 / $1 - 1)); }
pemap() { local span=$((128 / $1)) k m=""; for ((k = 0; k < $1; k++)); do m="$m,$((k * span + 1))-$(((k + 1) * span - 1))"; done; echo ${m#,}; }
log "job ${SLURM_JOB_ID:-dry}; nodes ${SLURM_JOB_NODELIST:-none}; cores here $(nproc); out $OUT"
log "charades-r6 $(git -C $C log --oneline -1 | cut -c1-40)"
log "modules: $(module -t list 2>&1 | tr '\n' ' ')"
log "scripts: $(cd $F && md5sum env.sh run_deva.sh ctl_sweep.sh build_stageA.sh stageB1.sh | awk '{printf "%s %s; ", $2, substr($1,1,8)}')"
for n in $PPNS; do log "layout $n x $(pepp $n): +pemap $(pemap $n)"; done

# ---- checks before anything runs
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ -z "$(git -C $C status --porcelain --untracked-files=no -- src models)" ] || { log "charades-r6 src/models modified"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly; do
  # GCC 11 builds short option names from 16-byte pieces (section 298): check symbols
  [ "$(nm $b | grep -c -E ' g_tw_(ctl_reach_buckets|msg_pool)$')" = 2 ] || { log "$b lacks the r6 variables"; exit 1; }
  ldd $b | grep -q "$RT/lib" || { log "$b does not link $RT"; exit 1; }
  ldd $b | grep -q "not found" && { log "$b: unresolved libraries"; exit 1; }
done
grep -q 'GASNET_PHYSMEM_MAX' $F/run_deva.sh || { log "run_deva.sh does not set GASNET_PHYSMEM_MAX"; exit 1; }
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S || { log "$S lacks ENV_SH/SRUN_MPI"; exit 1; }
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }
[ "$(nproc)" = 128 ] || { log "only $(nproc) cores on the batch node: not a whole node"; exit 1; }
mkdir -p $OUT/charades $OUT/deva

# ---- 0. Devastator binaries for every layout
need=""
for n in $PPNS; do for b in phold-gauss dragonfly; do
  [ -x $DB/$b-p$((2 * n))w$(pepp $n) ] || need="$need $((2 * n)):$(pepp $n)"
done; done
need=$(tr ' ' '\n' <<< "$need" | grep . | sort -u -t: -k1n | paste -sd' ' -)
if [ -n "$need" ]; then
  log "building Devastator layouts: $need"
  ( DEVA_LAYOUTS="$need" bash $F/build_stageA.sh deva ) > $OUT/deva_build.log 2>&1
  tail -8 $OUT/deva_build.log
fi
for n in $PPNS; do for b in phold-gauss dragonfly; do
  x=$DB/$b-p$((2 * n))w$(pepp $n)
  [ -x $x ] || { log "BUILD FAILED: no $x; stopping"; exit 1; }
  ldd $x | grep -q "not found" && { log "$x: unresolved libraries; stopping"; exit 1; }
done; done
log "Devastator binaries present for every layout"

# ---- run wrappers; every run appends one line to $OUT/results.txt
cs() { # tag ppn agg workload arm end buckets cap
  local n=$2 pe=$(pepp $2) f np
  ( export ENV_SH=$F/env.sh WORK=$P TREE=charades-r6 XPORT=ibv NODES=2 PPN=$n PEPP=$pe CPT=$((128 / n)) \
      LPS_PER_PE=128 LPC=16 START=15 AGG=$3 WORKLOADS=$4 ARMS=$5 END=$6 BUCKETS=$7 CAP=$8 RUNS=$OUT/charades/$1 \
      SRUN_ARGS="--ntasks-per-node=$n --cpu-bind=none -m block:block" \
      EXTRA_ARGS="+pemap $(pemap $n) +lci_ndevices $pe +mempool_remote_free"
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" )
  f=$(ls $OUT/charades/$1/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  np=$(grep -o "Starting Reconverse with [0-9]* process" "$f" 2>/dev/null | awk '{print $4}' | paste -sd'+' -)
  awk -F, -v t=$1 -v np="${np:-none}" 'NR == 1 {for (i = 1; i <= NF; i++) h[$i] = i; next}
    {printf "engine=charades tag=%s status=%s procs=%s lps=%s committed=%s M_ev_s=%.2f exec_s=%s wall_s=%s\n",
      t, $h["status"], np, $h["lps"], $h["committed"], $h["event_rate"] / 1e6, $h["exec_s"], $h["wall_s"]}' \
    $OUT/charades/$1.csv | tee -a $OUT/results.txt; }
dv() { # tag binary window cap bench-args...
  local tag=$1 bin=$2 w=$3 cap=$4; shift 4
  ( export RUNS=$OUT/deva CAP=$cap WINDOW=$w LABEL=$tag; bash $F/run_deva.sh $bin 2 "$@" ) | head -1 \
    | sed "s/^engine=deva label=/engine=deva tag=/" | tee -a $OUT/results.txt; }
G=gauss:100:1000:2000; U=steady:100:1000:1.0; DF=dragonfly:22:8:4:1:500:300000
ga() { echo "--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=2000 --end-time=$1 --rng=clcg4"; }
ua() { echo "--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --remote=1.0 --end-time=$1 --rng=clcg4"; }
da() { echo "--routers-per-group=22 --global-channels=8 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000 --end-time=$1 --rng=clcg4"; }
run() { # workload(g/u/d) engine-arm(c/cx/d) ppn tag short(0/1)
  local w=$1 a=$2 n=$3 tag=$4 s=$5 pe=$(pepp $3) end
  local p=$((2 * n))
  case $w in
    g) end=$([ $s = 1 ] && echo 64000 || echo 2048000)
       if [ $a = c ]; then cs $tag $n pp:512 $G w:400 $end 8 120; else dv $tag $DB/phold-gauss-p${p}w$pe 1000 240 $(ga $end); fi ;;
    u) end=$([ $s = 1 ] && echo 64000 || echo 2048000)
       if [ $a = c ]; then cs $tag $n pp:512:l1:p1 $U w:400 $end 8 120; else dv $tag $DB/phold-gauss-p${p}w$pe 1000 240 $(ua $end); fi ;;
    d) end=$([ $s = 1 ] && echo 31000000 || echo 310000000)
       case $a in
         c) cs $tag $n wps:512 $DF w:10000 $end 1000 180 ;;
         cx) cs $tag $n off $DF w:10000 $end 1000 180 ;;
         d) dv $tag $DB/dragonfly-p${p}w$pe 20000 300 $(da $end) ;;
       esac ;;
  esac; }
field() { grep "tag=$1 " $OUT/results.txt | tail -1 | tr ' ' '\n' | sed -n "s/^$2=//p"; }

# ---- 1. preflight: every layout, workload and engine, short; stop at the first failure
for n in $PPNS; do
  for w in g u d; do
    run $w c $n pf_${w}_c$n 1; run $w d $n pf_${w}_d$n 1
    sc=$(field pf_${w}_c$n status); sd=$(field pf_${w}_d$n status)
    nc=$(field pf_${w}_c$n committed); nd=$(field pf_${w}_d$n committed); np=$(field pf_${w}_c$n procs)
    fixed=$(awk -v a="$(field pf_${w}_d$n wall)" -v b="$(field pf_${w}_d$n run_s)" 'BEGIN{printf "%.1f", a - b}')
    probe=$(grep -c "Probe of max pinnable memory" $OUT/deva/pf_${w}_d$n.out)
    log "preflight $n x $(pepp $n) $w: charades $sc procs=$np committed=$nc; devastator $sd committed=$nd fixed=${fixed}s probes=$probe"
    [ "$sc" = ok ] && [ "$sd" = ok ] && [ "$np" = $((2 * n)) ] && [ -n "$nc" ] && [ "$nc" = "$nd" ] && [ "$probe" = 0 ] \
      || { log "PREFLIGHT FAILED ($n x $(pepp $n), $w): stopping"; exit 1; }
  done
done
log "PREFLIGHT PASS"

# ---- 2. probe
run g c 2 probe 0
rate=$(field probe M_ev_s)
log "PROBE $rate M ev/s (stop below 166.3)"
[ "$(field probe status)" = ok ] && [ "$(field probe committed)" = 991333099 ] || { log "PROBE failed or wrong count: stopping"; exit 1; }
awk -v r=$rate 'BEGIN{exit !(r < 166.3)}' && { log "PROBE below 166.3: slow allocation, stopping"; exit 0; }

# ---- 3. the timing runs
ARMS_PH="c2 d2 c4 d4 c8 d8 c16 d16"
ARMS_DF="c2 cx2 d2 c4 cx4 d4 c8 cx8 d8 c16 cx16 d16"
rev() { local a=($1) out=() i; for ((i = ${#a[@]} - 1; i >= 0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }
for r in 1 2 3; do
  for w in g u d; do
    list=$ARMS_PH; [ $w = d ] && list=$ARMS_DF
    [ $r = 2 ] && list=$(rev "$list")
    for a in $list; do run $w ${a%%[0-9]*} ${a##*[a-z]} ${w}_${a}_r$r 0; done
  done
  log "REP $r DONE"
done

# ---- summary: counts, then the median rate per workload and arm
log "counts (each line must hold one value):"
for w in g u; do for n in $PPNS; do
  printf '  %s %s x %s: %s\n' $w $n $(pepp $n) "$(grep -E "tag=${w}_[cd]${n}_r[123] " $OUT/results.txt | grep -o 'committed=[0-9]*' | sort | uniq -c | tr '\n' ' ')"
done; done
printf '  d: %s\n' "$(grep -E 'tag=d_' $OUT/results.txt | grep -o 'committed=[0-9]*' | sort | uniq -c | tr '\n' ' ')"
grep -E "tag=[gud]_" $OUT/results.txt | grep -v "status=ok" | head
log "median M ev/s per workload and arm (higher is better):"
for w in g u d; do
  for a in $ARMS_DF; do
    v=$(grep -E "tag=${w}_${a}_r[123] " $OUT/results.txt | grep -o 'M_ev_s=[0-9.]*' | cut -d= -f2 | sort -n | paste -sd' ' -)
    [ -n "$v" ] && echo "  $w $a: $v  median $(echo $v | awk '{n = split($0, x, " "); print x[int((n + 1) / 2)]}')"
  done
done
log "Devastator time outside the simulation (wall - run_s, s):"
grep -E "^engine=deva tag=[gud]_" $OUT/results.txt | awk '{for (i = 1; i <= NF; i++) {split($i, kv, "="); v[kv[1]] = kv[2]} printf "%.1f\n", v["wall"] - v["run_s"]}' \
  | sort -n | awk '{x[NR] = $1} END {if (NR) printf "  n=%d min %.1f median %.1f max %.1f\n", NR, x[1], x[int((NR + 1) / 2)], x[NR]}'
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "B1 DONE"
