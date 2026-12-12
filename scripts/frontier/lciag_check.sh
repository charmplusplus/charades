#!/bin/bash
#SBATCH -J pads27-lciag
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 2
#SBATCH -t 00:40:00
#SBATCH --network=job_vni
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/lciag_%j.out
# NOT YET VERIFIED. The 2-node check of the second Charades build (Ritvik,
# 2026-12-12): charades-r6-ag, on LCI pads27-psm2-allgather (cfa1ba3 = the
# paper's 82ff447 + upstream 0674802, the allgather start-up exchange), against
# the paper's charades-r6 on 82ff447, A/B in one allocation, 2 nodes at 8 x 7.
# Six runs per build and rep, each as stageC.sh's cs() makes them (ctl_sweep.sh,
# env.sh, --chdir=/tmp, full end time): the probe (sigma 2,000 htram W 400) and
# the controller on sigma 2,000 (PP 512), uniform (padded local 1), sigma 100
# (PP 2,048), lookahead 10 sigma 2,000 (WPs 512) and dragonfly (WPs 512, shape
# 17, 6). Three reps, the two builds alternating (A first in odd reps, B first
# in even). Then one probe run per build with LCI_LOG_LEVEL=info, whose log
# must name the exchange: "Bootstrap round <k> with LCT PMI allgather" in the
# new build and "Bootstrap round <k> with LCT PMI" (the all-to-all) in the paper's.
# Passes if every run is ok with stage C's 2-node count and the 16-process
# banner, both info runs name their exchange, and each arm's median rate in
# the new build is within 0.97-1.03 of the paper's. Prints both builds' start
# times (wall minus run time).
# Submit from the repository root: sbatch scripts/frontier/lciag_check.sh
set -u
R=/autofs/nccs-svm1_home2/$USER/charades; P=/ccs/proj/csc710/$USER/pads27; F=$R/scripts/frontier
S=$R/scripts/stampede3/ctl_sweep.sh
OUT=/lustre/orion/csc710/proj-shared/$USER/pads27/lciag_${SLURM_JOB_ID}
RES=$OUT/results.txt
log() { echo "[$(date +%T)] $*"; }
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10 >/dev/null 2>&1
PEMAP=1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63
L8="+pemap $PEMAP +lci_ndevices 7 +backend_poll_thread 1 +mempool_remote_free"
mkdir -p $OUT
log "job $SLURM_JOB_ID on $SLURM_JOB_NODELIST; repo $(git -C $R log --oneline -1 | cut -c1-60)"
for t in charades-r6 charades-r6-ag; do
  for b in phold/simple/phold dragonfly/dragonfly; do
    log "$t/$b -> $(ldd $P/$t/models/$b | grep -o "$P/[a-z0-9-]*/reconverse-linux-x86_64" | sort -u | tr '\n' ' ')"
  done
