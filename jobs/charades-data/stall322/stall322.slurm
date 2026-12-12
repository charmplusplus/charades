#!/bin/bash -l
#SBATCH -J stall322
#SBATCH -A TG-ASC050039N
#SBATCH -o /scratch/09863/rrao/charades-jobs/stall322_%j.out
# Job STALL (charades results/baselines.md section 322, design 2026-12-12):
# where do the ~30 s that some Devastator runs lose on Stampede3 go (section
# 321)? 32 nodes, skx, at most 20 min.
# One arm, repeated: Devastator uniform PHOLD, 6 x 7 per node, W 2,000, full
# length (DLS e32's arm: 1 of 5 reps lost ~30 s in 3818478 and in 3819462).
# Every 4th run is followed by Charades' uniform controller at the paper's
# setting (WPs 512 at 32 nodes) on the same nodes, as a control.
# Binaries and scripts: DLS's staging (stage_j3814182), unchanged (its md5
# list is checked); the same launch lines as DLS (run_phold.sh, ctl_sweep.sh).
# Diagnostics; none changes either engine's code or settings:
#   1. deva_chitter_secs=1: Devastator's rank 0 prints GVT and the commit rate
#      at GVT rounds, at most once a second; the batch node timestamps every
#      output line (deva/<run>.out.ts). No prints during a stall = GVT rounds
#      stopped.
#   2. a sampler step (srun --overlap, one task per node, the whole job):
#      every second, the node's network-card error and traffic counters, and
#      for each Devastator or Charades process its CPU ticks and thread states,
#      with the kernel wait channel of each thread not running (samp/<node>.txt).
#   3. if a Devastator run is still going 20 s and 30 s after its launch
#      (normal: 13 s), thread states and eu-stack stacks of every process on
#      every node (snap/<run>_<s>s/<node>.txt); once in the second run at 8 s
#      as the baseline of a normal run (it also shows whether eu-stack can
#      attach on compute nodes).
# Stops at the first failed run or wrong count.
# Submit: sbatch -p skx -N 32 -n 1536 -t 00:20:00 stall322.slurm 3814182
SMOKE=${1:-}
[[ $SMOKE =~ ^[0-9]+$ ]] || { echo "usage: stall322.slurm <DLS smoke job id>"; exit 1; }
SCR=/scratch/09863/rrao
ST=$SCR/charades-runs/dls309/stage_j$SMOKE   # read only
SB=$ST/bin/ofi-psm2
CT=$ST/charades
OUT=$SCR/charades-runs/stall322/j${SLURM_JOB_ID:-none}
DBIN=$SB/phold-gauss-p192w7                  # 32 nodes x 6 processes, 7 workers each
# committed counts (DLS e32, 3819462): Devastator 6 x 7 at 32 nodes; Charades WPs 512
D_PF=330207526; D_FULL=5287195602            # end 128,000 / 2,048,000
C_PF=361647708; C_FULL=5790767104
T0=$(date +%s)
log() { echo "[$(date +%T)] $*"; }
[ -n "${SLURM_JOB_ID:-}" ] || { echo "stall322.slurm runs only as a batch job"; exit 1; }
case "$(hostname -s)" in login*) echo "not on a login node"; exit 1 ;; esac
module use /opt/apps/modulefiles >/dev/null 2>&1
module load gcc/13.2.0 cmake >/dev/null 2>&1
NL=($(scontrol show hostnames $SLURM_JOB_NODELIST))
NN=${#NL[@]}
mkdir -p $OUT/samp $OUT/snap $OUT/deva $OUT/charades || exit 1
log "job $SLURM_JOB_ID; $NN nodes: ${NL[*]}; out $OUT"
[ $NN = 32 ] || { log "needs 32 nodes, got $NN"; exit 1; }
limit_s() {   # the job's time limit from Slurm ([d-]h:m:s, m:s or m); 0 if unreadable
  local l d=0 h=0 m=0 s=0 a b c
  l=$(squeue -h -j $SLURM_JOB_ID -o %l 2>/dev/null | head -1)
  [[ $l == *-* ]] && { d=${l%%-*}; l=${l#*-}; }
  IFS=: read -r a b c <<< "$l"
  if [ -n "${c:-}" ]; then h=$a m=$b s=$c; elif [ -n "${b:-}" ]; then m=$a s=$b; else m=${a:-0}; fi
  [[ "$d$h$m$s" =~ ^[0-9]+$ ]] || { echo 0; return; }
  echo $(( ((10#$d * 24 + 10#$h) * 60 + 10#$m) * 60 + 10#$s )); }
LIMIT=$(limit_s)
[ $LIMIT -ge 600 ] || { LIMIT=1200; log "time limit unreadable from squeue; using the planned 20 min"; }
left_s() { echo $(( LIMIT - ($(date +%s) - T0) )); }
log "time limit $((LIMIT / 60)) min"
[ -e $ST/SMOKE_PASS ] || { log "no $ST/SMOKE_PASS"; exit 1; }
( cd $ST && md5sum -c --quiet md5.txt ) || { log "staged files differ from the smoke job's list"; exit 1; }
log "staging of job $SMOKE: $(cat $ST/SMOKE_PASS); $(wc -l < $ST/md5.txt) files unchanged"
[ -x $DBIN ] || { log "no $DBIN"; exit 1; }

# ---- diagnostics scripts (run on every node)
cat > $OUT/sampler.sh <<'EOS'
#!/bin/bash
# sampler.sh <dir> <stopfile>: once a second until <stopfile> exists, this
# node's card counters ("t" lines) and, per process named phold* (Devastator
# phold-gauss-*, Charades phold), CPU ticks and thread states ("p" lines;
# threads not running as tid:state:wchan:ticks)
d=$1 stop=$2 h=$(hostname -s) D=/sys/class/infiniband/hfi1_0
f=$d/$h.txt
full() { grep -H . $D/ports/1/counters/* $D/hw_counters/* $D/ports/1/hw_counters/* 2>/dev/null | grep -v ':0$' | sed "s|^$D/|full $1 |"; }
rd() { local v=x; [ -r "$1" ] && read -r v < "$1"; printf '%s' "${v%% *}"; }
{ echo "# $h start $EPOCHREALTIME"; full start; } > $f
while [ ! -e $stop ]; do
  line="t $EPOCHREALTIME"
  for n in port_xmit_data port_rcv_data port_xmit_discards port_rcv_errors link_error_recovery link_downed \
           local_link_integrity_errors excessive_buffer_overrun_errors symbol_error; do
    line="$line $n=$(rd $D/ports/1/counters/$n)"; done
  for n in PktDrop XmitDscd TxWait; do line="$line $n=$(rd $D/ports/1/hw_counters/$n)"; done
  for n in DcRxReplay DcTxReplay; do line="$line $n=$(rd $D/hw_counters/$n)"; done
  s=0; for g in $D/ports/1/hw_counters/RcvHdrOvr*; do [ -r $g ] && read -r v < $g && s=$((s + ${v%% *})); done
  echo "$line RcvHdrOvr_sum=$s" >> $f
  for p in $(pgrep -u $USER '^phold'); do
    read -r st < /proc/$p/stat 2>/dev/null || continue
    a=(${st##*") "}); nr=0 ns=0 w=""
    for td in /proc/$p/task/*; do
      read -r ts < $td/stat 2>/dev/null || continue
      b=(${ts##*") "})
      if [ "${b[0]}" = R ]; then nr=$((nr + 1)); else
        ns=$((ns + 1)); wc=""; read -r wc < $td/wchan 2>/dev/null
        w="$w ${td##*/}:${b[0]}:${wc:-?}:$((b[11] + b[12]))"; fi
    done
    echo "p $EPOCHREALTIME pid=$p cpu=$((a[11] + a[12])) R=$nr notR=$ns |$w" >> $f
  done
  sleep 1
done
{ echo "# $h end $EPOCHREALTIME"; full end; } >> $f
EOS
cat > $OUT/snap.sh <<'EOS'
#!/bin/bash
# snap.sh <dir>: this node's processes named phold*: per thread state, wait channel and CPU ticks, then eu-stack
d=$1 h=$(hostname -s); mkdir -p $d
{ echo "# $h $EPOCHREALTIME"
  for p in $(pgrep -u $USER '^phold'); do
    echo "## pid $p $(tr '\0' ' ' < /proc/$p/cmdline 2>/dev/null | cut -c1-100)"
    for td in /proc/$p/task/*; do
      echo "thr ${td##*/} $(cut -d' ' -f3 $td/stat 2>/dev/null) $(cat $td/wchan 2>/dev/null) $(awk '{print $14 + $15}' $td/stat 2>/dev/null)"
    done
    timeout -s TERM 20 eu-stack -p $p 2>&1 | head -600
  done
  echo "# $h done $EPOCHREALTIME"; } > $d/$h.txt 2>&1
EOS
SNAP_PIDS=()
snap() { # label: every node's phold processes (an overlapping step; runs in the background)
  timeout -s TERM 60 srun --overlap --mpi=none --kill-on-bad-exit=1 -N $NN -n $NN --ntasks-per-node=1 --cpu-bind=none \
    -J snap_$1 bash $OUT/snap.sh $OUT/snap/$1 > $OUT/snap/$1.log 2>&1 &
  SNAP_PIDS+=($!); }
snap_wait() { [ ${#SNAP_PIDS[@]} = 0 ] || wait ${SNAP_PIDS[@]} 2>/dev/null; SNAP_PIDS=(); }
tsfollow() { # file: timestamp each line appended to it (file.ts), until tsstop
  tail -s 0.5 -n +1 -F "$1" 2>/dev/null | while IFS= read -r l; do printf '%s %s\n' "$(date +%s.%N)" "$l"; done > "$1.ts" & }
tsstop() { pkill -u $USER -f "tail -s 0.5 -n \+1 -F $1\$" 2>/dev/null; }

# ---- run helpers
field() { tr ' ' '\n' <<< "$1" | sed -n "s/^$2=//p" | head -1; }
STOPPED=0
stop() { STOPPED=1; log "STOP: $*"; return 1; }
drun() { # tag end expected-count [snapshot seconds ...]: Devastator uniform 6 x 7, W 2,000, 32 nodes
  local tag=$1 end=$2 want=$3; shift 3
  local d=$OUT/deva out t0 el k=0 rp l st c rc
  local at=(20 30); [ $# -gt 0 ] && at=("$@")
  out=$d/$tag.out; rm -f $out $out.ts; tsfollow $out
  ( export WINDOW=2000 RUNS=$d LPS_PER_RANK=128 START=15 LOOKAHEAD=100 MEAN=1000 SIGMA=0 END=$end CAP=120 \
      AFFINITY=0 LABEL=$tag CHITTER=1 SRUN_EXTRA="--relative=0"
    bash $ST/run_phold.sh $DBIN $NN --rng=clcg4 --remote=1.0 > $d/$tag.rp 2>&1 ) &
  rp=$! t0=$(date +%s)
  while kill -0 $rp 2>/dev/null; do
    el=$(( $(date +%s) - t0 ))
    if [ $k -lt ${#at[@]} ] && [ $el -ge ${at[$k]} ]; then snap ${tag}_${at[$k]}s; k=$((k + 1)); fi
    sleep 1
  done
  wait $rp; snap_wait; sleep 1; tsstop $out
  l=$(grep "label=$tag " $d/results.txt 2>/dev/null | tail -1); st=$(field "$l" status); c=$(field "$l" committed); rc=$(field "$l" rc)
  # as in DLS (section 309): a result printed, then a crash in GASNet's exit, counts if the count is right
  if [[ $st == ok_rc* ]] && grep -q -E '^PHOLD_GAUSS_RESULT ' $out && grep -q 'received during exit' $out; then
    log "$tag: result printed, then a crash in GASNet's exit (rc $rc); flagged exit=crash"; st=ok; echo "$tag rc=$rc" >> $OUT/exit_crash.txt; fi
  case $st in
    ok) ;;
    stall) log "$tag: still running at the ${CAP:-120}-s cap; cancelled (run_phold.sh)"; echo "$tag" >> $OUT/capped.txt; return 0 ;;
    *) stop "$tag: status '$st' ($(tail -1 $d/$tag.rp 2>/dev/null))"; return 1 ;;
  esac
  [ "$c" = "$want" ] || { stop "$tag: committed $c, expected $want"; return 1; }
  log "$tag: $(awk -v r="$(field "$l" committed_per_s)" 'BEGIN {printf "%.2f", r / 1e6}') M ev/s, simulation $(field "$l" wall_s) s, launch to exit $(field "$l" launch_wall_s) s$([ $k -gt 0 ] && echo ", $k snapshot(s)")"; }
L="+lci_ndevices 23 +pemap 2-46:2,3-47:2 +mempool_remote_free"
crun() { # tag end expected-count: Charades' uniform controller, WPs 512, 32 nodes (DLS cs)
  local tag=$1 end=$2 want=$3 d=$OUT/charades row st c
  ( export WORK=$ST TREE=charades NODES=$NN PPN=2 PEPP=23 CPT=24 LPS_PER_PE=128 LPC=16 START=15 \
      AGG=wps:512 WORKLOADS="steady:100:1000:1.0" ARMS=mb:0 END=$end BUCKETS=8 CAP=150 EXTRA_ARGS="$L" \
      SRUN_ARGS="--relative=0 --chdir=/tmp" RUNS=$d/$tag
    bash $CT/scripts/stampede3/ctl_sweep.sh 1 $d/$tag.csv 2>> $d/$tag.err | grep -E " (ok|fail|stall) " > /dev/null )
  row=$(awk -F, 'NR == 2' $d/$tag.csv 2>/dev/null)
  st=$(echo "$row" | awk -F, '{print $11}'); c=$(echo "$row" | awk -F, '{print $14}')
  [ "$st" = ok ] || { stop "Charades $tag: status '$st'"; return 1; }
  [ "$c" = "$want" ] || { stop "Charades $tag: committed $c, expected $want"; return 1; }
  log "$tag (Charades): $(echo "$row" | awk -F, '{printf "%.2f M ev/s, simulation %s s, launch to exit %s s", $17 / 1e6, $13, $12}')"; }

# ---- end of job: stop the sampler, clean /tmp, placement, summary
clean_tmp() {
  srun --mpi=none -N $NN --ntasks-per-node=1 -c 1 -J clean_tmp bash -c \
    'n=$(ls /tmp/ | grep -c "^gvt_"); rm -f /tmp/gvt_*; echo "$(hostname -s):$n"' 2>&1 | sort | paste -sd' ' - > $OUT/clean_tmp.txt
  log "per-PE files removed from /tmp (node:count): $(cut -c1-200 $OUT/clean_tmp.txt)"; }
place_check() { # every step on all of the job's nodes
  local id nn nl got want n=0 bad=0
  want=$(printf '%s\n' "${NL[@]}" | sort | paste -sd, -)
  while IFS='|' read -r id nn nl; do
    case $id in *.batch|*.extern) continue ;; *.*) ;; *) continue ;; esac
    n=$((n + 1)); got=$(scontrol show hostnames "$nl" 2>/dev/null | sort | paste -sd, -)
    [ "$nn" = $NN ] && [ "$got" = "$want" ] || { log "PLACEMENT: step $id on $nn nodes $nl"; bad=1; }
  done < <(sacct -j $SLURM_JOB_ID -n -P -o JobID,NNodes,NodeList 2>/dev/null)
  log "PLACEMENT: $n steps checked, $([ $bad = 0 ] && echo 'each on all 32 nodes' || echo 'SOME ELSEWHERE')"; }
summary() { # Devastator runs: simulation seconds and the excess over the fastest run (a stall: > 1.3 x and > 20 s)
  grep -v 'label=pf_' $OUT/deva/results.txt 2>/dev/null | awk '{for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]}
    print v["label"], v["status"], v["wall_s"], v["launch_wall_s"], v["committed_per_s"] / 1e6}' > $OUT/deva_runs.txt
  local lo; lo=$(awk '$2 ~ /^ok/ {print $3}' $OUT/deva_runs.txt | sort -g | head -1)
  log "Devastator runs: $(wc -l < $OUT/deva_runs.txt); fastest simulation ${lo:-none} s; capped: $(cat $OUT/capped.txt 2>/dev/null | wc -l)"
  [ -n "$lo" ] && awk -v lo=$lo '$2 ~ /^ok/ && $3 > 1.3 * lo && $3 - lo > 20 {printf "  STALLED %s: simulation %.1f s (+%.1f s), %.2f M ev/s\n", $1, $3, $3 - lo, $5; n++}
    END {printf "  stalled runs: %d\n", n}' $OUT/deva_runs.txt
  log "snapshots: $(ls $OUT/snap | grep -v '\.log$' | paste -sd' ' -)"
  log "sampler files: $(ls $OUT/samp | wc -l) of $NN nodes"; }
finish() { # exit code
  touch $OUT/SAMPLER_STOP
  for i in $(seq 20); do kill -0 $SAMP 2>/dev/null || break; sleep 1; done
  if kill -0 $SAMP 2>/dev/null; then
    s=$(squeue -h -s -j $SLURM_JOB_ID -o "%i %j" 2>/dev/null | awk '$2 == "sampler" {print $1}')
    [ -n "$s" ] && scancel $s; log "sampler did not stop within 20 s; cancelled"; fi
  clean_tmp
  place_check
  summary
  sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed 2>/dev/null
  log "STALL322 DONE (exit $1)"
  exit $1; }

# ======================================================================
srun --overlap --mpi=none -N $NN -n $NN --ntasks-per-node=1 --cpu-bind=none -J sampler \
  bash $OUT/sampler.sh $OUT/samp $OUT/SAMPLER_STOP > $OUT/sampler.log 2>&1 &
SAMP=$!
sleep 8
log "sampler: $(ls $OUT/samp | wc -l) of $NN nodes writing"
# ---- preflight: short runs (1.7 s at 32 nodes) with the sampler going (steps must start beside it); counts checked
drun pf_d 128000 $D_PF || finish 1
crun pf_c 128000 $C_PF || finish 1
log "PREFLIGHT PASS"
i=0
while [ $STOPPED = 0 ] && [ $(left_s) -gt 220 ]; do
  i=$((i + 1))
  if [ $i = 2 ]; then   # the baseline snapshot of a normal run, mid-simulation; it also shows whether eu-stack can attach
    drun d_r$i 2048000 $D_FULL 8 || break
    n=$(cat $OUT/snap/d_r2_8s/*.txt 2>/dev/null | grep -c '^TID ')
    log "baseline snapshot: $(ls $OUT/snap/d_r2_8s 2>/dev/null | wc -l) nodes, $n thread stacks$(grep -h -m1 -i 'not permitted\|denied\|command not found' $OUT/snap/d_r2_8s/*.txt 2>/dev/null | head -1 | sed 's/^/; /')"
  else drun d_r$i 2048000 $D_FULL || break; fi
  if [ $((i % 4)) = 0 ] && [ $(left_s) -gt 200 ]; then crun c_r$i 2048000 $C_FULL || break; fi
done
log "runs ended: $i Devastator; $(left_s) s left"
finish $STOPPED
