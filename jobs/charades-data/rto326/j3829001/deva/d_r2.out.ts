1797268289.674921137 # 2026-12-14 11:11:28 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268289.686880878 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268289.694904271 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r2 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268289.701903348 ========================================
1797268289.709873981 Devastator Gaussian PHOLD (Charades-compatible)
1797268289.717913301    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268289.725880328    Total LPs..............172032 (128 per rank)
1797268289.733888333    Start events...........15
1797268289.741881371    Lookahead..............100
1797268289.749864330    Mean (total)...........1000
1797268289.758508086    Remote.................1
1797268289.764910546    End time...............2048000
1797268289.772888027    RNG....................clcg4 (Charades/ROSS streams)
1797268289.778877276    Window.................static deva_static_look_dt=2000
1797268289.785989982 ========================================
1797268290.677881912 pdes::drain() status:
1797268290.686929847   gvt = 169532
1797268290.698933932   lookahead = 2000
1797268290.710930882   commits/sec = 4.35387e+08
1797268290.724938178   efficiency = 0.705605
1797268290.739932376 
1797268291.684996202 pdes::drain() status:
1797268291.696933137   gvt = 346862
1797268291.708973265   lookahead = 2000
1797268291.720881145   commits/sec = 4.56835e+08
1797268291.728934974   efficiency = 0.74996
1797268291.740926504 
1797268292.687975328 pdes::drain() status:
1797268292.697989250   gvt = 517280
1797268292.709953631   lookahead = 2000
1797268292.721993106   commits/sec = 4.39235e+08
1797268292.733955427   efficiency = 0.740609
1797268292.745951124 
1797268293.693809491 pdes::drain() status:
1797268293.699823655   gvt = 686419
1797268293.704859979   lookahead = 2000
1797268293.711897720   commits/sec = 4.3578e+08
1797268293.719922483   efficiency = 0.745712
1797268293.730950445 
1797268294.690913588 pdes::drain() status:
1797268294.698675298   gvt = 859945
1797268294.703641328   lookahead = 2000
1797268294.708648312   commits/sec = 4.47474e+08
1797268294.716681785   efficiency = 0.741177
1797268294.724511436 
1797268295.696984748 pdes::drain() status:
1797268295.708960818   gvt = 1.03025e+06
1797268295.720977287   lookahead = 2000
1797268295.731965462   commits/sec = 4.38006e+08
1797268295.741940173   efficiency = 0.744786
1797268295.753999611 
1797268296.699888441 pdes::drain() status:
1797268296.707907991   gvt = 1.1987e+06
1797268296.715915386   lookahead = 2000
1797268296.721779535   commits/sec = 4.34778e+08
1797268296.729843314   efficiency = 0.740367
1797268296.739801454 
1797268297.709838250 pdes::drain() status:
1797268297.717887103   gvt = 1.37473e+06
1797268297.724870174   lookahead = 2000
1797268297.731779650   commits/sec = 4.52805e+08
1797268297.739860095   efficiency = 0.751685
1797268297.747895385 
1797268298.712901240 pdes::drain() status:
1797268298.720878803   gvt = 1.55138e+06
1797268298.730887893   lookahead = 2000
1797268298.738908385   commits/sec = 4.55223e+08
1797268298.746860373   efficiency = 0.749152
1797268298.754882292 
1797268299.714932890 pdes::drain() status:
1797268299.724819289   gvt = 1.71876e+06
1797268299.731875715   lookahead = 2000
1797268299.739881264   commits/sec = 4.32015e+08
1797268299.746867981   efficiency = 0.728926
1797268299.754603002 
1797268300.717953439 pdes::drain() status:
1797268300.729669695   gvt = 1.89533e+06
1797268300.737876592   lookahead = 2000
1797268300.745867951   commits/sec = 4.55285e+08
1797268300.755896149   efficiency = 0.756096
1797268300.761845351 
1797268301.715301871 pdes::drain() status:
1797268301.719695975   gvt = 2.01714e+06
1797268301.723876777   lookahead = 2000
1797268301.728740860   commits/sec = 3.14077e+08
1797268301.732882121   efficiency = 0.745595
1797268301.737001389 
1797268301.740667006 Committed events.........5287195602
1797268301.744691122 Executed events..........7121958391
1797268301.748367087 Rolled-back events.......1834762789
1797268301.752641085 Efficiency...............0.742379 (committed / executed)
1797268301.756990780 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268301.761543612 Dropped at end time......2580480
1797268301.765439444 Wall time................12.183569 s (max over ranks, drain only)
1797268301.769154151 Committed events/s.......4.339611e+08
1797268301.773476125 Deterministic............0 (engine's subtime-tie flag)
1797268301.777608991 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2992
1797268301.782130222 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7121958391 rolled_back=1834762789 efficiency=0.742379 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.183569 committed_per_s=4.339611e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2992 deterministic=0
