1797268645.800924784 # 2026-12-14 11:17:24 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268645.808919377 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268645.816886128 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r11 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268645.824892155 ========================================
1797268645.835872864 Devastator Gaussian PHOLD (Charades-compatible)
1797268645.843862285    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268645.851871226    Total LPs..............172032 (128 per rank)
1797268645.859919926    Start events...........15
1797268645.866848452    Lookahead..............100
1797268645.874893713    Mean (total)...........1000
1797268645.882787516    Remote.................1
1797268645.890928934    End time...............2048000
1797268645.895853602    RNG....................clcg4 (Charades/ROSS streams)
1797268645.900873428    Window.................static deva_static_look_dt=2000
1797268645.905875407 ========================================
1797268646.804984743 pdes::drain() status:
1797268646.812817983   gvt = 168013
1797268646.820762785   lookahead = 2000
1797268646.828455513   commits/sec = 4.30573e+08
1797268646.836788867   efficiency = 0.699038
1797268646.844836112 
1797268647.810094669 pdes::drain() status:
1797268647.816885203   gvt = 290584
1797268647.823927339   lookahead = 2000
1797268647.832584524   commits/sec = 3.1507e+08
1797268647.840946701   efficiency = 0.739913
1797268647.849944096 
1797268648.814961864 pdes::drain() status:
1797268648.819706890   gvt = 465258
1797268648.827657846   lookahead = 2000
1797268648.831632167   commits/sec = 4.50534e+08
1797268648.839655121   efficiency = 0.749724
1797268648.847768545 
1797268649.819993729 pdes::drain() status:
1797268649.827949304   gvt = 628119
1797268649.835935189   lookahead = 2000
1797268649.843956647   commits/sec = 4.19173e+08
1797268649.849892125   efficiency = 0.741425
1797268649.857952252 
1797268650.819978176 pdes::drain() status:
1797268650.827964964   gvt = 803495
1797268650.837946145   lookahead = 2000
1797268650.845940771   commits/sec = 4.52425e+08
1797268650.852938739   efficiency = 0.75158
1797268650.861896291 
1797268651.827976913 pdes::drain() status:
1797268651.835950800   gvt = 978739
1797268651.843914373   lookahead = 2000
1797268651.851981450   commits/sec = 4.51588e+08
1797268651.862001158   efficiency = 0.754694
1797268651.870991521 
1797268652.829030393 pdes::drain() status:
1797268652.837957727   gvt = 1.14752e+06
1797268652.847952252   lookahead = 2000
1797268652.859979853   commits/sec = 4.35593e+08
1797268652.867936499   efficiency = 0.748876
1797268652.875893299 
1797268653.834034212 pdes::drain() status:
1797268653.839985821   gvt = 1.31554e+06
1797268653.847942561   lookahead = 2000
1797268653.857002372   commits/sec = 4.34055e+08
1797268653.866976132   efficiency = 0.750095
1797268653.877949241 
1797268654.837007472 pdes::drain() status:
1797268654.844977694   gvt = 1.48932e+06
1797268654.851948185   lookahead = 2000
1797268654.863959051   commits/sec = 4.47547e+08
1797268654.873018305   efficiency = 0.742453
1797268654.882000317 
1797268655.839952302 pdes::drain() status:
1797268655.849753932   gvt = 1.65781e+06
1797268655.856944885   lookahead = 2000
1797268655.869019144   commits/sec = 4.32971e+08
1797268655.877971682   efficiency = 0.744292
1797268655.885917228 
1797268656.837944176 pdes::drain() status:
1797268656.845695815   gvt = 1.83238e+06
1797268656.853650357   lookahead = 2000
1797268656.859702348   commits/sec = 4.49913e+08
1797268656.867797695   efficiency = 0.74777
1797268656.875909665 
1797268657.845429580 pdes::drain() status:
1797268657.849453613   gvt = 2.00213e+06
1797268657.853067837   lookahead = 2000
1797268657.856959555   commits/sec = 4.38006e+08
1797268657.860872502   efficiency = 0.75184
1797268657.864583447 
1797268658.342447890 Committed events.........5287195602
1797268658.346369922 Executed events..........7103382617
1797268658.350333049 Rolled-back events.......1816187015
1797268658.354229259 Efficiency...............0.744321 (committed / executed)
1797268658.358031678 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268658.361901652 Dropped at end time......2580480
1797268658.365362453 Wall time................12.273116 s (max over ranks, drain only)
1797268658.369156152 Committed events/s.......4.307949e+08
1797268658.372746049 Deterministic............0 (engine's subtime-tie flag)
1797268658.376577184 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2999
1797268658.380179995 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7103382617 rolled_back=1816187015 efficiency=0.744321 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.273116 committed_per_s=4.307949e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2999 deterministic=0
