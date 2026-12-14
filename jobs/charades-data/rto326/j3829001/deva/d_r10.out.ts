1797268617.341953890 # 2026-12-14 11:16:56 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268617.353938648 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268617.365931678 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r10 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268617.377950012 ========================================
1797268617.389960492 Devastator Gaussian PHOLD (Charades-compatible)
1797268617.402428232    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268617.410939437    Total LPs..............172032 (128 per rank)
1797268617.423981130    Start events...........15
1797268617.435929599    Lookahead..............100
1797268617.447887016    Mean (total)...........1000
1797268617.455910198    Remote.................1
1797268617.463872275    End time...............2048000
1797268617.471867571    RNG....................clcg4 (Charades/ROSS streams)
1797268617.479897520    Window.................static deva_static_look_dt=2000
1797268617.487841378 ========================================
1797268618.348957857 pdes::drain() status:
1797268618.360953461   gvt = 169360
1797268618.372918753   lookahead = 2000
1797268618.380918996   commits/sec = 4.34602e+08
1797268618.388913314   efficiency = 0.706154
1797268618.397883632 
1797268619.348006995 pdes::drain() status:
1797268619.362467958   gvt = 353182
1797268619.370583568   lookahead = 2000
1797268619.378969878   commits/sec = 4.73345e+08
1797268619.390984702   efficiency = 0.754187
1797268619.402980348 
1797268620.358999783 pdes::drain() status:
1797268620.369950466   gvt = 529466
1797268620.381941888   lookahead = 2000
1797268620.393929112   commits/sec = 4.53861e+08
1797268620.405955313   efficiency = 0.748579
1797268620.417932624 
1797268621.358962555 pdes::drain() status:
1797268621.367997210   gvt = 640103
1797268621.379948921   lookahead = 2000
1797268621.392007211   commits/sec = 2.80997e+08
1797268621.405995065   efficiency = 0.744743
1797268621.420979187 
1797268622.361933194 pdes::drain() status:
1797268622.373981040   gvt = 795000
1797268622.385978024   lookahead = 2000
1797268622.395917595   commits/sec = 3.99745e+08
1797268622.403863863   efficiency = 0.73509
1797268622.410871513 
1797268623.365060016 pdes::drain() status:
1797268623.373946516   gvt = 969552
1797268623.385960257   lookahead = 2000
1797268623.395946492   commits/sec = 4.49246e+08
1797268623.406922361   efficiency = 0.746457
1797268623.418969684 
1797268624.363984285 pdes::drain() status:
1797268624.375903027   gvt = 1.14612e+06
1797268624.387926526   lookahead = 2000
1797268624.399991162   commits/sec = 4.54275e+08
1797268624.411984964   efficiency = 0.752192
1797268624.423971102 
1797268625.369989512 pdes::drain() status:
1797268625.379008982   gvt = 1.3196e+06
1797268625.390979402   lookahead = 2000
1797268625.400007268   commits/sec = 4.47462e+08
1797268625.411981191   efficiency = 0.739258
1797268625.423969304 
1797268626.376995703 pdes::drain() status:
1797268626.389006336   gvt = 1.4934e+06
1797268626.399955695   lookahead = 2000
1797268626.411002879   commits/sec = 4.48299e+08
1797268626.422987936   efficiency = 0.750338
1797268626.434940587 
1797268627.377007876 pdes::drain() status:
1797268627.388999405   gvt = 1.66788e+06
1797268627.400916966   lookahead = 2000
1797268627.405837713   commits/sec = 4.4914e+08
1797268627.414009066   efficiency = 0.74316
1797268627.423924759 
1797268628.383969294 pdes::drain() status:
1797268628.392928168   gvt = 1.83575e+06
1797268628.405032719   lookahead = 2000
1797268628.413955322   commits/sec = 4.31826e+08
1797268628.425907145   efficiency = 0.742942
1797268628.433943176 
1797268629.378784876 pdes::drain() status:
1797268629.384871121   gvt = 2.00996e+06
1797268629.388812367   lookahead = 2000
1797268629.392533916   commits/sec = 4.50025e+08
1797268629.396875914   efficiency = 0.749647
1797268629.400735505 
1797268629.877030567 Committed events.........5287195602
1797268629.880556913 Executed events..........7109912038
1797268629.884200527 Rolled-back events.......1822716436
1797268629.887999118 Efficiency...............0.743637 (committed / executed)
1797268629.891670927 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268629.895161031 Dropped at end time......2580480
1797268629.898611027 Wall time................12.248159 s (max over ranks, drain only)
1797268629.902356276 Committed events/s.......4.316727e+08
1797268629.905837264 Deterministic............0 (engine's subtime-tie flag)
1797268629.909768655 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3000
1797268629.913359407 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7109912038 rolled_back=1822716436 efficiency=0.743637 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.248159 committed_per_s=4.316727e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3000 deterministic=0
