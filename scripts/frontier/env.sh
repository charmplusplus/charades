# Source in every shell that runs Charades on Frontier (Slingshot-11), the
# counterpart of scripts/stampede3/env.sh (MACHINES.md, section 7.4). For
# Charades only: Devastator's GASNet sets its own FI_CXI_* values unless they
# are already set, and ROSS runs on cray-mpich, so neither inherits this.
#
# LCI over libfabric's cxi provider (the only backend built).
export LCI_ATTR_BACKEND=ofi LCI_ATTR_OFI_PROVIDER_NAME=cxi FI_PROVIDER=cxi
# As in the FoF runs on this machine (charm-notes machines/frontier.md):
# software matching when the NIC's match resources run out, and the MR cache
# monitor those runs used.
export FI_CXI_RX_MATCH_MODE=hybrid FI_MR_CACHE_MONITOR=userfaultfd
# Packets of 64 KB, as on Stampede3, so htram's buffers go eager. LCI
# registers packet_size x npackets per process, and 8 processes share a
# node's registration budget (28 GB failed, 4 GB worked; ACIC, 2026-09-29):
# 16,384 packets = 1 GB per process. Reconverse keeps npackets >= 2 x the
# posted receives (it lowers each device's receives to fit, at least 1,024).
export LCI_ATTR_PACKET_SIZE=${LCI_ATTR_PACKET_SIZE:-65536}
export LCI_ATTR_NPACKETS=${LCI_ATTR_NPACKETS:-16384}
# The paper's LCI publishes one PMI key per pair of processes (P^2 entries).
# 300,000 covers 64 nodes; stageC.sh sets 2 x P^2 above that (results §315).
export PMI_MAX_KVS_ENTRIES=${PMI_MAX_KVS_ENTRIES:-300000}
# Slurm must not bind: the runtime pins PEs with +pemap.
export SLURM_CPU_BIND=none SRUN_CPU_BIND=none
unset SLURM_CPUS_PER_TASK
