1797268228.269259670 # 2026-12-14 11:10:27 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268228.274008096 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268228.278014722 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_pf_d -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=128000 --rng=clcg4 --remote=1.0
1797268228.778883334 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268228.784164643 c504-021.stampede3.tacc.utexas.edu.3329961env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268228.788557942 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268228.792358991 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268228.796245425 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.800221143 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268228.804191730 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268228.807753879 c504-021.stampede3.tacc.utexas.edu.3329962env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268228.811546917 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268228.815368212 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268228.819281954 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.823088234 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268228.827361738 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268228.831217860 c504-021.stampede3.tacc.utexas.edu.3329963env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268228.834779638 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268228.838541480 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268228.842028492 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.845969486 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268228.849588445 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268228.853262749 c504-021.stampede3.tacc.utexas.edu.3329958env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268228.856805167 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268228.860469918 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268228.863981524 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.867729896 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268228.871202866 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268228.874957938 c504-021.stampede3.tacc.utexas.edu.3329959env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268228.878760241 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268228.882700560 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268228.886396296 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.889937572 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268228.893702744 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268228.897259051 c504-021.stampede3.tacc.utexas.edu.3329960env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268228.900778203 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268228.904305631 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268228.907851555 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.911744844 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268228.915282700 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268228.918999418 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268228.923124327 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268228.926817497 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268228.930432423 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268228.934252519 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268228.938008197 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268228.941439569 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268228.945266385 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268228.948817078 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268228.952499296 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268228.956078819 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268228.959548037 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268228.963025730 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268228.966800405 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268228.970551190 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268228.974271828 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268228.977769645 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268228.981750874 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268228.985320590 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268228.988863925 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268228.992636494 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268228.996031738 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268228.999726722 0: Disabled (default),
1797268229.003299299 1: Enable multirail across all available HFIs,
1797268229.006906838 2: Enable multirail within socket.
1797268229.011041972 	 For multirail within a socket, we try to find at
1797268229.015009550 	 least one HFI on the same socket as current task.
1797268229.021836483 	 If none found, we continue to use other HFIs within
1797268229.025791765 	 the system. => 0
1797268229.029736062 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268229.033338006 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268229.037088722 c504-021.stampede3.tacc.utexas.edu.3329962env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268229.040834683 c504-021.stampede3.tacc.utexas.edu.3329962env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268229.044899702 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268229.048782180 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268229.052291899 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268229.055867122 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.059423719 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268229.063099977 0: Disabled (default),
1797268229.067253950 1: Enable multirail across all available HFIs,
1797268229.070926013 2: Enable multirail within socket.
1797268229.074514240 	 For multirail within a socket, we try to find at
1797268229.078214946 	 least one HFI on the same socket as current task.
1797268229.082194876 	 If none found, we continue to use other HFIs within
1797268229.085966049 	 the system. => 0
1797268229.090073025 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268229.093769862 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268229.097326565 c504-021.stampede3.tacc.utexas.edu.3329958env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268229.100916831 c504-021.stampede3.tacc.utexas.edu.3329958env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268229.104883329 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268229.108454576 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268229.112032948 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268229.115860354 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.119435066 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268229.123232319 0: Disabled (default),
1797268229.126613994 1: Enable multirail across all available HFIs,
1797268229.130162829 2: Enable multirail within socket.
1797268229.133796568 	 For multirail within a socket, we try to find at
1797268229.137312645 	 least one HFI on the same socket as current task.
1797268229.140895406 	 If none found, we continue to use other HFIs within
1797268229.144603604 	 the system. => 0
1797268229.148328098 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268229.151948891 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268229.155500395 c504-021.stampede3.tacc.utexas.edu.3329959env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268229.159494113 c504-021.stampede3.tacc.utexas.edu.3329959env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268229.163619699 c504-021.stampede3.tacc.utexas.edu.3329959env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268229.167499266 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268229.171164573 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268229.174984256 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268229.178651174 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268229.182530378 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268229.186673226 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268229.190399108 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268229.194442959 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.198148395 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268229.201746310 0: Disabled (default),
1797268229.205688849 1: Enable multirail across all available HFIs,
1797268229.209675709 2: Enable multirail within socket.
1797268229.213574402 	 For multirail within a socket, we try to find at
1797268229.217393112 	 least one HFI on the same socket as current task.
1797268229.221047523 	 If none found, we continue to use other HFIs within
1797268229.224741921 	 the system. => 0
1797268229.231269398 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268229.235167329 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268229.238764861 c504-021.stampede3.tacc.utexas.edu.3329960env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268229.242342480 c504-021.stampede3.tacc.utexas.edu.3329960env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268229.246188649 c504-021.stampede3.tacc.utexas.edu.3329960env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268229.249762332 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268229.253380413 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268229.256969046 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268229.260786797 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268229.264343003 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268229.267993170 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268229.271717897 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268229.275571114 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.279190511 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268229.282643683 0: Disabled (default),
1797268229.286148124 1: Enable multirail across all available HFIs,
1797268229.289701018 2: Enable multirail within socket.
1797268229.293272414 	 For multirail within a socket, we try to find at
1797268229.296935211 	 least one HFI on the same socket as current task.
1797268229.300570487 	 If none found, we continue to use other HFIs within
1797268229.304225541 	 the system. => 0
1797268229.307816098 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268229.311482005 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268229.314994598 c504-021.stampede3.tacc.utexas.edu.3329961env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268229.322605372 c504-021.stampede3.tacc.utexas.edu.3329961env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268229.328553521 c504-021.stampede3.tacc.utexas.edu.3329961env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268229.337577246 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268229.346571010 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268229.354556082 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268229.362756824 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268229.370780563 c504-021.stampede3.tacc.utexas.edu.3329962env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268229.375666607 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268229.386705228 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268229.394626771 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268229.399660727 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268229.407620358 c504-021.stampede3.tacc.utexas.edu.3329958env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268229.415602743 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268229.423636460 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268229.431648361 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268229.441646480 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268229.449609349 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268229.457148358 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268229.465621889 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268229.475613573 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.483684476 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268229.488642109 0: Disabled (default),
1797268229.493648955 1: Enable multirail across all available HFIs,
1797268229.498675222 2: Enable multirail within socket.
1797268229.503642910 	 For multirail within a socket, we try to find at
1797268229.508447861 	 least one HFI on the same socket as current task.
1797268229.513618542 	 If none found, we continue to use other HFIs within
1797268229.526567588 	 the system. => 0
1797268229.538740119 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268229.543642995 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268229.554813190 c504-021.stampede3.tacc.utexas.edu.3329963env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268229.562752447 c504-021.stampede3.tacc.utexas.edu.3329963env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268229.573739767 c504-021.stampede3.tacc.utexas.edu.3329963env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268229.581823723 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268229.594859804 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268229.602713204 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268229.609705997 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268229.621732312 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268229.626967439 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268229.631638153 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268229.636561721 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268229.641610657 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268229.646636177 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268229.652632091 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268229.657621389 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268229.666599729  => 4294967295:4294967295
1797268229.671609170 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268229.676586644 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268229.681619556 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268229.687062072 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268229.693582438 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268229.698605134 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268229.704582703 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268229.709140007 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268229.713238042  => 4294967295:4294967295
1797268229.722180191 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268229.730598661 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268229.735586364 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268229.740601514 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268229.745344204 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268229.750745940 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268229.755383620 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268229.761373896 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268229.767111418  => 4294967295:4294967295
1797268229.772434988 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268229.778416796 c506-081.stampede3.tacc.utexas.edu.833348env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268229.782566753 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268229.787334721 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268229.794795828 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268229.800684873 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268229.806871065 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268229.814753867 c506-081.stampede3.tacc.utexas.edu.833349env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268229.819661722 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268229.827658805 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268229.838636889 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.843697452 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268229.851743415 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.859634551 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268229.864666173 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268229.870586280 c506-081.stampede3.tacc.utexas.edu.833347env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268229.875599509 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268229.881598557 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268229.887590604 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268229.894036050 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268229.902663168 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268229.910620570 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268229.916648421 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268229.921642666 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268229.929567852 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268229.937731371 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268229.945591064 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268229.953639982 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268229.958682213 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268229.966725902  => 4294967295:4294967295
1797268229.974673215 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268229.979607141 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268229.985570925 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268229.993146629 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268230.001599282  => 4294967295:4294967295
1797268230.011871695 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.019636308 c506-081.stampede3.tacc.utexas.edu.833350env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.024670442 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.032604321 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.037689857 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268230.045589620 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268230.053553768 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268230.061571241 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268230.070538947 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268230.078513891 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268230.086534588 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268230.095523550 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268230.099963459  => 4294967295:4294967295
1797268230.109579497 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.117542927 c506-081.stampede3.tacc.utexas.edu.833351env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.125059329 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.130705737 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.137606268 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.142636827 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.147624731 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.152662658 c506-081.stampede3.tacc.utexas.edu.833352env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.157621265 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.164625846 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.170611736 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.175609625 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.180287925 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.185280352 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.190641739 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.195604083 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.200613715 c506-093.stampede3.tacc.utexas.edu.2014666env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.205617015 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.210619915 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.218633066 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.227114646 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.235639653 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.243616419 c506-093.stampede3.tacc.utexas.edu.2014663env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.251577890 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.259553565 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.267539089 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.272665102 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.277614027 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.282358987 c506-093.stampede3.tacc.utexas.edu.2014664env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.287609193 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.297588470 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.302600828 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.307596151 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.312592174 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.317591130 c506-093.stampede3.tacc.utexas.edu.2014665env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.324908289 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.332613428 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.337095980 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.342585620 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.350591955 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.358575090 c506-093.stampede3.tacc.utexas.edu.2014667env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.366604840 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.374604191 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.382585374 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.390604361 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.398588203 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.406581520 c506-093.stampede3.tacc.utexas.edu.2014668env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.414605501 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.422601467 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.430587187 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.438134365 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.446618080 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.451993919 c498-043.stampede3.tacc.utexas.edu.540476env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.463626811 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.471612771 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.479618337 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.484599848 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.492118560 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.497629510 c498-043.stampede3.tacc.utexas.edu.540471env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.502591295 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.510601995 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.516584558 c498-043.stampede3.tacc.utexas.edu.540472env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.521613063 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.529613252 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.537585470 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.545098739 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.553589216 c498-043.stampede3.tacc.utexas.edu.540473env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.561586460 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.572104147 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.580581145 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.588588703 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.596581563 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.604591098 c498-043.stampede3.tacc.utexas.edu.540474env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.609613379 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.618594768 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.623599979 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.628582594 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.633600959 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268230.638595376 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268230.643575207 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.648607551 c498-043.stampede3.tacc.utexas.edu.540475env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.653602148 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.661625598 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.669181551 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.677645858 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.685594996 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.693572361 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.701116919 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.709592163 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.720580748 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268230.728581501 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268230.736104543 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268230.744608294 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268230.756588913 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268230.762582658 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268230.772558164 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268230.783542254 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268230.791544293 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268230.796556715 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.804553818 c498-071.stampede3.tacc.utexas.edu.73705env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.812564195 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.820563584 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.825558168 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.833554254 c479-092.stampede3.tacc.utexas.edu.380660env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.839579009 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.845543780 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.850569182 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.860572005 c479-092.stampede3.tacc.utexas.edu.380661env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.865412478 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.874849050 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.885618034 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.893612204 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.904532902 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268230.913561530 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268230.923659022 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268230.929554773 c479-092.stampede3.tacc.utexas.edu.380662env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268230.948519178 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268230.960578081 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268230.967573831 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.984564160 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268230.994565288 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268230.999569656 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.008549662 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.019523034 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.029578473 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.034233186 c479-092.stampede3.tacc.utexas.edu.380663env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.039579333 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.044560209 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.049583969 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.054578107 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.059158543 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.064602279 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.069576180 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.074584721 c479-092.stampede3.tacc.utexas.edu.380664env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.079565296 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.084565064 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.089299565 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.097952230 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.106628365 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.111578625 c498-071.stampede3.tacc.utexas.edu.73703env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.118570754 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.123563985 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.131627430 c479-092.stampede3.tacc.utexas.edu.380665env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.136590939 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.145591402 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.153622966 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.161676635 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.169625928 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.177620272 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.185153730 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.193644477 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.201622965 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.209626387 c498-071.stampede3.tacc.utexas.edu.73704env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.217155791 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.225614592 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.233574794 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.239528810 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.246613166 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.254575055 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268231.260551012 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268231.269564082 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268231.276540756 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.285600763 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268231.293623951 0: Disabled (default),
1797268231.301630572 1: Enable multirail across all available HFIs,
1797268231.307833503 2: Enable multirail within socket.
1797268231.315217329 	 For multirail within a socket, we try to find at
1797268231.325616451 	 least one HFI on the same socket as current task.
1797268231.333630463 	 If none found, we continue to use other HFIs within
1797268231.341616799 	 the system. => 0
1797268231.352610862 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268231.359327849 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268231.365565176 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268231.371569685 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.377581206 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.385579524 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.394598825 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.402586487 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.410593936 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.418613112 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.426608819 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.433605374 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268231.441664133 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268231.446649271 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268231.454600538 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268231.460575560 c506-081.stampede3.tacc.utexas.edu.833349env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268231.468597400 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.478618476 c498-071.stampede3.tacc.utexas.edu.73700env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.485592284 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.493614344 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.500637979 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.508610063 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268231.516576566 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268231.524895611 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268231.532676292 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.544612628 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268231.552625955 0: Disabled (default),
1797268231.557632143 1: Enable multirail across all available HFIs,
1797268231.562624215 2: Enable multirail within socket.
1797268231.570617106 	 For multirail within a socket, we try to find at
1797268231.578624881 	 least one HFI on the same socket as current task.
1797268231.586180955 	 If none found, we continue to use other HFIs within
1797268231.594628408 	 the system. => 0
1797268231.602638815 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268231.610637218 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268231.618598291 c506-081.stampede3.tacc.utexas.edu.833347env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268231.626615229 c506-081.stampede3.tacc.utexas.edu.833347env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268231.634623809 c506-081.stampede3.tacc.utexas.edu.833347env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268231.639614891 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268231.646622431 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268231.654611984 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268231.662600016 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268231.667611829 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268231.675619792 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268231.683575799 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268231.691583744 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268231.699213360 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.710584600 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268231.718127044 0: Disabled (default),
1797268231.729594538 1: Enable multirail across all available HFIs,
1797268231.739201551 2: Enable multirail within socket.
1797268231.745594707 	 For multirail within a socket, we try to find at
1797268231.750579050 	 least one HFI on the same socket as current task.
1797268231.756074987 	 If none found, we continue to use other HFIs within
1797268231.760611434 	 the system. => 0
1797268231.765569722 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268231.770592220 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.775583613 c498-071.stampede3.tacc.utexas.edu.73701env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.785581688 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.790566719 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.795573494 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.802575000 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.807180513 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268231.812466023 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268231.818578944 c506-081.stampede3.tacc.utexas.edu.833348env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268231.823592322 c506-081.stampede3.tacc.utexas.edu.833348env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268231.828564928 c506-081.stampede3.tacc.utexas.edu.833348env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268231.833171600 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268231.838581207 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268231.846605572 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268231.851561828 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268231.857567506 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268231.865126174 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268231.870394155 c498-071.stampede3.tacc.utexas.edu.73702env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268231.880612071 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268231.888593524 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268231.893540710 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268231.898565601 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.906601343 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268231.914599694 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268231.922623933 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268231.930653357 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268231.938642788 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268231.947620402 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268231.955610767 c506-081.stampede3.tacc.utexas.edu.833349env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268231.965706891 c506-081.stampede3.tacc.utexas.edu.833349env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268231.971008471 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268231.980151302 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268231.988667274 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268231.996684875 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268232.004614983 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268232.009621532 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268232.017625575 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268232.022263022 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.030625340 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.035592000 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268232.042579928 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.047563426 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.052572588 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268232.058563782 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.064540154 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268232.070567622 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268232.075547435 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268232.081608390 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268232.086559629 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268232.094549021 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268232.102522512 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268232.108560603 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268232.115574354 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268232.120580946 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268232.126291334 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268232.134601664 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268232.139385718 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268232.147626218 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268232.155620846 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268232.160557182 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268232.168569829 0: Disabled (default),
1797268232.173563028 1: Enable multirail across all available HFIs,
1797268232.178601579 2: Enable multirail within socket.
1797268232.184266336 	 For multirail within a socket, we try to find at
1797268232.189584263 	 least one HFI on the same socket as current task.
1797268232.200637220 	 If none found, we continue to use other HFIs within
1797268232.208635529 	 the system. => 0
1797268232.213229133 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268232.219599912 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268232.227587932 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268232.232627004 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268232.238608363 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268232.243224797 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268232.250623843 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268232.258146020 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268232.266623738 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268232.271555597 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268232.276615883 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268232.284628207 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268232.293184068 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268232.301618111 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268232.309613518 0: Disabled (default),
1797268232.317601505 1: Enable multirail across all available HFIs,
1797268232.328609687 2: Enable multirail within socket.
1797268232.336610474 	 For multirail within a socket, we try to find at
1797268232.344624451 	 least one HFI on the same socket as current task.
1797268232.348591368 	 If none found, we continue to use other HFIs within
1797268232.356611325 	 the system. => 0
1797268232.361583172 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268232.370605913 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268232.378606476 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268232.389623247 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268232.397176082 c506-081.stampede3.tacc.utexas.edu.833350env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268232.402677429 c506-081.stampede3.tacc.utexas.edu.833350env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268232.407599480 c506-081.stampede3.tacc.utexas.edu.833350env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268232.413583558 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268232.418632322 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268232.423584805 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268232.430575385 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268232.435549463 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268232.446568404 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268232.452526030 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268232.457553283 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268232.465302017 c506-081.stampede3.tacc.utexas.edu.833351env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268232.473550400 c506-081.stampede3.tacc.utexas.edu.833351env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268232.483546105 c506-081.stampede3.tacc.utexas.edu.833351env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268232.488314826 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268232.498217359 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268232.503590131 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268232.508745248 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268232.513758720 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268232.518614481 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268232.523609447 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268232.528608330 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268232.538683766 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268232.546612434 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268232.551597261 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268232.556303584 0: Disabled (default),
1797268232.561601382 1: Enable multirail across all available HFIs,
1797268232.566608954 2: Enable multirail within socket.
1797268232.572587626 	 For multirail within a socket, we try to find at
1797268232.577607390 	 least one HFI on the same socket as current task.
1797268232.588312356 	 If none found, we continue to use other HFIs within
1797268232.593581781 	 the system. => 0
1797268232.601579925 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268232.609538939 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268232.618663070 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268232.625688976 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268232.630603336 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268232.638613196 0: Disabled (default),
1797268232.644611120 1: Enable multirail across all available HFIs,
1797268232.653564628 2: Enable multirail within socket.
1797268232.658162126 	 For multirail within a socket, we try to find at
1797268232.662196197 	 least one HFI on the same socket as current task.
1797268232.666589510 	 If none found, we continue to use other HFIs within
1797268232.673617090 	 the system. => 0
1797268232.681180985 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.688626910 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268232.696652310 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268232.704637175 c506-081.stampede3.tacc.utexas.edu.833352env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268232.712660942 c506-081.stampede3.tacc.utexas.edu.833352env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268232.720604046 c506-081.stampede3.tacc.utexas.edu.833352env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268232.728143259 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268232.735091058 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268232.742634986 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268232.750660142 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.758177408 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268232.769631683 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268232.777126830 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268232.784654149 0: Disabled (default),
1797268232.792613620 1: Enable multirail across all available HFIs,
1797268232.800621422 2: Enable multirail within socket.
1797268232.804619178 	 For multirail within a socket, we try to find at
1797268232.812096331 	 least one HFI on the same socket as current task.
1797268232.816564669 	 If none found, we continue to use other HFIs within
1797268232.824128908 	 the system. => 0
1797268232.833652774 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268232.838198483 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268232.842192606 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268232.845958598 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.854657923 c506-093.stampede3.tacc.utexas.edu.2014666env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268232.862106585 c506-093.stampede3.tacc.utexas.edu.2014666env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268232.869140886 c506-093.stampede3.tacc.utexas.edu.2014666env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268232.876163776 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268232.880262569 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268232.884257227 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268232.887889237 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268232.892127506 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.896212177 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268232.900202419 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268232.904172029 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268232.908353820 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268232.912202616 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268232.916125175 0: Disabled (default),
1797268232.920245519 1: Enable multirail across all available HFIs,
1797268232.924594483 2: Enable multirail within socket.
1797268232.929179644 	 For multirail within a socket, we try to find at
1797268232.933581984 	 least one HFI on the same socket as current task.
1797268232.940610157 	 If none found, we continue to use other HFIs within
1797268232.945585960 	 the system. => 0
1797268232.950573438 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268232.958621240 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268232.966647510 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268232.970622203 c506-093.stampede3.tacc.utexas.edu.2014667env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268232.975590964 c506-093.stampede3.tacc.utexas.edu.2014667env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268232.983630688 c506-093.stampede3.tacc.utexas.edu.2014667env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268232.991634517 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268232.996580590 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268233.001582541 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268233.006576853 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.011243926 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.015642494 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.023607847 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268233.031611466 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.039589710 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.044553559 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268233.049275773 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268233.060695412 c506-093.stampede3.tacc.utexas.edu.2014668env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268233.068694684 c506-093.stampede3.tacc.utexas.edu.2014668env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268233.077163050 c506-093.stampede3.tacc.utexas.edu.2014668env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268233.085699003 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268233.093620201 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268233.104623075 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268233.112612195 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.120644634 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.128647799 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268233.136616777 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.144139462 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.151609676 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268233.159134908 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268233.166106094 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268233.173147373 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.181164522 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268233.188096963 0: Disabled (default),
1797268233.195134626 1: Enable multirail across all available HFIs,
1797268233.202114040 2: Enable multirail within socket.
1797268233.209087129 	 For multirail within a socket, we try to find at
1797268233.216184562 	 least one HFI on the same socket as current task.
1797268233.223105502 	 If none found, we continue to use other HFIs within
1797268233.230108320 	 the system. => 0
1797268233.233838512 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.241601090 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.249612513 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268233.257606065 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268233.265611516 c506-093.stampede3.tacc.utexas.edu.2014663env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268233.270624702 c506-093.stampede3.tacc.utexas.edu.2014663env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268233.275572283 c506-093.stampede3.tacc.utexas.edu.2014663env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268233.280590176 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268233.288619304 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268233.296565547 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268233.304610130 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.311557882 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.319629810 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268233.327615186 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268233.332552002 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268233.337574440 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268233.342561302 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.347567786 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268233.352339296 0: Disabled (default),
1797268233.359818141 1: Enable multirail across all available HFIs,
1797268233.364634669 2: Enable multirail within socket.
1797268233.369381947 	 For multirail within a socket, we try to find at
1797268233.373562425 	 least one HFI on the same socket as current task.
1797268233.378609406 	 If none found, we continue to use other HFIs within
1797268233.383636416 	 the system. => 0
1797268233.391230244 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.399632243 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268233.407646921 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268233.415639117 c506-093.stampede3.tacc.utexas.edu.2014664env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268233.420396765 c506-093.stampede3.tacc.utexas.edu.2014664env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268233.425604422 c506-093.stampede3.tacc.utexas.edu.2014664env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268233.433630733 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268233.441790593 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268233.448681540 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268233.456702332 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268233.464852690 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.472686014 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.480654300 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.488645867 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268233.496680056 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268233.508712635 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268233.516685306 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.524645295 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268233.534649225 0: Disabled (default),
1797268233.542627823 1: Enable multirail across all available HFIs,
1797268233.550637770 2: Enable multirail within socket.
1797268233.561636662 	 For multirail within a socket, we try to find at
1797268233.566641755 	 least one HFI on the same socket as current task.
1797268233.571622644 	 If none found, we continue to use other HFIs within
1797268233.576609147 	 the system. => 0
1797268233.581653571 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.586626175 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268233.591624680 c504-023.stampede3.tacc.utexas.edu.312074env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268233.596645522 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268233.601599650 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268233.606620585 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268233.611597950 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268233.621592698 c506-093.stampede3.tacc.utexas.edu.2014665env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268233.626626259 c506-093.stampede3.tacc.utexas.edu.2014665env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268233.632621473 c506-093.stampede3.tacc.utexas.edu.2014665env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268233.637643860 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268233.642319304 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268233.647457333 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268233.652622212 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.660631828 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.668630800 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.673626526 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268233.678373625 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.683614753 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.688638132 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.693630838 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268233.698606596 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.706664170 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.711616250 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268233.716659943 c504-023.stampede3.tacc.utexas.edu.312075env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268233.725658751 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268233.733683981 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268233.738118444 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.743387619 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268233.749612763 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.757609746 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.764662260 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268233.769609615 c504-023.stampede3.tacc.utexas.edu.312073env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268233.774610148 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268233.779592741 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268233.784586911 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.789637511 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268233.794650542 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268233.802733593 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268233.807676627 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268233.812719535 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.820641348 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268233.828127730 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268233.839652401 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.847631894 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268233.853624253 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268233.858623282 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268233.866624061 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268233.874622132 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.882182659 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268233.887632660 0: Disabled (default),
1797268233.895620982 1: Enable multirail across all available HFIs,
1797268233.903637841 2: Enable multirail within socket.
1797268233.911635243 	 For multirail within a socket, we try to find at
1797268233.919618109 	 least one HFI on the same socket as current task.
1797268233.927615343 	 If none found, we continue to use other HFIs within
1797268233.935684619 	 the system. => 0
1797268233.943666992 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268233.951675075 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268233.959621182 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268233.967595273 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268233.975598378 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268233.983615476 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268233.991602856 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268233.999599228 0: Disabled (default),
1797268234.007625482 1: Enable multirail across all available HFIs,
1797268234.015620948 2: Enable multirail within socket.
1797268234.023634083 	 For multirail within a socket, we try to find at
1797268234.031645216 	 least one HFI on the same socket as current task.
1797268234.039623460 	 If none found, we continue to use other HFIs within
1797268234.047617621 	 the system. => 0
1797268234.052630593 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268234.057615680 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268234.065626978 c498-043.stampede3.tacc.utexas.edu.540471env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.070622782 c498-043.stampede3.tacc.utexas.edu.540471env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268234.075522173 c498-043.stampede3.tacc.utexas.edu.540471env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268234.080634569 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268234.085627770 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268234.090610651 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268234.095632943 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268234.100289714 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268234.108628807 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268234.116588002 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268234.124619561 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268234.132609018 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268234.140584052 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268234.148666028 0: Disabled (default),
1797268234.156803265 1: Enable multirail across all available HFIs,
1797268234.161793593 2: Enable multirail within socket.
1797268234.169224815 	 For multirail within a socket, we try to find at
1797268234.177637622 	 least one HFI on the same socket as current task.
1797268234.185648009 	 If none found, we continue to use other HFIs within
1797268234.193640428 	 the system. => 0
1797268234.201623833 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268234.209643580 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268234.217631917 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268234.225624345 c498-043.stampede3.tacc.utexas.edu.540472env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.233624854 c498-043.stampede3.tacc.utexas.edu.540472env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268234.241616319 c498-043.stampede3.tacc.utexas.edu.540472env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268234.249109363 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268234.254393797 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268234.262607972 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268234.270631753 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268234.278648565 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268234.286620163 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268234.291630059 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268234.296606527 0: Disabled (default),
1797268234.301605356 1: Enable multirail across all available HFIs,
1797268234.306273388 2: Enable multirail within socket.
1797268234.311636714 	 For multirail within a socket, we try to find at
1797268234.316610121 	 least one HFI on the same socket as current task.
1797268234.321664764 	 If none found, we continue to use other HFIs within
1797268234.326640242 	 the system. => 0
1797268234.334650912 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268234.339633477 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268234.347646908 c498-043.stampede3.tacc.utexas.edu.540473env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.352613526 c498-043.stampede3.tacc.utexas.edu.540473env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268234.357637270 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268234.362624605 c498-043.stampede3.tacc.utexas.edu.540473env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268234.367259423 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268234.372623980 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268234.380697247 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268234.388736111 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268234.394343715 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268234.402633606 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268234.410619548 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268234.418634766 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268234.426618209 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268234.434611768 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268234.444648694 0: Disabled (default),
1797268234.452143264 1: Enable multirail across all available HFIs,
1797268234.460589207 2: Enable multirail within socket.
1797268234.468098045 	 For multirail within a socket, we try to find at
1797268234.476625561 	 least one HFI on the same socket as current task.
1797268234.484657688 	 If none found, we continue to use other HFIs within
1797268234.492626521 	 the system. => 0
1797268234.500740327 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268234.508672392 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268234.513634160 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268234.521667637 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268234.529658046 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268234.537650054 c498-043.stampede3.tacc.utexas.edu.540474env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.545146521 c498-043.stampede3.tacc.utexas.edu.540474env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268234.553627632 c498-043.stampede3.tacc.utexas.edu.540474env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268234.561648878 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268234.569174184 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268234.577154576 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268234.585644896 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268234.593158443 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268234.601717960 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268234.609675768 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268234.617686620 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268234.625608273 0: Disabled (default),
1797268234.633615115 1: Enable multirail across all available HFIs,
1797268234.641603948 2: Enable multirail within socket.
1797268234.649613583 	 For multirail within a socket, we try to find at
1797268234.659632162 	 least one HFI on the same socket as current task.
1797268234.664627244 	 If none found, we continue to use other HFIs within
1797268234.672657804 	 the system. => 0
1797268234.680634024 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268234.688638739 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268234.693627846 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268234.698231627 c479-092.stampede3.tacc.utexas.edu.380663env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.703288811 c498-043.stampede3.tacc.utexas.edu.540475env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.710643442 c498-043.stampede3.tacc.utexas.edu.540475env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268234.715623986 c498-043.stampede3.tacc.utexas.edu.540475env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268234.720637105 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268234.725611754 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268234.733640240 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268234.741617404 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268234.749643112 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268234.757628505 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268234.762603079 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268234.767637411 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268234.773040848 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268234.778608036 0: Disabled (default),
1797268234.783629293 1: Enable multirail across all available HFIs,
1797268234.788034877 2: Enable multirail within socket.
1797268234.793598564 	 For multirail within a socket, we try to find at
1797268234.798615092 	 least one HFI on the same socket as current task.
1797268234.803594488 	 If none found, we continue to use other HFIs within
1797268234.808609896 	 the system. => 0
1797268234.817635889 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268234.825683700 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268234.833643061 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268234.838608974 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268234.846605937 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268234.854624841 0: Disabled (default),
1797268234.862603553 1: Enable multirail across all available HFIs,
1797268234.870630326 2: Enable multirail within socket.
1797268234.878628175 	 For multirail within a socket, we try to find at
1797268234.886105159 	 least one HFI on the same socket as current task.
1797268234.894617060 	 If none found, we continue to use other HFIs within
1797268234.902635506 	 the system. => 0
1797268234.907620793 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268234.916629428 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268234.924647701 c479-092.stampede3.tacc.utexas.edu.380665env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268234.932610436 c479-092.stampede3.tacc.utexas.edu.380665env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268234.940597993 c479-092.stampede3.tacc.utexas.edu.380665env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268234.945619729 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268234.950613855 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268234.955614539 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268234.960620862 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268234.964675745 c504-023.stampede3.tacc.utexas.edu.312070env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268234.969597979 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268234.979588090 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268234.987136415 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268234.995603173 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268235.003608308 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268235.011595068 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268235.016688741 c498-043.stampede3.tacc.utexas.edu.540476env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268235.024716713 c498-043.stampede3.tacc.utexas.edu.540476env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268235.032183044 c498-043.stampede3.tacc.utexas.edu.540476env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268235.040689601 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268235.048743152 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268235.053653249 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268235.061654850 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268235.069636706 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268235.077654289 c504-023.stampede3.tacc.utexas.edu.312071env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268235.087156618 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268235.095627438 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268235.103640260 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.111613153 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268235.119644859 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268235.127645936 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268235.135656040 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268235.143619466 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268235.151124611 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.159605859 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268235.167598699 0: Disabled (default),
1797268235.175602915 1: Enable multirail across all available HFIs,
1797268235.183589119 2: Enable multirail within socket.
1797268235.191129929 	 For multirail within a socket, we try to find at
1797268235.201607085 	 least one HFI on the same socket as current task.
1797268235.209142720 	 If none found, we continue to use other HFIs within
1797268235.217631211 	 the system. => 0
1797268235.225648739 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268235.233631172 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268235.241641866 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268235.249710910 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268235.259708386 c504-023.stampede3.tacc.utexas.edu.312072env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268235.267255450 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268235.272609223 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268235.280625155 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.288623158 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268235.296143617 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268235.305089677 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268235.313611523 c479-092.stampede3.tacc.utexas.edu.380660env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268235.321606484 c479-092.stampede3.tacc.utexas.edu.380660env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268235.329621604 c479-092.stampede3.tacc.utexas.edu.380660env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268235.337623646 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268235.345141960 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268235.356624144 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268235.361600378 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268235.369618914 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268235.374605020 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268235.382591257 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268235.390635446 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.398652168 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268235.406620248 0: Disabled (default),
1797268235.414642475 1: Enable multirail across all available HFIs,
1797268235.422623487 2: Enable multirail within socket.
1797268235.430641929 	 For multirail within a socket, we try to find at
1797268235.438647440 	 least one HFI on the same socket as current task.
1797268235.446638814 	 If none found, we continue to use other HFIs within
1797268235.451636004 	 the system. => 0
1797268235.456618369 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268235.461669073 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268235.466682675 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268235.471939850 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.476682179 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268235.485658660 0: Disabled (default),
1797268235.490677831 1: Enable multirail across all available HFIs,
1797268235.495635619 2: Enable multirail within socket.
1797268235.500622766 	 For multirail within a socket, we try to find at
1797268235.505235815 	 least one HFI on the same socket as current task.
1797268235.510602895 	 If none found, we continue to use other HFIs within
1797268235.515594197 	 the system. => 0
1797268235.520222068 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268235.525264876 c504-024.stampede3.tacc.utexas.edu.393294env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268235.530587958 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268235.535601211 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268235.543643446 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268235.556647440 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268235.561638524 c479-092.stampede3.tacc.utexas.edu.380661env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268235.567634793 c479-092.stampede3.tacc.utexas.edu.380661env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268235.572627227 c479-092.stampede3.tacc.utexas.edu.380661env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268235.577274454 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268235.582385556 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268235.587637183 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268235.593596582 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268235.598257593 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268235.606643964 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268235.611600790 c504-024.stampede3.tacc.utexas.edu.393293env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268235.616623303 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268235.621615216 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268235.629586638 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.637603984 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268235.645647392 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268235.653103523 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268235.661612445 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268235.669106931 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268235.677620023 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.685596975 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268235.693736582 0: Disabled (default),
1797268235.697954240 1: Enable multirail across all available HFIs,
1797268235.706670735 2: Enable multirail within socket.
1797268235.714640820 	 For multirail within a socket, we try to find at
1797268235.722641663 	 least one HFI on the same socket as current task.
1797268235.730640431 	 If none found, we continue to use other HFIs within
1797268235.738647864 	 the system. => 0
1797268235.743654910 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.751642993 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268235.759632256 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.767637035 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268235.775644194 0: Disabled (default),
1797268235.783626989 1: Enable multirail across all available HFIs,
1797268235.791626843 2: Enable multirail within socket.
1797268235.799630962 	 For multirail within a socket, we try to find at
1797268235.807624177 	 least one HFI on the same socket as current task.
1797268235.812635088 	 If none found, we continue to use other HFIs within
1797268235.820158330 	 the system. => 0
1797268235.828636231 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268235.836599209 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268235.844148738 c479-092.stampede3.tacc.utexas.edu.380662env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268235.852615012 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268235.860611885 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268235.868140463 c498-071.stampede3.tacc.utexas.edu.73700env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268235.876628581 c498-071.stampede3.tacc.utexas.edu.73700env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268235.884649483 c498-071.stampede3.tacc.utexas.edu.73700env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268235.892659116 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268235.900639602 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268235.915687704 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268235.924650141 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268235.932648239 c504-024.stampede3.tacc.utexas.edu.393295env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268235.943629010 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268235.951624943 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268235.959617758 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268235.967636136 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268235.972639641 c479-092.stampede3.tacc.utexas.edu.380662env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268235.980608436 c479-092.stampede3.tacc.utexas.edu.380662env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268235.988613080 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268235.993294861 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.001621080 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.006647671 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.014622739 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.022594879 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268236.030587996 c504-024.stampede3.tacc.utexas.edu.393296env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268236.038142104 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268236.046623312 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268236.054606333 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.062623065 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268236.070786676 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268236.077648149 c496-011.stampede3.tacc.utexas.edu.720466env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268236.085636521 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268236.090639041 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268236.095371987 c479-092.stampede3.tacc.utexas.edu.380663env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268236.101634487 c479-092.stampede3.tacc.utexas.edu.380663env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268236.106638170 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268236.112583146 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.119663860 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.127754949 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.132690372 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.140629029 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268236.146632334 0: Disabled (default),
1797268236.151601323 1: Enable multirail across all available HFIs,
1797268236.156619971 2: Enable multirail within socket.
1797268236.165636224 	 For multirail within a socket, we try to find at
1797268236.173642090 	 least one HFI on the same socket as current task.
1797268236.181629545 	 If none found, we continue to use other HFIs within
1797268236.189141454 	 the system. => 0
1797268236.197640049 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268236.205608024 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268236.213642609 c498-071.stampede3.tacc.utexas.edu.73701env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268236.221604981 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268236.229616669 c504-024.stampede3.tacc.utexas.edu.393297env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268236.237606032 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268236.245608009 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268236.253144411 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.261605764 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268236.269594500 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268236.277608631 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268236.285609949 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268236.293618977 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.301619166 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268236.309605649 0: Disabled (default),
1797268236.317608720 1: Enable multirail across all available HFIs,
1797268236.325643920 2: Enable multirail within socket.
1797268236.330639470 	 For multirail within a socket, we try to find at
1797268236.335598880 	 least one HFI on the same socket as current task.
1797268236.344308228 	 If none found, we continue to use other HFIs within
1797268236.349641754 	 the system. => 0
1797268236.354850622 c498-071.stampede3.tacc.utexas.edu.73701env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268236.360621817 c498-071.stampede3.tacc.utexas.edu.73701env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268236.369641861 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268236.377632817 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.385580629 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.390772305 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.399613812 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268236.407127515 c504-024.stampede3.tacc.utexas.edu.393298env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268236.415615900 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268236.423627038 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268236.431607584 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.439623312 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268236.450610458 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268236.458628537 c496-011.stampede3.tacc.utexas.edu.720468env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268236.463610177 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268236.468612667 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268236.473635760 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.478624873 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268236.483026132 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268236.488643979 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268236.494638887 c479-092.stampede3.tacc.utexas.edu.380664env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268236.503611617 c479-092.stampede3.tacc.utexas.edu.380664env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268236.511587555 c479-092.stampede3.tacc.utexas.edu.380664env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268236.519624784 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268236.525599680 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.533129259 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.541602498 c498-071.stampede3.tacc.utexas.edu.73702env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268236.549627598 c498-071.stampede3.tacc.utexas.edu.73702env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268236.557661367 c498-071.stampede3.tacc.utexas.edu.73702env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268236.562685341 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268236.568644919 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.576670204 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.581611792 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.587612519 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.594644423 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268236.603612130 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.611630565 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268236.616643311 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268236.621653128 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268236.626638512 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.631639625 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268236.636597240 0: Disabled (default),
1797268236.641646511 1: Enable multirail across all available HFIs,
1797268236.646616885 2: Enable multirail within socket.
1797268236.654151772 	 For multirail within a socket, we try to find at
1797268236.662137974 	 least one HFI on the same socket as current task.
1797268236.670619177 	 If none found, we continue to use other HFIs within
1797268236.678643150 	 the system. => 0
1797268236.686612676 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268236.694626539 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268236.702631317 c498-071.stampede3.tacc.utexas.edu.73703env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268236.710653813 c498-071.stampede3.tacc.utexas.edu.73703env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268236.718631551 c498-071.stampede3.tacc.utexas.edu.73703env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268236.726602229 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268236.734654505 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.742594175 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.750590419 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.760687790 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268236.765707476 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268236.773224766 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268236.781694619 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.786742418 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268236.797683268 0: Disabled (default),
1797268236.802648478 1: Enable multirail across all available HFIs,
1797268236.810157450 2: Enable multirail within socket.
1797268236.815639245 	 For multirail within a socket, we try to find at
1797268236.820620931 	 least one HFI on the same socket as current task.
1797268236.828641247 	 If none found, we continue to use other HFIs within
1797268236.836573884 	 the system. => 0
1797268236.841648140 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268236.846623315 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268236.851596989 c498-071.stampede3.tacc.utexas.edu.73704env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268236.856633880 c498-071.stampede3.tacc.utexas.edu.73704env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268236.861643516 c498-071.stampede3.tacc.utexas.edu.73704env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268236.866642463 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268236.871644227 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268236.876603542 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268236.881636797 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268236.889158794 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268236.895594608 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268236.900593597 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268236.905597179 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268236.913101383 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268236.921596671 0: Disabled (default),
1797268236.929612569 1: Enable multirail across all available HFIs,
1797268236.934648732 2: Enable multirail within socket.
1797268236.942646728 	 For multirail within a socket, we try to find at
1797268236.947621766 	 least one HFI on the same socket as current task.
1797268236.955637089 	 If none found, we continue to use other HFIs within
1797268236.963640424 	 the system. => 0
1797268236.971171170 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268236.979627235 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268236.987629056 c498-071.stampede3.tacc.utexas.edu.73705env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268236.996621215 c498-071.stampede3.tacc.utexas.edu.73705env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268237.001707808 c498-071.stampede3.tacc.utexas.edu.73705env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268237.009720112 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268237.014627625 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268237.019263653 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268237.024644333 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268237.029593063 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268237.034624506 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268237.039590644 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268237.044620327 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268237.052619649 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268237.058221529 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268237.063604187 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268237.071584486 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268237.076024046 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268237.081600546 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268237.089630328 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268237.095611657 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268237.101606730 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268237.106575147 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268237.111611502 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268237.116642990 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268237.121624014  => 4294967295:4294967295
1797268237.126645495 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268237.130704306  => 4294967295:4294967295
1797268237.135636076 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268237.140653402 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268237.148630930 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268237.153643510 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268237.158643687 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268237.163633741 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268237.168603471 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.173613833 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.178632744 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268237.183609988  => 4294967295:4294967295
1797268237.190638095 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.195637300 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.199950519 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.208687230 c505-021.stampede3.tacc.utexas.edu.308236env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.220176139 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.225650394 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.230280562 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.235617581 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.240605492 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.246606959 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.251619364 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.256611500 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.261594650 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.266599647 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.273591762 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.281580980 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.289746926 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.297679334 c505-021.stampede3.tacc.utexas.edu.308237env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.302661787 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.310636956 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.315632712 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.320230572 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.328166187 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.336663233 c505-021.stampede3.tacc.utexas.edu.308238env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.344652172 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.352646076 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.360643547 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.368627529 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.374617743 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.382630699 c505-021.stampede3.tacc.utexas.edu.308233env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.393632025 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.401627339 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.408652862 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.415626135 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.420397398 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.428376260 c505-021.stampede3.tacc.utexas.edu.308234env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.433694247 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.441104824 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.446312102 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.451606668 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.456609136 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.461616558 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.466649492 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.471629075 c505-021.stampede3.tacc.utexas.edu.308235env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.476603588 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.481629756 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.486613309 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.494171867 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.502620390 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.510618304 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.518628765 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.527616342 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.535617729 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.543141444 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.551593177 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.559129680 c506-073.stampede3.tacc.utexas.edu.575436env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.567635465 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.572606322 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.577636490 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.582617228 c506-073.stampede3.tacc.utexas.edu.575431env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.587621998 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.592628673 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.597620810 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.602594332 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.607592864 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.612158322 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.617623583 c506-073.stampede3.tacc.utexas.edu.575432env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.625156984 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.633635208 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.641668088 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.653689252 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.662693067 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268237.670612342 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.679621276 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.688609969 c506-073.stampede3.tacc.utexas.edu.575433env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.696618696 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.704636237 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.712625466 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.717622244 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.725626508 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.733644748 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.741153106 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.749124282 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.757643918 c506-073.stampede3.tacc.utexas.edu.575434env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.765602115 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.773626859 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.781641201 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.789621051 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.797606206 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.807645327 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.815632120 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.821637451 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268237.826627385 c506-073.stampede3.tacc.utexas.edu.575435env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268237.831415198 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268237.836621472 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268237.841641677 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.846647774 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.851635072 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.862704020 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.871188236 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.879698937 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268237.887621785 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268237.895628522 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268237.904638934 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268237.912619598 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268237.920602312 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268237.928639620 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268237.936611620 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268237.944625158 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268237.949619388 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268237.957593021 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268237.965611826 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268237.973604605 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268237.981657171 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268237.989345787 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268237.997624689 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268238.005164055 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268238.013644712 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268238.022622480 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268238.030645313 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268238.038629402 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268238.046631663 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268238.054644429 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268238.062622375 c506-093.stampede3.tacc.utexas.edu.2014664env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268238.070623088  => 4294967295:4294967295
1797268238.078952137 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268238.090648176  => 4294967295:4294967295
1797268238.098686259 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268238.106609979 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268238.112653864 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268238.118627436 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268238.126127897 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268238.134604229 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268238.143616712 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268238.151632424 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268238.161749901 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268238.169667112 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268238.177634720 c506-093.stampede3.tacc.utexas.edu.2014663env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268238.185630191  => 4294967295:4294967295
1797268238.193647774 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268238.203635400 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268238.211628958 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268238.219637322 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268238.227633332 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268238.235647807 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268238.243633442 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268238.251150086 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268238.259151647 0: Disabled (default),
1797268238.265101387 1: Enable multirail across all available HFIs,
1797268238.273628823 2: Enable multirail within socket.
1797268238.281615855 	 For multirail within a socket, we try to find at
1797268238.287699124 	 least one HFI on the same socket as current task.
1797268238.293865880 	 If none found, we continue to use other HFIs within
1797268238.303846719 	 the system. => 0
1797268238.311662530 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268238.319799051 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268238.326771905 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268238.335824369 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268238.343664114 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268238.351791882 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268238.359812794 0: Disabled (default),
1797268238.370873837 1: Enable multirail across all available HFIs,
1797268238.378779837 2: Enable multirail within socket.
1797268238.384884005 	 For multirail within a socket, we try to find at
1797268238.392782374 	 least one HFI on the same socket as current task.
1797268238.400825946 	 If none found, we continue to use other HFIs within
1797268238.408783046 	 the system. => 0
1797268238.416763255 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268238.426812278 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268238.434436633 c504-023.stampede3.tacc.utexas.edu.312072env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268238.447825377 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268238.455807527 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268238.463804098 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268238.472816877 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268238.481804261 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268238.490778945 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268238.498821806 c504-023.stampede3.tacc.utexas.edu.312072env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268238.506867548 c504-023.stampede3.tacc.utexas.edu.312072env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268238.514928992 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268238.521702043 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268238.526933522 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268238.532744463 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268238.538768268 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268238.543726569 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268238.551367823 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268238.563440007 c504-023.stampede3.tacc.utexas.edu.312070env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268238.573528115 c504-023.stampede3.tacc.utexas.edu.312070env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268238.581451062 c504-023.stampede3.tacc.utexas.edu.312070env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268238.586762003 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268238.594786531 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268238.602781892 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268238.608755820 c504-023.stampede3.tacc.utexas.edu.312070env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268238.617766066 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268238.623888287 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268238.632797596 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268238.638766701 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268238.644777770 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268238.649741712 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268238.657733557 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268238.665679496 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268238.673651775 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268238.681641040 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268238.689760556 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268238.696743220 0: Disabled (default),
1797268238.704797252 1: Enable multirail across all available HFIs,
1797268238.711791332 2: Enable multirail within socket.
1797268238.716722023 	 For multirail within a socket, we try to find at
1797268238.722680141 	 least one HFI on the same socket as current task.
1797268238.728028401 	 If none found, we continue to use other HFIs within
1797268238.736683659 	 the system. => 0
1797268238.744736746 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268238.752776227 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268238.757747438 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268238.765763715 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268238.773763448 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268238.781235474 0: Disabled (default),
1797268238.789632845 1: Enable multirail across all available HFIs,
1797268238.794639636 2: Enable multirail within socket.
1797268238.800633358 	 For multirail within a socket, we try to find at
1797268238.808640543 	 least one HFI on the same socket as current task.
1797268238.816638767 	 If none found, we continue to use other HFIs within
1797268238.824655039 	 the system. => 0
1797268238.832136103 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268238.840625001 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268238.848625310 c504-023.stampede3.tacc.utexas.edu.312071env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268238.856631999 c504-023.stampede3.tacc.utexas.edu.312071env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268238.864653889 c504-023.stampede3.tacc.utexas.edu.312071env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268238.872636669 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268238.880605567 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268238.888626393 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268238.896629174 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268238.903676874  => 4294967295:4294967295
1797268238.911805525 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268238.917747949 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268238.925786268 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268238.930700494 c504-023.stampede3.tacc.utexas.edu.312071env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268238.938795250 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268238.944751321 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268238.954935452 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268238.966884307 0: Disabled (default),
1797268238.974836988 1: Enable multirail across all available HFIs,
1797268238.982790158 2: Enable multirail within socket.
1797268238.990803149 	 For multirail within a socket, we try to find at
1797268238.998802806 	 least one HFI on the same socket as current task.
1797268239.007831153 	 If none found, we continue to use other HFIs within
1797268239.015802696 	 the system. => 0
1797268239.023758384 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.030224383 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.034337017 c496-011.stampede3.tacc.utexas.edu.720466env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.038480521 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268239.042669128  => 4294967295:4294967295
1797268239.047433806 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.052147244 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.056514198 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.060830107 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.065276669 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.069443904 0: Disabled (default),
1797268239.073379838 1: Enable multirail across all available HFIs,
1797268239.077880305 2: Enable multirail within socket.
1797268239.082596016 	 For multirail within a socket, we try to find at
1797268239.087864005 	 least one HFI on the same socket as current task.
1797268239.092106911 	 If none found, we continue to use other HFIs within
1797268239.096113255 	 the system. => 0
1797268239.099850463 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268239.103832021 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268239.107758673 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.111694692 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.115806495 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.119414747 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.123336877 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.127090944 0: Disabled (default),
1797268239.130780760 1: Enable multirail across all available HFIs,
1797268239.134551821 2: Enable multirail within socket.
1797268239.138614175 	 For multirail within a socket, we try to find at
1797268239.142471201 	 least one HFI on the same socket as current task.
1797268239.146211040 	 If none found, we continue to use other HFIs within
1797268239.150586867 	 the system. => 0
1797268239.155311421 c496-011.stampede3.tacc.utexas.edu.720466env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.160188973 c496-011.stampede3.tacc.utexas.edu.720466env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.165396955 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.169667649 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.173604528 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.178299214 c496-011.stampede3.tacc.utexas.edu.720466env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.182332656 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268239.186589337 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268239.190576203 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268239.194445480 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268239.199028140 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268239.203289507 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268239.207434563 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268239.214164264 c506-082.stampede3.tacc.utexas.edu.595321env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268239.219381250 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268239.223415655 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268239.227148970 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.230920188 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.235035785 c504-023.stampede3.tacc.utexas.edu.312073env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.238740019 c504-023.stampede3.tacc.utexas.edu.312073env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.242762011 c504-023.stampede3.tacc.utexas.edu.312073env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.246702081 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.251164546 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.254950143 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.258842672 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268239.262637673 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268239.266335451 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268239.270241836 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268239.274163615 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268239.278427780 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268239.282078629 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.285960174 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.289774425 c496-011.stampede3.tacc.utexas.edu.720468env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.293454452 c496-011.stampede3.tacc.utexas.edu.720468env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.297185700 c496-011.stampede3.tacc.utexas.edu.720468env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.301015324 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.304866341 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.308892127 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.312827916 c496-011.stampede3.tacc.utexas.edu.720468env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.316729714 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268239.320620416  => 4294967295:4294967295
1797268239.324381581 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268239.328296358 c506-082.stampede3.tacc.utexas.edu.595316env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268239.332040198 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268239.335840050 c504-023.stampede3.tacc.utexas.edu.312073env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.339797584 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268239.343678050 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268239.347646523 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268239.351197550  => 4294967295:4294967295
1797268239.355599830 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.359259645 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.363306248 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.367346305 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.371288768 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.375305940 0: Disabled (default),
1797268239.379318293 1: Enable multirail across all available HFIs,
1797268239.384151271 2: Enable multirail within socket.
1797268239.388320544 	 For multirail within a socket, we try to find at
1797268239.392270291 	 least one HFI on the same socket as current task.
1797268239.396868137 	 If none found, we continue to use other HFIs within
1797268239.401384442 	 the system. => 0
1797268239.405693075 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268239.409837680 c506-082.stampede3.tacc.utexas.edu.595317env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268239.413857393 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268239.417768258 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268239.421718593 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.425799178 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268239.429582159 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.433542186 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.437454411 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.441207548 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.445162933 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.449036520 0: Disabled (default),
1797268239.452638811 1: Enable multirail across all available HFIs,
1797268239.456503262 2: Enable multirail within socket.
1797268239.460323380 	 For multirail within a socket, we try to find at
1797268239.464087586 	 least one HFI on the same socket as current task.
1797268239.467901569 	 If none found, we continue to use other HFIs within
1797268239.471447126 	 the system. => 0
1797268239.475178575 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.479153443 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.482991642 c504-024.stampede3.tacc.utexas.edu.393297env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.487201660 c504-024.stampede3.tacc.utexas.edu.393297env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.491183620 c504-024.stampede3.tacc.utexas.edu.393297env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.495395107 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.499754125 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.504130865 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.507832761 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268239.511667464 c506-082.stampede3.tacc.utexas.edu.595318env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268239.515599486 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268239.519748442 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268239.523996273 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.527990911 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268239.531948490 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.535609523 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.539304276 c504-023.stampede3.tacc.utexas.edu.312074env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.543617438 c504-023.stampede3.tacc.utexas.edu.312074env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.547812517 c504-023.stampede3.tacc.utexas.edu.312074env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.551515287 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.555681321 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.559449490 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.563396167 c504-024.stampede3.tacc.utexas.edu.393297env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.567254390 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268239.571131740 c504-023.stampede3.tacc.utexas.edu.312074env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.575020192 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.578672518 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.582689857 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.586460380 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.590287382 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.594054880 0: Disabled (default),
1797268239.597827118 1: Enable multirail across all available HFIs,
1797268239.601920749 2: Enable multirail within socket.
1797268239.605887734 	 For multirail within a socket, we try to find at
1797268239.609750017 	 least one HFI on the same socket as current task.
1797268239.613457519 	 If none found, we continue to use other HFIs within
1797268239.617081486 	 the system. => 0
1797268239.620899120 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268239.624870726 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268239.628566597 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268239.632175420 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.635950173 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.640365726 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.644703434 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.649714909 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.654343159 0: Disabled (default),
1797268239.658902378 1: Enable multirail across all available HFIs,
1797268239.663279104 2: Enable multirail within socket.
1797268239.674117326 	 For multirail within a socket, we try to find at
1797268239.683901110 	 least one HFI on the same socket as current task.
1797268239.688825331 	 If none found, we continue to use other HFIs within
1797268239.693874598 	 the system. => 0
1797268239.697852919 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268239.701839380 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268239.705676837 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268239.709959457 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.713833058 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.717809676 c504-024.stampede3.tacc.utexas.edu.393298env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.721821464 c504-024.stampede3.tacc.utexas.edu.393298env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.726162624 c504-024.stampede3.tacc.utexas.edu.393298env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.730041790 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.733850426 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.738750139 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.742694848 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268239.746649955 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268239.750602828 c504-023.stampede3.tacc.utexas.edu.312075env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268239.754559112 c504-023.stampede3.tacc.utexas.edu.312075env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268239.758642911 c504-023.stampede3.tacc.utexas.edu.312075env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268239.762338942 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268239.766232833 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268239.769863824 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268239.773819326 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268239.777709593 c504-024.stampede3.tacc.utexas.edu.393298env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.781629645 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268239.785347271 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268239.789179633 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268239.793028220 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268239.796883951 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268239.800754827 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268239.804673937 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268239.808330710 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268239.812270995 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268239.816021415 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268239.819983467 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268239.823810868 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268239.827775995 c506-082.stampede3.tacc.utexas.edu.595319env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268239.831455714 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268239.835334090 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268239.839301057 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.843306385 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268239.846904854 c504-023.stampede3.tacc.utexas.edu.312075env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268239.850604156 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268239.854305135 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268239.858070323 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268239.861904632 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268239.865601217 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268239.869129408 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.872777140 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.876587774 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.880586940 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.884336684 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.888169711 0: Disabled (default),
1797268239.891825071 1: Enable multirail across all available HFIs,
1797268239.895447369 2: Enable multirail within socket.
1797268239.899330599 	 For multirail within a socket, we try to find at
1797268239.903289156 	 least one HFI on the same socket as current task.
1797268239.907357489 	 If none found, we continue to use other HFIs within
1797268239.911638064 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268239.915538810  => 4294967295:4294967295
1797268239.919426304 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268239.923384626 c506-082.stampede3.tacc.utexas.edu.595320env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268239.927231309 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268239.931263894 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268239.935078839 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.938714731 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268239.942775941 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268239.946530596 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268239.950242391 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268239.954043567 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268239.957939765  => 4294967295:4294967295
1797268239.961634364 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268239.965301816 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268239.969278077 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268239.972870772 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268239.976894952 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268239.980875315 0: Disabled (default),
1797268239.984705047 1: Enable multirail across all available HFIs,
1797268239.989130688 2: Enable multirail within socket.
1797268239.992968944 	 For multirail within a socket, we try to find at
1797268239.996826515 	 least one HFI on the same socket as current task.
1797268240.000624029 	 If none found, we continue to use other HFIs within
1797268240.004396625 	 the system. => 0
1797268240.008703337 c498-043.stampede3.tacc.utexas.edu.540475env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.012751414  => 4294967295:4294967295
1797268240.016415297 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.020396230 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.024247137 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.028450188 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.032339147 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.036164307 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.040195816 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.043908510 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.047877059 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.051626451 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.055217709 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268240.058889839 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268240.062758294 c504-024.stampede3.tacc.utexas.edu.393295env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268240.066483148 c504-024.stampede3.tacc.utexas.edu.393295env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268240.070144254 c504-024.stampede3.tacc.utexas.edu.393295env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268240.073869571 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268240.077612977 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268240.081263236 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268240.085143333 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.088992679 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.092811862 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.096694664 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.100660107 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.104330172 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.107969644 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268240.111804820 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.115660969 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.119613350 c479-092.stampede3.tacc.utexas.edu.380662env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.123324994  => 4294967295:4294967295
1797268240.127074710 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.130892442 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.134720036 c504-024.stampede3.tacc.utexas.edu.393295env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268240.138361667 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.141997848 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.145734260 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.149712804 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.153357664 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268240.157358329 c504-021.stampede3.tacc.utexas.edu.3329963env  PSM2_TID                  Tid proto flags (0 disables protocol)    =>0x1
1797268240.161129978 c504-024.stampede3.tacc.utexas.edu.393296env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268240.164828733 c504-024.stampede3.tacc.utexas.edu.393296env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268240.168759045 c504-024.stampede3.tacc.utexas.edu.393296env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268240.172608359 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268240.176506178 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268240.180270781 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268240.184287453 c504-024.stampede3.tacc.utexas.edu.393296env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268240.188656098 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.192682579 c498-043.stampede3.tacc.utexas.edu.540476env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.196686112  => 4294967295:4294967295
1797268240.200422270 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.204285779 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.208295954 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.212692506 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.217317945 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.221293709 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.225281723 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.229164271 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268240.232924351 c504-021.stampede3.tacc.utexas.edu.3329962env  PSM2_TID                  Tid proto flags (0 disables protocol)    =>0x1
1797268240.236792854 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268240.240772390 c506-083.stampede3.tacc.utexas.edu.332804env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268240.244902366 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268240.249026763 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268240.252895954 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268240.256767539 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268240.260531134 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268240.264447784 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.268273016 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268240.272095721 0: Disabled (default),
1797268240.275954974 1: Enable multirail across all available HFIs,
1797268240.279558752 2: Enable multirail within socket.
1797268240.283345832 	 For multirail within a socket, we try to find at
1797268240.288205515 	 least one HFI on the same socket as current task.
1797268240.292872560 	 If none found, we continue to use other HFIs within
1797268240.296784550 	 the system. => 0
1797268240.300834622 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.304800736 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.309214241 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.312985522 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.317115118 c498-071.stampede3.tacc.utexas.edu.73702env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.320662774  => 4294967295:4294967295
1797268240.324555528 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268240.328589918 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268240.334713285 c506-083.stampede3.tacc.utexas.edu.332805env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268240.340332797 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268240.344287384 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268240.348493432 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.352489356 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.356532782 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268240.360944944 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268240.367611713 c504-024.stampede3.tacc.utexas.edu.393293env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268240.373984644 c504-024.stampede3.tacc.utexas.edu.393293env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268240.378810191 c504-024.stampede3.tacc.utexas.edu.393293env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268240.384060199 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268240.388344173 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268240.392261248 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268240.396368044 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.401281579 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.405470832 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.409176188 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268240.413042593 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.416667887 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.420460901 c504-024.stampede3.tacc.utexas.edu.393293env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268240.424284010 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.428082893 c479-092.stampede3.tacc.utexas.edu.380660env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.431718373  => 4294967295:4294967295
1797268240.436662660 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.440994855 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.444994424 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.448834013 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.453081054 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268240.458382787 c504-021.stampede3.tacc.utexas.edu.3329961env  PSM2_TID                  Tid proto flags (0 disables protocol)    =>0x1
1797268240.462357827 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268240.466497873 c506-083.stampede3.tacc.utexas.edu.332803env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268240.471109889 	 the system. => 0
1797268240.475846919 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268240.479831241 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268240.484367764 c504-024.stampede3.tacc.utexas.edu.393294env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268240.488553633 c504-024.stampede3.tacc.utexas.edu.393294env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268240.492502575 c504-024.stampede3.tacc.utexas.edu.393294env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268240.496333310 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268240.500257705 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268240.504065610 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.508039546 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.511711640 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.515662645 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.519361358 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.523015232 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.526885761 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.530805434 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.534669407 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.538334857 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.542111545 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.545888858 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.549937609 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268240.554096292 c504-021.stampede3.tacc.utexas.edu.3329960env  PSM2_TID                  Tid proto flags (0 disables protocol)    =>0x1
1797268240.560366785 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268240.565234959 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268240.569999781 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.574320223 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268240.578292528 c504-024.stampede3.tacc.utexas.edu.393294env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268240.582757627 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.586755437 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.590415830 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.594215443 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.598922572 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.602970948 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.607229768 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.611339426 c498-071.stampede3.tacc.utexas.edu.73701env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.614982751  => 4294967295:4294967295
1797268240.618790448 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.622857129 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.626770882 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268240.630816943 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268240.634673670 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268240.638477431 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.642344766 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268240.646261040 0: Disabled (default),
1797268240.650318430 1: Enable multirail across all available HFIs,
1797268240.654144900 2: Enable multirail within socket.
1797268240.658059053 	 For multirail within a socket, we try to find at
1797268240.661873909 	 least one HFI on the same socket as current task.
1797268240.665653589 	 If none found, we continue to use other HFIs within
1797268240.669441806 	 the system. => 0
1797268240.673833477 c504-021.stampede3.tacc.utexas.edu.3329958env  PSM2_TID                  Tid proto flags (0 disables protocol)    =>0x1
1797268240.677840848 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.681743307 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.685365436 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.689178172 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.692913038 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.697276138 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268240.701239286 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.705192230 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.708968909 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268240.712706641 c504-021.stampede3.tacc.utexas.edu.3329959env  PSM2_TID                  Tid proto flags (0 disables protocol)    =>0x1
1797268240.716577892 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268240.720444799 c506-083.stampede3.tacc.utexas.edu.332807env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268240.724414620 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268240.728222539 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268240.732065340 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.735743735 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.739417000 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.743183727 c479-092.stampede3.tacc.utexas.edu.380661env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.747108749  => 4294967295:4294967295
1797268240.751027234 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.755164771 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.759013566 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.762904120 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.766611812 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268240.770551318 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268240.774610329 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268240.778353914 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.782587382 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268240.786398176 0: Disabled (default),
1797268240.790540472 1: Enable multirail across all available HFIs,
1797268240.794304947 2: Enable multirail within socket.
1797268240.798228011 	 For multirail within a socket, we try to find at
1797268240.802077466 	 least one HFI on the same socket as current task.
1797268240.806134682 	 If none found, we continue to use other HFIs within
1797268240.810123094 	 the system. => 0
1797268240.814156806 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268240.818067694 c506-083.stampede3.tacc.utexas.edu.332806env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268240.822867976 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268240.826747728 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268240.830362188 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.834729247 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.838716189 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.842763319 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.846352320 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.850068368 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.853826910 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.857805787 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.861660646 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268240.865679643 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268240.869790798 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.873761513 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.878215171 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.882398990 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.887298882 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268240.891076813 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268240.895037318 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268240.898934288 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268240.902681441 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.906591397 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.910350146 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268240.914106950 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268240.917931230 c505-021.stampede3.tacc.utexas.edu.308236env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268240.921902052 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268240.925972268 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268240.929897618 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268240.933679891 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268240.937472136 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268240.941558688 c498-043.stampede3.tacc.utexas.edu.540474env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.945306415  => 4294967295:4294967295
1797268240.948945372 c479-092.stampede3.tacc.utexas.edu.380665env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.952740913  => 4294967295:4294967295
1797268240.956689734 c498-071.stampede3.tacc.utexas.edu.73700env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268240.960232654  => 4294967295:4294967295
1797268240.963890758 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268240.967799532 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268240.971683383 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268240.975739775 c505-021.stampede3.tacc.utexas.edu.308237env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268240.979741144 c505-021.stampede3.tacc.utexas.edu.308237env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268240.983755725 c505-021.stampede3.tacc.utexas.edu.308237env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268240.987685127 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268240.991778909 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268240.995789933 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268241.000150443 c505-021.stampede3.tacc.utexas.edu.308237env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268241.004026786 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268241.008106680 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268241.011980162 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268241.015899090 c498-072.stampede3.tacc.utexas.edu.553852env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.019850619 c498-072.stampede3.tacc.utexas.edu.553852env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.023842191 c498-072.stampede3.tacc.utexas.edu.553852env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.027748602 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.031793951 c506-083.stampede3.tacc.utexas.edu.332808env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.035767469 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.039729857 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.043405228 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.047411670 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.051372609 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268241.055327114 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268241.059258166 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268241.063032849 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268241.066958454 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.071047890 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268241.075169856 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268241.079434758 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268241.085276539 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.089108248 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268241.093009139 0: Disabled (default),
1797268241.097396493 1: Enable multirail across all available HFIs,
1797268241.101677882 2: Enable multirail within socket.
1797268241.105931113 	 For multirail within a socket, we try to find at
1797268241.109895690 	 least one HFI on the same socket as current task.
1797268241.113915542 	 If none found, we continue to use other HFIs within
1797268241.119237582 	 the system. => 0
1797268241.123405782 c498-043.stampede3.tacc.utexas.edu.540472env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.128039164  => 4294967295:4294967295
1797268241.132883947 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268241.137014450 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268241.140981691 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268241.144945646 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.148921310 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268241.152937675 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268241.156696250 c505-021.stampede3.tacc.utexas.edu.308238env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268241.160767787 c505-021.stampede3.tacc.utexas.edu.308238env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268241.164857540 c505-021.stampede3.tacc.utexas.edu.308238env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268241.168848477 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268241.173328659 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268241.177351411 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268241.181499414 c506-081.stampede3.tacc.utexas.edu.833347env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268241.185434784 c498-072.stampede3.tacc.utexas.edu.553857env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.189287238 c498-072.stampede3.tacc.utexas.edu.553857env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.193772282 c498-072.stampede3.tacc.utexas.edu.553857env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.197637024 c498-072.stampede3.tacc.utexas.edu.553857env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.201714829 c498-072.stampede3.tacc.utexas.edu.553857env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.205672979 c498-072.stampede3.tacc.utexas.edu.553857env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.209761187 c498-043.stampede3.tacc.utexas.edu.540471env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.213820127  => 4294967295:4294967295
1797268241.217646098 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268241.221780666 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268241.225760288 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268241.229513898 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.233344227 c505-021.stampede3.tacc.utexas.edu.308238env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268241.237473408 c506-081.stampede3.tacc.utexas.edu.833349env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268241.241357466 c498-072.stampede3.tacc.utexas.edu.553852env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.245577688 c498-072.stampede3.tacc.utexas.edu.553852env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.250103240 c498-072.stampede3.tacc.utexas.edu.553852env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.254353669 c498-043.stampede3.tacc.utexas.edu.540473env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.258236474  => 4294967295:4294967295
1797268241.262405953 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.266723256 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.270856824 c479-092.stampede3.tacc.utexas.edu.380663env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.274851796  => 4294967295:4294967295
1797268241.278797034 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.282776074 c505-021.stampede3.tacc.utexas.edu.308236env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268241.286819524 c505-021.stampede3.tacc.utexas.edu.308236env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268241.290855351 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268241.295126008 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268241.299123499 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268241.304132025 c505-021.stampede3.tacc.utexas.edu.308236env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268241.311180404 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268241.315593892 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268241.319668817 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268241.323577859 c498-072.stampede3.tacc.utexas.edu.553853env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.327764483 c498-072.stampede3.tacc.utexas.edu.553853env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.331832640 c498-072.stampede3.tacc.utexas.edu.553853env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.336882768 c498-072.stampede3.tacc.utexas.edu.553853env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.340931883 c498-072.stampede3.tacc.utexas.edu.553853env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.345119114 c498-072.stampede3.tacc.utexas.edu.553853env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.349122393 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.352932232 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.356908444 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268241.361299511 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.365435139 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268241.369390672 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268241.373677403 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268241.378455500 c506-081.stampede3.tacc.utexas.edu.833348env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268241.382669725 c498-072.stampede3.tacc.utexas.edu.553854env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.386766898 c498-072.stampede3.tacc.utexas.edu.553854env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.390741457 c498-072.stampede3.tacc.utexas.edu.553854env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.394850252 c498-072.stampede3.tacc.utexas.edu.553854env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.398652145 c498-072.stampede3.tacc.utexas.edu.553854env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.402293413 c498-072.stampede3.tacc.utexas.edu.553854env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.406012179 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.409836901 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.414116362 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268241.417873532 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268241.421751833 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268241.425800221 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268241.429767991 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268241.433603248 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268241.437874617 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268241.441688237 c506-073.stampede3.tacc.utexas.edu.575435env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.445675144 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.449453598 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268241.453400882 0: Disabled (default),
1797268241.457071937 1: Enable multirail across all available HFIs,
1797268241.460884769 2: Enable multirail within socket.
1797268241.464600666 	 For multirail within a socket, we try to find at
1797268241.468264052 	 least one HFI on the same socket as current task.
1797268241.472090803 	 If none found, we continue to use other HFIs within
1797268241.476009975 	 the system. => 0
1797268241.479987070 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268241.483764502 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268241.487770428 c505-021.stampede3.tacc.utexas.edu.308235env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268241.491684209 c498-072.stampede3.tacc.utexas.edu.553855env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.495873424 c498-072.stampede3.tacc.utexas.edu.553855env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.500033581 c498-072.stampede3.tacc.utexas.edu.553855env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.503969390 c498-072.stampede3.tacc.utexas.edu.553855env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.507949403 c498-072.stampede3.tacc.utexas.edu.553855env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.511659350 c498-072.stampede3.tacc.utexas.edu.553855env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.515354395 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.519364001 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.523104001 c479-092.stampede3.tacc.utexas.edu.380664env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.526949051  => 4294967295:4294967295
1797268241.530940545 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268241.534875826 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268241.538851752 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268241.543369079 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268241.547433787 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268241.551298376 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268241.555197632 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.559334435 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268241.563129814 0: Disabled (default),
1797268241.566962460 1: Enable multirail across all available HFIs,
1797268241.571428017 2: Enable multirail within socket.
1797268241.575246622 	 For multirail within a socket, we try to find at
1797268241.578739294 	 least one HFI on the same socket as current task.
1797268241.582416280 	 If none found, we continue to use other HFIs within
1797268241.586359644 	 the system. => 0
1797268241.590501291 c498-072.stampede3.tacc.utexas.edu.553856env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268241.594357200 c498-072.stampede3.tacc.utexas.edu.553856env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268241.598389747 c498-072.stampede3.tacc.utexas.edu.553856env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268241.602555579 c498-072.stampede3.tacc.utexas.edu.553856env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268241.606569007 c498-072.stampede3.tacc.utexas.edu.553856env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.610285424 c498-072.stampede3.tacc.utexas.edu.553856env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268241.614570716 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.618315393 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.622097665 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268241.625924723 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268241.629729082 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268241.633567618 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268241.637547121 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268241.641361634 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268241.645203200 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268241.648901869 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268241.652718909 c505-021.stampede3.tacc.utexas.edu.308233env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268241.656648929 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.660714297 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.664809507 c498-071.stampede3.tacc.utexas.edu.73704env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.668859926  => 4294967295:4294967295
1797268241.672762981 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268241.676780460 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268241.680506489 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268241.684416950 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.689058889 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268241.692947635 0: Disabled (default),
1797268241.697006285 1: Enable multirail across all available HFIs,
1797268241.700770046 2: Enable multirail within socket.
1797268241.704837685 	 For multirail within a socket, we try to find at
1797268241.708757907 	 least one HFI on the same socket as current task.
1797268241.712806713 	 If none found, we continue to use other HFIs within
1797268241.717302550 	 the system. => 0
1797268241.720968071 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268241.725201300 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268241.728859231 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268241.732840202 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.736828023 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268241.740632575 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268241.744618523 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268241.748793987 0: Disabled (default),
1797268241.753009357 1: Enable multirail across all available HFIs,
1797268241.756940574 2: Enable multirail within socket.
1797268241.760890362 	 For multirail within a socket, we try to find at
1797268241.764522358 	 least one HFI on the same socket as current task.
1797268241.768377766 	 If none found, we continue to use other HFIs within
1797268241.772113737 	 the system. => 0
1797268241.776043136 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268241.780235250 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268241.784188188 c506-073.stampede3.tacc.utexas.edu.575432env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268241.788221121 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268241.792518319 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268241.796502211 c505-021.stampede3.tacc.utexas.edu.308234env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268241.800476818 c505-021.stampede3.tacc.utexas.edu.308234env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268241.804484946 c505-021.stampede3.tacc.utexas.edu.308234env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268241.808780231 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268241.812765571 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268241.817200257 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268241.821863742 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.825870959 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268241.829728608 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268241.833982650 c505-021.stampede3.tacc.utexas.edu.308234env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268241.838038685 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.842117739 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268241.846213134 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268241.850031901 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268241.853839599 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268241.858328573 c505-021.stampede3.tacc.utexas.edu.308235env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268241.862328278 c505-021.stampede3.tacc.utexas.edu.308235env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268241.866311472 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268241.870134929 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268241.874376279 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268241.878197055 c505-021.stampede3.tacc.utexas.edu.308235env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268241.881972020 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268241.885785331 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268241.889591536 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268241.893411422 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268241.897700197 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268241.902204601 c506-082.stampede3.tacc.utexas.edu.595321env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.905978245 c498-071.stampede3.tacc.utexas.edu.73705env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268241.910065249  => 4294967295:4294967295
1797268241.914027199 c505-021.stampede3.tacc.utexas.edu.308233env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268241.917910863 c505-021.stampede3.tacc.utexas.edu.308233env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268241.921884628 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268241.926071062 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268241.930243750 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268241.934239440 c505-021.stampede3.tacc.utexas.edu.308233env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268241.938070001 c506-081.stampede3.tacc.utexas.edu.833350env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268241.942078102 c506-082.stampede3.tacc.utexas.edu.595319env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.945956866 c506-081.stampede3.tacc.utexas.edu.833351env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268241.950001925 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268241.953974756 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268241.962146670 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268241.966094389 c506-082.stampede3.tacc.utexas.edu.595320env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268241.973019982 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268241.976843696 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268241.980769637 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268241.984524899 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268241.989144719 c506-093.stampede3.tacc.utexas.edu.2014668env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268241.993236237 c506-073.stampede3.tacc.utexas.edu.575432env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268242.000000056 c506-073.stampede3.tacc.utexas.edu.575432env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268242.003780077 c506-081.stampede3.tacc.utexas.edu.833352env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268242.007513181 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268242.014070339 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268242.018222219 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268242.022181097 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.025866619 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.029840208 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.033490089 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.040262672 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.047133869 0: Disabled (default),
1797268242.056326413 1: Enable multirail across all available HFIs,
1797268242.064850777 2: Enable multirail within socket.
1797268242.072878413 	 For multirail within a socket, we try to find at
1797268242.080836655 	 least one HFI on the same socket as current task.
1797268242.088899420 	 If none found, we continue to use other HFIs within
1797268242.096877332 	 the system. => 0
1797268242.104814749 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268242.112797831 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268242.120813320 c506-073.stampede3.tacc.utexas.edu.575431env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268242.128745621 c506-073.stampede3.tacc.utexas.edu.575431env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268242.136744862 c506-073.stampede3.tacc.utexas.edu.575431env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268242.144724847 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268242.152731178 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268242.160787966 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268242.168674464 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.173658854 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.188666134 c506-093.stampede3.tacc.utexas.edu.2014667env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268242.194808850 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.211828335 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.220776580 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.236876977 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.242406444 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.247713120 0: Disabled (default),
1797268242.253756652 1: Enable multirail across all available HFIs,
1797268242.259808021 2: Enable multirail within socket.
1797268242.266706210 	 For multirail within a socket, we try to find at
1797268242.277614457 	 least one HFI on the same socket as current task.
1797268242.288780914 	 If none found, we continue to use other HFIs within
1797268242.295810056 	 the system. => 0
1797268242.302708743 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268242.316780613 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268242.325656517 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268242.335039022 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268242.346698784 c506-073.stampede3.tacc.utexas.edu.575431env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268242.353811498 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.363880905 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.372904506 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268242.378694260 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268242.389803493 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268242.394739272 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268242.405897425 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268242.414706311 c506-073.stampede3.tacc.utexas.edu.575432env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268242.423897899 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.432863346 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.441853726 c498-071.stampede3.tacc.utexas.edu.73703env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268242.446794476  => 4294967295:4294967295
1797268242.454785168 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.459743523 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.469733567 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.477661376 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.487607506 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.494208783 0: Disabled (default),
1797268242.503678954 1: Enable multirail across all available HFIs,
1797268242.511647447 2: Enable multirail within socket.
1797268242.516690160 	 For multirail within a socket, we try to find at
1797268242.522580939 	 least one HFI on the same socket as current task.
1797268242.530665381 	 If none found, we continue to use other HFIs within
1797268242.540702364 	 the system. => 0
1797268242.548619305 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.556648388 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.564684936 c506-082.stampede3.tacc.utexas.edu.595318env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268242.572664958 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268242.578481569 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268242.587688811 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268242.597766484 c506-073.stampede3.tacc.utexas.edu.575433env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268242.608456804 c506-073.stampede3.tacc.utexas.edu.575433env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268242.619659332 c506-073.stampede3.tacc.utexas.edu.575433env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268242.627605966 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268242.636398193 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268242.644666575 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268242.654914707 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.662773675 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.670593960 c506-073.stampede3.tacc.utexas.edu.575433env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268242.679697022 c506-083.stampede3.tacc.utexas.edu.332804env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268242.688811719 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268242.696590304 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268242.706662186 c506-093.stampede3.tacc.utexas.edu.2014666env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268242.717852861 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.725586124 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.735579209 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.747799654 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.755569571 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.763575936 0: Disabled (default),
1797268242.770603945 1: Enable multirail across all available HFIs,
1797268242.781751248 2: Enable multirail within socket.
1797268242.790763255 	 For multirail within a socket, we try to find at
1797268242.798712388 	 least one HFI on the same socket as current task.
1797268242.806878701 	 If none found, we continue to use other HFIs within
1797268242.814891829 	 the system. => 0
1797268242.824872545 c506-083.stampede3.tacc.utexas.edu.332806env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268242.834798372 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.842765449 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.850788718 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.858789803 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.866831668 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.878498398 0: Disabled (default),
1797268242.883755581 1: Enable multirail across all available HFIs,
1797268242.888795674 2: Enable multirail within socket.
1797268242.893791102 	 For multirail within a socket, we try to find at
1797268242.898755242 	 least one HFI on the same socket as current task.
1797268242.908060622 	 If none found, we continue to use other HFIs within
1797268242.916659940 	 the system. => 0
1797268242.927762364 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268242.935824749 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268242.943807309 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268242.951032693 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268242.958647499 c506-073.stampede3.tacc.utexas.edu.575434env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268242.964718506 c506-073.stampede3.tacc.utexas.edu.575434env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268242.973734878 c506-073.stampede3.tacc.utexas.edu.575434env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268242.984824850 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268242.991770487 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.001910883 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.009702862 c506-083.stampede3.tacc.utexas.edu.332808env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.016479502 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.022452716 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.032815063 c506-082.stampede3.tacc.utexas.edu.595316env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.037697261 c506-082.stampede3.tacc.utexas.edu.595316env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.045765311 c506-082.stampede3.tacc.utexas.edu.595316env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.055764325 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.063791735 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.071802467 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.079888116 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268243.087797203 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268243.099829039 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268243.108346029 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268243.119900880 c506-073.stampede3.tacc.utexas.edu.575434env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.127825388 c506-083.stampede3.tacc.utexas.edu.332803env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.135868399 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268243.147349281 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268243.155552236 c506-093.stampede3.tacc.utexas.edu.2014665env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268243.163897514 c506-082.stampede3.tacc.utexas.edu.595316env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.168813850 c504-023.stampede3.tacc.utexas.edu.312072env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268243.177882688  => 4294967295:4294967295
1797268243.185846744 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.191763768 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.196770729 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.204798221 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.213019909 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.222983252 0: Disabled (default),
1797268243.229781119 1: Enable multirail across all available HFIs,
1797268243.235845301 2: Enable multirail within socket.
1797268243.243826632 	 For multirail within a socket, we try to find at
1797268243.251785868 	 least one HFI on the same socket as current task.
1797268243.259819496 	 If none found, we continue to use other HFIs within
1797268243.264962342 	 the system. => 0
1797268243.271715336 c506-083.stampede3.tacc.utexas.edu.332805env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.275908580 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.279891160 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.283915963 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.288034722 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.291865603 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.295572797 0: Disabled (default),
1797268243.299381682 1: Enable multirail across all available HFIs,
1797268243.303074211 2: Enable multirail within socket.
1797268243.306999548 	 For multirail within a socket, we try to find at
1797268243.310837013 	 least one HFI on the same socket as current task.
1797268243.314637846 	 If none found, we continue to use other HFIs within
1797268243.318547386 	 the system. => 0
1797268243.322445476 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.326467094 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.330576556 c506-073.stampede3.tacc.utexas.edu.575436env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.334890423 c506-073.stampede3.tacc.utexas.edu.575436env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.338962062 c506-073.stampede3.tacc.utexas.edu.575436env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.342984652 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.347018745 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.351057044 c506-073.stampede3.tacc.utexas.edu.575436env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.354971067 c506-083.stampede3.tacc.utexas.edu.332807env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.359255779 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.363875117 c506-082.stampede3.tacc.utexas.edu.595317env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.368040717 c506-082.stampede3.tacc.utexas.edu.595317env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.372639233 c506-082.stampede3.tacc.utexas.edu.595317env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.376454388 c506-082.stampede3.tacc.utexas.edu.595317env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
