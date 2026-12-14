1797268261.215889458 # 2026-12-14 11:11:00 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268261.224964619 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268261.236941873 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r1 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268261.248943826 ========================================
1797268261.260929018 Devastator Gaussian PHOLD (Charades-compatible)
1797268261.273923547    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268261.285686438    Total LPs..............172032 (128 per rank)
1797268261.294267092    Start events...........15
1797268261.300699984    Lookahead..............100
1797268261.307696997    Mean (total)...........1000
1797268261.313717232    Remote.................1
1797268261.330020118    End time...............2048000
1797268261.338987761    RNG....................clcg4 (Charades/ROSS streams)
1797268261.347969213    Window.................static deva_static_look_dt=2000
1797268261.354884636 ========================================
1797268262.217905066 pdes::drain() status:
1797268262.225882455   gvt = 156648
1797268262.232884788   lookahead = 2000
1797268262.240899741   commits/sec = 4.02054e+08
1797268262.248938656   efficiency = 0.67973
1797268262.260929521 
1797268263.224961114 pdes::drain() status:
1797268263.236897674   gvt = 341562
1797268263.244908632   lookahead = 2000
1797268263.252925975   commits/sec = 4.76299e+08
1797268263.264954430   efficiency = 0.752012
1797268263.273964597 
1797268264.228984005 pdes::drain() status:
1797268264.240935217   gvt = 520785
1797268264.247995323   lookahead = 2000
1797268264.260006604   commits/sec = 4.60926e+08
1797268264.270004872   efficiency = 0.75316
1797268264.281009406 
1797268265.233017501 pdes::drain() status:
1797268265.241866263   gvt = 697114
1797268265.249933307   lookahead = 2000
1797268265.261988890   commits/sec = 4.53718e+08
1797268265.273939012   efficiency = 0.752744
1797268265.285960086 
1797268266.235979473 pdes::drain() status:
1797268266.247950433   gvt = 825327
1797268266.259997800   lookahead = 2000
1797268266.270016578   commits/sec = 3.27639e+08
1797268266.281965774   efficiency = 0.750507
1797268266.293946930 
1797268267.238005916 pdes::drain() status:
1797268267.249982782   gvt = 978958
1797268267.260975239   lookahead = 2000
1797268267.272934663   commits/sec = 3.96321e+08
1797268267.284983197   efficiency = 0.742933
1797268267.296937540 
1797268268.239971521 pdes::drain() status:
1797268268.251934418   gvt = 1.1502e+06
1797268268.263847614   lookahead = 2000
1797268268.272988164   commits/sec = 4.41576e+08
1797268268.284998279   efficiency = 0.74705
1797268268.294950425 
1797268269.245953525 pdes::drain() status:
1797268269.255983670   gvt = 1.32104e+06
1797268269.267958058   lookahead = 2000
1797268269.280006555   commits/sec = 4.41041e+08
1797268269.292034895   efficiency = 0.738454
1797268269.300942304 
1797268270.250006293 pdes::drain() status:
1797268270.258966241   gvt = 1.48354e+06
1797268270.270942413   lookahead = 2000
1797268270.282991536   commits/sec = 4.18522e+08
1797268270.295974872   efficiency = 0.743153
1797268270.307937118 
1797268271.255034692 pdes::drain() status:
1797268271.267023963   gvt = 1.6583e+06
1797268271.275996742   lookahead = 2000
1797268271.287933317   commits/sec = 4.50301e+08
1797268271.299938895   efficiency = 0.741509
1797268271.311899832 
1797268272.258000700 pdes::drain() status:
1797268272.269942894   gvt = 1.83464e+06
1797268272.281949933   lookahead = 2000
1797268272.294940504   commits/sec = 4.54481e+08
1797268272.305951516   efficiency = 0.748922
1797268272.316930387 
1797268273.252631968 pdes::drain() status:
1797268273.261003882   gvt = 2.00948e+06
1797268273.267748434   lookahead = 2000
1797268273.274851637   commits/sec = 4.50255e+08
1797268273.279196688   efficiency = 0.752646
1797268273.283758083 
1797268273.754619576 Committed events.........5287195602
1797268273.760154453 Executed events..........7121048662
1797268273.763934405 Rolled-back events.......1833853060
1797268273.770034205 Efficiency...............0.742474 (committed / executed)
1797268273.776954034 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268273.780969658 Dropped at end time......2580480
1797268273.786194440 Wall time................12.244514 s (max over ranks, drain only)
1797268273.789924563 Committed events/s.......4.318012e+08
1797268273.794339285 Deterministic............0 (engine's subtime-tie flag)
1797268273.800086764 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3002
1797268273.805388278 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7121048662 rolled_back=1833853060 efficiency=0.742474 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.244514 committed_per_s=4.318012e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3002 deterministic=0
