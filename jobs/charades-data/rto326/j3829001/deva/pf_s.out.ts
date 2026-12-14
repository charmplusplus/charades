1797268242.102787345 # 2026-12-14 11:10:41 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268242.110800296 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268242.118752429 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_pf_s -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=128000 --rng=clcg4 --remote=1.0
1797268242.126777879 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.134745689 c498-043.stampede3.tacc.utexas.edu.540589env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.142707465 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.153742430 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.161657465 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.169741016 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.182673896 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.187751026 c498-043.stampede3.tacc.utexas.edu.540591env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.192703711 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.209831728 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.215767707 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.233838430 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.242351533 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.262720273 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.271775576 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268242.276746768 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.284830443 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.299257520 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.304715137 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.310734637 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.318829364 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.324823304 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.335041985 0: Disabled (default),
1797268242.354910093 1: Enable multirail across all available HFIs,
1797268242.366736984 2: Enable multirail within socket.
1797268242.373877463 	 For multirail within a socket, we try to find at
1797268242.382792031 	 least one HFI on the same socket as current task.
1797268242.399305652 	 If none found, we continue to use other HFIs within
1797268242.404777266 	 the system. => 0
1797268242.409756219 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268242.421899675 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268242.430843818 c498-043.stampede3.tacc.utexas.edu.540589env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268242.439828475 c498-043.stampede3.tacc.utexas.edu.540589env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268242.448765947 c498-043.stampede3.tacc.utexas.edu.540589env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268242.456723490 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268242.466848447 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268242.476643089 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268242.484608540 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268242.489858243 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268242.497665628 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268242.504728467 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268242.509662011 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268242.517587504 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.528558692 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268242.533681369 0: Disabled (default),
1797268242.542684155 1: Enable multirail across all available HFIs,
1797268242.550706127 2: Enable multirail within socket.
1797268242.558688732 	 For multirail within a socket, we try to find at
1797268242.568647699 	 least one HFI on the same socket as current task.
1797268242.576623883 	 If none found, we continue to use other HFIs within
1797268242.584635245 	 the system. => 0
1797268242.598622211 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268242.607998399 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268242.614781570 c498-043.stampede3.tacc.utexas.edu.540591env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268242.624743595 c498-043.stampede3.tacc.utexas.edu.540591env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268242.632730687 c498-043.stampede3.tacc.utexas.edu.540591env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268242.641783330 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268242.649859061 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268242.655820883 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268242.665524742 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268242.676853976 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.683861250 c505-021.stampede3.tacc.utexas.edu.308326env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.694682576 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.704803140 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.713686607 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.724674723 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.728599925 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.736590841 c496-004.stampede3.tacc.utexas.edu.396424env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.747845427 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.758602226 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.766122999 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.774654487 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.783619971 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.789878316 c504-021.stampede3.tacc.utexas.edu.3330052env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.796811062 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.804898055 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.815954581 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.827722029 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.836769499 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.844829899 c496-004.stampede3.tacc.utexas.edu.396426env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.852804581 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.861853482 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.869857427 c504-021.stampede3.tacc.utexas.edu.3330054env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.878324354 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.886837571 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.894814635 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.901686612 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.908063416 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.914702050 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.921796970 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.929866403 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268242.938816455 c505-021.stampede3.tacc.utexas.edu.308328env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268242.951451249 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268242.956771083 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.961691290 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268242.967729103 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268242.975831032 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268242.980800007 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268242.985663809 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268242.994728504 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.003879022 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.008770029 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.013707215 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.022362306 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.027768692 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.036811860 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.041810901 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.049830776 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.057839745 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.065828413 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.073895899 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.081842362 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.090726428 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.098925004 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.108494558 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.113742334 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.121931737 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.130786946 0: Disabled (default),
1797268243.137939203 1: Enable multirail across all available HFIs,
1797268243.147072819 2: Enable multirail within socket.
1797268243.156789053 	 For multirail within a socket, we try to find at
1797268243.164892804 	 least one HFI on the same socket as current task.
1797268243.172796361 	 If none found, we continue to use other HFIs within
1797268243.180846418 	 the system. => 0
1797268243.188830879 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.198795179 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.207741180 c505-021.stampede3.tacc.utexas.edu.308326env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.213304631 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.221863196 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.231823629 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.239845908 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.247817151 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.254725339 0: Disabled (default),
1797268243.265745972 1: Enable multirail across all available HFIs,
1797268243.270362513 2: Enable multirail within socket.
1797268243.274193334 	 For multirail within a socket, we try to find at
1797268243.278162084 	 least one HFI on the same socket as current task.
1797268243.282739901 	 If none found, we continue to use other HFIs within
1797268243.286876041 	 the system. => 0
1797268243.290588353 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.294929880 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.298722567 c496-004.stampede3.tacc.utexas.edu.396424env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.302716757 c505-021.stampede3.tacc.utexas.edu.308326env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.306600326 c505-021.stampede3.tacc.utexas.edu.308326env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.310569323 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.314330178 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.318251559 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.322297089 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.326842031 c496-004.stampede3.tacc.utexas.edu.396424env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.330714994 c496-004.stampede3.tacc.utexas.edu.396424env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.334839418 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.338859897 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.342842260 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.346933110 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.350956505 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.354964016 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.359245521 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.364086968 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.368525410 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.372890452 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.377328655 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.381306309 0: Disabled (default),
1797268243.385354864 1: Enable multirail across all available HFIs,
1797268243.388889611 2: Enable multirail within socket.
1797268243.392461478 	 For multirail within a socket, we try to find at
1797268243.396185293 	 least one HFI on the same socket as current task.
1797268243.399943501 	 If none found, we continue to use other HFIs within
1797268243.403528343 	 the system. => 0
1797268243.407238030 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.411139319 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.415109773 c504-021.stampede3.tacc.utexas.edu.3330052env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.418815125 c504-021.stampede3.tacc.utexas.edu.3330052env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.422844134 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.426882250 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.430735201 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.434780666 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.439201966 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.442838505 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.446517059 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.450486751 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.454621593 0: Disabled (default),
1797268243.458152055 1: Enable multirail across all available HFIs,
1797268243.461733188 2: Enable multirail within socket.
1797268243.465658297 	 For multirail within a socket, we try to find at
1797268243.470810811 	 least one HFI on the same socket as current task.
1797268243.474705233 	 If none found, we continue to use other HFIs within
1797268243.478478554 	 the system. => 0
1797268243.482482273 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.486235656 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.490156182 c504-021.stampede3.tacc.utexas.edu.3330054env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.494730750 c504-021.stampede3.tacc.utexas.edu.3330054env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.498796390 c504-021.stampede3.tacc.utexas.edu.3330054env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.502741729 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.506721217 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.510771326 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.516032712 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.520444447 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.524793156 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.528711419 0: Disabled (default),
1797268243.532685186 1: Enable multirail across all available HFIs,
1797268243.536265056 2: Enable multirail within socket.
1797268243.540098876 	 For multirail within a socket, we try to find at
1797268243.543768364 	 least one HFI on the same socket as current task.
1797268243.547381437 	 If none found, we continue to use other HFIs within
1797268243.551200262 	 the system. => 0
1797268243.554991640 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.558755897 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.562358294 c496-004.stampede3.tacc.utexas.edu.396426env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.566016473 c504-021.stampede3.tacc.utexas.edu.3330052env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.569941416 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.573795426 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.577364827 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.580966299 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.584872481 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268243.588474502 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.592292683 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.596226037 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.599965420 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268243.603868983 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268243.607883810 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.611470900 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.615278838 0: Disabled (default),
1797268243.618989126 1: Enable multirail across all available HFIs,
1797268243.622793150 2: Enable multirail within socket.
1797268243.626654041 	 For multirail within a socket, we try to find at
1797268243.630412683 	 least one HFI on the same socket as current task.
1797268243.633944996 	 If none found, we continue to use other HFIs within
1797268243.637758471 	 the system. => 0
1797268243.641437422 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.645036146 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.648667256 c505-021.stampede3.tacc.utexas.edu.308328env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.652455352 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268243.656375625 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268243.660338700 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268243.664281704 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268243.668136106 c496-004.stampede3.tacc.utexas.edu.396426env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.671924694 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268243.676009803  => 4294967295:4294967295
1797268243.679920262 c496-004.stampede3.tacc.utexas.edu.396426env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.683906125 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.687967413 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.691835321 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.695876133 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.699407449 c505-021.stampede3.tacc.utexas.edu.308328env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268243.703247253 c505-021.stampede3.tacc.utexas.edu.308328env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268243.707009793 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268243.710876361 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268243.714458466 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268243.718076639 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268243.722062398 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268243.726213565 c506-081.stampede3.tacc.utexas.edu.833441env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268243.730042029 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268243.733736017 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268243.737460409 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.741228150 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268243.744789466 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268243.748573778 c506-081.stampede3.tacc.utexas.edu.833443env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268243.752591109 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268243.756547296 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268243.760312366 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.764188161 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268243.767976160 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268243.771758904 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268243.775569159 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268243.779281816 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268243.783038433 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268243.786744947 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268243.790238553 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268243.794024439 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268243.797627562  => 4294967295:4294967295
1797268243.801377869 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268243.804862153 c506-082.stampede3.tacc.utexas.edu.595408env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268243.808719128 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268243.812690096 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268243.816318709 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.820035916 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.823739831 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268243.827639820 c506-082.stampede3.tacc.utexas.edu.595410env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268243.831322923 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268243.834973182 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268243.838802368 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.842740526 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268243.846602851 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.850172507 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.854346177 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.858157148 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268243.861748786 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.865381619 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.869222084 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.873271239 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.877235712 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268243.880856928 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268243.884740472 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.888289766 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.891802984 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.895609229 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.899555951 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.903323107 0: Disabled (default),
1797268243.907074362 1: Enable multirail across all available HFIs,
1797268243.910800043 2: Enable multirail within socket.
1797268243.914433196 	 For multirail within a socket, we try to find at
1797268243.918033448 	 least one HFI on the same socket as current task.
1797268243.921905778 	 If none found, we continue to use other HFIs within
1797268243.925671745 	 the system. => 0
1797268243.929507937 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.933069530 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268243.936778407 c506-081.stampede3.tacc.utexas.edu.833441env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268243.940623140 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268243.944119230 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268243.947832387 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268243.952004427 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268243.955768018 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268243.959569116 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268243.963132848 0: Disabled (default),
1797268243.966953578 1: Enable multirail across all available HFIs,
1797268243.970654379 2: Enable multirail within socket.
1797268243.974095771 	 For multirail within a socket, we try to find at
1797268243.977686908 	 least one HFI on the same socket as current task.
1797268243.981482854 	 If none found, we continue to use other HFIs within
1797268243.985134461 	 the system. => 0
1797268243.988897495 c498-043.stampede3.tacc.utexas.edu.540589env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268243.992816655 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268243.996653078 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268244.000350606 c506-081.stampede3.tacc.utexas.edu.833443env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268244.004187819 c506-081.stampede3.tacc.utexas.edu.833443env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.007888961 c506-081.stampede3.tacc.utexas.edu.833443env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.011777624 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.015667230 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.019652304 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268244.023591822 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268244.027180221 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268244.030924667 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268244.034796254 c506-081.stampede3.tacc.utexas.edu.833441env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.038350327 c506-081.stampede3.tacc.utexas.edu.833441env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.041924950 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.045757479 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.049363298 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268244.053256970 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268244.056863162 c498-043.stampede3.tacc.utexas.edu.540589env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268244.060466604 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268244.063937501 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268244.067784181 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268244.071675235 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268244.075286686 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268244.079010912 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.082908720 c505-002.stampede3.tacc.utexas.edu.671562env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.086497347 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.090266454 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.094046472 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.097965383 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.101843779 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.105473330 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268244.109013067 0: Disabled (default),
1797268244.112929951 1: Enable multirail across all available HFIs,
1797268244.116560118 2: Enable multirail within socket.
1797268244.120273483 	 For multirail within a socket, we try to find at
1797268244.124039144 	 least one HFI on the same socket as current task.
1797268244.127803662 	 If none found, we continue to use other HFIs within
1797268244.131433198 	 the system. => 0
1797268244.135275206 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268244.139183714 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268244.143210378 c506-082.stampede3.tacc.utexas.edu.595410env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268244.146967696 c498-043.stampede3.tacc.utexas.edu.540591env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268244.150877591 c506-082.stampede3.tacc.utexas.edu.595410env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.154918020 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.158836113 c505-002.stampede3.tacc.utexas.edu.671564env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.163044913 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.167211390 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.171242582 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.175344830 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.178952402 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268244.182841919 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268244.186432203 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268244.190415958 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.194121658 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268244.197820131 0: Disabled (default),
1797268244.201690733 1: Enable multirail across all available HFIs,
1797268244.205237268 2: Enable multirail within socket.
1797268244.208907907 	 For multirail within a socket, we try to find at
1797268244.212795747 	 least one HFI on the same socket as current task.
1797268244.216438909 	 If none found, we continue to use other HFIs within
1797268244.220042767 	 the system. => 0
1797268244.224076897 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268244.227886861 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268244.231743080 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268244.235348512 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268244.239803366 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268244.243373693 c506-082.stampede3.tacc.utexas.edu.595408env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268244.247285381 c506-082.stampede3.tacc.utexas.edu.595408env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.250861224 c506-082.stampede3.tacc.utexas.edu.595408env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.254808295 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.258660086 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.262210293 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268244.265892775 c498-043.stampede3.tacc.utexas.edu.540591env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268244.269503280 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268244.273096919 c506-082.stampede3.tacc.utexas.edu.595410env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.276972257 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.280822996 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.284581328 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268244.288559710 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268244.292105034 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268244.295982573 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.299506363 c496-104.stampede3.tacc.utexas.edu.1808104env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.303371307 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.307321645 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.311452764 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268244.315325643 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268244.319095945 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268244.323874488 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268244.327366225 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268244.331322586 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268244.334942552 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.338716662 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.342278619 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.346242451 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.349924244 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268244.353761227  => 4294967295:4294967295
1797268244.357346002 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268244.361002868 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.364873837 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.368744533 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268244.372503181 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268244.376029318 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268244.379793808 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.383317287 c506-074.stampede3.tacc.utexas.edu.679821env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.386960726 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.390731623 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.394317943 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.398230554 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268244.401803069 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268244.405326146 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268244.408843918 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268244.412689653 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268244.416676494 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268244.420223344 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268244.424623750 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268244.428199115 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.431890080 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268244.435777899  => 4294967295:4294967295
1797268244.439673386 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.443168147 c506-074.stampede3.tacc.utexas.edu.679823env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.446890574 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.451842470 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.455768840 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.459743121 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268244.463330135 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268244.467300637 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.471361364 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268244.474980241 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268244.478880016 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268244.482762194  => 4294967295:4294967295
1797268244.486349979 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268244.490077888 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268244.493894762 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268244.498884387 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268244.503619005 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268244.507312455 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268244.511205485 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268244.514959426 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268244.518613272 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268244.522242095  => 4294967295:4294967295
1797268244.525772907 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.529413806 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.533183802 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268244.536722143 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268244.540619758 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268244.544429070 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268244.548093350 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268244.551898209 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268244.555511522 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268244.559232879 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268244.562769134  => 4294967295:4294967295
1797268244.566387022 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268244.570244132 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.573842996 c498-072.stampede3.tacc.utexas.edu.553945env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.577647953 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.581231473 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.585108453 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.588995958 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268244.592766805 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268244.596629795 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268244.600334853 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268244.604085961 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268244.607673699 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.611732983 c498-072.stampede3.tacc.utexas.edu.553947env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.615652154 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.619656989 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.623232169 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.627112134 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.630753659 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268244.634804592 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268244.638475841 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268244.642341968 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268244.646763238  => 4294967295:4294967295
1797268244.650757654 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.654829413 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.658496009 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.662244320 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.665844790 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268244.669601953 0: Disabled (default),
1797268244.673477345 1: Enable multirail across all available HFIs,
1797268244.677266909 2: Enable multirail within socket.
1797268244.681545155 	 For multirail within a socket, we try to find at
1797268244.685283220 	 least one HFI on the same socket as current task.
1797268244.688780531 	 If none found, we continue to use other HFIs within
1797268244.692773943 	 the system. => 0
1797268244.696539976 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268244.700039789 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268244.703805401 c505-002.stampede3.tacc.utexas.edu.671562env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268244.707351739 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268244.710955217 c505-002.stampede3.tacc.utexas.edu.671562env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.714716844 c505-002.stampede3.tacc.utexas.edu.671562env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.718819783 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.722449175 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.725948882 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268244.729586348 c505-002.stampede3.tacc.utexas.edu.671562env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268244.733210316 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.736872552 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.740696768 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268244.744252577 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268244.747686968 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268244.751369257 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.756466737 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268244.761356092 0: Disabled (default),
1797268244.766617718 1: Enable multirail across all available HFIs,
1797268244.770635335 2: Enable multirail within socket.
1797268244.774308455 	 For multirail within a socket, we try to find at
1797268244.778456032 	 least one HFI on the same socket as current task.
1797268244.782394480 	 If none found, we continue to use other HFIs within
1797268244.786077917 	 the system. => 0
1797268244.790055918 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268244.793845869 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268244.797388112 c505-002.stampede3.tacc.utexas.edu.671564env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268244.800987387 c505-002.stampede3.tacc.utexas.edu.671564env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.804833746 c505-002.stampede3.tacc.utexas.edu.671564env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.808721334 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.812170776 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.815883489 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268244.819363227 c505-002.stampede3.tacc.utexas.edu.671564env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268244.822883139 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.826598490 c506-074.stampede3.tacc.utexas.edu.679822env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.830827660 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.834646546 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.838417632 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.843166731 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.846824032 c506-072.stampede3.tacc.utexas.edu.684330env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.851235401 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.855137129 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.858975126 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.864346481 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.868304985 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268244.871892253 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.875676340 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.879293184 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268244.883327294 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268244.887235248 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268244.891434279 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268244.896102191 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268244.899952239 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268244.903744592 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268244.908160933 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.912061030 c496-104.stampede3.tacc.utexas.edu.1808106env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.915852799 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.921323983 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268244.925350064 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268244.929109409 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268244.932683470 0: Disabled (default),
1797268244.936192647 1: Enable multirail across all available HFIs,
1797268244.939914384 2: Enable multirail within socket.
1797268244.943851237 	 For multirail within a socket, we try to find at
1797268244.947355375 	 least one HFI on the same socket as current task.
1797268244.952142074 	 If none found, we continue to use other HFIs within
1797268244.956389261 	 the system. => 0
1797268244.960162778 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268244.963933056 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268244.967433860 c496-104.stampede3.tacc.utexas.edu.1808104env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268244.971063476 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268244.974596399 c504-021.stampede3.tacc.utexas.edu.3330053env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268244.978079800 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268244.981925801 c496-104.stampede3.tacc.utexas.edu.1808104env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268244.985573361 c496-104.stampede3.tacc.utexas.edu.1808104env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268244.989102566 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268244.992908799 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268244.996426791 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.000162642 c496-104.stampede3.tacc.utexas.edu.1808104env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.003666245 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.007562745 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.011119091 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.014612424 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.018406892 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.022196596 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.025633134 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.029332585 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.033073295 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.037072391 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268245.040782629 0: Disabled (default),
1797268245.044481117 1: Enable multirail across all available HFIs,
1797268245.048209415 2: Enable multirail within socket.
1797268245.052006127 	 For multirail within a socket, we try to find at
1797268245.055680727 	 least one HFI on the same socket as current task.
1797268245.059182560 	 If none found, we continue to use other HFIs within
1797268245.062989719 	 the system. => 0
1797268245.066754543 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268245.070282934 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268245.073885812 c506-074.stampede3.tacc.utexas.edu.679821env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268245.077736664 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268245.081692725 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268245.085693242 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268245.089528704 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268245.093047712 c506-074.stampede3.tacc.utexas.edu.679821env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268245.096735055 c506-074.stampede3.tacc.utexas.edu.679821env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268245.100235208 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268245.103807711 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268245.107678329 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.111244051 c506-074.stampede3.tacc.utexas.edu.679821env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.114829487 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.118334139 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.121911153 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.125825751 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.129400841 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268245.133150054 0: Disabled (default),
1797268245.136727014 1: Enable multirail across all available HFIs,
1797268245.140295096 2: Enable multirail within socket.
1797268245.143798810 	 For multirail within a socket, we try to find at
1797268245.147699254 	 least one HFI on the same socket as current task.
1797268245.151711887 	 If none found, we continue to use other HFIs within
1797268245.155844369 	 the system. => 0
1797268245.159308140 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268245.163310648 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268245.166943348 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268245.170460110 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268245.174262867 c506-074.stampede3.tacc.utexas.edu.679823env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268245.177984606 c506-074.stampede3.tacc.utexas.edu.679823env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268245.182034032 c506-074.stampede3.tacc.utexas.edu.679823env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268245.185806298 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268245.189717410 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268245.193524877 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.197110185 c506-074.stampede3.tacc.utexas.edu.679823env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.200926357 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268245.205041805 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268245.208627930 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.212120462 c506-093.stampede3.tacc.utexas.edu.2014758env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.215883074 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.219428568 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.223043997 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.226916002 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.230584860 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268245.234229134 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.237719743 c506-093.stampede3.tacc.utexas.edu.2014760env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.241183435 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.244812372 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.248849140 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.252623283 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.256143114 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268245.259826130 c505-021.stampede3.tacc.utexas.edu.308326env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268245.263887677 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.267784483 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.271412815 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.274949617 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268245.278713573 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268245.282196659 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268245.285942736 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268245.289782269 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.293378180 c505-003.stampede3.tacc.utexas.edu.960992env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.297249748 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.300893438 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.304432130 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.308071564 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268245.311831873 0: Disabled (default),
1797268245.315566418 1: Enable multirail across all available HFIs,
1797268245.319360343 2: Enable multirail within socket.
1797268245.322869913 	 For multirail within a socket, we try to find at
1797268245.326643905 	 least one HFI on the same socket as current task.
1797268245.330199955 	 If none found, we continue to use other HFIs within
1797268245.333843501 	 the system. => 0
1797268245.337350575 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268245.341452724 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268245.345124453 c498-072.stampede3.tacc.utexas.edu.553945env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268245.348846060 c505-021.stampede3.tacc.utexas.edu.308326env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268245.352761430 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268245.356547353 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.360198649 c505-003.stampede3.tacc.utexas.edu.960994env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.365980984 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.370393969 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.374097124 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.377930958 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.381932536 c498-072.stampede3.tacc.utexas.edu.553945env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268245.385765507 c504-021.stampede3.tacc.utexas.edu.3330054env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268245.389688458 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.394082885 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.398110494 c496-004.stampede3.tacc.utexas.edu.396424env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268245.401791765 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.405558024 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.409134902 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.412718646 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.416576414 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268245.420482621 0: Disabled (default),
1797268245.424300512 1: Enable multirail across all available HFIs,
1797268245.428874319 2: Enable multirail within socket.
1797268245.432393790 	 For multirail within a socket, we try to find at
1797268245.436224752 	 least one HFI on the same socket as current task.
1797268245.439883631 	 If none found, we continue to use other HFIs within
1797268245.443573772 	 the system. => 0
1797268245.447231092 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268245.451023777 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268245.454578110 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268245.458603452 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268245.462603843 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268245.466530011 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268245.470355782 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268245.474725556 c498-072.stampede3.tacc.utexas.edu.553947env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268245.478450282 c498-072.stampede3.tacc.utexas.edu.553947env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268245.482415076 c498-072.stampede3.tacc.utexas.edu.553947env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268245.486332620 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268245.490078541 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268245.493711081 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.497221385 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.500738872 c505-001.stampede3.tacc.utexas.edu.513702env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.504311733 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.508193950 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.511932247 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.515820087 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.519245802 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268245.522914885 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268245.526911740 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268245.530406987 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268245.534000725 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268245.538086353 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268245.541844444 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268245.545684024 c498-072.stampede3.tacc.utexas.edu.553947env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.549354723 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.553119034 c505-001.stampede3.tacc.utexas.edu.513704env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.557096795 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.560883316 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.564631215 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.568174827 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.571682331 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268245.575479755 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268245.579019458 c504-021.stampede3.tacc.utexas.edu.3330054env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268245.582615758 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.586217291 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.589879873 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.593479790 c496-004.stampede3.tacc.utexas.edu.396424env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268245.597163681 c498-072.stampede3.tacc.utexas.edu.553945env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268245.600889356 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268245.607114309 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268245.613952961 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.617934808 c498-072.stampede3.tacc.utexas.edu.553945env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.621574442 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.625105547 c504-114.stampede3.tacc.utexas.edu.351414env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.628902504 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.632475104 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.635909478 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.639461823 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.643165436 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.646838738 c506-081.stampede3.tacc.utexas.edu.833443env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268245.650270357  => 4294967295:4294967295
1797268245.654258218 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.658125746 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268245.662035729 0: Disabled (default),
1797268245.666035600 1: Enable multirail across all available HFIs,
1797268245.669831157 2: Enable multirail within socket.
1797268245.673596816 	 For multirail within a socket, we try to find at
1797268245.677093967 	 least one HFI on the same socket as current task.
1797268245.680852329 	 If none found, we continue to use other HFIs within
1797268245.684377325 	 the system. => 0
1797268245.688026228 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268245.691757205 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268245.695557832 c506-072.stampede3.tacc.utexas.edu.684330env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268245.699250038 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.703076053 c506-073.stampede3.tacc.utexas.edu.575526env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.706868593 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.710647022 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.714272961 c505-021.stampede3.tacc.utexas.edu.308328env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268245.717854951 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.721672396 c504-114.stampede3.tacc.utexas.edu.351416env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.725171747 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.728885049 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.732382299 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.736222085 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.740242384 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.744143774 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268245.748027635 0: Disabled (default),
1797268245.751892711 1: Enable multirail across all available HFIs,
1797268245.755606540 2: Enable multirail within socket.
1797268245.759379103 	 For multirail within a socket, we try to find at
1797268245.763120653 	 least one HFI on the same socket as current task.
1797268245.766841797 	 If none found, we continue to use other HFIs within
1797268245.770362645 	 the system. => 0
1797268245.774041065 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268245.777569069 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268245.781388702 c506-074.stampede3.tacc.utexas.edu.679822env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268245.784883433 c504-021.stampede3.tacc.utexas.edu.3330052env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268245.788878584 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268245.792844461 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268245.796579041 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268245.800277050 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.803968935 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.807740370 c506-074.stampede3.tacc.utexas.edu.679822env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268245.811806068 c506-074.stampede3.tacc.utexas.edu.679822env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268245.815758953 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268245.820294244 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268245.824452807 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268245.829178811 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268245.833120847 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268245.837594069 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268245.841898944 c506-072.stampede3.tacc.utexas.edu.684330env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268245.845967327 c506-072.stampede3.tacc.utexas.edu.684330env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268245.851045350 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268245.857698328 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268245.862201817 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.866252668 c506-072.stampede3.tacc.utexas.edu.684330env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.870336369 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268245.874333687 c506-073.stampede3.tacc.utexas.edu.575528env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268245.878229087 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268245.881934863 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268245.885737398 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.889792235 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.893757856 c505-021.stampede3.tacc.utexas.edu.308328env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268245.897723130 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268245.901705964 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268245.905494072 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268245.909352347 c506-074.stampede3.tacc.utexas.edu.679822env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268245.913188683 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268245.916909618 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268245.920735627 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268245.924776346 c504-021.stampede3.tacc.utexas.edu.3330052env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268245.928717642 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268245.932454024 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268245.936316963 c496-004.stampede3.tacc.utexas.edu.396426env *PSM2_ERRCHK_TIMEOUT       Errchk timeouts in mS <min:max:factor>   => 20:80:2 (default was 160:640:2)
1797268245.940194864 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268245.943856571 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268245.947788630 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268245.951369087 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268245.954971770 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268245.959025047 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268245.962837426 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268245.966793246 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_FLOW_CREDITS         Number of unacked packets (credits) per flow (default is 64) => 64
1797268245.970794410 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_SDMA                 hfi send dma flags (0 disables send dma, 2 disables send pio, 1 for both sdma/spio, default 1) =>0x1
1797268245.974672855 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_MQ_EAGER_SDMA_SZ     hfi pio-to-sdma eager switchover         => 16384
1797268245.978770970 c506-081.stampede3.tacc.utexas.edu.833441env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268245.982614974  => 4294967295:4294967295
1797268245.986170938 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268245.989714418 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268245.993381799 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268245.997214017 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268246.000971391 c506-093.stampede3.tacc.utexas.edu.2014759env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268246.004484785 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268246.008335911 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268246.012269488 c496-004.stampede3.tacc.utexas.edu.396426env  PSM2_BOUNCE_SZ            PSM bounce buffer size (default is 8192B) => 8192
1797268246.015980043 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.019773666 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268246.023656586 0: Disabled (default),
1797268246.027242382 1: Enable multirail across all available HFIs,
1797268246.030891518 2: Enable multirail within socket.
1797268246.034455505 	 For multirail within a socket, we try to find at
1797268246.038329589 	 least one HFI on the same socket as current task.
1797268246.042586406 	 If none found, we continue to use other HFIs within
1797268246.046608375 	 the system. => 0
1797268246.050380618 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268246.054195232 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268246.057976539 c496-104.stampede3.tacc.utexas.edu.1808106env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268246.062565610 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268246.066363152 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268246.070381981 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268246.074532987 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268246.078427850 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268246.082333278 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268246.086182259 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.090091662 c506-082.stampede3.tacc.utexas.edu.595410env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268246.094129389  => 4294967295:4294967295
1797268246.098047340 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.101942739 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.106035160 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268246.110452808 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.114424370 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.118517798 c496-104.stampede3.tacc.utexas.edu.1808106env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268246.122460807 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.126838291 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.130871879 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.135294227 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.139386233 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.144313461 c496-104.stampede3.tacc.utexas.edu.1808106env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268246.149507823 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268246.154254611 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268246.158661886 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268246.162913933 c496-104.stampede3.tacc.utexas.edu.1808106env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268246.166942628 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.170632170 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.174477504 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.178270176 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268246.182140173 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268246.185942460 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268246.189613212 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.193286920 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.197070324 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.201013442 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268246.205202738 0: Disabled (default),
1797268246.213804735 1: Enable multirail across all available HFIs,
1797268246.219633945 2: Enable multirail within socket.
1797268246.223238734 	 For multirail within a socket, we try to find at
1797268246.226904306 	 least one HFI on the same socket as current task.
1797268246.230980014 	 If none found, we continue to use other HFIs within
1797268246.234904698 	 the system. => 0
1797268246.240422840 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268246.244670015 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268246.249677828 c504-021.stampede3.tacc.utexas.edu.3330053env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268246.255338632 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_RCVTHREAD            Recv thread flags (0 disables thread)    =>0x1
1797268246.262224401 c504-021.stampede3.tacc.utexas.edu.3330053env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268246.270951747 c504-021.stampede3.tacc.utexas.edu.3330053env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268246.278368594 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268246.286731993 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268246.294680446 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268246.302677178 c504-021.stampede3.tacc.utexas.edu.3330053env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268246.310684327 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.318692409 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_CHECKSUM             Enable checksum of messages (0 disables checksum) =>0x0
1797268246.326842904 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MTU                  MTU specified by user: 1-7,256-8192,10240] => -1
1797268246.334814170 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_MAX_PENDING_SDMA_REQS PSM maximum pending SDMA requests        => 8
1797268246.342899940 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.350846592 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.358831312 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.366865020 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_PATH_SELECTION       Policy to use if multiple paths are available between endpoints. Options are adaptive, static_src, static_dest, static_base. Default is adaptive. => adaptive
1797268246.372775005 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_DISABLE_CCA          Disable use of Congestion Control Architecture (CCA) [enabled]  => 0
1797268246.378743116 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_CCA_PRESCAN          Enable Congestion Control Prescanning (disabled by default)  => 0
1797268246.383763470 c506-082.stampede3.tacc.utexas.edu.595408env  PSM2_PATH_NO_LMC_RANGE    Disable LMC route dispersion within this range, low_value:high_value
1797268246.391828277  => 4294967295:4294967295
1797268246.397790972 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.402755441 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.414750690 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268246.427829937 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268246.439805251 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268246.481932044 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.493834431 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.501924538 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.515876661 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.537686003 c496-011.stampede3.tacc.utexas.edu.720559env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268246.554578004 c496-011.stampede3.tacc.utexas.edu.720559env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268246.561627512 c496-011.stampede3.tacc.utexas.edu.720559env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268246.572874974 c496-011.stampede3.tacc.utexas.edu.720559env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268246.588391205 c496-011.stampede3.tacc.utexas.edu.720559env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.609899811 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268246.628820681 0: Disabled (default),
1797268246.639778320 1: Enable multirail across all available HFIs,
1797268246.647763798 2: Enable multirail within socket.
1797268246.653723451 	 For multirail within a socket, we try to find at
1797268246.658781509 	 least one HFI on the same socket as current task.
1797268246.666798727 	 If none found, we continue to use other HFIs within
1797268246.672759456 	 the system. => 0
1797268246.677704848 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268246.683749796 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268246.688713277 c506-093.stampede3.tacc.utexas.edu.2014758env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268246.694834528 c506-093.stampede3.tacc.utexas.edu.2014758env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268246.702793460 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.707788369 c506-093.stampede3.tacc.utexas.edu.2014758env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268246.717915839 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268246.736897582 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268246.741700381 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268246.746732882 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.751719263 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268246.759868220 0: Disabled (default),
1797268246.765758493 1: Enable multirail across all available HFIs,
1797268246.774766429 2: Enable multirail within socket.
1797268246.780797424 	 For multirail within a socket, we try to find at
1797268246.789774267 	 least one HFI on the same socket as current task.
1797268246.794744744 	 If none found, we continue to use other HFIs within
1797268246.799865865 	 the system. => 0
1797268246.805714252 c506-073.stampede3.tacc.utexas.edu.575528env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.810755660 c496-011.stampede3.tacc.utexas.edu.720561env  PSM2_TRACEMASK            Mask flags for tracing                   =>0x1
1797268246.816889341 c496-011.stampede3.tacc.utexas.edu.720561env  HFI_DISABLE_MMAP_MALLOC   Disable mmap for malloc()                => NO
1797268246.824898958 c496-011.stampede3.tacc.utexas.edu.720561env  PSM2_ADDR_FMT             Used to force PSM2 to use a particular version of EPID => 2
1797268246.834851843 c496-011.stampede3.tacc.utexas.edu.720561env  PSM2_MULTI_EP             PSM2 Multiple Endpoints (yes/no)         => YES (default was NO)
1797268246.839763601 c496-011.stampede3.tacc.utexas.edu.720561env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268246.844751786 c496-011.stampede3.tacc.utexas.edu.720561env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268246.852838962 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268246.858774189 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268246.863721129 c506-093.stampede3.tacc.utexas.edu.2014760env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268246.872783286 c506-093.stampede3.tacc.utexas.edu.2014760env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268246.879757727 c506-093.stampede3.tacc.utexas.edu.2014760env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268246.885730493 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268246.892755067 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268246.897728471 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268246.902749758 c496-011.stampede3.tacc.utexas.edu.720559env  PSM2_HAL_PREF             Indicate preference for HAL instance (Default is use first HAL instance to successfully initialize)) => 0
1797268246.908730732 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268246.913757392 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268246.919132097 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268246.924709173 c506-093.stampede3.tacc.utexas.edu.2014760env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268246.932847580 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268246.940766739 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268246.948872726 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268246.957872161 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268246.965879940 c506-093.stampede3.tacc.utexas.edu.2014758env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268246.973911156 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_MEMORY               Memory usage mode (normal or large)      => normal
1797268246.981851889 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_MQ_SENDREQS_MAX      Max num of isend requests in flight      => 1048576
1797268246.989853312 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268247.000852987 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268247.008853694 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268247.016867592 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268247.024800050 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268247.032699701 0: Disabled (default),
1797268247.040698471 1: Enable multirail across all available HFIs,
1797268247.048542667 2: Enable multirail within socket.
1797268247.056822407 	 For multirail within a socket, we try to find at
1797268247.064645361 	 least one HFI on the same socket as current task.
1797268247.072596245 	 If none found, we continue to use other HFIs within
1797268247.080370723 	 the system. => 0
1797268247.088615730 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268247.096877242 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268247.106028251 c505-003.stampede3.tacc.utexas.edu.960992env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268247.110750939 c506-093.stampede3.tacc.utexas.edu.2014759env  PSM2_MQ_RECVREQS_MAX      Max num of irecv requests in flight      => 1048576
1797268247.118888083 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268247.126840519 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268247.134848919 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268247.143781073 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268247.148690790 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268247.153663250 0: Disabled (default),
1797268247.158658447 1: Enable multirail across all available HFIs,
1797268247.166809404 2: Enable multirail within socket.
1797268247.172304889 	 For multirail within a socket, we try to find at
1797268247.176709963 	 least one HFI on the same socket as current task.
1797268247.184840260 	 If none found, we continue to use other HFIs within
1797268247.192648692 	 the system. => 0
1797268247.200488844 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268247.208812281 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268247.216571229 c505-003.stampede3.tacc.utexas.edu.960994env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268247.224851421 c505-003.stampede3.tacc.utexas.edu.960994env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268247.229497468 c505-003.stampede3.tacc.utexas.edu.960994env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268247.239951398 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268247.249408773 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268247.260914930 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268247.268461671 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268247.280960875 c504-114.stampede3.tacc.utexas.edu.351414env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268247.288859803 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268247.296934431 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268247.305847181 0: Disabled (default),
1797268247.313931531 1: Enable multirail across all available HFIs,
1797268247.321851471 2: Enable multirail within socket.
1797268247.329924717 	 For multirail within a socket, we try to find at
1797268247.337646492 	 least one HFI on the same socket as current task.
1797268247.345889835 	 If none found, we continue to use other HFIs within
1797268247.353831000 	 the system. => 0
1797268247.360933227 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268247.368807360 c505-001.stampede3.tacc.utexas.edu.513702env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268247.376811339 c505-001.stampede3.tacc.utexas.edu.513702env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268247.388881095 c505-003.stampede3.tacc.utexas.edu.960992env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268247.396956349 c505-003.stampede3.tacc.utexas.edu.960992env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268247.409454232 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268247.417880565 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268247.426395970 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268247.435585566 c505-003.stampede3.tacc.utexas.edu.960992env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268247.443791208 c505-001.stampede3.tacc.utexas.edu.513702env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268247.451818047 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268247.459795549 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268247.467795113 c505-003.stampede3.tacc.utexas.edu.960994env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268247.475821838 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268247.483816552 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268247.491763497 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268247.499785685 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268247.507789198 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268247.515790182 0: Disabled (default),
1797268247.523807069 1: Enable multirail across all available HFIs,
1797268247.531825215 2: Enable multirail within socket.
1797268247.539742619 	 For multirail within a socket, we try to find at
1797268247.544755992 	 least one HFI on the same socket as current task.
1797268247.550773467 	 If none found, we continue to use other HFIs within
1797268247.555763212 	 the system. => 0
1797268247.563786285 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_IB_SERVICE_ID        HFI Service ID for path resolution       => 1152940698815692800
1797268247.571798558 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_PATH_REC             Mechanism to query HFI path record (default is no path query) => none
1797268247.579885266 c505-001.stampede3.tacc.utexas.edu.513704env  HFI_UNIT                  Device Unit number (-1 autodetects)      => -1
1797268247.587819467 c505-001.stampede3.tacc.utexas.edu.513704env  HFI_PORT                  IB Port number (0 autodetects)           => 0
1797268247.595731553 c505-001.stampede3.tacc.utexas.edu.513704env  HFI_SL                    HFI outging ServiceLevel number (default 0) => 0
1797268247.603785978 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_PKEY                 HFI PKey to use for endpoint             => 32769
1797268247.611789619 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_NUM_SEND_BUFFERS     Number of send buffers to allocate [1024] => 1024
1797268247.619783586 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_SEND_IMMEDIATE_SIZE  Immediate data send size not requiring a buffer [128] => 128
1797268247.627782188 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268247.635784443 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268247.643839511 c506-073.stampede3.tacc.utexas.edu.575526env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268247.651793403 c505-001.stampede3.tacc.utexas.edu.513704env  PSM2_NUM_SEND_DESCRIPTORS Number of send descriptors to allocate [4096] => 4096
1797268247.659800162 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MQ_TINY_HFI_THRESH   hfi tiny packet switchover (max 8, default 8) => 8
1797268247.667797509 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MQ_RNDV_HFI_THRESH   hfi eager-to-rendezvous switchover       => 64000
1797268247.675798888 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MQ_RNDV_SHM_THRESH   shm eager-to-rendezvous switchover       => 16000
1797268247.683791023 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_DEVICES              Ordered list of PSM-level devices        => self,shm,hfi
1797268247.691782896 c504-114.stampede3.tacc.utexas.edu.351416env  PSM2_MULTIRAIL            Use all available HFIs in the system for communication.
1797268247.699496853 0: Disabled (default),
1797268247.704776019 1: Enable multirail across all available HFIs,
1797268247.711408434 2: Enable multirail within socket.
1797268247.719399063 	 For multirail within a socket, we try to find at
1797268247.727806770 	 least one HFI on the same socket as current task.
