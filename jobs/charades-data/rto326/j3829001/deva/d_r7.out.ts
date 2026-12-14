1797268468.512885370 # 2026-12-14 11:14:27 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268468.520861343 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268468.528883627 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r7 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268468.536889762 ========================================
1797268468.544855734 Devastator Gaussian PHOLD (Charades-compatible)
1797268468.552851268    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268468.560852757    Total LPs..............172032 (128 per rank)
1797268468.568849222    Start events...........15
1797268468.576861735    Lookahead..............100
1797268468.584649275    Mean (total)...........1000
1797268468.589729634    Remote.................1
1797268468.601827486    End time...............2048000
1797268468.606749853    RNG....................clcg4 (Charades/ROSS streams)
1797268468.611724345    Window.................static deva_static_look_dt=2000
1797268468.616718987 ========================================
1797268469.519892806 pdes::drain() status:
1797268469.527859907   gvt = 170471
1797268469.535863331   lookahead = 2000
1797268469.543886906   commits/sec = 4.37184e+08
1797268469.551853658   efficiency = 0.707246
1797268469.559873534 
1797268470.525928008 pdes::drain() status:
1797268470.537931992   gvt = 354422
1797268470.546743964   lookahead = 2000
1797268470.554846165   commits/sec = 4.74968e+08
1797268470.562540027   efficiency = 0.756617
1797268470.570864757 
1797268471.531926948 pdes::drain() status:
1797268471.539949758   gvt = 531627
1797268471.547892566   lookahead = 2000
1797268471.553775067   commits/sec = 4.56049e+08
1797268471.559773807   efficiency = 0.751993
1797268471.564769674 
1797268472.536896707 pdes::drain() status:
1797268472.544898592   gvt = 700853
1797268472.552889489   lookahead = 2000
1797268472.560866682   commits/sec = 4.36376e+08
1797268472.566748868   efficiency = 0.749992
1797268472.575893960 
1797268473.543944192 pdes::drain() status:
1797268473.555968447   gvt = 869068
1797268473.567666024   lookahead = 2000
1797268473.575921220   commits/sec = 4.33529e+08
1797268473.583922606   efficiency = 0.739925
1797268473.591879148 
1797268474.550959396 pdes::drain() status:
1797268474.562907883   gvt = 1.03771e+06
1797268474.570912654   lookahead = 2000
1797268474.582918156   commits/sec = 4.35896e+08
1797268474.590963940   efficiency = 0.749265
1797268474.602939135 
1797268475.556890625 pdes::drain() status:
1797268475.564928119   gvt = 1.21295e+06
1797268475.576935206   lookahead = 2000
1797268475.588928579   commits/sec = 4.51219e+08
1797268475.600909608   efficiency = 0.746053
1797268475.608943603 
1797268476.559898116 pdes::drain() status:
1797268476.567889813   gvt = 1.38069e+06
1797268476.575891443   lookahead = 2000
1797268476.583887734   commits/sec = 4.31123e+08
1797268476.591902876   efficiency = 0.730135
1797268476.599871641 
1797268477.568930069 pdes::drain() status:
1797268477.580927285   gvt = 1.55605e+06
1797268477.592917580   lookahead = 2000
1797268477.600920042   commits/sec = 4.51705e+08
1797268477.608895976   efficiency = 0.748566
1797268477.619919427 
1797268478.572787494 pdes::drain() status:
1797268478.580916810   gvt = 1.73054e+06
1797268478.588916973   lookahead = 2000
1797268478.596746498   commits/sec = 4.49432e+08
1797268478.601819069   efficiency = 0.740696
1797268478.609827823 
1797268479.579982435 pdes::drain() status:
1797268479.591921717   gvt = 1.90635e+06
1797268479.597807184   lookahead = 2000
1797268479.605889176   commits/sec = 4.52468e+08
1797268479.613671484   efficiency = 0.750872
1797268479.618771890 
1797268480.578098390 Committed events.........5287195602
1797268480.581981947 Executed events..........7109535046
1797268480.585774157 Rolled-back events.......1822339444
1797268480.589363771 Efficiency...............0.743677 (committed / executed)
1797268480.592938869 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268480.596551799 Dropped at end time......2580480
1797268480.600099169 Wall time................11.858171 s (max over ranks, drain only)
1797268480.603785003 Committed events/s.......4.458694e+08
1797268480.607596838 Deterministic............0 (engine's subtime-tie flag)
1797268480.611526942 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2990
1797268480.616393532 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7109535046 rolled_back=1822339444 efficiency=0.743677 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.858171 committed_per_s=4.458694e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2990 deterministic=0
