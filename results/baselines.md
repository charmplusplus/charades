# ROSS and Devastator as baselines

First runs and feasibility, ROSS's optimism window on PHOLD, and the Mac checks that both engines commit Charades' counts. Part of the Charades results: the current paper tables are on the front page, [../RESULTS.md](../RESULTS.md), and every section's date, job, status and file is in [INDEX.md](INDEX.md). Sections keep the numbers (§N) they had in the single RESULTS.md they came from (split 2026-11-07); "section N" anywhere means §N.

| § | date | status | section |
|---|---|---|---|
| 241 | 2026-11-06 | current | RW results: ROSS's window gains PHOLD only 1.00–1.04× at 4 nodes, because ROSS without it already commits 9… |
| 305 | 2026-12-09 | design | Devastator's process layout on Stampede3: 2 × 23 against 4 × 11, 6 × 7 and 8 × 5 per node at 2 nodes |
| 307 | 2026-12-10 | current | DL results: on Stampede3, Devastator runs 1.12–1.56× faster in smaller processes on the five workloads that… |
| 309 | 2026-12-10 | design | DLS: Devastator's layouts at 1–64 nodes on Stampede3, with Charades' controller in the same allocation |
| 317 | 2026-12-11 | current | DLS results at 1–32 nodes: in its best layout Devastator runs 1.10–1.73× faster than at 2 × 23 on the five work… |
| 318 | 2026-12-11 | design | DLS edge windows: the 64-node job with wider windows, and a follow-up at 8–32 nodes |
| 321 | 2026-12-12 | current | DLS edge-window results: §317's best arms stand, Charades ÷ Devastator within 0.04 of §317; the 64-node job stopped at its probe; some Devastator runs lose about 30 s |
| 322 | 2026-12-12 | design | Devastator's 30-second stalls on Stampede3: a diagnostic job at 32 nodes |
| 323 | 2026-12-12 | results | STALL results: Devastator's lost time is a slow phase with GVT rounds of 166–173 ms instead of 5–6 ms, close to libpsm2's 160-ms resend timeout (not the cause: §331) |
| 326 | 2026-12-14 | design | Devastator's slow phases: libpsm2's resend timeout (20:80:2) against the default, 32 nodes |
| 331 | 2026-12-14 | current | RTO results: Devastator's slow phases with libpsm2's resend timeout shortened |
| 334 | 2026-12-14 | design | DLS at 64 nodes with Devastator's slow phases detected and set aside |
| 335 | 2026-12-16 | current | DLS results at 64 nodes with Devastator's slow runs set aside |
| 14 | 2026-10-21 | historical | External baselines, Mac feasibility |
| 16 | 2026-10-21 | historical | ROSS on Stampede3, first runs (same job) |

## Current

Current findings, and designs with their results, in the order they were written.

### §241 · RW results: ROSS's window gains PHOLD only 1.00–1.04× at 4 nodes, because ROSS without it already commits 97.9–99.3% of the events it executes; σ 100 at 1 node is the exception (1.23×) (2026-11-06; skx-dev batch job 3688911, 5 nodes)

> **Status: current.** Design and predictions in section 240 (C6).
> - **Job:** 10 minutes of runs (11:48–11:58); 96 runs, all finished. The skx copy 3688912 was cancelled before it started.
> - **Data:** `~/charades-data/f1/rosswin240/rosswin_j3688911/`; summary `~/charades-data/f1/rosswin240_summary.py`, output `rosswin240/j3688911_summary.txt`.
> - **Counts:** within each workload and node count, every window commits the same events.
> - **The file F1 reads** (`$WORK/charades-runs/f1_240/ross_windows.txt`) was written before any F1 job started. It holds W 250 (σ 100), 500 (σ 500, 1,000 and 2,000), 1,000 (σ 4,000), 100 (both lookahead-10 workloads) and 0 (uniform, where no window beat none). So F1 runs one ROSS window arm on seven workloads, and none on uniform.

ROSS optimistic, batch 16 / GVT interval 64, A0's run length (end time 512,000; lookahead 10: 128,000), 1 rep. Rates in M committed events/s, higher is better. Efficiency is committed ÷ executed events, in %. Gain is the best window's rate ÷ the rate without a window, higher is better.

| workload | 1 node, no window: M ev/s (efficiency %) | 1 node, best window: W, M ev/s | gain, 1 node | 4 nodes, no window: M ev/s (efficiency %) | 4 nodes, best window: W, M ev/s (efficiency %) | gain, 4 nodes |
|---|---|---|---|---|---|---|
| σ 100 | 13.98 (93.3) | 250, 17.17 | **1.23** | 56.61 (97.9) | 250, 58.71 (99.99) | 1.04 |
| σ 500 | 10.58 (98.9) | 2,000, 11.02 | 1.04 | 39.05 (98.9) | 500, 39.88 (99.89) | 1.02 |
| σ 1,000 | 9.10 (99.2) | 1,000, 9.14 | 1.00 | 34.18 (99.1) | 500, 34.51 (99.95) | 1.01 |
| σ 2,000 | 8.83 (99.3) | 500, 8.91 | 1.01 | 28.56 (99.2) | 500, 28.82 (99.97) | 1.01 |
| σ 4,000 | 8.76 (99.3) | 1,000, 8.79 | 1.00 | 27.14 (99.2) | 1,000, 27.22 (99.25) | 1.00 |
| uniform | 8.89 (99.2) | 4,000, 8.90 | 1.00 | 25.92 (99.3) | none (best window 1,000: 25.88) | 1.00 |
| lookahead 10, σ 500 | 10.56 (98.3) | 100, 10.69 | 1.01 | 38.35 (98.2) | 100, 39.02 (99.53) | 1.02 |
| lookahead 10, σ 2,000 | 8.55 (98.8) | 100, 8.68 | 1.02 | 27.87 (98.8) | 100, 28.26 (99.66) | 1.01 |

**What the job shows:**
- **A window can only remove the work ROSS rolls back, and on PHOLD there is little of it.**
  - Without a window, ROSS commits 97.9–99.3% of the events it executes at 4 nodes. The best window raises that to 99.25–99.99%, and the rate by at most 4%.
  - With one rep, the job cannot tell gains of 1–2% from the spread between runs.
- **σ 100 at 1 node is the exception.** Without a window ROSS commits only 93.3% there; W 250 raises that to 99.97% and the rate 1.23×.
  - W 250 is the lowest window tried. At 99.97% there is almost no rollback left to remove, so a narrower window could only add waiting.
- **Narrow windows cost; wide ones do nothing.**
  - At 4 nodes, W 250 runs at 0.95–0.98 of no window on σ 1,000 to uniform, and lookahead 10's W 50 at 0.98.
  - W 2,000 and 4,000 run at 0.97–1.00 of no window, at about the same efficiency: they rarely bind.
  - From 500 to 1,000 the rate is flat within 1% on σ 500–4,000, so the choice between them hardly matters.
- **Why ROSS rolls back so little on PHOLD (not tested):**
  - ROSS's GVT is synchronous: every PE stops for it every 64 passes of its scheduling loop, and each pass runs at most 16 events, so at most 1,024 events apart (`core/gvt/mpi_allreduce.c`, blocking `MPI_Allreduce`).
  - That may already bound how far one PE runs ahead of the others, leaving the window little to do.
  - On traffic and dragonfly the same window gains 1.13–1.19× and 1.35–1.48× (sections 223, 225).

**Predictions (C6):**
- **"Beats no window by 1.05–1.25× on at least five of the eight workloads at 4 nodes": wrong.**
  - It gains 1.00–1.04× on all eight.
  - Only σ 100 at 1 node (1.23×) falls in the range.
  - C6 carried over the gains on traffic and dragonfly. On PHOLD, ROSS rolls back too little for that.
- **"ROSS's best window at lookahead 100 is 1,000–4,000": wrong.** It is 250–1,000 (σ 100: 250; σ 500–2,000: 500; σ 4,000: 1,000), and no window on uniform.
- **"Charades ÷ ROSS at its best (window included) stays at least 2.0 in every F1 cell":** F1 tests this.
  - The old range was 2.42–3.02 at σ 100 and 2.4–5.3 overall, against ROSS without its window.
  - At 4 nodes the window moves ROSS's best by at most 4%. At 1 node on σ 100 it moves it by up to 1.23×.

**What follows:**
- **F1's ROSS arms use these windows.** The file was in place before any of F1's six jobs started (all still pending at 12:00).
- **In the paper,** ROSS on PHOLD is the best of optimistic, conservative and optimistic with its window, tuned per workload.
  - That answers the fairness question for every workload: ROSS's window was tried on PHOLD, traffic, dragonfly and VLSI.
  - On PHOLD it hardly changes ROSS's rate, except σ 100 at 1 node.
- **Nothing to rerun.**

### §305 · Devastator's process layout on Stampede3: 2 × 23 against 4 × 11, 6 × 7 and 8 × 5 per node at 2 nodes (design, 2026-12-09; written before any runs)

> **Status: design.** User decision 2026-12-09, after §304: check whether 2 × 23, the only multi-process layout Devastator ran in the Stampede3 tables, is its best.
> - **Job script:** `jobs/charades-data/dl305/dl305.slurm` (md5 d5c48ed7), one 2-node job on `skx-dev`, at most 1 h 55 min. **Submitted as 3811135** on 2026-12-09 at 15:47 CST (`sbatch --test-only` projected an immediate start).
> - **3811135 FAILED after 5 min 8 s (my bug), at the first preflight run, before any `srun`.**
>   - What worked: the checks passed (Devastator source 2c32fda; no source file newer than the 2 × 23 binaries), and all nine new binaries built in 2 min (`p8w11`, `p12w7`, `p16w5`; now in `$WORK/devastator/bin/ofi-psm2/`).
>   - The bug: `run_phold.sh` reads the conduit from the binary's folder name, and the job had staged the binaries in `$OUT/bin`. It printed `unknown conduit dir 'bin'` and exited.
>   - Fix: the binaries are staged in `$OUT/bin/ofi-psm2/`. Also, an empty argument array is now expanded in a form that works under `set -u` in any bash.
>   - Before resubmitting, the preflight, probe, timing loop (360 runs) and summary ran on the Mac against a fake `srun` and placeholder binaries, with the real `run_phold.sh`. Everything passed.
>   - The rerun finds the new binaries and skips the build.
> - **Resubmitted as 3811157** (md5 7dde156b) on 2026-12-09 at 16:00 CST. **It FAILED after 39 s (my design error), in the preflight.**
>   - What worked: 2 × 23 ran σ 2,000, dragonfly and traffic; 4 × 11 ran σ 2,000 and dragonfly. The CPU lists show one process per socket at 2 × 23.
>   - Traffic at 4 × 11 exited at start with `traffic: 5888 intersections not divisible by 88 ranks`. Devastator's traffic port requires the grid to divide by the rank count (`bench/traffic.cxx`, line 344). F5's 2-node grid (64 × 92) divides by 92 ranks, but not by 88, 84 or 80. I had assumed traffic's partition need not divide, as dragonfly's does.
>   - **Design change:** traffic keeps 64 intersections per rank in every layout (`--num-y` = the rank count: 92 / 88 / 84 / 80), the same weak-scaling rule as PHOLD. 2 × 23 keeps F5's 2-node grid and count. Only dragonfly must now commit one count across layouts.
>   - The other benches' size rules, read from the sources: phold-gauss needs `--num-lps` divisible by the ranks (the job passes LPs per rank instead); dragonfly needs at least as many routers as ranks (1,365 against at most 92).
>   - **Before resubmitting:** the fake `srun` now applies those three rules (it rejects the old traffic arguments with the same message), and the whole fixed job (preflight, probe, 360 runs, summary) passed against it. `run_phold.sh`'s output is now read to the end, so its "broken pipe" messages are gone.
> - **Resubmitted as 3811180** (md5 d22c208a) on 2026-12-09 at 16:05 CST. No node choice and no `--export` (`scripts/check_job_script.sh --tacc` passes).
> - **Output on `$SCRATCH`** (`/scratch/09863/rrao/charades-runs/dl305/`). The binaries and `run_phold.sh` are copied there before any run, so the runs read nothing from `$WORK`.

**Why.**
- Every Stampede3 table ran Devastator at 2 × 23 per node, one process per socket, the layout of Devastator's own Frontera runs. VLSI also tried 1 × 46 (§209: 0.87 of 2 × 23). No layout with smaller processes was tried.
- On Anvil's AMD nodes Devastator ran 2.5–5.6× faster at 16 × 7 than at 2 × 63 (§304). On Frontier, p8w14 ran up to 40% below p16w7 (§291).
- If smaller processes also pay on Stampede3, the paper's Charades ÷ Devastator ratios are too high.

