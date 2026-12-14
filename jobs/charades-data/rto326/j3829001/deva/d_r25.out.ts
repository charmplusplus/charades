1797269156.633429726 # 2026-12-14 11:25:55 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797269156.641856351 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797269156.646186869 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_d_r25 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797269157.140964895 ========================================
1797269157.148872675 Devastator Gaussian PHOLD (Charades-compatible)
1797269157.156919671    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797269157.164873961    Total LPs..............172032 (128 per rank)
1797269157.172906947    Start events...........15
1797269157.180897787    Lookahead..............100
1797269157.188902978    Mean (total)...........1000
1797269157.207949050    Remote.................1
1797269157.219906719    End time...............2048000
1797269157.228931701    RNG....................clcg4 (Charades/ROSS streams)
1797269157.240908851    Window.................static deva_static_look_dt=2000
1797269157.248613199 ========================================
1797269158.138911371 pdes::drain() status:
1797269158.146923117   gvt = 161149
1797269158.156874062   lookahead = 2000
1797269158.163931304   commits/sec = 4.12687e+08
1797269158.168789296   efficiency = 0.703417
1797269158.176857764 
1797269159.147045596 pdes::drain() status:
1797269159.155965784   gvt = 346368
1797269159.167947813   lookahead = 2000
1797269159.182979906   commits/sec = 4.7815e+08
1797269159.192977161   efficiency = 0.756919
1797269159.204996367 
1797269160.143973180 pdes::drain() status:
1797269160.152709659   gvt = 523688
1797269160.157636603   lookahead = 2000
1797269160.165631165   commits/sec = 4.56871e+08
1797269160.173798138   efficiency = 0.751146
1797269160.179977528 
1797269161.153767522 pdes::drain() status:
1797269161.161949214   gvt = 650274
1797269161.172970642   lookahead = 2000
1797269161.184976811   commits/sec = 3.26262e+08
1797269161.195998601   efficiency = 0.726344
1797269161.207940420 
1797269162.157934738 pdes::drain() status:
1797269162.169658750   gvt = 823741
1797269162.177644218   lookahead = 2000
1797269162.185727951   commits/sec = 4.4807e+08
1797269162.193899279   efficiency = 0.737033
1797269162.201895153 
1797269163.165036134 pdes::drain() status:
1797269163.173944728   gvt = 994031
1797269163.185927804   lookahead = 2000
1797269163.197954457   commits/sec = 4.39652e+08
1797269163.209946184   efficiency = 0.754892
1797269163.221955339 
1797269164.162950846 pdes::drain() status:
1797269164.174955562   gvt = 1.17041e+06
1797269164.185037008   lookahead = 2000
1797269164.193948648   commits/sec = 4.53751e+08
1797269164.205937528   efficiency = 0.747291
1797269164.217979176 
1797269164.671986532 pdes::drain() status:
1797269164.683063701   gvt = 1.34458e+06
1797269164.691961863   lookahead = 2000
1797269164.705971254   commits/sec = 4.49967e+08
1797269164.717781229   efficiency = 0.746899
1797269164.725953705 
1797269165.672995092 pdes::drain() status:
1797269165.688953392   gvt = 1.51903e+06
1797269165.700956727   lookahead = 2000
1797269165.712960617   commits/sec = 4.4862e+08
1797269165.724970230   efficiency = 0.734477
1797269165.736940467 
1797269166.675970377 pdes::drain() status:
1797269166.687973540   gvt = 1.69476e+06
1797269166.699994516   lookahead = 2000
1797269166.711979810   commits/sec = 4.53805e+08
1797269166.723951226   efficiency = 0.75014
1797269166.735627156 
1797269167.682095776 pdes::drain() status:
1797269167.690999722   gvt = 1.87068e+06
1797269167.701016910   lookahead = 2000
1797269167.712059376   commits/sec = 4.52466e+08
1797269167.721000156   efficiency = 0.749239
1797269167.730024882 
1797269168.679750524 pdes::drain() status:
1797269168.683854992   gvt = 2.04592e+06
1797269168.688142072   lookahead = 2000
1797269168.691907930   commits/sec = 4.51342e+08
1797269168.695717044   efficiency = 0.746056
1797269168.699415051 
1797269168.703300949 Committed events.........5287195602
1797269168.706891400 Executed events..........7114429159
1797269168.711170830 Rolled-back events.......1827233557
1797269168.715169088 Efficiency...............0.743165 (committed / executed)
1797269168.719018595 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797269168.722645616 Dropped at end time......2580480
1797269168.726375645 Wall time................12.022848 s (max over ranks, drain only)
1797269168.730100918 Committed events/s.......4.397623e+08
1797269168.733942858 Deterministic............0 (engine's subtime-tie flag)
1797269168.737619034 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2995
1797269168.741679280 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7114429159 rolled_back=1827233557 efficiency=0.743165 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=12.022848 committed_per_s=4.397623e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2995 deterministic=0
