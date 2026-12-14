1797268869.305932474 # 2026-12-14 11:21:08 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268869.317922046 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268869.325909405 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r18 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268869.333923373 ========================================
1797268869.345941002 Devastator Gaussian PHOLD (Charades-compatible)
1797268869.357917679    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268869.369816253    Total LPs..............172032 (128 per rank)
1797268869.377712174    Start events...........15
1797268869.385980204    Lookahead..............100
1797268869.397946809    Mean (total)...........1000
1797268869.406904536    Remote.................1
1797268869.414926082    End time...............2048000
1797268869.426903059    RNG....................clcg4 (Charades/ROSS streams)
1797268869.434865597    Window.................static deva_static_look_dt=2000
1797268869.443896467 ========================================
1797268870.309961309 pdes::drain() status:
1797268870.321926111   gvt = 152943
1797268870.330958354   lookahead = 2000
1797268870.341903142   commits/sec = 3.93388e+08
1797268870.349955640   efficiency = 0.70279
1797268870.364992659 
1797268871.313022534 pdes::drain() status:
1797268871.320006125   gvt = 323153
1797268871.331845584   lookahead = 2000
1797268871.341949416   commits/sec = 4.37313e+08
1797268871.353943515   efficiency = 0.723344
1797268871.365984859 
1797268872.316029868 pdes::drain() status:
1797268872.324992278   gvt = 499268
1797268872.336948310   lookahead = 2000
1797268872.348931358   commits/sec = 4.53697e+08
1797268872.360974397   efficiency = 0.755869
1797268872.372977000 
1797268873.314862436 pdes::drain() status:
1797268873.322963579   gvt = 668823
1797268873.332031846   lookahead = 2000
1797268873.338987161   commits/sec = 4.37187e+08
1797268873.350988591   efficiency = 0.74337
1797268873.362951567 
1797268874.322971613 pdes::drain() status:
1797268874.334998010   gvt = 835910
1797268874.347000681   lookahead = 2000
1797268874.358968475   commits/sec = 4.3174e+08
1797268874.370900895   efficiency = 0.754216
1797268874.378882671 
1797268875.326002479 pdes::drain() status:
1797268875.335004526   gvt = 1.0044e+06
1797268875.343960716   lookahead = 2000
1797268875.355683331   commits/sec = 4.33403e+08
1797268875.359855431   efficiency = 0.746427
1797268875.367938099 
1797268876.329032890 pdes::drain() status:
1797268876.337977881   gvt = 1.16825e+06
1797268876.349895823   lookahead = 2000
1797268876.358577440   commits/sec = 4.2194e+08
1797268876.366936368   efficiency = 0.738378
1797268876.377996672 
1797268877.334065971 pdes::drain() status:
1797268877.342998865   gvt = 1.33291e+06
1797268877.354955557   lookahead = 2000
1797268877.366452820   commits/sec = 4.20844e+08
1797268877.371947426   efficiency = 0.75051
1797268877.383973312 
1797268878.335983847 pdes::drain() status:
1797268878.347968271   gvt = 1.50108e+06
1797268878.360008794   lookahead = 2000
1797268878.368986262   commits/sec = 4.33846e+08
1797268878.379940652   efficiency = 0.749904
1797268878.390957809 
1797268879.335992582 pdes::drain() status:
1797268879.347966465   gvt = 1.66552e+06
1797268879.359984752   lookahead = 2000
1797268879.372024350   commits/sec = 4.23192e+08
1797268879.380939627   efficiency = 0.735114
1797268879.392868549 
1797268880.343993350 pdes::drain() status:
1797268880.356037218   gvt = 1.84028e+06
1797268880.364974279   lookahead = 2000
1797268880.376950282   commits/sec = 4.49872e+08
1797268880.388961803   efficiency = 0.747264
1797268880.400985469 
1797268881.341943909 pdes::drain() status:
1797268881.353839598   gvt = 2.00938e+06
1797268881.361878607   lookahead = 2000
1797268881.369886806   commits/sec = 4.36162e+08
1797268881.377945653   efficiency = 0.744726
1797268881.388972069 
1797268881.841891230 Committed events.........5287195602
1797268881.845637104 Executed events..........7130876118
1797268881.849787869 Rolled-back events.......1843680516
1797268881.853891975 Efficiency...............0.741451 (committed / executed)
1797268881.857833270 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268881.861948039 Dropped at end time......2580480
1797268881.866135112 Wall time................12.259317 s (max over ranks, drain only)
1797268881.870064782 Committed events/s.......4.312798e+08
1797268881.874528333 Deterministic............0 (engine's subtime-tie flag)
1797268881.879380163 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2989
1797268881.883037994 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7130876118 rolled_back=1843680516 efficiency=0.741451 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.259317 committed_per_s=4.312798e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2989 deterministic=0
