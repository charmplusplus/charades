1797268941.858508622 # 2026-12-14 11:22:20 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268941.863070105 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268941.867303411 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r20 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268941.872154755 ========================================
1797268941.876387837 Devastator Gaussian PHOLD (Charades-compatible)
1797268941.884152506    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268941.888603363    Total LPs..............172032 (128 per rank)
1797268941.893299155    Start events...........15
1797268941.898631421    Lookahead..............100
1797268941.903538268    Mean (total)...........1000
1797268941.910249225    Remote.................1
1797268941.915717392    End time...............2048000
1797268941.920415942    RNG....................clcg4 (Charades/ROSS streams)
1797268941.927696796    Window.................static deva_static_look_dt=2000
1797268941.936845111 ========================================
1797268942.871996428 pdes::drain() status:
1797268942.879956286   gvt = 169604
1797268942.889936351   lookahead = 2000
1797268942.897981697   commits/sec = 4.35294e+08
1797268942.903840126   efficiency = 0.703906
1797268942.911909939 
1797268943.878528327 pdes::drain() status:
1797268943.886898368   gvt = 345149
1797268943.894746668   lookahead = 2000
1797268943.902884705   commits/sec = 4.53107e+08
1797268943.910965562   efficiency = 0.749733
1797268943.919977979 
1797268944.874205520 pdes::drain() status:
1797268944.878916813   gvt = 520755
1797268944.886035612   lookahead = 2000
1797268944.895035711   commits/sec = 4.52554e+08
1797268944.906044175   efficiency = 0.75401
1797268944.914005364 
1797268945.887888080 pdes::drain() status:
1797268945.899026965   gvt = 694547
1797268945.906003030   lookahead = 2000
1797268945.916020610   commits/sec = 4.48474e+08
1797268945.924022232   efficiency = 0.748487
1797268945.930927291 
1797268946.893058907 pdes::drain() status:
1797268946.902034993   gvt = 868717
1797268946.910036873   lookahead = 2000
1797268946.918926319   commits/sec = 4.49451e+08
1797268946.929884455   efficiency = 0.751296
1797268946.937968801 
1797268947.892058004 pdes::drain() status:
1797268947.897976250   gvt = 1.04414e+06
1797268947.906005410   lookahead = 2000
1797268947.917735648   commits/sec = 4.52336e+08
1797268947.931092723   efficiency = 0.757119
1797268947.942041238 
1797268948.895927661 pdes::drain() status:
1797268948.903870008   gvt = 1.21941e+06
1797268948.911982075   lookahead = 2000
1797268948.924028882   commits/sec = 4.50538e+08
1797268948.933066808   efficiency = 0.749088
1797268948.942039747 
1797268949.902087053 pdes::drain() status:
1797268949.908957785   gvt = 1.3854e+06
1797268949.916971443   lookahead = 2000
1797268949.925017435   commits/sec = 4.27867e+08
1797268949.934019907   efficiency = 0.735256
1797268949.942940311 
1797268950.901031473 pdes::drain() status:
1797268950.908006817   gvt = 1.55355e+06
1797268950.917005367   lookahead = 2000
1797268950.926030928   commits/sec = 4.32505e+08
1797268950.935058177   efficiency = 0.749947
1797268950.943778615 
1797268951.908084919 pdes::drain() status:
1797268951.917037699   gvt = 1.72529e+06
1797268951.925780133   lookahead = 2000
1797268951.933914330   commits/sec = 4.43652e+08
1797268951.942925922   efficiency = 0.739689
1797268951.951047121 
1797268952.912080241 pdes::drain() status:
1797268952.917996597   gvt = 1.90022e+06
1797268952.926044915   lookahead = 2000
1797268952.934017989   commits/sec = 4.50602e+08
1797268952.943027406   efficiency = 0.757387
1797268952.951035506 
1797268953.908557359 Committed events.........5287195602
1797268953.912472640 Executed events..........7105242991
1797268953.916436846 Rolled-back events.......1818047389
1797268953.920462783 Efficiency...............0.744126 (committed / executed)
1797268953.924250249 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268953.928443692 Dropped at end time......2580480
1797268953.932381458 Wall time................11.904800 s (max over ranks, drain only)
1797268953.936763496 Committed events/s.......4.441230e+08
1797268953.940429459 Deterministic............0 (engine's subtime-tie flag)
1797268953.944763066 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2987
1797268953.949177225 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7105242991 rolled_back=1818047389 efficiency=0.744126 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.904800 committed_per_s=4.441230e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2987 deterministic=0