done
FAIL=0
# arms: name agg charades-workload arm end buckets want (stage C's 2-node count)
ARMS="probe pp:512 gauss:100:1000:2000 w:400 2048000 8 440561386
g2000 pp:512 gauss:100:1000:2000 mb:0 2048000 8 440561386
uni pp:512:l1:p1 steady:100:1000:1.0 mb:0 2048000 8 440561239
g100 pp:2048 gauss:100:1000:100 mb:0 2048000 8 440562022
l10 wps:512 gauss:10:200:2000 mb:0 512000 8 551831244
df wps:512 dragonfly:17:6:4:1:500:300000 mb:0 310000000 1000 982861907"
run() { # build(a|b) rep name agg cw arm end bk want [extra env]
  local bd=$1 r=$2 name=$3 agg=$4 cw=$5 arm=$6 end=$7 bk=$8 want=$9 ex=${10:-}
  local tree=charades-r6; [ $bd = b ] && tree=charades-r6-ag
  local tag=${bd}_${name}_r$r d=$OUT/$bd
  mkdir -p $d
  ( [ -n "$ex" ] && export $ex
    export ENV_SH=$F/env.sh SRUN_MPI= WORK=$P TREE=$tree NODES=2 PPN=8 PEPP=7 CPT=7 LPS_PER_PE=128 LPC=16 \
      START=15 AGG=$agg WORKLOADS=$cw ARMS=$arm END=$end BUCKETS=$bk CAP=240 RUNS=$d/$tag \
      SRUN_ARGS="--relative=0 --ntasks-per-node=8 --cpu-bind=none -m block:block --chdir=/tmp --network=job_vni" EXTRA_ARGS="$L8"
    bash $S 1 $d/$tag.csv > $d/$tag.sweep.log 2>&1 )
  local lf=$(ls $d/$tag/ctl_sweep/logs/*.out 2>/dev/null | head -1)
  local right=$(grep -c "Starting Reconverse with 16 process" $lf 2>/dev/null)
  local line=$(awk -F, 'NR==1{for(i=1;i<=NF;i++) h[$i]=i; next} {printf "%s %s %.2f %s %s", $h["status"], $h["committed"], $h["event_rate"]/1e6, $h["exec_s"], $h["wall_s"]}' $d/$tag.csv 2>/dev/null)
  local st co ra ex2 wa; read -r st co ra ex2 wa <<< "$line"
  local ok=ok; [ "${st:-}" = ok ] && [ "$co" = "$want" ] && [ "$right" = 1 ] || { ok=FAIL; FAIL=1; }
  echo "build=$bd arm=$name rep=$r status=${st:-none} check=$ok committed=$co want=$want M_ev_s=$ra exec_s=$ex2 wall=$wa start=$(awk -v w=$wa -v e=$ex2 'BEGIN{printf "%.2f", w - e}') log=$lf" | tee -a $RES; }
for r in 1 2 3; do
  order="a b"; [ $((r % 2)) = 0 ] && order="b a"
  while read -r name agg cw arm end bk want; do
    for bd in $order; do run $bd $r $name $agg $cw $arm $end $bk $want; done
  done <<< "$ARMS"
  log "rep $r done"
done
# one probe run per build with LCI's info log: which start-up exchange ran
read -r name agg cw arm end bk want <<< "$(head -1 <<< "$ARMS")"
for bd in a b; do run $bd 9 info $agg $cw $arm $end $bk $want LCI_LOG_LEVEL=info; done
la=$(awk '/build=a arm=info/{print $NF}' $RES | sed 's/log=//') lb=$(awk '/build=b arm=info/{print $NF}' $RES | sed 's/log=//')
na=$(grep -cE "Bootstrap round [0-9]+ with LCT PMI *$" $la 2>/dev/null); nb=$(grep -c "Bootstrap round [0-9]* with LCT PMI allgather" $lb 2>/dev/null)
log "info logs: paper's build, 'with LCT PMI' (all-to-all) lines: ${na:-0}; new build, 'with LCT PMI allgather' lines: ${nb:-0}"
grep -h "Bootstrap round" $la | sort | uniq -c | head -5; grep -h "Bootstrap round" $lb | sort | uniq -c | head -5
[ "${na:-0}" -ge 1 ] && [ "${nb:-0}" -ge 1 ] || { log "an info log does not name its exchange"; FAIL=1; }
# per arm: median rate and start of each build, new / paper's
log "per arm, medians over 3 reps (M ev/s; start = wall - run time, s):"
for l in $(awk '{print $1}' <<< "$ARMS"); do
  ma=$(grep "build=a arm=$l rep=[123] " $RES | grep -o "M_ev_s=[0-9.]*" | cut -d= -f2 | sort -n | sed -n 2p)
  mb=$(grep "build=b arm=$l rep=[123] " $RES | grep -o "M_ev_s=[0-9.]*" | cut -d= -f2 | sort -n | sed -n 2p)
  sa=$(grep "build=a arm=$l rep=[123] " $RES | grep -o "start=[0-9.]*" | cut -d= -f2 | sort -n | sed -n 2p)
  sb=$(grep "build=b arm=$l rep=[123] " $RES | grep -o "start=[0-9.]*" | cut -d= -f2 | sort -n | sed -n 2p)
  q=$(awk -v a=$ma -v b=$mb 'BEGIN{printf "%.3f", b / a}')
  log "  $(printf '%-6s' $l) paper's $ma, new $mb, new / paper's $q; start $sa / $sb"
  awk -v q=$q 'BEGIN{exit !(q < 0.97 || q > 1.03)}' && { log "  $l: outside 0.97-1.03"; FAIL=1; }
done
timeout 120 srun -N 2 --ntasks-per-node=1 --network=job_vni bash -c 'rm -f /tmp/gvt_*.out' >/dev/null 2>&1 || log "cleanup of /tmp failed"
[ $FAIL = 0 ] && log "LCIAG CHECK PASS" || log "LCIAG CHECK FAIL"
