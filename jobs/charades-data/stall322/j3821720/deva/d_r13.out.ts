1797104337.006206378 # 2026-12-12 13:38:56 job 3821720 on c476-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797104337.014982106 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797104337.023078510 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r13 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797104337.031098640 ========================================
1797104337.039134436 Devastator Gaussian PHOLD (Charades-compatible)
1797104337.051111767    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797104337.062184141    Total LPs..............172032 (128 per rank)
1797104337.071149442    Start events...........15
1797104337.083608313    Lookahead..............100
1797104337.092152970    Mean (total)...........1000
1797104337.104175249    Remote.................1
1797104337.116204474    End time...............2048000
1797104337.128155417    RNG....................clcg4 (Charades/ROSS streams)
1797104337.140167513    Window.................static deva_static_look_dt=2000
1797104337.152170302 ========================================
1797104338.011204584 pdes::drain() status:
1797104338.024573829   gvt = 131275
1797104338.034104067   lookahead = 2000
1797104338.042150168   commits/sec = 3.34419e+08
1797104338.058201801   efficiency = 0.646073
1797104338.068182213 
1797104339.012195502 pdes::drain() status:
1797104339.024278228   gvt = 274895
1797104339.031169753   lookahead = 2000
1797104339.043143201   commits/sec = 3.68759e+08
1797104339.055117598   efficiency = 0.711818
1797104339.067187650 
1797104340.017256758 pdes::drain() status:
1797104340.026181498   gvt = 407485
1797104340.038206639   lookahead = 2000
1797104340.049909821   commits/sec = 3.41779e+08
1797104340.057211360   efficiency = 0.708434
1797104340.066272720 
1797104341.024298986 pdes::drain() status:
1797104341.033234956   gvt = 539492
1797104341.043294247   lookahead = 2000
1797104341.052288946   commits/sec = 3.40621e+08
1797104341.061267391   efficiency = 0.684661
1797104341.071137150 
1797104342.026233027 pdes::drain() status:
1797104342.035130200   gvt = 669523
1797104342.047216527   lookahead = 2000
1797104342.056234364   commits/sec = 3.34285e+08
1797104342.065114032   efficiency = 0.693366
1797104342.069992654 
1797104343.031224268 pdes::drain() status:
1797104343.040248157   gvt = 798854
1797104343.047156698   lookahead = 2000
1797104343.059184454   commits/sec = 3.30755e+08
1797104343.070959637   efficiency = 0.665345
1797104343.079261825 
1797104344.035274684 pdes::drain() status:
1797104344.043080766   gvt = 930653
1797104344.053199416   lookahead = 2000
1797104344.062181776   commits/sec = 3.42289e+08
1797104344.071158357   efficiency = 0.710084
1797104344.080304936 
1797104345.040110104 pdes::drain() status:
1797104345.051230901   gvt = 1.05823e+06
1797104345.059722742   lookahead = 2000
1797104345.068049917   commits/sec = 3.28903e+08
1797104345.083161261   efficiency = 0.68724
1797104345.090965835 
1797104346.040261922 pdes::drain() status:
1797104346.049271383   gvt = 1.17716e+06
1797104346.059258738   lookahead = 2000
1797104346.068190924   commits/sec = 3.05175e+08
1797104346.080264014   efficiency = 0.669617
1797104346.089147419 
1797104347.043235986 pdes::drain() status:
1797104347.052302147   gvt = 1.30574e+06
1797104347.061181176   lookahead = 2000
1797104347.074629778   commits/sec = 3.32262e+08
1797104347.084236600   efficiency = 0.675824
1797104347.095280182 
1797104348.050207437 pdes::drain() status:
1797104348.057147103   gvt = 1.43186e+06
1797104348.069205043   lookahead = 2000
1797104348.080913093   commits/sec = 3.22956e+08
1797104348.089154206   efficiency = 0.643348
1797104348.101209820 
1797104349.049286400 pdes::drain() status:
1797104349.057940631   gvt = 1.56703e+06
1797104349.067260695   lookahead = 2000
1797104349.076159436   commits/sec = 3.4754e+08
1797104349.088194770   efficiency = 0.70227
1797104349.100214409 
1797104350.053283171 pdes::drain() status:
1797104350.062194160   gvt = 1.69428e+06
1797104350.074277132   lookahead = 2000
1797104350.081226438   commits/sec = 3.28199e+08
1797104350.090259938   efficiency = 0.676433
1797104350.099156131 
1797104351.059236936 pdes::drain() status:
1797104351.068282782   gvt = 1.81124e+06
1797104351.077221012   lookahead = 2000
1797104351.086171091   commits/sec = 2.98255e+08
1797104351.100183143   efficiency = 0.697358
1797104351.112315669 
1797104352.062151839 pdes::drain() status:
1797104352.075049514   gvt = 1.926e+06
1797104352.083197670   lookahead = 2000
1797104352.095273126   commits/sec = 2.96673e+08
1797104352.104267994   efficiency = 0.699223
1797104352.113220664 
1797104353.063053230 Committed events.........5287195602
1797104353.066981191 Executed events..........7715644550
1797104353.070879842 Rolled-back events.......2428448948
1797104353.074749888 Efficiency...............0.685257 (committed / executed)
1797104353.078593436 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797104353.082484105 Dropped at end time......2580480
1797104353.086252654 Wall time................15.998806 s (max over ranks, drain only)
1797104353.090125791 Committed events/s.......3.304744e+08
1797104353.094127470 Deterministic............0 (engine's subtime-tie flag)
1797104353.098065232 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 3175
1797104353.102228984 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7715644550 rolled_back=2428448948 efficiency=0.685257 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=15.998806 committed_per_s=3.304744e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=3175 deterministic=0
1797104355.064228296 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797104355.067954352 [2026-12-12T13:39:14.794] error: *** STEP 3821720.24 ON c476-092 CANCELLED AT 2026-12-12T13:39:14 DUE TO TASK FAILURE ***
1797104355.071613594 *** Caught a signal (proc 0): SIGTERM(15)
1797104355.075138798 *** Caught a signal (proc 24): SIGTERM(15)
1797104355.078978330 *** Caught a signal (proc 6): SIGTERM(15)
1797104355.082861102 *** Caught a signal (proc 2): SIGTERM(15)
1797104355.086521993 *** Caught a signal (proc 4): SIGTERM(15)
1797104355.090354098 *** Caught a signal (proc 12): SIGTERM(15)
1797104355.094163569 *** Caught a signal (proc 30): SIGTERM(15)
1797104355.097921664 *** Caught a signal (proc 3): SIGTERM(15)
1797104355.101545548 *** Caught a signal (proc 54): SIGTERM(15)
1797104355.105177832 *** Caught a signal (proc 13): SIGTERM(15)
1797104355.109018820 *** Caught a signal (proc 5): SIGTERM(15)
1797104355.112586465 *** Caught a signal (proc 55): SIGTERM(15)
1797104355.116159176 *** Caught a signal (proc 14): SIGTERM(15)
1797104355.120129899 *** Caught a signal (proc 56): SIGTERM(15)
1797104355.123678306 *** Caught a signal (proc 15): SIGTERM(15)
1797104355.128941855 *** Caught a signal (proc 42): SIGTERM(15)
1797104355.132759426 *** Caught a signal (proc 57): SIGTERM(15)
1797104355.136355855 *** Caught a signal (proc 48): SIGTERM(15)
1797104355.140159314 *** Caught a signal (proc 43): SIGTERM(15)
1797104355.144162723 *** Caught a signal (proc 58): SIGTERM(15)
1797104355.147695268 *** Caught a signal (proc 16): SIGTERM(15)
1797104355.151338873 *** Caught a signal (proc 44): SIGTERM(15)
1797104355.155188204 *** Caught a signal (proc 18): SIGTERM(15)
1797104355.159091241 *** Caught a signal (proc 45): SIGTERM(15)
1797104355.162726741 *** Caught a signal (proc 36): SIGTERM(15)
1797104355.166494522 *** Caught a signal (proc 78): SIGTERM(15)
1797104355.170224491 *** Caught a signal (proc 66): SIGTERM(15)
1797104355.174394042 *** Caught a signal (proc 52): SIGTERM(15)
1797104355.178109194 *** Caught a signal (proc 20): SIGTERM(15)
1797104355.182157974 *** Caught a signal (proc 46): SIGTERM(15)
1797104355.186214542 *** Caught a signal (proc 67): SIGTERM(15)
1797104355.189766521 *** Caught a signal (proc 53): SIGTERM(15)
1797104355.193675749 *** Caught a signal (proc 47): SIGTERM(15)
1797104355.197694643 *** Caught a signal (proc 37): SIGTERM(15)
1797104355.201605288 *** Caught a signal (proc 79): SIGTERM(15)
1797104355.205461032 *** Caught a signal (proc 84): SIGTERM(15)
1797104355.209074532 *** Caught a signal (proc 68): SIGTERM(15)
1797104355.212736927 *** Caught a signal (proc 51): SIGTERM(15)
1797104355.216363774 *** Caught a signal (proc 39): SIGTERM(15)
1797104355.219989805 *** Caught a signal (proc 80): SIGTERM(15)
1797104355.223563792 *** Caught a signal (proc 70): SIGTERM(15)
1797104355.227170106 *** Caught a signal (proc 38): SIGTERM(15)
1797104355.231103741 *** Caught a signal (proc 82): SIGTERM(15)
1797104355.234795486 *** Caught a signal (proc 72): SIGTERM(15)
1797104355.238547802 *** Caught a signal (proc 71): SIGTERM(15)
1797104355.242183746 *** Caught a signal (proc 96): SIGTERM(15)
1797104355.246098455 *** Caught a signal (proc 40): SIGTERM(15)
1797104355.249956785 *** Caught a signal (proc 83): SIGTERM(15)
1797104355.253748577 *** Caught a signal (proc 90): SIGTERM(15)
1797104355.257560686 *** Caught a signal (proc 91): SIGTERM(15)
1797104355.261671461 *** Caught a signal (proc 102): SIGTERM(15)
1797104355.265546787 *** Caught a signal (proc 93): SIGTERM(15)
1797104355.269299201 *** Caught a signal (proc 104): SIGTERM(15)
1797104355.272911233 *** Caught a signal (proc 94): SIGTERM(15)
1797104355.276753575 *** Caught a signal (proc 106): SIGTERM(15)
1797104355.280389004 *** Caught a signal (proc 95): SIGTERM(15)
1797104355.284233775 *** Caught a signal (proc 105): SIGTERM(15)
1797104355.287834635 *** Caught a signal (proc 114): SIGTERM(15)
1797104355.291324186 *** Caught a signal (proc 107): SIGTERM(15)
1797104355.295379618 *** Caught a signal (proc 115): SIGTERM(15)
1797104355.300704966 *** Caught a signal (proc 132): SIGTERM(15)
1797104355.304462513 *** Caught a signal (proc 116): SIGTERM(15)
1797104355.308026511 *** Caught a signal (proc 134): SIGTERM(15)
1797104355.311588025 *** Caught a signal (proc 126): SIGTERM(15)
1797104355.315183506 *** Caught a signal (proc 117): SIGTERM(15)
1797104355.319183782 *** Caught a signal (proc 120): SIGTERM(15)
1797104355.322819336 *** Caught a signal (proc 135): SIGTERM(15)
1797104355.326534097 *** Caught a signal (proc 118): SIGTERM(15)
1797104355.330149427 *** Caught a signal (proc 136): SIGTERM(15)
1797104355.333717514 *** Caught a signal (proc 144): SIGTERM(15)
1797104355.337262965 *** Caught a signal (proc 137): SIGTERM(15)
1797104355.340879993 *** Caught a signal (proc 146): SIGTERM(15)
1797104355.344508572 *** Caught a signal (proc 162): SIGTERM(15)
1797104355.348125641 *** Caught a signal (proc 150): SIGTERM(15)
1797104355.351790006 *** Caught a signal (proc 167): SIGTERM(15)
1797104355.355548117 *** Caught a signal (proc 182): SIGTERM(15)
1797104355.359151148 *** Caught a signal (proc 122): SIGTERM(15)
1797104355.363016798 *** Caught a signal (proc 163): SIGTERM(15)
1797104355.367080477 *** Caught a signal (proc 148): SIGTERM(15)
1797104355.371049318 *** Caught a signal (proc 108): SIGTERM(15)
1797104355.375103252 *** Caught a signal (proc 165): SIGTERM(15)
1797104355.379026309 *** Caught a signal (proc 183): SIGTERM(15)
1797104355.382860990 *** Caught a signal (proc 77): SIGTERM(15)
1797104355.386429978 *** Caught a signal (proc 110): SIGTERM(15)
1797104355.389975347 *** Caught a signal (proc 60): SIGTERM(15)
1797104355.394637450 *** Caught a signal (proc 164): SIGTERM(15)
1797104355.398516355 *** Caught a signal (proc 156): SIGTERM(15)
1797104355.402210508 *** Caught a signal (proc 111): SIGTERM(15)
1797104355.406707504 *** Caught a signal (proc 61): SIGTERM(15)
1797104355.410700352 *** Caught a signal (proc 166): SIGTERM(15)
1797104355.414779603 *** Caught a signal (proc 62): SIGTERM(15)
1797104355.418996778 *** Caught a signal (proc 174): SIGTERM(15)
1797104355.423205955 *** Caught a signal (proc 123): SIGTERM(15)
1797104355.426838249 *** Caught a signal (proc 142): SIGTERM(15)
1797104355.430656264 *** Caught a signal (proc 184): SIGTERM(15)
1797104355.434299324 *** Caught a signal (proc 168): SIGTERM(15)
1797104355.438211606 *** Caught a signal (proc 186): SIGTERM(15)
1797104355.442039405 *** Caught a signal (proc 41): SIGTERM(15)
1797104355.445683970 *** Caught a signal (proc 124): SIGTERM(15)
1797104355.449519328 *** Caught a signal (proc 161): SIGTERM(15)
1797104355.453166941 *** Caught a signal (proc 65): SIGTERM(15)
1797104355.456714292 *** Caught a signal (proc 64): SIGTERM(15)
1797104355.460316039 *** Caught a signal (proc 145): SIGTERM(15)
1797104355.464058062 *** Caught a signal (proc 147): SIGTERM(15)
1797104355.467616835 *** Caught a signal (proc 19): SIGTERM(15)
1797104355.471172081 *** Caught a signal (proc 23): SIGTERM(15)
1797104355.475014615 *** Caught a signal (proc 97): SIGTERM(15)
1797104355.478534425 *** Caught a signal (proc 98): SIGTERM(15)
1797104355.482332983 *** Caught a signal (proc 101): SIGTERM(15)
1797104355.486023548 *** Caught a signal (proc 157): SIGTERM(15)
1797104355.489795477 *** Caught a signal (proc 75): SIGTERM(15)
1797104355.493396703 *** Caught a signal (proc 185): SIGTERM(15)
1797104355.496924123 *** Caught a signal (proc 158): SIGTERM(15)
1797104355.500633467 *** Caught a signal (proc 140): SIGTERM(15)
1797104355.504200850 *** Caught a signal (proc 143): SIGTERM(15)
1797104355.507958595 *** Caught a signal (proc 138): SIGTERM(15)
1797104355.511751929 *** Caught a signal (proc 9): SIGTERM(15)
1797104355.515321343 *** Caught a signal (proc 178): SIGTERM(15)
1797104355.519005567 *** Caught a signal (proc 177): SIGTERM(15)
1797104355.522664819 *** Caught a signal (proc 179): SIGTERM(15)
1797104355.526344307 *** Caught a signal (proc 169): SIGTERM(15)
1797104355.529943582 *** Caught a signal (proc 172): SIGTERM(15)
1797104355.533492914 *** Caught a signal (proc 151): SIGTERM(15)
1797104355.538334350 *** Caught a signal (proc 153): SIGTERM(15)
1797104355.542370607 *** Caught a signal (proc 152): SIGTERM(15)
1797104355.546138984 *** Caught a signal (proc 155): SIGTERM(15)
1797104355.550059583 *** Caught a signal (proc 34): SIGTERM(15)
1797104355.554079027 *** Caught a signal (proc 121): SIGTERM(15)
1797104355.557624682 srun: error: c502-081: task 180: Exited with exit code 1
1797104355.561595068 srun: Terminating StepId=3821720.24
