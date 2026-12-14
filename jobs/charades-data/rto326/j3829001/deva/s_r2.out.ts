1797268275.575088543 # 2026-12-14 11:11:14 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268275.582011030 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268275.587834012 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r2 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268275.595959120 ========================================
1797268275.607987402 Devastator Gaussian PHOLD (Charades-compatible)
1797268275.619996562    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268275.631885914    Total LPs..............172032 (128 per rank)
1797268275.641772231    Start events...........15
1797268275.650544666    Lookahead..............100
1797268275.656921156    Mean (total)...........1000
1797268275.667975810    Remote.................1
1797268275.679958175    End time...............2048000
1797268275.691994805    RNG....................clcg4 (Charades/ROSS streams)
1797268275.704001245    Window.................static deva_static_look_dt=2000
1797268275.715661435 ========================================
1797268276.587993328 pdes::drain() status:
1797268276.599980878   gvt = 166455
1797268276.611998512   lookahead = 2000
1797268276.623988137   commits/sec = 4.27381e+08
1797268276.635985855   efficiency = 0.701035
1797268276.648002958 
1797268277.591442461 pdes::drain() status:
1797268277.599932569   gvt = 341849
1797268277.611974234   lookahead = 2000
1797268277.621975852   commits/sec = 4.52361e+08
1797268277.633989160   efficiency = 0.7468
1797268277.645975828 
1797268278.586544098 pdes::drain() status:
1797268278.591891870   gvt = 519486
1797268278.599990577   lookahead = 2000
1797268278.607993395   commits/sec = 4.58233e+08
1797268278.620040547   efficiency = 0.752991
1797268278.629001509 
1797268279.595063000 pdes::drain() status:
1797268279.601984028   gvt = 694775
1797268279.613003923   lookahead = 2000
1797268279.625010380   commits/sec = 4.52556e+08
1797268279.636001201   efficiency = 0.754668
1797268279.647996574 
1797268280.598030405 pdes::drain() status:
1797268280.606909661   gvt = 871332
1797268280.617039104   lookahead = 2000
1797268280.625974842   commits/sec = 4.53754e+08
1797268280.637918149   efficiency = 0.746796
1797268280.648986802 
1797268281.600068837 pdes::drain() status:
1797268281.608984276   gvt = 1.03945e+06
1797268281.620995142   lookahead = 2000
1797268281.635063535   commits/sec = 4.32893e+08
1797268281.644012675   efficiency = 0.740591
1797268281.652995309 
1797268282.603953660 pdes::drain() status:
1797268282.615898326   gvt = 1.2146e+06
1797268282.625028191   lookahead = 2000
1797268282.634009266   commits/sec = 4.52008e+08
1797268282.646001623   efficiency = 0.749272
1797268282.658012956 
1797268283.611032330 pdes::drain() status:
1797268283.618116371   gvt = 1.39112e+06
1797268283.625274643   lookahead = 2000
1797268283.633979351   commits/sec = 4.54938e+08
1797268283.645728210   efficiency = 0.751151
1797268283.654012268 
1797268284.612001244 pdes::drain() status:
1797268284.619970603   gvt = 1.56286e+06
1797268284.625865836   lookahead = 2000
1797268284.637022606   commits/sec = 4.42149e+08
1797268284.646024927   efficiency = 0.727964
1797268284.655002137 
1797268285.624057023 pdes::drain() status:
1797268285.632908099   gvt = 1.73899e+06
1797268285.641924703   lookahead = 2000
1797268285.649926743   commits/sec = 4.53395e+08
1797268285.662007665   efficiency = 0.749006
1797268285.674037677 
1797268286.622965743 pdes::drain() status:
1797268286.635019914   gvt = 1.91507e+06
1797268286.643991286   lookahead = 2000
1797268286.656036250   commits/sec = 4.53216e+08
1797268286.665014143   efficiency = 0.747642
1797268286.674004593 
1797268287.624598710 Committed events.........5287195602
1797268287.628473996 Executed events..........7114990577
1797268287.631912358 Rolled-back events.......1827794975
1797268287.635732491 Efficiency...............0.743106 (committed / executed)
1797268287.639472365 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268287.643368201 Dropped at end time......2580480
1797268287.647066291 Wall time................11.780672 s (max over ranks, drain only)
1797268287.651199762 Committed events/s.......4.488025e+08
1797268287.654845121 Deterministic............0 (engine's subtime-tie flag)
1797268287.658738466 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2993
1797268287.663091995 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7114990577 rolled_back=1827794975 efficiency=0.743106 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.780672 committed_per_s=4.488025e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2993 deterministic=0
