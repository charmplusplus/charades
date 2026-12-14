1797269185.125945912 # 2026-12-14 11:26:24 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797269185.137884963 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797269185.145893743 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r26 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797269185.153899179 ========================================
1797269185.161943001 Devastator Gaussian PHOLD (Charades-compatible)
1797269185.173880718    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797269185.181914319    Total LPs..............172032 (128 per rank)
1797269185.396936861    Start events...........15
1797269185.408949110    Lookahead..............100
1797269185.421414559    Mean (total)...........1000
1797269185.429905685    Remote.................1
1797269185.438915590    End time...............2048000
1797269185.447878152    RNG....................clcg4 (Charades/ROSS streams)
1797269185.455917964    Window.................static deva_static_look_dt=2000
1797269185.464892309 ========================================
1797269186.132934720 pdes::drain() status:
1797269186.143003003   gvt = 166487
1797269186.152880713   lookahead = 2000
1797269186.160934595   commits/sec = 4.26619e+08
1797269186.171922444   efficiency = 0.700589
1797269186.183920228 
1797269187.139020302 pdes::drain() status:
1797269187.147983582   gvt = 350820
1797269187.159930356   lookahead = 2000
1797269187.172966410   commits/sec = 4.75094e+08
1797269187.184978927   efficiency = 0.755367
1797269187.196973582 
1797269188.137985525 pdes::drain() status:
1797269188.150012694   gvt = 526070
1797269188.158956650   lookahead = 2000
1797269188.170962775   commits/sec = 4.53515e+08
1797269188.182974669   efficiency = 0.748064
1797269188.194965247 
1797269189.145550244 pdes::drain() status:
1797269189.151919804   gvt = 700938
1797269189.162029236   lookahead = 2000
1797269189.170915658   commits/sec = 4.49797e+08
1797269189.178994050   efficiency = 0.739201
1797269189.189015083 
1797269190.148026186 pdes::drain() status:
1797269190.156967684   gvt = 876774
1797269190.168992708   lookahead = 2000
1797269190.180969456   commits/sec = 4.53575e+08
1797269190.192994975   efficiency = 0.75443
1797269190.204011061 
1797269191.151005440 pdes::drain() status:
1797269191.162977129   gvt = 1.03576e+06
1797269191.174966237   lookahead = 2000
1797269191.186957182   commits/sec = 4.0919e+08
1797269191.198977049   efficiency = 0.722905
1797269191.209948247 
1797269192.152042095 pdes::drain() status:
1797269192.159027522   gvt = 1.21136e+06
1797269192.165976143   lookahead = 2000
1797269192.176033661   commits/sec = 4.53214e+08
1797269192.184765825   efficiency = 0.753213
1797269192.192846620 
1797269193.151981987 pdes::drain() status:
1797269193.162984921   gvt = 1.38684e+06
1797269193.175018081   lookahead = 2000
1797269193.183940310   commits/sec = 4.51177e+08
1797269193.195935613   efficiency = 0.745541
1797269193.207940934 
1797269194.158989934 pdes::drain() status:
1797269194.170957230   gvt = 1.56322e+06
1797269194.182976772   lookahead = 2000
1797269194.195002561   commits/sec = 4.54222e+08
1797269194.206940718   efficiency = 0.749652
1797269194.218990149 
1797269195.159690123 pdes::drain() status:
1797269195.167661250   gvt = 1.73274e+06
1797269195.175669137   lookahead = 2000
1797269195.181898755   commits/sec = 4.37423e+08
1797269195.189774087   efficiency = 0.748538
1797269195.198928582 
1797269196.165996456 pdes::drain() status:
1797269196.173949255   gvt = 1.90108e+06
1797269196.186047068   lookahead = 2000
1797269196.194962819   commits/sec = 4.33829e+08
1797269196.203926078   efficiency = 0.746234
1797269196.214972095 
1797269197.163079377 Committed events.........5287195602
1797269197.167191257 Executed events..........7116563181
1797269197.171160835 Rolled-back events.......1829367579
1797269197.175163190 Efficiency...............0.742942 (committed / executed)
1797269197.179176753 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797269197.183189109 Dropped at end time......2580480
1797269197.187223185 Wall time................11.887714 s (max over ranks, drain only)
1797269197.191982381 Committed events/s.......4.447613e+08
1797269197.196241598 Deterministic............0 (engine's subtime-tie flag)
1797269197.201085433 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2993
1797269197.207041759 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7116563181 rolled_back=1829367579 efficiency=0.742942 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.887714 committed_per_s=4.447613e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2993 deterministic=0
1797269199.163141988 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269199.168539657 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269199.172434347 [2026-12-14T11:26:38.799] error: *** STEP 3829001.52 ON c479-092 CANCELLED AT 2026-12-14T11:26:38 DUE TO TASK FAILURE ***
1797269199.176884868 *** Caught a signal (proc 23): SIGTERM(15)
1797269199.180710086 *** Caught a signal (proc 18): SIGTERM(15)
1797269199.184644601 *** Caught a signal (proc 36): SIGTERM(15)
1797269199.188574563 *** Caught a signal (proc 25): SIGTERM(15)
1797269199.192248613 *** Caught a signal (proc 6): SIGTERM(15)
1797269199.196008446 *** Caught a signal (proc 12): SIGTERM(15)
1797269199.199701332 *** Caught a signal (proc 19): SIGTERM(15)
1797269199.203286099 *** Caught a signal (proc 26): SIGTERM(15)
1797269199.207031701 *** Caught a signal (proc 28): SIGTERM(15)
1797269199.210835190 *** Caught a signal (proc 13): SIGTERM(15)
1797269199.214559990 *** Caught a signal (proc 14): SIGTERM(15)
1797269199.218539358 *** Caught a signal (proc 60): SIGTERM(15)
1797269199.222408349 *** Caught a signal (proc 15): SIGTERM(15)
1797269199.226205535 *** Caught a signal (proc 2): SIGTERM(15)
1797269199.229790733 *** Caught a signal (proc 61): SIGTERM(15)
1797269199.233399767 *** Caught a signal (proc 16): SIGTERM(15)
1797269199.236995397 *** Caught a signal (proc 62): SIGTERM(15)
1797269199.240602098 *** Caught a signal (proc 17): SIGTERM(15)
1797269199.244174433 *** Caught a signal (proc 1): SIGTERM(15)
1797269199.248090393 *** Caught a signal (proc 63): SIGTERM(15)
1797269199.252137653 *** Caught a signal (proc 64): SIGTERM(15)
1797269199.255749899 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269199.259454411 *** Caught a signal (proc 27): SIGTERM(15)
1797269199.263244558 *** Caught a signal (proc 72): SIGTERM(15)
1797269199.267287191 *** Caught a signal (proc 54): SIGTERM(15)
1797269199.270833151 *** Caught a signal (proc 102): SIGTERM(15)
1797269199.274604205 *** Caught a signal (proc 76): SIGTERM(15)
1797269199.278405993 *** Caught a signal (proc 109): SIGTERM(15)
1797269199.282123426 *** Caught a signal (proc 56): SIGTERM(15)
1797269199.285923526 *** Caught a signal (proc 104): SIGTERM(15)
1797269199.289698219 *** Caught a signal (proc 110): SIGTERM(15)
1797269199.293346975 *** Caught a signal (proc 96): SIGTERM(15)
1797269199.297150197 *** Caught a signal (proc 106): SIGTERM(15)
1797269199.301110881 *** Caught a signal (proc 114): SIGTERM(15)
1797269199.304771220 *** Caught a signal (proc 108): SIGTERM(15)
1797269199.308353925 *** Caught a signal (proc 90): SIGTERM(15)
1797269199.311850080 *** Caught a signal (proc 115): SIGTERM(15)
1797269199.315406910 *** Caught a signal (proc 92): SIGTERM(15)
1797269199.319123313 *** Caught a signal (proc 120): SIGTERM(15)
1797269199.322679593 *** Caught a signal (proc 42): SIGTERM(15)
1797269199.326223913 *** Caught a signal (proc 117): SIGTERM(15)
1797269199.329980992 *** Caught a signal (proc 77): SIGTERM(15)
1797269199.333829814 *** Caught a signal (proc 113): SIGTERM(15)
1797269199.337440543 *** Caught a signal (proc 139): SIGTERM(15)
1797269199.341183125 *** Caught a signal (proc 122): SIGTERM(15)
1797269199.344946121 *** Caught a signal (proc 43): SIGTERM(15)
1797269199.348546529 *** Caught a signal (proc 112): SIGTERM(15)
1797269199.352299052 *** Caught a signal (proc 73): SIGTERM(15)
1797269199.356518358 *** Caught a signal (proc 75): SIGTERM(15)
1797269199.360160994 *** Caught a signal (proc 132): SIGTERM(15)
1797269199.363793202 *** Caught a signal (proc 46): SIGTERM(15)
1797269199.367943324 *** Caught a signal (proc 150): SIGTERM(15)
1797269199.371558019 *** Caught a signal (proc 123): SIGTERM(15)
1797269199.375207423 *** Caught a signal (proc 138): SIGTERM(15)
1797269199.379282614 *** Caught a signal (proc 144): SIGTERM(15)
1797269199.384066726 *** Caught a signal (proc 126): SIGTERM(15)
1797269199.388677834 *** Caught a signal (proc 151): SIGTERM(15)
1797269199.392741200 *** Caught a signal (proc 153): SIGTERM(15)
1797269199.396213452 *** Caught a signal (proc 155): SIGTERM(15)
1797269199.400276010 *** Caught a signal (proc 133): SIGTERM(15)
1797269199.407343517 *** Caught a signal (proc 127): SIGTERM(15)
1797269199.411099074 *** Caught a signal (proc 154): SIGTERM(15)
1797269199.414649516 *** Caught a signal (proc 128): SIGTERM(15)
1797269199.418235690 *** Caught a signal (proc 130): SIGTERM(15)
1797269199.422290587 *** Caught a signal (proc 129): SIGTERM(15)
1797269199.426176201 *** Caught a signal (proc 131): SIGTERM(15)
1797269199.429670794 *** Caught a signal (proc 84): SIGTERM(15)
1797269199.433631824 *** Caught a signal (proc 86): SIGTERM(15)
1797269199.437731472 *** Caught a signal (proc 162): SIGTERM(15)
1797269199.443028576 *** Caught a signal (proc 168): SIGTERM(15)
1797269199.446699590 *** Caught a signal (proc 170): SIGTERM(15)
1797269199.450398597 *** Caught a signal (proc 105): SIGTERM(15)
1797269199.456716873 *** Caught a signal (proc 164): SIGTERM(15)
1797269199.464313883 *** Caught a signal (proc 107): SIGTERM(15)
1797269199.472823538 *** Caught a signal (proc 180): SIGTERM(15)
1797269199.479337320 *** Caught a signal (proc 156): SIGTERM(15)
1797269199.484453410 *** Caught a signal (proc 87): SIGTERM(15)
1797269199.489500625 *** Caught a signal (proc 57): SIGTERM(15)
1797269199.494358501 *** Caught a signal (proc 169): SIGTERM(15)
1797269199.497855188 *** Caught a signal (proc 97): SIGTERM(15)
1797269199.501406543 *** Caught a signal (proc 116): SIGTERM(15)
1797269199.504946046 *** Caught a signal (proc 99): SIGTERM(15)
1797269199.508452574 *** Caught a signal (proc 171): SIGTERM(15)
1797269199.511910160 *** Caught a signal (proc 98): SIGTERM(15)
1797269199.515421859 *** Caught a signal (proc 100): SIGTERM(15)
1797269199.519135714 *** Caught a signal (proc 172): SIGTERM(15)
1797269199.522659861 *** Caught a signal (proc 101): SIGTERM(15)
1797269199.526270031 *** Caught a signal (proc 174): SIGTERM(15)
1797269199.529794193 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269199.533418102 *** Caught a signal (proc 186): SIGTERM(15)
1797269199.537279677 *** Caught a signal (proc 49): SIGTERM(15)
1797269199.541496106 *** Caught a signal (proc 190): SIGTERM(15)
1797269199.545349665 *** Caught a signal (proc 191): SIGTERM(15)
1797269199.548945765 *** Caught a signal (proc 0): SIGTERM(15)
1797269199.552381379 *** Caught a signal (proc 53): SIGTERM(15)
1797269199.556033836 *** Caught a signal (proc 5): SIGTERM(15)
1797269199.559588186 *** Caught a signal (proc 48): SIGTERM(15)
1797269199.563204072 *** Caught a signal (proc 50): SIGTERM(15)
1797269199.567140903 *** Caught a signal (proc 51): SIGTERM(15)
1797269199.571332672 *** Caught a signal (proc 52): SIGTERM(15)
1797269199.574983695 *** Caught a signal (proc 29): SIGTERM(15)
1797269199.578466785 *** Caught a signal (proc 66): SIGTERM(15)
1797269199.582143666 *** Caught a signal (proc 68): SIGTERM(15)
1797269199.586092820 *** Caught a signal (proc 70): SIGTERM(15)
1797269199.589807069 *** Caught a signal (proc 71): SIGTERM(15)
1797269199.595523616 *** Caught a signal (proc 125): SIGTERM(15)
1797269199.599742090 *** Caught a signal (proc 30): SIGTERM(15)
1797269199.603722181 *** Caught a signal (proc 85): SIGTERM(15)
1797269199.608063677 *** Caught a signal (proc 124): SIGTERM(15)
1797269199.611881856 *** Caught a signal (proc 88): SIGTERM(15)
1797269199.615541733 *** Caught a signal (proc 182): SIGTERM(15)
1797269199.619395519 *** Caught a signal (proc 184): SIGTERM(15)
1797269199.623366002 *** Caught a signal (proc 185): SIGTERM(15)
1797269199.627297624 *** Caught a signal (proc 183): SIGTERM(15)
1797269199.631627929 *** Caught a signal (proc 176): SIGTERM(15)
1797269199.635230241 *** Caught a signal (proc 79): SIGTERM(15)
1797269199.638783396 *** Caught a signal (proc 80): SIGTERM(15)
1797269199.642301552 *** Caught a signal (proc 81): SIGTERM(15)
1797269199.645843003 *** Caught a signal (proc 82): SIGTERM(15)
1797269199.649399666 *** Caught a signal (proc 83): SIGTERM(15)
1797269199.652951725 *** Caught a signal (proc 31): SIGTERM(15)
1797269199.656382885 *** Caught a signal (proc 32): SIGTERM(15)
1797269199.660084347 *** Caught a signal (proc 33): SIGTERM(15)
1797269199.663746190 *** Caught a signal (proc 34): SIGTERM(15)
1797269199.667400669 *** Caught a signal (proc 35): SIGTERM(15)
1797269199.671037272 *** Caught a signal (proc 175): SIGTERM(15)
1797269199.674652556 *** Caught a signal (proc 177): SIGTERM(15)
1797269199.678194456 *** Caught a signal (proc 178): SIGTERM(15)
1797269199.682681918 *** Caught a signal (proc 179): SIGTERM(15)
1797269199.686543871 *** Caught a signal (proc 24): SIGTERM(15)
1797269199.690141378 *** Caught a signal (proc 39): SIGTERM(15)
1797269199.693677708 *** Caught a signal (proc 67): SIGTERM(15)
1797269199.697301976 *** Caught a signal (proc 157): SIGTERM(15)
1797269199.700800967 *** Caught a signal (proc 158): SIGTERM(15)
1797269199.704522357 *** Caught a signal (proc 188): SIGTERM(15)
1797269199.708279301 *** Caught a signal (proc 159): SIGTERM(15)
1797269199.711821695 *** Caught a signal (proc 163): SIGTERM(15)
1797269199.715702913 *** Caught a signal (proc 167): SIGTERM(15)
1797269199.719708337 *** Caught a signal (proc 165): SIGTERM(15)
1797269199.723340568 *** Caught a signal (proc 58): SIGTERM(15)
1797269199.726822728 *** Caught a signal (proc 189): SIGTERM(15)
1797269199.731405551 *** Caught a signal (proc 93): SIGTERM(15)
1797269199.734912236 *** Caught a signal (proc 95): SIGTERM(15)
1797269199.738417929 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269199.742296872 srun: error: c506-072: task 138: Exited with exit code 1
1797269199.746167014 srun: Terminating StepId=3829001.52
1797269199.749922071 srun: error: c506-082: task 162: Exited with exit code 1
1797269199.753616116 srun: error: c506-101: task 186: Exited with exit code 1
1797269199.757207604 srun: error: c504-023: task 78: Exited with exit code 1
1797269202.167335003 srun: error: c506-074: task 150: Exited with exit code 1
