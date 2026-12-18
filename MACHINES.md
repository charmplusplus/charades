# Running the paper's experiments on Anvil and Frontier

Written for: the Claude sessions that build and run Charades, Devastator and
ROSS on Purdue Anvil (driven from the Mac) and on OLCF Frontier (a session on
a Frontier login node), and for Ritvik. Read all of it before building or
submitting anything on either machine. Started 2026-12-08.

**How sessions share work.** A session on Frontier cannot reach the Mac, and
the Mac cannot reach Frontier. The only channel is this repository:
1. `git pull` before editing.
2. Edit only your own machine's section of "Status and resume notes" and your own notebook sections.
3. Commit by path and push at once.

Nothing here may hold a credential.

## 1. What this is for

Stampede3 (Omni-Path) is the paper's main evaluation: 1–64 nodes, three engines, every table in `RESULTS.md`. **Those tables are never changed by this work.**

This work adds one check: do the conclusions hold on other networks? The plan, approved 2026-12-08, is item 8 of `PAPER.md`'s "Work left", with its priorities.

- **Anvil** (HDR InfiniBand, x86).
  - It is like Frontera, where Devastator's paper compared against ROSS.
  - All three engines use standard transports there: LCI over ibv, GASNet's ibv conduit, MPI.
  - Priority: high.
- **Frontier** (Slingshot-11).
  - It is like Perlmutter, Devastator's own machine, and GASNet's ofi-cxi path is Devastator's default build.
  - Priority: medium. It needs Ritvik to log in for every session.

Why this matters: on Stampede3, Charades runs on a PSM2 backend we wrote for LCI, while Devastator runs on GASNet's general OFI path. On these two machines neither engine has a transport the other lacks.

**Expected outcome.** Cheaper messages should shrink aggregation's gain, and with it Charades' lead where communication is remote-heavy. Report what happens:
- if the leads hold, the paper says "on three networks";
- if they shrink, it says the advantage grows with per-message cost.

**What runs** (each machine, in this order; each stage needs the one before it to pass):

| stage | what | nodes | Anvil budget (SUs; 1 SU = 1 core-hour, 128 per node-hour) |
|---|---|---|---|
| A | builds; Charades test tier; counts equal across the three engines | 1–2 | ~500 |
| B | calibration: process layout, `+lci_ndevices`, window grids | 1–2 | ~1,500 |
| C | series 1–16 nodes (Frontier: 1–64), the F1 pattern | up to 16 (64) | ~12,300 |

- **Anvil:** at most 20,000 SUs in total, from the group's shared asc050025 allocation (about 44,100 left on 2026-12-08). Record SUs used in the status section after every job.
- **Frontier:** at most 2,000 node-hours in total (Ritvik, 2026-12-08), from csc710 (13,522 of 20,000 left on 2026-12-08, shared with other work). Record node-hours used in the status section after every job.
- **Gate:** decided by 2026-12-19.
- **Series runs:** in late December.

## 2. Rules (every machine)

- **Never choose or exclude nodes.**
  - No `-x`/`--exclude` or `-w`/`--nodelist` in `#SBATCH` lines, `sbatch`, `srun`, `salloc` or `idev` (TACC forbids it without staff approval; we apply the same rule everywhere).
  - Inside a job, a step picks among the job's own nodes by position: `srun --relative=<i> -N <n>`. Check with `sacct -j <id> -n -P -o JobID,JobName,NNodes,NodeList` that it did: on Anvil it did not (§316).
  - **Anvil exception (Ritvik, 2026-12-11):** inside our own allocation, srun steps may name nodes from the job's own node list with `--nodelist` (stage C's side-by-side streams), because `--relative=<i>` there only drops the nodes before i and lets Slurm pick among the rest. Never in `#SBATCH`, `sbatch`, `salloc` or `idev`, never `-w`/`-x`; check with `check_job_script.sh --step-nodelist` (refused with `--tacc`).
  - Run `scripts/check_job_script.sh <script> --cmd "<the sbatch command>"` before every submission; it refuses all of these.
- **On TACC machines,** also never use `sbatch --export` (`--tacc` checks it).
- **Before any timing job:**
  - write a design section with predictions in `results/networks.md` and commit it;
  - preflight on a compute node, never on a login node;
  - check every flag (no diagnostics in timing arms).
- **Stop at the first failure;** diagnose it before resubmitting. Never queue several jobs on an unverified script.
- **Job output goes to the machine's scratch** (Anvil `$SCRATCH`, Frontier Lustre), not to home or project space.
- **Record each job's node list** (`sacct -j <id> -X -o NodeList`) in its results section.
- **In every multi-node timing job:**
  - one probe/control run of a fixed reference binary at the start, which stops the job (exit 0) below 0.90 of the calibrated rate;
  - reps interleaved, with the order flipped each rep;
  - node 0 runs no stream when streams run side by side.
- **Tables:**
  - units in every header;
  - cross-engine ratios are Charades ÷ other, higher is better for Charades;
  - every table says whether higher or lower is better.
- **Words:** "prior work", "sent"/"flushed" (not "shipped"), "input buffer" (not "inbox"). No coined terms.

## 3. Status and resume notes

Each machine's session owns its subsection. Keep it current: stage, last
gate result, job IDs, what is built where, SUs or node-hours used, the next
command.

### Anvil

- **Stage:** A done (2026-12-09); B (calibration) next, design not yet written.
  - Builds: job 22616018 (2026-12-08).
  - Gate (section 8): **22626665 PASSED** on `wide` (a[683,687], 12 min 37 s; results §302, design §298). One committed count per workload in all three engines and one-process Charades; test tier 36/36.
  - It was first submitted as 22625646 on `debug`, cancelled before it started because `debug` projected Dec 12. `wide` (no minimum node count, same priority settings) started it about 3 h after submission.
  - **ROSS starts only under mvapich2's `mpiexec -n <ranks> -ppn <per node>`:** under `srun --mpi=pmi2` it prints nothing and hangs (§302). Stage B and C scripts call `mpiexec` directly.
  - **Devastator costs about 80 s per run outside the simulation** (§302); budget job time for it.
