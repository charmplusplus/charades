1797268439.438976807 # 2026-12-14 11:13:58 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268439.442726135 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268439.446524313 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r6 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268439.450306294 ========================================
1797268439.454099348 Devastator Gaussian PHOLD (Charades-compatible)
1797268439.457871515    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268439.461670741    Total LPs..............172032 (128 per rank)
1797268439.465344016    Start events...........15
1797268439.468977634    Lookahead..............100
1797268439.472719454    Mean (total)...........1000
1797268439.476392960    Remote.................1
1797268439.480136841    End time...............2048000
1797268439.484014341    RNG....................clcg4 (Charades/ROSS streams)
1797268439.488276356    Window.................static deva_static_look_dt=2000
1797268439.492437122 ========================================
1797268440.447880573 pdes::drain() status:
1797268440.455853140   gvt = 110003
1797268440.463870995   lookahead = 2000
1797268440.471860949   commits/sec = 2.81592e+08
1797268440.482854952   efficiency = 0.638855
1797268440.489869948 
1797268441.448903536 pdes::drain() status:
1797268441.456864253   gvt = 254467
1797268441.466786322   lookahead = 2000
1797268441.474843005   commits/sec = 3.72084e+08
1797268441.479715372   efficiency = 0.74991
1797268441.487835795 
1797268442.446591111 pdes::drain() status:
1797268442.451878615   gvt = 414520
1797268442.457851054   lookahead = 2000
1797268442.467907747   commits/sec = 4.12062e+08
1797268442.475857948   efficiency = 0.756914
1797268442.483871850 
1797268443.453918907 pdes::drain() status:
1797268443.460864376   gvt = 589009
1797268443.466876664   lookahead = 2000
1797268443.473408482   commits/sec = 4.49053e+08
1797268443.481859171   efficiency = 0.744157
1797268443.489855504 
1797268444.457930368 pdes::drain() status:
1797268444.469698934   gvt = 754321
1797268444.477885494   lookahead = 2000
1797268444.485882784   commits/sec = 4.25908e+08
1797268444.493891529   efficiency = 0.755307
1797268444.501897763 
1797268445.459944502 pdes::drain() status:
1797268445.473890443   gvt = 928565
1797268445.481877369   lookahead = 2000
1797268445.489857957   commits/sec = 4.49412e+08
1797268445.497882077   efficiency = 0.748113
1797268445.505900470 
1797268446.462731070 pdes::drain() status:
1797268446.470878204   gvt = 1.10432e+06
1797268446.480860697   lookahead = 2000
1797268446.488806641   commits/sec = 4.53371e+08
1797268446.499823286   efficiency = 0.759483
1797268446.507818740 
1797268447.465826492 pdes::drain() status:
1797268447.473876320   gvt = 1.2707e+06
1797268447.481902347   lookahead = 2000
1797268447.490913605   commits/sec = 4.29174e+08
1797268447.498918592   efficiency = 0.732945
1797268447.506892482 
1797268448.463939559 pdes::drain() status:
1797268448.477925119   gvt = 1.44551e+06
1797268448.485911185   lookahead = 2000
1797268448.493900444   commits/sec = 4.50639e+08
1797268448.501866854   efficiency = 0.757779
1797268448.512886555 
1797268449.471911922 pdes::drain() status:
1797268449.479938637   gvt = 1.56016e+06
1797268449.488904521   lookahead = 2000
1797268449.496916715   commits/sec = 2.95312e+08
1797268449.505608674   efficiency = 0.732587
1797268449.513900345 
1797268450.473949971 pdes::drain() status:
1797268450.481898686   gvt = 1.73538e+06
1797268450.489867592   lookahead = 2000
1797268450.497885857   commits/sec = 4.52309e+08
1797268450.505881551   efficiency = 0.75266
1797268450.510884627 
1797268451.476914709 pdes::drain() status:
1797268451.484795261   gvt = 1.91189e+06
1797268451.489744282   lookahead = 2000
1797268451.497898793   commits/sec = 4.53968e+08
1797268451.505880245   efficiency = 0.751389
1797268451.513867087 
1797268452.474292212 Committed events.........5287195602
1797268452.478119110 Executed events..........7112110297
1797268452.481697921 Rolled-back events.......1824914695
1797268452.485304907 Efficiency...............0.743407 (committed / executed)
1797268452.489043378 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268452.492899997 Dropped at end time......2580480
1797268452.496468255 Wall time................12.796563 s (max over ranks, drain only)
1797268452.500123989 Committed events/s.......4.131731e+08
1797268452.503686220 Deterministic............0 (engine's subtime-tie flag)
1797268452.507513884 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2996
1797268452.511199358 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7112110297 rolled_back=1824914695 efficiency=0.743407 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.796563 committed_per_s=4.131731e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2996 deterministic=0
