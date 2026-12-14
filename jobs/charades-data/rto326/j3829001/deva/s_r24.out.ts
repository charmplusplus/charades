1797269107.371944414 # 2026-12-14 11:25:06 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797269107.379810270 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797269107.387796785 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r24 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797269107.395807362 ========================================
1797269107.403675686 Devastator Gaussian PHOLD (Charades-compatible)
1797269107.411795055    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797269107.417701742    Total LPs..............172032 (128 per rank)
1797269107.426905010    Start events...........15
1797269107.434918417    Lookahead..............100
1797269107.443777250    Mean (total)...........1000
1797269107.458981909    Remote.................1
1797269107.463842845    End time...............2048000
1797269107.470880633    RNG....................clcg4 (Charades/ROSS streams)
1797269107.475884384    Window.................static deva_static_look_dt=2000
1797269107.482841995 ========================================
1797269108.376997337 pdes::drain() status:
1797269108.387996172   gvt = 145651
1797269108.397965310   lookahead = 2000
1797269108.405988706   commits/sec = 3.73588e+08
1797269108.413968595   efficiency = 0.694939
1797269108.423962388 
1797269109.380031551 pdes::drain() status:
1797269109.384963962   gvt = 318655
1797269109.392961266   lookahead = 2000
1797269109.400988775   commits/sec = 4.4446e+08
1797269109.410879717   efficiency = 0.730371
1797269109.418942322 
1797269110.382009823 pdes::drain() status:
1797269110.394033045   gvt = 492461
1797269110.403027931   lookahead = 2000
1797269110.411969341   commits/sec = 4.49318e+08
1797269110.424082510   efficiency = 0.743782
1797269110.433996283 
1797269111.388848229 pdes::drain() status:
1797269111.396985761   gvt = 666139
1797269111.408985094   lookahead = 2000
1797269111.421018205   commits/sec = 4.48146e+08
1797269111.430025904   efficiency = 0.753729
1797269111.435734963 
1797269112.392963081 pdes::drain() status:
1797269112.405020871   gvt = 823346
1797269112.414057490   lookahead = 2000
1797269112.422976638   commits/sec = 4.05089e+08
1797269112.435078578   efficiency = 0.729262
1797269112.444010391 
1797269113.394076599 pdes::drain() status:
1797269113.405088990   gvt = 986831
1797269113.414024074   lookahead = 2000
1797269113.423001710   commits/sec = 4.21577e+08
1797269113.438090809   efficiency = 0.736071
1797269113.446853254 
1797269114.399058589 pdes::drain() status:
1797269114.404950849   gvt = 1.1493e+06
1797269114.414064584   lookahead = 2000
1797269114.426281889   commits/sec = 4.19347e+08
1797269114.436880598   efficiency = 0.74047
1797269114.448039226 
1797269115.403083495 pdes::drain() status:
1797269115.408902880   gvt = 1.30851e+06
1797269115.416898717   lookahead = 2000
1797269115.421893813   commits/sec = 4.10888e+08
1797269115.426910686   efficiency = 0.736719
1797269115.435034038 
1797269116.402007866 pdes::drain() status:
1797269116.414033412   gvt = 1.47195e+06
1797269116.423025596   lookahead = 2000
1797269116.432025778   commits/sec = 4.21284e+08
1797269116.441011544   efficiency = 0.740442
1797269116.453025924 
1797269117.409117757 pdes::drain() status:
1797269117.418080149   gvt = 1.64596e+06
1797269117.423963513   lookahead = 2000
1797269117.435007668   commits/sec = 4.48152e+08
1797269117.447104711   efficiency = 0.754363
1797269117.456033617 
1797269118.413064730 pdes::drain() status:
1797269118.421008839   gvt = 1.81837e+06
1797269118.433092259   lookahead = 2000
1797269118.442067657   commits/sec = 4.4485e+08
1797269118.451027938   efficiency = 0.748252
1797269118.460003205 
1797269119.409951222 pdes::drain() status:
1797269119.414929709   gvt = 1.99179e+06
1797269119.426930135   lookahead = 2000
1797269119.439026771   commits/sec = 4.46666e+08
1797269119.448062686   efficiency = 0.748129
1797269119.457031237 
1797269119.909838906 Committed events.........5287195602
1797269119.914264100 Executed events..........7149882027
1797269119.918638221 Rolled-back events.......1862686425
1797269119.922565877 Efficiency...............0.739480 (committed / executed)
1797269119.926319241 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797269119.929867289 Dropped at end time......2580480
1797269119.933395144 Wall time................12.334494 s (max over ranks, drain only)
1797269119.937295251 Committed events/s.......4.286512e+08
1797269119.940759098 Deterministic............0 (engine's subtime-tie flag)
1797269119.944306484 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3009
1797269119.947935759 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7149882027 rolled_back=1862686425 efficiency=0.739480 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.334494 committed_per_s=4.286512e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3009 deterministic=0
