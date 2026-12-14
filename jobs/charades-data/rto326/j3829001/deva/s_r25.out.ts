1797269170.980969711 # 2026-12-14 11:26:10 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797269170.992969905 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797269171.002921268 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r25 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797269171.012923527 ========================================
1797269171.024909914 Devastator Gaussian PHOLD (Charades-compatible)
1797269171.032931406    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797269171.042964968    Total LPs..............172032 (128 per rank)
1797269171.054818966    Start events...........15
1797269171.059900775    Lookahead..............100
1797269171.064843143    Mean (total)...........1000
1797269171.069871271    Remote.................1
1797269171.074897267    End time...............2048000
1797269171.079845166    RNG....................clcg4 (Charades/ROSS streams)
1797269171.084875204    Window.................static deva_static_look_dt=2000
1797269171.089841208 ========================================
1797269171.987944384 pdes::drain() status:
1797269171.999928080   gvt = 158876
1797269172.011946462   lookahead = 2000
1797269172.021005746   commits/sec = 4.06851e+08
1797269172.033012533   efficiency = 0.70842
1797269172.041648789 
1797269172.991956668 pdes::drain() status:
1797269173.000910147   gvt = 338147
1797269173.008818684   lookahead = 2000
1797269173.016953024   commits/sec = 4.61924e+08
1797269173.028978593   efficiency = 0.722496
1797269173.040953516 
1797269173.995008032 pdes::drain() status:
1797269174.007003825   gvt = 514683
1797269174.016669766   lookahead = 2000
1797269174.024984651   commits/sec = 4.54716e+08
1797269174.036988005   efficiency = 0.749625
1797269174.046932027 
1797269174.998000257 pdes::drain() status:
1797269175.010021174   gvt = 688149
1797269175.018951853   lookahead = 2000
1797269175.029031222   commits/sec = 4.47174e+08
1797269175.037950001   efficiency = 0.740003
1797269175.049933251 
1797269176.000979017 pdes::drain() status:
1797269176.012959241   gvt = 860647
1797269176.024931804   lookahead = 2000
1797269176.033997976   commits/sec = 4.45208e+08
1797269176.047992833   efficiency = 0.731747
1797269176.061066554 
1797269176.999987986 pdes::drain() status:
1797269177.010926156   gvt = 1.03494e+06
1797269177.022971011   lookahead = 2000
1797269177.034968103   commits/sec = 4.5032e+08
1797269177.046986606   efficiency = 0.751248
1797269177.055958728 
1797269178.004948737 pdes::drain() status:
1797269178.016902486   gvt = 1.20985e+06
1797269178.024848515   lookahead = 2000
1797269178.034985211   commits/sec = 4.50347e+08
1797269178.046978870   efficiency = 0.744094
1797269178.058982308 
1797269179.010023716 pdes::drain() status:
1797269179.018915259   gvt = 1.38342e+06
1797269179.026945998   lookahead = 2000
1797269179.038922959   commits/sec = 4.46489e+08
1797269179.046912770   efficiency = 0.749872
1797269179.054922838 
1797269180.014005791 pdes::drain() status:
1797269180.025958586   gvt = 1.55367e+06
1797269180.037948073   lookahead = 2000
1797269180.049976933   commits/sec = 4.36356e+08
1797269180.061970814   efficiency = 0.747069
1797269180.073965620 
1797269181.017021577 pdes::drain() status:
1797269181.026002206   gvt = 1.72311e+06
1797269181.036018434   lookahead = 2000
1797269181.044982947   commits/sec = 4.38569e+08
1797269181.056971708   efficiency = 0.738623
1797269181.068966100 
1797269182.019968487 pdes::drain() status:
1797269182.031958424   gvt = 1.89684e+06
1797269182.043981505   lookahead = 2000
1797269182.055932104   commits/sec = 4.46514e+08
1797269182.067976814   efficiency = 0.749571
1797269182.077067274 
1797269183.014794910 pdes::drain() status:
1797269183.018705666   gvt = 2.03559e+06
1797269183.022312331   lookahead = 2000
1797269183.026068603   commits/sec = 3.56987e+08
1797269183.030329631   efficiency = 0.744239
1797269183.035116292 
1797269183.039232807 Committed events.........5287195602
1797269183.043245912 Executed events..........7141289910
1797269183.047598430 Rolled-back events.......1854094308
1797269183.052571395 Efficiency...............0.740370 (committed / executed)
1797269183.056525821 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797269183.060034188 Dropped at end time......2580480
1797269183.063648757 Wall time................12.089243 s (max over ranks, drain only)
1797269183.067535889 Committed events/s.......4.373471e+08
1797269183.071073399 Deterministic............0 (engine's subtime-tie flag)
1797269183.074921855 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2990
1797269183.078813609 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7141289910 rolled_back=1854094308 efficiency=0.740370 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.089243 committed_per_s=4.373471e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2990 deterministic=0
