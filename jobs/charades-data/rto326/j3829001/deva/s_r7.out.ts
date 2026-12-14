1797268482.442490928 # 2026-12-14 11:14:41 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268482.454852765 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268482.462856931 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r7 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268482.470697550 ========================================
1797268482.474687913 Devastator Gaussian PHOLD (Charades-compatible)
1797268482.482861434    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268482.491998504    Total LPs..............172032 (128 per rank)
1797268482.499898129    Start events...........15
1797268482.507665632    Lookahead..............100
1797268482.512750836    Mean (total)...........1000
1797268482.518609348    Remote.................1
1797268482.523602229    End time...............2048000
1797268482.528608355    RNG....................clcg4 (Charades/ROSS streams)
1797268482.533716461    Window.................static deva_static_look_dt=2000
1797268482.538711278 ========================================
1797268483.449940884 pdes::drain() status:
1797268483.454886363   gvt = 157478
1797268483.462839528   lookahead = 2000
1797268483.470895393   commits/sec = 4.03585e+08
1797268483.478897478   efficiency = 0.700691
1797268483.486971381 
1797268484.452991189 pdes::drain() status:
1797268484.460981005   gvt = 335841
1797268484.468925092   lookahead = 2000
1797268484.474796828   commits/sec = 4.60628e+08
1797268484.485860025   efficiency = 0.73851
1797268484.493934840 
1797268485.456973667 pdes::drain() status:
1797268485.461837526   gvt = 511340
1797268485.470924234   lookahead = 2000
1797268485.478949150   commits/sec = 4.52054e+08
1797268485.489987504   efficiency = 0.738375
1797268485.500946264 
1797268486.459782068 pdes::drain() status:
1797268486.467908459   gvt = 668615
1797268486.475888598   lookahead = 2000
1797268486.483973347   commits/sec = 4.06632e+08
1797268486.491911979   efficiency = 0.724193
1797268486.496964258 
1797268487.458967725 pdes::drain() status:
1797268487.466980046   gvt = 842850
1797268487.474933644   lookahead = 2000
1797268487.484941853   commits/sec = 4.48146e+08
1797268487.492992077   efficiency = 0.747259
1797268487.501971997 
1797268488.465971001 pdes::drain() status:
1797268488.476937101   gvt = 1.01289e+06
1797268488.484943035   lookahead = 2000
1797268488.493935960   commits/sec = 4.38156e+08
1797268488.501944833   efficiency = 0.75823
1797268488.509970892 
1797268489.468761629 pdes::drain() status:
1797268489.473916225   gvt = 1.18646e+06
1797268489.481980511   lookahead = 2000
1797268489.491043813   commits/sec = 4.48419e+08
1797268489.498908288   efficiency = 0.741298
1797268489.508911473 
1797268490.475119083 pdes::drain() status:
1797268490.483988265   gvt = 1.35262e+06
1797268490.496047425   lookahead = 2000
1797268490.501934921   commits/sec = 4.27042e+08
1797268490.509979833   efficiency = 0.749287
1797268490.522033851 
1797268491.476851607 pdes::drain() status:
1797268491.485898635   gvt = 1.52601e+06
1797268491.493907739   lookahead = 2000
1797268491.501904340   commits/sec = 4.46199e+08
1797268491.509889753   efficiency = 0.739841
1797268491.514857279 
1797268492.477911348 pdes::drain() status:
1797268492.485904829   gvt = 1.70162e+06
1797268492.493888708   lookahead = 2000
1797268492.501878238   commits/sec = 4.52599e+08
1797268492.509893561   efficiency = 0.750416
1797268492.514753052 
1797268493.474883145 pdes::drain() status:
1797268493.482891010   gvt = 1.87455e+06
1797268493.490911272   lookahead = 2000
1797268493.499934350   commits/sec = 4.46274e+08
1797268493.507876941   efficiency = 0.7439
1797268493.512770336 
1797268494.477552891 Committed events.........5287195602
1797268494.481102293 Executed events..........7140368698
1797268494.484504351 Rolled-back events.......1853173096
1797268494.488622141 Efficiency...............0.740465 (committed / executed)
1797268494.492347407 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268494.495789979 Dropped at end time......2580480
1797268494.499463271 Wall time................12.012955 s (max over ranks, drain only)
1797268494.502994009 Committed events/s.......4.401245e+08
1797268494.506478013 Deterministic............0 (engine's subtime-tie flag)
1797268494.510292282 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2991
1797268494.513974324 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7140368698 rolled_back=1853173096 efficiency=0.740465 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.012955 committed_per_s=4.401245e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2991 deterministic=0
