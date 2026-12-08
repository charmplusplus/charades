#!/bin/bash
# ross_preflight.sh <jobid>: build ROSS pads27-early-anti on a compute node of
# allocation <jobid>, then one-node checks of every calibration variant.
J=$1
P=/ccs/proj/csc710/rrao/pads27
O=/lustre/orion/csc710/proj-shared/rrao/pads27/rosscal_preflight; mkdir -p $O
source /opt/cray/pe/lmod/lmod/init/bash
module unload darshan-runtime >/dev/null 2>&1
module load PrgEnv-gnu gcc-native/13.2 cmake >/dev/null 2>&1
export CC=gcc CXX=g++
unset FI_PROVIDER FI_CXI_RX_MATCH_MODE FI_MR_CACHE_MONITOR SLURM_CPU_BIND SRUN_CPU_BIND SLURM_CPUS_PER_TASK
echo "== build $(git -C $P/ROSS-early log --oneline -1)"
srun --jobid=$J --network=single_node_vni -N 1 -n 1 -c 32 bash -c \
  "cd $P/ROSS-early && rm -rf build && cmake -S . -B build -DROSS_BUILD_MODELS=ON -DCMAKE_BUILD_TYPE=Release > $O/cmake.log 2>&1 && cmake --build build -j 32 > $O/build.log 2>&1"
echo "build rc=$?"; tail -1 $O/build.log
for b in $P/ROSS-early/build/models/phold-gauss/phold-gauss $P/ROSS-early/build/models/dragonfly/dragonfly; do
  [ -x $b ] || { echo "missing $b"; exit 1; }
  echo "$b: $(ldd $b | grep -c 'mpich/9.1.0') cray-mpich libs; anti-message code $(strings $b | grep -c 'Anti-messages received before their event')"
done
A="--synch=3 --start-events=15 --sigma=2000 --remote=0 --extramem=800000 --num-lps=7168 --lookahead=100 --mean=1000 --end=2048000 --batch=16 --gvt-interval=64"
cd $O
for v in "stock 1 software" "early 1 software" "early 16 hardware" "early 16 software" "early 64 hardware" "early 256 hardware" "early 256 software"; do
  set -- $v; tree=$P/ROSS; [ $1 = early ] && tree=$P/ROSS-early
  f=$O/${1}_rb$2_$3.out
  ( [ $3 = software ] && export FI_CXI_RX_MATCH_MODE=software
    timeout -s TERM 120 srun --jobid=$J --network=single_node_vni --kill-on-bad-exit=1 -N 1 -n 56 -c 1 --cpu-bind=cores \
      $tree/build/models/phold-gauss/phold-gauss --read-buffer=$2 $A > $f 2>&1; echo "rc=$?" >> $f )
  echo "$1 rb$2 $3: $(tail -1 $f) events=$(awk '/Net Events Processed/{print $NF; exit}' $f) M_ev_s=$(awk '/Event Rate/{printf "%.2f", $NF/1e6; exit}' $f) held_anti=$(awk '/Anti-messages received before/{print $NF; exit}' $f) allreduce_per_gvt=$(awk '/Average Reduction/{print $NF; exit}' $f)"
done
