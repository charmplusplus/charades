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
