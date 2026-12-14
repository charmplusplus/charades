1797268575.039893389 # 2026-12-14 11:16:14 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268575.047911779 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268575.055888265 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r9 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268575.063881113 ========================================
1797268575.073915284 Devastator Gaussian PHOLD (Charades-compatible)
1797268575.081891263    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268575.089877458    Total LPs..............172032 (128 per rank)
1797268575.094833828    Start events...........15
1797268575.102892000    Lookahead..............100
1797268575.111500155    Mean (total)...........1000
1797268575.116881682    Remote.................1
1797268575.124834741    End time...............2048000
1797268575.132905799    RNG....................clcg4 (Charades/ROSS streams)
1797268575.140863501    Window.................static deva_static_look_dt=2000
1797268575.145875541 ========================================
1797268576.045973244 pdes::drain() status:
1797268576.057895240   gvt = 168264
1797268576.065899032   lookahead = 2000
1797268576.073905573   commits/sec = 4.31008e+08
1797268576.081900335   efficiency = 0.702477
1797268576.089915173 
1797268577.043966408 pdes::drain() status:
1797268577.054283322   gvt = 350797
1797268577.059892829   lookahead = 2000
1797268577.067727945   commits/sec = 4.71531e+08
1797268577.075904022   efficiency = 0.743339
1797268577.083918429 
1797268578.050989375 pdes::drain() status:
1797268578.062978133   gvt = 521365
1797268578.074983124   lookahead = 2000
1797268578.086963614   commits/sec = 4.38061e+08
1797268578.099008948   efficiency = 0.751762
1797268578.110807232 
1797268579.053992216 pdes::drain() status:
1797268579.065961477   gvt = 695261
1797268579.077984705   lookahead = 2000
1797268579.088997047   commits/sec = 4.48624e+08
1797268579.100946334   efficiency = 0.749323
1797268579.112982219 
1797268580.052960420 pdes::drain() status:
1797268580.064985086   gvt = 870615
1797268580.076957249   lookahead = 2000
1797268580.088812908   commits/sec = 4.51776e+08
1797268580.096905334   efficiency = 0.745557
1797268580.104950159 
1797268581.062005469 pdes::drain() status:
1797268581.073972033   gvt = 1.04638e+06
1797268581.085982480   lookahead = 2000
1797268581.097998533   commits/sec = 4.53271e+08
1797268581.109947496   efficiency = 0.749256
1797268581.122006363 
1797268582.063867679 pdes::drain() status:
1797268582.070823463   gvt = 1.19976e+06
1797268582.078960165   lookahead = 2000
1797268582.090943852   commits/sec = 3.96238e+08
1797268582.102949418   efficiency = 0.746109
1797268582.114972027 
1797268583.068003402 pdes::drain() status:
1797268583.080004582   gvt = 1.35696e+06
1797268583.091924488   lookahead = 2000
1797268583.103975264   commits/sec = 4.05706e+08
1797268583.115937246   efficiency = 0.721534
1797268583.127949784 
1797268584.070979304 pdes::drain() status:
1797268584.082924432   gvt = 1.5263e+06
1797268584.095001053   lookahead = 2000
1797268584.106934550   commits/sec = 4.35297e+08
1797268584.113980587   efficiency = 0.734822
1797268584.125976705 
1797268585.074982090 pdes::drain() status:
1797268585.086969415   gvt = 1.69933e+06
1797268585.098965023   lookahead = 2000
1797268585.110960212   commits/sec = 4.46486e+08
1797268585.122921655   efficiency = 0.738434
1797268585.134967464 
1797268586.073974700 pdes::drain() status:
1797268586.085954914   gvt = 1.87335e+06
1797268586.097917418   lookahead = 2000
1797268586.105934349   commits/sec = 4.46022e+08
1797268586.117955648   efficiency = 0.7473
1797268586.129983112 
1797268587.074038204 Committed events.........5287195602
1797268587.077541536 Executed events..........7144053629
1797268587.081132206 Rolled-back events.......1856858027
1797268587.084615922 Efficiency...............0.740083 (committed / executed)
1797268587.088364548 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268587.091832415 Dropped at end time......2580480
1797268587.095279715 Wall time................12.018260 s (max over ranks, drain only)
1797268587.098850426 Committed events/s.......4.399302e+08
1797268587.102236923 Deterministic............0 (engine's subtime-tie flag)
1797268587.106755785 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2992
1797268587.110830962 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7144053629 rolled_back=1856858027 efficiency=0.740083 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.018260 committed_per_s=4.399302e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2992 deterministic=0
