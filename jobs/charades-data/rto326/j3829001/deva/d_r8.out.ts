1797268560.793740530 # 2026-12-14 11:15:59 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268560.797624342 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268560.801646899 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r8 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268561.303942819 ========================================
1797268561.315972109 Devastator Gaussian PHOLD (Charades-compatible)
1797268561.327979415    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268561.340979853    Total LPs..............172032 (128 per rank)
1797268561.352973721    Start events...........15
1797268561.363963266    Lookahead..............100
1797268561.375971449    Mean (total)...........1000
1797268561.387969085    Remote.................1
1797268561.400006413    End time...............2048000
1797268561.414001013    RNG....................clcg4 (Charades/ROSS streams)
1797268561.425972795    Window.................static deva_static_look_dt=2000
1797268561.437959600 ========================================
1797268562.303990559 pdes::drain() status:
1797268562.311956540   gvt = 167341
1797268562.316890706   lookahead = 2000
1797268562.327972359   commits/sec = 4.29952e+08
1797268562.339987792   efficiency = 0.701007
1797268562.352003823 
1797268563.307011637 pdes::drain() status:
1797268563.318033789   gvt = 350877
1797268563.327032136   lookahead = 2000
1797268563.336078072   commits/sec = 4.72293e+08
1797268563.345037311   efficiency = 0.750016
1797268563.353974268 
1797268564.306734863 pdes::drain() status:
1797268564.314189193   gvt = 529371
1797268564.323816753   lookahead = 2000
1797268564.334059995   commits/sec = 4.57744e+08
1797268564.342998425   efficiency = 0.747448
1797268564.352036373 
1797268565.317057016 pdes::drain() status:
1797268565.323013291   gvt = 704562
1797268565.335011595   lookahead = 2000
1797268565.349058052   commits/sec = 4.51911e+08
1797268565.358029504   efficiency = 0.75073
1797268565.366723606 
1797268566.322117810 pdes::drain() status:
1797268566.332028313   gvt = 875673
1797268566.340995517   lookahead = 2000
1797268566.352988331   commits/sec = 4.41629e+08
1797268566.364722994   efficiency = 0.750719
1797268566.372973730 
1797268567.323966128 pdes::drain() status:
1797268567.335765224   gvt = 1.05103e+06
1797268567.343613247   lookahead = 2000
1797268567.351897334   commits/sec = 4.51801e+08
1797268567.357887671   efficiency = 0.751682
1797268567.365989517 
1797268568.327078723 pdes::drain() status:
1797268568.336043103   gvt = 1.21875e+06
1797268568.351048627   lookahead = 2000
1797268568.360038448   commits/sec = 4.31998e+08
1797268568.369060782   efficiency = 0.738143
1797268568.378027856 
1797268569.325071448 pdes::drain() status:
1797268569.334032825   gvt = 1.39469e+06
1797268569.343045603   lookahead = 2000
1797268569.352037618   commits/sec = 4.5293e+08
1797268569.361028827   efficiency = 0.750989
1797268569.369997433 
1797268570.332043903 pdes::drain() status:
1797268570.340031116   gvt = 1.56022e+06
1797268570.349928206   lookahead = 2000
1797268570.361938089   commits/sec = 4.27356e+08
1797268570.374079144   efficiency = 0.737391
1797268570.383013045 
1797268571.337069344 pdes::drain() status:
1797268571.343942907   gvt = 1.73594e+06
1797268571.348875359   lookahead = 2000
1797268571.356979511   commits/sec = 4.52455e+08
1797268571.364995426   efficiency = 0.749073
1797268571.373013973 
1797268572.337024595 pdes::drain() status:
1797268572.345993083   gvt = 1.9104e+06
1797268572.357971176   lookahead = 2000
1797268572.369965437   commits/sec = 4.50347e+08
1797268572.381951146   efficiency = 0.750893
1797268572.393978529 
1797268572.833916516 Committed events.........5287195602
1797268572.837737859 Executed events..........7115763120
1797268572.841355878 Rolled-back events.......1828567518
1797268572.845188637 Efficiency...............0.743026 (committed / executed)
1797268572.848981957 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268572.852817970 Dropped at end time......2580480
1797268572.856470547 Wall time................11.849448 s (max over ranks, drain only)
1797268572.860409413 Committed events/s.......4.461976e+08
1797268572.864186093 Deterministic............0 (engine's subtime-tie flag)
1797268572.867780982 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3003
1797268572.871388886 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7115763120 rolled_back=1828567518 efficiency=0.743026 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.849448 committed_per_s=4.461976e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3003 deterministic=0
