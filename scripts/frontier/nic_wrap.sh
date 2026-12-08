#!/bin/bash
# nic_wrap.sh <command ...>: run the command with LCI_ATTR_DEVICE_NAME set to
# the Slingshot NIC on this process's NUMA domain (MACHINES.md, section 7.4).
# A Frontier node has 4 NUMA domains and 4 NICs (cxi0-cxi3), one per domain;
# each NIC's domain is read from sysfs. Under block distribution with the
# +pemap of section 7.4, local rank i of P per node runs on domain i * 4 / P
# (8 x 7: ranks 0-1 on domain 0, ...; 4 x 14: rank i on domain i).
# Use it as ctl_sweep.sh's BIN_WRAP. With NIC_WRAP_SHOW=1 every process prints
# its choice to stderr (a readback for gates; not for timing runs).
ppn=${SLURM_STEP_TASKS_PER_NODE%%(*}
d=$(( ${SLURM_LOCALID:?nic_wrap.sh: no SLURM_LOCALID} * 4 / ${ppn:?nic_wrap.sh: no SLURM_STEP_TASKS_PER_NODE} ))
nic=
for c in /sys/class/cxi/cxi*; do
  [ "$(cat $c/device/numa_node 2>/dev/null)" = "$d" ] && { nic=${c##*/}; break; }
done
[ -n "$nic" ] || { echo "nic_wrap.sh: no cxi device on NUMA domain $d on $(hostname -s)" >&2; exit 1; }
export LCI_ATTR_DEVICE_NAME=$nic
[ "${NIC_WRAP_SHOW:-0}" = 1 ] && echo "nic_wrap $(hostname -s) local rank $SLURM_LOCALID of $ppn: NUMA $d -> $nic" >&2
exec "$@"
