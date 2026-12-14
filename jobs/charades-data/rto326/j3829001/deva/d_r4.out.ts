1797268346.637886151 # 2026-12-14 11:12:25 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268346.645839900 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268346.653897161 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r4 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268346.661853385 ========================================
1797268346.669878494 Devastator Gaussian PHOLD (Charades-compatible)
1797268346.677852737    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268346.685876214    Total LPs..............172032 (128 per rank)
1797268346.693926634    Start events...........15
1797268346.703697480    Lookahead..............100
1797268346.711825427    Mean (total)...........1000
1797268346.716779719    Remote.................1
1797268346.721770646    End time...............2048000
1797268346.729826649    RNG....................clcg4 (Charades/ROSS streams)
1797268346.737920271    Window.................static deva_static_look_dt=2000
1797268346.745498754 ========================================
1797268347.644883721 pdes::drain() status:
1797268347.651832566   gvt = 161473
1797268347.659790870   lookahead = 2000
1797268347.664727526   commits/sec = 4.09219e+08
1797268347.672548713   efficiency = 0.676756
1797268347.680829005 
1797268348.645889306 pdes::drain() status:
1797268348.653861019   gvt = 334401
1797268348.662510468   lookahead = 2000
1797268348.670898093   commits/sec = 4.45544e+08
1797268348.678837763   efficiency = 0.73938
1797268348.685014106 
1797268349.644925908 pdes::drain() status:
1797268349.656940624   gvt = 510552
1797268349.668900245   lookahead = 2000
1797268349.676873992   commits/sec = 4.53734e+08
1797268349.685887364   efficiency = 0.754264
1797268349.693880447 
1797268350.648910841 pdes::drain() status:
1797268350.653791203   gvt = 684973
1797268350.663570536   lookahead = 2000
1797268350.671936554   commits/sec = 4.50103e+08
1797268350.680920546   efficiency = 0.750423
1797268350.688897797 
1797268351.650960062 pdes::drain() status:
1797268351.658869940   gvt = 852055
1797268351.666897645   lookahead = 2000
1797268351.674909099   commits/sec = 4.31346e+08
1797268351.679736188   efficiency = 0.738163
1797268351.687877939 
1797268352.653285875 pdes::drain() status:
1797268352.660908196   gvt = 1.02139e+06
1797268352.670920393   lookahead = 2000
1797268352.677892398   commits/sec = 4.37148e+08
1797268352.686890377   efficiency = 0.754796
1797268352.694883768 
1797268353.659928166 pdes::drain() status:
1797268353.667889702   gvt = 1.19712e+06
1797268353.675876509   lookahead = 2000
1797268353.683325833   commits/sec = 4.52224e+08
1797268353.690671465   efficiency = 0.754792
1797268353.698665472 
1797268354.660960308 pdes::drain() status:
1797268354.668903859   gvt = 1.36507e+06
1797268354.676885230   lookahead = 2000
1797268354.686919531   commits/sec = 4.33015e+08
1797268354.694888231   efficiency = 0.744604
1797268354.702892915 
1797268355.664950447 pdes::drain() status:
1797268355.672884417   gvt = 1.54131e+06
1797268355.679855249   lookahead = 2000
1797268355.687646419   commits/sec = 4.54123e+08
1797268355.692824285   efficiency = 0.751612
1797268355.700883889 
1797268356.667952936 pdes::drain() status:
1797268356.675929383   gvt = 1.70897e+06
1797268356.683987098   lookahead = 2000
1797268356.690724801   commits/sec = 4.3221e+08
1797268356.698911707   efficiency = 0.747193
1797268356.709922040 
1797268357.664903184 pdes::drain() status:
1797268357.669852130   gvt = 1.88404e+06
1797268357.677908414   lookahead = 2000
1797268357.682836481   commits/sec = 4.51626e+08
1797268357.690900564   efficiency = 0.747797
1797268357.695747664 
1797268358.666339820 Committed events.........5287195602
1797268358.670327916 Executed events..........7114338794
1797268358.674036389 Rolled-back events.......1827143192
1797268358.677508045 Efficiency...............0.743175 (committed / executed)
1797268358.680953902 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268358.684879540 Dropped at end time......2580480
1797268358.688861396 Wall time................11.955104 s (max over ranks, drain only)
1797268358.692332291 Committed events/s.......4.422542e+08
1797268358.695998549 Deterministic............0 (engine's subtime-tie flag)
1797268358.699784233 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2991
1797268358.703545271 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7114338794 rolled_back=1827143192 efficiency=0.743175 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.955104 committed_per_s=4.422542e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2991 deterministic=0
