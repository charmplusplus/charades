1797268840.412984302 # 2026-12-14 11:20:39 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268840.424941085 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268840.440033031 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r17 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268840.448989386 ========================================
1797268840.460918655 Devastator Gaussian PHOLD (Charades-compatible)
1797268840.468961621    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268840.485748674    Total LPs..............172032 (128 per rank)
1797268840.493864542    Start events...........15
1797268840.502960158    Lookahead..............100
1797268840.513981154    Mean (total)...........1000
1797268840.526006350    Remote.................1
1797268840.537744478    End time...............2048000
1797268840.548667990    RNG....................clcg4 (Charades/ROSS streams)
1797268840.556668395    Window.................static deva_static_look_dt=2000
1797268840.564983403 ========================================
1797268841.419760954 pdes::drain() status:
1797268841.426940066   gvt = 146923
1797268841.438973661   lookahead = 2000
1797268841.450993944   commits/sec = 3.76385e+08
1797268841.462998916   efficiency = 0.681421
1797268841.474980604 
1797268842.421034467 pdes::drain() status:
1797268842.430084949   gvt = 320460
1797268842.438949552   lookahead = 2000
1797268842.450993970   commits/sec = 4.47462e+08
1797268842.463036135   efficiency = 0.738431
1797268842.472029013 
1797268843.427111446 pdes::drain() status:
1797268843.435982911   gvt = 495376
1797268843.448010886   lookahead = 2000
1797268843.459971904   commits/sec = 4.50823e+08
1797268843.472023859   efficiency = 0.756898
1797268843.483022120 
1797268844.432887125 pdes::drain() status:
1797268844.441041437   gvt = 661215
1797268844.449925757   lookahead = 2000
1797268844.461845464   commits/sec = 4.26626e+08
1797268844.469469571   efficiency = 0.743126
1797268844.477943493 
1797268845.431978473 pdes::drain() status:
1797268845.444042246   gvt = 803545
1797268845.453011405   lookahead = 2000
1797268845.465079601   commits/sec = 3.67216e+08
1797268845.474065105   efficiency = 0.747644
1797268845.483060974 
1797268846.439117477 pdes::drain() status:
1797268846.448021901   gvt = 977293
1797268846.457041652   lookahead = 2000
1797268846.465996794   commits/sec = 4.47202e+08
1797268846.478077357   efficiency = 0.750166
1797268846.487084373 
1797268847.439154275 pdes::drain() status:
1797268847.447955304   gvt = 1.14229e+06
1797268847.459845997   lookahead = 2000
1797268847.468558047   commits/sec = 4.24971e+08
1797268847.475023950   efficiency = 0.732794
1797268847.481984777 
1797268848.445116924 pdes::drain() status:
1797268848.451940396   gvt = 1.30431e+06
1797268848.461598294   lookahead = 2000
1797268848.470078798   commits/sec = 4.17206e+08
1797268848.478987169   efficiency = 0.727086
1797268848.491064964 
1797268849.447961738 pdes::drain() status:
1797268849.459996934   gvt = 1.46279e+06
1797268849.471968217   lookahead = 2000
1797268849.483988907   commits/sec = 4.08239e+08
1797268849.495990550   efficiency = 0.741434
1797268849.507956375 
1797268850.453077424 pdes::drain() status:
1797268850.458972962   gvt = 1.63308e+06
1797268850.468972725   lookahead = 2000
1797268850.480964890   commits/sec = 4.38865e+08
1797268850.491937041   efficiency = 0.734186
1797268850.503922927 
1797268851.452040962 pdes::drain() status:
1797268851.460936975   gvt = 1.80693e+06
1797268851.472959445   lookahead = 2000
1797268851.484976573   commits/sec = 4.46817e+08
1797268851.496988391   efficiency = 0.749637
1797268851.508991623 
1797268852.455023937 pdes::drain() status:
1797268852.463924822   gvt = 1.97941e+06
1797268852.472872454   lookahead = 2000
1797268852.479709992   commits/sec = 4.45394e+08
1797268852.487934661   efficiency = 0.748768
1797268852.499037939 
1797268852.954810856 Committed events.........5287195602
1797268852.958572759 Executed events..........7155161957
1797268852.963299013 Rolled-back events.......1867966355
1797268852.966948894 Efficiency...............0.738934 (committed / executed)
1797268852.970606980 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268852.974333864 Dropped at end time......2580480
1797268852.977848961 Wall time................12.416722 s (max over ranks, drain only)
1797268852.982709333 Committed events/s.......4.258125e+08
1797268852.986260842 Deterministic............0 (engine's subtime-tie flag)
1797268852.990256589 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2994
1797268852.993998367 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7155161957 rolled_back=1867966355 efficiency=0.738934 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.416722 committed_per_s=4.258125e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2994 deterministic=0
