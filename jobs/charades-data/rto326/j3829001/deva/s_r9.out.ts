1797268589.134953778 # 2026-12-14 11:16:28 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268589.146922491 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268589.158912320 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r9 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268589.166929553 ========================================
1797268589.178917671 Devastator Gaussian PHOLD (Charades-compatible)
1797268589.186914609    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268589.194901405    Total LPs..............172032 (128 per rank)
1797268589.201750201    Start events...........15
1797268589.209930519    Lookahead..............100
1797268589.218958190    Mean (total)...........1000
1797268589.229990313    Remote.................1
1797268589.238952178    End time...............2048000
1797268589.248973045    RNG....................clcg4 (Charades/ROSS streams)
1797268589.257976539    Window.................static deva_static_look_dt=2000
1797268589.267955938 ========================================
1797268590.142957600 pdes::drain() status:
1797268590.154650807   gvt = 166768
1797268590.165978123   lookahead = 2000
1797268590.177904257   commits/sec = 4.2901e+08
1797268590.185926658   efficiency = 0.699644
1797268590.197913551 
1797268591.141957639 pdes::drain() status:
1797268591.156976475   gvt = 348568
1797268591.167062723   lookahead = 2000
1797268591.172962818   commits/sec = 4.68884e+08
1797268591.182176279   efficiency = 0.746359
1797268591.187958469 
1797268592.147962273 pdes::drain() status:
1797268592.158898798   gvt = 525479
1797268592.166954314   lookahead = 2000
1797268592.178968085   commits/sec = 4.55326e+08
1797268592.190962705   efficiency = 0.750165
1797268592.202983202 
1797268593.155065455 pdes::drain() status:
1797268593.163947612   gvt = 694146
1797268593.176025896   lookahead = 2000
1797268593.184977457   commits/sec = 4.33877e+08
1797268593.196978489   efficiency = 0.742093
1797268593.211000114 
1797268594.155986977 pdes::drain() status:
1797268594.171022117   gvt = 862861
1797268594.179683963   lookahead = 2000
1797268594.189019026   commits/sec = 4.33901e+08
1797268594.197804736   efficiency = 0.748629
1797268594.205884587 
1797268595.162062194 pdes::drain() status:
1797268595.170985240   gvt = 1.03039e+06
1797268595.182970551   lookahead = 2000
1797268595.193957083   commits/sec = 4.31974e+08
1797268595.205931489   efficiency = 0.737492
1797268595.217944680 
1797268596.159891737 pdes::drain() status:
1797268596.167935685   gvt = 1.20572e+06
1797268596.179981684   lookahead = 2000
1797268596.191992353   commits/sec = 4.5128e+08
1797268596.203938322   efficiency = 0.74832
1797268596.216004215 
1797268597.167027550 pdes::drain() status:
1797268597.175949876   gvt = 1.37461e+06
1797268597.187948514   lookahead = 2000
1797268597.197043846   commits/sec = 4.35089e+08
1797268597.205951479   efficiency = 0.748143
1797268597.217934362 
1797268598.170012095 pdes::drain() status:
1797268598.178959481   gvt = 1.54936e+06
1797268598.190987102   lookahead = 2000
1797268598.204982608   commits/sec = 4.50056e+08
1797268598.217026930   efficiency = 0.748473
1797268598.224976379 
1797268599.173040475 pdes::drain() status:
1797268599.179010235   gvt = 1.7027e+06
1797268599.190920877   lookahead = 2000
1797268599.198823967   commits/sec = 3.94845e+08
1797268599.206959568   efficiency = 0.749994
1797268599.218922736 
1797268600.175977772 pdes::drain() status:
1797268600.185958889   gvt = 1.85881e+06
1797268600.197953879   lookahead = 2000
1797268600.209941932   commits/sec = 4.01821e+08
1797268600.221939758   efficiency = 0.739552
1797268600.233990557 
1797268601.173757980 pdes::drain() status:
1797268601.177317537   gvt = 2.03079e+06
1797268601.180938585   lookahead = 2000
1797268601.184666624   commits/sec = 4.4409e+08
1797268601.188286900   efficiency = 0.73495
1797268601.191818667 
1797268601.195695982 Committed events.........5287195602
1797268601.199801161 Executed events..........7129199265
1797268601.203909992 Rolled-back events.......1842003663
1797268601.207721451 Efficiency...............0.741625 (committed / executed)
1797268601.211578878 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268601.215598924 Dropped at end time......2580480
1797268601.219241232 Wall time................12.114119 s (max over ranks, drain only)
1797268601.222938442 Committed events/s.......4.364490e+08
1797268601.226666968 Deterministic............0 (engine's subtime-tie flag)
1797268601.230415806 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3003
1797268601.234137153 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7129199265 rolled_back=1842003663 efficiency=0.741625 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.114119 committed_per_s=4.364490e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3003 deterministic=0
