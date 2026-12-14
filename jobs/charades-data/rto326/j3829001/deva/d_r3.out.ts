1797268304.054892911 # 2026-12-14 11:11:43 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268304.062849229 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268304.070851163 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r3 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268304.078858705 ========================================
1797268304.086847872 Devastator Gaussian PHOLD (Charades-compatible)
1797268304.094831681    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268304.102862692    Total LPs..............172032 (128 per rank)
1797268304.110834747    Start events...........15
1797268304.118827766    Lookahead..............100
1797268304.126922932    Mean (total)...........1000
1797268304.138728372    Remote.................1
1797268304.147698965    End time...............2048000
1797268304.152783674    RNG....................clcg4 (Charades/ROSS streams)
1797268304.157721494    Window.................static deva_static_look_dt=2000
1797268304.162737108 ========================================
1797268305.061857308 pdes::drain() status:
1797268305.069856845   gvt = 165056
1797268305.080874604   lookahead = 2000
1797268305.089560807   commits/sec = 4.24013e+08
1797268305.097856152   efficiency = 0.704208
1797268305.105829079 
1797268306.065909691 pdes::drain() status:
1797268306.073867652   gvt = 334912
1797268306.082209772   lookahead = 2000
1797268306.090828216   commits/sec = 4.36879e+08
1797268306.096772073   efficiency = 0.739374
1797268306.104854192 
1797268307.064936230 pdes::drain() status:
1797268307.076912316   gvt = 512183
1797268307.084899068   lookahead = 2000
1797268307.092893637   commits/sec = 4.57699e+08
1797268307.100887049   efficiency = 0.752695
1797268307.108657150 
1797268308.071885425 pdes::drain() status:
1797268308.079875216   gvt = 679133
1797268308.087904787   lookahead = 2000
1797268308.095931788   commits/sec = 4.30872e+08
1797268308.106928913   efficiency = 0.735183
1797268308.121914612 
1797268309.080863430 pdes::drain() status:
1797268309.088901249   gvt = 855927
1797268309.096888172   lookahead = 2000
1797268309.104889186   commits/sec = 4.53979e+08
1797268309.110778530   efficiency = 0.74815
1797268309.118913191 
1797268310.083938658 pdes::drain() status:
1797268310.095902885   gvt = 1.03004e+06
1797268310.103901977   lookahead = 2000
1797268310.111889826   commits/sec = 4.48973e+08
1797268310.118882503   efficiency = 0.743924
1797268310.126870701 
1797268311.086846655 pdes::drain() status:
1797268311.094705467   gvt = 1.19957e+06
1797268311.102840971   lookahead = 2000
1797268311.110822716   commits/sec = 4.36039e+08
1797268311.117871028   efficiency = 0.747172
1797268311.125883679 
1797268312.090933846 pdes::drain() status:
1797268312.101829981   gvt = 1.37557e+06
1797268312.112897989   lookahead = 2000
1797268312.120905804   commits/sec = 4.54484e+08
1797268312.131797626   efficiency = 0.750048
1797268312.137808180 
1797268313.089904216 pdes::drain() status:
1797268313.097924971   gvt = 1.54977e+06
1797268313.105901691   lookahead = 2000
1797268313.113891601   commits/sec = 4.49542e+08
1797268313.121931313   efficiency = 0.743708
1797268313.133913079 
1797268314.094961366 pdes::drain() status:
1797268314.105959146   gvt = 1.72573e+06
1797268314.117917301   lookahead = 2000
1797268314.125922345   commits/sec = 4.52088e+08
1797268314.133867986   efficiency = 0.745462
1797268314.141903628 
1797268315.100923515 pdes::drain() status:
1797268315.108803001   gvt = 1.84203e+06
1797268315.116916676   lookahead = 2000
1797268315.124859630   commits/sec = 2.96465e+08
1797268315.132905771   efficiency = 0.739975
1797268315.140894279 
1797268316.101966207 pdes::drain() status:
1797268316.116123245   gvt = 2.00357e+06
1797268316.125490578   lookahead = 2000
1797268316.133899316   commits/sec = 4.15804e+08
1797268316.141896913   efficiency = 0.755765
1797268316.149903317 
1797268316.600787065 Committed events.........5287195602
1797268316.604862974 Executed events..........7119427727
1797268316.609256605 Rolled-back events.......1832232125
1797268316.615184144 Efficiency...............0.742643 (committed / executed)
1797268316.619629889 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268316.624129102 Dropped at end time......2580480
1797268316.628480292 Wall time................12.285438 s (max over ranks, drain only)
1797268316.634712288 Committed events/s.......4.303628e+08
1797268316.638805434 Deterministic............0 (engine's subtime-tie flag)
1797268316.642768068 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3001
1797268316.646909942 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7119427727 rolled_back=1832232125 efficiency=0.742643 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.285438 committed_per_s=4.303628e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3001 deterministic=0
