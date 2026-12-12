1797104177.800232837 # 2026-12-12 13:36:16 job 3821720 on c476-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797104177.809143686 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797104177.821169240 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r8 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797104177.833165141 ========================================
1797104177.842253862 Devastator Gaussian PHOLD (Charades-compatible)
1797104177.849148570    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797104177.861186114    Total LPs..............172032 (128 per rank)
1797104177.875226433    Start events...........15
1797104177.880033590    Lookahead..............100
1797104177.884548522    Mean (total)...........1000
1797104177.890094018    Remote.................1
1797104177.898032075    End time...............2048000
1797104177.905002359    RNG....................clcg4 (Charades/ROSS streams)
1797104177.911027985    Window.................static deva_static_look_dt=2000
1797104177.919193713 ========================================
1797104178.808191092 pdes::drain() status:
1797104178.820137231   gvt = 123816
1797104178.832035761   lookahead = 2000
1797104178.839996451   commits/sec = 3.18208e+08
1797104178.848122105   efficiency = 0.639816
1797104178.859873181 
1797104179.810953152 pdes::drain() status:
1797104179.817252825   gvt = 257133
1797104179.826621423   lookahead = 2000
1797104179.838058611   commits/sec = 3.41927e+08
1797104179.846180350   efficiency = 0.701732
1797104179.861231644 
1797104180.816227005 pdes::drain() status:
1797104180.826168026   gvt = 362063
1797104180.837875743   lookahead = 2000
1797104180.846012146   commits/sec = 2.72039e+08
1797104180.854230719   efficiency = 0.696135
1797104180.861186541 
1797104181.823263053 pdes::drain() status:
1797104181.832189048   gvt = 491751
1797104181.844190063   lookahead = 2000
1797104181.856280843   commits/sec = 3.33636e+08
1797104181.865204379   efficiency = 0.681415
1797104181.877144163 
1797104182.829309237 pdes::drain() status:
1797104182.838021583   gvt = 623391
1797104182.846027662   lookahead = 2000
1797104182.855935245   commits/sec = 3.38648e+08
1797104182.864506034   efficiency = 0.685986
1797104182.873052119 
1797104183.832136438 pdes::drain() status:
1797104183.843998327   gvt = 744949
1797104183.851986996   lookahead = 2000
1797104183.856987510   commits/sec = 3.12443e+08
1797104183.864956726   efficiency = 0.699413
1797104183.872745796 
1797104184.843155542 pdes::drain() status:
1797104184.852082209   gvt = 862231
1797104184.858182482   lookahead = 2000
1797104184.867983490   commits/sec = 3.02757e+08
1797104184.874049013   efficiency = 0.709724
1797104184.879311411 
1797104185.844215000 pdes::drain() status:
1797104185.853230648   gvt = 984388
1797104185.862249945   lookahead = 2000
1797104185.871259906   commits/sec = 3.12831e+08
1797104185.880217496   efficiency = 0.702996
1797104185.889656287 
1797104186.852236866 pdes::drain() status:
1797104186.863193847   gvt = 1.10862e+06
1797104186.874691104   lookahead = 2000
1797104186.883130474   commits/sec = 3.202e+08
1797104186.892196410   efficiency = 0.673336
1797104186.904843829 
1797104187.855087773 pdes::drain() status:
1797104187.862867504   gvt = 1.23601e+06
1797104187.870802081   lookahead = 2000
1797104187.878970823   commits/sec = 3.29685e+08
1797104187.886996242   efficiency = 0.699185
1797104187.895010966 
1797104188.858329111 pdes::drain() status:
1797104188.867289281   gvt = 1.36121e+06
1797104188.876178239   lookahead = 2000
1797104188.888106728   commits/sec = 3.21458e+08
1797104188.894139880   efficiency = 0.671934
1797104188.905891091 
1797104189.857249842 pdes::drain() status:
1797104189.868085246   gvt = 1.49267e+06
1797104189.878068864   lookahead = 2000
1797104189.886254123   commits/sec = 3.38222e+08
1797104189.895259886   efficiency = 0.69912
1797104189.905223521 
1797104190.859213423 pdes::drain() status:
1797104190.868305046   gvt = 1.61392e+06
1797104190.877229870   lookahead = 2000
1797104190.889208295   commits/sec = 3.12835e+08
1797104190.898305762   efficiency = 0.70033
1797104190.907247244 
1797104191.865153413 pdes::drain() status:
1797104191.877031424   gvt = 1.74348e+06
1797104191.881978080   lookahead = 2000
1797104191.889953675   commits/sec = 3.34302e+08
1797104191.896524929   efficiency = 0.704356
1797104191.904996183 
1797104192.870250826 pdes::drain() status:
1797104192.879285436   gvt = 1.85303e+06
1797104192.889228367   lookahead = 2000
1797104192.898307576   commits/sec = 2.80786e+08
1797104192.906252094   efficiency = 0.680193
1797104192.914090513 
1797104193.885229820 pdes::drain() status:
1797104193.894190857   gvt = 1.96949e+06
1797104193.903177307   lookahead = 2000
1797104193.912206072   commits/sec = 3.01083e+08
1797104193.920084029   efficiency = 0.71035
1797104193.928076889 
1797104194.388889423 Committed events.........5287195602
1797104194.392972515 Executed events..........7683992139
1797104194.397077503 Rolled-back events.......2396796537
1797104194.401084432 Efficiency...............0.688079 (committed / executed)
1797104194.405132566 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797104194.409205219 Dropped at end time......2580480
1797104194.413184105 Wall time................16.682023 s (max over ranks, drain only)
1797104194.417362465 Committed events/s.......3.169397e+08
1797104194.421895268 Deterministic............0 (engine's subtime-tie flag)
1797104194.426107515 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3161
1797104194.430877560 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7683992139 rolled_back=2396796537 efficiency=0.688079 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=16.682023 committed_per_s=3.169397e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3161 deterministic=0
1797104196.386742074 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797104196.390804497 [2026-12-12T13:36:36.263] error: *** STEP 3821720.13 ON c476-092 CANCELLED AT 2026-12-12T13:36:36 DUE TO TASK FAILURE ***
1797104196.396776812 *** Caught a signal (proc 4): SIGTERM(15)
1797104196.400931015 *** Caught a signal (proc 12): SIGTERM(15)
1797104196.405096436 *** Caught a signal (proc 14): SIGTERM(15)
1797104196.408965652 *** Caught a signal (proc 15): SIGTERM(15)
1797104196.413029006 *** Caught a signal (proc 20): SIGTERM(15)
1797104196.416836757 *** Caught a signal (proc 16): SIGTERM(15)
1797104196.422548124 *** Caught a signal (proc 17): SIGTERM(15)
1797104196.426263964 *** Caught a signal (proc 22): SIGTERM(15)
1797104196.431179183 *** Caught a signal (proc 7): SIGTERM(15)
1797104196.435386371 *** Caught a signal (proc 23): SIGTERM(15)
1797104196.440127374 *** Caught a signal (proc 9): SIGTERM(15)
1797104196.446139911 *** Caught a signal (proc 18): SIGTERM(15)
1797104196.450043026 *** Caught a signal (proc 50): SIGTERM(15)
1797104196.455943044 *** Caught a signal (proc 10): SIGTERM(15)
1797104196.460127197 *** Caught a signal (proc 3): SIGTERM(15)
1797104196.464086330 *** Caught a signal (proc 21): SIGTERM(15)
1797104196.468190711 *** Caught a signal (proc 11): SIGTERM(15)
1797104196.472214064 *** Caught a signal (proc 54): SIGTERM(15)
1797104196.479039709 *** Caught a signal (proc 42): SIGTERM(15)
1797104196.484596414 *** Caught a signal (proc 24): SIGTERM(15)
1797104196.489130543 *** Caught a signal (proc 36): SIGTERM(15)
1797104196.495999129 *** Caught a signal (proc 25): SIGTERM(15)
1797104196.502440673 *** Caught a signal (proc 59): SIGTERM(15)
1797104196.508582568 *** Caught a signal (proc 28): SIGTERM(15)
1797104196.512541285 *** Caught a signal (proc 93): SIGTERM(15)
1797104196.518070576 *** Caught a signal (proc 52): SIGTERM(15)
1797104196.523708911 *** Caught a signal (proc 40): SIGTERM(15)
1797104196.529603401 *** Caught a signal (proc 95): SIGTERM(15)
1797104196.533532094 *** Caught a signal (proc 48): SIGTERM(15)
1797104196.538191795 *** Caught a signal (proc 2): SIGTERM(15)
1797104196.544320122 *** Caught a signal (proc 60): SIGTERM(15)
1797104196.548233614 *** Caught a signal (proc 38): SIGTERM(15)
1797104196.553352316 *** Caught a signal (proc 76): SIGTERM(15)
1797104196.559788640 *** Caught a signal (proc 51): SIGTERM(15)
1797104196.566207162 *** Caught a signal (proc 53): SIGTERM(15)
1797104196.570314120 *** Caught a signal (proc 72): SIGTERM(15)
1797104196.574419990 *** Caught a signal (proc 77): SIGTERM(15)
1797104196.581215989 *** Caught a signal (proc 75): SIGTERM(15)
1797104196.587408141 *** Caught a signal (proc 26): SIGTERM(15)
1797104196.591324665 *** Caught a signal (proc 30): SIGTERM(15)
1797104196.596097840 *** Caught a signal (proc 97): SIGTERM(15)
1797104196.599878243 *** Caught a signal (proc 34): SIGTERM(15)
1797104196.604906203 *** Caught a signal (proc 137): SIGTERM(15)
1797104196.608677249 *** Caught a signal (proc 96): SIGTERM(15)
1797104196.615493740 *** Caught a signal (proc 108): SIGTERM(15)
1797104196.619598998 *** Caught a signal (proc 144): SIGTERM(15)
1797104196.623623714 *** Caught a signal (proc 132): SIGTERM(15)
1797104196.627370396 *** Caught a signal (proc 100): SIGTERM(15)
1797104196.632442274 *** Caught a signal (proc 113): SIGTERM(15)
1797104196.636570953 *** Caught a signal (proc 134): SIGTERM(15)
1797104196.640604488 *** Caught a signal (proc 6): SIGTERM(15)
1797104196.644425601 *** Caught a signal (proc 174): SIGTERM(15)
1797104196.649356283 *** Caught a signal (proc 175): SIGTERM(15)
1797104196.653301391 *** Caught a signal (proc 123): SIGTERM(15)
1797104196.657130637 *** Caught a signal (proc 176): SIGTERM(15)
1797104196.660758741 *** Caught a signal (proc 124): SIGTERM(15)
1797104196.664640839 *** Caught a signal (proc 177): SIGTERM(15)
1797104196.668485211 *** Caught a signal (proc 102): SIGTERM(15)
1797104196.673803359 *** Caught a signal (proc 118): SIGTERM(15)
1797104196.679803495 *** Caught a signal (proc 126): SIGTERM(15)
1797104196.683609289 *** Caught a signal (proc 104): SIGTERM(15)
1797104196.687580860 *** Caught a signal (proc 158): SIGTERM(15)
1797104196.691530014 *** Caught a signal (proc 183): SIGTERM(15)
1797104196.695793114 *** Caught a signal (proc 127): SIGTERM(15)
1797104196.702275334 *** Caught a signal (proc 119): SIGTERM(15)
1797104196.706020178 *** Caught a signal (proc 157): SIGTERM(15)
1797104196.710735852 *** Caught a signal (proc 55): SIGTERM(15)
1797104196.714614043 *** Caught a signal (proc 86): SIGTERM(15)
1797104196.718519380 *** Caught a signal (proc 128): SIGTERM(15)
1797104196.724019785 *** Caught a signal (proc 156): SIGTERM(15)
1797104196.729542371 *** Caught a signal (proc 188): SIGTERM(15)
1797104196.734672145 *** Caught a signal (proc 56): SIGTERM(15)
1797104196.744103488 *** Caught a signal (proc 78): SIGTERM(15)
1797104196.749487840 *** Caught a signal (proc 182): SIGTERM(15)
1797104196.755591198 *** Caught a signal (proc 191): SIGTERM(15)
1797104196.759584891 *** Caught a signal (proc 122): SIGTERM(15)
1797104196.764379120 *** Caught a signal (proc 85): SIGTERM(15)
1797104196.768066929 *** Caught a signal (proc 79): SIGTERM(15)
1797104196.773594100 *** Caught a signal (proc 180): SIGTERM(15)
1797104196.780002054 *** Caught a signal (proc 162): SIGTERM(15)
1797104196.784479577 *** Caught a signal (proc 82): SIGTERM(15)
1797104196.789187539 *** Caught a signal (proc 83): SIGTERM(15)
1797104196.793250527 *** Caught a signal (proc 89): SIGTERM(15)
1797104196.797688900 *** Caught a signal (proc 0): SIGTERM(15)
1797104196.803683449 *** Caught a signal (proc 1): SIGTERM(15)
1797104196.811520102 *** Caught a signal (proc 152): SIGTERM(15)
1797104196.815990652 *** Caught a signal (proc 168): SIGTERM(15)
1797104196.820354353 *** Caught a signal (proc 103): SIGTERM(15)
1797104196.825988803 *** Caught a signal (proc 150): SIGTERM(15)
1797104196.830066553 *** Caught a signal (proc 169): SIGTERM(15)
1797104196.836090537 *** Caught a signal (proc 153): SIGTERM(15)
1797104196.840099982 *** Caught a signal (proc 171): SIGTERM(15)
1797104196.845375293 *** Caught a signal (proc 154): SIGTERM(15)
1797104196.849285555 *** Caught a signal (proc 172): SIGTERM(15)
1797104196.853203341 *** Caught a signal (proc 173): SIGTERM(15)
1797104196.857189456 *** Caught a signal (proc 107): SIGTERM(15)
1797104196.861164352 *** Caught a signal (proc 105): SIGTERM(15)
1797104196.867306440 *** Caught a signal (proc 106): SIGTERM(15)
1797104196.871179500 *** Caught a signal (proc 159): SIGTERM(15)
1797104196.875700408 *** Caught a signal (proc 186): SIGTERM(15)
1797104196.882435425 *** Caught a signal (proc 138): SIGTERM(15)
1797104196.886341386 *** Caught a signal (proc 140): SIGTERM(15)
1797104196.890109846 *** Caught a signal (proc 121): SIGTERM(15)
1797104196.896090505 *** Caught a signal (proc 141): SIGTERM(15)
1797104196.900811530 *** Caught a signal (proc 142): SIGTERM(15)
1797104196.904796101 c502-071.stampede3.tacc.utexas.edu.628861Received eager message(s) ptype=0x1 opcode=0xc9 from an unknown process (err=49)
1797104196.908846177 *** Caught a signal (proc 143): SIGTERM(15)
1797104196.912558603 *** Caught a signal (proc 120): SIGTERM(15)
1797104196.916486344 *** Caught a signal (proc 178): SIGTERM(15)
1797104196.920261045 *** Caught a signal (proc 114): SIGTERM(15)
1797104196.924256796 *** Caught a signal (proc 115): SIGTERM(15)
1797104196.928116236 *** Caught a signal (proc 116): SIGTERM(15)
1797104196.932275482 *** Caught a signal (proc 84): SIGTERM(15)
1797104196.936030433 *** Caught a signal (proc 66): SIGTERM(15)
1797104196.939724584 *** Caught a signal (proc 67): SIGTERM(15)
1797104196.943636335 *** Caught a signal (proc 68): SIGTERM(15)
1797104196.947403141 *** Caught a signal (proc 69): SIGTERM(15)
1797104196.951251311 *** Caught a signal (proc 165): SIGTERM(15)
1797104196.955218102 *** Caught a signal (proc 166): SIGTERM(15)
1797104196.959210257 *** Caught a signal (proc 167): SIGTERM(15)
1797104196.963265859 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797104196.966992131 *** Caught a signal (proc 131): SIGTERM(15)
1797104196.971029683 *** Caught a signal (proc 130): SIGTERM(15)
1797104196.974983569 *** Caught a signal (proc 81): SIGTERM(15)
1797104196.979008555 *** Caught a signal (proc 32): SIGTERM(15)
1797104196.983039455 *** Caught a signal (proc 31): SIGTERM(15)
1797104196.987051049 *** Caught a signal (proc 33): SIGTERM(15)
1797104196.991385267 *** Caught a signal (proc 111): SIGTERM(15)
1797104196.995208140 *** Caught a signal (proc 70): SIGTERM(15)
1797104196.999160577 srun: error: c496-073: task 90: Exited with exit code 1
1797104197.002922243 srun: Terminating StepId=3821720.13
1797104197.006600301 srun: error: c500-043: task 138: Exited with exit code 1