- **Outage: Anvil is down from 2027-01-08 16:00 to 2027-01-15 16:00 EST** (reservation `Jan08Outage`: every compute and login node). Finish all Anvil runs and copy their data to the Mac before Jan 8.
- **Access:** works from the Mac with key auth (`ssh anvil`, an alias in the Mac's `~/.ssh/config` for anvil.rcac.purdue.edu; user x-rrao).
- **Sources:** cloned into `/anvil/scratch/x-rrao/pads27/` by `scripts/anvil/clone_stageA.sh`. Every commit matches section 4; the GASNet-EX 2025.8.0 tarball is in `downloads/`.
- **Build job:** `scripts/anvil/build_stageA.sh` (runtime, Charades r6, ROSS with mvapich2 2.3.6, Devastator ibv p2w63 and p4w63; gcc 11.2.0), on `debug` with 32 cores. Log in `pads27/logs/build_<job>.out`, step logs beside it.
  - **22609967 FAILED** after 94 s (2026-12-08, node a010). The runtime's CMake generate step stopped at LCI's vendored ucx: `C_STANDARD is set to invalid value '17'`. That needs CMake ≥ 3.21, and Anvil's only module is `cmake/3.20.0` (charm-notes `machines/anvil.md`, "LCI pin b5d9ea97"). The charades step then failed for lack of `charmxi`; ROSS and Devastator did not run.
  - **Fix:** a user-level pip CMake, `module load python/3.9.5; python3 -m pip install --user "cmake==3.28.*"` (installed for x-rrao 2026-12-08: 3.28.4 in `~/.local/bin`). The script now puts it first on `PATH` and stops if CMake is older than 3.21.
  - The failed tree was renamed to `charm-pads/reconverse-linux-x86_64.failed-22609967` and, with Ritvik's confirmation, deleted (2026-12-08). Charm's `./build` refuses an existing build directory and with `--force` empties it, so the script now stops if the directory exists.
  - **Resubmitted as 22616018** (all four steps, `debug`, 32 cores) on 2026-12-08 at 18:07 (Anvil time, EST).
  - **22616018 COMPLETED** in 5 min (a001): runtime, Charades r6 with the paper's flags, ROSS (mvapich2 2.3.6), Devastator ibv `p2w63` and `p4w63`. Its `strings` markers read 0 for `ctl-reach-buckets` and the spare-list text: GCC 11 splits short strings, not a wrong build (results §298); the gate checks symbols with `nm` instead.
- **Queue on 2026-12-08** (`sbatch --test-only`):
  - `shared` projected a start on 2027-01-13;
  - `debug` with 32 cores started within about 2 h;
  - `highmem` and `wholenode` with 1 node projected 11–46 h.

  Use `debug` for stage A and submit stage C early.
- **Charades flags,** confirmed 2026-12-08 against the paper's `$WORK/charades-r6/src/config.mk` on Stampede3:
  - `CFLAGS = -O3 -DNDEBUG`;
  - `HTRAM_FLAGS = -DPDES -DBUCKETS_BY_DEST -DPDES_PAYLOAD_BYTES=24 -DNDEBUG`;
  - `charades-r5` is the same.

  `build_stageA.sh` writes these flags from the template on every run and checks them.
- **SUs used by this work:** about 1,911 of 20,000 (22802817: 26 min 21 s × 1,152 cores = 505.9; 22736514: 32 s × 2,048 cores = 18.2; 22736515: 34 s × 2,048 = 19.3; 22675334: 6 min 49 s × 2,048 cores = 232.7; 22655261: 38 s × 2,048 = 21.6; 22643110: 2 min 52 s × 32 cores = 1.5; 22643111: 17 min 14 s × 2,048 cores = 588.2; 22609967: 94 s × 32 cores; 22616018: 5 min × 32 cores; 22626665: 12 min 37 s × 256 cores = 53.8; 22629172: 31 min 25 s × 256 cores = 134.0; 22631836: 5 min 47 s × 256 = 24.7; 22640919: 71 min 35 s × 256 = 305.4). `mybalance` on 2026-12-09 (before 22629172): asc050025 had 43,965.9 left. `mybalance` on 2026-12-14: 42,472.4 left; on 2026-12-16: 42,397.6.
- **Gate scripts:** `scripts/anvil/env.sh` (Charades: LCI ibv, 64 KB packets, modules), `run_deva.sh` (GASNet ibv, `srun --mpi=pmi2`, `GASNET_IBV_SPAWNER=pmi`) and `gate_stageA.sh`, copied with `scripts/stampede3/ctl_sweep.sh` and `tests/test.py` into `pads27/scripts/` (Anvil has no clone of main; the gate logs each file's md5).
- **Stage B part 1 done** (job 22629172, results §304): one count per layout in both engines. Best layouts: Devastator 16 × 7 (`p32w7`; the grid's edge), Charades 8 × 15. Each at its own best, Charades ÷ Devastator at 2 nodes is 0.99 / 1.02 / 0.81 (σ 2,000 / uniform / dragonfly) at uncalibrated windows.
- **Layouts (Ritvik, 2026-12-09):** each engine at its own best: Charades 8 × 15 (`+pemap 1-15,17-31,…,113-127 +lci_ndevices 15`), Devastator 16 × 7 (`p32w7`), 128 LPs per PE. Part 2 also tries Devastator 32 × 3 (`p64w3`); if it wins, it replaces 16 × 7.
- **Stage B part 2 done** (job 22640919, results §311; the first attempt, 22631836, stopped at its probe when Charades ran 3.3× slow on a[716,875], cause not measured). Devastator stays at 16 × 7 (`p32w7`; 32 × 3 scores 0.943). Stage C's grids by §306's rules:
  - Charades: σ 2,000 W 300 / 400 / 600, uniform W 200 / 300 / 400, dragonfly W 10,000 / 20,000 / 40,000 (htram), each with the controller; direct sends at W 400 / 300 / 20,000.
  - Devastator 16 × 7: σ 2,000 W 1,000 / 2,000 / 4,000, uniform W 2,000 / 4,000 / 8,000, dragonfly W 20,000 / 40,000 / 80,000.
  - ROSS: PHOLD optimistic W 2,000 and conservative; dragonfly W 2,500 and 5,000. W 2,500 is the grid's edge: §311 proposes W 1,250 as a third arm inside stage C instead of a separate widening job.
  - Anvil's 2-node runs are noisy (31 of 73 cells spread above 1.10, mostly Devastator's): stage C should run 5 reps.
- **Stage C (§312, approved 2026-12-10, amended 2026-12-11):** `scripts/anvil/stageC.sh pre|pre1|a|b` (16 nodes; streams of 8/4/2/1 side by side, then 16). Build 22643110 passed (Devastator `p16w7`, `p64w7`, `p128w7`, `p256w7`). Cpre 22643111 (§316): all 121 runs ok, one count per cell, ROSS bindings right, 16-node probe reference 1,014.70 M ev/s; but `srun --relative=1` put the 2-node probe and 16 of the 8-node stream's 24 steps partly on other streams' nodes, and 12 steps shared a node with another step while running (those times and the ROSS check are void). Steps now name their stream's nodes (`srun --nodelist` from the job's node list; Anvil exception in section 2), and `sacct` checks every step's nodes after the first probe and at the end. **Cpre1 22655261** (`wide`, 25 min: Cpre's phase 1 and ROSS check again) stopped at its 2-node probe (Charades 69.06 M ev/s against 208.20; on the right nodes, uniformly 3x slow: a484/a486 or their links); resubmitted unchanged 2026-12-12 as **22675334**, which **passed** (§325, 2026-12-13): probe 199.74, all steps on their stream's nodes, counts equal Cpre's, ROSS check 40.54 M ev/s. `scripts/anvil/stageC_caps.txt` written (every ROSS cap at its floor: 600 s PHOLD, 900 s dragonfly). Projected: Ca 2.66–2.98 h (5,450–6,100 SUs), Cb 1.22–1.34 h (2,490–2,740); proposed limits Ca 3:45, Cb 1:45. **Ca 22736514** and **Cb 22736515** submitted 2026-12-14 (`wide`, `-t 3:45:00` and `-t 1:45:00`; Ritvik's go). **Both stopped at their 2-node probe** on 2026-12-14 (Charades 63.24 and 59.16 M ev/s against 180.8, both on a[381-382]; §336); no timing run. This is the second slow probe, so it went to Ritvik. Ritvik chose both (2026-12-16): **Ca 22802027** and **Cb 22802028** resubmitted unchanged (`wide`, `-t 3:45:00` and `-t 1:45:00`), and the 2-node diagnostic SD (§337, `scripts/anvil/slowdiag.sh`, 9 nodes on `wide`, 35 min) was approved and submitted as **22802817** the same day. **SD 22802817 done** (2026-12-16, 26 min 21 s, 505.9 SUs; results §341): the slow runs come from inside our own processes. In each slow run 1–9 of the 16 Charades processes take about 10× the minor page faults and system time from start to end and are last in most waves, and their node's hardware-interrupt time rises. The network's error counters stay at zero, and Devastator runs normally on the same nodes. 69 of 258 2-node runs fell under half the median, and 111 under 190 M ev/s. The fault source is not measured; the candidates are NUMA balancing despite `numactl --localalloc`, transparent-huge-page fallback, glibc trimming and memory registration. Small files are in `jobs/charades-data/anvil/22802817/`, the full folder (2.3 GB) in the Mac's `~/charades-data/anvil/22802817/`. **Ca and Cb held** (2026-12-17, `scontrol hold`, Ritvik's decision; `squeue` reason JobHeldUser; release with `scontrol release 22802027 22802028`) until the follow-up diagnostic SF reports and Ritvik decides. **SF (§342) submitted 2026-12-17 as 22820709:** `scripts/anvil/slowfault.sh` with `sf_sampler.py` and `thpoff.c` (copy all three to `$P/scripts/`), 9 nodes on `wide`, 32 min, about 510 SUs: SD's runs with three Charades arms side by side (base; glibc no-trim; transparent huge pages off) and a sampler for each process's huge-page share, NUMA-balancing counters, heap and mappings, and each node's free 2 MB blocks and TLB shootdowns. Test files from the login-node check are in `$P/sftest/`. **SF 22820709 stopped after phase A** (86 s, 27.5 SUs; its own check failed on glibc 2.28 cutting the tunables value it reads from `environ`, a check bug). Phase A answered the question (§343): the slow processes are NUMA balancing on startup memory that fell back to 4 KB pages. `--localalloc` doesn't stop the balancer on Anvil, and Charades touches its startup memory before pinning. The candidate fix, §164's per-domain binding, is tested by **SB (§344), submitted 2026-12-18 as 22854171** (Ritvik's request): `scripts/anvil/slowbind.sh` with `numabind.sh` (Anvil version: `numactl --cpunodebind=k --membind=k`, k = `SLURM_LOCALID`), `sf_sampler.py` and `thpoff.c` (copy all four to `$P/scripts/`), 9 nodes on `wide`, 32 min, about 510 SUs; arms base / bind / bindthp. Ca and Cb stay held until SB reports and Ritvik decides. Data are in `jobs/charades-data/anvil/22820709/` and the Mac's `~/charades-data/anvil/22820709/`. **Next:** when each ends, copy `$P/Ca_<job>/` and `$P/Cb_<job>/` (without the per-run directories) and the logs to `jobs/charades-data/anvil/<job>/`, check counts, placement and stops, then one results section per job (§312's tables and predictions). Anvil is down Jan 8–15.
- **Devastator's startup:** `run_deva.sh` sets `GASNET_PHYSMEM_MAX='167 GB'`. Without it, GASNet's ibv conduit spends 72 s per run probing pinnable memory (§302).

### Frontier

- **Stage:** B done (2026-12-09); C designed (results §297) and approved by Ritvik on 2026-12-09; C's preflights passed (§300, §301); C done on 2026-12-10: Cp1 (§308), Cp2, Cd and Cd64 (§314), final tables against Stampede3 in §314. 128 and 256 nodes designed (§315) and approved by Ritvik on 2026-12-11.
  - Part 1 (§291): 8 × 7 for both engines, the default NIC, LCI pool 16,384, probe reference 107.1 M ev/s (stop below 96.4).
  - Part 2a (§293, job 6121965): Charades' and Devastator's grids for stage C are chosen there.
  - Part 2b (§295, job 6122633): ROSS on PHOLD runs optimistic without a window in stage C (conservative is below 0.9 of it). Its best dragonfly window, 7,500, was the grid's edge.
  - Part 2c (§296, §299, job 6123739): ROSS's dragonfly window stops binding above 7,500; stage C runs it at W 20,000 and 10,000 (level with no window, 1.07× W 7,500).
- **Session:** started by Ritvik on login10 on 2026-12-08, in VS Code rather than tmux.
- **Project:** csc710 (`#SBATCH -A csc710`; Lustre under `/lustre/orion/csc710/`). `showusage` on 2026-12-08: 20,000 node-hours allocated, 6,478 used, 13,522 left.
- **Budget:** at most 2,000 node-hours for this work (section 1).
- **Decisions (Ritvik, 2026-12-08):**
  - stage C runs dragonfly too, not only the PHOLD workloads (all five rows of section 5);
  - this session may edit section 7.
- **OLCF guidance,** re-checked 2026-12-08: nothing published on agents; the answer of 2026-09-01 (section 7.1) stands.
- **Sources:** cloned into `/ccs/proj/csc710/rrao/pads27/` by `scripts/frontier/clone_stageA.sh`. Every commit matches section 4; Devastator `pads27` is c73dec6 and ROSS `pads27` 348e12f. The GASNet-EX 2025.8.0 tarball is in `downloads/`.
- **Builds:** job **6119842** (frontier00255, 4 min) built every step of `scripts/frontier/build_stageA.sh` in `/ccs/proj/csc710/rrao/pads27/`, all with gcc 13.3.1:
  - the runtime with LCI's ofi backend only;
  - Charades r6 with the paper's flags;
  - ROSS on cray-mpich 9.1.0;
  - Devastator on GASNet ofi/cxi at `p16w7` and `p8w14` (2 nodes at 8 × 7 and 4 × 14).
- **Gate:** job **6119896** (frontier[07294,09344], 12 min; `scripts/frontier/gate_stageA.sh`).
  - Test tier: 36/36 with `--launcher srun-plain`.
  - Counts: one per workload in Charades (htram, direct sends, one process), Devastator and ROSS. σ 2,000 PHOLD commits 440,561,386, dragonfly (a = 17, h = 6) 982,861,907; one Charades digest.
  - Readbacks: right.
  - The job printed `GATE FAIL` because ROSS's dragonfly run hit the 360 s cap. Its count came from interactive allocation **6120080** (frontier[05704,05709]) with `FI_CXI_RX_MATCH_MODE=software`. The gate script now runs ROSS that way.
- **ROSS on Slingshot (decided by Ritvik, 2026-12-08: option (b) of §289):**
  - PHOLD workloads: ROSS `pads27-early-anti` (0151c04 = `pads27` + the anti-message fix; `/ccs/proj/csc710/rrao/pads27/ROSS-early`) with `--read-buffer=64`. This ran 1.87× stock at 1 buffer on σ 2,000 at 2 nodes (§289).
  - Dragonfly: stock ROSS `pads27` (348e12f) with `--read-buffer=1`, as in the paper. More buffers did not help there.
  - Both with `FI_CXI_RX_MATCH_MODE=software`.
  - The paper's Frontier table states this, and Stampede3's ROSS rows do not change.
- **Node-hours used by this work:** 882.55 of 2,000 (6119842: 0.07; 6119896: 0.40; 6120080: 0.66; 6120428: 0.03; 6120471: 1.19; 6121745: 0.07; 6121788: 0.41; 6121965: 0.93; 6122633: 2.35; 6123739: 2.09; 6130813: 0.03; 6130840: 8.80; 6131213: 45.30; 6132314: 110.38; 6143684: 0.01; 6143727: 87.82; 6143728: 52.94; 6143729: 59.18; 6159759: 0.02; 6159856: 0.20; 6159985: 35.84; 6164449: 0.05; 6164510: 0.18; 6164515: 26.67; 6164420: 165.72; 6166660: 0.21; 6179357: 0.06; 6179397: 16.53; 6179937: 0.00; 6179945: 0.08; 6179957: 41.39; 6181264: 0.10; 6179121: 194.70; 6189644: 0.14; 6189660: 27.73; 6190192: 0.14; 6190986: 0.00; 6191110: 0.14).
- **Next:**
  - Stage C (§297) is done: the Devastator build (job 6130813), Cpre16 (job 6130840, §300), Cpre (job 6131213, §301), Cp1 (job 6132314, §308), Cp2 (6143727), Cd (6143728) and Cd64 (6143729) (§314). Stage C took 364.46 node-hours. Since §308 Charades runs with `--chdir=/tmp` (its per-PE gvt files stay off Lustre).
  - Grid edges (Charades σ 100 W 600 at 32–64 nodes, Devastator σ 100 W 250 at 1–4, Charades lookahead 10 W 100 at 64): not widened, left as reported (Ritvik, 2026-12-11).
  - Open, for Ritvik: how the Frontier table goes into the paper (PAPER.md item 8).
  - 128 and 256 nodes (§315): build and x2 (smoke test), then x128pre, then x128 with x256pre, then x256, each after the one before has been read. Build 6159759 (p1024w7 and p2048w7, 56 s) and x2 6159856 (25 runs ok, counts equal Cpre's, KVS check ok) passed on 2026-12-11; x128pre 6159985 passed (§319), x128 6164420 queued (the paper's build). Ritvik chose (2026-12-12) a newer LCI for 256 nodes: LCI pads27-psm2-allgather (cfa1ba3 = 82ff447 + upstream 0674802, start-up only) in separate trees (`lci-pads27-ag`, `charm-pads-ag`, `charades-r6-ag`, `htram-ag`); its 2-node A/B check passed (§320); x256pre and x256 run on it. x256pre 6164515 passed (§324): Charades starts in 4.7–7.3 s at 2,048 processes, x256 projected 51 min / 217 node-hours and queued (6166660, limit 1:30); Charades' uniform falls to 836–1,017 M ev/s (GVT round 3.6 ms vs 1.0 at 128 nodes), the other workloads scale smoothly. x128 6164420 done (§327): 75 runs ok, Charades ÷ Devastator 0.93–2.26, each 0.03–0.26 below 64 nodes'. x256 6166660 stopped at a ROSS-cap check (fixed afc54ab), resubmitted as 6179121 (limit 1:30). Traced runs (§328, Ritvik 2026-12-14: why the GVT round grows with process count; 8 × 7 and 4 × 14 at 64 and 128 nodes, `scripts/frontier/traceG.sh`): smoke test T2 6179357 passed, T128 6179397 done (§329): at 512–1,024 processes every PE contributes at pickup, so a round = pickup + GVT-result step + cross-process reduction (floor 44–62%); uniform 4 × 14 is 1.35× 8 × 7 at 128 nodes (0.87 at 64). Allreduce test (§330, Ritvik 2026-12-14): smoke a2 6179945 passed (16 runs, ARGV checks, allreduce level at 2 nodes); a128 6179957 done (§332): 48 runs ok; the allreduce shortens the advance 11–42% everywhere, but a wave completes exactly a third of the buckets every PE has passed, so runs take more rounds: allreduce ÷ default σ 2,000 0.84–0.95, uniform 0.98–1.00 at 512 processes and 1.50 at 1,024; defaults unchanged, `--gvt-ask-ahead` at scale suggested to Ritvik; a 12-minute Lustre write stall cost 25 of its 41.39 node-hours. Ask-ahead test (§333, Ritvik 2026-12-14: `--gvt-ask-ahead=-1` × each reduction, a128's cells): smoke k2 6181264 failed before any run (17:24-17:27): the probe's srun got "Unable to confirm allocation ... Socket timed out on send/recv operation" while Slurm's primary controller was down; the script is not at fault. Paused by Ritvik 2026-12-14 (OLCF system issue); resumed 2026-12-16 at his word: k2 6189644 passed (32 runs ok; ask-ahead gives completed ÷ valid 0.500 as the code says, but at 2 nodes no more buckets per wave and 0.95× the rate); k128 6189660 done (§339): 96 runs ok; ask-ahead slows Charades (0.77–0.99× with the default reduction, 0.85–1.01× with the allreduce) because PEs get less far per round and each event costs 8–30% more; it stays off. Wider-window test (§340, Ritvik 2026-12-16: fixed W 600–4,800 and the controller with longer periods at 128 nodes, plus a level-5 pair): smoke w2 6190192 passed (26 runs ok; at 2 nodes the window does not bind, and above W 1,200 the deadline horizon, which follows W, sends 78–99% of events one per message); w128 6190986 cancelled unrun at Ritvik's word to add `--blocked-time=1` to the traced runs (his §339 note: µs per event counts passes spun at the window's edge); w2 rerun 6191110 passed (blocked at the window's edge 41–42% of PE time at W 600 and 46–52% at W 1,200 at 2 nodes, about 0 at W 2,400 and above); w128 6191696 queued (limit 0:40). x256 6179121 done 2026-12-15 (§338): 72 runs ok, one count per workload; Charades ÷ Devastator 1.16 / 0.92 / 0.83 / 1.70 / 1.19 (σ 100, σ 2,000, lookahead 10, dragonfly, uniform); ROSS leads uniform at 256 nodes; §315 closed at 423.59 node-hours. `stageC.sh x...` modes; `PMI_MAX_KVS_ENTRIES` = 2 × P² for Charades above 64 nodes; 512 nodes is out of reach with the paper's LCI.
  - ROSS's caps for the timing jobs are in `scripts/frontier/stageC_caps.txt` (§301); its dragonfly run took 617 s at 64 nodes in Cd64.
  - **Placement check, requested by the Anvil session (2026-12-11):** on Anvil, `srun --relative=<i>` did not keep side-by-side streams on their own nodes (§316). Stage C here used it for its streams (Cpre16 6130840, Cpre 6131213, Cp1 6132314, Cp2 6143727, Cd 6143728, Cd64 6143729). For each, `sacct -j <id> -n -P -o JobID,JobName,NNodes,NodeList,Start,End` should show every step of a stream's size on that stream's nodes; `jobs/charades-data/anvil/22643111/placement.py` does this check for Anvil's layout (stream offsets and the hydra start-time correction would change). §301's agreement with Cpre16 (arm medians 0.977–1.050) argues against collisions but does not rule them out.
  - The dragonfly shapes for stage C are proposed in section 7.4.

## 4. Code to build

These are the commits the paper's Stampede3 runs used (source: `jobs/README.md`). Build exactly these, so that only the machine changes.

| component | repository and commit | notes |
|---|---|---|
| Charm++ | charmplusplus/charm, commit 9d6a55780 (branch `recharm`) | `contrib/reconverse` at the Reconverse commit below |
| Reconverse | charmplusplus/reconverse, branch `pads27-runtime`, 75719d5 | the `pads-perf` runtime (message pool, TLS initial-exec, shared-memory pool rewrite) |
| LCI | ritvikrao/lci, branch `pads27-psm2`, 82ff447 | upstream ca88ce2c plus psm2; its ibv and ofi backends are upstream's. Pass it with `--with-cmake-args=-DFETCHCONTENT_SOURCE_DIR_LCI=<tree>` |
| htram | UIUC-PPL/htram, 978e065 | pin it: master has moved past it |
| Charades | this repository, 9f7480a (`charades-r6`) | F1 used 85a2aad (`charades-r5`); r6 adds the PP settings with the old defaults |
| Devastator | ritvikrao/devastator, branch `pads27` | GASNet-EX 2025.8.0; one binary per layout (processes and workers are compile-time constants) |
| ROSS | ritvikrao/ROSS, branch `pads27` | models phold-gauss, traffic, dragonfly; built with the machine's MPI |

**How Stampede3 built them** (adapt; don't copy paths):
- **Runtime:** `jobs/stampede3/build_perf.sh`:

  ```
  ./build charm++ reconverse-linux-x86_64 --with-production -jN \
    "--with-cmake-args=-DFETCHCONTENT_SOURCE_DIR_LCI=<lci tree>"
  ```

- **Charades:** `jobs/stampede3/build_r5.sh` and `build_r5_apps.sh`.
  - `src/config.mk` from `src/config.mk.template` (absolute paths, `HTRAM_DIR` set).
  - Then `make` in `src/`, `models/phold/simple`, `models/dragonfly` (`models/traffic` if needed).
  - The scripts check the binaries with `strings` for features and with `ldd` for the runtime they link.
- **Devastator:** `stampede3/build_stampede3.sh` in the fork.
  - It already has an `ibv` conduit option and the PMI2 spawner, and builds `bench/<model>.cxx` per layout.
  - Its Python must be 3.9 or 3.10 (`brutal` breaks on 3.12 and later).
  - Never build on a login node.
- **ROSS:**

  ```
  cmake -S . -B build -DROSS_BUILD_MODELS=ON -DCMAKE_BUILD_TYPE=Release && cmake --build build -j
  ```

  with the MPI module loaded (never `CC=mpicc`).

**Use one compiler for all three engines on a machine**, and record its version here. Stampede3 used gcc 13.2.0.

## 5. Workloads, sizes and arms

Taken from F1's and F5's job scripts (`jobs/charades-data/f1/scale240.slurm`, `f5scale240.slurm`). Charades runs go through `scripts/stampede3/ctl_sweep.sh`, whose header documents every knob. Devastator runs go through the fork's `stampede3/run_phold.sh`.

**Common to PHOLD:**
- 128 LPs per PE in every engine (Charades `LPS_PER_PE=128`, 16 LPs per chare; Devastator `LPS_PER_RANK=128`; ROSS `--num-lps` = ranks × 128).
- 15 start events per LP.
- CLCG4 random numbers (`--rng=clcg4` in Devastator).
- ROSS: `--extramem=800000 --read-buffer=1`.

Weak scaling keeps LPs per PE fixed, so the total LP count follows the PE count.

**Workloads for the other-network check** (Charades workload strings as `ctl_sweep.sh` takes them):

| workload | Charades | end time | Charades arms | Devastator W | ROSS |
|---|---|---|---|---|---|
| σ 100 | `gauss:100:1000:100`, PP 2,048 | 2,048,000 | controller `mb:0`, `w:300`, `w:400` | 500, 1,000, 2,000 | optimistic batch 16, GVT interval 64; conservative; optimistic with its window |
| σ 2,000 | `gauss:100:1000:2000`, PP 512 | 2,048,000 | same | same | same |
| uniform | `steady:100:1000:1.0`, PP 512 and WPs 512, and padded local 1 (`--agg-mode=2 --agg-buffer=512 --agg-pp-local=1 --agg-pp-pad=1`, §284) | 2,048,000 | same | same, with `--remote=1.0` | same, with `--remote=1.0` |
| lookahead 10 σ 2,000 | `gauss:10:200:2000`, PP 512 and WPs 512 | 512,000 | `mb:0`, `w:50`, `w:100` | 100, 200, 400 | same |
| dragonfly | `dragonfly:<a>:<h>:4:1:500:300000`, WPs 512, buckets of 1,000 ps; direct sends at W 10,000 and 20,000 | 310,000,000 ps | `mb:0`, `w:10000`, `w:20000` | 10,000, 20,000, 40,000 | optimistic batch 2, GVT interval 64, windows 2,500, 5,000, 7,500 |

**Notes on the table:**
- **Windows:** these are Stampede3's best windows. Calibration (stage B) checks them on each machine and widens the grid if the best lands at an edge.
- **Charades runtime flags on Stampede3:** `+lci_ndevices 23 +pemap 2-46:2,3-47:2 +mempool_remote_free`, launched under `numactl --localalloc`. The pemap and device count change with the machine's layout (sections 6.4 and 7.4).
- **Dragonfly shapes depend on the PE count.** A dragonfly has R = a·(a·h + 1) routers, with p = 4 terminals per router. Charades needs h even. Keep about 15 routers per PE (Stampede3: 14.0–15.9) and h/a between 0.31 and 0.63 (`results/applications.md`, the shapes table). Recompute (a, h) for each node count on each machine, and record the table here before stage C.

**Correctness reference.** A workload's committed count depends only on the total LP count and the workload, not on the layout or the engine. So the gate compares:
- the three engines with each other at the same size;
- each with a one-process Charades run of the same size.

No Stampede3 file is needed.

## 6. Anvil

### 6.1 Machine and access

- **Nodes:** 2 × AMD EPYC 7763 per node, 128 cores, no SMT; HDR InfiniBand, one HCA (`mlx5_0`).
  - Cores 0–63 are socket 0 and 64–127 socket 1.
  - 8 NUMA domains of 16 cores (domain k = cores 16k to 16k+15).
  - **Login nodes are different hardware** (EPYC 7543, 32 cores): never time or read topology there.
  - **`numactl --localalloc` does not set a policy here** (§343, 2026-12-17). The `numactl` in `PATH` is Spack's 2.0.14, and `numactl --localalloc numactl --show` prints `policy: default`. Automatic NUMA balancing (`numa_balancing` = 1) therefore scans every process launched that way, unlike on Stampede3 (§164). `--preferred`, `--membind` and `--cpunodebind` do set a policy.
  - **Every node holds about 8 GB of huge-page memory that isn't ours in one NUMA domain** (the domain differs by node; §343). On some nodes that domain has only 4–6 GB left in free 2 MB blocks.
- **Access:** key auth from the Mac: `ssh anvil.rcac.purdue.edu '<cmd>'` (user x-rrao). Shell state does not persist between commands, so every command and every job script sets up its own environment.
- **Allocation:** asc050025, shared with the group. `mybalance` shows the balance.
- **RCAC rules** (read 2026-12-08: docs.rcac.purdue.edu/userguides/anvil/using_ai_agents/ and rcac.purdue.edu/policies/frontenduse):
  - **Agents act as the user,** over the user's own ssh access.
  - **Login nodes** are for job preparation and submission, editing, file transfers, compiling small things and monitoring. They are not for anything large, long, multi-threaded or CPU-heavy; such processes are killed without warning.
    - In practice: clones and downloads on the login node; every build, test and run in a job.
  - **No unbounded background processes or retry loops.** Every polling loop needs an end condition and a time limit, and polls every few minutes.
  - **Confirm with Ritvik before bulk or recursive deletes.**
  - **No rule on choosing nodes was found;** our own rule (section 2) applies anyway.
- **Source:** charm-notes `machines/anvil.md`, which has many more measured details. Read its run-idiom sections before stage B.

### 6.2 File systems

- **`$HOME`:** 25 GB. Do not build there.
- **`$PROJECT`** (`/anvil/projects/x-asc050025`): the file quota was 92% full on 2026-12-08 (963.9K of 1M files, shared). A Charm++ build is hundreds of thousands of files, **so build in `$SCRATCH`** (`/anvil/scratch/x-rrao`, 1M-file quota, 19% used). Scratch is purged: the Anvil file-management page gives 30 days since last access (RCAC's general policy says 60 on most clusters). Touching files to dodge the purge is a policy violation. The builds stay in use through January; if one is purged, rebuild it.
- **Job output:** `$SCRATCH`. Copy results to the Mac (`~/charades-data/anvil/<job>/`) after each job.

### 6.3 Builds (stage A)

- **Modules:**
  - default `gcc/11.2.0 openmpi/4.0.6 libfabric/1.12.0 numactl`;
  - add `python/3.9.5` (required: LCI's binding generator needs Python ≥ 3.8; also right for Devastator's `brutal`) and `hwloc` (without it, CPU affinity is silently compiled out);
  - CMake ≥ 3.21 (LCI's vendored ucx sets `C_STANDARD 17`). The `cmake/3.20.0` module fails at the generate step, so use the pip CMake in `~/.local/bin` (section 3);
  - `gcc/14.2.0` and `openmpi/4.1.6` also exist.
  - Pick one gcc for all three engines.
- **Where:** build on a compute node: `shared` or `debug`, with an explicit `-n`/`-c` (a `-N 1` request on `shared` gets one core).
- **Runtime:** the command in section 4.
  - Check in `CMakeCache.txt` that `RECONVERSE_ENABLE_CPU_AFFINITY` is ON and that LCI's network backends include ibv.
  - At run time LCI uses ibv by default; don't set the Stampede3 `env.sh` variables (`LCI_ATTR_BACKEND=ofi`, PSM2).
- **Devastator:** adapt `build_stampede3.sh` into `scripts/anvil/` (or the fork) with conduit `ibv` only.
  - Find Anvil's PMI2 library (`--with-pmi-home`) on a compute node.
  - `LAYOUTS` are the layouts chosen in stage B, times the node counts.
- **ROSS:** openmpi (or mvapich, if a module exists; check `module avail`), Release, models on.
- **Scripts:** put each verified script in `scripts/anvil/` with a README line, like `scripts/stampede3/`.

### 6.4 Launch and layouts

- **Launch:** `srun --mpi=pmi2` (verified for Reconverse on Anvil, 2026-09-13).
  - An `--cpus-per-task` in the `sbatch` header leaks into every `srun`: `unset SLURM_CPUS_PER_TASK` and give each `srun` its own `-c`.
  - Reconverse takes exactly one of `+pe`, `+ppn`, `+p`.
- **Layouts to calibrate (stage B):**
  - 2 × 63 (one process per socket, one core free, as Stampede3's 2 × 23);
  - 4 × 31;
  - 8 × 15 (one process per NUMA domain);

  each with `+lci_ndevices` equal to the PEs per process and a `+pemap` inside the process's cores.
  - Devastator: the same process counts (workers = PEs).
  - ROSS: 128 ranks per node.
  - Choose each engine's best layout at 2 nodes.
- **Partitions:**

  | partition | max nodes | max wall | notes |
  |---|---|---|---|
  | `wholenode` / `standard` | 16 | 4 days | whole nodes; 689 allocated, none idle on 2026-12-08: submit early |
  | `wide` | 56 | 12 h | same nodes |
  | `debug` | small | short | stage A |
  | `shared` | 1 | — | stage A |
  | `highmem` | 1 | — | often idle; fine for 1-node work |

  Use `sbatch --test-only` to see the expected start time.

## 7. Frontier

### 7.1 Machine and access

- **Nodes:** one 64-core AMD EPYC per node, 56 cores usable (cores 0, 8, …, 56 are reserved), SMT 2, plus 8 GPUs (unused here); Slingshot-11.
- **Access:** SecurID login only; ssh multiplexing is disabled, so nothing can be driven from the Mac. Ritvik logs in, starts tmux, and runs Claude Code on the login node.
- **OLCF's conditions** (answer to the group, 2026-09-01):
  - an agent on a login node is allowed;
  - the user is responsible for what it does;
  - no long-lived or unscoped credentials are given to it;
  - the PI must be aware.

  Re-check OLCF's current guidance before starting (2026-12-08: nothing published; the answer above stands).
- **Project:** csc710. Record its node-hour balance in section 3 at the start of the first session.
- **Source:** charm-notes `machines/frontier.md` (measured details from a 128-node campaign).

### 7.2 File systems

- **Builds:** in the project home area (`/ccs/proj/<project>/...`), not user home (50 GB) and not Lustre (purged).
- **Runs:** on Lustre Orion (`/lustre/orion/<project>/proj-shared/...`), purged after about 90 days.
- **Results:** summaries go into this repository (`jobs/charades-data/frontier/`), because the Mac cannot reach Frontier.

### 7.3 Builds (stage A)

- **Modules:** `module load PrgEnv-gnu gcc-native/13.2 cmake hwloc cray-python/3.10.10`, with `CC=gcc CXX=g++`. Checked 2026-12-08 under cpe/26.03: gcc 13.3.1, cmake 3.31.11, hwloc 2.13.0, Python 3.10.10, cray-mpich 9.1.0, libfabric 2.3.1, cray-pmi 6.1.17.
  - gcc 13 for all three engines, as on Stampede3 (13.2.0). Name the compilers: `/usr/bin/c++` is gcc 7.5, and CMake picks it otherwise.
  - Python 3.10, not the `python` module (3.14.3): Devastator's `brutal` breaks on 3.12 and later. LCI needs 3.8 or later.
  - Batch scripts must source lmod first (`source /opt/cray/pe/lmod/lmod/init/bash`). Never pipe a `module` command: the pipe runs it in a subshell, and the load is lost.
- **Runtime:**
  - LCI over ofi with the cxi provider (LCI build option `LCI_NETWORK_BACKENDS=ofi`; at run time `FI_PROVIDER=cxi`).
  - Pass hwloc with `--with-cmake-args="-DHWLOC_ROOT_DIR=$OLCF_HWLOC_ROOT"`. A bare `-D...` on the build line becomes a compiler flag.
  - Check `RECONVERSE_ENABLE_CPU_AFFINITY` is ON.
- **Devastator:** GASNet's ofi conduit with provider cxi, Devastator's own default (its configure flags were written for Perlmutter). Find out how GASNet's spawner starts under Frontier's `srun`, and record it.
  - The fork's `build_stampede3.sh` has no cxi case, so `scripts/frontier/build_stageA.sh` calls brutal itself.
  - On HPE Cray EX, GASNet's configure picks Cray PMI (`--with-pmi-version=cray`). The spawner is `pmi`, so plain `srun` should start it; the gate checks this.
- **ROSS:** `cray-mpich` (in PrgEnv-gnu); MPI found by CMake.
  - Run it with `FI_CXI_RX_MATCH_MODE=software`. Software matching beat hardware at every read-buffer count (§289); with `--read-buffer=1` and the NIC's matching, its GVT took 368 allreduces per GVT (§287).
  - The setup per workload (Ritvik, 2026-12-08): PHOLD on `pads27-early-anti` (0151c04, the anti-message fix) with `--read-buffer=64`; dragonfly on stock `pads27` with `--read-buffer=1` (§289).
  - Even so, ROSS runs far below its one-node rate across nodes (§289).
  - ROSS writes `ross_all_lp_stats/` into the working directory, so run it from the output directory.
- **Charades' test runner:** `tests/test.py` hard-coded `srun --mpi=pmi2`, which on Frontier starts N one-process jobs instead of one job.
  - Fixed 2026-12-08: `--launcher srun-plain` runs plain `srun`, with `--network=single_node_vni` on one-node steps.
  - Every srun run now also fails unless `Starting Reconverse with <N> process` appears exactly once, with the launched N.
  - The r6 tree's `tests/test.py` is the same as main's apart from this change, so the gate copies main's into it.

### 7.4 Launch and layouts

- **Plain `srun`, never `--mpi=pmi2`.** Gate every multi-process run on the output line `Starting Reconverse with <N> process`, which must appear exactly once.
- **Environment:**
  - `export PMI_MAX_KVS_ENTRIES=300000`. The paper's LCI (82ff447, upstream ca88ce2c) starts its ofi backend with an all-to-all that writes one PMI key per pair of processes (`src/network/ofi/backend_ofi.cpp:340`), so P processes need about P² entries. 1,000 fails at 32 processes (charm-notes `machines/frontier.md`, 2026-09-27); 64 nodes at 8 processes per node need 262,144. Upstream LCI since 06748025 writes one key per process; the paper's does not;
  - `SLURM_CPU_BIND=none SRUN_CPU_BIND=none`;
  - `unset SLURM_CPUS_PER_TASK`;
  - LCI's packet pool: `LCI_ATTR_PACKET_SIZE=65536`, as on Stampede3, and `LCI_ATTR_NPACKETS=16384` (1 GB per process, 8 GB per node).
    - LCI registers packet size × packets per process, and a node's processes share one registration budget: 28 GB per node failed (`register_memory ... No space left on device`) and 4 GB worked (ACIC, 2026-09-29). Stampede3's pool, 4 GB per process, would be 32 GB per node at 8 processes.
    - Reconverse lowers each device's posted receives to fit half the pool, but not below 1,024.
    - Stage B checked the pool size (results §291): 8,192 and 32,768 packets run within −1.9% to +1.0% of 16,384, which stays.
  - All of this is in `scripts/frontier/env.sh` (Charades only). Devastator's GASNet sets its own `FI_CXI_*` values unless they are already set, so `scripts/frontier/run_deva.sh` clears Charades' values.
- **Network:**
  - multi-node: `--network=job_vni`, as in Ritvik's FoF runs;
  - one node: `--network=single_node_vni`, because the CXI provider fails without a VNI.
  - This holds per step. A one-node step inside a multi-node allocation (stage C's 1-node streams, the gate's one-process runs) needs `--network=single_node_vni` on its own `srun`. Without it, LCI fails in `fi_domain` with "Function not implemented", and so does GASNet (its bug 4652).
- **NICs:** a Frontier node has four (cxi0–cxi3, one per NUMA domain).
  - LCI opens the first cxi device libfabric lists unless `LCI_ATTR_DEVICE_NAME` names one.
  - GASNet does the same unless `GASNET_OFI_DEVICE*` is set. Its ofi-conduit README gives Frontier's map: `GASNET_OFI_DEVICE_TYPE=Node` with `GASNET_OFI_DEVICE_0..3=cxi2,cxi1,cxi3,cxi0`.
  - So by default every Charades and Devastator process on a node shares one NIC. cray-mpich (ROSS) assigns NICs by `MPICH_OFI_NIC_POLICY`; check what its default does.
  - Stage B measured it (results §291): the nearest NIC is within ±0.6% of the default for both engines at 2 nodes, so both keep the default.
- **LCI devices:** `+lci_ndevices` × `+backend_poll_thread` must equal ppn, or the run hangs at start. Devices are capped near 7 per process (112 per node fails registration).
- **Measured Reconverse layout** (FoF, up to 128 nodes):
  - 8 processes × 7 PEs per node, with `--ntasks-per-node=8 --cpus-per-task=14 --threads-per-core=2`;
  - `srun --cpu-bind=none --distribution=block:block`;
  - `+ppn 7 +pemap 1-7,9-15,17-23,25-31,33-39,41-47,49-55,57-63 +lci_ndevices 7 +backend_poll_thread 1`.

  Calibrated 2026-12-08 (results §291): 8 × 7 for Charades and Devastator. At 2 nodes, 4 × 14 runs Charades at 0.87–0.98 and Devastator at 0.60–0.76 of it.
- **Dragonfly shapes** (proposed 2026-12-08, for 56 PEs per node). The criteria are those of `results/applications.md`'s shapes table: h even, p = 4, 14.0–15.9 routers per PE, h/a 0.31–0.63, fewer than 2^20 LPs. Within those, the smallest imbalance (the most-loaded PE ÷ the mean; lower is better):

  | nodes | PEs | a | h | routers | routers per PE | h/a | most-loaded PE ÷ mean |
  |---|---|---|---|---|---|---|---|
  | 1 | 56 | 12 | 6 | 876 | 15.64 | 0.50 | 1.023 |
  | 2 | 112 | 17 | 6 | 1,751 | 15.63 | 0.35 | 1.023 |
  | 4 | 224 | 21 | 8 | 3,549 | 15.84 | 0.38 | 1.010 |
  | 8 | 448 | 24 | 12 | 6,936 | 15.48 | 0.50 | 1.033 |
  | 16 | 896 | 33 | 12 | 13,101 | 14.62 | 0.36 | 1.026 |
  | 32 | 1,792 | 45 | 14 | 28,395 | 15.85 | 0.31 | 1.010 |
  | 64 | 3,584 | 45 | 28 | 56,745 | 15.83 | 0.62 | 1.011 |

  - The imbalance reaches 1.023–1.033 at 1, 2 and 8 nodes, against at most 1.011 on Stampede3. At 1 node (12, 6) is the only shape within the criteria.
  - All three engines place routers the same way, so the imbalance is the same in each.
- **Noise:** across allocations the FoF campaign could not resolve differences under about 4%. Compare only within one allocation.
- **Walltime:** jobs of 1–91 nodes are limited to 2 h, with four eligible jobs per user (charm-notes, 2026-09-27). The `debug` QOS (`-q debug`) allows 2 h and one job at a time; on 2026-12-08 it projected a 1-node job's start about 2 h sooner than `batch`, and a shorter time limit gained nothing in `batch`. Split the series into jobs that fit.
- **Charades at scale:** it has never run with 8 processes per node at these node counts (512 processes at 64 nodes, against 128 at Stampede3's 64 nodes). Go 2 → 8 → 16 → 64 nodes and stop at the first failure.

## 8. The gate (stage A, each machine)

1. **Charades' test tier on 2 nodes**, the configs F1's gate used:

   ```
   python3 test.py --tier change --no-build --launcher srun --nodes 2 --model "Simple PHOLD" \
     agg_deadline_bucket_pp agg_inputbuf_bucket_wps bucket_window agg_bucket_pp \
     agg_ctl_measured_bucket_pp ctl_measured_bucket
   ```

   Pass: no failure, no timeout. On Frontier, `--launcher srun-plain` (section 7.3).
2. **Counts:** σ 2,000 PHOLD and dragonfly at 2 nodes. Equal committed counts in Charades (htram and direct), Devastator and ROSS, equal to Charades in one process at the same size.
3. **Readbacks:** the process count line, the CPU affinity print, and `ldd` showing the runtime built in step A.

Record the result in section 3, and in a short section in `results/networks.md`.

## 9. Calibration and series (stages B and C)

- **Stage B (2 nodes):**
  - the layouts of section 6.4 or 7.4 for each engine;
  - then each engine's window grid on σ 2,000, uniform and dragonfly;
  - widen any grid whose best is at an edge.

  Output: the chosen layout and grid per engine, and the probe's reference rate.
- **Stage C (the F1 pattern):**
  - one allocation of 16 nodes (Frontier: up to 64);
  - the 8-, 4-, 2- and 1-node streams side by side with `srun --relative` (Anvil: `--nodelist` from the job's node list, section 2), node 0 left idle, then the full size alone; check each step's nodes with `sacct`;
  - 3 reps, 5 at the largest size;
  - engines and arms interleaved, order flipped each rep;
  - the probe run first.
- **Template:** `jobs/charades-data/f1/scale240.slurm`. Replace its `-w` node lists with `--relative`, its paths and its Stampede3 environment.

## 10. Results and the notebook

- **Raw data:**
  - Anvil: `$SCRATCH/charades-runs/<job>/`, copied to `~/charades-data/anvil/<job>/` on the Mac;
  - Frontier: `/lustre/orion/.../charades-runs/<job>/`, with the summary files in `jobs/charades-data/frontier/<job>/`.
- **Notebook:** a new topic file `results/networks.md`, with a row in `results/INDEX.md` for every section.
  - Section numbers come from INDEX: `git pull`, take the next number, and commit and push a stub at once, so the two sessions never take the same one.
  - Run `scripts/results_tidy.py` after editing.
- **Analysis:** reuse the Stampede3 summaries (`scripts/stampede3/ctl_summary.py`, `gauss_summary.py`, `deva_summary.py`) and the F1 table scripts in `jobs/charades-data/f1/`.
- **Commits:** by path (`git add results/ jobs/ MACHINES.md`), never `commit -a`.
