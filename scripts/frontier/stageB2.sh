#!/bin/bash
#SBATCH -J pads27-B2
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 01:55:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/B2_%j.out
# Verified: group a job 6121965, group b job 6122633 (results sections 293, 295).
# Stage B part 2 on Frontier (results section 292, design; c: section 296):
# each engine's window grid at 2 nodes, 8 x 7 per node (section 291), the
# default NIC, on sigma 2,000, uniform and dragonfly (a = 17, h = 6) at the
# gate's sizes. First argument:
#   a  Charades and Devastator, 3 reps (sbatch -t 00:45:00 stageB2.sh a)
#      Charades: the controller (mb:0) and fixed W 200, 300, 400, 600, 800,
#        1,200 (dragonfly 2,500 to 40,000), and direct sends at W 400
#        (dragonfly 10,000); htram as in section 290
#      Devastator: W 250 to 8,000 (dragonfly 5,000 to 80,000)
#   b  ROSS, 2 reps (sbatch stageB2.sh b), per section 289's option (b):
#      PHOLD on ROSS-early (0151c04) --read-buffer=64, optimistic batch 16 /
#        GVT interval 64 without a window and with windows 500 and 2,000, and
#        conservative (batch 16 / GVT interval 16)
#      dragonfly on stock ROSS (348e12f) --read-buffer=1, optimistic batch 2 /
#        GVT interval 64 with windows 2,500, 5,000, 7,500
#      all with FI_CXI_RX_MATCH_MODE=software
#   c  ROSS dragonfly only, 2 reps (sbatch stageB2.sh c; section 296): group b's
#      best window was its largest, so the grid widens: windows 7,500 (group
#      b's best, as an in-job control), 10,000, 20,000 and no window
# Arms interleaved, order reversed in rep 2; an arm that stalls in rep 1 is
# skipped after. Probe first (Charades sigma 2,000 htram W 400): stop (exit 0)
# below 96.4 M ev/s (section 291). Every run of a workload must commit one
# count (sigma 2,000 440,561,386; uniform 440,561,239; dragonfly 982,861,907).
# No diagnostics. Submit from the repository root.
set -u
G_=${1:?usage: stageB2.sh a|b|c}
case $G_ in a|b|c) ;; *) echo "usage: stageB2.sh a|b|c"; exit 1 ;; esac
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/B2${G_}_${SLURM_JOB_ID:-dry}; mkdir -p $OUT/charades $OUT/deva $OUT/ross
RES=$OUT/results.txt
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
S=$R/scripts/stampede3/ctl_sweep.sh; DB=$P/deva/bin/ofi-cxi; C=$P/charades-r6
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
GCOUNT=440561386 UCOUNT=440561239 DCOUNT=982861907
log "job ${SLURM_JOB_ID:-dry} group $G_; nodes ${SLURM_JOB_NODELIST:-none}; out $OUT"
log "repo $(git -C $R log --oneline -1 | cut -c1-60)"
[ "$(git -C $C rev-parse --short=7 HEAD)" = 9f7480a ] || { log "charades-r6 not at 9f7480a"; exit 1; }
[ "$(git -C $P/ROSS rev-parse --short=7 HEAD)" = 348e12f ] || { log "ROSS not at 348e12f"; exit 1; }
[ "$(git -C $P/ROSS-early rev-parse --short=7 HEAD)" = 0151c04 ] || { log "ROSS-early not at 0151c04"; exit 1; }
for b in $C/models/phold/simple/phold $C/models/dragonfly/dragonfly $DB/phold-gauss-p16w7 $DB/dragonfly-p16w7 \
         $P/ROSS-early/build/models/phold-gauss/phold-gauss $P/ROSS/build/models/dragonfly/dragonfly; do
  [ -x $b ] || { log "missing $b"; exit 1; }
done
[ -z "${SLURM_JOB_ID:-}" ] && { log "dry run: checks passed"; exit 0; }

