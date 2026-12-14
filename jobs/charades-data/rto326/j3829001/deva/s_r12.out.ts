1797268660.105931482 # 2026-12-14 11:17:39 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268660.117939375 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268660.129932375 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r12 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268660.141909952 ========================================
1797268660.149889048 Devastator Gaussian PHOLD (Charades-compatible)
1797268660.157928730    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268660.165884325    Total LPs..............172032 (128 per rank)
1797268660.173870583    Start events...........15
1797268660.184982698    Lookahead..............100
1797268660.193979421    Mean (total)...........1000
1797268660.202914024    Remote.................1
1797268660.212992147    End time...............2048000
1797268660.218926735    RNG....................clcg4 (Charades/ROSS streams)
1797268660.227949399    Window.................static deva_static_look_dt=2000
1797268660.236952971 ========================================
1797268661.112914875 pdes::drain() status:
1797268661.119875333   gvt = 160260
1797268661.128878911   lookahead = 2000
1797268661.139884116   commits/sec = 4.11139e+08
1797268661.147889226   efficiency = 0.690419
1797268661.155884716 
1797268662.110984832 pdes::drain() status:
1797268662.122973000   gvt = 342006
1797268662.130926909   lookahead = 2000
1797268662.138838004   commits/sec = 4.68092e+08
1797268662.146960448   efficiency = 0.751035
1797268662.154953197 
1797268663.117951582 pdes::drain() status:
1797268663.126648971   gvt = 516669
1797268663.134970146   lookahead = 2000
1797268663.145879140   commits/sec = 4.50428e+08
1797268663.153918878   efficiency = 0.751835
1797268663.161904503 
1797268664.120942346 pdes::drain() status:
1797268664.128947678   gvt = 647664
1797268664.136930924   lookahead = 2000
1797268664.144007666   commits/sec = 3.37595e+08
1797268664.150986310   efficiency = 0.747591
1797268664.162961095 
1797268665.124954139 pdes::drain() status:
1797268665.136958489   gvt = 822303
1797268665.147995085   lookahead = 2000
1797268665.159987779   commits/sec = 4.50396e+08
1797268665.171971143   efficiency = 0.752545
1797268665.180899037 
1797268666.128002198 pdes::drain() status:
1797268666.139944235   gvt = 993855
1797268666.151957468   lookahead = 2000
1797268666.164009555   commits/sec = 4.41794e+08
1797268666.175978731   efficiency = 0.735968
1797268666.187932677 
1797268667.130974169 pdes::drain() status:
1797268667.142883657   gvt = 1.15404e+06
1797268667.150901213   lookahead = 2000
1797268667.157927923   commits/sec = 4.11825e+08
1797268667.169973682   efficiency = 0.729605
1797268667.179027142 
1797268668.132990282 pdes::drain() status:
1797268668.144950616   gvt = 1.32569e+06
1797268668.156971528   lookahead = 2000
1797268668.168946297   commits/sec = 4.43041e+08
1797268668.180934055   efficiency = 0.739007
1797268668.192948323 
1797268669.139037766 pdes::drain() status:
1797268669.147008220   gvt = 1.49428e+06
1797268669.158975003   lookahead = 2000
1797268669.170959802   commits/sec = 4.35376e+08
1797268669.182976842   efficiency = 0.749888
1797268669.194989790 
1797268670.142993312 pdes::drain() status:
1797268670.154913633   gvt = 1.66839e+06
1797268670.162969594   lookahead = 2000
1797268670.174924750   commits/sec = 4.48892e+08
1797268670.187015776   efficiency = 0.750223
1797268670.195935466 
1797268671.143973519 pdes::drain() status:
1797268671.155985352   gvt = 1.77873e+06
1797268671.167950936   lookahead = 2000
1797268671.180972715   commits/sec = 2.83429e+08
1797268671.193045677   efficiency = 0.746442
1797268671.204030656 
1797268672.145811308 pdes::drain() status:
1797268672.153960969   gvt = 1.95386e+06
1797268672.163969383   lookahead = 2000
1797268672.175993925   commits/sec = 4.50796e+08
1797268672.187983184   efficiency = 0.747576
1797268672.199945637 
1797268672.642496597 Committed events.........5287195602
1797268672.646346511 Executed events..........7131109912
1797268672.650712103 Rolled-back events.......1843914310
1797268672.654366293 Efficiency...............0.741427 (committed / executed)
1797268672.658325395 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268672.662350217 Dropped at end time......2580480
1797268672.666337308 Wall time................12.567524 s (max over ranks, drain only)
1797268672.670429300 Committed events/s.......4.207030e+08
1797268672.675194922 Deterministic............0 (engine's subtime-tie flag)
1797268672.681737622 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2997
1797268672.689011421 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7131109912 rolled_back=1843914310 efficiency=0.741427 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.567524 committed_per_s=4.207030e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2997 deterministic=0
