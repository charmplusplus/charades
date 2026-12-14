1797268984.653911251 # 2026-12-14 11:23:03 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268984.661896179 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268984.668876751 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r22 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268984.676894140 ========================================
1797268984.685977092 Devastator Gaussian PHOLD (Charades-compatible)
1797268984.700985472    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268984.712945207    Total LPs..............172032 (128 per rank)
1797268984.724854385    Start events...........15
1797268984.732801374    Lookahead..............100
1797268984.740918581    Mean (total)...........1000
1797268984.748923616    Remote.................1
1797268984.753886233    End time...............2048000
1797268984.758945102    RNG....................clcg4 (Charades/ROSS streams)
1797268984.767952535    Window.................static deva_static_look_dt=2000
1797268984.777993694 ========================================
1797268985.663960953 pdes::drain() status:
1797268985.677968259   gvt = 163102
1797268985.689929978   lookahead = 2000
1797268985.701937282   commits/sec = 4.19547e+08
1797268985.712026177   efficiency = 0.691319
1797268985.720945478 
1797268986.665986012 pdes::drain() status:
1797268986.678385155   gvt = 345891
1797268986.684876536   lookahead = 2000
1797268986.692943291   commits/sec = 4.68787e+08
1797268986.703989088   efficiency = 0.747835
1797268986.715975532 
1797268987.668000766 pdes::drain() status:
1797268987.678995312   gvt = 520760
1797268987.689951099   lookahead = 2000
1797268987.701946111   commits/sec = 4.50595e+08
1797268987.712983000   efficiency = 0.752298
1797268987.724914592 
1797268988.672959648 pdes::drain() status:
1797268988.684947511   gvt = 691235
1797268988.696885670   lookahead = 2000
1797268988.707985958   commits/sec = 4.39976e+08
1797268988.720004269   efficiency = 0.739038
1797268988.731962888 
1797268989.677042516 pdes::drain() status:
1797268989.684973790   gvt = 858055
1797268989.696942667   lookahead = 2000
1797268989.708745274   commits/sec = 4.30155e+08
1797268989.716957775   efficiency = 0.733598
1797268989.728894388 
1797268990.680000070 pdes::drain() status:
1797268990.692043979   gvt = 1.03196e+06
1797268990.700991473   lookahead = 2000
1797268990.712976138   commits/sec = 4.47979e+08
1797268990.724992161   efficiency = 0.753049
1797268990.736969733 
1797268991.685875577 pdes::drain() status:
1797268991.693988554   gvt = 1.20037e+06
1797268991.705960578   lookahead = 2000
1797268991.718040001   commits/sec = 4.33936e+08
1797268991.726952831   efficiency = 0.748391
1797268991.738994872 
1797268992.686032269 pdes::drain() status:
1797268992.691972789   gvt = 1.37494e+06
1797268992.701171753   lookahead = 2000
1797268992.709949835   commits/sec = 4.48878e+08
1797268992.721033865   efficiency = 0.748594
1797268992.729962380 
1797268993.690960395 pdes::drain() status:
1797268993.703011790   gvt = 1.51445e+06
1797268993.711972618   lookahead = 2000
1797268993.723973067   commits/sec = 3.59183e+08
1797268993.736036051   efficiency = 0.74213
1797268993.742912387 
1797268994.691982042 pdes::drain() status:
1797268994.703003816   gvt = 1.68884e+06
1797268994.714779400   lookahead = 2000
1797268994.722769805   commits/sec = 4.49679e+08
1797268994.730813846   efficiency = 0.757565
1797268994.738959955 
1797268995.699025228 pdes::drain() status:
1797268995.707988173   gvt = 1.86321e+06
1797268995.719953560   lookahead = 2000
1797268995.731000179   commits/sec = 4.47827e+08
1797268995.743985624   efficiency = 0.748917
1797268995.755969268 
1797268996.696858870 pdes::drain() status:
1797268996.700947547   gvt = 2.03794e+06
1797268996.704991165   lookahead = 2000
1797268996.708901904   commits/sec = 4.49982e+08
1797268996.712990076   efficiency = 0.755322
1797268996.717009115 
1797268996.720807292 Committed events.........5287195602
1797268996.725056253 Executed events..........7109258186
1797268996.728993176 Rolled-back events.......1822062584
1797268996.732921068 Efficiency...............0.743706 (committed / executed)
1797268996.737357796 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268996.743754826 Dropped at end time......2580480
1797268996.750089429 Wall time................12.076906 s (max over ranks, drain only)
1797268996.754708241 Committed events/s.......4.377939e+08
1797268996.761144302 Deterministic............0 (engine's subtime-tie flag)
1797268996.767731488 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2998
1797268996.774044718 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7109258186 rolled_back=1822062584 efficiency=0.743706 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.076906 committed_per_s=4.377939e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2998 deterministic=0
1797268998.698129788 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797268998.701886026 [2026-12-14T11:23:18.577] error: *** STEP 3829001.44 ON c479-092 CANCELLED AT 2026-12-14T11:23:18 DUE TO TASK FAILURE ***
1797268998.705510327 *** Caught a signal (proc 6): SIGTERM(15)
1797268998.709776491 *** Caught a signal (proc 24): SIGTERM(15)
1797268998.713819249 *** Caught a signal (proc 25): SIGTERM(15)
1797268998.717680594 *** Caught a signal (proc 49): SIGTERM(15)
1797268998.721756665 *** Caught a signal (proc 27): SIGTERM(15)
1797268998.725244924 *** Caught a signal (proc 42): SIGTERM(15)
1797268998.728843251 *** Caught a signal (proc 51): SIGTERM(15)
1797268998.732434776 *** Caught a signal (proc 43): SIGTERM(15)
1797268998.736263763 *** Caught a signal (proc 80): SIGTERM(15)
1797268998.739722255 *** Caught a signal (proc 48): SIGTERM(15)
1797268998.743320799 *** Caught a signal (proc 44): SIGTERM(15)
1797268998.747027672 *** Caught a signal (proc 78): SIGTERM(15)
1797268998.750886640 *** Caught a signal (proc 47): SIGTERM(15)
1797268998.754880997 *** Caught a signal (proc 81): SIGTERM(15)
1797268998.758463388 *** Caught a signal (proc 14): SIGTERM(15)
1797268998.762276964 *** Caught a signal (proc 150): SIGTERM(15)
1797268998.766362296 *** Caught a signal (proc 60): SIGTERM(15)
1797268998.769949227 *** Caught a signal (proc 50): SIGTERM(15)
1797268998.775982059 *** Caught a signal (proc 62): SIGTERM(15)
1797268998.779826455 *** Caught a signal (proc 72): SIGTERM(15)
1797268998.783465561 *** Caught a signal (proc 12): SIGTERM(15)
1797268998.787237522 *** Caught a signal (proc 32): SIGTERM(15)
1797268998.791305838 *** Caught a signal (proc 63): SIGTERM(15)
1797268998.795121636 *** Caught a signal (proc 76): SIGTERM(15)
1797268998.799339669 *** Caught a signal (proc 94): SIGTERM(15)
1797268998.803244760 *** Caught a signal (proc 17): SIGTERM(15)
1797268998.807069786 *** Caught a signal (proc 64): SIGTERM(15)
1797268998.810745831 *** Caught a signal (proc 84): SIGTERM(15)
1797268998.814697836 *** Caught a signal (proc 13): SIGTERM(15)
1797268998.818488686 *** Caught a signal (proc 65): SIGTERM(15)
1797268998.822025713 *** Caught a signal (proc 66): SIGTERM(15)
1797268998.825779322 *** Caught a signal (proc 16): SIGTERM(15)
1797268998.829602639 *** Caught a signal (proc 91): SIGTERM(15)
1797268998.833822824 *** Caught a signal (proc 100): SIGTERM(15)
1797268998.837879646 *** Caught a signal (proc 67): SIGTERM(15)
1797268998.841356513 *** Caught a signal (proc 82): SIGTERM(15)
1797268998.845069401 *** Caught a signal (proc 71): SIGTERM(15)
1797268998.848837498 *** Caught a signal (proc 108): SIGTERM(15)
1797268998.852372608 *** Caught a signal (proc 109): SIGTERM(15)
1797268998.856064263 *** Caught a signal (proc 83): SIGTERM(15)
1797268998.859554190 *** Caught a signal (proc 120): SIGTERM(15)
1797268998.866914654 *** Caught a signal (proc 122): SIGTERM(15)
1797268998.871023045 *** Caught a signal (proc 124): SIGTERM(15)
1797268998.874933520 *** Caught a signal (proc 110): SIGTERM(15)
1797268998.878794884 *** Caught a signal (proc 125): SIGTERM(15)
1797268998.882572027 *** Caught a signal (proc 132): SIGTERM(15)
1797268998.886091635 *** Caught a signal (proc 162): SIGTERM(15)
1797268998.889942157 *** Caught a signal (proc 134): SIGTERM(15)
1797268998.893681501 *** Caught a signal (proc 137): SIGTERM(15)
1797268998.897553398 *** Caught a signal (proc 73): SIGTERM(15)
1797268998.901351225 *** Caught a signal (proc 135): SIGTERM(15)
1797268998.905520141 *** Caught a signal (proc 102): SIGTERM(15)
1797268998.909208194 *** Caught a signal (proc 31): SIGTERM(15)
1797268998.913014179 *** Caught a signal (proc 106): SIGTERM(15)
1797268998.916993809 *** Caught a signal (proc 107): SIGTERM(15)
1797268998.920785081 *** Caught a signal (proc 161): SIGTERM(15)
1797268998.924631208 *** Caught a signal (proc 144): SIGTERM(15)
1797268998.928695480 *** Caught a signal (proc 157): SIGTERM(15)
1797268998.932312640 *** Caught a signal (proc 138): SIGTERM(15)
1797268998.936194033 *** Caught a signal (proc 33): SIGTERM(15)
1797268998.940212189 *** Caught a signal (proc 156): SIGTERM(15)
1797268998.943909689 *** Caught a signal (proc 140): SIGTERM(15)
1797268998.947741210 *** Caught a signal (proc 34): SIGTERM(15)
1797268998.952850126 *** Caught a signal (proc 35): SIGTERM(15)
1797268998.956866858 *** Caught a signal (proc 55): SIGTERM(15)
1797268998.960650602 *** Caught a signal (proc 129): SIGTERM(15)
1797268998.964287376 *** Caught a signal (proc 158): SIGTERM(15)
1797268998.968015270 *** Caught a signal (proc 15): SIGTERM(15)
1797268998.971873735 *** Caught a signal (proc 56): SIGTERM(15)
1797268998.975425886 *** Caught a signal (proc 160): SIGTERM(15)
1797268998.979162418 *** Caught a signal (proc 168): SIGTERM(15)
1797268998.983295743 *** Caught a signal (proc 172): SIGTERM(15)
1797268998.986890591 *** Caught a signal (proc 96): SIGTERM(15)
1797268998.990743285 *** Caught a signal (proc 171): SIGTERM(15)
1797268998.994741977 *** Caught a signal (proc 90): SIGTERM(15)
1797268998.998655267 *** Caught a signal (proc 99): SIGTERM(15)
1797268999.002285591 *** Caught a signal (proc 183): SIGTERM(15)
1797268999.006166094 *** Caught a signal (proc 174): SIGTERM(15)
1797268999.010077519 *** Caught a signal (proc 115): SIGTERM(15)
1797268999.013884651 *** Caught a signal (proc 179): SIGTERM(15)
1797268999.017445522 *** Caught a signal (proc 114): SIGTERM(15)
1797268999.021452134 *** Caught a signal (proc 95): SIGTERM(15)
1797268999.025438731 *** Caught a signal (proc 101): SIGTERM(15)
1797268999.029178957 *** Caught a signal (proc 182): SIGTERM(15)
1797268999.033012173 *** Caught a signal (proc 37): SIGTERM(15)
1797268999.036586889 *** Caught a signal (proc 116): SIGTERM(15)
1797268999.040077761 *** Caught a signal (proc 141): SIGTERM(15)
1797268999.044449821 *** Caught a signal (proc 181): SIGTERM(15)
1797268999.048213813 *** Caught a signal (proc 119): SIGTERM(15)
1797268999.052106001 *** Caught a signal (proc 38): SIGTERM(15)
1797268999.056143676 *** Caught a signal (proc 186): SIGTERM(15)
1797268999.060422548 *** Caught a signal (proc 117): SIGTERM(15)
1797268999.064274067 *** Caught a signal (proc 41): SIGTERM(15)
1797268999.068040245 *** Caught a signal (proc 18): SIGTERM(15)
1797268999.071970875 *** Caught a signal (proc 118): SIGTERM(15)
1797268999.076432048 *** Caught a signal (proc 191): SIGTERM(15)
1797268999.080574807 *** Caught a signal (proc 19): SIGTERM(15)
1797268999.084183392 *** Caught a signal (proc 185): SIGTERM(15)
1797268999.088112130 *** Caught a signal (proc 21): SIGTERM(15)
1797268999.091869466 *** Caught a signal (proc 180): SIGTERM(15)
1797268999.095802084 *** Caught a signal (proc 22): SIGTERM(15)
1797268999.099519663 *** Caught a signal (proc 23): SIGTERM(15)
1797268999.104017833 *** Caught a signal (proc 170): SIGTERM(15)
1797268999.107986140 *** Caught a signal (proc 26): SIGTERM(15)
1797268999.111841282 *** Caught a signal (proc 28): SIGTERM(15)
1797268999.115565057 *** Caught a signal (proc 187): SIGTERM(15)
1797268999.119419480 *** Caught a signal (proc 190): SIGTERM(15)
1797268999.123156283 *** Caught a signal (proc 29): SIGTERM(15)
1797268999.127196894 *** Caught a signal (proc 188): SIGTERM(15)
1797268999.131324524 *** Caught a signal (proc 189): SIGTERM(15)
1797268999.135223170 *** Caught a signal (proc 36): SIGTERM(15)
1797268999.138972207 *** Caught a signal (proc 40): SIGTERM(15)
1797268999.143015737 *** Caught a signal (proc 30): SIGTERM(15)
1797268999.147138566 *** Caught a signal (proc 175): SIGTERM(15)
1797268999.150768796 *** Caught a signal (proc 176): SIGTERM(15)
1797268999.154405661 *** Caught a signal (proc 177): SIGTERM(15)
1797268999.158921865 *** Caught a signal (proc 178): SIGTERM(15)
1797268999.162823835 *** Caught a signal (proc 4): SIGTERM(15)
1797268999.166877795 *** Caught a signal (proc 126): SIGTERM(15)
1797268999.171557426 *** Caught a signal (proc 85): SIGTERM(15)
1797268999.175905349 *** Caught a signal (proc 111): SIGTERM(15)
1797268999.179475864 *** Caught a signal (proc 173): SIGTERM(15)
1797268999.183849823 *** Caught a signal (proc 3): SIGTERM(15)
1797268999.187962618 *** Caught a signal (proc 127): SIGTERM(15)
1797268999.191496558 *** Caught a signal (proc 89): SIGTERM(15)
1797268999.195069416 *** Caught a signal (proc 113): SIGTERM(15)
1797268999.198942496 *** Caught a signal (proc 2): SIGTERM(15)
1797268999.203314258 *** Caught a signal (proc 128): SIGTERM(15)
1797268999.207187409 *** Caught a signal (proc 87): SIGTERM(15)
1797268999.211802556 *** Caught a signal (proc 1): SIGTERM(15)
1797268999.215597520 *** Caught a signal (proc 0): SIGTERM(15)
1797268999.219521277 *** Caught a signal (proc 5): SIGTERM(15)
1797269000.699414765 srun: error: c498-071: task 54: Exited with exit code 1
1797269000.703410774 srun: Terminating StepId=3829001.44
