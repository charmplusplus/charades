1797268927.092291920 # 2026-12-14 11:22:06 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268927.103910026 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268927.114918565 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r20 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268927.125926555 ========================================
1797268927.137922139 Devastator Gaussian PHOLD (Charades-compatible)
1797268927.145931728    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268927.161462813    Total LPs..............172032 (128 per rank)
1797268927.172890978    Start events...........15
1797268927.183904107    Lookahead..............100
1797268927.194913344    Mean (total)...........1000
1797268927.205890194    Remote.................1
1797268927.218001741    End time...............2048000
1797268927.231010251    RNG....................clcg4 (Charades/ROSS streams)
1797268927.243031082    Window.................static deva_static_look_dt=2000
1797268927.254970411 ========================================
1797268928.096901610 pdes::drain() status:
1797268928.104858577   gvt = 166454
1797268928.112901207   lookahead = 2000
1797268928.120945454   commits/sec = 4.26941e+08
1797268928.132943176   efficiency = 0.707177
1797268928.144947080 
1797268929.107008128 pdes::drain() status:
1797268929.117900997   gvt = 341535
1797268929.125836828   lookahead = 2000
1797268929.133828543   commits/sec = 4.51316e+08
1797268929.141784069   efficiency = 0.744651
1797268929.149904294 
1797268930.108024438 pdes::drain() status:
1797268930.116980935   gvt = 466377
1797268930.131968720   lookahead = 2000
1797268930.146978209   commits/sec = 3.20585e+08
1797268930.163009613   efficiency = 0.750712
1797268930.175036921 
1797268931.115005955 pdes::drain() status:
1797268931.126976580   gvt = 618689
1797268931.137080273   lookahead = 2000
1797268931.145969540   commits/sec = 3.9326e+08
1797268931.157956985   efficiency = 0.740055
1797268931.169970001 
1797268932.119041638 pdes::drain() status:
1797268932.127945567   gvt = 789447
1797268932.139909991   lookahead = 2000
1797268932.147964808   commits/sec = 4.3543e+08
1797268932.159873936   efficiency = 0.740564
1797268932.167784002 
1797268933.119017968 pdes::drain() status:
1797268933.126967759   gvt = 958479
1797268933.138969784   lookahead = 2000
1797268933.150955783   commits/sec = 4.345e+08
1797268933.162988923   efficiency = 0.755453
1797268933.173971491 
1797268934.121040232 pdes::drain() status:
1797268934.130005982   gvt = 1.12937e+06
1797268934.141849695   lookahead = 2000
1797268934.149885750   commits/sec = 4.40136e+08
1797268934.157925885   efficiency = 0.743586
1797268934.170042977 
1797268935.127047329 pdes::drain() status:
1797268935.135970128   gvt = 1.30275e+06
1797268935.147991312   lookahead = 2000
1797268935.159981394   commits/sec = 4.4764e+08
1797268935.171963043   efficiency = 0.75177
1797268935.184005338 
1797268936.131003165 pdes::drain() status:
1797268936.142976115   gvt = 1.47386e+06
1797268936.151806037   lookahead = 2000
1797268936.159737606   commits/sec = 4.40034e+08
1797268936.167729665   efficiency = 0.746485
1797268936.172971056 
1797268937.135103684 pdes::drain() status:
1797268937.144017655   gvt = 1.64843e+06
1797268937.153037642   lookahead = 2000
1797268937.162036387   commits/sec = 4.49096e+08
1797268937.167963501   efficiency = 0.752772
1797268937.176970017 
1797268938.137064567 pdes::drain() status:
1797268938.146105007   gvt = 1.82098e+06
1797268938.155095776   lookahead = 2000
1797268938.164002430   commits/sec = 4.4418e+08
1797268938.176035839   efficiency = 0.748815
1797268938.184019110 
1797268939.135512450 pdes::drain() status:
1797268939.143927678   gvt = 1.98786e+06
1797268939.155903617   lookahead = 2000
1797268939.167927649   commits/sec = 4.28979e+08
1797268939.180000630   efficiency = 0.739237
1797268939.191887811 
1797268939.634884878 Committed events.........5287195602
1797268939.638530649 Executed events..........7110620138
1797268939.642038957 Rolled-back events.......1823424536
1797268939.645477440 Efficiency...............0.743563 (committed / executed)
1797268939.649028421 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268939.652488571 Dropped at end time......2580480
1797268939.656280486 Wall time................12.549378 s (max over ranks, drain only)
1797268939.659959037 Committed events/s.......4.213114e+08
1797268939.663872061 Deterministic............0 (engine's subtime-tie flag)
1797268939.667500301 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3006
1797268939.671433832 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7110620138 rolled_back=1823424536 efficiency=0.743563 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.549378 committed_per_s=4.213114e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3006 deterministic=0
