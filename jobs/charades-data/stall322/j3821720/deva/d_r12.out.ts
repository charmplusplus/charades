1797104285.818207475 # 2026-12-12 13:38:04 job 3821720 on c476-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797104285.827167033 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797104285.839194636 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r12 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797104285.851184185 ========================================
1797104285.863208605 Devastator Gaussian PHOLD (Charades-compatible)
1797104285.872191465    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797104285.884224462    Total LPs..............172032 (128 per rank)
1797104285.893326369    Start events...........15
1797104285.902012031    Lookahead..............100
1797104285.911210697    Mean (total)...........1000
1797104285.920163085    Remote.................1
1797104285.932203997    End time...............2048000
1797104285.944132161    RNG....................clcg4 (Charades/ROSS streams)
1797104285.956119099    Window.................static deva_static_look_dt=2000
1797104285.961245040 ========================================
1797104286.822236777 pdes::drain() status:
1797104286.831117499   gvt = 126183
1797104286.843156449   lookahead = 2000
1797104286.851158386   commits/sec = 3.22232e+08
1797104286.863192888   efficiency = 0.630023
1797104286.871918150 
1797104287.829176614 pdes::drain() status:
1797104287.837217550   gvt = 260537
1797104287.846174362   lookahead = 2000
1797104287.853948320   commits/sec = 3.44884e+08
1797104287.861721834   efficiency = 0.673546
1797104287.868828770 
1797104288.831284545 pdes::drain() status:
1797104288.839166911   gvt = 394087
1797104288.848012397   lookahead = 2000
1797104288.856025241   commits/sec = 3.43768e+08
1797104288.864450129   efficiency = 0.704568
1797104288.872248147 
1797104289.835158512 pdes::drain() status:
1797104289.847148714   gvt = 518076
1797104289.859169608   lookahead = 2000
1797104289.869144003   commits/sec = 3.13673e+08
1797104289.881070722   efficiency = 0.690329
1797104289.891135317 
1797104290.838141156 pdes::drain() status:
1797104290.850248614   gvt = 644837
1797104290.857130291   lookahead = 2000
1797104290.869201786   commits/sec = 3.19975e+08
1797104290.881199414   efficiency = 0.698031
1797104290.896226371 
1797104291.838137456 pdes::drain() status:
1797104291.850139893   gvt = 764533
1797104291.862187923   lookahead = 2000
1797104291.873182850   commits/sec = 3.07565e+08
1797104291.885220983   efficiency = 0.680233
1797104291.894213222 
1797104292.844199854 pdes::drain() status:
1797104292.853261006   gvt = 897146
1797104292.862271112   lookahead = 2000
1797104292.871149571   commits/sec = 3.39672e+08
1797104292.883146024   efficiency = 0.7048
1797104292.895227991 
1797104293.848172983 pdes::drain() status:
1797104293.860139303   gvt = 1.02581e+06
1797104293.872126578   lookahead = 2000
1797104293.884155164   commits/sec = 3.32167e+08
1797104293.896173700   efficiency = 0.707862
1797104293.905059404 
1797104294.850189995 pdes::drain() status:
1797104294.862100373   gvt = 1.1524e+06
1797104294.870097791   lookahead = 2000
1797104294.878183486   commits/sec = 3.28562e+08
1797104294.887198497   efficiency = 0.6869
1797104294.899179271 
1797104295.853214672 pdes::drain() status:
1797104295.861186782   gvt = 1.28632e+06
1797104295.873178552   lookahead = 2000
1797104295.885182602   commits/sec = 3.41113e+08
1797104295.897300893   efficiency = 0.710967
1797104295.906533411 
1797104296.857218313 pdes::drain() status:
1797104296.866232807   gvt = 1.40883e+06
1797104296.875127501   lookahead = 2000
1797104296.887227675   commits/sec = 3.19888e+08
1797104296.894052261   efficiency = 0.672635
1797104296.902011028 
1797104297.856187287 pdes::drain() status:
1797104297.862142562   gvt = 1.52315e+06
1797104297.872280258   lookahead = 2000
1797104297.881033636   commits/sec = 2.93212e+08
1797104297.889146710   efficiency = 0.655041
1797104297.901142934 
1797104298.863365015 pdes::drain() status:
1797104298.872287715   gvt = 1.64966e+06
1797104298.881283258   lookahead = 2000
1797104298.890135955   commits/sec = 3.24719e+08
1797104298.902255758   efficiency = 0.675363
1797104298.908310565 
1797104299.866313710 pdes::drain() status:
1797104299.875192102   gvt = 1.77652e+06
1797104299.888308170   lookahead = 2000
1797104299.896341246   commits/sec = 3.28072e+08
1797104299.905181810   efficiency = 0.696552
1797104299.917254511 
1797104300.871314524 pdes::drain() status:
1797104300.879966422   gvt = 1.89828e+06
1797104300.888290747   lookahead = 2000
1797104300.897287299   commits/sec = 3.12796e+08
1797104300.907349519   efficiency = 0.702514
1797104300.916120657 
1797104301.872297334 pdes::drain() status:
1797104301.881269217   gvt = 2.01706e+06
1797104301.890324633   lookahead = 2000
1797104301.899304681   commits/sec = 3.06424e+08
1797104301.908141343   efficiency = 0.701712
1797104301.917170120 
1797104302.370613891 Committed events.........5287195602
1797104302.374824948 Executed events..........7690663029
1797104302.379205237 Rolled-back events.......2403467427
1797104302.383304598 Efficiency...............0.687482 (committed / executed)
1797104302.387072662 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797104302.391278196 Dropped at end time......2580480
1797104302.395296266 Wall time................16.334236 s (max over ranks, drain only)
1797104302.399572855 Committed events/s.......3.236880e+08
1797104302.403464442 Deterministic............0 (engine's subtime-tie flag)
1797104302.407556290 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3170
1797104302.412052171 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7690663029 rolled_back=2403467427 efficiency=0.687482 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=16.334236 committed_per_s=3.236880e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3170 deterministic=0
1797104304.372883621 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797104304.376812534 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797104304.380551362 [2026-12-12T13:38:23.952] error: *** STEP 3821720.20 ON c476-092 CANCELLED AT 2026-12-12T13:38:23 DUE TO TASK FAILURE ***
1797104304.384161129 *** Caught a signal (proc 6): SIGTERM(15)
1797104304.387759297 *** Caught a signal (proc 0): SIGTERM(15)
1797104304.391301530 *** Caught a signal (proc 24): SIGTERM(15)
1797104304.394940747 *** Caught a signal (proc 36): SIGTERM(15)
1797104304.398464592 *** Caught a signal (proc 54): SIGTERM(15)
1797104304.403480870 *** Caught a signal (proc 48): SIGTERM(15)
1797104304.407315536 *** Caught a signal (proc 30): SIGTERM(15)
1797104304.411146736 *** Caught a signal (proc 84): SIGTERM(15)
1797104304.414794741 *** Caught a signal (proc 85): SIGTERM(15)
1797104304.418739905 *** Caught a signal (proc 96): SIGTERM(15)
1797104304.422841914 *** Caught a signal (proc 12): SIGTERM(15)
1797104304.426525519 *** Caught a signal (proc 108): SIGTERM(15)
1797104304.430489949 *** Caught a signal (proc 120): SIGTERM(15)
1797104304.434273733 *** Caught a signal (proc 60): SIGTERM(15)
1797104304.438211078 *** Caught a signal (proc 102): SIGTERM(15)
1797104304.442095350 *** Caught a signal (proc 65): SIGTERM(15)
1797104304.445871206 *** Caught a signal (proc 61): SIGTERM(15)
1797104304.449374851 *** Caught a signal (proc 62): SIGTERM(15)
1797104304.452812940 *** Caught a signal (proc 63): SIGTERM(15)
1797104304.456300446 *** Caught a signal (proc 18): SIGTERM(15)
1797104304.459755225 *** Caught a signal (proc 19): SIGTERM(15)
1797104304.463420136 *** Caught a signal (proc 126): SIGTERM(15)
1797104304.467182578 *** Caught a signal (proc 144): SIGTERM(15)
1797104304.470700698 *** Caught a signal (proc 20): SIGTERM(15)
1797104304.474294557 *** Caught a signal (proc 21): SIGTERM(15)
1797104304.477756626 *** Caught a signal (proc 78): SIGTERM(15)
1797104304.481398487 *** Caught a signal (proc 23): SIGTERM(15)
1797104304.485144919 *** Caught a signal (proc 72): SIGTERM(15)
1797104304.488685805 *** Caught a signal (proc 127): SIGTERM(15)
1797104304.492333471 *** Caught a signal (proc 81): SIGTERM(15)
1797104304.496014505 *** Caught a signal (proc 67): SIGTERM(15)
1797104304.499512134 *** Caught a signal (proc 128): SIGTERM(15)
1797104304.502961888 *** Caught a signal (proc 76): SIGTERM(15)
1797104304.506420033 *** Caught a signal (proc 82): SIGTERM(15)
1797104304.509868528 *** Caught a signal (proc 130): SIGTERM(15)
1797104304.513469438 *** Caught a signal (proc 83): SIGTERM(15)
1797104304.517200792 *** Caught a signal (proc 131): SIGTERM(15)
1797104304.520654962 *** Caught a signal (proc 156): SIGTERM(15)
1797104304.524220354 *** Caught a signal (proc 77): SIGTERM(15)
1797104304.527677800 *** Caught a signal (proc 180): SIGTERM(15)
1797104304.531111156 *** Caught a signal (proc 174): SIGTERM(15)
1797104304.534543724 *** Caught a signal (proc 168): SIGTERM(15)
1797104304.538153494 *** Caught a signal (proc 91): SIGTERM(15)
1797104304.541620122 *** Caught a signal (proc 7): SIGTERM(15)
1797104304.545247479 *** Caught a signal (proc 11): SIGTERM(15)
1797104304.548936877 *** Caught a signal (proc 93): SIGTERM(15)
1797104304.552675472 *** Caught a signal (proc 114): SIGTERM(15)
1797104304.556099543 *** Caught a signal (proc 95): SIGTERM(15)
1797104304.559627104 *** Caught a signal (proc 175): SIGTERM(15)
1797104304.563432727 *** Caught a signal (proc 162): SIGTERM(15)
1797104304.567186339 *** Caught a signal (proc 9): SIGTERM(15)
1797104304.570608691 *** Caught a signal (proc 10): SIGTERM(15)
1797104304.574017101 *** Caught a signal (proc 42): SIGTERM(15)
1797104304.577763994 *** Caught a signal (proc 47): SIGTERM(15)
1797104304.581573964 *** Caught a signal (proc 43): SIGTERM(15)
1797104304.585148378 *** Caught a signal (proc 132): SIGTERM(15)
1797104304.588991069 *** Caught a signal (proc 134): SIGTERM(15)
1797104304.592470275 *** Caught a signal (proc 136): SIGTERM(15)
1797104304.596093892 *** Caught a signal (proc 57): SIGTERM(15)
1797104304.599552361 *** Caught a signal (proc 58): SIGTERM(15)
1797104304.603169734 *** Caught a signal (proc 59): SIGTERM(15)
1797104304.606981987 *** Caught a signal (proc 14): SIGTERM(15)
1797104304.610481877 *** Caught a signal (proc 150): SIGTERM(15)
1797104304.614018559 *** Caught a signal (proc 15): SIGTERM(15)
1797104304.617564261 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797104304.621111786 *** Caught a signal (proc 154): SIGTERM(15)
1797104304.624572904 *** Caught a signal (proc 155): SIGTERM(15)
1797104304.628122632 *** Caught a signal (proc 165): SIGTERM(15)
1797104304.631879103 *** Caught a signal (proc 166): SIGTERM(15)
1797104304.635632988 *** Caught a signal (proc 185): SIGTERM(15)
1797104304.639112829 *** Caught a signal (proc 49): SIGTERM(15)
1797104304.642552823 *** Caught a signal (proc 66): SIGTERM(15)
1797104304.646053585 *** Caught a signal (proc 68): SIGTERM(15)
1797104304.649588448 *** Caught a signal (proc 69): SIGTERM(15)
1797104304.653135640 *** Caught a signal (proc 70): SIGTERM(15)
1797104304.656623866 *** Caught a signal (proc 186): SIGTERM(15)
1797104304.660139776 *** Caught a signal (proc 187): SIGTERM(15)
1797104304.663709858 *** Caught a signal (proc 189): SIGTERM(15)
1797104304.667213965 *** Caught a signal (proc 190): SIGTERM(15)
1797104304.670713756 *** Caught a signal (proc 191): SIGTERM(15)
1797104304.674431916 srun: error: c496-073: task 90: Exited with exit code 1
1797104304.678026446 srun: Terminating StepId=3821720.20
1797104304.682218096 srun: error: c500-043: task 138: Exited with exit code 1
1797104307.376415370 srun: error: c502-044: task 150: Exited with exit code 1
