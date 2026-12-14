1797268783.494919919 # 2026-12-14 11:19:42 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268783.502757389 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268783.510844906 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r15 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268783.518912081 ========================================
1797268783.526943430 Devastator Gaussian PHOLD (Charades-compatible)
1797268783.538920989    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268783.546899465    Total LPs..............172032 (128 per rank)
1797268783.554905217    Start events...........15
1797268783.562733738    Lookahead..............100
1797268783.570421245    Mean (total)...........1000
1797268783.578888370    Remote.................1
1797268783.589970923    End time...............2048000
1797268783.601920109    RNG....................clcg4 (Charades/ROSS streams)
1797268783.608909970    Window.................static deva_static_look_dt=2000
1797268783.616920845 ========================================
1797268784.500967271 pdes::drain() status:
1797268784.512959529   gvt = 124462
1797268784.524931467   lookahead = 2000
1797268784.536938992   commits/sec = 3.18726e+08
1797268784.546993180   efficiency = 0.653595
1797268784.558902491 
1797268785.501967589 pdes::drain() status:
1797268785.517976298   gvt = 306793
1797268785.534079861   lookahead = 2000
1797268785.545936348   commits/sec = 4.6939e+08
1797268785.562007563   efficiency = 0.751126
1797268785.578011922 
1797268786.509984042 pdes::drain() status:
1797268786.521979850   gvt = 470250
1797268786.533965276   lookahead = 2000
1797268786.545953880   commits/sec = 4.22125e+08
1797268786.557994068   efficiency = 0.752457
1797268786.569974210 
1797268787.512986486 pdes::drain() status:
1797268787.524975185   gvt = 626592
1797268787.536991314   lookahead = 2000
1797268787.548994359   commits/sec = 4.03627e+08
1797268787.560966022   efficiency = 0.72128
1797268787.572918317 
1797268788.520069123 pdes::drain() status:
1797268788.528947993   gvt = 799720
1797268788.540949946   lookahead = 2000
1797268788.552949187   commits/sec = 4.4494e+08
1797268788.564965867   efficiency = 0.738233
1797268788.576786781 
1797268789.521970084 pdes::drain() status:
1797268789.533966311   gvt = 967827
1797268789.546031376   lookahead = 2000
1797268789.554970254   commits/sec = 4.33506e+08
1797268789.568991482   efficiency = 0.751503
1797268789.579964091 
1797268790.526021206 pdes::drain() status:
1797268790.534937423   gvt = 1.14234e+06
1797268790.543943536   lookahead = 2000
1797268790.551760077   commits/sec = 4.49753e+08
1797268790.559941095   efficiency = 0.749362
1797268790.571961071 
1797268791.529017955 pdes::drain() status:
1797268791.538969714   gvt = 1.31655e+06
1797268791.550969149   lookahead = 2000
1797268791.562980111   commits/sec = 4.49365e+08
1797268791.574973502   efficiency = 0.752385
1797268791.587026589 
1797268792.534002043 pdes::drain() status:
1797268792.545995667   gvt = 1.48771e+06
1797268792.557992449   lookahead = 2000
1797268792.569994701   commits/sec = 4.41052e+08
1797268792.581982308   efficiency = 0.734159
1797268792.593950806 
1797268793.536992562 pdes::drain() status:
1797268793.547065345   gvt = 1.66341e+06
1797268793.555935816   lookahead = 2000
1797268793.567972915   commits/sec = 4.51911e+08
1797268793.579961099   efficiency = 0.756969
1797268793.591872035 
1797268794.541025243 pdes::drain() status:
1797268794.549958408   gvt = 1.83933e+06
1797268794.562035285   lookahead = 2000
1797268794.571015720   commits/sec = 4.52996e+08
1797268794.579960490   efficiency = 0.752932
1797268794.591961500 
1797268795.540437901 pdes::drain() status:
1797268795.544089560   gvt = 2.01402e+06
1797268795.547835833   lookahead = 2000
1797268795.552040635   commits/sec = 4.50608e+08
1797268795.556717557   efficiency = 0.751841
1797268795.560211111 
1797268795.563902970 Committed events.........5287195602
1797268795.570398708 Executed events..........7136452359
1797268795.573977299 Rolled-back events.......1849256757
1797268795.577756479 Efficiency...............0.740872 (committed / executed)
1797268795.581312127 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268795.585009917 Dropped at end time......2580480
1797268795.588451167 Wall time................12.206579 s (max over ranks, drain only)
1797268795.592317582 Committed events/s.......4.331431e+08
1797268795.596311914 Deterministic............0 (engine's subtime-tie flag)
1797268795.599983585 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2998
1797268795.603601582 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7136452359 rolled_back=1849256757 efficiency=0.740872 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.206579 committed_per_s=4.331431e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2998 deterministic=0
