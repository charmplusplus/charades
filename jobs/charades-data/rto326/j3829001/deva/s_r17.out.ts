1797268854.977931411 # 2026-12-14 11:20:53 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268854.989888194 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268854.997892946 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r17 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268855.008930841 ========================================
1797268855.020890843 Devastator Gaussian PHOLD (Charades-compatible)
1797268855.028922786    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268855.036924412    Total LPs..............172032 (128 per rank)
1797268855.044747961    Start events...........15
1797268855.052875666    Lookahead..............100
1797268855.058891884    Mean (total)...........1000
1797268855.068990527    Remote.................1
1797268855.076889792    End time...............2048000
1797268855.082858964    RNG....................clcg4 (Charades/ROSS streams)
1797268855.088841356    Window.................static deva_static_look_dt=2000
1797268855.096874361 ========================================
1797268855.980921486 pdes::drain() status:
1797268855.992926035   gvt = 169609
1797268856.004925886   lookahead = 2000
1797268856.016950545   commits/sec = 4.3431e+08
1797268856.028909452   efficiency = 0.709372
1797268856.035947217 
1797268856.987840626 pdes::drain() status:
1797268856.996060133   gvt = 340876
1797268857.004953220   lookahead = 2000
1797268857.016040628   commits/sec = 4.40867e+08
1797268857.024940324   efficiency = 0.722149
1797268857.036937467 
1797268857.991993419 pdes::drain() status:
1797268858.003745750   gvt = 518144
1797268858.011950582   lookahead = 2000
1797268858.023963491   commits/sec = 4.55885e+08
1797268858.035955505   efficiency = 0.755278
1797268858.047950329 
1797268858.994897568 pdes::drain() status:
1797268859.006429938   gvt = 684162
1797268859.018726513   lookahead = 2000
1797268859.028769309   commits/sec = 4.2302e+08
1797268859.036732137   efficiency = 0.747849
1797268859.044640118 
1797268859.997098060 pdes::drain() status:
1797268860.004017467   gvt = 815360
1797268860.010183891   lookahead = 2000
1797268860.016928919   commits/sec = 3.37152e+08
1797268860.027011901   efficiency = 0.757529
1797268860.038922828 
1797268861.001976244 pdes::drain() status:
1797268861.013982999   gvt = 991383
1797268861.025953208   lookahead = 2000
1797268861.036983712   commits/sec = 4.52702e+08
1797268861.048990167   efficiency = 0.758239
1797268861.060960765 
1797268862.005966906 pdes::drain() status:
1797268862.017003566   gvt = 1.15775e+06
1797268862.027025450   lookahead = 2000
1797268862.035946244   commits/sec = 4.28009e+08
1797268862.047959665   efficiency = 0.72876
1797268862.059972874 
1797268863.009974763 pdes::drain() status:
1797268863.021990619   gvt = 1.33286e+06
1797268863.033956640   lookahead = 2000
1797268863.045920053   commits/sec = 4.51933e+08
1797268863.057921145   efficiency = 0.758551
1797268863.065885037 
1797268864.017019929 pdes::drain() status:
1797268864.025622942   gvt = 1.5032e+06
1797268864.033946786   lookahead = 2000
1797268864.045979106   commits/sec = 4.39754e+08
1797268864.057990105   efficiency = 0.743027
1797268864.069953367 
1797268865.017029166 pdes::drain() status:
1797268865.025941045   gvt = 1.67609e+06
1797268865.037714093   lookahead = 2000
1797268865.044849176   commits/sec = 4.46788e+08
1797268865.050816359   efficiency = 0.754818
1797268865.058940796 
1797268866.020044877 pdes::drain() status:
1797268866.032003508   gvt = 1.85138e+06
1797268866.040964925   lookahead = 2000
1797268866.052966830   commits/sec = 4.51296e+08
1797268866.064974877   efficiency = 0.751392
1797268866.076944854 
1797268867.015996019 pdes::drain() status:
1797268867.019929234   gvt = 2.02618e+06
1797268867.023912323   lookahead = 2000
1797268867.028821071   commits/sec = 4.49691e+08
1797268867.032678371   efficiency = 0.748854
1797268867.036799225 
1797268867.040710521 Committed events.........5287195602
1797268867.044439664 Executed events..........7095388209
1797268867.048465293 Rolled-back events.......1808192607
1797268867.052911447 Efficiency...............0.745159 (committed / executed)
1797268867.056815567 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268867.060567125 Dropped at end time......2580480
1797268867.066384117 Wall time................12.169414 s (max over ranks, drain only)
1797268867.071221266 Committed events/s.......4.344659e+08
1797268867.074969682 Deterministic............0 (engine's subtime-tie flag)
1797268867.078791194 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2996
1797268867.083012977 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7095388209 rolled_back=1808192607 efficiency=0.745159 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.169414 committed_per_s=4.344659e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2996 deterministic=0
