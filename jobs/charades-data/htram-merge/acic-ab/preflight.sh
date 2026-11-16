module use /opt/apps/modulefiles >/dev/null 2>&1; module load gcc/13.2.0 >/dev/null 2>&1
export LCT_PMI_BACKEND=local XPORT=psm2 LCI_ATTR_PACKET_SIZE=65536 HFI_NO_CPUAFFINITY=1; source $WORK/charades-r5/scripts/stampede3/env.sh
cd $WORK/acic-ab
for v in master pdes; do
  out=$(timeout -s TERM 120 ./acic-$v/sssp_smp 10000 160000 1 1 1 0.999 0.005 --verify --timeout 60 +ppn 4 2>&1)
  echo "$v exit $? | $(grep -m1 "Compute time" <<< "$out") | $(grep -c "^VERIFY PASS" <<< "$out") pass | $(grep -m1 "VERIFY parallel digest" <<< "$out" | cut -c1-80)"
done
