1797268708.154031793 # 2026-12-14 11:18:27 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268708.157790865 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268708.161571643 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r13 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268708.165124886 ========================================
1797268708.168779428 Devastator Gaussian PHOLD (Charades-compatible)
1797268708.172673471    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268708.176428115    Total LPs..............172032 (128 per rank)
1797268708.180178785    Start events...........15
1797268708.183961384    Lookahead..............100
1797268708.187701670    Mean (total)...........1000
1797268708.191568720    Remote.................1
1797268708.195180853    End time...............2048000
1797268708.198853452    RNG....................clcg4 (Charades/ROSS streams)
1797268708.202429302    Window.................static deva_static_look_dt=2000
1797268708.206457967 ========================================
1797268709.661983477 pdes::drain() status:
1797268709.671907557   gvt = 152732
1797268709.679889294   lookahead = 2000
1797268709.687934056   commits/sec = 3.90956e+08
1797268709.696904698   efficiency = 0.686699
1797268709.704880548 
1797268710.665991737 pdes::drain() status:
1797268710.676913997   gvt = 337986
1797268710.682006155   lookahead = 2000
1797268710.690012612   commits/sec = 4.75756e+08
1797268710.698939532   efficiency = 0.751116
1797268710.708940759 
1797268711.662960504 pdes::drain() status:
1797268711.670945197   gvt = 516461
1797268711.682642009   lookahead = 2000
1797268711.689911748   commits/sec = 4.6004e+08
1797268711.698929960   efficiency = 0.756109
1797268711.711026230 
1797268712.666984782 pdes::drain() status:
1797268712.676951312   gvt = 684286
1797268712.684925875   lookahead = 2000
1797268712.692961409   commits/sec = 4.31967e+08
1797268712.698686549   efficiency = 0.73021
1797268712.706914281 
1797268713.672949228 pdes::drain() status:
1797268713.677924873   gvt = 853349
1797268713.685923526   lookahead = 2000
1797268713.693937170   commits/sec = 4.35975e+08
1797268713.703935612   efficiency = 0.750972
1797268713.712927111 
1797268714.678088045 pdes::drain() status:
1797268714.686945062   gvt = 1.02305e+06
1797268714.695992925   lookahead = 2000
1797268714.704866460   commits/sec = 4.37948e+08
1797268714.712848362   efficiency = 0.753065
1797268714.719007184 
1797268715.192014922 pdes::drain() status:
1797268715.200951265   gvt = 1.19386e+06
1797268715.206983922   lookahead = 2000
1797268715.215943681   commits/sec = 4.39672e+08
1797268715.693985648   efficiency = 0.749666
1797268715.701929770 
1797268716.193996067 pdes::drain() status:
1797268716.199910509   gvt = 1.37157e+06
1797268716.207831319   lookahead = 2000
1797268716.215894517   commits/sec = 4.57156e+08
1797268716.223991933   efficiency = 0.749634
1797268716.231897354 
1797268717.195911372 pdes::drain() status:
1797268717.203907846   gvt = 1.53652e+06
1797268717.208905542   lookahead = 2000
1797268717.216675574   commits/sec = 4.25116e+08
1797268717.224641053   efficiency = 0.75636
1797268717.232638885 
1797268718.202005469 pdes::drain() status:
1797268718.209928474   gvt = 1.69706e+06
1797268718.217941363   lookahead = 2000
1797268718.229964030   commits/sec = 4.12062e+08
1797268718.242925337   efficiency = 0.751693
1797268718.249942419 
1797268719.206977978 pdes::drain() status:
1797268719.214947223   gvt = 1.87042e+06
1797268719.226982702   lookahead = 2000
1797268719.234935994   commits/sec = 4.46349e+08
1797268719.242799367   efficiency = 0.735357
1797268719.250826399 
1797268720.209961853 pdes::drain() status:
1797268720.217399802   gvt = 2.04193e+06
1797268720.221374413   lookahead = 2000
1797268720.224958019   commits/sec = 4.43001e+08
1797268720.228784866   efficiency = 0.757125
1797268720.232740347 
1797268720.706112282 Committed events.........5287195602
1797268720.709814360 Executed events..........7101242345
1797268720.714269037 Rolled-back events.......1814046743
1797268720.718118133 Efficiency...............0.744545 (committed / executed)
1797268720.722058989 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268720.725952997 Dropped at end time......2580480
1797268720.730402207 Wall time................12.063332 s (max over ranks, drain only)
1797268720.734405167 Committed events/s.......4.382865e+08
1797268720.738417607 Deterministic............0 (engine's subtime-tie flag)
1797268720.742377793 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2992
1797268720.746079526 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7101242345 rolled_back=1814046743 efficiency=0.744545 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.063332 committed_per_s=4.382865e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2992 deterministic=0
