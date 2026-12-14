#!/bin/bash -l
#SBATCH -J rto326
#SBATCH -A TG-ASC050039N
#SBATCH -o /scratch/09863/rrao/charades-jobs/rto326_%j.out
# Job RTO (charades results/baselines.md section 326, design 2026-12-14):
# are Devastator's slow phases (section 323: GVT rounds of 166-173 ms instead
# of 5-6 ms, close to libpsm2's 160-ms minimum resend timeout) set by that
# timeout? 32 nodes, skx, at most 20 min.
# Two arms, alternated in ABBA order, otherwise identical to STALL's arm
# (Devastator uniform PHOLD, 6 x 7 per node, W 2,000, full length):
#   d: libpsm2's default resend timeout (PSM2_ERRCHK_TIMEOUT unset: 160:640:2 ms)
#   s: PSM2_ERRCHK_TIMEOUT=20:80:2, exported for that run's srun only
# Preflight: one short run per arm with PSM2_VERBOSE_ENV=1, so libpsm2 prints
# every variable whose value is not its default; arm s must show the setting,
# arm d must not. Timed runs do not set PSM2_VERBOSE_ENV.
# Rank 0's status lines (deva_chitter_secs=1) are timestamped by the batch node
# (deva/<run>.out.ts), as in STALL; nothing else is sampled.
# Binaries and scripts: DLS's staging (stage_j3814182), unchanged (md5 list
# checked); the same launch line as DLS and STALL (run_phold.sh).
# Stops at the first failed run or wrong count, or if arm s's setting is not
# confirmed in the preflight.
# Submit: sbatch -p skx -N 32 -n 1536 -t 00:20:00 rto326.slurm 3814182
SMOKE=${1:-}
[[ $SMOKE =~ ^[0-9]+$ ]] || { echo "usage: rto326.slurm <DLS smoke job id>"; exit 1; }
SCR=/scratch/09863/rrao
ST=$SCR/charades-runs/dls309/stage_j$SMOKE   # read only
SB=$ST/bin/ofi-psm2
OUT=$SCR/charades-runs/rto326/j${SLURM_JOB_ID:-none}
DBIN=$SB/phold-gauss-p192w7                  # 32 nodes x 6 processes, 7 workers each
NPROC=192
SHORT=20:80:2                                # arm s: min:max:factor in ms
# committed counts (DLS e32 3819462, STALL 3821720): Devastator 6 x 7 at 32 nodes
D_PF=330207526; D_FULL=5287195602            # end 128,000 / 2,048,000
GUARD=170                                    # no new run unless this many s are left (cap 120 s + finish)
T0=$(date +%s)
log() { echo "[$(date +%T)] $*"; }
[ -n "${SLURM_JOB_ID:-}" ] || { echo "rto326.slurm runs only as a batch job"; exit 1; }
case "$(hostname -s)" in login*) echo "not on a login node"; exit 1 ;; esac
module use /opt/apps/modulefiles >/dev/null 2>&1
module load gcc/13.2.0 cmake >/dev/null 2>&1
unset PSM2_ERRCHK_TIMEOUT PSM2_VERBOSE_ENV   # arm d is libpsm2's default; only the runs below set these
NL=($(scontrol show hostnames $SLURM_JOB_NODELIST))
NN=${#NL[@]}
mkdir -p $OUT/deva || exit 1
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
log "time limit $((LIMIT / 60)) min; arm s: PSM2_ERRCHK_TIMEOUT=$SHORT; arm d: unset (160:640:2)"
[ -e $ST/SMOKE_PASS ] || { log "no $ST/SMOKE_PASS"; exit 1; }
( cd $ST && md5sum -c --quiet md5.txt ) || { log "staged files differ from the smoke job's list"; exit 1; }
log "staging of job $SMOKE: $(cat $ST/SMOKE_PASS); $(wc -l < $ST/md5.txt) files unchanged"
[ -x $DBIN ] || { log "no $DBIN"; exit 1; }

tsfollow() { # file: timestamp each line appended to it (file.ts), until tsstop
  tail -s 0.5 -n +1 -F "$1" 2>/dev/null | while IFS= read -r l; do printf '%s %s\n' "$(date +%s.%N)" "$l"; done > "$1.ts" & }
tsstop() { pkill -u $USER -f "tail -s 0.5 -n \+1 -F $1\$" 2>/dev/null; }

# ---- run helper
field() { tr ' ' '\n' <<< "$1" | sed -n "s/^$2=//p" | head -1; }
STOPPED=0
stop() { STOPPED=1; log "STOP: $*"; return 1; }
drun() { # arm(d|s) tag end expected-count [verbose]: Devastator uniform 6 x 7, W 2,000, 32 nodes
  local arm=$1 tag=$2 end=$3 want=$4 verbose=${5:-0}
  local d=$OUT/deva out l st c rc
  out=$d/$tag.out; rm -f $out $out.ts; tsfollow $out
  echo "$tag $arm" >> $OUT/arms.txt
  ( export WINDOW=2000 RUNS=$d LPS_PER_RANK=128 START=15 LOOKAHEAD=100 MEAN=1000 SIGMA=0 END=$end CAP=120 \
      AFFINITY=0 LABEL=$tag CHITTER=1 SRUN_EXTRA="--relative=0"
    [ $arm = s ] && export PSM2_ERRCHK_TIMEOUT=$SHORT
    [ $verbose = 1 ] && export PSM2_VERBOSE_ENV=1
    bash $ST/run_phold.sh $DBIN $NN --rng=clcg4 --remote=1.0 > $d/$tag.rp 2>&1 )
  sleep 1; tsstop $out
  l=$(grep "label=$tag " $d/results.txt 2>/dev/null | tail -1); st=$(field "$l" status); c=$(field "$l" committed); rc=$(field "$l" rc)
  # as in DLS (section 309) and STALL: a result printed, then a crash in GASNet's exit, counts if the count is right
  if [[ $st == ok_rc* ]] && grep -q -E '^PHOLD_GAUSS_RESULT ' $out && grep -q 'received during exit' $out; then
    log "$tag: result printed, then a crash in GASNet's exit (rc $rc); flagged exit=crash"; st=ok; echo "$tag rc=$rc" >> $OUT/exit_crash.txt; fi
  case $st in
    ok) ;;
    stall) log "$tag: still running at the 120-s cap; cancelled (run_phold.sh)"; echo "$tag" >> $OUT/capped.txt; return 0 ;;
    *) stop "$tag: status '$st' ($(tail -1 $d/$tag.rp 2>/dev/null))"; return 1 ;;
  esac
  [ "$c" = "$want" ] || { stop "$tag: committed $c, expected $want"; return 1; }
  log "$tag (arm $arm): $(awk -v r="$(field "$l" committed_per_s)" 'BEGIN {printf "%.2f", r / 1e6}') M ev/s, simulation $(field "$l" wall_s) s, launch to exit $(field "$l" launch_wall_s) s, status lines under 100 M commits/s: $(slow_lines $out)"; }
