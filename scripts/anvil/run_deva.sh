#!/bin/bash
# run_deva.sh: one Devastator run on Anvil (GASNet ibv conduit, PMI spawner
# over Slurm's libpmi2), the counterpart of scripts/frontier/run_deva.sh and
# of the fork's stampede3/run_phold.sh. Run inside an allocation.
#
# Usage: run_deva.sh <binary> <nodes> [bench args ...]
#   <binary>  <...>/bin/ibv/<bench>-p<P>w<W> (bench phold-gauss, dragonfly,
#             traffic): P processes and W workers are compiled in. Processes
#             per node = P / nodes; each gets 128 / (P / nodes) cores (-c),
#             bound by Slurm (--cpu-bind=cores); Devastator pins its W + 1
#             threads to the CPUs of that mask in order.
#   The bench arguments are passed as given (the caller writes them out).
# Knobs (environment):
#   WINDOW=<W>   fixed window (deva_static_look_dt); default adaptive
#   CAP=300      seconds before the step is cancelled with scancel (never
#                SIGKILL srun: that orphans the step)
#   LABEL=...    run label (default from the binary, nodes and time)
#   RUNS=...     output directory (one .out per run, results.txt), required
#   AFFINITY=1   first print each task's CPU list (one extra short srun)
#   SRUN_EXTRA   extra srun options, e.g. --relative=<i> to place the step on
#                the allocation's nodes i.. (stage C's side-by-side streams)
# Prints one line (also appended to $RUNS/results.txt):
#   engine=deva label= bench= nodes= procs= workers= window= status= rc= wall=
#   committed= executed= rolled_back= run_s= M_ev_s=
# and exits 0 only for status ok.
set -u
BIN=${1:?usage: run_deva.sh <binary> <nodes> [args...]}
N=${2:?usage: run_deva.sh <binary> <nodes> [args...]}
shift 2
[ -n "${SLURM_JOB_ID:-}" ] || { echo "run_deva.sh: no Slurm job (run inside the allocation)" >&2; exit 1; }
case "$(hostname -s)" in login*) echo "run_deva.sh: not on a login node" >&2; exit 1 ;; esac
[ -x "$BIN" ] || { echo "run_deva.sh: no executable $BIN" >&2; exit 1; }
: "${RUNS:?run_deva.sh: set RUNS}"
name=$(basename "$BIN")
[[ $name =~ ^(.*)-p([0-9]+)w([0-9]+)$ ]] || { echo "run_deva.sh: cannot parse <bench>-p<P>w<W> from $name" >&2; exit 1; }
bench=${BASH_REMATCH[1]} P=${BASH_REMATCH[2]} W=${BASH_REMATCH[3]}
[ $((P % N)) = 0 ] || { echo "run_deva.sh: $P processes do not divide over $N nodes" >&2; exit 1; }
ppn=$((P / N)) C=$((128 / (P / N)))
CAP=${CAP:-300}
LABEL=${LABEL:-${name}_N${N}_$(date +%m%d_%H%M%S)}
mkdir -p "$RUNS" && cd "$RUNS" || exit 1
out=$RUNS/$LABEL.out

# Clear Charades' settings; GASNet's ibv conduit takes its own defaults.
unset LCI_ATTR_BACKEND LCI_ATTR_OFI_PROVIDER_NAME LCI_ATTR_PACKET_SIZE LCI_ATTR_NPACKETS FI_PROVIDER
unset SLURM_CPU_BIND SRUN_CPU_BIND SLURM_CPUS_PER_TASK
export GASNET_BACKTRACE=1 GASNET_IBV_SPAWNER=pmi
# Without it, the ibv conduit probes the pinnable memory at every start: 72 s
# on Anvil's nodes, which yielded 167 GB (results section 302). GASNet's
# README ("Slow PHYSMEM probe at start-up") gives this setting to skip the
# probe; only startup changes.
export GASNET_PHYSMEM_MAX="${GASNET_PHYSMEM_MAX:-167 GB}"
[ -n "${WINDOW:-}" ] && export deva_static_look_dt=$WINDOW || unset deva_static_look_dt
SRUN=(srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J dv_$LABEL -N $N -n $P --ntasks-per-node=$ppn
      -c $C --cpu-bind=cores -m block:block ${SRUN_EXTRA:-})
{
  echo "# $(date '+%F %T') job $SLURM_JOB_ID on $(hostname -s); $bench: $P procs x $W workers on $N nodes, -c $C; window ${deva_static_look_dt:-adaptive}; GASNET_PHYSMEM_MAX=$GASNET_PHYSMEM_MAX"
  if [ "${AFFINITY:-0}" = 1 ]; then
    "${SRUN[@]/#dv_$LABEL/aff_$LABEL}" bash -c 'echo "# affinity $(hostname -s) task $SLURM_PROCID: $(taskset -cp $$ | cut -d: -f2)"' 2>&1 | sort -t' ' -k5n
  fi
  echo "# cmd: ${SRUN[*]} $BIN $*"
} > "$out" 2>&1
"${SRUN[@]}" stdbuf -oL "$BIN" "$@" >> "$out" 2>&1 &
sp=$! t0=$(date +%s.%N) status=ok
while kill -0 $sp 2>/dev/null; do
  sleep 0.2
  if (( $(echo "$(date +%s.%N) - $t0 > $CAP" | bc) )); then
    status=stall
    st=$(squeue -h -s -j $SLURM_JOB_ID -o "%i %j" | awk -v j=dv_$LABEL '$2==j {print $1}')
    [ -n "$st" ] && scancel $st
    break
  fi
done
wait $sp 2>/dev/null; rc=$?
wall=$(printf %.1f "$(echo "$(date +%s.%N) - $t0" | bc)")
line=$(grep -m1 -E '^[A-Z_]+_RESULT ' "$out")
v() { tr ' ' '\n' <<< "$line" | sed -n "s/^$1=//p"; }
[ $status = ok ] && [ -z "$line" ] && status=fail
[ $status = ok ] && [ $rc != 0 ] && status=fail_rc$rc
summary="engine=deva label=$LABEL bench=$bench nodes=$N procs=$P workers=$W window=${deva_static_look_dt:-adaptive} status=$status rc=$rc wall=$wall committed=$(v committed) executed=$(v executed) rolled_back=$(v rolled_back) run_s=$(v wall_s) M_ev_s=$(awk -v r="$(v committed_per_s)" 'BEGIN{if (r != "") printf "%.2f", r / 1e6}')"
echo "$summary" >> "$RUNS/results.txt"
echo "$summary"
[ $status = ok ] || { echo "--- tail of $out"; tail -n 20 "$out"; }
[ $status = ok ]
