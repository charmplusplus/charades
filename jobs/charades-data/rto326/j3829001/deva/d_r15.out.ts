1797268768.463161021 # 2026-12-14 11:19:27 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268768.467742828 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268768.472298837 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r15 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268768.477141344 ========================================
1797268768.482549263 Devastator Gaussian PHOLD (Charades-compatible)
1797268768.486994572    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268768.490852470    Total LPs..............172032 (128 per rank)
1797268768.494709726    Start events...........15
1797268768.498876356    Lookahead..............100
1797268768.503620159    Mean (total)...........1000
1797268768.511851374    Remote.................1
1797268768.519899469    End time...............2048000
1797268768.527884473    RNG....................clcg4 (Charades/ROSS streams)
1797268768.538956748    Window.................static deva_static_look_dt=2000
1797268768.551531515 ========================================
1797268769.471973409 pdes::drain() status:
1797268769.483942042   gvt = 152393
1797268769.495942135   lookahead = 2000
1797268769.505983855   commits/sec = 3.9135e+08
1797268769.517967608   efficiency = 0.677387
1797268769.529931619 
1797268770.475935759 pdes::drain() status:
1797268770.487926516   gvt = 335257
1797268770.499897192   lookahead = 2000
1797268770.507880769   commits/sec = 4.71694e+08
1797268770.515847402   efficiency = 0.74888
1797268770.526003420 
1797268771.474078532 pdes::drain() status:
1797268771.483034456   gvt = 509306
1797268771.491003423   lookahead = 2000
1797268771.498982583   commits/sec = 4.4894e+08
1797268771.511084331   efficiency = 0.759672
1797268771.522040655 
1797268772.481831721 pdes::drain() status:
1797268772.490005754   gvt = 680663
1797268772.497930441   lookahead = 2000
1797268772.506974572   commits/sec = 4.40581e+08
1797268772.514996283   efficiency = 0.743449
1797268772.524950237 
1797268773.477841681 pdes::drain() status:
1797268773.485912751   gvt = 758503
1797268773.493927448   lookahead = 2000
1797268773.502902840   commits/sec = 1.98873e+08
1797268773.507930855   efficiency = 0.736997
1797268773.516891031 
1797268774.481977305 pdes::drain() status:
1797268774.490984291   gvt = 921167
1797268774.500921991   lookahead = 2000
1797268774.508935755   commits/sec = 4.18996e+08
1797268774.516909036   efficiency = 0.736005
1797268774.524981342 
1797268775.491986043 pdes::drain() status:
1797268775.499624456   gvt = 1.08626e+06
1797268775.504954040   lookahead = 2000
1797268775.512931272   commits/sec = 4.26053e+08
1797268775.520924420   efficiency = 0.727364
1797268775.528930760 
1797268776.495033481 pdes::drain() status:
1797268776.503957643   gvt = 1.2605e+06
1797268776.513942393   lookahead = 2000
1797268776.523949674   commits/sec = 4.48656e+08
1797268776.533967979   efficiency = 0.753054
1797268776.540913594 
1797268777.501869134 pdes::drain() status:
1797268777.510637297   gvt = 1.43006e+06
1797268777.518932162   lookahead = 2000
1797268777.530950775   commits/sec = 4.36756e+08
1797268777.540977186   efficiency = 0.752074
1797268777.545907438 
1797268778.500920887 pdes::drain() status:
1797268778.508892246   gvt = 1.60118e+06
1797268778.516740280   lookahead = 2000
1797268778.524726259   commits/sec = 4.4106e+08
1797268778.529658080   efficiency = 0.742151
1797268778.537890537 
1797268779.500990636 pdes::drain() status:
1797268779.512041831   gvt = 1.76997e+06
1797268779.520964596   lookahead = 2000
1797268779.529955068   commits/sec = 4.33779e+08
1797268779.538925357   efficiency = 0.750301
1797268779.548978218 
1797268780.507981468 pdes::drain() status:
1797268780.516958318   gvt = 1.94056e+06
1797268780.528948685   lookahead = 2000
1797268780.537569571   commits/sec = 4.38547e+08
1797268780.545957537   efficiency = 0.754683
1797268780.555985730 
1797268781.506936550 Committed events.........5287195602
1797268781.511959807 Executed events..........7132533173
1797268781.521270895 Rolled-back events.......1845337571
1797268781.526798930 Efficiency...............0.741279 (committed / executed)
1797268781.534170365 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268781.538166226 Dropped at end time......2580480
1797268781.544118737 Wall time................12.652671 s (max over ranks, drain only)
1797268781.550079859 Committed events/s.......4.178719e+08
1797268781.553900770 Deterministic............0 (engine's subtime-tie flag)
1797268781.557438904 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3000
1797268781.561247158 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7132533173 rolled_back=1845337571 efficiency=0.741279 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.652671 committed_per_s=4.178719e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3000 deterministic=0
