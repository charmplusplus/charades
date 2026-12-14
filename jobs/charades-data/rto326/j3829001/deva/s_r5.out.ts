1797268404.935968831 # 2026-12-14 11:13:23 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268404.947951869 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268404.959898278 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r5 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268404.967874819 ========================================
1797268404.975863515 Devastator Gaussian PHOLD (Charades-compatible)
1797268404.983873643    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268404.991912456    Total LPs..............172032 (128 per rank)
1797268404.999887433    Start events...........15
1797268405.007826058    Lookahead..............100
1797268405.015851184    Mean (total)...........1000
1797268405.023946881    Remote.................1
1797268405.033989104    End time...............2048000
1797268405.039892084    RNG....................clcg4 (Charades/ROSS streams)
1797268405.044834611    Window.................static deva_static_look_dt=2000
1797268405.050899506 ========================================
1797268405.942924329 pdes::drain() status:
1797268405.950941419   gvt = 146894
1797268405.962929263   lookahead = 2000
1797268405.974964499   commits/sec = 3.73543e+08
1797268405.986985228   efficiency = 0.701452
1797268405.998949571 
1797268406.944967903 pdes::drain() status:
1797268406.954086756   gvt = 314377
1797268406.962777950   lookahead = 2000
1797268406.970904144   commits/sec = 4.32686e+08
1797268406.976932614   efficiency = 0.745399
1797268406.988922573 
1797268407.944973793 pdes::drain() status:
1797268407.956910610   gvt = 490331
1797268407.969040913   lookahead = 2000
1797268407.977771625   commits/sec = 4.52999e+08
1797268407.985965108   efficiency = 0.748358
1797268407.997958758 
1797268408.948962019 pdes::drain() status:
1797268408.958996551   gvt = 649055
1797268408.970941530   lookahead = 2000
1797268408.982989890   commits/sec = 4.09046e+08
1797268408.994947685   efficiency = 0.720193
1797268409.006998496 
1797268409.957916668 pdes::drain() status:
1797268409.965922734   gvt = 824519
1797268409.975961080   lookahead = 2000
1797268409.987916866   commits/sec = 4.51376e+08
1797268409.999885562   efficiency = 0.749527
1797268410.007865262 
1797268410.961745662 pdes::drain() status:
1797268410.969657952   gvt = 975583
1797268410.977662822   lookahead = 2000
1797268410.985633528   commits/sec = 3.88576e+08
1797268410.993622017   efficiency = 0.748273
1797268411.001639673 
1797268411.964951521 pdes::drain() status:
1797268411.976946830   gvt = 1.10408e+06
1797268411.993976467   lookahead = 2000
1797268412.007973369   commits/sec = 3.32895e+08
1797268412.018048524   efficiency = 0.735426
1797268412.030038196 
1797268412.966956581 pdes::drain() status:
1797268412.978964810   gvt = 1.26366e+06
1797268412.990937687   lookahead = 2000
1797268413.001980738   commits/sec = 4.08965e+08
1797268413.013989816   efficiency = 0.743273
1797268413.025740363 
1797268413.966715437 pdes::drain() status:
1797268413.974663996   gvt = 1.43626e+06
1797268413.982643913   lookahead = 2000
1797268413.990626299   commits/sec = 4.45187e+08
1797268413.998191156   efficiency = 0.742757
1797268414.006628951 
1797268414.969030080 pdes::drain() status:
1797268414.977973838   gvt = 1.5867e+06
1797268414.989703327   lookahead = 2000
1797268414.997505554   commits/sec = 3.87152e+08
1797268415.005929146   efficiency = 0.759524
1797268415.016945647 
1797268415.975915789 pdes::drain() status:
1797268415.987839675   gvt = 1.76128e+06
1797268415.995676438   lookahead = 2000
1797268416.003908374   commits/sec = 4.49142e+08
1797268416.011691838   efficiency = 0.745868
1797268416.019670158 
1797268416.978976958 pdes::drain() status:
1797268416.985203956   gvt = 1.91521e+06
1797268416.993996235   lookahead = 2000
1797268417.005991793   commits/sec = 3.96621e+08
1797268417.018971431   efficiency = 0.748599
1797268417.030989617 
1797268417.976594603 Committed events.........5287195602
1797268417.980639315 Executed events..........7127570164
1797268417.984497483 Rolled-back events.......1840374562
1797268417.988390173 Efficiency...............0.741795 (committed / executed)
1797268417.993385246 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268417.997979828 Dropped at end time......2580480
1797268418.001989827 Wall time................12.837403 s (max over ranks, drain only)
1797268418.006003737 Committed events/s.......4.118587e+08
1797268418.009839375 Deterministic............0 (engine's subtime-tie flag)
1797268418.013720953 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2995
1797268418.018015084 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7127570164 rolled_back=1840374562 efficiency=0.741795 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.837403 committed_per_s=4.118587e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2995 deterministic=0
1797268419.975364423 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797268419.979165690 [2026-12-14T11:13:39.621] error: *** STEP 3829001.11 ON c479-092 CANCELLED AT 2026-12-14T11:13:39 DUE TO TASK FAILURE ***
1797268419.982688242 *** Caught a signal (proc 6): SIGTERM(15)
1797268419.986360448 *** Caught a signal (proc 24): SIGTERM(15)
1797268419.990513591 *** Caught a signal (proc 0): SIGTERM(15)
1797268419.994116224 *** Caught a signal (proc 30): SIGTERM(15)
1797268419.997876913 *** Caught a signal (proc 42): SIGTERM(15)
1797268420.001918963 *** Caught a signal (proc 54): SIGTERM(15)
1797268420.005956377 *** Caught a signal (proc 18): SIGTERM(15)
1797268420.009684526 *** Caught a signal (proc 48): SIGTERM(15)
1797268420.013627965 *** Caught a signal (proc 66): SIGTERM(15)
1797268420.017187696 *** Caught a signal (proc 72): SIGTERM(15)
1797268420.020812803 *** Caught a signal (proc 90): SIGTERM(15)
1797268420.024530833 *** Caught a signal (proc 60): SIGTERM(15)
1797268420.028419281 *** Caught a signal (proc 84): SIGTERM(15)
1797268420.031985083 *** Caught a signal (proc 12): SIGTERM(15)
1797268420.035958996 *** Caught a signal (proc 96): SIGTERM(15)
1797268420.039812829 *** Caught a signal (proc 102): SIGTERM(15)
1797268420.043467568 *** Caught a signal (proc 114): SIGTERM(15)
1797268420.047184275 *** Caught a signal (proc 132): SIGTERM(15)
1797268420.051905189 *** Caught a signal (proc 120): SIGTERM(15)
1797268420.056190224 *** Caught a signal (proc 122): SIGTERM(15)
1797268420.060011734 *** Caught a signal (proc 126): SIGTERM(15)
1797268420.063506587 *** Caught a signal (proc 78): SIGTERM(15)
1797268420.067928066 *** Caught a signal (proc 121): SIGTERM(15)
1797268420.071701178 *** Caught a signal (proc 47): SIGTERM(15)
1797268420.075373534 *** Caught a signal (proc 162): SIGTERM(15)
1797268420.080288190 *** Caught a signal (proc 144): SIGTERM(15)
1797268420.083987449 *** Caught a signal (proc 44): SIGTERM(15)
1797268420.087956619 *** Caught a signal (proc 138): SIGTERM(15)
1797268420.091457309 *** Caught a signal (proc 45): SIGTERM(15)
1797268420.095118192 *** Caught a signal (proc 46): SIGTERM(15)
1797268420.099173359 *** Caught a signal (proc 26): SIGTERM(15)
1797268420.103212237 *** Caught a signal (proc 180): SIGTERM(15)
1797268420.106730580 *** Caught a signal (proc 174): SIGTERM(15)
1797268420.110320712 *** Caught a signal (proc 100): SIGTERM(15)
1797268420.113941697 *** Caught a signal (proc 89): SIGTERM(15)
1797268420.117442792 *** Caught a signal (proc 75): SIGTERM(15)
1797268420.120996476 *** Caught a signal (proc 77): SIGTERM(15)
1797268420.124512139 *** Caught a signal (proc 187): SIGTERM(15)
1797268420.128101923 *** Caught a signal (proc 182): SIGTERM(15)
1797268420.131800989 *** Caught a signal (proc 185): SIGTERM(15)
1797268420.135217070 *** Caught a signal (proc 108): SIGTERM(15)
1797268420.138686365 *** Caught a signal (proc 112): SIGTERM(15)
1797268420.142317381 *** Caught a signal (proc 150): SIGTERM(15)
1797268420.145990724 *** Caught a signal (proc 154): SIGTERM(15)
1797268420.149564581 *** Caught a signal (proc 155): SIGTERM(15)
1797268420.153363095 *** Caught a signal (proc 173): SIGTERM(15)
1797268420.156859101 *** Caught a signal (proc 39): SIGTERM(15)
1797268420.160642949 *** Caught a signal (proc 37): SIGTERM(15)
1797268420.164613838 *** Caught a signal (proc 38): SIGTERM(15)
1797268420.168204915 *** Caught a signal (proc 36): SIGTERM(15)
1797268420.171656296 *** Caught a signal (proc 41): SIGTERM(15)
1797268420.175115119 *** Caught a signal (proc 189): SIGTERM(15)
1797268420.178548223 *** Caught a signal (proc 190): SIGTERM(15)
1797268420.182216671 *** Caught a signal (proc 140): SIGTERM(15)
1797268420.185730905 *** Caught a signal (proc 191): SIGTERM(15)
1797268420.189310983 *** Caught a signal (proc 143): SIGTERM(15)
1797268420.192745283 *** Caught a signal (proc 168): SIGTERM(15)
1797268420.196348256 srun: error: c506-101: task 186: Exited with exit code 1
1797268420.199967337 srun: Terminating StepId=3829001.11
