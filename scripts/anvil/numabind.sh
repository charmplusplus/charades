#!/bin/bash
# numabind.sh (Anvil): run a program with its CPUs and memory on NUMA domain
# SLURM_LOCALID, for 8 processes per Anvil node (domain k = cores 16k to
# 16k+15; +pemap 1-15,17-31,... puts process k's PEs on domain k's cores).
# Every allocation, including the main thread's before the PEs are pinned, then
# comes from the process's own domain, and automatic NUMA balancing skips the
# process (a non-default memory policy). On Anvil `numactl --localalloc` sets
# the default policy and so does neither (results section 343). Adapted from
# scripts/stampede3/numabind.sh (section 163); job SB (section 344).
# For ctl_sweep.sh: NUMA_WRAP="bash $F/numabind.sh". Each task writes one line
# to stderr (the run's log) with what numactl reports for its binding.
n=${SLURM_LOCALID:-0}
echo "numabind: task ${SLURM_PROCID:-0} localid $n on $(hostname -s): $(numactl --cpunodebind=$n --membind=$n numactl --show 2>&1 | grep -E '^(policy|cpubind|membind)' | tr '\n' ' ')" >&2
exec numactl --cpunodebind=$n --membind=$n "$@"
