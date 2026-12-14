1797268883.653939095 # 2026-12-14 11:21:22 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268883.665965758 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268883.677909322 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r18 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268883.685906727 ========================================
1797268883.693897662 Devastator Gaussian PHOLD (Charades-compatible)
1797268883.701871159    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268883.709929378    Total LPs..............172032 (128 per rank)
1797268883.722396593    Start events...........15
1797268883.730907232    Lookahead..............100
1797268883.736898671    Mean (total)...........1000
1797268883.744878339    Remote.................1
1797268883.752892446    End time...............2048000
1797268883.760906382    RNG....................clcg4 (Charades/ROSS streams)
1797268883.768899664    Window.................static deva_static_look_dt=2000
1797268883.776908780 ========================================
1797268884.656925141 pdes::drain() status:
1797268884.664907904   gvt = 167201
1797268884.669863895   lookahead = 2000
1797268884.677829518   commits/sec = 4.28827e+08
1797268884.686886475   efficiency = 0.698552
1797268884.694869900 
1797268885.661046562 pdes::drain() status:
1797268885.670125326   gvt = 349373
1797268885.676026858   lookahead = 2000
1797268885.683877696   commits/sec = 4.70108e+08
1797268885.690904458   efficiency = 0.744667
1797268885.698942950 
1797268886.666016422 pdes::drain() status:
1797268886.674933656   gvt = 440831
1797268886.686945329   lookahead = 2000
1797268886.698929093   commits/sec = 2.35961e+08
1797268886.710949553   efficiency = 0.745416
1797268886.722973480 
1797268887.669976459 pdes::drain() status:
1797268887.681977603   gvt = 612840
1797268887.694978885   lookahead = 2000
1797268887.706991593   commits/sec = 4.43677e+08
1797268887.717037362   efficiency = 0.749733
1797268887.725891871 
1797268888.673021043 pdes::drain() status:
1797268888.680999162   gvt = 786948
1797268888.692977327   lookahead = 2000
1797268888.704968370   commits/sec = 4.48664e+08
1797268888.716782512   efficiency = 0.745691
1797268888.724813449 
1797268889.675911196 pdes::drain() status:
1797268889.683783680   gvt = 956314
1797268889.691901398   lookahead = 2000
1797268889.699908423   commits/sec = 4.36722e+08
1797268889.707921137   efficiency = 0.746461
1797268889.715901518 
1797268890.674951063 pdes::drain() status:
1797268890.685804496   gvt = 1.12368e+06
1797268890.693808711   lookahead = 2000
1797268890.701874586   commits/sec = 4.31556e+08
1797268890.710920759   efficiency = 0.7493
1797268890.718932833 
1797268891.682991105 pdes::drain() status:
1797268891.694985867   gvt = 1.2988e+06
1797268891.706998777   lookahead = 2000
1797268891.718963400   commits/sec = 4.51391e+08
1797268891.730943254   efficiency = 0.75073
1797268891.742968464 
1797268892.687998094 pdes::drain() status:
1797268892.699007446   gvt = 1.47103e+06
1797268892.710992058   lookahead = 2000
1797268892.722966591   commits/sec = 4.44165e+08
1797268892.735016341   efficiency = 0.737175
1797268892.743978406 
1797268893.691018032 pdes::drain() status:
1797268893.699961700   gvt = 1.64026e+06
1797268893.710015310   lookahead = 2000
1797268893.716938501   commits/sec = 4.35367e+08
1797268893.729662612   efficiency = 0.749327
1797268893.734774476 
1797268894.695045099 pdes::drain() status:
1797268894.705095787   gvt = 1.80973e+06
1797268894.714029902   lookahead = 2000
1797268894.724036819   commits/sec = 4.37247e+08
1797268894.736008381   efficiency = 0.750845
1797268894.744059153 
1797268895.690625414 pdes::drain() status:
1797268895.695922554   gvt = 1.98477e+06
1797268895.704205023   lookahead = 2000
1797268895.711876102   commits/sec = 4.51616e+08
1797268895.718916417   efficiency = 0.751514
1797268895.725947359 
1797268896.191535304 Committed events.........5287195602
1797268896.195445290 Executed events..........7110391056
1797268896.199560154 Rolled-back events.......1823195454
1797268896.203381126 Efficiency...............0.743587 (committed / executed)
1797268896.206937144 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268896.210768410 Dropped at end time......2580480
1797268896.214590933 Wall time................12.412186 s (max over ranks, drain only)
1797268896.218319410 Committed events/s.......4.259681e+08
1797268896.222082865 Deterministic............0 (engine's subtime-tie flag)
1797268896.226358678 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3002
1797268896.231187597 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7110391056 rolled_back=1823195454 efficiency=0.743587 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.412186 committed_per_s=4.259681e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3002 deterministic=0
