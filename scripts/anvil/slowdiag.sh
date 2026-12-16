#!/bin/bash -l
#SBATCH -J pads27-SD
#SBATCH -A asc050025
#SBATCH -p wide
#SBATCH -N 9
#SBATCH --exclusive
#SBATCH -t 00:35:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/SD_%j.out
# Written 2026-12-16 (results section 337, design; Ritvik asked for it on
# 2026-12-16 after section 336). Charades on Anvil has run about 3x slow at 2
# nodes six times (sections 306/311, 316, 325, 336): the same work in slightly
# fewer GVT rounds, each 3.1-3.9x longer. This job looks for what changes in a
# slow run. 9 nodes: node 0 idle (the batch host), and four pairs, P1 = nodes
# 1-2, P2 = 3-4, P3 = 5-6, P4 = 7-8 of this job's own node list.
#   phase A  each pair alone in turn, one Charades run: the job's first runs
#            on its nodes (four of the seven stage B/C 2-node probes, each the
#            first run of its job, were slow)
#   phase B  the four pairs side by side, each repeating a Charades run then a
#            Devastator run, until 10 min are left
#   phase C  each pair alone again, one Charades run
# The Charades run is stage C's 2-node probe (sigma 2,000, PP 512, W 400, full
# length, committing 944,120,483) with --gvt-trace=2 --pe-stats=1: PE 0's
# per-wave times (gvt_trace.csv), each process's per-wave times
# (gvt_waves_<process>.csv) and per-PE totals (pe_stats.csv). After each run
# both nodes' trace files are tarred from /tmp into the run's folder and
# Charades' files in /tmp are deleted. The Devastator run: sigma 2,000, 16 x 7
# per node, W 2,000, full length, with rank 0's status line every second
# (deva_chitter_secs=1).
# A sampler on every node (srun --overlap, one task per node, sampler.sh
# written below) appends every second: the InfiniBand port's counters and
# hw_counters, /proc/stat's cpu line and the load average; every 5 s the five
# busiest processes not this user's. Each line is written as it is taken.
# Launch settings are stage C's (scripts/anvil/stageC.sh): Charades 8 x 15 per
# node (+pemap 1-15,17-31,...,113-127 +lci_ndevices 15 +mempool_remote_free,
# srun --mpi=pmi2, --chdir=/tmp); Devastator through run_deva.sh. Steps name
# their pair's nodes with --nodelist, taken from this job's own node list
# (Anvil only, approved by Ritvik 2026-12-11); the job itself never requests
# nodes. sacct checks every step's nodes at the end.
# Stops (exit 1): a failed run, a wrong count, a Charades run without its
# trace files, a sampler that writes nothing within 20 s, a step that cannot
# start beside the sampler. No number from this job goes into a table.
# Dry run (no Slurm): bash slowdiag.sh prints the checks and the plan.
# Submit: copy scripts/anvil/slowdiag.sh to $P/scripts/, then on Anvil:
#   sbatch /anvil/scratch/x-rrao/pads27/scripts/slowdiag.sh
set -u
DRY=0; [ -z "${SLURM_JOB_ID:-}" ] && DRY=1
NA=${SLURM_JOB_NUM_NODES:-9}
P=${STAGEC_ROOT:-/anvil/scratch/x-rrao/pads27}; F=$P/scripts
OUT=$P/SD_${SLURM_JOB_ID:-dry}
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) [ $DRY = 0 ] && { echo "refusing to run a job on a login node"; exit 1; } ;; esac
[ $NA = 9 ] || { log "this job needs 9 nodes, has $NA"; exit 1; }
module purge >/dev/null 2>&1
source $F/env.sh
unset SLURM_NTASKS_PER_NODE SLURM_CPUS_PER_TASK   # the batch shell's geometry must not leak into the steps
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ibv
S=$F/ctl_sweep.sh
CMAP=1-15,17-31,33-47,49-63,65-79,81-95,97-111,113-127
PAIRS="1 3 5 7"            # each pair's first node (relative); pair k = nodes 2k-1, 2k
CDCAP=240                  # s, a Charades or Devastator run's cap (stage C's)
B_LEFT=600                 # s: phase B starts no new cycle with less left
C_LEFT=300                 # s: phase C starts no run with less left
TRACE="--gvt-trace=2 --pe-stats=1"
TMPV='${NODE_TMP:-/tmp}'   # expanded on the node (the stub test gives each fake node its own)
TFILES='gvt_trace.csv pe_stats.csv gvt_waves_*.csv'
CLEAN="rm -f $TMPV/gvt_* $TMPV/pe_stats.csv"
if [ $DRY = 1 ]; then HOSTS=($(for i in $(seq 0 8); do printf 'a%03d ' $((900 + i)); done))
else HOSTS=($(scontrol show hostnames "$SLURM_JOB_NODELIST")); fi
hosts() { local rel=$1 n=$2 i out=""; for ((i = rel; i < rel + n; i++)); do out="$out,${HOSTS[i]}"; done; echo ${out#,}; }
pk() { echo $(( ($1 + 1) / 2 )); }   # rel -> pair number
log "job ${SLURM_JOB_ID:-dry} slowdiag; nodes ${SLURM_JOB_NODELIST:-none} (${#HOSTS[@]}); pairs $(for r in $PAIRS; do printf 'P%s=%s ' $(pk $r) $(hosts $r 2); done); out $OUT"
log "charades-r6 $(git -C $C log --oneline -1 2>/dev/null | cut -c1-50)"
log "scripts: $(cd $F && md5sum env.sh run_deva.sh ctl_sweep.sh slowdiag.sh 2>/dev/null | awk '{printf "%s %s; ", $2, substr($1,1,8)}')"

# ---- checks before anything runs (stage C's, plus the trace options)
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ -z "$(git -C $C status --porcelain --untracked-files=no -- src models)" ] || { log "charades-r6 src/models modified"; exit 1; }
PB=$C/models/phold/simple/phold
[ "$(nm $PB | grep -c -E ' g_tw_(ctl_reach_buckets|msg_pool|gvt_trace|pe_stats)$')" = 4 ] || { log "$PB lacks the r6 or trace variables"; exit 1; }
ldd $PB | grep -q "$RT/lib" || { log "$PB does not link $RT"; exit 1; }
ldd $PB | grep -q "not found" && { log "$PB: unresolved libraries"; exit 1; }
DBIN=$DB/phold-gauss-p32w7
if [ ! -x $DBIN ] || ldd $DBIN | grep -q "not found"; then log "missing or unresolved $DBIN"; [ $DRY = 0 ] && exit 1; fi
grep -q 'GASNET_PHYSMEM_MAX' $F/run_deva.sh && grep -q 'SRUN_EXTRA' $F/run_deva.sh || { log "run_deva.sh lacks GASNET_PHYSMEM_MAX or SRUN_EXTRA"; exit 1; }
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S || { log "$S lacks ENV_SH/SRUN_MPI"; exit 1; }
if [ $DRY = 0 ]; then
  [ "$(nproc)" = 128 ] || { log "only $(nproc) cores on the batch node: not a whole node"; exit 1; }
  [ ${#HOSTS[@]} = 9 ] || { log "${#HOSTS[@]} host names for 9 nodes"; exit 1; }
  ls -d ${IB_SYS:-/sys/class/infiniband}/*/ports/1 >/dev/null 2>&1 || { log "no InfiniBand port under ${IB_SYS:-/sys/class/infiniband}"; exit 1; }
fi
END_EPOCH=0
if [ $DRY = 0 ]; then END_EPOCH=$(date -d "$(squeue -h -j $SLURM_JOB_ID -o %e)" +%s) || { log "no job end time"; exit 1; }; fi
left() { echo $((END_EPOCH - $(date +%s))); }
if [ $DRY = 1 ]; then
  log "dry run: checks done; the plan:"
  echo "  sampler on all 9 nodes (srun --overlap), then a 2-node step beside it on P1"
  for r in $PAIRS; do echo "  phase A: charades c_A_p$(pk $r) on $(hosts $r 2), alone ($TRACE)"; done
  echo "  phase B: the four pairs side by side, each: charades c_B<k>_p<pair> ($TRACE), deva d_B<k>_p<pair> (W 2000, deva_chitter_secs=1); until $B_LEFT s left"
  for r in $PAIRS; do echo "  phase C: charades c_C_p$(pk $r) on $(hosts $r 2), alone ($TRACE), if $C_LEFT s left"; done
  exit 0
fi
mkdir -p $OUT/samp
export deva_chitter_secs=1   # Devastator's status line once a second (Charades ignores it)
stop() { echo "$*" >> $OUT/STOP; log "STOP: $*"; }

# ---- runs (stage C's cs and dv, for the probe's cell and Devastator's sigma 2,000)
ok_count() { # count-file committed status -> status (the first ok run sets the count)
  local f=$OUT/count_$1
  [ $3 = ok ] || { echo $3; return; }
  [ -z "$2" ] && { echo no_count; return; }
  [ -e $f ] || echo $2 > $f
  [ "$(cat $f)" = "$2" ] && echo ok || echo wrong_count; }
collect() { # rel dir: tar both nodes' trace files from /tmp into dir, then empty /tmp
  mkdir -p $2
  local cmd="cd $TMPV && f=\$(ls $TFILES 2>/dev/null); h=\$(hostname -s); printf '%s\n' \$f > $2/\$h.lst; [ -z \"\$f\" ] || tar czf $2/\$h.tgz \$f; $CLEAN"
  timeout 120 srun -N 2 --nodelist=$(hosts $1 2) --ntasks-per-node=1 -J collect bash -c "$cmd" >/dev/null 2>&1 || log "collect step after $2 failed (rc $?)"; }
run_c() { # tag rel: the probe's run, traced
  local tag=$1 rel=$2 d=$OUT/n2/charades t0=$(date +%s)
  mkdir -p $d
  ( export ENV_SH=$F/env.sh WORK=$P TREE=charades-r6 XPORT=ibv NODES=2 PPN=8 PEPP=15 CPT=16 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=pp:512 WORKLOADS=gauss:100:1000:2000 ARMS=w:400 END=2048000 BUCKETS=8 CAP=$CDCAP RUNS=$d/$tag \
      SRUN_ARGS="--nodelist=$(hosts $rel 2) --ntasks-per-node=8 --cpu-bind=none -m block:block --chdir=/tmp" \
      EXTRA_ARGS="+pemap $CMAP +lci_ndevices 15 +mempool_remote_free $TRACE"
    bash $S 1 $d/$tag.csv > $d/$tag.sweep.log 2>&1 )
  local t1=$(date +%s)
  collect $rel $d/$tag/trace
  local lf=$(ls $d/$tag/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  local starts=$(grep -c "Starting Reconverse with" $lf 2>/dev/null) right=$(grep -c "Starting Reconverse with 16 process" $lf 2>/dev/null)
  local line=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%s %s %.2f %s %s %s %s %s", $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"], $h["wall_s"], $h["gvts"], $h["rolled_back"], $h["agg_events_per_msg"]}' $d/$tag.csv 2>/dev/null)
  local st co ra ex wa gv rb ag; read -r st co ra ex wa gv rb ag <<< "$line"
  st=${st:-fail}; [ $st = ok ] && { [ "$starts" = 1 ] && [ "$right" = 1 ] || st=wrong_procs; }
  [ $st = ok ] && [ "$co" != 944120483 ] && st=wrong_count
  local tw=$(cat $d/$tag/trace/*.lst 2>/dev/null | grep -c '^gvt_waves_') tt=$(cat $d/$tag/trace/*.lst 2>/dev/null | grep -c '^gvt_trace\.csv$')
  [ $st = ok ] && { [ "$tt" = 1 ] && [ "$tw" = 16 ] || st=no_trace; }
  echo "engine=charades tag=$tag pair=P$(pk $rel) nodes=$(hosts $rel 2) start=$t0 end=$t1 status=$st committed=$co M_ev_s=$ra exec_s=$ex wall=$wa rounds=$gv rolled_back=$rb ev_per_msg=$ag trace_files=$tt+$tw" | tee -a $OUT/results_p$(pk $rel).txt
  [ $st = ok ] || { stop "charades $tag: status=$st"; return 1; }; }
run_d() { # tag rel: Devastator sigma 2,000, W 2,000
  local tag=$1 rel=$2 t0=$(date +%s)
  local line=$( ( export RUNS=$OUT/n2/deva CAP=$CDCAP WINDOW=2000 LABEL=$tag SRUN_EXTRA="--nodelist=$(hosts $rel 2)"
      bash $F/run_deva.sh $DBIN 2 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=2000 --end-time=2048000 --rng=clcg4 ) | head -1)
  local t1=$(date +%s)
  local st=$(sed -n 's/.* status=\([^ ]*\).*/\1/p' <<< "$line") co=$(sed -n 's/.* committed=\([^ ]*\).*/\1/p' <<< "$line")
  st=${st:-fail}
  [ $st = ok ] && { grep -q "gasnet, 32 process(es) x 7 worker" $OUT/n2/deva/$tag.out || st=wrong_procs; }
  [ $st = ok ] && grep -q 'Probe of max pinnable memory' $OUT/n2/deva/$tag.out && st=memory_probe
  st=$(ok_count g2000_n2_d "$co" $st)
  local sl=$(awk '/commits\/sec = / {r[++n] = $NF + 0} END {m = 0; for (i = 2; i < n; i++) if (r[i] > m) m = r[i]
      b = c = 0; for (i = 2; i < n; i++) {c = (r[i] < 0.15 * m) ? c + 1 : 0; if (c > b) b = c}; print b + 0, n + 0}' $OUT/n2/deva/$tag.out 2>/dev/null)
  echo "engine=deva tag=$tag pair=P$(pk $rel) nodes=$(hosts $rel 2) start=$t0 end=$t1 status=$st longest_slow_status_run=${sl% *} status_lines=${sl#* } $(sed 's/.* rc=/rc=/' <<< "$line")" | tee -a $OUT/results_p$(pk $rel).txt
  [ $st = ok ] || { stop "deva $tag: status=$st"; return 1; }; }

# ---- the sampler: one task per node, a line every second until 90 s before the job's end
cat > $OUT/sampler.sh <<'SAMPEOF'
#!/bin/bash
# sampler.sh <out dir> <stop epoch> <user>: one line per second (T), and every
# 5 s the five busiest processes not <user>'s (P), appended to <out>/<host>.txt
o=$1 until=$2 me=$3; h=$(hostname -s); f=$o/$h.txt
d=$(ls -d ${IB_SYS:-/sys/class/infiniband}/*/ports/1 2>/dev/null | head -1)
trap 'echo "E $(date +%s.%N) stopped" >> $f; exit 0' TERM INT
echo "# $h port $d" >> $f
i=0
while [ $(date +%s) -lt $until ]; do
  t=$(date +%s.%N); line="T $t"
  for k in $d/counters/* $d/hw_counters/*; do v=NA; { read -r v < $k; } 2>/dev/null; line="$line ${k##*/}=$v"; done
  read -r _ u n s idl io irq sirq st _ < /proc/stat; read -r l1 l2 l3 _ < /proc/loadavg
  echo "$line cpu=$u,$n,$s,$idl,$io,$irq,$sirq,$st load=$l1,$l2,$l3" >> $f
  if [ $((i % 5)) = 0 ]; then
    ps -eo user:20,pid,pcpu,comm --sort=-pcpu --no-headers 2>/dev/null | awk -v me=$me -v t=$t '$1 != me && k < 5 {print "P", t, $0; k++}' >> $f
  fi
  i=$((i + 1)); sleep 1
done
echo "E $(date +%s.%N) until" >> $f
SAMPEOF
srun --overlap -N $NA --ntasks-per-node=1 --cpus-per-task=1 --mem=1G -J sampler bash $OUT/sampler.sh $OUT/samp $((END_EPOCH - 90)) $USER > $OUT/sampler.log 2>&1 &
SAMP_PID=$!
stop_sampler() {
  local st=$(squeue -h -s -j $SLURM_JOB_ID -o "%i %j" 2>/dev/null | awk '$2 == "sampler" {print $1}')
  [ -n "$st" ] && scancel --signal=TERM $st
  sleep 5; kill -0 $SAMP_PID 2>/dev/null && { [ -n "$st" ] && scancel $st; sleep 5; }
  log "sampler stopped: $(for x in $OUT/samp/*.txt; do printf '%s %s; ' $(basename $x .txt) $(grep -c '^T ' $x); done)"; }
finish() { # exit code
  stop_sampler
  timeout 120 srun -N $NA --ntasks-per-node=1 -J cleanup bash -c "$CLEAN; ls $TMPV/gvt_* $TMPV/pe_stats.csv 2>/dev/null | wc -l" > $OUT/cleanup.txt 2>&1 \
    || log "final /tmp cleanup failed (rc $?)"
  log "files left in /tmp after cleanup (per node): $(paste -sd' ' $OUT/cleanup.txt)"
  # placement: 2-node steps on a pair, the rest on all 9 nodes
  local id nn nl got ok n=0 bad=0 r
  while IFS='|' read -r id nn nl; do
    case $id in *.batch|*.extern|*.interactive) continue ;; *.*) ;; *) continue ;; esac
    n=$((n + 1)) got=$(scontrol show hostnames "$nl" 2>/dev/null | sort | paste -sd, -) ok=0
    if [ "$nn" = 2 ]; then for r in $PAIRS; do [ "$(hosts $r 2 | tr , '\n' | sort | paste -sd, -)" = "$got" ] && ok=1; done
    elif [ "$nn" = $NA ]; then ok=1; fi
    [ $ok = 1 ] || { log "PLACEMENT: step $id on $nn nodes $nl, not a pair"; bad=1; }
  done < <(sacct -j $SLURM_JOB_ID -n -P -o JobID,NNodes,NodeList 2>/dev/null)
  log "PLACEMENT: $n steps checked, $([ $bad = 0 ] && echo 'each on a pair or on all nodes' || echo 'SOME MISPLACED')"
  cat $OUT/results_p*.txt > $OUT/results.txt 2>/dev/null
  log "Charades runs (M ev/s; slow: under 0.5 x the median):"
  awk '/engine=charades/ {for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]} if (v["status"] == "ok") {n++; r[n] = v["M_ev_s"]; t[n] = v["tag"]; p[n] = v["nodes"]; g[n] = v["rounds"]; x[n] = v["exec_s"]}}
    END {for (i = 1; i <= n; i++) s[i] = r[i]; m = n; for (i = 1; i <= m; i++) for (j = i + 1; j <= m; j++) if (s[j] < s[i]) {q = s[i]; s[i] = s[j]; s[j] = q}
      med = n % 2 ? s[(n + 1) / 2] : (s[n / 2] + s[n / 2 + 1]) / 2; k = 0
      for (i = 1; i <= n; i++) if (r[i] < 0.5 * med) {k++; printf "  SLOW %s on %s: %s M ev/s, %s rounds, exec %s s (%.0f us per round)\n", t[i], p[i], r[i], g[i], x[i], 1e6 * x[i] / g[i]}
      printf "  %d runs, median %.2f M ev/s, %d slow\n", n, med, k}' $OUT/results.txt
  log "Devastator runs (M ev/s; slow: under 0.5 x the median, or 2+ consecutive status lines under 0.15 of the run's highest):"
  awk '/engine=deva/ {for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]} if (v["status"] == "ok") {n++; r[n] = v["M_ev_s"]; t[n] = v["tag"]; p[n] = v["nodes"]; l[n] = v["longest_slow_status_run"]}}
    END {for (i = 1; i <= n; i++) s[i] = r[i]; for (i = 1; i <= n; i++) for (j = i + 1; j <= n; j++) if (s[j] < s[i]) {q = s[i]; s[i] = s[j]; s[j] = q}
      med = n % 2 ? s[(n + 1) / 2] : (s[n / 2] + s[n / 2 + 1]) / 2; k = 0
      for (i = 1; i <= n; i++) if (r[i] < 0.5 * med || l[i] >= 2) {k++; printf "  SLOW %s on %s: %s M ev/s, longest run of slow status lines %s\n", t[i], p[i], r[i], l[i]}
      printf "  %d runs, median %.2f M ev/s, %d slow\n", n, med, k}' $OUT/results.txt
  log "counts: Charades 944120483 required; Devastator $(cat $OUT/count_g2000_n2_d 2>/dev/null || echo none)"
  [ -e $OUT/STOP ] && log "STOPPED: $(paste -sd';' $OUT/STOP)"
  sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed
  log "SLOWDIAG DONE (exit $1)"
  exit $1; }

