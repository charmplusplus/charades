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
