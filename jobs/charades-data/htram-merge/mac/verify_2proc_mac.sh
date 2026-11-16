#!/bin/bash
# ACIC's scripts/verify_2node.sh, adapted to the Mac: two processes on this
# machine through lcrun (LCI over libfabric tcp), one run at a time, 4 PEs per
# process, no +pemap. The same graphs, buffer sizes and packet sizes; the same
# pass rule (VERIFY PASS, and htram's envelope check silent).
# Usage: verify_2proc_mac.sh <sssp_smp binary> <log dir>
BIN=$1; LOGS=$2; mkdir -p "$LOGS"
LCRUN=$HOME/charm_reconverse/reconverse-darwin-arm8/_deps/lci-src/lcrun
NDEV=${SSSP_NDEV:-4}; PPN=4
failures=0
run_one() {
  local tag=$1; shift
  local log=$LOGS/$tag.log
  { echo "## $tag args=$* LCI_ATTR_PACKET_SIZE=${LCI_ATTR_PACKET_SIZE:-<default>} ndev=$NDEV"
    perl -e 'alarm 600; exec @ARGV' "$LCRUN" -n 2 "$BIN" "$@" +ppn $PPN +lci_ndevices $NDEV
    echo "## exit=$?"; } > "$log" 2>&1
  pkill -9 -f "$BIN" 2>/dev/null; sleep 1
  printf '%-28s ' "$tag"
  if grep -q "under-sized it" "$log"; then echo "FAIL: envelope check fired"; failures=$((failures+1))
  elif [ "$(grep -c '^VERIFY PASS' "$log")" -ge 1 ]; then echo "PASS  $(grep -m1 'Compute time' "$log")"
  else echo "FAIL: no VERIFY PASS (see $log)"; failures=$((failures+1)); fi
}
G_RANDOM="10000 160000 1 1 1 0.999 0.005 --verify --timeout 300"
G_MESH="40000 0 3 0 2 0.999 0.005 --verify --timeout 300"
G_BIG="200000 3200000 1 1 1 0.999 0.005 --verify --timeout 300"
G_RMAT="65536 1048576 1 42 3 0.999 0.005 --verify --timeout 300"
echo "### binary: $BIN ($(shasum -a 256 "$BIN" | cut -c1-12))"
for bs in 1 7 63 256 1024 2048; do run_one "random_bs$bs" $G_RANDOM --bufsize $bs; done
for ps in 4096 16384 65536; do LCI_ATTR_PACKET_SIZE=$ps run_one "random_bs256_ps$ps" $G_RANDOM --bufsize 256; done
run_one mesh_bs63 $G_MESH --bufsize 63
run_one mesh_bs2048 $G_MESH --bufsize 2048
run_one big_bs256 $G_BIG --bufsize 256
run_one big_bs2048 $G_BIG --bufsize 2048
run_one rmat_bs63 $G_RMAT --bufsize 63
run_one rmat_bs2048 $G_RMAT --bufsize 2048
[ $failures -ne 0 ] && { echo "2-PROCESS GATE FAILED ($failures)"; exit 1; }
echo "2-PROCESS GATE PASSED"
