1797268956.176961818 # 2026-12-14 11:22:35 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268956.188887499 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268956.196873163 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r21 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268956.204886415 ========================================
1797268956.212903312 Devastator Gaussian PHOLD (Charades-compatible)
1797268956.220895944    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268956.228909012    Total LPs..............172032 (128 per rank)
1797268956.236874001    Start events...........15
1797268956.244880343    Lookahead..............100
1797268956.249772282    Mean (total)...........1000
1797268956.258483488    Remote.................1
1797268956.263863007    End time...............2048000
1797268956.269993281    RNG....................clcg4 (Charades/ROSS streams)
1797268956.275904056    Window.................static deva_static_look_dt=2000
1797268956.281959313 ========================================
1797268957.183936591 pdes::drain() status:
1797268957.195922513   gvt = 165910
1797268957.207906500   lookahead = 2000
1797268957.215910558   commits/sec = 4.25063e+08
1797268957.223908086   efficiency = 0.697614
1797268957.230949626 
1797268958.185089141 pdes::drain() status:
1797268958.192056968   gvt = 349041
1797268958.200871290   lookahead = 2000
1797268958.208032109   commits/sec = 4.71192e+08
1797268958.213788331   efficiency = 0.751738
1797268958.218947345 
1797268959.189996461 pdes::drain() status:
1797268959.201982578   gvt = 518539
1797268959.213979827   lookahead = 2000
1797268959.225975019   commits/sec = 4.36097e+08
1797268959.237989981   efficiency = 0.746382
1797268959.248940815 
1797268960.190799689 pdes::drain() status:
1797268960.199538326   gvt = 691217
1797268960.207971313   lookahead = 2000
1797268960.219957903   commits/sec = 4.44717e+08
1797268960.232021273   efficiency = 0.742196
1797268960.240967608 
1797268961.191019221 pdes::drain() status:
1797268961.199957997   gvt = 866858
1797268961.209025649   lookahead = 2000
1797268961.218000307   commits/sec = 4.42864e+08
1797268961.230012816   efficiency = 0.752337
1797268961.238973899 
1797268962.201980413 pdes::drain() status:
1797268962.214004043   gvt = 1.03879e+06
1797268962.225983698   lookahead = 2000
1797268962.237983856   commits/sec = 4.43748e+08
1797268962.249981187   efficiency = 0.747484
1797268962.262023267 
1797268963.204008549 pdes::drain() status:
1797268963.213968086   gvt = 1.21039e+06
1797268963.225991435   lookahead = 2000
1797268963.237944346   commits/sec = 4.43043e+08
1797268963.249965000   efficiency = 0.737041
1797268963.261962212 
1797268964.208046243 pdes::drain() status:
1797268964.216934527   gvt = 1.38446e+06
1797268964.228970249   lookahead = 2000
1797268964.240906024   commits/sec = 4.47513e+08
1797268964.248972829   efficiency = 0.748778
1797268964.260969040 
1797268965.211957889 pdes::drain() status:
1797268965.223944415   gvt = 1.54332e+06
1797268965.235838485   lookahead = 2000
1797268965.243635026   commits/sec = 4.06246e+08
1797268965.251917850   efficiency = 0.708867
1797268965.259941982 
1797268966.214997406 pdes::drain() status:
1797268966.226999638   gvt = 1.66401e+06
1797268966.238969482   lookahead = 2000
1797268966.250981382   commits/sec = 3.11344e+08
1797268966.262983489   efficiency = 0.748134
1797268966.272820845 
1797268967.218012117 pdes::drain() status:
1797268967.226937998   gvt = 1.83234e+06
1797268967.238970394   lookahead = 2000
1797268967.248992942   commits/sec = 4.33424e+08
1797268967.260073129   efficiency = 0.740123
1797268967.268954272 
1797268968.222806296 pdes::drain() status:
1797268968.230983624   gvt = 1.99322e+06
1797268968.243016988   lookahead = 2000
1797268968.251940424   commits/sec = 4.14905e+08
1797268968.263961541   efficiency = 0.733446
1797268968.275954607 
1797268968.718525846 Committed events.........5287195602
1797268968.722850772 Executed events..........7169063978
1797268968.726742527 Rolled-back events.......1881868376
1797268968.730324771 Efficiency...............0.737502 (committed / executed)
1797268968.734000844 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268968.737451362 Dropped at end time......2580480
1797268968.740989698 Wall time................12.376490 s (max over ranks, drain only)
1797268968.744946725 Committed events/s.......4.271967e+08
1797268968.748692056 Deterministic............0 (engine's subtime-tie flag)
1797268968.752437804 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3000
1797268968.756937780 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7169063978 rolled_back=1881868376 efficiency=0.737502 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.376490 committed_per_s=4.271967e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3000 deterministic=0