# ---- the sampler must write, and a full-node step must start beside it
sleep 20
nf=$(ls $OUT/samp/*.txt 2>/dev/null | wc -l | tr -d ' ')
nt=$(cat $OUT/samp/*.txt 2>/dev/null | grep -c '^T ')
log "sampler: $nf files, $nt lines after 20 s"
[ "$nf" = $NA ] && [ $nt -ge $NA ] || { stop "the sampler did not write on every node"; finish 1; }
timeout 90 srun -N 2 --nodelist=$(hosts 1 2) --ntasks-per-node=8 -c 16 --cpu-bind=none -J beside true > $OUT/beside.log 2>&1 \
  || { stop "a full-node step did not start beside the sampler within 90 s (rc $?)"; finish 1; }
log "a full-node step ran beside the sampler"

# ---- phase A: each pair alone, the job's first runs on its nodes
log "PHASE A"
for r in $PAIRS; do run_c c_A_p$(pk $r) $r || finish 1; done
# ---- phase B: the four pairs side by side
pair_loop() { # rel
  local rel=$1 k=0
  while [ ! -e $OUT/STOP ]; do
    [ $(left) -ge $B_LEFT ] || { log "P$(pk $rel): phase B ends after $k cycles ($(left) s left)"; return; }
    k=$((k + 1))
    run_c c_B${k}_p$(pk $rel) $rel || return
    run_d d_B${k}_p$(pk $rel) $rel || return
  done; }
log "PHASE B"
for r in $PAIRS; do pair_loop $r > $OUT/pair_p$(pk $r).log 2>&1 & done
wait $(jobs -p | grep -v "^$SAMP_PID$")
grep -h -E 'STOP|phase B ends' $OUT/pair_p*.log
[ -e $OUT/STOP ] && finish 1
# ---- phase C: each pair alone again
log "PHASE C"
for r in $PAIRS; do
  [ $(left) -ge $C_LEFT ] || { log "phase C: $(left) s left; no more runs"; break; }
  run_c c_C_p$(pk $r) $r || finish 1
done
finish 0
