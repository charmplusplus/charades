1797268454.626891482 # 2026-12-14 11:14:13 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268454.634873969 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268454.642869606 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r6 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268454.651839195 ========================================
1797268454.659839880 Devastator Gaussian PHOLD (Charades-compatible)
1797268454.667822326    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268454.675857696    Total LPs..............172032 (128 per rank)
1797268454.683865365    Start events...........15
1797268454.691913976    Lookahead..............100
1797268454.699801167    Mean (total)...........1000
1797268454.707421434    Remote.................1
1797268454.713751745    End time...............2048000
1797268454.720754968    RNG....................clcg4 (Charades/ROSS streams)
1797268454.726746007    Window.................static deva_static_look_dt=2000
1797268454.732732193 ========================================
1797268455.633904044 pdes::drain() status:
1797268455.644891955   gvt = 170018
1797268455.652866275   lookahead = 2000
1797268455.659832224   commits/sec = 4.35335e+08
1797268455.667884776   efficiency = 0.715553
1797268455.675885558 
1797268456.636916218 pdes::drain() status:
1797268456.641765011   gvt = 351703
1797268456.650363388   lookahead = 2000
1797268456.657811449   commits/sec = 4.69494e+08
1797268456.665827541   efficiency = 0.739485
1797268456.673897706 
1797268457.639927789 pdes::drain() status:
1797268457.647915991   gvt = 522612
1797268457.655897199   lookahead = 2000
1797268457.663908327   commits/sec = 4.41804e+08
1797268457.671906405   efficiency = 0.751239
1797268457.679934268 
1797268458.642937059 pdes::drain() status:
1797268458.654933427   gvt = 698011
1797268458.666906251   lookahead = 2000
1797268458.674957267   commits/sec = 4.50912e+08
1797268458.686912175   efficiency = 0.745649
1797268458.694884637 
1797268459.643911599 pdes::drain() status:
1797268459.651865533   gvt = 874358
1797268459.659914896   lookahead = 2000
1797268459.666892977   commits/sec = 4.54254e+08
1797268459.674920088   efficiency = 0.749136
1797268459.682919086 
1797268460.646941844 pdes::drain() status:
1797268460.658957393   gvt = 1.05078e+06
1797268460.670955803   lookahead = 2000
1797268460.682918136   commits/sec = 4.55163e+08
1797268460.690681344   efficiency = 0.755667
1797268460.698934538 
1797268461.653906782 pdes::drain() status:
1797268461.661793555   gvt = 1.22685e+06
1797268461.669841152   lookahead = 2000
1797268461.674827574   commits/sec = 4.53599e+08
1797268461.683884783   efficiency = 0.748629
1797268461.691922294 
1797268462.653938029 pdes::drain() status:
1797268462.667939793   gvt = 1.39644e+06
1797268462.679888242   lookahead = 2000
1797268462.687887304   commits/sec = 4.35847e+08
1797268462.697932874   efficiency = 0.750229
1797268462.709916902 
1797268463.659957936 pdes::drain() status:
1797268463.671910719   gvt = 1.57241e+06
1797268463.679912684   lookahead = 2000
1797268463.687878586   commits/sec = 4.51834e+08
1797268463.695896632   efficiency = 0.74586
1797268463.703893202 
1797268464.660930776 pdes::drain() status:
1797268464.668935822   gvt = 1.74864e+06
1797268464.679922894   lookahead = 2000
1797268464.687929155   commits/sec = 4.53244e+08
1797268464.695892687   efficiency = 0.751614
1797268464.703761854 
1797268465.660907373 pdes::drain() status:
1797268465.668912083   gvt = 1.91928e+06
1797268465.679900347   lookahead = 2000
1797268465.687913049   commits/sec = 4.40511e+08
1797268465.695893580   efficiency = 0.740708
1797268465.700762136 
1797268466.661481167 Committed events.........5287195602
1797268466.666374813 Executed events..........7088316686
1797268466.669998140 Rolled-back events.......1801121084
1797268466.673880328 Efficiency...............0.745903 (committed / executed)
1797268466.677921920 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268466.683173436 Dropped at end time......2580480
1797268466.686869438 Wall time................11.746464 s (max over ranks, drain only)
1797268466.692040546 Committed events/s.......4.501095e+08
1797268466.696470537 Deterministic............0 (engine's subtime-tie flag)
1797268466.700791069 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2986
1797268466.704760078 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7088316686 rolled_back=1801121084 efficiency=0.745903 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.746464 committed_per_s=4.501095e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2986 deterministic=0
