1797268246.389871983 # 2026-12-14 11:10:45 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268246.411814091 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268246.417780761 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r1 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268246.434804701 ========================================
1797268246.445759192 Devastator Gaussian PHOLD (Charades-compatible)
1797268246.454820790    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268246.462723448    Total LPs..............172032 (128 per rank)
1797268246.485632934    Start events...........15
1797268246.509711988    Lookahead..............100
1797268246.526803398    Mean (total)...........1000
1797268246.540634940    Remote.................1
1797268246.557356570    End time...............2048000
1797268246.572838128    RNG....................clcg4 (Charades/ROSS streams)
1797268246.588198764    Window.................static deva_static_look_dt=2000
1797268246.595687720 ========================================
1797268247.397872781 pdes::drain() status:
1797268247.405852469   gvt = 127927
1797268247.411760011   lookahead = 2000
1797268247.419831897   commits/sec = 3.2712e+08
1797268247.426539198   efficiency = 0.638628
1797268247.435835894 
1797268248.401881803 pdes::drain() status:
1797268248.408866157   gvt = 298215
1797268248.418873348   lookahead = 2000
1797268248.424752528   commits/sec = 4.40185e+08
1797268248.432892836   efficiency = 0.725723
1797268248.443874466 
1797268249.406963546 pdes::drain() status:
1797268249.418935965   gvt = 476774
1797268249.430684442   lookahead = 2000
1797268249.438903736   commits/sec = 4.59383e+08
1797268249.446903968   efficiency = 0.747246
1797268249.453890713 
1797268250.411615523 pdes::drain() status:
1797268250.419941063   gvt = 641206
1797268250.431878582   lookahead = 2000
1797268250.439893331   commits/sec = 4.24646e+08
1797268250.446808188   efficiency = 0.746928
1797268250.454728294 
1797268251.411938931 pdes::drain() status:
1797268251.423783214   gvt = 797196
1797268251.431892276   lookahead = 2000
1797268251.439908921   commits/sec = 4.01372e+08
1797268251.452940990   efficiency = 0.756817
1797268251.464905402 
1797268252.421913853 pdes::drain() status:
1797268252.429894254   gvt = 961423
1797268252.440869044   lookahead = 2000
1797268252.448874214   commits/sec = 4.22286e+08
1797268252.456845077   efficiency = 0.741695
1797268252.464912135 
1797268253.423963601 pdes::drain() status:
1797268253.435907055   gvt = 1.06909e+06
1797268253.442913468   lookahead = 2000
1797268253.454918379   commits/sec = 2.7714e+08
1797268253.462279315   efficiency = 0.741886
1797268253.470832343 
1797268254.428923682 pdes::drain() status:
1797268254.440825652   gvt = 1.24492e+06
1797268254.448895247   lookahead = 2000
1797268254.456870685   commits/sec = 4.52354e+08
1797268254.464563392   efficiency = 0.741669
1797268254.472828015 
1797268255.432836393 pdes::drain() status:
1797268255.440812830   gvt = 1.41201e+06
1797268255.446882075   lookahead = 2000
1797268255.454918069   commits/sec = 4.30914e+08
1797268255.462887627   efficiency = 0.743816
1797268255.470923115 
1797268256.441947850 pdes::drain() status:
1797268256.454911359   gvt = 1.58788e+06
1797268256.465941837   lookahead = 2000
1797268256.478908098   commits/sec = 4.53258e+08
1797268256.486880975   efficiency = 0.748768
1797268256.495940139 
1797268257.443983553 pdes::drain() status:
1797268257.455932940   gvt = 1.76428e+06
1797268257.467976705   lookahead = 2000
1797268257.479939041   commits/sec = 4.53341e+08
1797268257.491960767   efficiency = 0.750649
1797268257.507000923 
1797268258.442979729 pdes::drain() status:
1797268258.454961035   gvt = 1.94057e+06
1797268258.466968424   lookahead = 2000
1797268258.479228360   commits/sec = 4.54489e+08
1797268258.487961833   efficiency = 0.753617
1797268258.499956453 
1797268258.943485286 Committed events.........5287195602
1797268258.949429996 Executed events..........7160960325
1797268258.955044202 Rolled-back events.......1873764723
1797268258.960538821 Efficiency...............0.738336 (committed / executed)
1797268258.965416002 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268258.970242149 Dropped at end time......2580480
1797268258.974903392 Wall time................12.628730 s (max over ranks, drain only)
1797268258.979240614 Committed events/s.......4.186641e+08
1797268258.984138105 Deterministic............0 (engine's subtime-tie flag)
1797268258.988389398 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2998
1797268258.992803157 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7160960325 rolled_back=1873764723 efficiency=0.738336 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.628730 committed_per_s=4.186641e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2998 deterministic=0
