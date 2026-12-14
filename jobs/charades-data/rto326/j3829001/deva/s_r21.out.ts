1797268970.727934170 # 2026-12-14 11:22:49 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268970.739916503 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268970.747867561 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r21 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268970.755902608 ========================================
1797268970.763841854 Devastator Gaussian PHOLD (Charades-compatible)
1797268970.771893387    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268970.779898747    Total LPs..............172032 (128 per rank)
1797268970.787921921    Start events...........15
1797268970.795715549    Lookahead..............100
1797268970.803865369    Mean (total)...........1000
1797268970.811907490    Remote.................1
1797268970.818837325    End time...............2048000
1797268970.824955436    RNG....................clcg4 (Charades/ROSS streams)
1797268970.831913889    Window.................static deva_static_look_dt=2000
1797268970.838919957 ========================================
1797268971.734933419 pdes::drain() status:
1797268971.746937849   gvt = 166126
1797268971.758930518   lookahead = 2000
1797268971.769898030   commits/sec = 4.26886e+08
1797268971.777922991   efficiency = 0.696492
1797268971.789881165 
1797268972.734018776 pdes::drain() status:
1797268972.742912960   gvt = 346918
1797268972.751544722   lookahead = 2000
1797268972.759865002   commits/sec = 4.6621e+08
1797268972.771043430   efficiency = 0.750946
1797268972.782973639 
1797268973.741957536 pdes::drain() status:
1797268973.753976377   gvt = 521825
1797268973.765987353   lookahead = 2000
1797268973.777980651   commits/sec = 4.50624e+08
1797268973.790004834   efficiency = 0.748104
1797268973.801950081 
1797268974.748059517 pdes::drain() status:
1797268974.756933213   gvt = 694504
1797268974.769024166   lookahead = 2000
1797268974.777713343   commits/sec = 4.43981e+08
1797268974.785947776   efficiency = 0.737201
1797268974.798002041 
1797268975.751062740 pdes::drain() status:
1797268975.759949396   gvt = 868161
1797268975.771983191   lookahead = 2000
1797268975.783937396   commits/sec = 4.47219e+08
1797268975.794931495   efficiency = 0.746962
1797268975.807004789 
1797268976.757968012 pdes::drain() status:
1797268976.774947327   gvt = 1.04315e+06
1797268976.786896559   lookahead = 2000
1797268976.794985191   commits/sec = 4.50749e+08
1797268976.806990282   efficiency = 0.749832
1797268976.818924948 
1797268977.756991539 pdes::drain() status:
1797268977.766915538   gvt = 1.21175e+06
1797268977.774089741   lookahead = 2000
1797268977.782911432   commits/sec = 4.34234e+08
1797268977.790928947   efficiency = 0.744687
1797268977.796879406 
1797268978.761017868 pdes::drain() status:
1797268978.769995500   gvt = 1.38348e+06
1797268978.782009131   lookahead = 2000
1797268978.793990650   commits/sec = 4.42197e+08
1797268978.805957422   efficiency = 0.730404
1797268978.818004193 
1797268979.770980505 pdes::drain() status:
1797268979.782984522   gvt = 1.55764e+06
1797268979.794974441   lookahead = 2000
1797268979.809022864   commits/sec = 4.48474e+08
1797268979.817964549   efficiency = 0.746201
1797268979.829999666 
1797268980.771000351 pdes::drain() status:
1797268980.782004793   gvt = 1.73252e+06
1797268980.793936847   lookahead = 2000
1797268980.805936250   commits/sec = 4.49785e+08
1797268980.817750019   efficiency = 0.753146
1797268980.825872466 
1797268981.773999734 pdes::drain() status:
1797268981.785939876   gvt = 1.90688e+06
1797268981.797982931   lookahead = 2000
1797268981.809651172   commits/sec = 4.49458e+08
1797268981.817021882   efficiency = 0.74682
1797268981.825934377 
1797268982.770852538 Committed events.........5287195602
1797268982.775301933 Executed events..........7129675892
1797268982.779249741 Rolled-back events.......1842480290
1797268982.784322442 Efficiency...............0.741576 (committed / executed)
1797268982.788984558 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268982.793084333 Dropped at end time......2580480
1797268982.797440129 Wall time................11.871026 s (max over ranks, drain only)
1797268982.801447392 Committed events/s.......4.453866e+08
1797268982.805644197 Deterministic............0 (engine's subtime-tie flag)
1797268982.809776545 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2984
1797268982.814236143 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7129675892 rolled_back=1842480290 efficiency=0.741576 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.871026 committed_per_s=4.453866e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2984 deterministic=0
