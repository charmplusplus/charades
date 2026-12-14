1797268631.678946036 # 2026-12-14 11:17:10 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268631.690923737 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268631.702955381 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r11 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268631.714922003 ========================================
1797268631.726922308 Devastator Gaussian PHOLD (Charades-compatible)
1797268631.738921868    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268631.746886576    Total LPs..............172032 (128 per rank)
1797268631.752909818    Start events...........15
1797268631.760829888    Lookahead..............100
1797268631.768886208    Mean (total)...........1000
1797268631.776919003    Remote.................1
1797268631.784018729    End time...............2048000
1797268631.789867141    RNG....................clcg4 (Charades/ROSS streams)
1797268631.796010847    Window.................static deva_static_look_dt=2000
1797268631.801869026 ========================================
1797268632.685941886 pdes::drain() status:
1797268632.695951780   gvt = 167287
1797268632.710921729   lookahead = 2000
1797268632.718944612   commits/sec = 4.29514e+08
1797268632.729939097   efficiency = 0.697127
1797268632.740926287 
1797268633.687097956 pdes::drain() status:
1797268633.695911952   gvt = 343995
1797268633.703460458   lookahead = 2000
1797268633.711940726   commits/sec = 4.5511e+08
1797268633.723980400   efficiency = 0.749362
1797268633.735952810 
1797268634.687989078 pdes::drain() status:
1797268634.700993942   gvt = 516683
1797268634.715981470   lookahead = 2000
1797268634.727947845   commits/sec = 4.45158e+08
1797268634.739951288   efficiency = 0.748925
1797268634.751939123 
1797268635.695932714 pdes::drain() status:
1797268635.706004902   gvt = 690075
1797268635.717960327   lookahead = 2000
1797268635.729936756   commits/sec = 4.48913e+08
1797268635.741950764   efficiency = 0.745544
1797268635.754029555 
1797268636.698744441 pdes::drain() status:
1797268636.706936873   gvt = 863805
1797268636.718996208   lookahead = 2000
1797268636.730952873   commits/sec = 4.45535e+08
1797268636.742982741   efficiency = 0.74145
1797268636.756822947 
1797268637.703960224 pdes::drain() status:
1797268637.715727075   gvt = 1.03727e+06
1797268637.723974809   lookahead = 2000
1797268637.735980034   commits/sec = 4.47349e+08
1797268637.751074360   efficiency = 0.747471
1797268637.759989750 
1797268638.705079582 pdes::drain() status:
1797268638.713895703   gvt = 1.20195e+06
1797268638.718876128   lookahead = 2000
1797268638.728014249   commits/sec = 4.2458e+08
1797268638.736937295   efficiency = 0.725464
1797268638.748946194 
1797268639.704965015 pdes::drain() status:
1797268639.716946783   gvt = 1.36803e+06
1797268639.726016082   lookahead = 2000
1797268639.734986881   commits/sec = 4.27344e+08
1797268639.746964248   efficiency = 0.750387
1797268639.758968326 
1797268640.711996414 pdes::drain() status:
1797268640.724011802   gvt = 1.54026e+06
1797268640.735977281   lookahead = 2000
1797268640.747986648   commits/sec = 4.44143e+08
1797268640.759978492   efficiency = 0.750326
1797268640.771977363 
1797268641.715009693 pdes::drain() status:
1797268641.730033300   gvt = 1.70476e+06
1797268641.738967590   lookahead = 2000
1797268641.750916411   commits/sec = 4.22478e+08
1797268641.756848025   efficiency = 0.743016
1797268641.765467731 
1797268642.717977422 pdes::drain() status:
1797268642.729978077   gvt = 1.87537e+06
1797268642.739957142   lookahead = 2000
1797268642.750168849   commits/sec = 4.39489e+08
1797268642.755983352   efficiency = 0.734123
1797268642.767927736 
1797268643.714656367 pdes::drain() status:
1797268643.719713008   gvt = 2.04302e+06
1797268643.723936202   lookahead = 2000
1797268643.728965493   commits/sec = 4.31608e+08
1797268643.733122084   efficiency = 0.741897
1797268643.737387064 
1797268643.741094645 Committed events.........5287195602
1797268643.745060763 Executed events..........7142955998
1797268643.750089896 Rolled-back events.......1855760396
1797268643.753975107 Efficiency...............0.740197 (committed / executed)
1797268643.757843533 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268643.761766494 Dropped at end time......2580480
1797268643.765352542 Wall time................12.045296 s (max over ranks, drain only)
1797268643.769065816 Committed events/s.......4.389428e+08
1797268643.772766131 Deterministic............0 (engine's subtime-tie flag)
1797268643.776748738 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2994
1797268643.780413666 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7142955998 rolled_back=1855760396 efficiency=0.740197 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.045296 committed_per_s=4.389428e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2994 deterministic=0
