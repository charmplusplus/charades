1797269121.931965589 # 2026-12-14 11:25:20 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797269121.943891432 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797269121.951917954 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r24 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797269121.959906692 ========================================
1797269121.966861856 Devastator Gaussian PHOLD (Charades-compatible)
1797269121.974925675    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797269121.983885598    Total LPs..............172032 (128 per rank)
1797269121.991892310    Start events...........15
1797269121.999882468    Lookahead..............100
1797269122.004756903    Mean (total)...........1000
1797269122.009876439    Remote.................1
1797269122.017821500    End time...............2048000
1797269122.022950114    RNG....................clcg4 (Charades/ROSS streams)
1797269122.029938893    Window.................static deva_static_look_dt=2000
1797269122.035952207 ========================================
1797269122.938950168 pdes::drain() status:
1797269122.950949782   gvt = 164883
1797269122.962941707   lookahead = 2000
1797269122.973916525   commits/sec = 4.23215e+08
1797269122.981976528   efficiency = 0.688697
1797269122.993968908 
1797269123.944068165 pdes::drain() status:
1797269123.952977019   gvt = 348208
1797269123.965507946   lookahead = 2000
1797269123.973886826   commits/sec = 4.71595e+08
1797269123.981953526   efficiency = 0.750886
1797269123.991930281 
1797269124.945928291 pdes::drain() status:
1797269124.953896330   gvt = 516411
1797269124.961948472   lookahead = 2000
1797269124.973997131   commits/sec = 4.33315e+08
1797269124.985980460   efficiency = 0.731751
1797269124.997942519 
1797269125.947952837 pdes::drain() status:
1797269125.963018501   gvt = 690397
1797269125.971960842   lookahead = 2000
1797269125.983954191   commits/sec = 4.48922e+08
1797269125.994974217   efficiency = 0.749782
1797269126.006924150 
1797269126.946902817 pdes::drain() status:
1797269126.954693581   gvt = 863451
1797269126.959645254   lookahead = 2000
1797269126.967339921   commits/sec = 4.46398e+08
1797269126.975895467   efficiency = 0.747611
1797269126.981870864 
1797269127.955972786 pdes::drain() status:
1797269127.967970025   gvt = 1.02666e+06
1797269127.979954320   lookahead = 2000
1797269127.991994171   commits/sec = 4.21134e+08
1797269128.003972423   efficiency = 0.74233
1797269128.015960116 
1797269128.955985233 pdes::drain() status:
1797269128.967995796   gvt = 1.2007e+06
1797269128.972446800   lookahead = 2000
1797269128.980925616   commits/sec = 4.47894e+08
1797269128.994866522   efficiency = 0.749128
1797269128.999942983 
1797269129.962036893 pdes::drain() status:
1797269129.970949046   gvt = 1.37428e+06
1797269129.982945571   lookahead = 2000
1797269129.994079764   commits/sec = 4.47298e+08
1797269130.002976564   efficiency = 0.742871
1797269130.015013243 
1797269130.962077351 pdes::drain() status:
1797269130.970951467   gvt = 1.52774e+06
1797269130.982908054   lookahead = 2000
1797269130.990942893   commits/sec = 3.9636e+08
1797269131.005024699   efficiency = 0.730624
1797269131.017000524 
1797269131.964996366 pdes::drain() status:
1797269131.970978698   gvt = 1.68755e+06
1797269131.980038510   lookahead = 2000
1797269131.987924358   commits/sec = 4.10715e+08
1797269131.999973930   efficiency = 0.75249
1797269132.008972748 
1797269132.964991872 pdes::drain() status:
1797269132.975943514   gvt = 1.86166e+06
1797269132.987989355   lookahead = 2000
1797269133.000001710   commits/sec = 4.49242e+08
1797269133.011987709   efficiency = 0.752234
1797269133.021037009 
1797269133.967353329 pdes::drain() status:
1797269133.971280073   gvt = 2.03583e+06
1797269133.975378001   lookahead = 2000
1797269133.979639253   commits/sec = 4.46609e+08
1797269133.984959369   efficiency = 0.741504
1797269133.988727893 
1797269133.992500677 Committed events.........5287195602
1797269133.996296895 Executed events..........7139552165
1797269134.000066908 Rolled-back events.......1852356563
1797269134.004287784 Efficiency...............0.740550 (committed / executed)
1797269134.008087520 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797269134.011750171 Dropped at end time......2580480
1797269134.015421075 Wall time................12.088311 s (max over ranks, drain only)
1797269134.019183438 Committed events/s.......4.373809e+08
1797269134.023374297 Deterministic............0 (engine's subtime-tie flag)
1797269134.027134985 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2999
1797269134.031046728 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7139552165 rolled_back=1852356563 efficiency=0.740550 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.088311 committed_per_s=4.373809e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2999 deterministic=0
1797269135.968630648 c494-083.stampede3.tacc.utexas.edu.481893Received eager message(s) ptype=0x1 opcode=0xc9 from an unknown process (err=49)
1797269135.972215469 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269135.975734278 [2026-12-14T11:25:35.809] error: *** STEP 3829001.49 ON c479-092 CANCELLED AT 2026-12-14T11:25:35 DUE TO TASK FAILURE ***
1797269135.979185407 *** Caught a signal (proc 12): SIGTERM(15)
1797269135.982680748 *** Caught a signal (proc 13): SIGTERM(15)
1797269135.986037217 *** Caught a signal (proc 0): SIGTERM(15)
1797269135.989798997 *** Caught a signal (proc 17): SIGTERM(15)
1797269135.993540579 *** Caught a signal (proc 1): SIGTERM(15)
1797269135.997515820 *** Caught a signal (proc 4): SIGTERM(15)
1797269136.001575213 *** Caught a signal (proc 30): SIGTERM(15)
1797269136.006039188 *** Caught a signal (proc 36): SIGTERM(15)
1797269136.009425819 *** Caught a signal (proc 27): SIGTERM(15)
1797269136.012929150 *** Caught a signal (proc 37): SIGTERM(15)
1797269136.016287696 *** Caught a signal (proc 18): SIGTERM(15)
1797269136.019641669 *** Caught a signal (proc 28): SIGTERM(15)
1797269136.023002406 *** Caught a signal (proc 39): SIGTERM(15)
1797269136.026657573 *** Caught a signal (proc 60): SIGTERM(15)
1797269136.030000027 *** Caught a signal (proc 48): SIGTERM(15)
1797269136.033394574 *** Caught a signal (proc 40): SIGTERM(15)
1797269136.037428915 *** Caught a signal (proc 21): SIGTERM(15)
1797269136.041305332 *** Caught a signal (proc 24): SIGTERM(15)
1797269136.044751634 *** Caught a signal (proc 41): SIGTERM(15)
1797269136.048394250 *** Caught a signal (proc 64): SIGTERM(15)
1797269136.052009476 *** Caught a signal (proc 65): SIGTERM(15)
1797269136.055468981 *** Caught a signal (proc 61): SIGTERM(15)
1797269136.058934283 *** Caught a signal (proc 29): SIGTERM(15)
1797269136.062648211 *** Caught a signal (proc 22): SIGTERM(15)
1797269136.066043747 *** Caught a signal (proc 23): SIGTERM(15)
1797269136.069400265 *** Caught a signal (proc 19): SIGTERM(15)
1797269136.072985665 *** Caught a signal (proc 63): SIGTERM(15)
1797269136.076465443 *** Caught a signal (proc 102): SIGTERM(15)
1797269136.079853736 *** Caught a signal (proc 120): SIGTERM(15)
1797269136.083259970 *** Caught a signal (proc 104): SIGTERM(15)
1797269136.086606423 *** Caught a signal (proc 49): SIGTERM(15)
1797269136.090190960 *** Caught a signal (proc 97): SIGTERM(15)
1797269136.093794769 *** Caught a signal (proc 124): SIGTERM(15)
1797269136.097210246 *** Caught a signal (proc 86): SIGTERM(15)
1797269136.100588429 *** Caught a signal (proc 125): SIGTERM(15)
1797269136.103936344 *** Caught a signal (proc 117): SIGTERM(15)
1797269136.107635925 *** Caught a signal (proc 107): SIGTERM(15)
1797269136.111175300 *** Caught a signal (proc 54): SIGTERM(15)
1797269136.114513549 *** Caught a signal (proc 99): SIGTERM(15)
1797269136.117908213 *** Caught a signal (proc 121): SIGTERM(15)
1797269136.121315636 *** Caught a signal (proc 53): SIGTERM(15)
1797269136.124665630 *** Caught a signal (proc 114): SIGTERM(15)
1797269136.128184128 *** Caught a signal (proc 101): SIGTERM(15)
1797269136.131605447 *** Caught a signal (proc 115): SIGTERM(15)
1797269136.135191322 *** Caught a signal (proc 55): SIGTERM(15)
1797269136.138589586 *** Caught a signal (proc 96): SIGTERM(15)
1797269136.141972455 *** Caught a signal (proc 119): SIGTERM(15)
1797269136.145453951 *** Caught a signal (proc 56): SIGTERM(15)
1797269136.149023931 *** Caught a signal (proc 50): SIGTERM(15)
1797269136.152445172 *** Caught a signal (proc 111): SIGTERM(15)
1797269136.155877382 *** Caught a signal (proc 57): SIGTERM(15)
1797269136.159424257 *** Caught a signal (proc 51): SIGTERM(15)
1797269136.162901260 *** Caught a signal (proc 98): SIGTERM(15)
1797269136.166405198 *** Caught a signal (proc 90): SIGTERM(15)
1797269136.169774531 *** Caught a signal (proc 136): SIGTERM(15)
1797269136.173690607 *** Caught a signal (proc 66): SIGTERM(15)
1797269136.177521135 *** Caught a signal (proc 58): SIGTERM(15)
1797269136.181291419 *** Caught a signal (proc 52): SIGTERM(15)
1797269136.185088280 *** Caught a signal (proc 135): SIGTERM(15)
1797269136.189171213 *** Caught a signal (proc 67): SIGTERM(15)
1797269136.192552671 *** Caught a signal (proc 59): SIGTERM(15)
1797269136.195923003 *** Caught a signal (proc 137): SIGTERM(15)
1797269136.199759488 *** Caught a signal (proc 68): SIGTERM(15)
1797269136.203275683 *** Caught a signal (proc 42): SIGTERM(15)
1797269136.207115043 *** Caught a signal (proc 92): SIGTERM(15)
1797269136.210502165 *** Caught a signal (proc 132): SIGTERM(15)
1797269136.214219017 *** Caught a signal (proc 70): SIGTERM(15)
1797269136.217640193 *** Caught a signal (proc 93): SIGTERM(15)
1797269136.221466142 *** Caught a signal (proc 71): SIGTERM(15)
1797269136.225093927 *** Caught a signal (proc 156): SIGTERM(15)
1797269136.228465674 *** Caught a signal (proc 94): SIGTERM(15)
1797269136.231927041 *** Caught a signal (proc 95): SIGTERM(15)
1797269136.235673764 *** Caught a signal (proc 144): SIGTERM(15)
1797269136.239479117 *** Caught a signal (proc 168): SIGTERM(15)
1797269136.244646660 *** Caught a signal (proc 169): SIGTERM(15)
1797269136.248496164 *** Caught a signal (proc 158): SIGTERM(15)
1797269136.252096432 *** Caught a signal (proc 159): SIGTERM(15)
1797269136.256159608 *** Caught a signal (proc 160): SIGTERM(15)
1797269136.260035783 *** Caught a signal (proc 157): SIGTERM(15)
1797269136.263479296 *** Caught a signal (proc 173): SIGTERM(15)
1797269136.267354088 *** Caught a signal (proc 141): SIGTERM(15)
1797269136.270784506 *** Caught a signal (proc 180): SIGTERM(15)
1797269136.274287685 *** Caught a signal (proc 181): SIGTERM(15)
1797269136.277624829 *** Caught a signal (proc 182): SIGTERM(15)
1797269136.281136429 *** Caught a signal (proc 139): SIGTERM(15)
1797269136.284480311 *** Caught a signal (proc 183): SIGTERM(15)
1797269136.287889104 *** Caught a signal (proc 184): SIGTERM(15)
1797269136.291812648 *** Caught a signal (proc 185): SIGTERM(15)
1797269136.295159253 *** Caught a signal (proc 142): SIGTERM(15)
1797269136.298680282 *** Caught a signal (proc 126): SIGTERM(15)
1797269136.302230675 *** Caught a signal (proc 78): SIGTERM(15)
1797269136.306016478 *** Caught a signal (proc 138): SIGTERM(15)
1797269136.309367959 *** Caught a signal (proc 127): SIGTERM(15)
1797269136.312727553 *** Caught a signal (proc 79): SIGTERM(15)
1797269136.316058246 *** Caught a signal (proc 128): SIGTERM(15)
1797269136.319466118 *** Caught a signal (proc 81): SIGTERM(15)
1797269136.322805352 *** Caught a signal (proc 83): SIGTERM(15)
1797269136.326193443 *** Caught a signal (proc 130): SIGTERM(15)
1797269136.329594025 *** Caught a signal (proc 163): SIGTERM(15)
1797269136.333127561 *** Caught a signal (proc 131): SIGTERM(15)
1797269136.336464962 *** Caught a signal (proc 84): SIGTERM(15)
1797269136.339827010 *** Caught a signal (proc 88): SIGTERM(15)
1797269136.343193078 *** Caught a signal (proc 87): SIGTERM(15)
1797269136.346771285 *** Caught a signal (proc 89): SIGTERM(15)
1797269136.350130309 *** Caught a signal (proc 187): SIGTERM(15)
1797269136.353581841 *** Caught a signal (proc 164): SIGTERM(15)
1797269136.357002383 *** Caught a signal (proc 191): SIGTERM(15)
1797269136.360395644 *** Caught a signal (proc 162): SIGTERM(15)
1797269136.363814532 *** Caught a signal (proc 150): SIGTERM(15)
1797269136.367210879 *** Caught a signal (proc 151): SIGTERM(15)
1797269136.370611070 *** Caught a signal (proc 154): SIGTERM(15)
1797269136.373943934 *** Caught a signal (proc 152): SIGTERM(15)
1797269136.377489460 *** Caught a signal (proc 73): SIGTERM(15)
1797269136.380829398 *** Caught a signal (proc 153): SIGTERM(15)
1797269136.384185230 *** Caught a signal (proc 155): SIGTERM(15)
1797269136.387536728 *** Caught a signal (proc 72): SIGTERM(15)
1797269136.391000320 *** Caught a signal (proc 76): SIGTERM(15)
1797269136.394347758 *** Caught a signal (proc 77): SIGTERM(15)
1797269136.397805384 *** Caught a signal (proc 174): SIGTERM(15)
1797269136.401272490 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797269136.404613650 *** Caught a signal (proc 175): SIGTERM(15)
1797269136.408024262 *** Caught a signal (proc 176): SIGTERM(15)
1797269136.411379505 *** Caught a signal (proc 177): SIGTERM(15)
1797269136.414766329 *** Caught a signal (proc 178): SIGTERM(15)
1797269136.418149444 *** Caught a signal (proc 179): SIGTERM(15)
1797269136.421503087 *** Caught a signal (proc 25): SIGTERM(15)
1797269136.425117067 *** Caught a signal (proc 46): SIGTERM(15)
1797269136.430113800 *** Caught a signal (proc 6): SIGTERM(15)
1797269136.434871695 *** Caught a signal (proc 9): SIGTERM(15)
1797269136.438938519 *** Caught a signal (proc 10): SIGTERM(15)
1797269136.442375230 *** Caught a signal (proc 11): SIGTERM(15)
1797269136.445761285 *** Caught a signal (proc 110): SIGTERM(15)
1797269136.449773969 *** Caught a signal (proc 108): SIGTERM(15)
1797269136.453511190 *** Caught a signal (proc 113): SIGTERM(15)
1797269136.456886912 *** Caught a signal (proc 112): SIGTERM(15)
1797269136.460263962 *** Caught a signal (proc 148): SIGTERM(15)
1797269136.463632269 srun: error: c506-101: task 186: Exited with exit code 1
1797269136.467060130 srun: Terminating StepId=3829001.49
1797269136.470487865 srun: error: c506-093: task 174: Exited with exit code 1
