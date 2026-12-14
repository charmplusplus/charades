1797268318.423869822 # 2026-12-14 11:11:57 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268318.434866293 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268318.442855226 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r3 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268318.450844946 ========================================
1797268318.458870150 Devastator Gaussian PHOLD (Charades-compatible)
1797268318.466874984    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268318.474856169    Total LPs..............172032 (128 per rank)
1797268318.482877480    Start events...........15
1797268318.491385479    Lookahead..............100
1797268318.496709207    Mean (total)...........1000
1797268318.501660657    Remote.................1
1797268318.507694753    End time...............2048000
1797268318.516294221    RNG....................clcg4 (Charades/ROSS streams)
1797268318.521724835    Window.................static deva_static_look_dt=2000
1797268318.526858273 ========================================
1797268319.430897942 pdes::drain() status:
1797268319.438867532   gvt = 168104
1797268319.446878462   lookahead = 2000
1797268319.452832103   commits/sec = 4.30426e+08
1797268319.460791216   efficiency = 0.707279
1797268319.468696086 
1797268320.432865785 pdes::drain() status:
1797268320.441463476   gvt = 311773
1797268320.449902874   lookahead = 2000
1797268320.457877895   commits/sec = 3.72715e+08
1797268320.462713665   efficiency = 0.748036
1797268320.467829231 
1797268321.434975061 pdes::drain() status:
1797268321.442979653   gvt = 489610
1797268321.450612408   lookahead = 2000
1797268321.458910924   commits/sec = 4.57534e+08
1797268321.466867796   efficiency = 0.748013
1797268321.474842565 
1797268322.439949595 pdes::drain() status:
1797268322.452833151   gvt = 663011
1797268322.461894602   lookahead = 2000
1797268322.469924470   commits/sec = 4.46449e+08
1797268322.477912688   efficiency = 0.74723
1797268322.485883967 
1797268323.438901601 pdes::drain() status:
1797268323.446929682   gvt = 835698
1797268323.457881630   lookahead = 2000
1797268323.465902534   commits/sec = 4.46249e+08
1797268323.470753835   efficiency = 0.744354
1797268323.481886401 
1797268324.445582723 pdes::drain() status:
1797268324.453850306   gvt = 1.01153e+06
1797268324.461877468   lookahead = 2000
1797268324.471820215   commits/sec = 4.52215e+08
1797268324.482829607   efficiency = 0.750261
1797268324.490845929 
1797268325.448926818 pdes::drain() status:
1797268325.459850525   gvt = 1.1855e+06
1797268325.467830040   lookahead = 2000
1797268325.473814448   commits/sec = 4.48221e+08
1797268325.481809460   efficiency = 0.749621
1797268325.489826114 
1797268326.452828738 pdes::drain() status:
1797268326.460832191   gvt = 1.36154e+06
1797268326.468823139   lookahead = 2000
1797268326.474821842   commits/sec = 4.53711e+08
1797268326.482834138   efficiency = 0.746767
1797268326.493850302 
1797268327.458082868 pdes::drain() status:
1797268327.467027728   gvt = 1.53137e+06
1797268327.476002733   lookahead = 2000
1797268327.487989478   commits/sec = 4.37922e+08
1797268327.500022008   efficiency = 0.748997
1797268327.508995544 
1797268328.458997099 pdes::drain() status:
1797268328.470950329   gvt = 1.70685e+06
1797268328.483029402   lookahead = 2000
1797268328.491985798   commits/sec = 4.51336e+08
1797268328.503645653   efficiency = 0.748068
1797268328.511930524 
1797268329.458009122 pdes::drain() status:
1797268329.470015713   gvt = 1.874e+06
1797268329.478988625   lookahead = 2000
1797268329.490997994   commits/sec = 4.31515e+08
1797268329.502991901   efficiency = 0.740475
1797268329.515000226 
1797268330.458222604 Committed events.........5287195602
1797268330.462373571 Executed events..........7102032873
1797268330.466411594 Rolled-back events.......1814837271
1797268330.469999097 Efficiency...............0.744462 (committed / executed)
1797268330.473457854 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268330.477044079 Dropped at end time......2580480
1797268330.480878219 Wall time................12.003222 s (max over ranks, drain only)
1797268330.484379754 Committed events/s.......4.404813e+08
1797268330.487944733 Deterministic............0 (engine's subtime-tie flag)
1797268330.491868181 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2985
1797268330.495491536 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7102032873 rolled_back=1814837271 efficiency=0.744462 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.003222 committed_per_s=4.404813e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2985 deterministic=0
