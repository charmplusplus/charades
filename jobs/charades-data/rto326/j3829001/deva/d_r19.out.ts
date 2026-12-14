1797268898.218950989 # 2026-12-14 11:21:37 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268898.226908212 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268898.234930699 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r19 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268898.242876724 ========================================
1797268898.250885013 Devastator Gaussian PHOLD (Charades-compatible)
1797268898.258899542    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268898.266857005    Total LPs..............172032 (128 per rank)
1797268898.274842373    Start events...........15
1797268898.282919639    Lookahead..............100
1797268898.292371710    Mean (total)...........1000
1797268898.297860201    Remote.................1
1797268898.305797506    End time...............2048000
1797268898.310886189    RNG....................clcg4 (Charades/ROSS streams)
1797268898.315825739    Window.................static deva_static_look_dt=2000
1797268898.321956811 ========================================
1797268899.225934596 pdes::drain() status:
1797268899.236898979   gvt = 164546
1797268899.243001179   lookahead = 2000
1797268899.252873105   commits/sec = 4.22197e+08
1797268899.260989721   efficiency = 0.683679
1797268899.272929255 
1797268900.226071471 pdes::drain() status:
1797268900.234963811   gvt = 346633
1797268900.246967837   lookahead = 2000
1797268900.259003761   commits/sec = 4.69922e+08
1797268900.270941221   efficiency = 0.75349
1797268900.282969146 
1797268901.227019056 pdes::drain() status:
1797268901.235957441   gvt = 513510
1797268901.247992819   lookahead = 2000
1797268901.258968674   commits/sec = 4.30496e+08
1797268901.270927208   efficiency = 0.737202
1797268901.282947619 
1797268902.235972422 pdes::drain() status:
1797268902.247917992   gvt = 687278
1797268902.259912011   lookahead = 2000
1797268902.267923378   commits/sec = 4.48503e+08
1797268902.276910091   efficiency = 0.748773
1797268902.283994385 
1797268903.245000923 pdes::drain() status:
1797268903.256972265   gvt = 860777
1797268903.268956445   lookahead = 2000
1797268903.280956189   commits/sec = 4.47604e+08
1797268903.292986991   efficiency = 0.751611
1797268903.304925526 
1797268904.247996081 pdes::drain() status:
1797268904.259954941   gvt = 1.02925e+06
1797268904.271960595   lookahead = 2000
1797268904.285994680   commits/sec = 4.33172e+08
1797268904.297971302   efficiency = 0.746497
1797268904.309921932 
1797268905.250821940 pdes::drain() status:
1797268905.258886386   gvt = 1.17074e+06
1797268905.266988553   lookahead = 2000
1797268905.279013309   commits/sec = 3.63722e+08
1797268905.286928657   efficiency = 0.744071
1797268905.298975675 
1797268906.256960936 pdes::drain() status:
1797268906.268981999   gvt = 1.34524e+06
1797268906.279063295   lookahead = 2000
1797268906.287627376   commits/sec = 4.50081e+08
1797268906.299997462   efficiency = 0.753411
1797268906.311959874 
1797268907.260979991 pdes::drain() status:
1797268907.272040931   gvt = 1.51905e+06
1797268907.280978981   lookahead = 2000
1797268907.292931487   commits/sec = 4.49149e+08
1797268907.305011598   efficiency = 0.757084
1797268907.316947169 
1797268908.262060616 pdes::drain() status:
1797268908.268949682   gvt = 1.67854e+06
1797268908.280996561   lookahead = 2000
1797268908.292975400   commits/sec = 4.09786e+08
1797268908.304940435   efficiency = 0.721918
1797268908.316746633 
1797268909.266964104 pdes::drain() status:
1797268909.278988189   gvt = 1.85219e+06
1797268909.290946941   lookahead = 2000
1797268909.303003768   commits/sec = 4.48048e+08
1797268909.314044520   efficiency = 0.754698
1797268909.322969664 
1797268910.265734845 pdes::drain() status:
1797268910.269474250   gvt = 2.02209e+06
1797268910.273570356   lookahead = 2000
1797268910.277593875   commits/sec = 4.37531e+08
1797268910.281516059   efficiency = 0.749327
1797268910.285409172 
1797268910.289839217 Committed events.........5287195602
1797268910.293953785 Executed events..........7122907807
1797268910.298100882 Rolled-back events.......1835712205
1797268910.302173233 Efficiency...............0.742281 (committed / executed)
1797268910.306168128 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268910.310817433 Dropped at end time......2580480
1797268910.314738452 Wall time................12.160905 s (max over ranks, drain only)
1797268910.319155172 Committed events/s.......4.347699e+08
1797268910.324010352 Deterministic............0 (engine's subtime-tie flag)
1797268910.327926016 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2989
1797268910.331990541 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7122907807 rolled_back=1835712205 efficiency=0.742281 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.160905 committed_per_s=4.347699e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2989 deterministic=0
