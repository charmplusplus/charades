# Source in every shell that runs Charades on Anvil (HDR InfiniBand), the
# counterpart of scripts/stampede3/env.sh and scripts/frontier/env.sh
# (MACHINES.md, section 6.4). For Charades only: Devastator (GASNet ibv) and
# ROSS (mvapich2) get their own settings in run_deva.sh and gate_stageA.sh.
#
# The modules of the build (build_stageA.sh): the binaries need hwloc's
# libhwloc.so.5 from the hwloc module at run time.
module load modtree/cpu gcc/11.2.0 python/3.9.5 hwloc numactl >/dev/null 2>&1
# LCI over its native ibv backend (built with ibv;ofi). Set it explicitly,
# and clear Stampede3's and Frontier's libfabric settings.
export LCI_ATTR_BACKEND=ibv
unset LCI_ATTR_OFI_PROVIDER_NAME FI_PROVIDER FI_PROVIDER_PATH PSM2_MULTI_EP
# Packets of 64 KB, as on Stampede3 and Frontier, so htram's buffers go
# eager. With +lci_ndevices 63, Reconverse raises the pool to
# 1,024 x devices x 2 packets (comm_backend_lci2.cpp:211), 8.1 GB per process,
# and LCI registers it once per device (packet_pool.cpp:57).
export LCI_ATTR_PACKET_SIZE=${LCI_ATTR_PACKET_SIZE:-65536}
# Slurm must not bind: the runtime pins PEs with +pemap.
export SLURM_CPU_BIND=none SRUN_CPU_BIND=none
unset SLURM_CPUS_PER_TASK