slow_lines() { awk '/commits\/sec =/ {if ($NF + 0 < 1e8) n++} END {print n + 0}' "$1"; }
psm_check() { # tag arm: arm s must print its setting (one line per process), arm d must not
  local n; n=$(grep -c "PSM2_ERRCHK_TIMEOUT.*${SHORT}" $OUT/deva/$1.out)
  local any; any=$(grep -c 'PSM2_ERRCHK_TIMEOUT' $OUT/deva/$1.out)
  grep 'PSM2_' $OUT/deva/$1.out | sed 's/^[^ ]*env/env/' | sort | uniq -c | sort -rn | head -8 > $OUT/psm_env_$1.txt
  log "$1: libpsm2 printed PSM2_ERRCHK_TIMEOUT=$SHORT in $n of $NPROC processes; lines naming PSM2_ERRCHK_TIMEOUT: $any; distinct PSM2 env lines: $(wc -l < $OUT/psm_env_$1.txt)"
  if [ $2 = s ]; then
    [ $n -ge 1 ] || { stop "arm s's setting is not confirmed by libpsm2 (no line)"; return 1; }
    [ $n = $NPROC ] || log "WARNING: the setting printed by $n processes, not $NPROC"
  else
    [ $any = 0 ] || { stop "arm d's run shows PSM2_ERRCHK_TIMEOUT"; return 1; }
  fi; }

