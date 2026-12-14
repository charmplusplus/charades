1797268674.674904394 # 2026-12-14 11:17:53 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268674.682885887 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268674.690890834 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r12 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268674.698915093 ========================================
1797268674.706912269 Devastator Gaussian PHOLD (Charades-compatible)
1797268674.714909223    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268674.722876826    Total LPs..............172032 (128 per rank)
1797268674.730866628    Start events...........15
1797268674.738898591    Lookahead..............100
1797268674.743909476    Mean (total)...........1000
1797268674.748707502    Remote.................1
1797268674.753752729    End time...............2048000
1797268674.761910640    RNG....................clcg4 (Charades/ROSS streams)
1797268674.766997374    Window.................static deva_static_look_dt=2000
1797268674.772939797 ========================================
1797268675.680969448 pdes::drain() status:
1797268675.692906853   gvt = 163981
1797268675.700922585   lookahead = 2000
1797268675.711928480   commits/sec = 4.19675e+08
1797268675.723842326   efficiency = 0.69609
1797268675.728721365 
1797268676.684904618 pdes::drain() status:
1797268676.694878968   gvt = 338092
1797268676.699982687   lookahead = 2000
1797268676.712022230   commits/sec = 4.47952e+08
1797268676.720894614   efficiency = 0.735666
1797268676.728927246 
1797268677.687035655 pdes::drain() status:
1797268677.695955192   gvt = 515538
1797268677.707966616   lookahead = 2000
1797268677.719961413   commits/sec = 4.57423e+08
1797268677.731969228   efficiency = 0.756986
1797268677.742973359 
1797268678.685990914 pdes::drain() status:
1797268678.697972116   gvt = 687755
1797268678.707980722   lookahead = 2000
1797268678.719969301   commits/sec = 4.44054e+08
1797268678.730951350   efficiency = 0.736493
1797268678.742946438 
1797268679.690997769 pdes::drain() status:
1797268679.702987253   gvt = 862305
1797268679.713034982   lookahead = 2000
1797268679.718928133   commits/sec = 4.50343e+08
1797268679.726983499   efficiency = 0.749789
1797268679.738961296 
1797268680.699973569 pdes::drain() status:
1797268680.711984177   gvt = 1.00656e+06
1797268680.724004906   lookahead = 2000
1797268680.736036682   commits/sec = 3.70892e+08
1797268680.744977317   efficiency = 0.74271
1797268680.756944494 
1797268681.697136671 pdes::drain() status:
1797268681.705974745   gvt = 1.17612e+06
1797268681.717914235   lookahead = 2000
1797268681.726023258   commits/sec = 4.37628e+08
1797268681.734953697   efficiency = 0.753467
1797268681.746990498 
1797268682.700089695 pdes::drain() status:
1797268682.708983262   gvt = 1.34878e+06
1797268682.720943798   lookahead = 2000
1797268682.732950199   commits/sec = 4.44145e+08
1797268682.744981780   efficiency = 0.741586
1797268682.756945251 
1797268683.700942765 pdes::drain() status:
1797268683.714995787   gvt = 1.52265e+06
1797268683.726964656   lookahead = 2000
1797268683.738947993   commits/sec = 4.48415e+08
1797268683.750961740   efficiency = 0.75088
1797268683.762969306 
1797268684.708964687 pdes::drain() status:
1797268684.720934974   gvt = 1.69728e+06
1797268684.732984730   lookahead = 2000
1797268684.744980424   commits/sec = 4.49854e+08
1797268684.756969800   efficiency = 0.757053
1797268684.768995919 
1797268685.710980824 pdes::drain() status:
1797268685.722996823   gvt = 1.87107e+06
1797268685.735016239   lookahead = 2000
1797268685.744000007   commits/sec = 4.48344e+08
1797268685.756002259   efficiency = 0.747522
1797268685.768022558 
1797268686.710577617 pdes::drain() status:
1797268686.714618998   gvt = 2.04616e+06
1797268686.718351090   lookahead = 2000
1797268686.722088788   commits/sec = 4.50632e+08
1797268686.725840719   efficiency = 0.750528
1797268686.729910188 
1797268686.733797253 Committed events.........5287195602
1797268686.737792403 Executed events..........7109702615
1797268686.742077525 Rolled-back events.......1822507013
1797268686.746071397 Efficiency...............0.743659 (committed / executed)
1797268686.749866495 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268686.753570566 Dropped at end time......2580480
1797268686.757207578 Wall time................12.029643 s (max over ranks, drain only)
1797268686.760905383 Committed events/s.......4.395139e+08
1797268686.764577929 Deterministic............0 (engine's subtime-tie flag)
1797268686.768595694 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2994
1797268686.774087654 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7109702615 rolled_back=1822507013 efficiency=0.743659 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.029643 committed_per_s=4.395139e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2994 deterministic=0
1797268688.712025771 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797268688.715639624 gasnet_exit(): ERROR: signal 11 received during exit... goodbye.  [in gasnetc_ofi_exit()]
1797268688.719365084 [2026-12-14T11:18:08.517] error: *** STEP 3829001.25 ON c479-092 CANCELLED AT 2026-12-14T11:18:08 DUE TO TASK FAILURE ***
1797268688.722906786 *** Caught a signal (proc 0): SIGTERM(15)
1797268688.726466882 *** Caught a signal (proc 6): SIGTERM(15)
1797268688.730174332 *** Caught a signal (proc 12): SIGTERM(15)
1797268688.733711726 *** Caught a signal (proc 18): SIGTERM(15)
1797268688.737615460 *** Caught a signal (proc 42): SIGTERM(15)
1797268688.741752708 *** Caught a signal (proc 24): SIGTERM(15)
1797268688.745755239 *** Caught a signal (proc 36): SIGTERM(15)
1797268688.749690148 *** Caught a signal (proc 48): SIGTERM(15)
1797268688.753332601 *** Caught a signal (proc 40): SIGTERM(15)
1797268688.757271535 *** Caught a signal (proc 72): SIGTERM(15)
1797268688.761093654 *** Caught a signal (proc 30): SIGTERM(15)
1797268688.765019256 *** Caught a signal (proc 78): SIGTERM(15)
1797268688.768934500 *** Caught a signal (proc 96): SIGTERM(15)
1797268688.772560396 *** Caught a signal (proc 90): SIGTERM(15)
1797268688.776763959 *** Caught a signal (proc 84): SIGTERM(15)
1797268688.780653352 *** Caught a signal (proc 132): SIGTERM(15)
1797268688.786636896 *** Caught a signal (proc 66): SIGTERM(15)
1797268688.791123189 *** Caught a signal (proc 102): SIGTERM(15)
1797268688.795158868 *** Caught a signal (proc 121): SIGTERM(15)
1797268688.799169540 *** Caught a signal (proc 122): SIGTERM(15)
1797268688.803645384 *** Caught a signal (proc 123): SIGTERM(15)
1797268688.807741736 *** Caught a signal (proc 3): SIGTERM(15)
1797268688.811443799 *** Caught a signal (proc 138): SIGTERM(15)
1797268688.816030572 *** Caught a signal (proc 4): SIGTERM(15)
1797268688.819809410 *** Caught a signal (proc 156): SIGTERM(15)
1797268688.823721198 *** Caught a signal (proc 114): SIGTERM(15)
1797268688.827447876 *** Caught a signal (proc 150): SIGTERM(15)
1797268688.831013127 *** Caught a signal (proc 83): SIGTERM(15)
1797268688.834887382 *** Caught a signal (proc 168): SIGTERM(15)
1797268688.838821415 *** Caught a signal (proc 174): SIGTERM(15)
1797268688.842370405 *** Caught a signal (proc 180): SIGTERM(15)
1797268688.846002878 *** Caught a signal (proc 60): SIGTERM(15)
1797268688.850025867 *** Caught a signal (proc 61): SIGTERM(15)
1797268688.854528475 *** Caught a signal (proc 164): SIGTERM(15)
1797268688.858870320 *** Caught a signal (proc 62): SIGTERM(15)
1797268688.862627635 *** Caught a signal (proc 65): SIGTERM(15)
1797268688.866445468 srun: error: c506-082: task 162: Exited with exit code 1
1797268688.870151482 srun: Terminating StepId=3829001.25
1797268688.873940879 srun: error: c506-101: task 186: Exited with exit code 1
