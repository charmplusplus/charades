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