# ---- end of job: placement, summary
place_check() { # every step on all of the job's nodes
  local id nn nl got want n=0 bad=0
  want=$(printf '%s\n' "${NL[@]}" | sort | paste -sd, -)
  while IFS='|' read -r id nn nl; do
    case $id in *.batch|*.extern) continue ;; *.*) ;; *) continue ;; esac
    n=$((n + 1)); got=$(scontrol show hostnames "$nl" 2>/dev/null | sort | paste -sd, -)
    [ "$nn" = $NN ] && [ "$got" = "$want" ] || { log "PLACEMENT: step $id on $nn nodes $nl"; bad=1; }
  done < <(sacct -j $SLURM_JOB_ID -n -P -o JobID,NNodes,NodeList 2>/dev/null)
  log "PLACEMENT: $n steps checked, $([ $bad = 0 ] && echo 'each on all 32 nodes' || echo 'SOME ELSEWHERE')"; }
summary() { # per arm: runs, median simulation s; runs with a slow phase (2+ status lines under 100 M commits/s)
  grep -v 'label=pf_' $OUT/deva/results.txt 2>/dev/null | awk '{for (i = 1; i <= NF; i++) {split($i, a, "="); v[a[1]] = a[2]}
    print v["label"], v["status"], v["wall_s"], v["launch_wall_s"], v["committed_per_s"] / 1e6}' > $OUT/deva_runs.txt
  local a
  for a in d s; do
    awk -v p="${a}_r" 'index($1, p) == 1 && $2 ~ /^ok/ {print $3}' $OUT/deva_runs.txt | sort -g |
      awk -v a=$a '{x[NR] = $1} END {m = NR ? (NR % 2 ? x[(NR + 1) / 2] : (x[NR / 2] + x[NR / 2 + 1]) / 2) : 0;
        printf "  arm %s: %d runs; simulation (s) median %.2f, min %.2f, max %.2f\n", a, NR, m, x[1], x[NR]}'
    for f in $OUT/deva/${a}_r*.out; do
      [ -e "$f" ] || continue
      n=$(slow_lines $f); t=$(basename $f .out)
      [ $n -ge 2 ] && echo "    $t: $n status lines under 100 M commits/s; simulation $(awk -v t=$t '$1 == t {print $3}' $OUT/deva_runs.txt) s"
    done
  done
  log "capped runs: $(cat $OUT/capped.txt 2>/dev/null | wc -l); exit crashes: $(cat $OUT/exit_crash.txt 2>/dev/null | wc -l)"; }
finish() { # exit code
  place_check
  log "Devastator runs by arm (higher simulation time is worse):"
  summary
  sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%60,Elapsed 2>/dev/null
  log "RTO326 DONE (exit $1)"
  exit $1; }

# ======================================================================
# ---- preflight: short runs (1.7 s at 32 nodes) with PSM2_VERBOSE_ENV=1; counts and the setting checked
drun d pf_d 128000 $D_PF 1 || finish 1
psm_check pf_d d || finish 1
drun s pf_s 128000 $D_PF 1 || finish 1
psm_check pf_s s || finish 1
log "PREFLIGHT PASS"
i=0
while [ $STOPPED = 0 ]; do
  i=$((i + 1))
  if [ $((i % 2)) = 1 ]; then order="d s"; else order="s d"; fi   # ABBA
  for a in $order; do
    [ $(left_s) -gt $GUARD ] || break 2
    drun $a ${a}_r$i 2048000 $D_FULL || break 2
  done
done
log "runs ended: $(grep -c . $OUT/arms.txt) runs incl. preflight; $(left_s) s left"
finish $STOPPED
