1797269048.341246558 # 2026-12-14 11:24:07 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797269048.349929090 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797269048.361960961 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r23 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797269048.376999101 ========================================
1797269048.388914652 Devastator Gaussian PHOLD (Charades-compatible)
1797269048.396919067    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797269048.403898339    Total LPs..............172032 (128 per rank)
1797269048.414498164    Start events...........15
1797269048.422927137    Lookahead..............100
1797269048.434992661    Mean (total)...........1000
1797269048.446922739    Remote.................1
1797269048.454930473    End time...............2048000
1797269048.466947051    RNG....................clcg4 (Charades/ROSS streams)
1797269048.476908038    Window.................static deva_static_look_dt=2000
1797269048.482884285 ========================================
1797269049.351940570 pdes::drain() status:
1797269049.363917504   gvt = 160083
1797269049.373960233   lookahead = 2000
1797269049.385897018   commits/sec = 4.11539e+08
1797269049.393887772   efficiency = 0.701076
1797269049.401902591 
1797269050.350965238 pdes::drain() status:
1797269050.363170413   gvt = 343291
1797269050.371932908   lookahead = 2000
1797269050.379872224   commits/sec = 4.71351e+08
1797269050.392005627   efficiency = 0.747458
1797269050.401045386 
1797269051.356935857 pdes::drain() status:
1797269051.366987024   gvt = 484050
1797269051.378955538   lookahead = 2000
1797269051.390975511   commits/sec = 3.6148e+08
1797269051.402964210   efficiency = 0.743845
1797269051.415058006 
1797269052.361011342 pdes::drain() status:
1797269052.368910848   gvt = 651623
1797269052.376945025   lookahead = 2000
1797269052.388933079   commits/sec = 4.31603e+08
1797269052.400969240   efficiency = 0.740279
1797269052.412975654 
1797269053.364064684 pdes::drain() status:
1797269053.372936054   gvt = 825760
1797269053.383010229   lookahead = 2000
1797269053.394968788   commits/sec = 4.48041e+08
1797269053.406924600   efficiency = 0.749803
1797269053.418934845 
1797269054.365985843 pdes::drain() status:
1797269054.377937653   gvt = 1.00209e+06
1797269054.389949878   lookahead = 2000
1797269054.401996411   commits/sec = 4.54838e+08
1797269054.413936842   efficiency = 0.753552
1797269054.425965572 
1797269055.363813524 pdes::drain() status:
1797269055.371986098   gvt = 1.17522e+06
1797269055.384031910   lookahead = 2000
1797269055.392042922   commits/sec = 4.46398e+08
1797269055.400970308   efficiency = 0.74584
1797269055.413018157 
1797269056.370099928 pdes::drain() status:
1797269056.379000403   gvt = 1.35185e+06
1797269056.390978552   lookahead = 2000
1797269056.403030250   commits/sec = 4.52883e+08
1797269056.411935617   efficiency = 0.747572
1797269056.421043280 
1797269057.379001260 pdes::drain() status:
1797269057.390988747   gvt = 1.52592e+06
1797269057.402941044   lookahead = 2000
1797269057.414972306   commits/sec = 4.48724e+08
1797269057.426937613   efficiency = 0.74742
1797269057.440997841 
1797269058.380034143 pdes::drain() status:
1797269058.388956255   gvt = 1.70141e+06
1797269058.400992544   lookahead = 2000
1797269058.412568286   commits/sec = 4.51694e+08
1797269058.421043219   efficiency = 0.748816
1797269058.429963614 
1797269059.384967920 pdes::drain() status:
1797269059.397033241   gvt = 1.87504e+06
1797269059.405971638   lookahead = 2000
1797269059.416044333   commits/sec = 4.47839e+08
1797269059.427001936   efficiency = 0.747278
1797269059.442027280 
1797269060.380771373 pdes::drain() status:
1797269060.385900299   gvt = 2.04176e+06
1797269060.390320692   lookahead = 2000
1797269060.395414367   commits/sec = 4.29606e+08
1797269060.399925749   efficiency = 0.739601
1797269060.403964280 
1797269060.408140078 Committed events.........5287195602
1797269060.412263235 Executed events..........7110746498
1797269060.417319232 Rolled-back events.......1823550896
1797269060.422032785 Efficiency...............0.743550 (committed / executed)
1797269060.426253325 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797269060.429866210 Dropped at end time......2580480
1797269060.434275512 Wall time................12.056531 s (max over ranks, drain only)
1797269060.438379415 Committed events/s.......4.385337e+08
1797269060.442060128 Deterministic............0 (engine's subtime-tie flag)
1797269060.445883477 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2998
1797269060.449846526 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7110746498 rolled_back=1823550896 efficiency=0.743550 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.056531 committed_per_s=4.385337e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2998 deterministic=0
