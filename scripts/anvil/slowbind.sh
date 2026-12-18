#!/bin/bash -l
#SBATCH -J pads27-SB
#SBATCH -A asc050025
#SBATCH -p wide
#SBATCH -N 9
#SBATCH --exclusive
#SBATCH -t 00:32:00
#SBATCH -o /anvil/scratch/x-rrao/pads27/logs/SB_%j.out
# Written 2026-12-18 (results section 344, design; Ritvik asked for it on
# 2026-12-18: "queue the short follow up job"). SF (section 343) found the slow
# 2-node Charades runs on Anvil to be automatic NUMA balancing working on
# startup memory that came back in 4 KB pages: Anvil's `numactl --localalloc`
# sets the default policy (the balancer scans every process), and each process
# touches about 5.2 GB from its unpinned main thread, so it lands in whichever
# domain the scheduler chose. This job tests binding each Charades process to
# its own NUMA domain from the start (numabind.sh: numactl --cpunodebind=k
# --membind=k, k = SLURM_LOCALID), with SF's layout: 9 nodes, node 0 idle (the
# batch host), four pairs P1 = nodes 1-2, P2 = 3-4, P3 = 5-6, P4 = 7-8.
#   arms     every Charades run is SD's and SF's (stage C's 2-node probe:
#            sigma 2,000, PP 512, W 400, full length, 944,120,483 committed,
#            --gvt-trace=2 --pe-stats=1) in one of three arms:
#              base     as SD, SF and stage C (numactl --localalloc)
#              bind     the binary runs under numabind.sh instead
#              bindthp  bind, with transparent huge pages off (thpoff.c, built
#                       here): what 4 KB pages cost once the balancer is off
#            Each bound run's log must show all 16 tasks with policy bind on
#            their own domain, and no base run's any.
#   phase A  the four pairs side by side, one run each (arms bind, bindthp,
#            base, bind); then sf_sampler.py --check: each run's 16 processes
#            were seen with their readings; bound processes have no
#            NUMA-balancing faults and at least 95% of their pages on their own
#            domain; bindthp's have no huge pages
#   phase B  the four pairs side by side, each repeating a cycle of three
#            Charades runs (one per arm, the order rotating by cycle and pair)
#            and one Devastator run (SD's: sigma 2,000, 16 x 7 per node, W 2,000,
#            deva_chitter_secs=1), until RUN_LEFT s are left
# A sampler on every node (srun --overlap, one task per node, sf_sampler.py,
# SF's with one more reading) appends every second: the InfiniBand port's
# counters, /proc/stat per block of 16 CPUs (one NUMA domain, one Charades
# process's cores), /proc/interrupts' TLB, CAL and mlx5 rows per block,
# /proc/vmstat (NUMA balancing, THP, compaction), and each of our processes'
# faults and times; every 5 s each process's huge-page coverage
# (smaps_rollup), NUMA-balancing counters (sched), pages on each NUMA node
# (numa_maps), mappings and heap size, each thread's faults, each NUMA node's
# free blocks by order (buddyinfo), and the five busiest processes that are
# not ours.
# Launch settings are SD's (stage C's). Steps name their pair's nodes with
# --nodelist, taken from this job's own node list (Anvil only, approved by
# Ritvik 2026-12-11); the job itself never requests nodes. sacct checks every
# step's nodes at the end.
# Stops (exit 1): thpoff does not build, or thpoff or numabind does not take on
# some node; a failed run; a wrong count; a Charades run without its trace
# files or with the wrong binding; a sampler that writes nothing within 20 s; a
# step that cannot start beside the sampler; phase A's check. No number from
# this job goes into a table.
# Dry run (no Slurm): bash slowbind.sh prints the checks and the plan.
# Submit: copy scripts/anvil/{slowbind.sh,numabind.sh,sf_sampler.py,thpoff.c}
# to $P/scripts/, then on Anvil:
#   sbatch /anvil/scratch/x-rrao/pads27/scripts/slowbind.sh
set -u
DRY=0; [ -z "${SLURM_JOB_ID:-}" ] && DRY=1
NA=${SLURM_JOB_NUM_NODES:-9}
P=${STAGEC_ROOT:-/anvil/scratch/x-rrao/pads27}; F=$P/scripts
OUT=$P/SB_${SLURM_JOB_ID:-dry}
log() { echo "[$(date +%T)] $*"; }
case "$(hostname -s)" in login*) [ $DRY = 0 ] && { echo "refusing to run a job on a login node"; exit 1; } ;; esac
[ $NA = 9 ] || { log "this job needs 9 nodes, has $NA"; exit 1; }
module purge >/dev/null 2>&1
source $F/env.sh
unset SLURM_NTASKS_PER_NODE SLURM_CPUS_PER_TASK   # the batch shell's geometry must not leak into the steps
unset GLIBC_TUNABLES BIN_WRAP NUMA_WRAP            # only the arms set BIN_WRAP and NUMA_WRAP
C=$P/charades-r6; RT=$P/charm-pads/reconverse-linux-x86_64; DB=$P/deva/bin/ibv
S=$F/ctl_sweep.sh
PY=${SF_PY:-/usr/bin/python3}
CMAP=1-15,17-31,33-47,49-63,65-79,81-95,97-111,113-127
PAIRS="1 3 5 7"            # each pair's first node (relative); pair k = nodes 2k-1, 2k
CDCAP=240                  # s, a Charades or Devastator run's cap (stage C's)
RUN_LEFT=360               # s: no run starts with less left (a capped run plus the end steps fit)
ARMS3=(base bind bindthp)
NB="bash $F/numabind.sh"
TRACE="--gvt-trace=2 --pe-stats=1"
TMPV='${NODE_TMP:-/tmp}'   # expanded on the node (the stub test gives each fake node its own)
TFILES='gvt_trace.csv pe_stats.csv gvt_waves_*.csv'
CLEAN="rm -f $TMPV/gvt_* $TMPV/pe_stats.csv"
if [ $DRY = 1 ]; then HOSTS=($(for i in $(seq 0 8); do printf 'a%03d ' $((900 + i)); done))
else HOSTS=($(scontrol show hostnames "$SLURM_JOB_NODELIST")); fi
hosts() { local rel=$1 n=$2 i out=""; for ((i = rel; i < rel + n; i++)); do out="$out,${HOSTS[i]}"; done; echo ${out#,}; }
pk() { echo $(( ($1 + 1) / 2 )); }   # rel -> pair number
arm_of() { echo ${ARMS3[$(( ($1 + $(pk $2) + $3) % 3 ))]}; }   # cycle rel j -> arm
log "job ${SLURM_JOB_ID:-dry} slowbind; nodes ${SLURM_JOB_NODELIST:-none} (${#HOSTS[@]}); pairs $(for r in $PAIRS; do printf 'P%s=%s ' $(pk $r) $(hosts $r 2); done); out $OUT"
log "charades-r6 $(git -C $C log --oneline -1 2>/dev/null | cut -c1-50)"
log "scripts: $(cd $F && md5sum env.sh run_deva.sh ctl_sweep.sh slowbind.sh numabind.sh sf_sampler.py thpoff.c 2>/dev/null | awk '{printf "%s %s; ", $2, substr($1,1,8)}')"

# ---- checks before anything runs (SD's, plus the sampler, thpoff and numabind)
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ -z "$(git -C $C status --porcelain --untracked-files=no -- src models)" ] || { log "charades-r6 src/models modified"; exit 1; }
PB=$C/models/phold/simple/phold
[ "$(nm $PB | grep -c -E ' g_tw_(ctl_reach_buckets|msg_pool|gvt_trace|pe_stats)$')" = 4 ] || { log "$PB lacks the r6 or trace variables"; exit 1; }
ldd $PB | grep -q "$RT/lib" || { log "$PB does not link $RT"; exit 1; }
ldd $PB | grep -q "not found" && { log "$PB: unresolved libraries"; exit 1; }
DBIN=$DB/phold-gauss-p32w7
if [ ! -x $DBIN ] || ldd $DBIN | grep -q "not found"; then log "missing or unresolved $DBIN"; [ $DRY = 0 ] && exit 1; fi
grep -q 'GASNET_PHYSMEM_MAX' $F/run_deva.sh && grep -q 'SRUN_EXTRA' $F/run_deva.sh || { log "run_deva.sh lacks GASNET_PHYSMEM_MAX or SRUN_EXTRA"; exit 1; }
grep -q 'ENV_SH' $S && grep -q 'SRUN_MPI' $S && grep -q 'BIN_WRAP' $S && grep -q 'NUMA_WRAP' $S || { log "$S lacks ENV_SH/SRUN_MPI/BIN_WRAP/NUMA_WRAP"; exit 1; }
[ -f $F/sf_sampler.py ] && [ -f $F/thpoff.c ] && [ -f $F/numabind.sh ] || { log "missing $F/sf_sampler.py, $F/thpoff.c or $F/numabind.sh"; exit 1; }
grep -q "^def m_line" $F/sf_sampler.py || { log "$F/sf_sampler.py lacks the M line (SF's version)"; exit 1; }
[ -x $PY ] && $PY -c 'import os, signal, subprocess' || { log "no usable $PY"; exit 1; }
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
  echo "  build thpoff; on all 9 nodes: numabind thpoff --touch (policy bind), and thpoff numabind thpoff --touch (policy bind, anon_huge_kB=0)"
  echo "  sampler on all 9 nodes (srun --overlap, $PY sf_sampler.py), then a 2-node step beside it on P1"
  echo "  phase A, side by side: $(for r in $PAIRS; do printf 'c_A_%s_p%s on %s; ' $(arm_of 0 $r 0) $(pk $r) $(hosts $r 2); done)then sf_sampler.py --check"
  for r in $PAIRS; do echo "  phase B, P$(pk $r): cycle k = three Charades runs, then Devastator d_Bk_p$(pk $r); arms in cycles 1-3: $(for k in 1 2 3; do printf '%s,%s,%s; ' $(arm_of $k $r 0) $(arm_of $k $r 1) $(arm_of $k $r 2); done)"; done
  echo "  no run starts with less than $RUN_LEFT s left; bind = NUMA_WRAP=\"$NB\"; bindthp = the same and BIN_WRAP=\$OUT/thpoff"
  exit 0
fi
mkdir -p $OUT/samp
export deva_chitter_secs=1   # Devastator's status line once a second (Charades ignores it)
stop() { echo "$*" >> $OUT/STOP; log "STOP: $*"; }

# ---- runs (SD's, with the Charades arm)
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
run_c() { # tag rel arm: the probe's run, traced, in one arm
  local tag=$1 rel=$2 arm=$3 d=$OUT/n2/charades t0=$(date +%s)
  mkdir -p $d
  ( export ENV_SH=$F/env.sh WORK=$P TREE=charades-r6 XPORT=ibv NODES=2 PPN=8 PEPP=15 CPT=16 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=pp:512 WORKLOADS=gauss:100:1000:2000 ARMS=w:400 END=2048000 BUCKETS=8 CAP=$CDCAP RUNS=$d/$tag \
      SRUN_ARGS="--nodelist=$(hosts $rel 2) --ntasks-per-node=8 --cpu-bind=none -m block:block --chdir=/tmp" \
      EXTRA_ARGS="+pemap $CMAP +lci_ndevices 15 +mempool_remote_free $TRACE"
    case $arm in bind) export NUMA_WRAP="$NB" ;; bindthp) export NUMA_WRAP="$NB" BIN_WRAP=$OUT/thpoff ;; esac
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
  # numabind's lines: every task of a bound run on its own domain (policy bind), none in a base run
  local nb=$(awk '/^numabind: task/ {a++; L = $5; if ($0 ~ /policy: bind / && $0 ~ ("cpubind: " L " ") && $0 ~ ("membind: " L "( |$)")) g++} END {print a + 0 "/" g + 0}' $lf 2>/dev/null)
  nb=${nb:-0/0}
  if [ $arm = base ]; then [ $st = ok ] && [ "$nb" != 0/0 ] && st=wrong_bind
  else [ $st = ok ] && [ "$nb" != 16/16 ] && st=wrong_bind; fi
  echo "engine=charades tag=$tag arm=$arm pair=P$(pk $rel) nodes=$(hosts $rel 2) start=$t0 end=$t1 status=$st committed=$co M_ev_s=$ra exec_s=$ex wall=$wa rounds=$gv rolled_back=$rb ev_per_msg=$ag trace_files=$tt+$tw numabind=$nb" | tee -a $OUT/results_p$(pk $rel).txt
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

# ---- thpoff: build it; check on every node that numabind and thpoff take, alone and together (the bindthp chain)
gcc -O2 -Wall -o $OUT/thpoff $F/thpoff.c > $OUT/thpoff_build.log 2>&1 || { cat $OUT/thpoff_build.log; log "thpoff did not build"; exit 1; }
timeout 120 srun -N $NA --ntasks-per-node=1 -J thpcheck bash -c "a=\$($NB $OUT/thpoff --touch 2>&1 | tr '\n' ' '); b=\$($OUT/thpoff $NB $OUT/thpoff --touch 2>&1 | tr '\n' ' '); echo \"\$(hostname -s) bound: \$a; bound under thpoff: \$b\"" > $OUT/thpcheck.txt 2>&1
good=$(grep -c 'bound: numabind: task [0-9]* localid 0 on [^:]*: policy: bind cpubind: 0  *membind: 0  *thp_disable=0 anon_huge_kB=[0-9]* *; bound under thpoff: numabind: task [0-9]* localid 0 on [^:]*: policy: bind cpubind: 0  *membind: 0  *thp_disable=1 anon_huge_kB=0 *$' $OUT/thpcheck.txt)
log "numabind and thpoff check: $good of $NA nodes take both; huge pages a bound process got (64 MB touched): $(sed -n 's/^\([^ ]*\) bound: .*thp_disable=0 anon_huge_kB=\([0-9]*\).*; bound under.*/\1 \2/p' $OUT/thpcheck.txt | paste -sd, -)"
[ "$good" = $NA ] || { cat $OUT/thpcheck.txt; log "numabind or thpoff does not take on every node"; exit 1; }

# ---- the sampler: one task per node, until 90 s before the job's end
srun --overlap -N $NA --ntasks-per-node=1 --cpus-per-task=1 --mem=1G -J sampler $PY $F/sf_sampler.py $OUT/samp $((END_EPOCH - 90)) $USER > $OUT/sampler.log 2>&1 &
SAMP_PID=$!
stop_sampler() {
  local st=$(squeue -h -s -j $SLURM_JOB_ID -o "%i %j" 2>/dev/null | awk '$2 == "sampler" {print $1}')
  [ -n "$st" ] && scancel --signal=TERM $st
  sleep 5; kill -0 $SAMP_PID 2>/dev/null && { [ -n "$st" ] && scancel $st; sleep 5; }
  log "sampler stopped: $(for x in $OUT/samp/*.txt; do [ -e "$x" ] && printf '%s %s; ' "$(basename $x .txt)" "$(grep -c '^T ' $x)"; done)"; }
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
  log "Charades runs by arm (M ev/s, higher is better; slow: under 0.5 x the base arm's median; 'not slow' = the median of the arm's other runs):"
  awk 'function med(a, n,   i, j, q, s) {for (i = 1; i <= n; i++) s[i] = a[i]; for (i = 1; i <= n; i++) for (j = i + 1; j <= n; j++) if (s[j] < s[i]) {q = s[i]; s[i] = s[j]; s[j] = q}
         return n == 0 ? 0 : (n % 2 ? s[(n + 1) / 2] : (s[n / 2] + s[n / 2 + 1]) / 2)}
    /engine=charades/ {for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]} if (v["status"] == "ok") {m++; r[m] = v["M_ev_s"] + 0; t[m] = v["tag"]; p[m] = v["nodes"]; g[m] = v["arm"]}}
    END {nb = 0; for (i = 1; i <= m; i++) if (g[i] == "base") b[++nb] = r[i]; bm = med(b, nb)
      for (i = 1; i <= m; i++) if (r[i] < 0.5 * bm) printf "  SLOW %s (%s) on %s: %s M ev/s\n", t[i], g[i], p[i], r[i]
      split("base bind bindthp", arms, " ")
      for (k = 1; k <= 3; k++) {n = s = u = nf = 0; delete x; delete y; for (i = 1; i <= m; i++) if (g[i] == arms[k]) {x[++n] = r[i]; if (r[i] < 0.5 * bm) s++; else y[++nf] = r[i]; if (r[i] < 190) u++}
        printf "  %-7s %3d runs, median %7.2f M ev/s, %3d slow, %3d under 190, not slow %7.2f\n", arms[k], n, med(x, n), s, u, med(y, nf)}}' $OUT/results.txt
  log "Devastator runs (M ev/s; slow: under 0.5 x the median, or 2+ consecutive status lines under 0.15 of the run's highest):"
  awk '/engine=deva/ {for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]} if (v["status"] == "ok") {n++; r[n] = v["M_ev_s"]; t[n] = v["tag"]; p[n] = v["nodes"]; l[n] = v["longest_slow_status_run"]}}
    END {for (i = 1; i <= n; i++) s[i] = r[i]; for (i = 1; i <= n; i++) for (j = i + 1; j <= n; j++) if (s[j] < s[i]) {q = s[i]; s[i] = s[j]; s[j] = q}
      med = n % 2 ? s[(n + 1) / 2] : (s[n / 2] + s[n / 2 + 1]) / 2; k = 0
      for (i = 1; i <= n; i++) if (r[i] < 0.5 * med || l[i] >= 2) {k++; printf "  SLOW %s on %s: %s M ev/s, longest run of slow status lines %s\n", t[i], p[i], r[i], l[i]}
      printf "  %d runs, median %.2f M ev/s, %d slow\n", n, med, k}' $OUT/results.txt
  log "counts: Charades 944120483 required; Devastator $(cat $OUT/count_g2000_n2_d 2>/dev/null || echo none)"
  [ -e $OUT/STOP ] && log "STOPPED: $(paste -sd';' $OUT/STOP)"
  sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed
  log "SLOWBIND DONE (exit $1)"
  exit $1; }