**Layouts** (per node; each process has its workers plus one core for its master thread; Slurm places each process's cores in one socket):

| layout | binary at 2 nodes | `-c` | workers per node | PHOLD LPs at 2 nodes (128 per worker) |
|---|---|---|---|---|
| 2 × 23 | `p4w23` (F1's and F5's) | 24 | 46 | 11,776 |
| 4 × 11 | `p8w11` (new) | 12 | 44 | 11,264 |
| 6 × 7 | `p12w7` (new) | 8 | 42 | 10,752 |
| 8 × 5 | `p16w5` (new) | 6 | 40 | 10,240 |

- 6 × 7 has Anvil's best worker count (7 per process).
- The new binaries are built in the job by `build_stampede3.sh` (ofi-psm2, the paper's GASNet build).
  - They must come from the source of the paper's binaries: the job stops if any source file is newer than the bench's 2 × 23 binary, apart from the other benches' sources.
  - Timestamps checked on 2026-12-09: engine sources 2026-10-21, `phold-gauss.cxx` 10-22, `traffic.cxx` and `dragonfly.cxx` 11-01; binaries `phold-gauss-p4w23` 10-25 and the application `p4w23` 11-01 13:48.
- PHOLD keeps 128 LPs per worker, as Ritvik decided for Anvil (§304, (a)). So the PHOLD size follows the layout, and rates are per node.
- Dragonfly (15, 6) keeps F5's 2-node shape in every layout. Traffic keeps 64 intersections per rank, 64 × 92 at 2 × 23 as in F5 (changed after job 3811157; see the status notes).

**Workloads and windows:** F1's eight PHOLD workloads and F5's dragonfly and traffic, each with F1's or F5's sizes, launch and window grid, and `--rng=clcg4`:
- PHOLD: W 500 / 1,000 / 2,000; lookahead 10: W 100 / 200 / 400.
- Dragonfly: W 10,000 / 20,000 / 40,000. Traffic: W 1,000 / 2,000 / 4,000.

**Steps** (the job stops at the first failure):
0. Checks, the build and staging. Every binary must link libfabric, PSM2 and PMI2, find all its libraries, and read none from `/work2`.
1. **Preflight**, per layout: short σ 2,000 (to 128,000, with each process's CPU list printed), dragonfly (to 31,000,000) and traffic (to 1,200,000) runs. Each must finish, and dragonfly and traffic must commit one count across layouts.
2. **Probe:** σ 2,000 at 2 × 23, W 1,000, full length. The job stops below 45.1 M ev/s (0.90 of F1's 2-node median, 50.1) or on a count other than F1's 361,891,283.
3. **Timing:** 3 reps of 10 workloads × 4 layouts × 3 windows (120 runs per rep). Layouts and windows run in reverse order in rep 2. A rep starts only if 30 minutes remain.

One stream uses both nodes, so node 0 runs the job's only stream (§261's rule).

**Predictions** (written before any run):
1. **Build and counts.**
   - The nine binaries build, link libfabric, PSM2 and PMI2, and read nothing from `/work2`.
   - At 2 × 23 every workload commits F1's or F5's 2-node count: σ 100 361,890,620; σ 500 361,889,760; σ 1,000 361,892,642; σ 2,000 361,891,283; σ 4,000 361,889,243; uniform 361,891,305; lookahead 10 σ 500 453,283,257; lookahead 10 σ 2,000 453,282,851; dragonfly 763,505,232; traffic 1,131,048,282.
   - Each PHOLD workload and traffic commit one count per layout. Dragonfly commits its count in every layout. (Changed after job 3811157: traffic's grid follows the rank count.)
2. **Control:** 2 × 23 at its best W is within ±7% of F1's or F5's 2-node median: 84.8 / 74.9 / 66.2 / 50.1 / 40.8 / 39.1 / 73.6 / 48.0 M ev/s (the eight PHOLD workloads, in order), dragonfly 62.6, traffic 114.4.
3. **Smaller processes help Devastator much less here than on Anvil.**
   - Devastator's best layout ÷ 2 × 23, each at its best W: 1.00–1.25 on the remote-heavy workloads (σ 2,000, σ 4,000, uniform, lookahead 10 σ 2,000, dragonfly), and 0.90–1.10 on σ 100, σ 500, σ 1,000, lookahead 10 σ 500 and traffic.
   - Why: Skylake has one L3 cache per socket, so a 23-worker process already stays inside one cache, unlike a 63- or 31-worker process on Anvil's AMD nodes (8 cores per L3). Smaller processes still add master threads for messages to other processes, which can help where most events are remote, but they cost 4–13% of the workers.
   - A second sign: Devastator's per-worker rate on uniform at 2 nodes on Stampede3 is 0.43 M ev/s at 2 × 23 (F1), against 0.12 at Anvil's 2 × 63 and 0.50 at 8 × 15 on faster cores (§304).
4. **Devastator's best W** at its best layout is F1's or F5's, or one grid step away.
5. **Effect on the tables:** at 2 nodes, Charades ÷ Devastator stays above 1.0 on every PHOLD workload. Dragonfly (1.18 in F5) may fall to 0.95–1.18.
6. **Time:** 70–100 min in all, of which 10–25 min is the build.

**Decision rules:**
- **If Devastator's best layout ÷ 2 × 23 is at most 1.05 on every workload,** the tables stand. The paper says Devastator ran at the best of 2, 4, 6 and 8 processes per node, checked at 2 nodes.
- **If it exceeds 1.05 on any workload,** the affected cells are reported with the factor, and Ritvik decides between:
  - a scaling check at 8 and 16 nodes of the winning layout against 2 × 23 (one job; new builds per node count), which I would recommend first;
  - or rerunning Devastator's columns of the affected workloads at 1–64 nodes in that layout.
- **VLSI is not in this job.** Its layout was checked once (1 × 46, §209), and its partition depends on the rank count. It goes in the scaling check if the PHOLD and application results call for one.

**If it fails:** the job stops at the failing step. I diagnose before any resubmission and record what happened in the results section.

### §307 · DL results: on Stampede3, Devastator runs 1.12–1.56× faster in smaller processes on the five workloads that send the most events to other processes, and its rate per worker on the other five does not change; F1's and F5's 2 × 23 numbers reproduce within 3% (2026-12-10; skx-dev batch job 3811180, 2 nodes)

> **Status: current.** Design and predictions in §305. **Decision pending (Ritvik):** what to rerun.
> - **Job:** 3811180, c455-[042-043], 2026-12-09 16:05–16:58 CST, 53 min 27 s, 2 nodes on `skx-dev`. The two failed attempts are recorded in §305.
> - **Steps:**
>   - The new binaries came from job 3811135's build.
>   - Preflight passed. Each layout's CPU lists show its processes split evenly over the two sockets (4 × 11: 2 per socket, 12 cores each).
>   - Probe: 51.08 M ev/s with F1's count (stop below 45.1).
>   - All 360 timing runs finished, 3 reps, in 17 min per rep.
> - **Data:** `jobs/charades-data/dl305/j3811180/`: the job log, `deva_results.txt` (PHOLD), `apps_results.txt`. The summary is `jobs/charades-data/dl305/dl_summary.py`, with its output in `j3811180/dl_summary.txt`.
> - **Counts:** one per workload and layout, with no exceptions. At 2 × 23, all ten workloads commit F1's or F5's 2-node counts.

**Devastator's best layout ÷ 2 × 23,** each at its best W (M ev/s at 2 nodes, median of 3 reps; spread between reps at most 1.07 at each layout's best W; higher means smaller processes help Devastator):

| workload | events sent to another process at 32 nodes (§255) | 2 × 23 (W) | 4 × 11 | 6 × 7 | 8 × 5 | best ÷ 2 × 23 | 2 × 23 ÷ F1 or F5 (control) |
|---|---|---|---|---|---|---|---|
| σ 100 | 2.7% | 84.00 (1,000) | 0.961 | 0.904 | 0.863 | **1.000** (2 × 23) | 0.991 |
| σ 500 | 13.5% | 73.98 (1,000) | 0.943 | 0.897 | 0.864 | **1.000** (2 × 23) | 0.988 |
| σ 1,000 | 27% | 64.49 (1,000) | 1.000 | 0.959 | 0.981 | **1.000** (2 × 23, 4 × 11 level) | 0.974 |
| σ 2,000 | 50% | 51.17 (1,000) | 1.177 | 1.199 | 1.184 | **1.199** (6 × 7) | 1.021 |
| σ 4,000 | 72% | 40.13 (500) | 1.443 | 1.486 | 1.469 | **1.486** (6 × 7) | 0.984 |
| uniform | 98% | 39.56 (500) | 1.474 | 1.553 | 1.558 | **1.558** (8 × 5) | 1.012 |
| lookahead 10, σ 500 | | 73.10 (200) | 0.953 | 0.905 | 0.885 | **1.000** (2 × 23) | 0.993 |
| lookahead 10, σ 2,000 | | 48.19 (200) | 1.218 | 1.234 | 1.225 | **1.234** (6 × 7) | 1.004 |
| dragonfly | | 62.93 (20,000) | 1.081 | 1.095 | 1.124 | **1.124** (8 × 5, W 40,000: the grid's edge) | 1.005 |
| traffic | | 116.10 (1,000) | 0.963 | 0.902 | 0.864 | **1.000** (2 × 23) | 1.015 |

- **Best W:** in the smaller layouts it is 1,000 on the lookahead-100 PHOLD workloads and 200 at lookahead 10. That is one grid step above 2 × 23's on σ 4,000 and uniform (W 500). On dragonfly the best is W 40,000 at 6 × 7 and 8 × 5, the grid's edge, so a wider window may gain more.
- **Per worker** (M ev/s per worker at each layout's best W, 2 × 23 → 8 × 5):
  - unchanged where few events leave the process: σ 100 0.913 → 0.906, σ 500 0.804 → 0.799, lookahead 10 σ 500 0.795 → 0.809, traffic 1.262 → 1.254;
  - rising where most do: σ 2,000 0.556 → 0.757, σ 4,000 0.436 → 0.737, uniform 0.430 → 0.770, lookahead 10 σ 2,000 0.524 → 0.738, dragonfly 0.684 → 0.885.

  So a 23-worker process limits Devastator only on events sent to other processes. Smaller processes cost workers (46 → 40 per node), which is why they lose on the other workloads.

  Each Devastator process sends and receives through its own master thread, so 8 × 5 has four times the threads doing that work that 2 × 23 has. That would explain the pattern, but it is not measured.
- **Rollbacks:** committed ÷ executed also rises in smaller processes on σ 2,000 (0.955 → 0.995) and lookahead 10 σ 2,000 (0.924 → 0.987). On dragonfly it falls (0.879 → 0.798) at the wider best W.

**What it does to Charades ÷ Devastator at 2 nodes** (F1's and F5's 2-node ratios ÷ the factor above; higher is better for Charades; a 2-node estimate across jobs, not a measurement):

| workload | F1 / F5 (Devastator 2 × 23) | with Devastator at its best layout |
|---|---|---|
| σ 100 / σ 500 / σ 1,000 | 1.23 / 1.19 / 1.30 | unchanged |
| σ 2,000 | 1.55 | 1.29 |
| σ 4,000 | 1.90 | 1.28 |
| uniform | 2.03 | 1.30 |
| lookahead 10, σ 500 / σ 2,000 | 1.09 / 1.41 | 1.09 / 1.14 |
| dragonfly | 1.18 | 1.05 |
| traffic | 1.25 | unchanged |

- Charades stays ahead in every cell at 2 nodes.
- **But the lead no longer grows with the share of remote events.** It is 1.19–1.30 on all six lookahead-100 PHOLD workloads.
- Whether the factor holds at 16–64 nodes is not measured. There, Devastator's per-node rate on uniform falls to 0.26 of its 1-node rate (F1, 2 × 23). If the master threads are the limit, the factor could be larger at scale.

**Predictions** (§305):
1. Build and counts: **right.** The binaries build and link correctly, there is one count per workload and layout, and 2 × 23 matches F1 and F5 in all ten workloads.
2. Control: **right.** 2 × 23 ÷ F1 or F5 is 0.974–1.021.
3. Smaller processes help much less than on Anvil: **partly wrong.**
   - Right on the five workloads with few remote events (1.000 each, predicted 0.90–1.10), and on σ 2,000, lookahead 10 σ 2,000 and dragonfly (1.20, 1.23, 1.12, predicted 1.00–1.25).
   - Wrong on σ 4,000 (1.49) and uniform (1.56).
   - The reason I gave (the L3 cache) was wrong: rates per worker do not change where events stay in the process.
4. Best W at the best layout is F1's or one grid step away: **right.** But dragonfly's is the grid's edge.
5. Charades ÷ Devastator stays above 1.0 on every PHOLD workload at 2 nodes, and dragonfly lands at 0.95–1.18: **right** (1.09–1.30; dragonfly 1.05).
6. Time 70–100 min with the build: **wrong**, on the low side. The build was in job 3811135 (2 min), and this job took 53 min.

**What follows (§305's rule):** best ÷ 2 × 23 exceeds 1.05 on σ 2,000, σ 4,000, uniform, lookahead 10 σ 2,000 and dragonfly. Ritvik decides between:
- (i) a scaling check at 8 and 16 nodes;
- (ii) rerunning Devastator's columns for those five workloads at 1–64 nodes in its best layout.

**My recommendation:** (ii), started as one 16-node job at 1–16 nodes that also serves as (i).
- **Why:** at 2 nodes the factor is already 1.12–1.56, so the paper cannot keep Devastator at 2 × 23 on those workloads, whatever larger node counts show.
- **Charades runs in the same allocation** (its controller), because every cross-engine ratio in the paper comes from one allocation (§286).
- **Layout:** 6 × 7, the best or within 0.4% of it on the four PHOLD workloads. Among layouts within 2%, the one with more workers wins, as in §303.
- **Dragonfly:** 6 × 7 and 8 × 5, with W up to 80,000.
- **The other five workloads** keep 2 × 23, which is Devastator's best there.
- **After that:** 32 and 64 nodes. It needs Devastator builds `p{6N}w7` for N = 1–64 (one build job).

### §309 · DLS: Devastator's layouts at 1–64 nodes on Stampede3, with Charades' controller in the same allocation (design, 2026-12-10; written before any runs)

> **Status: design; results at 1–32 nodes in §317;** the 64-node job runs with wider windows under §318 (3818479 cancelled 2026-12-11), and since 2026-12-14 with Devastator's slow phases set aside under §334 (not yet submitted). User decision 2026-12-10, after §307: option (ii), rerun Devastator's columns for the five workloads where smaller processes helped it (σ 2,000, σ 4,000, uniform, lookahead 10 σ 2,000, dragonfly) at 1–64 nodes, with Charades in the same allocation ("queue the jobs").
> - **Job script:** `jobs/charades-data/dls309/dls309.slurm` (md5 10c08421), four jobs: a 2-node smoke job on `skx-dev` (at most 45 min), then 16, 32 and 64 nodes on `skx` (at most 2 h 45 min, 2 h 30 min, 2 h 45 min), each queued with `--dependency=afterok` on the smoke job. No node choice and no `--export` (`scripts/check_job_script.sh --tacc` passes).
> - **Submitted 2026-12-10 at 11:27 CST:** smoke 3814182 (`skx-dev`, 2 nodes); 16 nodes 3814183, 32 nodes 3814184, 64 nodes 3814185 (`skx`, each `--dependency=afterok:3814182`, with the smoke job's id as the second argument).
> - **Smoke job 3814182 PASSED** (c454-[022-023], 2026-12-10 11:27–11:36 CST, 9 min 6 s; log `/scratch/09863/rrao/charades-jobs/dls309_3814182.out`):
>   - The checks passed: md5s, both Charades trees at their commits, Devastator source 2c32fda with no file newer than the 2 × 23 binaries.
>   - All 36 binaries built in 5 min, and all 56 were staged with the right libraries (none from `/work2`).
>   - Charades staged with 4 libraries (`libreconverse.so`, `liblci.so`, `liblci-ucx.so`, `liblct.so`), none read from `$WORK` after patching.
>   - Preflight passed at 2 nodes and 1 node:
>     - each layout's CPU lists put every process in one socket;
>     - σ 2,000 commits one count in Devastator at 2 × 23 and in Charades (22,606,586 at 2 nodes);
>     - dragonfly commits one count across the four Devastator layouts and Charades (78,105,958 at 2 nodes).
>   - Full length at 2 nodes: both engines committed F1's 361,891,283. Devastator ran at 52.77 M ev/s (1.05 of F1's median) and Charades at 79.85 (1.03).
>   - Each node's `/tmp` held 46 per-PE files (now removed), and none were under `$SCRATCH`.
>   - Prediction 1 right so far.
> - **Timing jobs eligible;** `squeue --start` at about 11:37 projected 2026-12-11 18:20 (16 and 64 nodes) and 19:25 (32 nodes). skx: 1,101 nodes allocated, 8 completing.
> - **Stub test on the Mac** (`dls/` in the session scratchpad): the whole script ran against a fake `srun` and fake placeholder binaries, with the real `run_phold.sh`, `ctl_sweep.sh`, `env.sh` and bucket config. The fake rejects:
>   - a process count or `-c` that does not match the binary's name;
>   - a dragonfly shape other than F5's for the node count, or fewer routers than ranks;
>   - a Charades LP count other than 128 per PE;
>   - an htram setting other than the RESULTS.md settings table's;
>   - an unpatched Charades binary, or any binary read from `$WORK`;
>   - Charades runs without `--chdir=/tmp`;
>   - `-w`, `-x` or `--export`;
>   - a step that runs past the allocation.
>
>   Every mode passed, with no rejections:
>   - smoke; 16 nodes (705 timing runs); 64 nodes (235);
>   - node 0 idle while the four series run;
>   - reversed order in even reps;
>   - one count per cell, with Charades equal to Devastator at 2 × 23.
>
>   The failure paths also behaved as designed:
>   - a failed run stops the job;
>   - a stall skips that arm in later reps;
>   - a slow probe stops before any timing run (exit 0);
>   - a slow smoke job cancels only the jobs queued after it;
>   - a missing or altered staging folder stops a timing job.
> - **16 nodes, 3814183: completed** (2026-12-10 20:58–22:13 CST, 1 h 15 min). The probe passed (Devastator 368.86 M ev/s, stop below 327.9; Charades 612.46, stop below 535.2; both committed F1's 2,895,361,550). All 705 timing runs finished; each of the 95 keys (node count, workload, layout) committed one count. `sacct` shows every step on its stream's nodes (160 steps per node set). Results not yet written up.
> - **32 nodes, 3814184: failed in its preflight** (2026-12-10 21:03:26–21:04:23 CST, 57 s). Devastator dragonfly at 4 × 11 printed its result (committed 1,363,282,576, equal to 2 × 23's), then crashed in GASNet's exit: `gasnet_exit(): ERROR: signal 11 received during exit... goodbye. [in gasnetc_ofi_exit()]`, followed by "Received eager message(s) … from an unknown process" and SIGTERMs; rc 1. The script stopped there as designed; no timing run ran. Output: `$SCRATCH/charades-runs/dls309/32_j3814184/n32/apps/pf_df_4x11.out`.
> - **64 nodes, 3814185: stopped by its probe** (2026-12-11 07:29:38–07:32:33 CST, exit 0). The preflight passed. Charades ran 2,065.30 M ev/s against the stop line 2,076.7 (0.895 of P64's median 2,307.4); Devastator's 1,309.01 passed (stop below 1,218.8); both committed P64's 11,581,451,841.
> - **Amended 2026-12-11, approved by Ritvik ("resubmit 32 and 64 with that rule"):** a Devastator run that printed its result line and then crashed in GASNet's exit (rc other than 0 or 124, and "received during exit" in its output) counts as done if its count is right. It is flagged (`exit=crash` in `results.txt`) and tallied (`exit_crash.txt` and the summary). To make "right count" a check, every Devastator run's count must now equal the first count of its key (node count, workload, layout, end time; dragonfly: node count and end time, one count across layouts, as the preflight already required). A different count marks the run `wrong_count` and stops the job; so do any other nonzero exit and a missing result line. Script md5 now deea6ccc (was 10c08421); the staged files are unchanged.
>   - **Checked on the Mac:** the changed helpers (`dph`, `dap` and the new `dcount`, `exit_crash`, `dcheck`) were extracted and run against a stub `run_phold.sh` and `srun`. Results: clean runs pass; an exit crash with the key's count passes, flagged and tallied; one that is the first of its key passes and sets the key's count (a later clean run matched it); an exit crash with another count, a clean run with another count, another nonzero exit after a result (SIGSEGV, rc 139) and a missing result each stop the job. `check_job_script.sh --tacc` passes.
>   - **It would not have stopped the 16-node job:** 3814183's 95 keys each had one count, and its probe's count equals its timing runs' σ 2,000 2 × 23 count.
> - **Resubmitted 2026-12-11 at 12:47 CST:** 32 nodes **3818478**, 64 nodes **3818479** (`skx`, at most 2 h 30 min and 2 h 45 min, second argument 3814182: the same staging). The 64-node job is otherwise unchanged.

**What the jobs run.**
- **Workloads:**
  - F1's σ 2,000, σ 4,000, uniform and lookahead 10 σ 2,000;
  - F5's dragonfly.

  Sizes, launches and `--rng=clcg4` are F1's and F5's: 128 LPs per Charades PE or Devastator worker, and dragonfly's shape per node count, (13, 4) at 1 node to (46, 22) at 64.
- **Devastator layouts** per node (processes × workers; each process has one more core, for its master thread):
  - 2 × 23 (F1's and F5's binaries) and 6 × 7, on all five workloads;
  - also 4 × 11 and 8 × 5 on uniform and dragonfly, where the best layout may move with node count (§307 and my expectation: thinner bundles as processes multiply).
- **Devastator windows:**
  - lookahead 100: W 500 / 1,000 / 2,000;
  - lookahead 10: W 100 / 200 / 400;
  - dragonfly: W 10,000 / 20,000 / 40,000 at 2 × 23, and W 20,000 / 40,000 / 80,000 in the smaller layouts, whose best at 2 nodes was the old grid's edge (§307).
- **Charades:** its controller (`mb:0`) with the paper's launch and the paper's htram setting in each cell (RESULTS.md's settings table):

  | workload | 1 node | 2 | 4 | 8 | 16 | 32 | 64 |
  |---|---|---|---|---|---|---|---|
  | σ 2,000, σ 4,000 | PP 512 | PP 512 | PP 512 | PP 512 | PP 512 | PP 512 | PP 512 |
  | uniform | WPs 512 | PP 512 | PP 512 | PP 512 | local 1 | WPs 512 | local 1 |
  | lookahead 10, σ 2,000 | WPs 512 | WPs 512 | WPs 512 | PP 512 | PP 512 | WPs 512 | WPs 512 |
  | dragonfly | WPs 512 | WPs 512 | WPs 512 | WPs 512 | WPs 512 | WPs 512 | WPs 512 |

  - Binaries: `phold` from `charades-r6` (9f7480a, md5 13153dc1), which has local 1, as UL used. It is `charades-r5` plus the PP options, with the old defaults (`jobs/README.md`) and the config-parser fix.
  - `dragonfly` from `charades-r5` (85a2aad, md5 f95a9832), F5's and A64's binary. `charades-r6` has no dragonfly build.
- **Reps:** 3 at 1–16 nodes and 5 at 32 and 64, as F1. In a rep:
  - Charades runs before Devastator in odd reps and after it in even reps.
  - Workloads, layouts and windows run in reverse order in even reps.

**Runs per rep and node count:** 47 (Charades 5; Devastator 42: 6 each on σ 2,000, σ 4,000 and lookahead 10, 12 each on uniform and dragonfly).

**Jobs.**
- **Smoke** (2 nodes, `skx-dev`):
  1. Checks:
     - the Charades binaries, `ctl_sweep.sh`, `env.sh`, the bucket config and `run_phold.sh` have the md5s read from the login node today (the three scripts and the config equal git 9f7480a);
     - both Charades trees are at their commits;
     - no Devastator source file is newer than the 2 × 23 binaries (§305's rule).
  2. Builds the 36 new Devastator binaries (phold-gauss and dragonfly, 18 layouts: 6 × 7, 4 × 11 and 8 × 5 at 1, 4, 8, 16, 32 and 64 nodes; 2 nodes came from DL) with `build_stampede3.sh`, as DL.
  3. Stages on `$SCRATCH`:
     - all 56 Devastator binaries the timing jobs use, and `run_phold.sh`;
     - Charades: both binaries and the bucket config, plus `ctl_sweep.sh` and `env.sh`;
     - the `$WORK` runtime libraries, patched to point at each other with `patchelf`. DT_RPATH beats `LD_LIBRARY_PATH`, so copying alone would still read `$WORK`.
  4. Writes an md5 list.
  5. Preflight at 2 and then 1 node: a short run of every arm, printing each layout's CPU lists. Every run must finish. Dragonfly must commit one count across Devastator's layouts.
  6. Full-length σ 2,000 at 2 nodes in both engines: both must commit F1's 361,891,283, at 0.90 of F1's 2-node medians or more (Devastator 50.1, Charades 77.4 M ev/s).
  7. Charades' per-PE files must be in each node's `/tmp` and none under `$SCRATCH`.

  On a failure it exits 1, and the three timing jobs never start. On a slow run it cancels them and exits 0.
- **16, 32, 64 nodes** read only the smoke job's staged copies (md5 list checked), never `$WORK`:
  1. preflight on the whole allocation;
  2. the probe;
  3. the timing reps.

  The 16-node job then runs the 8-, 4-, 2- and 1-node series side by side on nodes 1–15, with node 0 idle (§261), each after its own preflight. Then it runs 16 nodes.
- **Placement:** runs are placed with `srun --relative`, so no job or step names a node.
- **Charades runs with `srun --chdir=/tmp`,** so its one statistics file per PE goes to node-local `/tmp`, as the Frontier jobs now do (§308); the files are removed at the end. These are Charades' first Stampede3 runs from `$SCRATCH` with staged libraries, so the smoke job's 2-node check and the probes double as a check that staging costs nothing.

**Probe** (σ 2,000 on the whole allocation, both engines, full length). The job stops before the timing runs if either engine falls below 0.90 of the reference median (exit 0), and fails (exit 1) on any other count:

| nodes | count (F1, P64) | Devastator 2 × 23, W 1,000: reference / stop below (M ev/s) | Charades controller, PP 512: reference / stop below (M ev/s) |
|---|---|---|---|
| 16 | 2,895,361,550 | 364.3 / 327.9 | 594.7 / 535.2 |
| 32 | 5,790,760,168 | 699.5 / 629.6 | 1,163.5 / 1,047.2 |
| 64 | 11,581,451,841 | 1,354.2 / 1,218.8 | 2,307.4 / 2,076.7 |

**Failures and time:**
- A run that fails stops the job.
- A run that hits its cap (Devastator 200 s on PHOLD and 300 s on dragonfly; Charades 150 s and 300 s) is recorded as a stall, and that arm is skipped in later reps.
- A rep starts only with time left: 90 min for the side-by-side series, 25 min at 16 and 32 nodes, 30 min at 64.

**Cost** (skx: 1 SU per node-hour; TG-ASC050039N has 1,622 SUs):

| job | expected | at the limit |
|---|---|---|
| smoke | 1 SU (20–30 min) | 1.5 SUs |
| 16 nodes | 29 SUs (1.8 h) | 44 SUs |
| 32 nodes | 54 SUs (1.7 h) | 80 SUs |
| 64 nodes | 128 SUs (2.0 h) | 176 SUs |
| all | about 210 SUs | 302 SUs |

The estimates come from F1's, P64's and A64's rates and counts. Dragonfly takes about half of each timing job.

**Predictions** (written before any run):
1. **Smoke:**
   - the 36 binaries build;
   - the staged Charades binaries read nothing from `$WORK`;
   - both preflights pass;
   - at 2 nodes both engines commit 361,891,283, at 0.95–1.05 of F1's medians;
   - the per-PE files are only in `/tmp`.
2. **Probes:** pass at 16 nodes. Likely pass at 32 and 64, but 6 of 7 jobs at 32–64 nodes ran slow on 2026-11-10 to 11-13 (§272–§283), so a stop is possible.
3. **Controls:**
   - Devastator at 2 × 23 is within 0.93–1.07 of F1's, R8's, P64's, F5's and A64's medians, cell by cell.
   - Charades' controller is within 0.93–1.07 of F1's, UL's, L64b's, F5's and A64's (staging and `--chdir` cost nothing).
4. **Gaussian PHOLD** (σ 2,000, σ 4,000, lookahead 10 σ 2,000): each process sends to the same few neighbours at any node count (§255), so 6 × 7 ÷ 2 × 23 stays within ±0.10 of §307's 2-node factors (1.20, 1.49, 1.23) at 2–64 nodes. At 1 node it is 1.00–1.30.
5. **Uniform:** events go to every process, so each master's per-destination bundles thin as processes multiply. Devastator's best ÷ 2 × 23 falls with node count, from 1.56 at 2 nodes to 1.10–1.35 at 64. Its best layout moves from 8 × 5 toward 4 × 11 at 16 nodes and more.
6. **Dragonfly:** best ÷ 2 × 23 is 1.00–1.15 at every node count, and the best W is inside the new grid.
7. **Charades ÷ Devastator** (Devastator's best layout and W in the same allocation; higher is better for Charades):
   - σ 2,000 and σ 4,000: 1.25–1.45 at every node count from 2;
   - lookahead 10 σ 2,000: 1.10–1.30;
   - uniform: rising with node count, from about 1.3 at 2 nodes to 2.0–3.0 at 64;
   - dragonfly: 0.9–1.1 at 1–2 nodes, rising to 1.9–2.8 at 64.

   Charades leads in every cell from 4 nodes up.
8. **Time:**
   - smoke at most 30 min;
   - 16 nodes about 1.8 h, 32 about 1.7 h, 64 about 2.0 h;
   - about 210 SUs in all.

**Decision rules** (after the results):
- **Devastator's columns** for these five workloads become its best (layout, W) per node count from these jobs.
- **Which allocation the paper's Charades numbers come from** is Ritvik's decision:
  - (a) these jobs, so Charades ÷ Devastator is within one allocation and Charades ÷ ROSS spans two;
  - (b) F1's and F5's, the other way round.

  Prediction 3 says how much the two differ.
- **The other five workloads** (σ 100, σ 500, σ 1,000, lookahead 10 σ 500, traffic) keep Devastator at 2 × 23, its best at 2 nodes (§307).
  - For the Gaussian ones this rests on prediction 4: the remote share per process does not grow with node count.
  - If prediction 4 fails, they need the same check.
- **A best at a grid's end** (layout or W) at any node count is reported. The grid is widened only if Ritvik decides.
- **A probe stop** is reported. I resubmit only after Ritvik agrees.
- **Not covered:** VLSI. Its Devastator layout was never checked beyond 1 × 46 (§209), and §305 said it would join a scaling check if one was called for. It is not in these jobs because the plan approved on 2026-12-10 did not include it. A 2-node VLSI layout check like DL's would come first.

**If it fails:** the job stops at the failing step. I diagnose before any resubmission and record what happened here.

### §317 · DLS results at 1–32 nodes: in its best layout Devastator runs 1.10–1.73× faster than at 2 × 23 at 2–32 nodes on the five workloads, and on dragonfly the gain grows with node count; Charades still leads in every cell, by 1.05–1.42 instead of RESULTS.md's 1.08–2.36; the controls reproduce the paper's numbers (2026-12-11; batch jobs 3814183, 16 nodes, and 3818478, 32 nodes, skx)

> **Status: current, 1–32 nodes.** §309's DLS. The 64-node job, 3818479, was cancelled and rerun with wider windows (§318); it stopped at its probe (§321). **Note (2026-12-12, §321):** some Devastator reps here lost about 30 s each (18 of the 210 Devastator arms in the 1–16-node job and 20 of 42 in the 32-node job have a spread between reps above 1.15); this section should have flagged it. Medians absorb it: dropping those reps changes the best arm per cell by at most 0.7%, so the numbers below stand. RESULTS.md is not changed yet: it waits for 64 nodes and for Ritvik's choice of allocation (below).
> - **Jobs:** 3814183 (16 nodes; the 1-, 2-, 4- and 8-node series side by side on nodes 1–15, then 16 nodes; 2026-12-10 20:58–22:13 CST, 1 h 15 min) and 3818478 (32 nodes; 2026-12-11 14:05–15:36 CST, 1 h 31 min). Both read the smoke job 3814182's staging. Their outcomes, and those of the failed 3814184 and the stopped 3814185, are in §309's status.
> - **Data:** `jobs/charades-data/dls309/j3814183/` and `j3818478/` (each job's log, `runs.txt`, every run's results and Charades' CSVs, the stream logs; `j3818478/counts/` and `exit_crash.txt`), `j3814184/` (log and the crashed run's output) and `j3814185/` (log). Summary: `dls_summary.py`, output `dls_summary.txt`. The references are the paper jobs' raw output in `~/charades-data`.
> - **Runs:** 705 (16-node job) and 235 (32-node job), all ok. One Devastator run (uniform 6 × 7 W 1,000 at 32 nodes, rep 1) printed its result with the right count and crashed in GASNet's exit; it is counted and flagged under §309's amended rule.
> - **SUs:** about 72 so far (16 nodes 20.0, 32 nodes 48.5, the failed 32-node job 0.5, the stopped 64-node job 3.1, the smoke job 0.3), against §309's 210 for all four.

**Counts:** one per node count, workload and layout. On the four PHOLD workloads Charades commits Devastator's 2 × 23 count (the same LPs); on dragonfly all four layouts and Charades commit one count.

**Controls (prediction 3): the paper's numbers reproduce.**
- **Devastator at 2 × 23**, against F1, R8, F1-32 and F5, F5-32b: 0.959–1.032 at each cell's best W (30 cells). Over every window it is 0.878–1.080, and 87 of 90 are within 0.93–1.07. The three outside are windows that are not the cell's best: σ 4,000 and lookahead 10 at 1 node (W 2,000 and W 400: 0.878, 0.879) and uniform at 2 nodes (W 2,000: 1.080).
- **Charades' controller** at the paper's htram setting in each cell, against the same jobs plus UL (uniform, 16 nodes): 0.960–1.054 in all 30 cells. Staging the runtime on `$SCRATCH` and `--chdir=/tmp` cost nothing measurable.
- **Charades ÷ Devastator 2 × 23 within these jobs** matches RESULTS.md's ratios within 0.07 in 27 of 30 cells and within 0.13 in all. The three exceptions: σ 4,000 at 32 nodes (1.85 here, 1.98 there; F1-32 had two slow Devastator reps), dragonfly at 32 nodes (2.27, 2.17; F5-32b's low median, RESULTS.md's footnote) and lookahead 10 at 8 nodes (1.39, 1.46, against R8). So the change below comes from the layout, not from the allocation.

**Devastator's best layout ÷ 2 × 23,** each at its own best W (medians of 3 reps at 1–16 nodes, 5 at 32; higher means smaller processes help Devastator):

| workload | 1 node | 2 | 4 | 8 | 16 | 32 | DL, 2 nodes (§307) | best layout and W |
|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 1.17 | 1.22 | 1.18 | 1.17 | 1.19 | 1.19 | 1.20 | 6 × 7, W 1,000 |
| σ 4,000 | 1.21 | 1.48 | 1.44 | 1.40 | 1.39 | 1.40 | 1.49 | 6 × 7, W 1,000 (2,000 at 8 and 32) |
| uniform | 1.26 | 1.58 | 1.66 | 1.73 | 1.62 | 1.45 | 1.56 | 8 × 5 at 1–2, 6 × 7 at 4–8, 8 × 5 at 16–32; W 1,000 at 1–4, 2,000 at 8–32 |
| lookahead 10, σ 2,000 | 1.18 | 1.27 | 1.21 | 1.19 | 1.21 | 1.21 | 1.23 | 6 × 7, W 200 |
| dragonfly | 1.02 | 1.10 | 1.40 | 1.40 | 1.51 | 1.72 | 1.12 | 4 × 11 W 20,000 at 1; 8 × 5 at 2–32, W 40,000 at 2–4, 20,000 at 8–32 |

- **Gaussian PHOLD:** 6 × 7 gains about the same at every node count from 2, as on DL's 2 nodes. That fits §309's reasoning: on these workloads each process sends to the same few neighbours at any node count (§255).
- **Uniform:** the gain rises to 1.73 at 8 nodes and falls to 1.45 at 32. 4 × 11 is 0.87–0.97 of the best layout at every node count.
- **Dragonfly:** the gain grows with node count, from 1.10 at 2 nodes to 1.72 at 32, always at 8 × 5, the smallest layout run.

**Charades ÷ Devastator,** Devastator at its best layout and W in the same allocation, against RESULTS.md's (Devastator 2 × 23, the paper's jobs); higher is better for Charades:

| workload | 1 node | 2 | 4 | 8 | 16 | 32 | M ev/s at 32 nodes, Charades / Devastator |
|---|---|---|---|---|---|---|---|
| σ 2,000 | 1.22 (1.44) | 1.27 (1.55) | 1.30 (1.52) | 1.35 (1.58) | 1.38 (1.63) | 1.40 (1.66) | 1,158.1 / 828.6 |
| σ 4,000 | 1.22 (1.46) | 1.26 (1.90) | 1.28 (1.86) | 1.29 (1.82) | 1.35 (1.93) | 1.32 (1.98) | 1,031.7 / 781.8 |
| uniform | 1.25 (1.57) | 1.29 (2.03) | 1.37 (2.25) | 1.13 (1.99) | 1.42 (2.36) | 1.38 (2.01) | 617.6 / 448.7 |
| lookahead 10, σ 2,000 | 1.09 (1.27) | 1.10 (1.41) | 1.15 (1.38) | 1.17 (1.46) | 1.21 (1.49) | 1.23 (1.51) | 984.8 / 803.7 |
| dragonfly | 1.08 (1.08) | 1.06 (1.18) | 1.05 (1.46) | 1.19 (1.69) | 1.30 (2.04) | 1.32 (2.17) | 783.4 / 595.0 |

- Charades leads in all 30 cells; the closest is dragonfly at 4 nodes (1.05).
- The lead still grows with node count on σ 2,000 (1.22 → 1.40), lookahead 10 (1.09 → 1.23) and dragonfly (1.08 → 1.32). It is level on σ 4,000 (1.22–1.35). On uniform it is 1.25–1.42, with a dip to 1.13 at 8 nodes, where Devastator's gain peaks.
- On σ 2,000, σ 4,000 and uniform the lead is now 1.22–1.40, 1.22–1.35 and 1.13–1.42: it no longer grows with the share of events sent to other processes, as §307 found at 2 nodes.

**Spread between reps** (max ÷ min) of each cell's chosen arms: at most 1.10 for Charades and 1.07 for Devastator, except three cells, each with one slow rep that leaves the median unchanged:
- Devastator, dragonfly at 32 nodes (2.40): in rep 1, 8 × 5 W 20,000 ran 249.5 M ev/s against 592–600 in the other four. 6 × 7 at the same W was also slow in that rep.
- Charades, dragonfly at 16 nodes (1.25): rep 2 ran 334.8 against 418.6 and 417.8.
- Devastator, σ 4,000 at 8 nodes (1.25): rep 3 ran 172.6 against 216.1 and 214.9.

**Grid edges** (reported, not widened; §309's rule):
- **Dragonfly:** 8 × 5, the smallest layout run, is best at 2–32 nodes. At 8–32 nodes its best W is 20,000, the lowest window of the smaller layouts' grid (20,000 / 40,000 / 80,000). At 1 node 4 × 11 at W 20,000 is best, also that grid's lowest window.
- **Uniform:** 8 × 5 is best at 1, 2, 16 and 32 nodes. At 8–32 nodes the best W of 6 × 7 and 8 × 5 is 2,000, the grid's highest.
- **σ 4,000:** 6 × 7's best W is 2,000, the grid's highest, at 8 and 32 nodes.
- **Gaussian PHOLD** ran only 2 × 23 and 6 × 7 (§309's design; 6 × 7 led 8 × 5 by 0.7–1.3% at 2 nodes in DL).
- **2 × 23 at 1 node:** its best is the lowest window on every workload.

So on dragonfly and uniform, where Devastator's gain is largest, a wider grid could raise it further.

**Predictions** (§309), scored at 1–32 nodes; 64 nodes to come:
1. **Smoke: right** (§309).
2. **Probes: right.** They passed at 16 and 32 nodes; the first 32-node job stopped in its preflight on the exit crash, not at the probe. At 64 nodes the first job stopped at its probe (Charades 0.895 of P64), which the prediction allowed.
3. **Controls: right:** Devastator 0.959–1.032 at each cell's best W, Charades 0.960–1.054.
4. **Gaussian PHOLD: right.** 6 × 7 ÷ 2 × 23 at 2–32 nodes is 1.17–1.22 on σ 2,000 (§307: 1.20), 1.39–1.48 on σ 4,000 (1.49; 1.387 at 16 nodes, at the limit) and 1.19–1.27 on lookahead 10 (1.23). At 1 node: 1.17–1.21.
5. **Uniform: partly wrong.** The gain does not fall steadily: 1.58 at 2 nodes, 1.73 at 8, 1.45 at 32. The best layout stays 6 × 7 or 8 × 5 and never moves to 4 × 11.
6. **Dragonfly: wrong from 4 nodes.** 1.02 and 1.10 at 1–2 nodes, then 1.40–1.72, rising. The best W is at the grid's edge at 1 and 8–32 nodes.
7. **Charades ÷ Devastator: right so far on four of the five, open on the rest at 64 nodes.**
   - Right: σ 2,000 1.27–1.40 and σ 4,000 1.26–1.35 at 2–32 nodes (1.25–1.45); lookahead 10 1.10–1.23 at 2–32 nodes (1.10–1.30; 1.09 at 1 node); uniform 1.29 at 2 nodes (about 1.3); dragonfly 1.08 and 1.06 at 1–2 nodes (0.9–1.1); Charades leads in every cell from 4 nodes up.
   - Open: uniform reaches 1.38 at 32 nodes, and dragonfly 1.32, against 2.0–3.0 and 1.9–2.8 predicted at 64. Dragonfly is unlikely to get there.
8. **Time: partly right.** Smoke 9 min (at most 30); 16 nodes 1 h 15 min (about 1.8 h predicted); 32 nodes 1 h 31 min (about 1.7 h).

**Open, for Ritvik:**
- **Which allocation the paper's Charades numbers come from** (§309's decision rule): these jobs, so that Charades ÷ Devastator is within one allocation, or F1's and F5's. The two differ by 0.960–1.054 cell by cell.
- **The grid edges above.** Widening dragonfly (W 10,000 at 8 × 5, or smaller processes) and uniform (W 4,000) could lower Charades ÷ Devastator further in those cells.
- **Traffic** keeps Devastator at 2 × 23 on DL's 2-node check, where smaller layouts ran at 0.86–0.96 of it. Dragonfly's gain grew from 1.10 at 2 nodes to 1.72 at 32, so traffic's may also change with node count. Not measured.
- **VLSI** is not covered (§309).

### §318 · DLS edge windows: the 64-node job with wider windows, and a follow-up at 8–32 nodes (design, 2026-12-11; written before any runs)

> **Status: design, approved by Ritvik on 2026-12-11** ("yes, widen the 64-node job and submit the follow-up"), after §317 found Devastator's best window at the grid's edge in the cells where its gain is largest. The 64-node job stopped at its probe (§321) and is redesigned in §334.
> - **Job script:** `jobs/charades-data/dls309/dls309.slurm`, two changes; the smoke job 3814182's staging (all 56 binaries) is reused unchanged:
>   - mode `64` gains the wider windows below;
>   - a new mode `e32` runs the follow-up.
>   Every timing job now also checks with `sacct`, at the end, that each step ran on the nodes of a series of its size (§316). A misplaced step is logged and marks `PLACEMENT_BAD`; the job's exit code does not change, since by then every run is complete.
> - **The queued 64-node job 3818479 is cancelled** and resubmitted with the wider windows: a queued job keeps the script it was submitted with.
> - **Submitted 2026-12-11 at about 17:15 CST** (3818479 cancelled first): 64 nodes **3819461** (`skx`, 3 h) and `e32` **3819462** (`skx`, 32 nodes, 1 h 45 min), both with the smoke job 3814182's staging; script md5 172323fa on Stampede3.
> - **Checked on the Mac** with §309's stub harness (its fake `sacct` now reports each step's nodes from the fake `srun`'s log): smoke, then `e32` (165 timing runs, 225 steps each on its series) and `64` (270 runs, the wider windows only on the layouts below); a run with one arm's steps shifted by one node logs them and marks `PLACEMENT_BAD`. `check_job_script.sh --tacc` passes.

**What changes.**
- **64 nodes** (mode `64`; otherwise §309's job):
  - dragonfly: W 10,000 / 20,000 / 40,000 / 80,000 in 4 × 11, 6 × 7 and 8 × 5 (was 20,000 / 40,000 / 80,000);
  - uniform: W 500 / 1,000 / 2,000 / 4,000 in 4 × 11, 6 × 7 and 8 × 5;
  - σ 4,000: W 500 / 1,000 / 2,000 / 4,000 in 6 × 7;
  - 54 runs per rep instead of 47 (Charades 5, Devastator 49), 5 reps; a rep starts only with 35 min left; limit 3 h (was 2 h 45 min).
- **Follow-up `e32`** (32 nodes, skx): preflight and probe on all 32 nodes, as §309's 32-node job; then the 16- and 8-node series side by side on nodes 1–24, node 0 idle, each after its own preflight, 3 reps; then 32 nodes, 5 reps. Per node count and rep, 15 runs:

  | workload | new windows | controls: §317's best arms, rerun here |
  |---|---|---|
  | σ 4,000 | 6 × 7 W 4,000 | 6 × 7 W 1,000 and 2,000 (best at 16 and at 8, 32) |
  | uniform | 4 × 11, 6 × 7 and 8 × 5 W 4,000 | 6 × 7 W 2,000 (best at 8), 8 × 5 W 2,000 (best at 16, 32) |
  | dragonfly | 4 × 11, 6 × 7 and 8 × 5 W 10,000 | 8 × 5 W 20,000 (best at 8–32) |
  | all three | | Charades' controller at the paper's htram setting |

  The controls put each new window against the cell's best in the same allocation, and give Charades ÷ Devastator within it.
- **Not covered:** smaller processes than 8 × 5 (dragonfly's best at 2–32 nodes is the smallest layout run); they need new binaries. 1–4 nodes (their edges are at 1 node only, and at 2 × 23).

**Predictions** (written before any run; ratios of medians in the same allocation):
1. **Dragonfly:** 8 × 5 W 10,000 ÷ 8 × 5 W 20,000 is 0.90–1.08 at 8–32 nodes. Basis: going from W 40,000 to 20,000 gained 4–12% at 8–32 nodes, growing with node count, but 2 × 23 at W 10,000 runs 0.88 of W 20,000. 4 × 11 and 6 × 7 at W 10,000 stay below 8 × 5's best.
2. **Uniform:** W 4,000 ÷ W 2,000 is 0.95–1.04 in 6 × 7 and 8 × 5 (W 2,000 gained 2–5% over W 1,000).
3. **σ 4,000:** 6 × 7 W 4,000 ÷ W 2,000 is 0.90–1.02 (W 2,000 against 1,000: 0.98–1.02).
4. **Controls:** the rerun arms and Charades' controller are within 0.93–1.07 of §317's medians.
5. **Charades ÷ Devastator at 8–32 nodes** (Devastator's best of the arms here) is within 0.08 of §317's: σ 4,000 1.29 / 1.35 / 1.32, uniform 1.13 / 1.42 / 1.38, dragonfly 1.19 / 1.30 / 1.32 at 8 / 16 / 32 nodes. Charades leads in every cell.
6. **64 nodes,** if the probe passes (it stopped at 0.895 of P64 on 2026-12-11): Devastator's best layout ÷ 2 × 23 about 1.19 (σ 2,000), 1.40 (σ 4,000), 1.21 (lookahead 10), 1.3–1.5 (uniform), 1.7–2.0 (dragonfly). Charades ÷ Devastator at its best: σ 2,000 1.35–1.50, σ 4,000 1.30–1.45, lookahead 10 σ 2,000 1.20–1.35, uniform 1.9–2.4 (Charades runs local 1 at 64 nodes), dragonfly 1.35–1.75. Charades leads in every cell.
7. **Counts:** one per node count, workload, layout and end time; on dragonfly one count across the layouts and Charades.
8. **Time and cost:** `e32` about 50 min, about 27 SUs (at most 56 at its limit of 1 h 45 min); `64` about 2 h, about 130 SUs (at most 192 at 3 h). TG-ASC050039N had 1,622 SUs before DLS.

**Decision rules** (after the results):
- **A new window that beats the cell's control** by more than its spread between reps becomes Devastator's value for the cell; Charades ÷ Devastator for the cell then comes from the same allocation (`e32` at 8–32 nodes, `64` at 64).
- **A best again at the grid's edge** is reported, not widened, unless Ritvik decides.
- **A probe stop** is reported; I resubmit only after Ritvik agrees.
- **A failed run** stops the job, as in §309; a misplaced step is reported with the results.

### §321 · DLS edge-window results and the 64-node probe stop; Devastator loses about 30 s in some runs (2026-12-12; jobs 3819462 and 3819461, skx)

> **Status: current.** Results of §318. The follow-up e32 (3819462, 32 nodes) ran to the end: no new window beat §317's best arms, so Devastator's values from §317 stand. Charades ÷ Devastator in the same allocation is within 0.04 of §317. The 64-node job (3819461) stopped at its probe, because Devastator's probe lost 72 s. Every DLS job has such losses: some Devastator runs take about 30 s longer than the other reps of their arm. Medians absorb them at 1–32 nodes; at 64 nodes they are too frequent. The cause is open; the diagnostic job is §322. §317 did not flag the spread between reps; it should have (this section is the note).

**Data:** `jobs/charades-data/dls309/j3819462` and `j3819461` (logs, run outputs). Numbers below are from `jobs/charades-data/dls309/dls_321.py`, which reads the jobs' `runs.txt` and `steps_sacct_321.txt` (`sacct` of the five DLS jobs).

**e32 (3819462), 2026-12-11 23:46–00:33 CST, 32 nodes:**
- 165 runs, all ok; one count per node count, workload and layout; on dragonfly one count across the layouts and Charades.
- Every step ran on its series' nodes (the `sacct` placement check, 225 steps).
- 46 min, about 24.6 SUs.

New windows against the current best arm, in the same allocation (ratio of medians, higher is better for the new window):

| nodes | dragonfly 8 × 5: W 10,000 ÷ W 20,000 | uniform: W 4,000 ÷ W 2,000 (6 × 7 / 8 × 5) | σ 4,000, 6 × 7: W 4,000 ÷ W 2,000 | σ 4,000, 6 × 7: W 1,000 ÷ W 2,000 |
|---|---|---|---|---|
| 8 | 0.910 | 0.859 / 0.877 | 0.886 | 1.014 |
| 16 | 0.918 | 0.785 / 0.825 | 0.879 | 0.980 |
| 32 | 0.918 | 0.702 / 0.805 | 0.880 | 1.005 |

- §317's edges are closed at 8–32 nodes. Dragonfly's best is 8 × 5 at W 20,000 (W 10,000 and W 40,000 are lower). Uniform's best stays at W 2,000, and σ 4,000's at W 1,000–2,000.
- Dragonfly at W 10,000 in 4 × 11 and 6 × 7 is below 8 × 5's best even in its fastest rep (0.65–0.83). Its medians at 16 and 32 nodes (0.35–0.77) include stalled reps (below).
- Uniform at W 4,000 in 4 × 11 runs at 0.18–0.30 of the best arm in every rep (34, 84 and 130 M committed ev/s at 8, 16 and 32 nodes). It is steady across reps, so it is not the stall: Devastator's own behaviour at that window and layout.

Charades ÷ Devastator (Devastator's best arm here), with §317's value in brackets; rates in M committed ev/s, higher is better:

| workload | 8 nodes | 16 nodes | 32 nodes |
|---|---|---|---|
| σ 4,000 | 1.31 (1.29): 275.87 / 209.79 | 1.31 (1.35): 548.78 / 419.34 | 1.33 (1.32): 1,029.35 / 772.91 |
| uniform | 1.16 (1.13): 225.89 / 194.02 | 1.39 (1.42): 450.17 / 323.89 | 1.41 (1.38): 618.96 / 439.73 |
| dragonfly | 1.21 (1.19): 231.87 / 190.91 | 1.29 (1.30): 417.42 / 322.60 | 1.29 (1.32): 762.23 / 590.28 |

- **Controls:** the 15 Devastator arms that §317 also ran are 0.961–1.059 of §317's medians; Charades' 9 are 0.973–1.013.

**The 64-node job (3819461), 2026-12-11 23:41–23:44 CST, stopped at its probe (exit 0, as designed).**
- **Preflight:** passed (counts equal across engines and layouts).
- **Probe:** Devastator 142.58 M committed ev/s against a stop line of 1,218.8 (0.90 of P64's 1,354.2). It committed the right count (11,581,451,841) with normal efficiency (0.987). Its simulation took 81.2 s, against 8.85 s for the same probe in 3814185: 72 s lost. Charades' probe passed (2,105.51 against 2,076.7).
- 2 min 41 s, about 2.9 SUs.
- In the earlier 64-node attempt (3814185, stopped on Charades' probe), 4 of its 11 Devastator preflight runs took 12.9–36.4 s from launch to exit, against about 1.5 s.

**Devastator loses about 30 s in some runs.** A run counts as stalled here if its simulation (count ÷ rate) took more than 1.3 times, and more than 3 s longer than, the fastest rep of the same arm in the same job:

| nodes | Devastator runs stalled | Charades runs stalled |
|---|---|---|
| 1 | 0 of 126 | 0 of 15 |
| 2–8 | 5 of 414 | 0 of 54 |
| 16 | 11 of 162 | 0 of 24 |
| 32 | 35 of 270 | 0 of 40 |

(jobs 3814183, 3818478 and 3819462)

- **How much:** 35 of the 51 stalled runs lost 25–35 s, and 5 lost 50–65 s; the rest lost 3–80 s.
- **Counts and efficiency** of stalled runs are normal; the time is lost inside the timed simulation.
- **Not one node:** the affected nodes differ from job to job.
- **Not the clock:** by `sacct`, the 50 stalled steps started across all six 10-minute bins of the hour. They come in bursts: 3818478 had 20 in 14:10–15:00 and 1 after 15:00.
- **Effect on the tables at 1–32 nodes:** none that matters. The medians absorb them: the best Devastator arm per node count and workload changes by at most 0.7% if stalled reps are dropped. So §317's ratios, and the table above, stand.
- **At 64 nodes** the stall hits a large share of runs (4 of 11 preflight runs in 3814185, and the probe in 3819461), so a 64-node job would stop at its probe, or its medians could include stalls.

**Predictions (§318), scored:**
1. Dragonfly 8 × 5 W 10,000 ÷ W 20,000 within 0.90–1.08: **right** (0.910–0.918); 4 × 11 and 6 × 7 below 8 × 5's best: **right**.
2. Uniform W 4,000 ÷ W 2,000 within 0.95–1.04: **wrong** (0.70–0.88).
3. σ 4,000 W 4,000 ÷ W 2,000 within 0.90–1.02: **wrong**, just below (0.879–0.886).
4. Controls within 0.93–1.07 of §317: **right** (0.961–1.059).
5. Charades ÷ Devastator within 0.08 of §317, Charades ahead in every cell: **right** (at most 0.04).
6. 64 nodes: **not tested** (probe stop).
7. Counts: **right** for e32.
8. Time and cost: e32 **right** (46 min, about 24.6 SUs, against about 50 min and 27). The 64-node job used 2.9 SUs.

**Decisions:**
- **Ritvik (2026-12-12):** hold the 64-node resubmission and look for the stall.
- **Source search:** found no 30-s timer on the data path (§322).
- **Next:** the diagnostic job, §322 (3821720).

### §322 · Devastator's 30-second stalls on Stampede3: a diagnostic job (design, 2026-12-12; written before any runs)

> **Status: design.** Ritvik approved the search on 2026-12-12 ("look for the stall"): first the source code, then, if that did not find it, one diagnostic job of about 20 min at 32 nodes (about 11 SUs). The source search did not find it. Job STALL: `jobs/charades-data/stall322/stall322.slurm` (md5 9519c899). Submitted 2026-12-12 as **3821720** (`sbatch -p skx -N 32 -n 1536 -t 00:20:00 stall322.slurm 3814182`; `check_job_script.sh --tacc` passed). Ran 2026-12-12 13:33–13:50; results in §323.

**What is known (§321):**
- Some Devastator runs take about 30 s longer than the other reps of the same arm, and a few about 60 s longer. Their counts and efficiency are normal.
- It hit 0 of 126 runs at 1 node, 5 of 414 at 2–8 nodes, 11 of 162 at 16 and 35 of 270 at 32, and the 64-node probe of 3819461. Charades: 0 of its 128 runs in the same jobs.
- The lost time is inside the timed simulation (`drain()` in `bench/phold-gauss.cxx`, timed after a barrier).
- It is not tied to the clock: the slow runs (from `sacct`) started at all minutes of the hour, in bursts (3818478: 21 in 14:10–15:00, 1 in 15:00–15:36).

**Source search on the Mac (2026-12-12): no 30-s timer on the data path.**
- **GASNet 2025.8.0, ofi conduit:** exit timeouts only (`GASNETC_DEFAULT_EXITTIMEOUT_*`, and a 10-s lock wait in `gasnetc_ofi_exit`). It sets `FI_PSM2_LAZY_CONN=1` (`gasnet_ofi.c`, line 1140), so the psm2 provider connects to each peer at its first message, inside the simulation.
- **libfabric's psm2 provider** (2.2.0 source; Stampede3's system libfabric is rpm 2.0.0): a lazy connection calls `psm2_ep_connect` with `conn_timeout`, 5 s by default, and aborts on failure (`psmx2_av.c`, lines 222–236). No run aborted.
- **libpsm2** (opa-psm2 source): 30 s appears only as the default endpoint-open timeout (`psm_ep.c`, line 648) and as the interval between stray-packet warnings. A lost packet is resent after 160–640 ms (`PSM2_ERRCHK_TIMEOUT`).
- **Devastator:** no timers; its threads only `sched_yield`.

**Design.** 32 nodes, skx, 20 min. DLS's staging (stage_j3814182) is used unchanged, with its md5 list checked, and the same launch lines as DLS.
- **Arm:** Devastator uniform PHOLD, 6 × 7 per node, W 2,000, full length, repeated. This is e32's arm; 1 of its 5 reps stalled in 3818478 and in 3819462.
- **Control:** after every 4th Devastator run, Charades' uniform controller at the paper's setting (WPs 512 at 32 nodes), on the same nodes.
- **Preflight:** a short run of each engine with the sampler going, with counts checked against e32's: Devastator 330,207,526 (full length 5,287,195,602), Charades 361,647,708 (5,790,767,104).
- **Diagnostics; none changes either engine's code or settings:**
  1. `deva_chitter_secs=1`: Devastator's rank 0 prints GVT and the commit rate at GVT rounds, at most once a second. The batch node timestamps each output line. No prints during a stall means GVT rounds stopped.
  2. A sampler step (`srun --overlap`, one task per node, for the whole job). Every second it records the node's network-card error and traffic counters. For each Devastator or Charades process it records CPU ticks and thread states, with the kernel wait channel of each thread that is not running.
  3. If a Devastator run is still going 20 s and 30 s after launch (normal: 13 s), thread states and `eu-stack` stacks of every process on every node. Also once at 8 s into the second run, as the baseline of a normal run; this also shows whether `eu-stack` can attach on compute nodes (ptrace scope 0 on the login node).
- **Stops** at the first failed run or wrong count. A run past its 120-s cap is cancelled by `run_phold.sh` and recorded.
- **Expected:** about 50 Devastator runs and 12 Charades runs.
- **Checked on the Mac** with the DLS stub harness (fake `srun`, `tail`). With a 33-s stall injected into the third run, both snapshots fired and the summary flagged it. A failed run stops the job (exit 1). Steps start beside the sampler; every step is on all 32 nodes; the sampler and followers stop.

**Predictions:**
1. 3–10 of about 50 Devastator runs lose 25–35 s (§321's 32-node rate, 10–13%), and none of the Charades runs. The stalls came in bursts, so none at all is possible; then the job says nothing about the cause.
2. During a stall, rank 0's status prints stop (GVT rounds stop), rather than going on at a lower rate.
3. In the snapshots, most threads are in Devastator's or GASNet's polling loops. One process, or a few, has a thread blocked in a system call or spinning inside libpsm2 or libfabric, on a connection or resend path.
4. The card counters show no dropped packets or link resends in stalled runs that normal runs lack (Charades on the same nodes is not affected).
5. Cost: at most 20 min × 32 nodes = 10.7 SUs.

**Decision rules:**
- **A cause in a setting** (for example the lazy connections): a follow-up job tests the changed setting against the default in the same allocation, only after Ritvik agrees. If the change removes the stalls, the 64-node DLS job reruns with it, and the paper says so.
- **Stalls tied by the counters to lost packets on particular nodes or links:** reported as a fabric problem. The ≤ 32-node medians stand (§321).
- **No stall in the job:** reported; no automatic resubmission.
- **Timings:** no number from this job goes into a table, because the diagnostics perturb the runs.

### §323 · STALL results: Devastator's lost time is a slow phase, not a stop: each GVT round takes 166–173 ms instead of 5–6 ms, close to libpsm2's 160-ms resend timeout; no node, error counter or blocked thread stands out (2026-12-12; batch job 3821720, 32 nodes, skx)

> **Status: current.** Results of §322. The job caught three slow Devastator runs out of 38. In each, the simulation does not stop: GVT rounds go on, but each takes about 170 ms instead of 5 ms, for 9–55 s, and then the run returns to full speed at once. All 32 nodes slow down together; no card error counter changes; every thread keeps running in its normal polling loop. A round time of 166–173 ms matches libpsm2's minimum resend timeout (160 ms, `PSM2_ERRCHK_TIMEOUT`) plus one normal round, which suggests that in a slow phase some message in each round is recovered only by that timeout. This is a hypothesis; the follow-up job proposed at the end of this section tests it (§326, approved 2026-12-14). **§331 ruled it out:** with the timeout shortened to 20:80:2 the slow phases are unchanged, and with the default their rounds were 106–133 ms, not 160 ms or more. No number from this job goes into a table (§322's rule).

**What ran.** 16 min 43 s, 8.9 SUs (§322 predicted at most 10.7).
- **Runs:** 37 full-length Devastator runs (uniform PHOLD, 6 × 7 per node, W 2,000) and the preflight run, all with the correct count. 9 Charades controls and the Charades preflight, all correct.
- **Placement:** all 62 steps on all 32 nodes.
- **GASNet's exit crash:** 3 Devastator runs (d_r8, d_r12, d_r13) printed their result and then crashed in GASNet's exit, about 20 s after the simulation ended. This is the crash DLS already accepts. Their simulations were normal (16.0–16.7 s).
- **Diagnostics:**
  - `eu-stack` attaches on compute nodes: the baseline snapshot (d_r2, 8 s) has all 1,728 threads (192 processes × 9).
  - The sampler wrote every second on all 32 nodes. Its end-of-job counter dumps exist only on c476-092 (the node running the batch script). On the other 31 nodes the sampler did not see its stop file within 20 s and was cancelled, probably because Lustre caches the failed lookup. A future sampler should write its final dump on SIGTERM.
- **Data:** `jobs/charades-data/stall322/` (log, `j3821720/`), with the scripts `chitter_322.py` (status lines), `samp_322.py` (sampler windows), `timeline_322.py` (overflows by run), `rounds_322.py` (round times), `stacks_322.py` and `topframe_322.py` (stacks), and `fulldiff_322.py` (start/end dumps).

**The slow runs.** The other 35 runs: simulation 15.14–18.36 s, median 16.15 s. Each status line below is rank 0's, about once a second, timestamped by the batch node. Round times come from the GVT advance in each phase and the run's sim time per round (end time ÷ window updates; every run takes 3,121–3,196 rounds, slow or not).

| run | simulation (s) | lost (s) | slow phase (s after launch) | commits in slow phase (M/s) | GVT round, slow phase (ms) | GVT round, rest of run (ms) |
|---|---|---|---|---|---|---|
| pf_d (preflight, end 128,000) | 20.20 | about 19 (§321: the preflight takes 1.7 s from launch to exit) | 0–19.5 | 9.5–16.5 | 99 | (too short to measure) |
| d_r14 | 28.88 | 12.7 | 0–13 | 6.6–15.2 | 166 | 6.3 |
| d_r32 | 71.38 | 55.2 | 14.5–69.5 | 1.2–16.3 | 173 | 5.7 |
| normal run (d_r1) | 15.14 | — | none | — | — | 4.8 |

- Only d_r32 lost more than 20 s, so the job's summary flagged only it.
- The slow phase starts either at launch (pf_d, d_r14) or in the middle of a run (d_r32, at GVT 1,570,140 of 2,048,000). It ends from one status line to the next: d_r32 goes from 10.3 to 210 to 325 M commits/s in two seconds.
- Efficiency during slow phases varies more from line to line (0.22–1.08 in d_r32) but averages 0.66–0.71 by run, as in normal phases, so rollbacks are not the cause.

**The sampler: all nodes slow down together; no errors.**
- **Traffic:** in d_r32, each node sent 1.21–1.30 × 10⁸ counter units/s (`port_xmit_data`) in the 12 s before the slow phase, and 4.22–4.38 × 10⁶ during it: 3.4% on every node, the same fraction as the commit rate. No node stands out.
- **Error counters** (`port_xmit_discards`, `port_rcv_errors`, `link_error_recovery`, `link_downed`, `local_link_integrity_errors`, `excessive_buffer_overrun_errors`, `symbol_error`, `PktDrop`, `DcRxReplay`, `DcTxReplay`): no change on any node in either window.
- **Receive-queue overflows** (`RcvHdrOvr`: packets the card drops because a receive context's header queue is full) do not follow the slow phases:
  - pf_d: 0 in its 19-s slow phase;
  - d_r32: 464 in 72 s, on 3 nodes;
  - d_r20, a normal run: 7,962 in 16 s, on 8 nodes;
  - 24 of the 35 normal runs had none.
- **Threads:** every Devastator process had 8 running threads (the main thread and 7 workers) and about 796% CPU, before and during the slow phase. The 9th thread, libpsm2's interrupt thread, sleeps in `poll`. No thread was waiting in the kernel, other than the snapshots' own ptrace stops.
- **c476-092 over the whole job** (the one node with both dumps): one bad link transfer packet in 9.6 × 10¹⁰ and 6 congestion notifications received (`DcRcvBcn`).

**The stacks: the same loops as a normal run.** Only the two d_r32 snapshots (20 s and 30 s) fell inside a slow phase. d_r14's had ended before 20 s, and pf_d's 20-s snapshot caught its exit.

| where the thread was (threads, of 192 main threads and 1,344 workers) | baseline (d_r2, 8 s) | d_r32, 20 s | d_r32, 30 s |
|---|---|---|---|
| main thread in `sched_yield` | 23 | 45 | 46 |
| main thread inside GASNet, libfabric or libpsm2 polling | 89 | 98 | 97 |
| workers in `deva::threads::progress_begin` | 277 | 387 | 411 |
| workers in the local barrier (`barrier_state_local::advance`) | 25 | 67 | 59 |
| frames on a connection, resend or timer path | 0 | 0 | 0 |

The only shifts are towards idle: more main threads yield, and more workers wait at the start of their progress loop. That is what waiting for messages looks like. No thread is stuck anywhere.

**Why 170 ms points at libpsm2's resend timer.**
- Every run takes about 3,150 GVT rounds. A slow phase does not add rounds; it makes each one about 30 times longer.
- libpsm2 resends a packet that has not been acknowledged after 160 ms at first, then doubles the wait up to 640 ms (`PSM2_ERRCHK_TIMEOUT`, default `160:640:2`). If one message of each round is lost or not acknowledged, the round takes 160 ms plus its normal 5–6 ms: 166 ms. That matches d_r14 exactly and d_r32 within 4% (an occasional doubled wait would add the rest).
- pf_d's 99 ms/round is shorter than one timeout, so in that run not every round waited. The run is short (220 rounds).
- **What this does not explain:**
  - why messages would be lost when no counter shows a drop;
  - why the slow phase starts and stops at once;
  - why Charades, which also uses libpsm2 on the same nodes, never shows it.
- **Other 100-ms-scale timers checked:**
  - libpsm2's receive thread polls at 10–100 Hz, but only when the main thread is not polling. Here the main threads poll all the time.
  - GASNet and libfabric's psm2 provider have no timer in this range (§322's source search).

**Predictions (§322):**
1. **Partly right.** 3 of 38 Devastator runs had a slow phase, inside the predicted 3–10. But they lost 13, 19 and 55 s, not 25–35 s, and only one passed the summary's flag. None of the 10 Charades runs did: right.
2. **Wrong.** The status lines did not stop. GVT kept advancing, with commits below 5% of their normal rate.
3. **Wrong in its second half.** Most threads were in their polling loops (right). No thread was blocked in a system call or on a connection or resend path.
4. **Right.** No drops or link resends in slow runs that normal runs lack. Receive-queue overflows were more frequent in some normal runs.
5. **Right.** 8.9 SUs.

**Decision (§322's rules).**
- The counters tie the slow phases to no particular node or link. So this is not reported as a fabric problem, and the ≤ 32-node medians stand (§321).
- The evidence points at a setting, libpsm2's resend timeout. So the next step is the follow-up §322 allows, only after Ritvik agrees: a job of about 20 min at 32 nodes (at most 10.7 SUs) that alternates Devastator runs with the default `PSM2_ERRCHK_TIMEOUT` and with `20:80:2`, set in the environment of `run_phold.sh`'s `srun`.
  - **If the timer is the cause:** slow phases in the shortened arm have rounds of about 26 ms instead of about 166 ms, and lose about one sixth as much time. Normal phases do not change.
  - **If not:** slow phases look the same in both arms.
  - **Power:** slow phases hit 3 of 38 runs here and 35 of 270 in §321. With about 18 runs per arm, the chance of at least one slow run in the shortened arm is about 0.75–0.9.
- Whether the paper's Devastator numbers would use a changed timeout is Ritvik's decision. At ≤ 32 nodes it changes medians by at most 0.7% (§321); at 64 nodes it decides whether the DLS job can run.

### §326 · Devastator's slow phases: libpsm2's resend timeout shortened against the default (design, 2026-12-14; written before any runs)

> **Status: design.** Ritvik approved the test on 2026-12-14 ("yes, submit … the timeout test"), as §323 proposed: one job of about 20 min at 32 nodes (at most 10.7 SUs). Job RTO: `jobs/charades-data/rto326/rto326.slurm` (md5 b56d8f5b). Submitted 2026-12-14 as **3829001** (`sbatch -p skx -N 32 -n 1536 -t 00:20:00 rto326.slurm 3814182`; `check_job_script.sh --tacc` passed; md5 checked on Stampede3). Results: §331 (the timeout is not the mechanism).

**Question.** In §323's slow phases each GVT round took 166–173 ms instead of 5–6 ms. libpsm2 resends an unacknowledged packet after 160 ms at first, doubling up to 640 ms (`PSM2_ERRCHK_TIMEOUT`, default `160:640:2`). Does that timeout set the round time in a slow phase? If it does, shortening it shrinks the slow phases' cost, and the timeout is the mechanism by which they cost time (not what starts them).

**Design.** 32 nodes, skx, 20 min. DLS's staging (stage_j3814182), unchanged, with its md5 list checked; the same launch line as DLS and STALL.
- **Arms,** alternated in ABBA order (d s s d d s …), otherwise STALL's arm (Devastator uniform PHOLD, 6 × 7 per node, W 2,000, full length):
  - **d:** libpsm2's default (`PSM2_ERRCHK_TIMEOUT` unset in the job, so 160:640:2 ms);
  - **s:** `PSM2_ERRCHK_TIMEOUT=20:80:2`, exported only for that run's `srun`, which passes the environment to every process (`run_phold.sh` uses no `--export`).
- **Preflight:** one short run per arm (end 128,000; count 330,207,526) with `PSM2_VERBOSE_ENV=1`, which makes libpsm2 print each variable whose value is not its default. Arm s must print the setting (192 processes expected; none at all stops the job), and arm d must not print it.
- **Measured:** rank 0's status lines (`deva_chitter_secs=1`), timestamped by the batch node, as in STALL. The sampler and the stack snapshots are not used, and there are no Charades runs, so all of the time goes to Devastator runs: about 50, 25 per arm.
- **Analysis:** §323's method (`rounds_322.py`, `chitter_322.py`): per run, the slow phase (status lines under 100 M commits/s), its GVT round time and the rest of the run's.
- **Stops** at a failed run or a wrong count (full length 5,287,195,602). A run past the 120-s cap is cancelled by `run_phold.sh` and recorded. A result followed by GASNet's exit crash counts, as in DLS. No new run starts with less than 170 s left.
- **Checked on the Mac** with STALL's stub harness (fake `srun` printing libpsm2's lines when both variables are set):
  - with a slow run injected into s_r2: the preflight passed, the arms alternated d s s d, s_r2 was flagged in the summary, and all 28 steps were on all 32 nodes;
  - with libpsm2's lines withheld: the job stopped after arm s's preflight (exit 1);
  - with a failed run (s_r3): the job stopped (exit 1).
  - `check_job_script.sh --tacc` passed on the script and on the submit line.

**Predictions:**
1. **Preflight:** arm s prints `PSM2_ERRCHK_TIMEOUT` with 20:80:2 in all 192 processes; arm d prints no line naming it. Both counts are right.
2. **Slow phases occur in both arms at about the same rate:** 1–5 runs per arm (8% in §323, 13% at 32 nodes in §321). The timeout is not expected to start them. They came in bursts, so a job with none is possible, and then it says nothing.
3. **If the timeout sets the round time** (I expect this): arm s's slow phases have rounds of 20–50 ms (20 ms plus a normal round, with some doubled waits), against 150–200 ms in arm d. Commits during arm s's slow phases run at 10–30% of normal instead of under 5%, so a slow phase of the same number of rounds costs about a sixth as much time.
   **If not:** arm s's slow-phase rounds are also 150–200 ms.
4. **Normal phases do not change:** each arm's median simulation time is 15.8–16.6 s and within 2% of the other's, with rounds of 4.8–6.3 ms (§323). Normal acknowledgements take far less than 20 ms, so the shorter timeout should not cause extra resends.
5. **Cost:** at most 20 min × 32 nodes = 10.7 SUs.

**Decision rules:**
- **Arm s's slow-phase rounds ≤ 50 ms while arm d's are ≥ 150 ms** (at least one slow phase in each arm): the timeout sets what a slow phase costs. Reported to Ritvik. Whether the 64-node DLS job reruns with `PSM2_ERRCHK_TIMEOUT=20:80:2`, and whether the paper's Devastator numbers use it, is his decision. If they do, the paper says so.
- **Arm s's slow-phase rounds also ≥ 150 ms:** the timeout is not the mechanism. Reported; no further job without Ritvik.
- **No slow phase in arm s:** inconclusive. Reported; no automatic resubmission.
- **Arm s slower in normal phases by more than 2%:** reported as a cost of the setting, whatever the other results.
- **Timings:** no number from this job goes into a table (status lines on, alternating arms).

### §331 · RTO results: Devastator's slow phases with libpsm2's resend timeout shortened (2026-12-14; job 3829001, skx)

> **Status: current.** Results of §326. Shortening libpsm2's resend timeout from the default 160:640:2 ms to 20:80:2 ms does not change Devastator's slow phases. Arm s (shortened) had 2 slow runs of 26, arm d (default) 4 of 26 plus its preflight. Arm s's slow phases committed at the same rate (2–7% of normal), had the same GVT round time (median 98–125 ms per run, against arm d's 106–133 ms) and lost as much time (about 30 s per run). So the resend timeout is not what sets a slow phase's cost, and §323's hypothesis is withdrawn. In this job, arm d's slow-phase rounds were 106–133 ms, not §323's 161–167 ms, so the round time in a slow phase is not tied to 160 ms. Normal runs: the two arms' medians are within 1.4%. No number from this job goes into a table (§326's rule).

**Job.** 3829001, 2026-12-14 11:10–11:27 CST (17 min 13 s), 32 skx nodes (c479-092, c494-[083-084], c496-[004,011,103-104], c498-[043-044,071-072], c504-[021-024,114], c505-[001-003,012-014,021], c506-[072-074,081-083,093-094,101]). About 9.2 SUs (32 nodes × 0.287 h).
- **Data:** `jobs/charades-data/rto326/`: the script, the log `rto326_3829001.out`, the run outputs `j3829001/`, and the scripts `rounds_326.py` (§323's `rounds_322.py`; preflights end at 128,000), `chitter_326.py` (status lines) and `slow_326.py` (slow phases, below); their outputs `rounds_all.txt` and `slow_phases.txt`.

**Checks.**
- **Preflight passed.** In arm s, libpsm2 printed `PSM2_ERRCHK_TIMEOUT … => 20:80:2 (default was 160:640:2)` in all 192 processes, three times in each (576 lines). Each process opens three libpsm2 endpoints: the libfabric psm2 provider sets `PSM2_MULTI_EP=YES`, and libpsm2 reads the setting per endpoint. The receive thread runs on the first endpoint only (`PSM2_RCVTHREAD` 0x1 once and 0x0 twice per process). Arm d printed no line naming the variable.
  - The job's file `psm_env_pf_s.txt` keeps only the 8 most frequent libpsm2 lines, so the setting is not in it; the check counted it in `deva/pf_s.out`.
- **Runs:** 52 full-length runs (26 per arm, in ABBA order) and the two preflights, all with the correct count (5,287,195,602; preflight 330,207,526). No run reached the 120-s cap.
  - 6 runs (d_r12, d_r24, s_r5, s_r8, s_r22, s_r26) printed their result and then crashed in GASNet's exit, the crash DLS accepts. Their simulation times count.
- **Placement:** all 54 steps on all 32 nodes. The runs ended with 169 s left (the guard is 170 s).

**Slow phases.** A status line is slow if it reports under 100 M commits/s. `slow_326.py` measures a run's round time only between two consecutive slow lines, so a phase's first and last seconds don't count. Its round time is the elapsed time divided by the rounds, where rounds = GVT advance ÷ (end time ÷ window updates). §323's two slow runs are measured the same way, for comparison.

| run | arm | simulation (s) | lost (s) | slow phase (s after launch) | commits in slow phase (M/s) | commits in slow phase (% of the run's fast lines) | GVT round in slow phase (ms): median [range] |
|---|---|---|---|---|---|---|---|
| pf_d (preflight) | d | 9.59 | about 8.3 | from launch, 5 status lines | 12.0–17.2 | 2.7–3.9 (of a normal run's 440 M/s) | not measured (no timestamps) |
| d_r5 | d | 41.86 | 29.8 | 3.5–32.6 | 6.2–74.6 | 1.4–17.3 | 113 [23–306] |
| d_r16 | d | 24.20 | 12.1 | 8.0–15.6 | 15.7–79.0 | 6.1–30.9 | 44 [31–96], 3 intervals |
| d_r22 | d | 27.73 | 15.7 | 1.5–16.6 | 3.6–19.9 | 0.8–4.5 | 106 [92–197] |
| d_r26 | d | 34.98 | 22.9 | 5.0–23.6 | 0.0–17.8 | 0.0–4.0 | 133 [88–222] |
| s_r8 | s | 41.71 | 29.5 | 2.0–31.1 | 10.0–28.8 | 2.3–6.7 | 125 [57–193] |
| s_r23 | s | 42.89 | 30.7 | 11.0–39.6 | 10.2–75.0 | 2.3–17.3 | 98 [22–197] |
| §323's d_r14 | d | 28.88 | 12.7 | 3.5–12.5 | 0.0–15.2 | 0.0–4.7 | 167 [94–396] |
| §323's d_r32 | d | 71.38 | 55.2 | 15.6–69.2 | 1.2–16.3 | 0.4–5.1 | 161 [95–1010] |

- **Lost time** is the run's simulation time minus its arm's median normal run: 12.06 s for arm d, 12.23 s for arm s. For pf_d, it is pf_d's simulation time minus pf_s's (1.27 s). §323's rows are from §323's table.
- **pf_d:** its timestamped copy stops inside libpsm2's verbose output (14 MB per preflight), so its status lines carry no times. Its 5 status lines after the first are at 12.0–17.2 M commits/s, then 180 M.
- **The commit range's upper end** (75–79 M/s, up to 31%) is a line at the edge of a phase. Inside a phase, both arms commit at 0–7% of normal.
- **Rate:** 6 of the 52 full runs had a slow phase (12%; §321: 13% at 32 nodes). Arm d's 4 against arm s's 2 is no evidence of a difference (Fisher's exact test, two-sided p = 0.67).
- **When:** a slow phase starts at launch (d_r22, s_r8) or in the middle of a run (s_r23, at 11 s). The six slow runs are spread through the job (11:13–11:27 CST).
- **Rounds per run:** slow runs take as many rounds as normal ones (2,984–3,131 in all 52), as in §323.

**Normal runs** (the 46 without a slow phase):

| arm | runs | simulation (s): median [range] | committed rate (M ev/s): median | GVT round (ms): range of run means |
|---|---|---|---|---|
| d (default) | 22 | 12.06 [11.75–12.65] | 438.4 | 3.9–4.2 |
| s (20:80:2) | 24 | 12.23 [11.78–14.53] | 432.5 | 3.9–4.8 |

- Arm s's median is 1.4% above arm d's, inside the 2% rule. Two arm-s runs without slow lines were slower (13.84 and 14.53 s).
- Arm d's 438.4 M ev/s is 0.997 of §321's 32-node median for the same arm (439.73). DLS ran without status lines (`dls309.slurm` sets no `deva_chitter_secs`) and RTO with one a second, so the status lines cost at most about 0.3%. A later job can keep them on to detect slow phases. STALL's normal runs (§323, median 16.15 s, rounds 4.8 ms) ran at about 0.75 of this rate. Probably the cause is STALL's sampler, which read every node's counters each second; it is the main difference in how Devastator ran. That may also have lengthened STALL's slow-phase rounds.

**Predictions (§326):**
1. **Preflight counts: right,** except the number of lines: 576, three per process (one per libpsm2 endpoint), not 192. Every process printed the setting; arm d printed none.
2. **Slow phases in both arms at 1–5 runs per arm: right.** Arm d 4 (plus its preflight), arm s 2.
3. **Wrong.** I expected the timeout to set the round time. Arm s's slow-phase rounds were 98–125 ms, not 20–50 ms. Its commits ran at 2–7% of normal, not 10–30%, and each slow run lost about 30 s, not a sixth as much. The other branch ("arm s's rounds also 150–200 ms") holds in its sense, that the arms look the same, but at a lower round time: in this job, arm d's rounds were also 106–133 ms.
4. **Partly right.** The arms' normal medians are within 2% (1.4%). The values are wrong: 12.1–12.2 s, not 15.8–16.6 s, and rounds of 3.9–4.8 ms, not 4.8–6.3 ms. I took STALL's normal runs as the reference, but those were slowed by STALL's diagnostics; §321's 439.73 M ev/s was the right one.
5. **Cost: right,** about 9.2 SUs (at most 10.7).

**Decision rules (§326):**
- The first rule (arm s ≤ 50 ms while arm d ≥ 150 ms) does not apply: arm s's rounds are 98–125 ms.
- The second rule's threshold (arm s ≥ 150 ms) came from §323's 166–173 ms, and neither arm reached it in this job. But the question the rules were written to decide has an answer: shortening the timeout does not shorten a slow phase's rounds (98–125 ms against 106–133 ms). So the second rule's conclusion applies: **the timeout is not the mechanism.** This is reported to Ritvik; no further job without his agreement.
- Arm s is not slower in normal phases by more than 2% (1.4%).

**What this changes.**
- **§323's hypothesis is withdrawn.** Its only evidence was that 166–173-ms rounds matched libpsm2's 160-ms resend timeout. In this job, rounds in slow phases are 106–133 ms with the default timeout, and single intervals range from 22 to 306 ms. Neither points at a fixed timer.
- **§323's other findings stand:** all nodes slow down together, no card error counter changes, and every thread keeps polling.
- **The cause of slow phases is unknown.** What is known: they occur only in Devastator (Charades none in §321–§323), start at launch or mid-run, cut commits to under about 7% for 8–30 s in this job (up to 55 s in §323), and end within a second or two. They hit about 12% of 32-node runs.
- **For the paper,** nothing changes at ≤ 32 nodes: medians absorb the slow runs (at most 0.7%, §321). What to do at 64 nodes (the DLS job, held) is Ritvik's decision. One option is to run it with more reps per cell and report medians, with a note on the slow phases. Another is to report Devastator at 64 nodes with the slow phases as a stated limitation. A third is to look further for the cause (for example libpsm2's receive thread, or another libfabric provider), which is open-ended.

### §334 · DLS at 64 nodes with Devastator's slow phases detected and set aside (design, 2026-12-14; written before any runs)

> **Status: design, submitted.** Ritvik decided on 2026-12-14, after §331 ("yes, change the DLS job and write the design"), to rerun the held 64-node DLS job with Devastator's slow phases detected and set aside, and approved this design the same day ("yes, submit the 64-node DLS job"). Submitted 2026-12-14 as **3830658** (`sbatch -p skx -N 64 -n 3072 -t 04:30:00 dls309.slurm 64 3814182`; `check_job_script.sh --tacc` passed on the script and the submit line; md5 0421d471 checked on Stampede3; staging folder's pass mark and 66-file list present). Results: §335 (ran to the end; 28 of 245 Devastator runs set aside). Job script: `jobs/charades-data/dls309/dls309.slurm`, mode `64` (md5 0421d471, was 172323fa); the other modes are unchanged. It uses the smoke job 3814182's staging, unchanged (66 files, md5 list checked by the job).

**Why.** At 64 nodes Devastator's slow phases are at least as common as at 32 nodes, and they come in bursts: 5 of the 30 Devastator runs in the two 64-node attempts (17%). Four were preflight runs in 3814185, which took 12.9–36.4 s from launch to exit instead of about 1.5–2 s. The fifth was the probe in 3819461, which lost 72 s and stopped that job (§321). Their cause is unknown: §331 ruled out libpsm2's resend timeout. With 5 reps, a cell's median can itself be a slow run. This job measures Devastator at 64 nodes with each run that has a slow phase set aside by a rule fixed here, and with enough runs per cell. Setting those runs aside favours Devastator, so Charades ÷ Devastator at 64 nodes errs low; the paper says so and gives the count.

**What changes** (mode `64` only; the grid is §318's: the five workloads, 54 runs per rep, Charades 5 and Devastator 49):
1. **Status lines:** every Devastator run (preflight, probe, timing) prints rank 0's status line once a second: `CHITTER=1` through `run_phold.sh` for PHOLD, and `deva_chitter_secs=1` for dragonfly. Devastator prints them from its common drain loop, so dragonfly prints the same lines as PHOLD. They cost at most about 0.3% (§331).
2. **The rule, fixed before any run** (`slowcls.py`, which the job writes into its folder from the script):
   - **Slow line:** a status line under 0.15 × the run's highest status line. A run's first and last lines are ignored. The first covers start-up: in a normal run it reports about 0.7 of the run's rate. The last may be dragonfly's drain: generation stops at 300,000 ns of the 310,000-ns run.
   - **Slow phase:** 2 or more consecutive slow lines.
   - **Set aside:** a run with a slow phase whose simulation took more than 1.3 × its cell's fastest run, and more than 3 s longer (§321's criterion). A short dip that costs little time is kept.
   - **Cell:** workload, layout and window; its runs are the reps and the top-up runs.
   - **Short cell:** fewer than 3 runs not set aside, or a slow phase in every run (then its fastest run is itself slow, and the time criterion cannot work).
   - **Basis:** in a slow phase, commits run at 0–7% of normal (§331), so 0.15 leaves a margin. On RTO's 52 runs and STALL's 37, the rule sets aside exactly the 8 slow runs that §323 and §331 identified by hand (6 + 2), and finds no slow phase in the other 81 runs.
3. **Probe:** if Devastator's probe run is below its stop line (1,218.8 M ev/s) *and* has a slow phase, it is run once more, and the rerun decides. A probe below the line without a slow phase stops the job, as before: that is the slow allocation the probe exists to catch. Charades' probe is unchanged.
4. **Reps and top-ups:**
   - 5 reps as before, each starting only with 45 min left (was 35), since slow phases lengthen a rep.
   - Then up to 4 top-up rounds. In each, every short cell runs once more (tags `_t1` to `_t4`), in name order. Each run starts only with 6 min left, which covers a run that hits its cap (200 s on PHOLD, 300 s on dragonfly) plus the end-of-job steps.
   - Charades gets no top-ups: none of its runs stalled in §321 (0 of 133) or had a slow phase in §323 (0 of 10).
5. **Summary:**
   - medians over the runs not set aside, and over all runs;
   - the counts of runs set aside, of slow phases that cost little time, and of over-time runs without a slow phase;
   - the cells still short;
   - per-run detail in `slow_runs.txt` and `slow_cells.txt`.
6. **Time limit:** 4 h 30 min (was 3 h).

**Checked on the Mac** with §309's stub harness. Its fake `srun` now prints status lines when `deva_chitter_secs` is set. It injects named runs that are:
- slow, either mid-run or from launch;
- a short dip with no time lost;
- slow with no slow phase.

It ends every dragonfly run with a low drain line. It rejects any Devastator run whose status lines don't match the mode. Every test ran with 0 rejections:
- **Smoke:** passed, unchanged.
- **Mode `64`, all paths at once:**
  - every Devastator run printed status lines;
  - all 297 steps ran on the allocation;
  - of 250 Devastator timing runs, exactly the 11 injected slow runs were set aside (one mid-run on dragonfly, one from launch);
  - the short dip and the over-time run without a slow phase were kept;
  - none of the 74 dragonfly runs with a low last line was flagged.
- **Top-ups:**
  - a cell with 2 of 5 runs left gained a top-up run and reached 3;
  - a cell slow in all 5 reps and in its first top-up run reached 3 after the 4th round.
- **Medians over the runs not set aside:** 1,920 against 363 over all runs, in the fake's units.
- **Probe:**
  - slow once: rerun, pass;
  - slow twice: stop (exit 0);
  - below the line without a slow phase: stop, no rerun.
- **Top-ups with no time left** (guard set to 999 min): no run started, and the cell was reported short. **A failed top-up run** stopped the job (exit 1).
- **Mode `e32`, with status lines forbidden:** ran as before (225 steps, each on its series).
- **The classifier as embedded in the script** (md5 334cbfc6) gives the same results on RTO's and STALL's data.
- **Python:** `/usr/bin/python3` on Stampede3 is Python 3.9; the job stops before its preflight if `python3` is missing, and logs its version.
- **`check_job_script.sh --tacc`** passes on the script and on the submit line.

**Predictions** (written before any run):
1. **Preflight** passes, with P64's counts, and on dragonfly one count across the layouts and Charades (as in 3814185 and 3819461).
2. **Probe:** Devastator passes directly or after one rerun. A stop is still possible: two slow probe runs in a row (0.03–0.16 if 17–40% of runs are slow, more in a burst), or a slow allocation (Charades' probe stopped 3814185 at 0.895 of P64).
3. **Slow phases** in 10–40% of Devastator's timing runs. The comparisons: 12–13% at 32 nodes (§321, §331), and 5 of 30 in the 64-node attempts, most of them 1–3-s runs, which a slow phase hits less often than full-length ones. Each run set aside loses 8–75 s.
4. **The rule:**
   - fewer than 2% of runs have a slow phase that costs little time (RTO and STALL: none of 89);
   - dragonfly's last line flags nothing.
5. **Top-ups:** 5–20 cells are short after the 5 reps. After the top-ups every cell has at least 3 runs not set aside.
6. **Controls,** as §309's prediction 3: Devastator at 2 × 23 and Charades' controller are within 0.93–1.07 of the paper's 64-node medians (P64, A64). Devastator's σ 2,000 at 2 × 23 W 1,000 is within that range of P64's 1,354.2 M ev/s; for Devastator the comparison uses the runs not set aside.
7. **64-node values:** §318's prediction 6, unchanged. Devastator's best layout ÷ 2 × 23: about 1.19 (σ 2,000), 1.40 (σ 4,000), 1.21 (lookahead 10 σ 2,000), 1.3–1.5 (uniform), 1.7–2.0 (dragonfly). Charades ÷ Devastator at its best: σ 2,000 1.35–1.50, σ 4,000 1.30–1.45, lookahead 10 σ 2,000 1.20–1.35, uniform 1.9–2.4, dragonfly 1.35–1.75. Charades leads in every cell.
8. **Time and cost:**
   - preflight and probe about 5 min;
   - each rep 25–40 min (§318's 24 min without slow phases, plus 49 runs × the slow share × about 40 s);
   - top-ups 10–30 min;
   - in all about 2.7–3.9 h, 175–250 SUs, at most 288 at the 4 h 30 min limit. TG-ASC050039N has 1,401 SUs (2026-12-14).

**Decision rules** (after the results):
- **Devastator's 64-node value** per workload is its best (layout, W) by the median over the runs not set aside, among cells with at least 3 such runs. Charades ÷ Devastator at 64 nodes comes from this allocation.
- **The paper** says that at 64 nodes Devastator's runs with a slow phase were set aside, how many, and that this favours Devastator; the wording is Ritvik's. 1–32 nodes stay as they are (§321: at most 0.7%).
- **A cell still short** of 3 runs is reported, and becomes a best only if Ritvik decides.
- **More than half of Devastator's runs set aside:** reported to Ritvik before any number is used.
- **A best at a grid's edge** is reported, not widened (§318).
- **A probe stop** is reported; I resubmit only after Ritvik agrees. **A failed run** stops the job (§309).

**Submission, after approval:**
- copy the script to `/scratch/09863/rrao/charades-jobs/` and check its md5 there;
- run `check_job_script.sh --tacc --cmd` on the submit line;
- submit: `sbatch -p skx -N 64 -n 3072 -t 04:30:00 dls309.slurm 64 3814182`.

### §335 · DLS results at 64 nodes with Devastator's slow runs set aside (2026-12-16; job 3830658, skx)

> **Status: current.** Results of §334. The 64-node job ran to the end: the probe passed directly, and all 270 runs finished with the right counts. 28 of Devastator's 245 timing runs (11%) had a slow phase and were set aside, 16 of them on dragonfly; 27 of the 28 fell in reps 1–2. Every cell kept at least 3 runs, so no top-up ran. Setting the slow runs aside moves each workload's best Devastator cell by at most 1.0%. Charades ÷ Devastator at its best (layout and W, 64 nodes): σ 2,000 1.37, σ 4,000 1.29, uniform 2.32, lookahead 10 σ 2,000 1.22, dragonfly 1.50. Charades leads in every cell. The controls are within 0.947–1.015 of P64's and A64's medians.

**Job.** 3830658, 2026-12-15 09:02–11:20 CST (2 h 17 min 38 s), 64 skx nodes:
c476-[021,042-043,093,111], c477-[032,072,083], c478-[084,114], c479-[013,083,112,114], c480-[002,041,073,081,102], c481-[012,021,033,043,113], c482-[014,041-042,072,112], c483-[014,034,084,113], c484-021, c485-[021,041], c486-[012,103,114], c489-[013,031,044], c493-001, c497-[033-034,041-043], c500-[011-014,021-022,094,101], c502-[032-033], c505-[023-024], c506-[024,031-033].

About 147 SUs (64 nodes × 2.29 h).
- **Data:** `jobs/charades-data/dls309/j3830658/`: the log, `runs.txt`, `runs_normal.txt`, `slow_runs.txt`, `slow_cells.txt` and the run outputs.
- **Analysis:** `jobs/charades-data/dls309/dls_334.py`; its output is `j3830658/dls_334.txt`.

**Checks.**
- **Staging:** 66 files unchanged. The classifier is `slowcls.py` 334cbfc6, run by Python 3.12.11 (the login environment's python module, ahead of the system's 3.9).
- **Preflight:** passed. σ 2,000: 723,333,296 in both engines; dragonfly: 2,726,229,508 in all four layouts and Charades.
- **Probe:** passed without a rerun.
  - Devastator ran 1,349.72 M ev/s (0.997 of P64's 1,354.2), with no slow status lines.
  - Charades ran 2,134.60 (0.925 of P64's 2,307.4; stop line 2,076.7).
  - Both committed P64's 11,581,451,841.
- **Runs:** 270, all ok (Devastator 245, Charades 25), with one count per workload and layout; dragonfly has one count across the four layouts and Charades. No GASNet exit crash and no run at its cap.
- **Placement:** all 292 steps on the job's 64 nodes.
- **Rep durations:** 36.9, 30.0, 22.9, 22.6 and 23.0 min.

**Slow phases (§334's rule).** 34 of the 245 Devastator timing runs had a slow phase:

| | runs |
|---|---|
| set aside (a slow phase and over time) | 28 |
| a slow phase but not over time (kept) | 6 |
| over time without a slow phase (kept) | 3 |

By rep, runs with a slow phase / set aside (49 runs per rep):

| rep 1 | rep 2 | rep 3 | rep 4 | rep 5 |
|---|---|---|---|---|
| 16 / 16 | 12 / 11 | 1 / 0 | 4 / 1 | 1 / 0 |

By workload, runs with a slow phase / set aside:

| dragonfly | uniform | σ 4,000 | σ 2,000 | lookahead 10 σ 2,000 |
|---|---|---|---|---|
| 21 / 16 of 75 | 6 / 5 of 75 | 3 / 3 of 35 | 2 / 2 of 30 | 2 / 2 of 30 |

- **When:** they came in a burst. 27 of the 28 runs set aside ran in reps 1–2 (09:05–10:12 CST); reps 3–5 set aside one.
- **Time lost per run set aside:** median 33.0 s, range 3.9–147.5 s, 1,278 s in all. The three longest losses (104, 129 and 147 s) were dragonfly runs, whose simulations are 26–89 s even without a slow phase.
- **The six kept despite a slow phase** each had exactly 2 consecutive slow lines and lost 2.5–13.5 s. Five were dragonfly runs; one was uniform 6 × 7 W 4,000.
- **The three over time without a slow phase** were 1.37–1.40 × their cell's fastest run, with at most one slow line.
- **Dragonfly's last line:** none of the 75 dragonfly timing runs ended on a line under 0.15 of its highest, so ignoring the last line changed nothing here.
- **Charades in the same burst:** some of its reps in reps 1–2 are also low, but mildly. σ 2,000 rep 1 ran at 0.84 of its median, σ 4,000 rep 1 at 0.91, and dragonfly rep 2 at 0.75; its other reps are within 0.95–1.03. Devastator's runs set aside ran at 0.16–0.70 of their cells' fastest. Charades has no status lines, so whether it had a short slow phase of its own is not known.

**The 64-node values** (medians in M committed ev/s, higher is better; Devastator over the runs kept):

| workload | Devastator best: layout, W | median (runs kept) | best by all runs | kept ÷ all, best cell | Devastator 2 × 23 best | best ÷ 2 × 23 | Charades controller (5 reps) | Charades ÷ Devastator best |
|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 6 × 7, W 2,000 | 1,596.34 (4) | 6 × 7 W 1,000, 1,593.09 | 1.010 | W 1,000, 1,344.24 | 1.19 | 2,185.50 | **1.37** |
| σ 4,000 | 6 × 7, W 2,000 | 1,528.53 (4) | the same, 1,515.50 | 1.009 | W 1,000, 1,074.71 | 1.42 | 1,976.83 | **1.29** |
| uniform | 4 × 11, W 1,000 | 613.90 (5) | the same | 1.000 | W 1,000, 490.96 | 1.25 | 1,425.71 | **2.32** |
| lookahead 10, σ 2,000 | 6 × 7, W 400 | 1,568.37 (4) | the same, 1,568.29 | 1.000 | W 200, 1,277.51 | 1.23 | 1,906.93 | **1.22** |
| dragonfly | 8 × 5, W 20,000 | 1,034.65 (3) | the same, 1,026.44 | 1.008 | W 20,000, 551.38 | 1.88 | 1,556.27 | **1.50** |

- **Charades ÷ Devastator against the paper's 64-node values** (Devastator at 2 × 23, RESULTS.md): 1.70, 1.94, 3.00, 1.55 and 2.82. Devastator's best layout cuts the lead to 1.22–2.32, but Charades still leads in every cell. At 32 nodes §317's values were 1.40, 1.32, 1.38, 1.23 and 1.32.
- **Setting slow runs aside** moves only 4 of the 49 cells' medians by more than 2%, all dragonfly cells at W 10,000 or W 80,000, none of them a best (1.023–1.125). Each best moves by at most 1.0%. The slow runs mostly fell in reps 1–2, so the medians of 5 absorbed them.
- **Close seconds:**
  - σ 2,000: 6 × 7 W 1,000 is 0.998 of W 2,000.
  - lookahead 10: 6 × 7 W 200 is 0.990 of W 400.
  - uniform: 8 × 5 W 2,000 is 0.966 of 4 × 11 W 1,000, and 6 × 7 W 1,000 is 0.964. At 32 nodes the best was 8 × 5 W 2,000.
- **Spread between reps in the best cells** (max ÷ min of the runs kept):
  - uniform 4 × 11 W 1,000: 1.226 (rep 2 at 503 against 606–616 in the other four);
  - σ 4,000 6 × 7 W 2,000: 1.113 (rep 3 at 1,400 against 1,516–1,559);
  - the other three: 1.008–1.026.

  Neither of the two wide cells had a slow phase in its low rep, and the medians do not depend on it.
- **Charades' spread** is 1.04–1.36. Its wide cells are dragonfly (1.356, rep 2) and σ 2,000 (1.214, rep 1), both in the burst.

**Controls** (the arms the paper's 64-node jobs ran; within 0.93–1.07 expected):
- Devastator 2 × 23 at P64's or A64's W, runs kept, against those jobs' medians: σ 2,000 0.993, σ 4,000 1.015, uniform 1.003, lookahead 10 σ 2,000 0.987, dragonfly 1.001.
- Charades' controller against P64 and A64: 0.947, 0.961, 0.971, 0.951 and 1.000.

**Grid edges** (reported, not widened: §318's rule):
- σ 2,000's best is W 2,000, the top of its grid (500–2,000), and lookahead 10's is W 400, the top of its grid (100–400). Both are level with the next W (0.998 and 0.990). At 32 nodes the next W up lost on σ 4,000 (W 4,000: 0.88 of W 2,000, §321), as it does here (6 × 7 W 4,000: 0.87 of W 2,000).
- The Gaussian bests are in 6 × 7, and dragonfly's in 8 × 5: the smallest processes run for those workloads, as at 1–32 nodes (§317).
- Uniform's best is inside its grid.

**Predictions (§334):**
1. **Preflight: right.**
2. **Probe: right.** It passed without a rerun.
3. **Slow phases in 10–40% of runs: right,** at the low end (11% set aside, 14% with a slow phase). **Loss of 8–75 s per run: partly wrong.** The median was 33 s, but one PHOLD run lost 3.9 s and three dragonfly runs lost 104–147 s.
4. **Under 2% with a slow phase but kept: wrong,** just over (6 of 245, 2.4%). **Dragonfly's last line flags nothing: right**; none was low.
5. **Top-ups: wrong** on the count. No cell was short, against the 5–20 predicted: the burst hit at most 2 of a cell's 5 reps. Every cell has at least 3 runs kept: right.
6. **Controls: right** (0.947–1.015).
7. **64-node values (§318's prediction 6):**
   - Devastator best ÷ 2 × 23: σ 2,000 1.19 (about 1.19), σ 4,000 1.42 (about 1.40), lookahead 10 1.23 (about 1.21) and dragonfly 1.88 (1.7–2.0) are right. Uniform 1.25 is just below 1.3–1.5.
   - Charades ÷ Devastator: σ 2,000 1.37 (1.35–1.50), lookahead 10 1.22 (1.20–1.35), uniform 2.32 (1.9–2.4) and dragonfly 1.50 (1.35–1.75) are right. σ 4,000 1.29 is just below 1.30–1.45.
   - Charades leads in every cell: right.
8. **Time and cost: wrong,** lower than predicted: 2.29 h and about 147 SUs, against 2.7–3.9 h and 175–250. The reps took 22.6–36.9 min (25–40 predicted), but no top-up ran.

**Decision rules (§334):**
- **Devastator's 64-node values** for these five workloads are the bests above. Every cell has at least 3 runs kept, and fewer than half the runs were set aside.
- **The paper** should say that at 64 nodes Devastator's runs with a slow phase were set aside: 28 of 245, by a fixed rule, which favours Devastator. Here this changes no best by more than 1.0%. The wording is Ritvik's.
- **The grid edges** above are reported, not widened, unless Ritvik decides.
- **RESULTS.md's pending change** (§317, 1–32 nodes) now has a 64-node column for these five workloads. Which allocation the paper's Charades numbers come from is still Ritvik's decision (§309).

## Checks on the Mac


Moved here from `~/pdes-baselines/NOTES.md` and `~/pdes-baselines/ross-debug/REPORT.md`, which keep the build notes and the diagnosis. Counts only: Mac timings are meaningless.

### ROSS reproduces Charades (2026-10-21, Mac)

**1. Cross-engine: ROSS reproduces Charades' committed-event counts exactly.**
- The Charades side is single-process: `~/charades/models/phold/simple/phold +pe 1 ... --buffer-size=200000`. It needs a buffer larger than the default 8192 at 15 start events.
- Both engines use the same clcg4 streams, so equal counts mean the two models make the same draws in the same order.

Committed events (count; the two engines must be equal):

| config | Charades committed | ROSS `--synch=1` net events |
|---|---|---|
| test_configs/base: 32 LPs, end 64,000, lookahead 100 | 2,055 (expected-events) | 2,055 |
| test_configs/gaussian: 64 LPs, 4 start, σ 6 | 16,389 (expected-events) | 16,389 |
| test_configs/long: 16 LPs, end 1,024,000 | 16,370 (expected-events) | 16,370 |
| test_configs/wide: 64 LPs | 4,085 (expected-events) | 4,085 (4,083 with `--int-ts=0`) |
| 1024 LPs, 15 start, lookahead 100 / mean 1000, end 2000, σ 0, remote 0.25 | 29,219 | 29,219 |
| same, σ 100 | 29,318 | 29,318 |
| same, σ 2000 | 29,338 | 29,338 |
| 1024 LPs, 15 start, lookahead 10 / mean 200, end 2000, σ 0, remote 0.25 | 152,687 | 152,687 |
| same, σ 100 | 153,714 | 153,714 |
| same, σ 2000 | 153,741 | 153,741 |

The Charades `phases` test config (alt-phase parameters) is not implemented in phold-gauss.

**2. Inside ROSS: all schedulers commit the same number of events.**
- Command: `runs/verify_ross.sh` (env `LA`, `MEAN`, `END`).
- Common flags: `--num-lps=1024 --start-events=15 --end=2000 --extramem=200000`.
- Columns:
  - `--synch=1` is sequential;
  - `--synch=6` is ROSS's rollback check: it runs forward, then reverse-executes every event;
  - `--synch=2` is conservative with 2 ranks;
  - `--synch=3` is optimistic, with 2 and 4 ranks (`mpirun -np N`, Open MPI 5.0.8);
  - the last column is optimistic with 4 ranks and `--batch=4 --gvt-interval=256 --nkp=4`, to force rollbacks.

Net (committed) events (count); the number in parentheses is events rolled back:

| lookahead / mean | σ | seq | rollback check | cons. 2 | opt. 2 | opt. 4 | opt. 4, aggressive |
|---|---|---|---|---|---|---|---|
| 100 / 1000 | 0, remote 0.25 | 29,219 | 29,219 | 29,219 | 29,219 (0) | 29,219 (0) | 29,219 (202) |
| 100 / 1000 | 100 | 29,318 | 29,318 | 29,318 | 29,318 (0) | 29,318 (0) | 29,318 (0) |
| 100 / 1000 | 2000 | 29,338 | 29,338 | 29,338 | 29,338 (0) | 29,338 (0) | 29,338 (2,535) |
| 10 / 200 | 0, remote 0.25 | 152,687 | 152,687 | 152,687 | 152,687 (425) | 152,687 (1,041) | 152,687 (1,489) |
| 10 / 200 | 100 | 153,714 | 153,714 | 153,714 | 153,714 (0) | 153,714 (388) | 153,714 (4,134) |
| 10 / 200 | 2000 | 153,741 | 153,741 | 153,741 | 153,741 (137) | 153,741 (196) | 153,741 (69,864) |

- Every column matches, including runs with up to 69,864 rolled-back events. The reverse handler is therefore correct for both σ paths.
- Also: the Charades Gaussian config gives 16,389 under `--synch=6` and under optimistic with 2 ranks (522 rolled back).
- Timings on the Mac are meaningless (runs take milliseconds), so none are reported.

### Devastator reproduces Charades (2026-10-21, Mac)

Setup: 1024 LPs, 15 start events, end time 2000. Builds: threads world with 2 and 4 ranks (Apple clang), GASNet smp with 2 processes × 1 worker (gcc-15). Every row exited 0. Source: `runs/devastator-phold-gauss-mac.out` (`runs/deva_pg_check.sh <binary>`).

Committed events (count). The Charades/ROSS column comes from Part A; the clcg4 column must equal it:

| lookahead / mean | σ (LP ids) | Charades = ROSS | Devastator clcg4, all 3 layouts | Devastator xorshift, all 3 layouts | xorshift vs. Charades |
|---|---|---|---|---|---|
| 100 / 1000 | 0 (remote 0.25) | 29,219 | 29,219 | 29,195 | −0.08% |
| 100 / 1000 | 100 | 29,318 | 29,318 | 29,475 | +0.54% |
| 100 / 1000 | 2000 | 29,338 | 29,338 | 29,377 | +0.13% |
| 10 / 200 | 0 (remote 0.25) | 152,687 | 152,687 | 153,816 | +0.74% |
| 10 / 200 | 100 | 153,714 | 153,714 | 153,246 | −0.30% |
| 10 / 200 | 2000 | 153,741 | 153,741 | 153,238 | −0.33% |

- **Exact cross-engine match:** with `--rng=clcg4` Devastator commits exactly Charades' and ROSS's counts in all 6 configs and all 3 layouts. Up to 34,095 events were rolled back (smp, 10/200, σ = 2000). So the workload semantics (delay, σ, wrapping, end time, initial events) are identical, and state-saving rollback is correct.
- **Devastator's own RNG** (the timed configuration) lands within 0.74% of Charades' counts, as expected from a different random stream.
- **Determinism: yes, committed counts are layout-independent.** For a fixed RNG and seed, the count is the same for threads 2 ranks, threads 4 ranks and GASNet smp 2 processes, and the same on repeated runs; only executed and rolled-back counts vary.
  - Larger check: 16,384 LPs, 15 start, lookahead 10 / mean 200, σ = 100, end 5000, xorshift. Committed = 6,145,777 in every run: threads 2 ranks (0 rolled back), threads 4 ranks ×3 runs (5,228 / 1,592 / 48,206 rolled back), smp 2 procs (579). With static windows 20 and 200 (4 ranks): also 6,145,777.
  - So the count depends only on the total LP count: 1024 LPs → 29,338 and 1536 LPs → 44,196 at σ = 2000 (clcg4). `smoke_conduits.sh` uses these as exact checks on the cluster.
  - The engine's `deterministic` flag prints **0** anyway. It flags commits with equal (time, subtime), and those happen here: root events get subtime = local LP index, timestamps are integers, and 15 roots per LP collide. Tied events at one LP are interchangeable in PHOLD (same LP, same RNG stream, anonymous events), so counts are unaffected.
- The adaptive window runs away on these small runs: efficiency stays > 0.95, so look_dt doubles every GVT epoch up to the 2⁵⁸ clamp. Devastator is then effectively unbounded-optimistic. Expect that on Stampede3 too, unless rollbacks push efficiency below 0.95.
- Exit: the 4-rank threads binary exited 0 in all 20+ runs this time. The SIGABRT at exit from Part B did not reproduce.
- `world=threads ranks=1` does not compile (`signal_slots<unsigned,1>` alignment error), so there is no 1-rank sequential reference. Use the clcg4 counts above instead.
- Mac timings are meaningless (milliseconds, shared machine) and are not reported.

### ROSS optimistic abort, reproduced on the Mac (2026-10-21; Open MPI 5.0.8, 4 ranks, 1,024 LPs; expected 983,216 committed events)

- **Stock ROSS never fails**, over tcp or shared memory, under aggressive `--batch`, `--gvt-interval` and `--nkp`, or with `--read-buffer` 1 and 2.
- **A PMPI shim that forces MPI-legal reorderings reproduces the exact abort**:
  - `LAG_P` delays a completion with probability p;
  - `LAG_REVERSE` returns completed indices in descending order.
- **Results:**
  - Stock with `LAG_REVERSE=1`, or with `LAG_P=0.5`: aborts.
  - Patched: 983,216 committed events; 27–1,079 anti-messages held (count).
  - Stock with `--read-buffer=1`: 983,216.

## Earlier

Superseded or historical sections, in the order they were written. Their numbers came from an older stack, launch or setting, or a later section replaced them; each says which.

### §14 · External baselines, Mac feasibility (2026-10-21; details in `~/pdes-baselines/NOTES.md`)

> **Status: historical.** Build feasibility; the Mac verification counts are in "Baseline verification on the Mac" below.

- **ROSS** (ROSS-org/ROSS `dc3a6a0`, 2026-06-23).
  - Builds with no fixes (CMake, Open MPI).
  - Its GVT is the blocking `mpi_allreduce`; 7 o'clock GVT is retired.
  - New model `models/phold-gauss` (patch `~/pdes-baselines/ross-gauss-phold.patch`) follows our PHOLD draw for draw: the same delay semantics (integer timestamps), Gaussian step, contiguous LP blocks and clcg4 seeding.
  - **It commits exactly the same events as Charades** (PHOLD test configs base / gaussian / long / wide: 2,055 / 16,389 / 16,370 / 4,085; plus σ 0 / 100 / 2,000 at both slack levels). This holds across sequential, conservative and optimistic runs on 2 and 4 ranks, so cross-engine runs can be checked by committed count.
  - ROSS's own normal generator is unusable here: it caches a draw that reverse computation doesn't restore.
  - The tuning knobs Devastator swept are `--batch` and `--gvt-interval` (grid not given in the paper); also `--extramem`.
- **Devastator** (cychan-lbnl/devastator `2c32fda`, 2022-11-14, no later branches).
  - **It contains the adaptive window** (`global_status_state::update()` in `src/devastator/pdes.cxx`, as in PADS'24 Sec. 2.1), so the real hill climb can be run.
  - **Its PHOLD can't be compared with ours as it stands:**
    - σ is in ranks, not LPs;
    - the delay is hard-coded (lookahead 1, mean 10,001);
    - runs stop after a wall-clock limit, with no end time;
    - the paper's common ROSS harness isn't public.
    - We need our own `bench/phold-gauss.cxx`.
  - **Build:** its `brutal` tool, Python < 3.14, GCC with C++14. It downloads GASNet-EX, whose configure flags are hard-coded for Perlmutter (`cxi`). Rank, process and worker counts are compile-time constants, so one binary per layout. Each process runs workers plus a master thread that alone drives GASNet.
  - Runs on the Mac in threads mode and on GASNet's smp conduit. With 4 threads it aborts at exit, cause unknown.
- **Next, on Stampede3:**
  - ROSS with `impi/21.11` or `mvapich/3.0`, one rank per core, a batch × GVT-interval sweep;
  - Devastator with a GASNet conduit that works on Omni-Path (try ofi psm2, ofi `verbs;ofi_rxm`, ibv, udp), and our Gaussian PHOLD for it.

### §16 · ROSS on Stampede3, first runs (same job)

> **Status: historical.** ROSS has not been rerun since. Its own numbers stand; the Charades numbers beside it are from the Debug runtime.

- **Build.** ROSS `dc3a6a0` + `phold-gauss`, built with `mvapich/3.0` (ch4:ofi) under `gcc/13.2.0`: `$WORK/ROSS/build/models/phold-gauss/phold-gauss`.
  - Intel MPI needs `intel/24.0`, which swaps out gcc.
  - Don't pipe `module load` (it then runs in a subshell and loads nothing).
  - Launch with `srun --mpi=pmi2` after importing idev's `SLURM_*` variables (`scripts/stampede3/env.sh` does this, but also sets libfabric variables meant for LCI).
- **Committed counts equal Charades' everywhere tried:**
  - 7,861,362 (8,192 LPs, σ 2,000, lookahead 100 / mean 1,000, end time 64,000) at 1 to 64 ranks, sequential, conservative and optimistic;
  - 8,106,901 and 40,655,555 at 8,448 LPs (high and low slack), conservative ROSS at 192 ranks and Charades at 192 PEs.
- **Optimistic ROSS aborts across nodes**: `avl_tree.c:276: We never look for non-existent events!`, meaning an anti-message found no event.
  - It fails with libfabric providers psm2 (the default) and tcp at 2 × 32 and 4 × 64 ranks, and with every provider at 4 × 192.
  - It works within one node, and with `FI_PROVIDER="verbs;ofi_rxm"` at 2 × 32 and 4 × 64.
  - Not yet diagnosed: ROSS may rely on an MPI message order that MPI doesn't guarantee across tags. Try Intel MPI, and read `network-mpi.c`.

**Throughput** (M committed events/s, one or two runs each; higher is better; runs are short, about 0.7–5 s of execution):

| engine and layout | high slack, σ 2,000 | low slack, σ 2,000 |
|---|---|---|
| ROSS conservative, psm2, 4 × 16 ranks | 5.54, 8.47 | 4.73 |
| ROSS conservative, verbs, 4 × 16 ranks | 4.38 | – |
| ROSS optimistic, verbs, 4 × 16 ranks | 3.94, 4.39 | – |
| ROSS conservative, psm2, 4 × 48 ranks (8,448 LPs) | 10.40 | 7.31 |
| ROSS sequential, 1 core | 0.80 | – |
| Charades, htram, best fixed W, 4 × 16 PEs (8,192 LPs) | 11.4 | 8.4–8.5 |
| Charades, htram, best fixed W, 4 × 48 PEs (8,448 LPs) | 11.15, 11.39 | 8.46, 9.04 |
| Charades, htram, controller ε 0.003, 4 × 48 PEs | 7.49, 7.50 | 7.89, 8.56 |
| Charades, direct sends, W 250, 4 × 48 PEs | 2.89, 2.99 | – |

**What this means.**
- **The biggest unknown is now partly known.** At this lookahead (100, a tenth of the mean delay), *conservative* ROSS is close to Charades with htram: 10.4 against 11.3 M ev/s on full nodes, and 7.3 against 8.7 at low slack.
  - Charades' lead comes from aggregation alone; with direct sends it is 3–4× slower than ROSS.
  - The paper's claim has to be made where conservative execution suffers: small lookahead relative to the delays.
- **Charades did not get faster from 64 to 192 PEs** on these problem sizes. Runs execute for only about 0.7 s (high slack), so step 3 needs Devastator's sizes (100 LPs per core) and longer end times before scaling is judged.
- **The controller is weak at full nodes and high slack** (0.66 of W 250) against 0.90 at 16 PEs per node. Step 2 has to look at this.
- ROSS's own run-to-run spread is large (5.54 vs 8.47), so it needs repeats, and its batch and GVT-interval settings are untuned.
