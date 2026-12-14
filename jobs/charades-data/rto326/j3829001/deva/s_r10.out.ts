1797268603.439940978 # 2026-12-14 11:16:42 job 3829001 on c479-092; conduit ofi-psm2; 192 procs x 7 workers = 1344 ranks; 32 nodes x 6 procs, -c 8
1797268603.448927082 # FI_PROVIDER=psm2 LD_LIBRARY_PATH=/scratch/projects/compilers/intel23.1/ccl/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib:/scratch/projects/compilers/intel23.1/mpi/2021.9.0/lib/release:/opt/apps/gcc/13.2.0/lib64:/opt/apps/gcc/13.2.0/lib:/opt/apps/python/3.12.11/lib:/usr/lib64 deva_static_look_dt=2000
1797268603.457943492 # cmd: srun --mpi=pmi2 --kill-on-bad-exit=1 --wait=30 -J pg_s_r10 -N 32 -n 192 --ntasks-per-node=6 -c 8 --cpu-bind=cores -m block:block --relative=0  /scratch/09863/rrao/charades-runs/dls309/stage_j3814182/bin/ofi-psm2/phold-gauss-p192w7 --lp-per-rank=128 --start-events=15 --lookahead=100 --mean=1000 --sigma=0 --end-time=2048000 --rng=clcg4 --remote=1.0
1797268603.467890961 ========================================
1797268603.475898908 Devastator Gaussian PHOLD (Charades-compatible)
1797268603.484933055    World..................gasnet, 192 process(es) x 7 worker(s) = 1344 ranks
1797268603.494896800    Total LPs..............172032 (128 per rank)
1797268603.502861722    Start events...........15
1797268603.510859735    Lookahead..............100
1797268603.515847070    Mean (total)...........1000
1797268603.520732157    Remote.................1
1797268603.525800247    End time...............2048000
1797268603.531844388    RNG....................clcg4 (Charades/ROSS streams)
1797268603.536918557    Window.................static deva_static_look_dt=2000
1797268603.541832538 ========================================
1797268604.445925988 pdes::drain() status:
1797268604.451868600   gvt = 169200
1797268604.457859655   lookahead = 2000
1797268604.465901158   commits/sec = 4.33746e+08
1797268604.473900998   efficiency = 0.705073
1797268604.481891432 
1797268605.448038516 pdes::drain() status:
1797268605.454931434   gvt = 353009
1797268605.462931035   lookahead = 2000
1797268605.475367852   commits/sec = 4.73514e+08
1797268605.482875803   efficiency = 0.752313
1797268605.490947143 
1797268606.453910588 pdes::drain() status:
1797268606.461941346   gvt = 530317
1797268606.469793855   lookahead = 2000
1797268606.477783571   commits/sec = 4.56237e+08
1797268606.485849875   efficiency = 0.753594
1797268606.494892182 
1797268607.461012653 pdes::drain() status:
1797268607.469952266   gvt = 691581
1797268607.479979266   lookahead = 2000
1797268607.490964741   commits/sec = 4.15512e+08
1797268607.498908522   efficiency = 0.74666
1797268607.506961434 
1797268608.456027159 pdes::drain() status:
1797268608.464912953   gvt = 860787
1797268608.473939453   lookahead = 2000
1797268608.481928806   commits/sec = 4.34229e+08
1797268608.487960036   efficiency = 0.738596
1797268608.496923456 
1797268609.459966085 pdes::drain() status:
1797268609.469929630   gvt = 1.03248e+06
1797268609.477929372   lookahead = 2000
1797268609.485904370   commits/sec = 4.40999e+08
1797268609.493972970   efficiency = 0.73363
1797268609.501955621 
1797268610.461011923 pdes::drain() status:
1797268610.470930057   gvt = 1.20691e+06
1797268610.478916292   lookahead = 2000
1797268610.488894348   commits/sec = 4.49532e+08
1797268610.496924387   efficiency = 0.747613
1797268610.508954656 
1797268611.472979484 pdes::drain() status:
1797268611.481934856   gvt = 1.38289e+06
1797268611.491956618   lookahead = 2000
1797268611.500932302   commits/sec = 4.53704e+08
1797268611.508889330   efficiency = 0.75409
1797268611.516941012 
1797268612.477036508 pdes::drain() status:
1797268612.484915993   gvt = 1.55684e+06
1797268612.492907311   lookahead = 2000
1797268612.500935960   commits/sec = 4.49402e+08
1797268612.508927186   efficiency = 0.754409
1797268612.515868604 
1797268613.474979722 pdes::drain() status:
1797268613.482932649   gvt = 1.73192e+06
1797268613.490923904   lookahead = 2000
1797268613.498930238   commits/sec = 4.49895e+08
1797268613.505943880   efficiency = 0.748542
1797268613.512909759 
1797268614.481977977 pdes::drain() status:
1797268614.489640258   gvt = 1.90612e+06
1797268614.497929195   lookahead = 2000
1797268614.505015001   commits/sec = 4.48192e+08
1797268614.512894668   efficiency = 0.74651
1797268614.520907369 
1797268615.478259199 Committed events.........5287195602
1797268615.482120561 Executed events..........7095192731
1797268615.485706769 Rolled-back events.......1807997129
1797268615.489414369 Efficiency...............0.745180 (committed / executed)
1797268615.493373648 Remote sends.............5280681247 (99.93% of committed events' sends; other rank)
1797268615.497025250 Dropped at end time......2580480
1797268615.500720803 Wall time................11.833505 s (max over ranks, drain only)
1797268615.504139963 Committed events/s.......4.467988e+08
1797268615.507751740 Deterministic............0 (engine's subtime-tie flag)
1797268615.511168549 Window (look_dt).........last 2000, mean 2000, geo-mean 2000, min 2000, max 2000, updates 2992
1797268615.515174586 PHOLD_GAUSS_RESULT world=gasnet procs=192 workers=7 ranks=1344 num_lps=172032 start_events=15 lookahead=100 mean=1000 sigma=0 remote=1 end_time=2048000 rng=clcg4 seed=0 phase_length=0 alt_lookahead=100 alt_mean=1000 alt_remote=1 window=2000 committed=5287195602 executed=7095192731 rolled_back=1807997129 efficiency=0.745180 remote_sends=5280681247 remote_pct=99.926 dropped=2580480 wall_s=11.833505 committed_per_s=4.467988e+08 window_last=2000 window_mean=2000 window_geomean=2000 window_min=2000 window_max=2000 window_updates=2992 deterministic=0
