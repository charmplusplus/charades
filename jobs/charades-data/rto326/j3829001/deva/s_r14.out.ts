1797268739.361891897 # 2026-12-14 11:18:58 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268739.369676024 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268739.377646415 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r14 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268739.385636665 ========================================
1797268739.393639128 Devastator Gaussian PHOLD (Charades-compatible)
1797268739.401619873    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268739.409174968    Total LPs..............172032 (128 per rank)
1797268739.417634813    Start events...........15
1797268739.427765428    Lookahead..............100
1797268739.439687618    Mean (total)...........1000
1797268739.447623280    Remote.................1
1797268739.455636262    End time...............2048000
1797268739.463615044    RNG....................clcg4 (Charades/ROSS streams)
1797268739.471599100    Window.................static deva_static_look_dt=2000
1797268739.479617151 ========================================
1797268740.366931134 pdes::drain() status:
1797268740.378894734   gvt = 74601
1797268740.386916532   lookahead = 2000
1797268740.394938466   commits/sec = 1.8915e+08
1797268740.407991851   efficiency = 0.621229
1797268740.417900379 
1797268741.373009722 pdes::drain() status:
1797268741.384951946   gvt = 247708
1797268741.396902695   lookahead = 2000
1797268741.405945334   commits/sec = 4.46686e+08
1797268741.416936739   efficiency = 0.729359
1797268741.428920040 
1797268742.377027567 pdes::drain() status:
1797268742.385992951   gvt = 423687
1797268742.397961509   lookahead = 2000
1797268742.409954779   commits/sec = 4.55059e+08
1797268742.421974002   efficiency = 0.755522
1797268742.434964506 
1797268743.380062193 pdes::drain() status:
1797268743.390043784   gvt = 595545
1797268743.397006623   lookahead = 2000
1797268743.409040318   commits/sec = 4.43514e+08
1797268743.415950893   efficiency = 0.745263
1797268743.426002226 
1797268744.383077272 pdes::drain() status:
1797268744.392019014   gvt = 769478
1797268744.401020214   lookahead = 2000
1797268744.409897836   commits/sec = 4.48403e+08
1797268744.419925050   efficiency = 0.74507
1797268744.430017342 
1797268745.381038750 pdes::drain() status:
1797268745.389997565   gvt = 944078
1797268745.402077566   lookahead = 2000
1797268745.411065700   commits/sec = 4.50712e+08
1797268745.420022571   efficiency = 0.753636
1797268745.429025355 
1797268746.383834272 pdes::drain() status:
1797268746.391595069   gvt = 1.11614e+06
1797268746.403015999   lookahead = 2000
1797268746.409982997   commits/sec = 4.43165e+08
1797268746.422065616   efficiency = 0.741238
1797268746.430991267 
1797268747.390041811 pdes::drain() status:
1797268747.399029811   gvt = 1.20915e+06
1797268747.408023976   lookahead = 2000
1797268747.416099707   commits/sec = 2.37997e+08
1797268747.427057973   efficiency = 0.731209
1797268747.436026672 
1797268748.391107590 pdes::drain() status:
1797268748.398976902   gvt = 1.37564e+06
1797268748.411033445   lookahead = 2000
1797268748.419972113   commits/sec = 4.28279e+08
1797268748.432031085   efficiency = 0.743713
1797268748.437977561 
1797268749.396083186 pdes::drain() status:
1797268749.405037514   gvt = 1.54896e+06
1797268749.412023420   lookahead = 2000
1797268749.421005027   commits/sec = 4.46359e+08
1797268749.432783275   efficiency = 0.745354
1797268749.440870245 
1797268750.399083423 pdes::drain() status:
1797268750.408081369   gvt = 1.71127e+06
1797268750.417002707   lookahead = 2000
1797268750.430035579   commits/sec = 4.16873e+08
1797268750.439044446   efficiency = 0.741952
1797268750.447990376 
1797268751.402768255 pdes::drain() status:
1797268751.411017895   gvt = 1.88056e+06
1797268751.421018475   lookahead = 2000
1797268751.430060419   commits/sec = 4.35741e+08
1797268751.439000387   efficiency = 0.723099
1797268751.452896611 
1797268752.397891760 Committed events.........5287195602
1797268752.401810651 Executed events..........7160537207
1797268752.405594466 Rolled-back events.......1873341605
1797268752.409144252 Efficiency...............0.738380 (committed / executed)
1797268752.412955521 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268752.416799421 Dropped at end time......2580480
1797268752.420445086 Wall time................12.981071 s (max over ranks, drain only)
1797268752.424395577 Committed events/s.......4.073004e+08
1797268752.429139398 Deterministic............0 (engine's subtime-tie flag)
1797268752.432886756 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3004
1797268752.436821038 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7160537207 rolled_back=1873341605 efficiency=0.738380 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.981071 committed_per_s=4.073004e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3004 deterministic=0
