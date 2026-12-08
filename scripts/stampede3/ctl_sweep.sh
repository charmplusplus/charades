#!/bin/bash
# Window controller sweep on PHOLD: fixed optimism windows against the
# delay-quantile rule (--ctl=1) and Devastator's hill climb (--ctl=2), on
# steady and phase-changing workloads, under the bucketed GVT. Run on the
# idev master node of an allocation with at least max(NODES) nodes.
#
# Usage: ctl_sweep.sh <reps> [out.csv]
# Knobs (environment):
#   Defaults are full nodes (since 2026-10-22; runs before used PEPP=8,
#   CPT=8, AGG=pp:64, TREE=charades-qd, verbs and "+lci_ndevices 8"):
#   NODES="4", PPN=2 (processes per node), PEPP=23 (PEs per process; one
#   core per process stays free),
#   LPS_PER_PE=128, LPC=16 (LPs per chare; must divide LPS_PER_PE), START=15 (start events per LP), END=64000, CAP=180 (s),
#   WORKLOADS="steady:10:200:0.5 steady:100:1000:0.5
#              phases:10:200:100:1000:0.5:8000"
#     steady:<lookahead>:<mean>:<remote>
#     phases:<lookahead>:<mean>:<alt lookahead>:<alt mean>:<remote>:<length>
#     gauss:<lookahead>:<mean>:<sigma> (Gaussian destinations, sigma in LP ids)
#     traffic:<lookahead>:<mean>:<num-x>:<cars per intersection>:<share>:<size>[:<radius>]
#       the traffic model on a num-x by (LPs / num-x) grid; with share > 0,
#       that share of cars starts in a size x size block at the top-left
#       corner and ends in one at the bottom-right (congestion); with
#       radius > 0 (share 0), cars keep driving to destinations within radius
#       (--trip-radius, the weak-scaling form)
#     dragonfly:<a>:<h>:<p>:<traffic>:<arrive rate ns>:<gen-time ns>
#       the dragonfly model (a routers per group, h global channels per
#       router, p terminals per router; one router per chare), generating
#       until gen-time; END is in ps; LPS_PER_PE and LPC are not used. Set
#       BUCKETS in ps too (the test configs use 1000)
#     vlsi:<circuit>:<copies per node>:<span>[:<chunk>]
#       the VLSI model (models/vlsi, RESULTS.md sections 190 and 193): copies of the
#       netlist $VLSI_NETLISTS/<circuit>/<circuit>.bench (default
#       VLSI_NETLISTS=$WORK/I99T/i99t, the ITC'99 benchmarks; e.g.
#       vlsi:b19:1:1) joined in a ring, copies per node x NODES of them, each
#       spread over <span> nodes; LPC is the LPs per chare (the model pads
#       the LP count to whole chares), LPS_PER_PE is not used; END and
#       BUCKETS in ps; <chunk> the layout (default 512: chunks of 512 nets
#       balanced over the PEs; 0: file order)
#   ARMS="w:25 w:50 w:100 w:250 w:500 q:0.02 q:0.05 q:0.1 hill:250"
#     w:<W> a fixed window; q:<epsilon> the quantile rule (calibrated: the
#     share of events rolled back; from the smallest window); qb:<epsilon>
#     the bare bound (primary stragglers per event); hill:<W0> the hill
#     climb from W0, deciding every 8 GVT updates like the quantile rule;
#     hill1:<W0> the same deciding after every GVT update (Devastator's
#     design, where the counts ride on the GVT reduction); dry:<W> fixed W
#     with the quantile rule running but not applied (--ctl-dry, its cost).
#     m:0 the measured-cost rule (--ctl=3): the delay histogram gives the
#     scale, and W moves toward lower PE time per committed event.
#     Since 2026-10-22 the q arms calibrate with --ctl-floor=2 (the new
#     default); runs before used 0 (add --ctl-floor=0 to EXTRA_ARGS to match).
#     Since 2026-10-21 q, qb, hill, hill1 and dry use the default data path,
#     the GVT's count waves (histogram every 8th wave; a round is 8
#     waves, or 1 for hill1); qsep:, drysep:, hillsep: the same three on the
#     controller's own reduction (--ctl-reduction=0), as before that date.
#     q's epsilon is a share of events rolled back (the default); qev: the
#     same, explicitly (--ctl-cost=0); qt:<epsilon> a share of PE time lost
#     to rollbacks (--ctl-cost=1, experimental; it failed in step 2);
#     blk: blocking GVT, no window (the value is ignored);
#     qs[c]<N>:<epsilon> the quantile rule on the GVT's count waves
#     (--ctl-reduction=1, deciding every wave), the histogram on every Nth
#     wave, coarse (one bin per power of two) with c; drys[c]<N>:<W> the same
#     with fixed W (--ctl-dry, its cost); hills:<W0> the hill climb on the
#     count waves, deciding every wave (Devastator's design)
#   BUCKETS="8" (bucketed GVT bucket sizes), MARGINS="8" (deadline policy:
#     --agg-horizon-margin values, the horizon being W + margin),
#   AGG="pp:512" (htram mode:buffer with the deadline policy, so the horizon
#     follows the window; "off" sends directly; a third field l<N> adds
#     --agg-pp-local=N, e.g. "pp:512:l1", and a fourth p<N> --agg-pp-pad=N,
#     e.g. "pp:512:l1:p2" or "pp:512::p2"), AGG_POLICY=1 (--agg-policy:
#     1 deadline, 0 eager), TREE=charades-exp (production
#     runtime with the psm2 LCI patch),
#   XPORT=psm2 with LCI_ATTR_PACKET_SIZE=65536 (env.sh; XPORT=verbs for the old
#     transport),
#   EXTRA_ARGS="+lci_ndevices 23 +pemap 2-46:2,3-47:2 +mempool_remote_free"
#     (the current launch, RESULTS.md sections 95 and 114; appended to every run;
#     the pemap puts each process's PEs on its own socket),
#   BIN_WRAP (a command srun runs the binary through, e.g. a perf wrapper),
#   NUMA_WRAP="numactl --localalloc" (the binary runs under it, after
#     BIN_WRAP: a non-default memory policy, so automatic NUMA balancing skips
#     the process; RESULTS.md section 164; NUMA_WRAP= runs it without),
#   CPT=24 (cores per task for srun -c), SRUN_ARGS
#     (extra srun options, e.g. --cpu-bind=none with a +pemap in EXTRA_ARGS).
# One CSV row per run; a run that hits CAP is cancelled with scancel (never
# SIGKILL srun, which orphans the step) and recorded as status=stall.
reps=${1:-2}
export XPORT=${XPORT:-psm2}
[ $XPORT = psm2 ] && export LCI_ATTR_PACKET_SIZE=${LCI_ATTR_PACKET_SIZE:-65536}
# ENV_SH: the machine's run environment (default Stampede3's env.sh;
# scripts/frontier/env.sh on Frontier). SRUN_MPI: srun's --mpi option
# (default --mpi=pmi2; empty on Frontier, where pmi2 does not join the ranks).
source "${ENV_SH:-$(dirname "$0")/env.sh}"
NODES=${NODES:-4} PPN=${PPN:-2} PEPP=${PEPP:-23} CPT=${CPT:-24} LPS_PER_PE=${LPS_PER_PE:-128} LPC=${LPC:-16}
START=${START:-15} END=${END:-64000} CAP=${CAP:-180} TREE=${TREE:-charades-exp}
WORKLOADS=${WORKLOADS:-"steady:10:200:0.5 steady:100:1000:0.5 phases:10:200:100:1000:0.5:8000"}
ARMS=${ARMS:-"w:25 w:50 w:100 w:250 w:500 q:0.02 q:0.05 q:0.1 hill:250"}
AGG=${AGG:-pp:512} AGG_POLICY=${AGG_POLICY:-1} BUCKETS=${BUCKETS:-8} MARGINS=${MARGINS:-8}
EXTRA_ARGS=${EXTRA_ARGS-"+lci_ndevices 23 +pemap 2-46:2,3-47:2 +mempool_remote_free"}
NUMA_WRAP=${NUMA_WRAP-numactl --localalloc}
C=$WORK/$TREE
out=${RUNS:-$WORK/charades-runs}/ctl_sweep; mkdir -p $out/logs; cd $out
csv=${2:-$out/sweep_$(date +%Y%m%d_%H%M%S).csv}
echo "rep,nodes,procs,pes,lps,workload,agg,bucket,margin,arm,status,wall_s,exec_s,committed,rolled_back,efficiency,event_rate,gvts,remote_sends,agg_events_per_msg,ctl_rounds,final_window,mean_window,stragglers_per_event,alpha,count_waves,kappa,ts_rollbacks,late_stragglers,gvt_lag,blocked_pct,blocked_min_pct,blocked_max_pct,spell_us,max_events,htram_events,htram_msgs,digest" > $csv
echo "writing $csv (tree $TREE, $(git -C $C log --oneline -1 | cut -c1-40))"