# ---- the sampler must write, and a full-node step must start beside it
sleep 20
nf=$(ls $OUT/samp/*.txt 2>/dev/null | wc -l | tr -d ' ')
nt=$(cat $OUT/samp/*.txt 2>/dev/null | grep -c '^T ')
log "sampler: $nf files, $nt lines after 20 s; $(grep -h '^H ' $OUT/samp/*.txt 2>/dev/null | head -1 | cut -d' ' -f4-)"
[ "$nf" = $NA ] && [ $nt -ge $NA ] || { stop "the sampler did not write on every node"; finish 1; }
timeout 90 srun -N 2 --nodelist=$(hosts 1 2) --ntasks-per-node=8 -c 16 --cpu-bind=none -J beside true > $OUT/beside.log 2>&1 \
  || { stop "a full-node step did not start beside the sampler within 90 s (rc $?)"; finish 1; }
log "a full-node step ran beside the sampler"

# ---- phase A: one run per pair, side by side, all three arms; then the check
log "PHASE A"
for r in $PAIRS; do run_c c_A_$(arm_of 0 $r 0)_p$(pk $r) $r $(arm_of 0 $r 0) > $OUT/phaseA_p$(pk $r).log 2>&1 & done
wait $(jobs -p | grep -v "^$SAMP_PID$")
cat $OUT/phaseA_p*.log
[ -e $OUT/STOP ] && finish 1
sleep 2   # the sampler's lines for phase A's last second
cat $OUT/results_p*.txt | grep 'tag=c_A_' > $OUT/results_A.txt
$PY $F/sf_sampler.py --check $OUT/samp $OUT/results_A.txt > $OUT/check_A.txt 2>&1; rc=$?
cat $OUT/check_A.txt
[ $rc = 0 ] || { stop "phase A check failed (rc $rc)"; finish 1; }
# ---- phase B: the four pairs side by side, cycles of three Charades runs (one per arm) and one Devastator run
pair_loop() { # rel
  local rel=$1 k=0 j a
  while [ ! -e $OUT/STOP ]; do
    k=$((k + 1))
    for j in 0 1 2; do
      [ -e $OUT/STOP ] && return
      [ $(left) -ge $RUN_LEFT ] || { log "P$(pk $rel): phase B ends in cycle $k before Charades run $((j + 1)) ($(left) s left)"; return; }
      a=$(arm_of $k $rel $j)
      run_c c_B${k}_${a}_p$(pk $rel) $rel $a || return
    done
    [ $(left) -ge $RUN_LEFT ] || { log "P$(pk $rel): phase B ends in cycle $k before Devastator ($(left) s left)"; return; }
    run_d d_B${k}_p$(pk $rel) $rel || return
  done; }
log "PHASE B"
for r in $PAIRS; do pair_loop $r > $OUT/pair_p$(pk $r).log 2>&1 & done
wait $(jobs -p | grep -v "^$SAMP_PID$")
grep -h -E 'STOP|phase B ends' $OUT/pair_p*.log
[ -e $OUT/STOP ] && finish 1
finish 0