M8="--ntasks-per-node=8 --cpu-bind=none -m block:block --network=job_vni"
L8="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
cs() { # tag agg workload arm end buckets
  ( export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=charades-r6 NODES=2 PPN=8 PEPP=7 CPT=7 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=$2 WORKLOADS=$3 ARMS=$4 END=$5 BUCKETS=$6 CAP=150 RUNS=$OUT/charades/$1 SRUN_ARGS="$M8" EXTRA_ARGS="$L8"
    bash $S 1 $OUT/charades/$1.csv 2>&1 | grep -E " (ok|fail|stall) " | sed "s/^/$1 /" )
  awk -F, -v t=$1 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "engine=charades tag=%s status=%s committed=%s M_ev_s=%.2f exec_s=%s mean_window=%s\n", t, $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"], $h["mean_window"]}' \
    $OUT/charades/$1.csv | tee -a $RES; }
dv() { # tag binary window args...
  local tag=$1 bin=$2 w=$3; shift 3
  ( export RUNS=$OUT/deva CAP=150 WINDOW=$w NEAR_NIC=0 LABEL=$tag; bash $F/run_deva.sh $bin 2 "$@" ) | head -1 \
    | sed "s/^engine=deva label=/engine=deva tag=/" | tee -a $RES; }
ross() { # tag workload(g|u|d) cap args...
  local tag=$1 wl=$2 cap=$3; shift 3
  local f=$OUT/ross/$tag.out want=$GCOUNT bin=$P/ROSS-early/build/models/phold-gauss/phold-gauss
  [ $wl = u ] && want=$UCOUNT
  [ $wl = d ] && { want=$DCOUNT; bin=$P/ROSS/build/models/dragonfly/dragonfly; }
  local arm=${tag%_r*}
  [ -e $OUT/ross/skip_$arm ] && { echo "$tag skipped (stalled in rep 1)"; return; }
  ( cd $OUT/ross
    unset FI_PROVIDER FI_MR_CACHE_MONITOR LCI_ATTR_BACKEND LCI_ATTR_OFI_PROVIDER_NAME LCI_ATTR_PACKET_SIZE LCI_ATTR_NPACKETS SLURM_CPU_BIND SRUN_CPU_BIND
    export FI_CXI_RX_MATCH_MODE=software
    t0=$(date +%s.%N)
    timeout -s TERM $cap srun --network=job_vni --kill-on-bad-exit=1 -J rb_$tag -N 2 -n 112 --ntasks-per-node=56 -c 1 --cpu-bind=cores \
      $bin "$@" > $f 2>&1
    rc=$?; wall=$(printf %.1f "$(echo "$(date +%s.%N) - $t0" | bc)")
    n=$(awk '/Net Events Processed/{print $NF; exit}' $f)
    st=ok; [ $rc = 124 ] && st=stall; [ $st = ok ] && [ "$n" != $want ] && st=wrong_count; [ $st = ok ] && [ $rc != 0 ] && st=fail_rc$rc
    [ $st = stall ] && [[ $tag == *_r1 ]] && touch $OUT/ross/skip_$arm
    echo "engine=ross tag=$tag status=$st rc=$rc wall=$wall committed=$n M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) efficiency=$(awk '/Efficiency/{print $(NF-1); exit}' $f) run_s=$(awk '/Running Time/{print $(NF-1); exit}' $f)" | tee -a $RES ); }
rev() { local a=($1) out=() i; for ((i=${#a[@]}-1; i>=0; i--)); do out+=(${a[i]}); done; echo "${out[*]}"; }

# ---- probe
cs probe pp:512 gauss:100:1000:2000 w:400 2048000 8
rate=$(awk '/tag=probe /{sub(/.*M_ev_s=/,""); print $1}' $RES)
log "PROBE $rate M ev/s (stop below 96.4)"
grep -q "tag=probe status=ok committed=$GCOUNT " $RES || { log "PROBE failed or wrong count: stopping"; exit 1; }
awk -v r=$rate 'BEGIN{exit !(r < 96.4)}' && { log "PROBE below 96.4: slow allocation, stopping"; exit 0; }

G=gauss:100:1000:2000; U=steady:100:1000:1.0; DF=dragonfly:17:6:4:1:500:300000
GA="--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=2000 --end-time=2048000 --rng=clcg4"
UA="--lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --remote=1.0 --end-time=2048000 --rng=clcg4"
DM="--routers-per-group=17 --global-channels=6 --terminals-per-router=4 --traffic=1 --routing=0 --arrive-rate=500 --gen-time=300000"
RPH="--read-buffer=64 --start-events=15 --extramem=800000 --num-lps=14336 --lookahead=100 --mean=1000 --end=2048000"
if [ $G_ = a ]; then
  # arm codes: c<W> Charades htram fixed W, cmb controller, cd<W> direct sends, d<W> Devastator
  PH_ARMS="cmb c200 d250 c300 d500 c400 d1000 c600 d2000 c800 d4000 c1200 d8000 cd400"
  DF_ARMS="cmb c2500 d5000 c5000 d10000 c10000 d20000 c20000 d40000 c40000 d80000 cd10000"
  for r in 1 2 3; do
    for w in g u d; do
      list=$PH_ARMS; [ $w = d ] && list=$DF_ARMS; [ $r = 2 ] && list=$(rev "$list")
      for a in $list; do
        case $w in
          g) agg=pp:512; cw=$G; end=2048000; bk=8; dargs="$GA"; db=$DB/phold-gauss-p16w7 ;;
          u) agg=pp:512:l1:p1; cw=$U; end=2048000; bk=8; dargs="$UA"; db=$DB/phold-gauss-p16w7 ;;
          d) agg=wps:512; cw=$DF; end=310000000; bk=1000; dargs="$DM --end-time=310000000 --rng=clcg4"; db=$DB/dragonfly-p16w7 ;;
        esac
        case $a in
          cmb) cs ${w}_cmb_r$r $agg $cw mb:0 $end $bk ;;
          cd*) cs ${w}_${a}_r$r off $cw w:${a#cd} $end $bk ;;
          c*)  cs ${w}_${a}_r$r $agg $cw w:${a#c} $end $bk ;;
          d*)  dv ${w}_${a}_r$r $db ${a#d} $dargs ;;
        esac
      done
    done
    log "REP $r DONE"
  done
else
  RG_ARMS="gopt gw500 gw2000 gcons uopt uw500 uw2000 ucons dw2500 dw5000 dw7500"
  [ $G_ = c ] && RG_ARMS="dw7500 dw10000 dw20000 dopt"
  for r in 1 2; do
    list=$RG_ARMS; [ $r = 2 ] && list=$(rev "$list")
    for a in $list; do
      case $a in
        gopt) ross ${a}_r$r g 300 $RPH --synch=3 --sigma=2000 --remote=0 --batch=16 --gvt-interval=64 ;;
        gw*)  ross ${a}_r$r g 300 $RPH --synch=3 --sigma=2000 --remote=0 --batch=16 --gvt-interval=64 --max-opt-lookahead=${a#gw} ;;
        gcons) ross ${a}_r$r g 300 $RPH --sigma=2000 --remote=0 --synch=2 --batch=16 --gvt-interval=16 ;;
        uopt) ross ${a}_r$r u 300 $RPH --synch=3 --sigma=0 --remote=1.0 --batch=16 --gvt-interval=64 ;;
        uw*)  ross ${a}_r$r u 300 $RPH --synch=3 --sigma=0 --remote=1.0 --batch=16 --gvt-interval=64 --max-opt-lookahead=${a#uw} ;;
        ucons) ross ${a}_r$r u 300 $RPH --sigma=0 --remote=1.0 --synch=2 --batch=16 --gvt-interval=16 ;;
        dw*)  ross ${a}_r$r d 900 --synch=3 --read-buffer=1 --extramem=800000 --batch=2 --gvt-interval=64 --max-opt-lookahead=${a#dw} $DM --end=310000000 ;;
        dopt) ross ${a}_r$r d 900 --synch=3 --read-buffer=1 --extramem=800000 --batch=2 --gvt-interval=64 $DM --end=310000000 ;;
      esac
    done
    log "REP $r DONE"
  done
fi

# ---- summary
log "counts per workload (each must hold one value):"
for w in g u d; do printf '  %s: %s\n' $w "$(grep -E "tag=${w}[a-z0-9]*_" $RES | grep -o 'committed=[0-9]*' | sort | uniq -c | tr '\n' ' ')"; done
grep -E "tag=[gud]" $RES | grep -v "status=ok" | head
log "median M ev/s per workload and arm (higher is better; of 2 reps, their mean):"
for t in $(grep -o -E "tag=[gud][a-z0-9_]*_r[123] " $RES | sed -E 's/tag=//; s/_r[123] $//' | sort -u); do
  v=$(grep -E "tag=${t}_r[123] " $RES | grep "status=ok" | grep -o 'M_ev_s=[0-9.]*' | cut -d= -f2 | sort -n | paste -sd' ')
  echo "  $t: ${v:--}  median $(echo "${v:-}" | awk '{n=split($0,x," "); if (!n) print "-"; else if (n%2) print x[(n+1)/2]; else printf "%.3f\n", (x[n/2]+x[n/2+1])/2}')"
done
sacct -j $SLURM_JOB_ID -X -o JobID,NodeList%40,Elapsed
log "B2 $G_ DONE"
