1797268332.523965177 # 2026-12-14 11:12:11 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268332.535921873 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268332.543917435 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r4 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268332.551902720 ========================================
1797268332.559927236 Devastator Gaussian PHOLD (Charades-compatible)
1797268332.571933744    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268332.584334459    Total LPs..............172032 (128 per rank)
1797268332.592887571    Start events...........15
1797268332.600919886    Lookahead..............100
1797268332.608902359    Mean (total)...........1000
1797268332.616940888    Remote.................1
1797268332.628945019    End time...............2048000
1797268332.638911535    RNG....................clcg4 (Charades/ROSS streams)
1797268332.646962942    Window.................static deva_static_look_dt=2000
1797268332.658936213 ========================================
1797268333.531967461 pdes::drain() status:
1797268333.543933972   gvt = 168237
1797268333.555903507   lookahead = 2000
1797268333.563930459   commits/sec = 4.32405e+08
1797268333.575956559   efficiency = 0.704201
1797268333.588978004 
1797268334.533788371 pdes::drain() status:
1797268334.541865495   gvt = 351061
1797268334.546879442   lookahead = 2000
1797268334.554979191   commits/sec = 4.71489e+08
1797268334.564920321   efficiency = 0.750745
1797268334.572966103 
1797268335.540999710 pdes::drain() status:
1797268335.553058858   gvt = 529036
1797268335.561992446   lookahead = 2000
1797268335.572952114   commits/sec = 4.57612e+08
1797268335.584989622   efficiency = 0.750091
1797268335.596967444 
1797268336.544975169 pdes::drain() status:
1797268336.556984237   gvt = 704090
1797268336.568963391   lookahead = 2000
1797268336.580961783   commits/sec = 4.51155e+08
1797268336.592956756   efficiency = 0.750513
1797268336.605040143 
1797268337.545060440 pdes::drain() status:
1797268337.553975536   gvt = 873311
1797268337.562997419   lookahead = 2000
1797268337.575024118   commits/sec = 4.36269e+08
1797268337.583955372   efficiency = 0.745452
1797268337.595855358 
1797268338.549926963 pdes::drain() status:
1797268338.561910537   gvt = 1.04784e+06
1797268338.570881249   lookahead = 2000
1797268338.580925480   commits/sec = 4.50514e+08
1797268338.592888063   efficiency = 0.749773
1797268338.600903266 
1797268339.552849374 pdes::drain() status:
1797268339.557781817   gvt = 1.22419e+06
1797268339.565879614   lookahead = 2000
1797268339.573899704   commits/sec = 4.55162e+08
1797268339.581884185   efficiency = 0.753643
1797268339.589911359 
1797268340.550903255 pdes::drain() status:
1797268340.558866005   gvt = 1.40174e+06
1797268340.566906566   lookahead = 2000
1797268340.574869132   commits/sec = 4.45352e+08
1797268340.582895752   efficiency = 0.755517
1797268340.590903124 
1797268341.558980864 pdes::drain() status:
1797268341.570904144   gvt = 1.57809e+06
1797268341.575746413   lookahead = 2000
1797268341.583694854   commits/sec = 4.55042e+08
1797268341.588683101   efficiency = 0.751644
1797268341.593697890 
1797268342.566923534 pdes::drain() status:
1797268342.571845969   gvt = 1.7476e+06
1797268342.579872122   lookahead = 2000
1797268342.585025638   commits/sec = 4.3711e+08
1797268342.594540067   efficiency = 0.745029
1797268342.602911583 
1797268343.565829485 pdes::drain() status:
1797268343.573888301   gvt = 1.87839e+06
1797268343.581910741   lookahead = 2000
1797268343.587760715   commits/sec = 3.37173e+08
1797268343.595890852   efficiency = 0.758277
1797268343.603905796 
1797268344.565180098 Committed events.........5287195602
1797268344.569550344 Executed events..........7072576346
1797268344.573698521 Rolled-back events.......1785380744
1797268344.577304482 Efficiency...............0.747563 (committed / executed)
1797268344.581115909 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268344.584964769 Dropped at end time......2580480
1797268344.588780421 Wall time................12.001811 s (max over ranks, drain only)
1797268344.592254447 Committed events/s.......4.405331e+08
1797268344.596120218 Deterministic............0 (engine's subtime-tie flag)
1797268344.599610922 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2996
1797268344.603406424 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7072576346 rolled_back=1785380744 efficiency=0.747563 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.001811 committed_per_s=4.405331e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2996 deterministic=0
