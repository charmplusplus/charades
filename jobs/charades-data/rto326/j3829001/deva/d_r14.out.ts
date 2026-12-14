1797268754.557956225 # 2026-12-14 11:19:13 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268754.569888882 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268754.577918516 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r14 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268754.585887903 ========================================
1797268754.593907271 Devastator Gaussian PHOLD (Charades-compatible)
1797268754.601871645    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268754.609869734    Total LPs..............172032 (128 per rank)
1797268754.617878864    Start events...........15
1797268754.625945719    Lookahead..............100
1797268754.635760647    Mean (total)...........1000
1797268754.641473948    Remote.................1
1797268754.646873769    End time...............2048000
1797268754.651915124    RNG....................clcg4 (Charades/ROSS streams)
1797268754.657935115    Window.................static deva_static_look_dt=2000
1797268754.663918132 ========================================
1797268755.564919395 pdes::drain() status:
1797268755.572935949   gvt = 170010
1797268755.584943330   lookahead = 2000
1797268755.596947968   commits/sec = 4.35878e+08
1797268755.606988718   efficiency = 0.712672
1797268755.616897965 
1797268756.567988574 pdes::drain() status:
1797268756.579997558   gvt = 350456
1797268756.591890743   lookahead = 2000
1797268756.599955913   commits/sec = 4.66004e+08
1797268756.610954698   efficiency = 0.734845
1797268756.621944874 
1797268757.567935139 pdes::drain() status:
1797268757.580004029   gvt = 523999
1797268757.591971372   lookahead = 2000
1797268757.603967238   commits/sec = 4.4719e+08
1797268757.616018577   efficiency = 0.736777
1797268757.624983015 
1797268758.574969923 pdes::drain() status:
1797268758.583957808   gvt = 692940
1797268758.596029475   lookahead = 2000
1797268758.603936988   commits/sec = 4.35773e+08
1797268758.615979221   efficiency = 0.746319
1797268758.627964384 
1797268759.577996255 pdes::drain() status:
1797268759.589954246   gvt = 866103
1797268759.601956648   lookahead = 2000
1797268759.613965899   commits/sec = 4.46721e+08
1797268759.625946023   efficiency = 0.74452
1797268759.637931622 
1797268760.583008477 pdes::drain() status:
1797268760.594980695   gvt = 1.04106e+06
1797268760.606964931   lookahead = 2000
1797268760.618949340   commits/sec = 4.4916e+08
1797268760.630981869   efficiency = 0.743615
1797268760.643015195 
1797268761.585984060 pdes::drain() status:
1797268761.597784669   gvt = 1.2142e+06
1797268761.605966338   lookahead = 2000
1797268761.616952542   commits/sec = 4.46165e+08
1797268761.628969910   efficiency = 0.734848
1797268761.640911311 
1797268762.583977517 pdes::drain() status:
1797268762.593962436   gvt = 1.38882e+06
1797268762.603961042   lookahead = 2000
1797268762.613009383   commits/sec = 4.49691e+08
1797268762.624929620   efficiency = 0.74982
1797268762.636973591 
1797268763.588996256 pdes::drain() status:
1797268763.599938180   gvt = 1.55498e+06
1797268763.611983064   lookahead = 2000
1797268763.623995671   commits/sec = 4.29547e+08
1797268763.635966342   efficiency = 0.742532
1797268763.647977013 
1797268764.599086671 pdes::drain() status:
1797268764.607993729   gvt = 1.72874e+06
1797268764.619886938   lookahead = 2000
1797268764.627951241   commits/sec = 4.47696e+08
1797268764.639939259   efficiency = 0.740912
1797268764.651949757 
1797268765.605007991 pdes::drain() status:
1797268765.617012596   gvt = 1.90441e+06
1797268765.624980633   lookahead = 2000
1797268765.637001567   commits/sec = 4.51657e+08
1797268765.648970438   efficiency = 0.752484
1797268765.660957154 
1797268766.601970995 Committed events.........5287195602
1797268766.606527814 Executed events..........7131930967
1797268766.610447270 Rolled-back events.......1844735365
1797268766.614120208 Efficiency...............0.741341 (committed / executed)
1797268766.618417052 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268766.622295091 Dropped at end time......2580480
1797268766.626168595 Wall time................11.839925 s (max over ranks, drain only)
1797268766.629816202 Committed events/s.......4.465565e+08
1797268766.633582621 Deterministic............0 (engine's subtime-tie flag)
1797268766.637157376 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2995
1797268766.641500696 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7131930967 rolled_back=1844735365 efficiency=0.741341 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.839925 committed_per_s=4.465565e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2995 deterministic=0