stat() { awk -v k="$1" 'index($0, k) {print $NF; exit}' "$2"; }
mode_num() { case $1 in wps) echo 0;; wsp) echo 1;; pp) echo 2;; ww) echo 3;; esac; }

run_one() {  # nodes procs pes cfg arm label
  local N=$1 n=$2 pe=$3 cfg=$4 arm=$5 label=$6
  local f=logs/$label.out kind=${arm%%:*} val=${arm##*:}
  local extra=() gvtcfg=bucket
  case $kind in
    blk)  gvtcfg=blocking; extra+=(--buffer-size=655360) ;;  # the bucket config's pool (since 2026-10-22)
    w)    extra+=(--optimism-window=$val) ;;
    q)    extra+=(--ctl=1 --ctl-epsilon=$val) ;;
    qb)   extra+=(--ctl=1 --ctl-epsilon=$val --ctl-calibrate=0) ;;
    hill) extra+=(--optimism-window=$val --ctl=2) ;;
    m)    extra+=(--ctl=3 --ctl-bracket=0) ;;         # measured cost, section 180 (trial against the base before); m:0
    mb)   extra+=(--ctl=3 --ctl-bracket=1) ;;         # measured cost, bracketed (section 182); mb:0
    hill1) extra+=(--optimism-window=$val --ctl=2 --ctl-interval=1) ;;
    dry)  extra+=(--optimism-window=$val --ctl=1 --ctl-dry=1) ;;
    hills) extra+=(--optimism-window=$val --ctl=2 --ctl-reduction=1 --ctl-interval=1) ;;
    qsep) extra+=(--ctl=1 --ctl-epsilon=$val --ctl-reduction=0) ;;
    qev)  extra+=(--ctl=1 --ctl-epsilon=$val --ctl-cost=0) ;;
    qt)   extra+=(--ctl=1 --ctl-epsilon=$val --ctl-cost=1) ;;
    drysep) extra+=(--optimism-window=$val --ctl=1 --ctl-dry=1 --ctl-reduction=0) ;;
    hillsep) extra+=(--optimism-window=$val --ctl=2 --ctl-reduction=0) ;;
  esac
  if [[ $kind =~ ^(qs|drys)(c?)([0-9]+)$ ]]; then
    extra+=(--ctl=1 --ctl-reduction=1 --ctl-interval=1
            --ctl-hist-waves=${BASH_REMATCH[3]})
    if [ -n "${BASH_REMATCH[2]}" ]; then
      extra+=(--ctl-hist-coarse=1)
    else
      extra+=(--ctl-hist-coarse=0)
    fi
    if [ ${BASH_REMATCH[1]} = qs ]; then
      extra+=(--ctl-epsilon=$val)
    else
      extra+=(--optimism-window=$val --ctl-dry=1)
    fi
  fi
  extra+=(--gvt-bucket-size=$bucket)
  if [ "$AGG" != off ]; then
    local amode abuf alocal apad
    IFS=: read -r amode abuf alocal apad <<< "$AGG"
    extra+=(--aggregation=1 --agg-mode=$(mode_num $amode) --agg-buffer=$abuf
            --agg-policy=$AGG_POLICY --agg-horizon-margin=$margin)
    [ -n "$alocal" ] && extra+=(--agg-pp-local=${alocal#l})
    [ -n "$apad" ] && extra+=(--agg-pp-pad=${apad#p})
  fi
  extra+=(${EXTRA_ARGS:-})
  srun ${SRUN_MPI---mpi=pmi2} --kill-on-bad-exit=1 --wait=30 -N $N -n $n -c ${CPT:-$((pe / n))} ${SRUN_ARGS:-} -J cs_$label \
      ${BIN_WRAP:-} ${NUMA_WRAP:-} $bin +pe $pe $cfg $C/tests/test_configs/$gvtcfg "${extra[@]}" \
      > $f 2>&1 &
  local sp=$! t0=$(date +%s.%N) status=ok
  while kill -0 $sp 2>/dev/null; do
    sleep 0.1
    if (( $(echo "$(date +%s.%N) - $t0 > $CAP" | bc) )); then
      status=stall
      local st=$(squeue -h -s -j $SLURM_JOB_ID -o "%i %j" | awk -v j=cs_$label '$2==j {print $1}')
      [ -n "$st" ] && scancel $st
      break
    fi
  done
  wait $sp 2>/dev/null; local rc=$?
  # --commit-digest writes its per-LP table into the working directory
  [ -f commit_digest.csv ] && mv commit_digest.csv logs/$label.digest.csv
  # --gvt-trace writes gvt_trace.csv there too
  [ -f gvt_trace.csv ] && mv gvt_trace.csv logs/$label.gvt_trace.csv
  local wall=$(echo "$(date +%s.%N) - $t0" | bc)
  if [ $status = ok ] && { [ $rc -ne 0 ] || ! grep -q "Simulation Executed Successfully" $f; }; then
    status=fail
  fi
  local fw=$(stat 'Final window' $f) mw=$(stat 'Time-weighted mean window' $f)
  [ $kind = w ] && fw=$val mw=$val
  [[ $kind =~ ^drys ]] && fw=$val mw=$val
  [ $kind = blk ] && fw=none mw=none
  echo "$rep,$N,$n,$pe,$lps,$wl,$AGG,$bucket,$margin,$arm,$status,$(printf %.2f $wall),$(stat 'Execution Time' $f),$(stat 'Events Committed' $f),$(stat 'Events Rolled Back' $f),$(stat 'Efficiency' $f),$(stat 'Event Rate' $f),$(stat 'Total GVT Computations' $f),$(stat 'Remote Sends' $f),$(stat 'Events per htram Message' $f),$(stat 'Rounds' $f),$fw,$mw,$(stat 'Stragglers per executed event' $f),$(stat 'Final alpha' $f),$(stat 'Count Reductions :' $f),$(stat 'Final kappa' $f),$(stat 'Timestamp Rollback Calls' $f),$(stat 'Late Stragglers' $f),$(stat 'Slowest PE' $f),$(stat 'Time Blocked at Window %' $f),$(stat 'Time Blocked at Window %, least PE' $f),$(stat 'Time Blocked at Window %, most PE' $f),$(stat 'Blocked Spell Mean us' $f),$(stat 'Max Events Allocated on a PE' $f),$(stat 'Events Through htram' $f),$(stat 'htram Messages' $f),$(awk '/^Commit Digest/ {print $3; exit}' $f)" >> $csv
  printf "%-60s %-5s %7.2fs\n" $label $status $wall
}

for rep in $(seq $reps); do
  for N in $NODES; do
    n=$((N * PPN)); pe=$((n * PEPP)); lps=$((pe * LPS_PER_PE))
    for wl in $WORKLOADS; do
      IFS=: read -r kind a b c d e f g <<< "$wl"
      cfg=$out/${wl//:/_}_${lps}_${START}_${END}
      printf '%s\n' "num-lps=$lps" "lps-per-chare=$LPC" "end-time=$END" \
          "start-events=$START" > $cfg
      bin=$C/models/phold/simple/phold
      if [ $kind = traffic ]; then
        bin=$C/models/traffic/traffic
        ny=$((lps / c))
        printf '%s\n' "num-x=$c" "num-y=$ny" "lps-per-chare=$LPC" "end-time=$END" \
            "lookahead=$a" "mean=$b" "total-cars=$((lps * d))" > $cfg
        if [ "$e" != 0 ]; then
          printf '%s\n' "percent-start=$e" "start-size=$f" "start-x=0" "start-y=0" \
              "percent-end=$e" "end-size=$f" "end-x=$((c - f))" "end-y=$((ny - f))" >> $cfg
        fi
        [ -n "$g" ] && [ "$g" != 0 ] && echo "trip-radius=$g" >> $cfg
      elif [ $kind = dragonfly ]; then
        bin=$C/models/dragonfly/dragonfly
        printf '%s\n' "routers-per-group=$a" "global-channels=$b" "terminals-per-router=$c" \
            "traffic=$d" "routing=0" "arrive-rate=$e" "gen-time=$f" "end-time=$END" \
            "lookahead=100" > $cfg
      elif [ $kind = vlsi ]; then
        bin=$C/models/vlsi/vlsi
        printf '%s\n' "netlist=${VLSI_NETLISTS:-$WORK/I99T/i99t}/$a/$a.bench" "copies=$((N * b))" "span=$c" "lps-per-chare=$LPC" \
            "chunk=${d:-512}" "end-time=$END" > $cfg
      elif [ $kind = steady ]; then
        printf '%s\n' "lookahead=$a" "mean=$b" "remote=$c" >> $cfg
      elif [ $kind = gauss ]; then
        printf '%s\n' "lookahead=$a" "mean=$b" "sigma=$c" >> $cfg
      else
        printf '%s\n' "lookahead=$a" "mean=$b" "alt-lookahead=$c" "alt-mean=$d" \
            "remote=$e" "phase-length=$f" >> $cfg
      fi
      for bucket in $BUCKETS; do
       for margin in $MARGINS; do
        for arm in $ARMS; do
          run_one $N $n $pe $cfg $arm r${rep}_n${N}_${wl//:/_}_${AGG//:/}_b${bucket}_m${margin}_${arm//:/}
        done
       done
      done
    done
  done
done
echo "done: $csv"
