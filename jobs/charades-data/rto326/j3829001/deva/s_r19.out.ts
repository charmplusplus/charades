1797268912.577943543 # 2026-12-14 11:21:51 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268912.589949940 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268912.601902344 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r19 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268912.609912470 ========================================
1797268912.616877262 Devastator Gaussian PHOLD (Charades-compatible)
1797268912.624930484    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268912.636916111    Total LPs..............172032 (128 per rank)
1797268912.644798996    Start events...........15
1797268912.652896327    Lookahead..............100
1797268912.658819875    Mean (total)...........1000
1797268912.663834980    Remote.................1
1797268912.668840885    End time...............2048000
1797268912.673891341    RNG....................clcg4 (Charades/ROSS streams)
1797268912.678875123    Window.................static deva_static_look_dt=2000
1797268912.686946194 ========================================
1797268913.584932508 pdes::drain() status:
1797268913.596841117   gvt = 166819
1797268913.604661828   lookahead = 2000
1797268913.612640512   commits/sec = 4.29401e+08
1797268913.620675602   efficiency = 0.701245
1797268913.628752086 
1797268914.585027498 pdes::drain() status:
1797268914.593886733   gvt = 292279
1797268914.601706045   lookahead = 2000
1797268914.609833149   commits/sec = 3.2191e+08
1797268914.618006159   efficiency = 0.743202
1797268914.630030669 
1797268915.591063465 pdes::drain() status:
1797268915.600006049   gvt = 467851
1797268915.612061027   lookahead = 2000
1797268915.621023411   commits/sec = 4.52251e+08
1797268915.630018051   efficiency = 0.750431
1797268915.639038003 
1797268916.597074622 pdes::drain() status:
1797268916.606040763   gvt = 642244
1797268916.615020264   lookahead = 2000
1797268916.620976954   commits/sec = 4.48865e+08
1797268916.633077496   efficiency = 0.750322
1797268916.640032086 
1797268917.593085911 pdes::drain() status:
1797268917.599970017   gvt = 810681
1797268917.610019202   lookahead = 2000
1797268917.619046623   commits/sec = 4.34699e+08
1797268917.628581766   efficiency = 0.746842
1797268917.636957928 
1797268918.603070782 pdes::drain() status:
1797268918.611944164   gvt = 984725
1797268918.620977287   lookahead = 2000
1797268918.631001135   commits/sec = 4.47665e+08
1797268918.643073181   efficiency = 0.746668
1797268918.652000168 
1797268919.605990563 pdes::drain() status:
1797268919.616043240   gvt = 1.15844e+06
1797268919.625082606   lookahead = 2000
1797268919.634042157   commits/sec = 4.4677e+08
1797268919.643000741   efficiency = 0.749225
1797268919.655069608 
1797268920.616081850 pdes::drain() status:
1797268920.625023873   gvt = 1.30396e+06
1797268920.634093982   lookahead = 2000
1797268920.647102944   commits/sec = 3.75086e+08
1797268920.659020638   efficiency = 0.750058
1797268920.670906007 
1797268921.614048663 pdes::drain() status:
1797268921.623095705   gvt = 1.47831e+06
1797268921.632002029   lookahead = 2000
1797268921.644035859   commits/sec = 4.48973e+08
1797268921.653076099   efficiency = 0.750442
1797268921.659298704 
1797268922.618880588 pdes::drain() status:
1797268922.626806466   gvt = 1.6425e+06
1797268922.631870755   lookahead = 2000
1797268922.642041677   commits/sec = 4.2332e+08
1797268922.651002359   efficiency = 0.729255
1797268922.663046522 
1797268923.624085901 pdes::drain() status:
1797268923.633025252   gvt = 1.81773e+06
1797268923.639979186   lookahead = 2000
1797268923.652031475   commits/sec = 4.49451e+08
1797268923.661064313   efficiency = 0.752462
1797268923.670045716 
1797268924.624033075 pdes::drain() status:
1797268924.629927691   gvt = 1.99131e+06
1797268924.634902347   lookahead = 2000
1797268924.642818316   commits/sec = 4.47003e+08
1797268924.651011121   efficiency = 0.744415
1797268924.663094300 
1797268925.122673474 Committed events.........5287195602
1797268925.126879932 Executed events..........7109227851
1797268925.130757863 Rolled-back events.......1822032249
1797268925.134718590 Efficiency...............0.743709 (committed / executed)
1797268925.138327416 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268925.142273182 Dropped at end time......2580480
1797268925.145993298 Wall time................12.350604 s (max over ranks, drain only)
1797268925.149788697 Committed events/s.......4.280921e+08
1797268925.153454527 Deterministic............0 (engine's subtime-tie flag)
1797268925.157278369 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2991
1797268925.161271724 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7109227851 rolled_back=1822032249 efficiency=0.743709 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.350604 committed_per_s=4.280921e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2991 deterministic=0
