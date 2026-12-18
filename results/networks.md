# Other networks

The check that the paper's conclusions hold beyond Omni-Path: builds, gates, calibration and scaling on Anvil (HDR InfiniBand) and Frontier (Slingshot-11). Setup, rules and per-machine status are in [../MACHINES.md](../MACHINES.md); the Stampede3 tables do not change. Part of the Charades results: the current paper tables are on the front page, [../RESULTS.md](../RESULTS.md), and every section's date, job, status and file is in [INDEX.md](INDEX.md).

| § | date | status | section |
|---|---|---|---|
| 287 | 2026-12-08 | current | Frontier stage A: builds and the gate: one committed count per workload in all three engines at 2 nodes; RO… |
| 288 | 2026-12-08 | design; results in 289 | ROSS's transport on Slingshot: receive buffers, the anti-message fix and the matching mode, at 2 nodes |
| 289 | 2026-12-08 | current | ROSS's transport on Slingshot, results: with the anti-message fix, 64 read buffers and software matching, R… |
| 290 | 2026-12-08 | design; results in 291 | Stage B part 1 on Frontier: each engine's process layout and NIC, and LCI's packet pool, at 2 nodes |
| 291 | 2026-12-08 | current | Stage B part 1 on Frontier, results: both engines at 8 × 7, the default NIC, LCI's pool unchanged; 4 × 14 c… |
| 292 | 2026-12-08 | design; results in 293 (group a), 295 (group b) | Stage B part 2 on Frontier: each engine's window grid at 2 nodes |
| 293 | 2026-12-08 | current | Stage B part 2a on Frontier, results: Charades' best fixed W is 300 on PHOLD and 10,000 on dragonfly, Devas… |
| 295 | 2026-12-08 | current | Stage B part 2b on Frontier, results: ROSS's best PHOLD setting is optimistic without a window (W 2,000 lev… |
| 296 | 2026-12-08 | design; results in 299 | Stage B part 2c on Frontier: ROSS's dragonfly window grid widened |
| 297 | 2026-12-08 | design | Stage C on Frontier: the series at 1–64 nodes |
| 298 | 2026-12-09 | design; results in 302 | Anvil stage A: builds and the gate |
| 299 | 2026-12-09 | current | Stage B part 2c on Frontier, results: above W 7,500 ROSS's dragonfly window stops binding; W 10,000, W 20,0… |
| 300 | 2026-12-09 | current | Stage C on Frontier, pre-test at 1–16 nodes: all 298 quarter-length runs finish with one count per workload… |
| 301 | 2026-12-09 | current | Stage C on Frontier, preflight at 1–64 nodes: all 449 quarter-length runs finish with one count per workloa… |
| 302 | 2026-12-09 | current | Anvil stage A, results: the gate passed: one committed count per workload in all three engines and one-proc… |
| 303 | 2026-12-09 | design | Stage B part 1 on Anvil: each engine's process layout at 2 nodes |
| 304 | 2026-12-09 | current | Stage B part 1 on Anvil, results: Devastator's best layout is 16 × 7 (2.5–5.6× its 2 × 63 rate) and Charade… |
| 306 | 2026-12-09 | design; results in 311 | Stage B part 2 on Anvil: each engine's window grid at 2 nodes, Devastator also at 32 × 3, and ROSS under `m… |
| 308 | 2026-12-09 | current | Stage C on Frontier, Cp1: σ 2,000 and uniform at 1–64 nodes, full length, 5 reps. Charades ÷ Devastator gro… |
| 311 | 2026-12-10 | current | Stage B part 2 on Anvil, results: Devastator stays at 16 × 7 (32 × 3 scores 0.943), no engine's best fixed… |
| 312 | 2026-12-10 | design | Stage C on Anvil: the series at 1–16 nodes |
| 314 | 2026-12-10 | current | Stage C on Frontier, Cp2, Cd and Cd64, and stage C's final tables: Charades ÷ Devastator is 1.32–1.39 on σ… |
| 315 | 2026-12-11 | design | Stage C on Frontier at 128 and 256 nodes: each engine's headline arms, one node count per job |
| 316 | 2026-12-11 | current | Stage C on Anvil, pre-test (Cpre): correctness passes, but `srun --relative` did not keep the side-by-side… |
| 319 | 2026-12-11 | current | Stage C on Frontier at 128 nodes, pre-test (x128pre): all 25 quarter-length runs finish with one count per… |
| 320 | 2026-12-12 | current | Frontier: a Charades build on LCI with upstream's allgather start-up, for 256 nodes. The 2-node A/B check p… |
| 324 | 2026-12-12 | current | Stage C on Frontier at 256 nodes, pre-test (x256pre): all 24 quarter-length runs and both probes finish wit… |
| 325 | 2026-12-13 | current | Stage C on Anvil, pre-test again (Cpre1): placement, correctness and the ROSS check pass; every ROSS cap is… |
| 327 | 2026-12-13 | current | Stage C on Frontier at 128 nodes, results (x128): all 75 runs finish with one count per workload. Charades… |
| 328 | 2026-12-14 | design; results in 329 | Why Charades' GVT round grows with process count on Frontier: §116's and §132's traces at 64 and 128 nodes,… |
| 329 | 2026-12-14 | current | Traced runs on Frontier, results (T2, T128). At 512–1,024 processes Charades' GVT round is latency, not wor… |
| 330 | 2026-12-14 | design; results in 332 | The cross-process reduction on the critical path: recursive doubling (`--gvt-wave-allreduce=1`) against the… |
| 332 | 2026-12-14 | current | The allreduce test, results (a2, a128). Recursive doubling shortens the GVT advance by 11–42% in every cell… |
| 333 | 2026-12-14 | design; results in 339 | Count waves that ask ahead at 512–1,024 processes: `--gvt-ask-ahead=-1` with each cross-process reduction,… |
| 336 | 2026-12-16 | current | Stage C on Anvil, Ca and Cb: both stopped at their 2-node probe |
| 337 | 2026-12-16 | design | Charades' 3× slow 2-node runs on Anvil: a diagnostic job |
| 338 | 2026-12-16 | current | Stage C on Frontier at 256 nodes, results (x256), and §315's predictions at 128 and 256 nodes: all 72 runs… |
| 339 | 2026-12-16 | current | The ask-ahead test, results (k2, k128). `--gvt-ask-ahead=-1` does what the code says (completed ÷ valid 0.3… |

## Current

Current findings, and designs with their results, in the order they were written.

### §287 · Frontier stage A: builds and the gate: one committed count per workload in all three engines at 2 nodes; ROSS needs software matching on Slingshot and still runs far below its one-node rate (2026-12-08; batch jobs 6119842 (1 node) and 6119896 (2 nodes), interactive allocation 6120080 (2 nodes))

> **Status: current.** Stage A of MACHINES.md on Frontier (sections 4, 7 and 8).
> - **Gate verdict:** passed on counts. Job 6119896 itself printed `GATE FAIL`: ROSS's dragonfly run hit the job's 360 s cap. Its count comes from allocation 6120080 (same binary and arguments, `FI_CXI_RX_MATCH_MODE=software`, 600 s cap).
> - **Open (user decision, stage B):** how ROSS runs on Frontier (below).
> - **Data:** `jobs/charades-data/frontier/6119842/`, `6119896/`, `6120080/`. Raw output: `/lustre/orion/csc710/proj-shared/rrao/pads27/`.
> - **Node-hours:** 1.12 of the 2,000 cap (0.07 + 0.40 + 0.66).

**What was built** (job 6119842, frontier00255, 4 min; `scripts/frontier/build_stageA.sh`):
- **Commits:** section 4's commits (Devastator `pads27` c73dec6, ROSS `pads27` 348e12f), cloned by `scripts/frontier/clone_stageA.sh` into `/ccs/proj/csc710/rrao/pads27/`.
- **Compiler and modules:** gcc 13.3.1 (`gcc-native/13.2`) for all three engines; cpe/26.03, cray-mpich 9.1.0, libfabric 2.3.1, cray-pmi 6.1.17.
- **Runtime:**
  - `RECONVERSE_ENABLE_CPU_AFFINITY=ON` and `LCI_NETWORK_BACKENDS=ofi`, Release;
  - `liblci` links libfabric 2.3.1 and Cray PMI.
- **Charades r6:** the paper's flags (`-O3 -DNDEBUG`; htram `-DPDES -DBUCKETS_BY_DEST -DPDES_PAYLOAD_BYTES=24 -DNDEBUG`). The strings and `ldd` checks of F1's jobs pass.
- **ROSS:** Release, cray-mpich (`mpi_gnu`).
- **Devastator:**
  - GASNet-EX 2025.8.0, ofi conduit, provider cxi, PMI spawner, `pshm` (from the binary's `$GASNetConfig` strings);
  - `phold-gauss` and `dragonfly` at `p16w7` and `p8w14`.

**The gate** (job 6119896, frontier[07294,09344], 11 min 51 s; `scripts/frontier/gate_stageA.sh`):
- **Test tier:** F1's six configs on Simple PHOLD with `--launcher srun-plain`, 36/36 passed. The 2-process runs spanned both nodes ("Starting Reconverse with 2 processes").
- **Layouts:**
  - Charades at 8 × 7 per node (`+pemap 1-7,9-15,…,57-63 +lci_ndevices 7 +backend_poll_thread 1`);
  - Devastator at `p16w7` (8 processes per node, `-c 7`, Slurm core binding);
  - ROSS at 56 ranks per node;
  - Charades in one process: 56 PEs, `+lci_ndevices 7 +backend_poll_thread 8`.
- **Sizes:**
  - σ 2,000: 14,336 LPs, end 2,048,000.
  - Dragonfly: a = 17, h = 6, p = 4 (1,751 routers, 15.6 per PE), arrival 500 ns, generating 300,000 ns, end 310,000,000 ps.
- **Arms:**
  - Charades at W 400 (PHOLD; htram PP 512) and W 10,000 (dragonfly; htram WPs 512);
  - Devastator at W 1,000 and 20,000;
  - ROSS optimistic: batch 16 and GVT interval 64 on PHOLD; batch 2, GVT interval 64 and window 5,000 on dragonfly.

Committed events (each row must hold one value; equal is the pass):

| workload | Charades htram | Charades direct | Charades, one process | Devastator | ROSS |
|---|---|---|---|---|---|
| σ 2,000 PHOLD, 2 nodes | 440,561,386 | 440,561,386 | 440,561,386 | 440,561,386 | 440,561,386 |
| dragonfly (17, 6), 2 nodes | 982,861,907 | 982,861,907 | 982,861,907 | 982,861,907 | 982,861,907 (job 6120080) |

- **Digests:** dragonfly's commit digest is one value in all three Charades runs (fed4ed84676c8eca).
- **Process-count line:** exactly once in every Charades run, with 16 processes (2 nodes) or 1 (one process).
- **Affinity:**
  - Charades: "PE-core map (OS indices): 1-7,9-15,…"; PE i of process k on core 8k + i + 1.
  - Devastator: Slurm gave task k cores 8k+1 to 8k+7 with their SMT siblings, on both nodes.
- **`ldd`:**
  - Charades links the runtime built in job 6119842 and libfabric 2.3.1;
  - Devastator links libfabric 2.3.1 and Cray `libpmi2`;
  - ROSS links cray-mpich 9.1.0.
- **Rates:** this job's Charades and Devastator rates come from single runs with diagnostics (`+showcpuaffinity`, `--commit-digest`). They are not results.

**ROSS on Slingshot.**
- **Symptom:** in job 6119896, ROSS ran PHOLD at 2.12 M ev/s and spent 1,859,585 `MPI_Allreduce` calls on 5,057 GVTs, 368 per GVT. Its GVT repeats the allreduce until every sent message has been received.
- **Diagnosis:** allocation 6120080, PHOLD as in the gate, one run per variant, 150 s cap:

| ROSS variant (2 nodes × 56 ranks unless noted) | wall (s; lower is better) | M ev/s (higher is better) | allreduces per GVT (lower is better) |
|---|---|---|---|
| as in the gate (`--read-buffer=1`, no `FI_CXI_*` setting) | cap at 53% of simulated time | – | – (368 in job 6119896) |
| `FI_CXI_RX_MATCH_MODE=hybrid` | cap at 53% | – | – |
| `FI_CXI_RX_MATCH_MODE=software` | 112 | 4.09 | 3.77 |
| ROSS's default read buffers, no `FI_CXI_*` setting (diagnosis only) | 70 | 6.81 | 3.49 |
| one node, 7,168 LPs, `--read-buffer=1`, no `FI_CXI_*` setting | 11 | 20.86 | 3.00 |
| dragonfly, `FI_CXI_RX_MATCH_MODE=software` (600 s cap) | 596 | 1.68 | 3.00 |

- **Where the time changes:** every two-node run reaches 9% of simulated time in 2–4 s, then slows (`6120080/rossdiag.txt`). The one-node run does not slow.
  - The default and hybrid runs then take 3–8 s per further 1%, as in the gate.
  - The software-matching run takes about 1 s per 1%, and the default-read-buffers run less.
  - The step comes at 9–10% of simulated time in every two-node run, so it follows the simulation's state, not wall-clock time.
- **Interpretation (not measured):**
  - With one posted receive (`--read-buffer=1`), nearly every inter-node message arrives unexpected. The NIC's hardware matching then delivers them one at a time.
  - Software matching removes the GVT's repeated allreduces. It does not bring the two-node rate near the one-node rate, where cray-mpich uses shared memory.
  - On Stampede3, PSM2 matches on the host, which would explain why this never showed there.
  - Why the first 9% runs fast is not explained.
- **Constraint:** ROSS must keep `--read-buffer=1`, or use a fix. With several buffers, stock ROSS aborts when an anti-message completes before its event: MVAPICH reorders completions (§19). The branch `early-anti-messages` fixes this, but was 2× slower on Stampede3.
- **For stage B (user decision):** how to give ROSS a fair transport on Slingshot. Candidates:
  - software matching with `--read-buffer=1`, as found here;
  - the `early-anti-messages` branch with more receive buffers;
  - cray-mpich and `FI_CXI_*` settings for many small unexpected messages.

  At the gate's rates, Charades ÷ ROSS would be far above Stampede3's 2.7–6.1, and a reader would rightly suspect the setup.

**Scripts:**
- **Test runner:** `tests/test.py --launcher srun-plain` runs plain `srun`, with `single_node_vni` on one-node steps. It checks the process-count line.
- **`ctl_sweep.sh`:** takes `ENV_SH` and `SRUN_MPI`.
- **Frontier scripts:**
  - `scripts/frontier/env.sh` is Charades' run environment;
  - `run_deva.sh` runs Devastator;
  - `gate_stageA.sh` now runs ROSS with `FI_CXI_RX_MATCH_MODE=software`, a 900 s cap, and from its output directory. ROSS writes `ross_all_lp_stats/` into the working directory.

### §288 · ROSS's transport on Slingshot: receive buffers, the anti-message fix and the matching mode, at 2 nodes (design, 2026-12-08; written before any runs)

> **Status: design.** The user approved this calibration on 2026-12-08, after §287. Job script: `scripts/frontier/rosscal_stageB.sh`.

**Why.**
- §287 found that ROSS with the paper's `--read-buffer=1` runs far below its one-node rate across Slingshot nodes:
  - 368 allreduces per GVT under the NIC's matching;
  - 4.09 M ev/s with software matching, against 20.86 on one node.
- More receive buffers need the anti-message fix: stock ROSS can abort when an anti-message completes before its event (§19).
- This job finds ROSS's fastest correct setup on Frontier, so that Charades ÷ ROSS there compares against a fair ROSS.

**Code.**
- Stock ROSS is `pads27` (348e12f), the paper's ROSS.
- `pads27-early-anti` (0151c04, pushed to ritvikrao/ROSS) is `pads27` plus 332d76f, the fix from branch `early-anti-messages`. It holds an anti-message that completes before its event until the event arrives, and prints how many it held.
- Both are built with gcc 13.3.1 and cray-mpich 9.1.0 (`/ccs/proj/csc710/rrao/pads27/ROSS`, `ROSS-early`).

**Preflight** (interactive allocation 6120428, 1 node, 56 ranks, 7,168 LPs; one run each; higher is better). All seven variants commit 220,284,136.

| variant | M ev/s |
|---|---|
| stock, read buffers 1, software matching | 20.67 |
| fix, 1, software | 20.37 |
| fix, 16, hardware | 20.45 |
| fix, 16, software | 20.42 |
| fix, 64, hardware | 18.67 |
| fix, 256, hardware | 12.95 |
| fix, 256, software | 13.01 |

On one node many buffers cost ROSS: up to 0.63 of one buffer at 256.

**The job** (2 nodes × 56 ranks, `-q debug`):
- **Probe first:** Charades σ 2,000 htram W 400 at 8 × 7, without diagnostics. The job stops (exit 0) below 95.8 M ev/s, 0.90 of the gate's 106.5 (job 6119896, the only 2-node measurement). A wrong count stops it too.
- **Workload:** σ 2,000 PHOLD at the gate's size (14,336 LPs, end 2,048,000), optimistic, batch 16, GVT interval 64.
- **Eight arms:**
  - stock at read buffers 1 with software matching;
  - the fix at 1 with software matching;
  - the fix at 16, 64 and 256, each with hardware and with software matching.
  - Stock ROSS at 1 with hardware matching is left out: §287 measured it.
- **Reps:** 2, arms interleaved, order reversed in rep 2. Cap 150 s; an arm that stalls in rep 1 is skipped after.
- **Dragonfly:** the gate's shape (a = 17, h = 6), on the two fastest PHOLD arms whose every run committed the right count. 2 reps, cap 450 s.
- **Checks:** every run must commit 440,561,386 (PHOLD) or 982,861,907 (dragonfly). No diagnostics in any arm. The fix's count of held anti-messages is recorded.
- **Cost:** at most 1 h 15 min on 2 nodes (2.5 node-hours); expected about 40 min.

**Predictions** (written before the run):
1. Stock at 1 buffer with software matching runs near §287's 4.09 M ev/s. The fix at 1 buffer is within 3% of it (one node: 1.5%).
2. Across nodes more posted receives help, unlike on one node. The fix at 16 buffers with hardware matching runs at least 1.5× stock at 1 (stock ROSS at 16 buffers ran 1.66× in §287).
3. At 64 and 256 buffers, hardware matching beats software matching: the NIC matches arriving messages against posted receives, with few unexpected ones.
4. The fastest arm uses 64 or 256 buffers with hardware matching. It runs 2–4× stock at 1 (8–16 M ev/s), still below twice the one-node rate (41.7).
5. Runs with more than one buffer hold some anti-messages on 2 nodes; at one buffer none.
6. Every run commits the right count.

**Decision rule** (from the user's approval of the calibration):
- ROSS on Frontier uses the eligible arm with the highest mean PHOLD rate. An arm is eligible if every run commits the right count and none stalls.
- If the runner-up is within 3% on PHOLD, dragonfly decides.
- If the choice is the fix, the paper's Frontier table says that ROSS ran with the anti-message fix and how many read buffers. Stampede3's ROSS rows do not change.

### §289 · ROSS's transport on Slingshot, results: with the anti-message fix, 64 read buffers and software matching, ROSS runs PHOLD at 1.87× the §287 setting (8.00 M ev/s), still about 0.19 of its one-node rate per node; on dragonfly more buffers do not help, and no arm finished within the cap (2026-12-08; debug batch job 6120471, 2 nodes, frontier[03814,03816])

> **Status: current.** Results of the §288 design. §288's decision rule picks the PHOLD winner, but its dragonfly runs stalled at a cap that was too short.
> - **Decided 2026-12-08 (user): option (b).** PHOLD workloads run ROSS with the fix at 64 read buffers; dragonfly runs stock ROSS at 1 buffer; both use software matching.
> - **Data:** `jobs/charades-data/frontier/6120471/` and `6120428/` (preflight).
> - **Node-hours:** 1.22 (6120428: 0.03; 6120471: 1.19).

**Probe:** 105.59 M ev/s (stop below 95.8), committing 440,561,386. The allocation ran at the gate's speed.

**PHOLD** (σ 2,000, 2 nodes × 56 ranks). Every run committed 440,561,386, and no run held an anti-message. The two reps agree within 1.5%. Rate is in M ev/s (higher is better); the ratio is the arm ÷ stock ROSS at 1 buffer with software matching (higher is better); allreduces per GVT are lower-is-better.

| arm | rep 1 | rep 2 | mean | ÷ stock, 1 buffer, software | allreduces per GVT | rollbacks (millions) |
|---|---|---|---|---|---|---|
| stock, 1 buffer, software | 4.34 | 4.24 | 4.29 | 1.00 | 3.76–3.77 | 13.4–13.6 |
| fix, 1, software | 4.32 | 4.36 | 4.34 | 1.01 | 3.75–3.76 | 13.4–13.5 |
| fix, 16, hardware | 6.95 | 6.95 | 6.95 | 1.62 | 3.48–3.49 | 7.2 |
| fix, 16, software | 7.44 | 7.38 | 7.41 | 1.73 | 3.52–3.53 | 7.4–7.5 |
| fix, 64, hardware | 7.37 | 7.32 | 7.35 | 1.71 | 3.40 | 6.1–6.2 |
| **fix, 64, software** | **8.00** | **8.00** | **8.00** | **1.87** | 3.42–3.43 | 6.2–6.3 |
| fix, 256, hardware | 6.77 | 6.77 | 6.77 | 1.58 | 3.29–3.30 | 5.4–5.5 |
| fix, 256, software | 7.29 | 7.27 | 7.28 | 1.70 | 3.32 | 5.5 |

- **Ranking:** the runner-up (16 buffers, software) is 7.4% below the winner. §288's rule lets dragonfly decide only within 3%, so PHOLD decides.
- **Matching mode:** software matching beats hardware at 16, 64 and 256 buffers, by 1.07–1.08×.
- **Rollbacks:** more buffers mean fewer rollbacks, from 13.4 M at 1 buffer to 5.5 M at 256.
- **Per node:** the best arm gives 4.00 M ev/s per node, against 20.86 on one node (§287, another allocation), about 0.19. In one node's preflight, 64 buffers cost 0.90× and 256 buffers 0.63×, so the buffers' gain is an inter-node effect.

**Dragonfly** (a = 17, h = 6), the two fastest correct arms. Rep 1 of each stalled at the 450 s cap, so rep 2 was skipped and no count was checked. Seconds are from the 1% line to the 50% line (lower is better):

| arm | where the cap stopped it | 1% → 50% (s) |
|---|---|---|
| fix, 64 buffers, software (this job) | 50% of simulated time | 348 |
| fix, 16 buffers, software (this job) | 50% | 332 |
| stock, 1 buffer, software (§287, allocation 6120080) | finished in 596 s | 298 |

- On dragonfly, more buffers do not help. By this partial, cross-allocation comparison they run at about 0.86–0.90 of stock with 1 buffer.
- The cap was a design error: §287 had measured 596 s for dragonfly, and the cap assumed that PHOLD's fastest arms would also be faster there.

**Predictions checked** (§288):
1. Right: stock at 1 buffer ran 4.29 (§287: 4.09), and the fix at 1 buffer ran 1.01× it.
2. Right: 16 buffers with hardware matching ran 1.62× (predicted at least 1.5×).
3. Wrong: software matching beat hardware at 64 and 256 buffers, and at 16 too.
4. Wrong in the arm and the factor: the fastest arm was 64 buffers with software matching, at 1.87×, not 2–4×. Its 8.00 M ev/s sits at the bottom edge of 8–16, and below 41.7 as predicted.
5. Wrong: no run held an anti-message. In this job cray-mpich on Slingshot completed ROSS's receives in matching order; MVAPICH on Omni-Path did not (§19). One job does not show that it never reorders, so the fix still guards.
6. Right for PHOLD (16 of 16 runs). Not checked on dragonfly (cap).

**What it means** (interpretation):
- Receive buffers and the matching mode are worth 1.87× to ROSS on PHOLD across nodes, but its per-node rate still falls about 5× from one node to two.
- The rest is the cost of one MPI message per remote event through cray-mpich on Slingshot, which these settings do not remove. Charades avoids that cost by aggregation (§287's diagnostic runs: htram about 3.8× direct sends).
- Dragonfly's smaller gains and possible loss suggest its traffic depends less on receive buffers. That is not measured.

**For the user** (how ROSS runs on Frontier):
- (a) **One setting:** the fix with 64 read buffers and software matching on every workload. PHOLD gains 1.87×; dragonfly perhaps loses 10–14% (partial, across allocations).
- (b) **Per workload:** the fix with 64 buffers on PHOLD, stock with 1 buffer on dragonfly. Both use software matching. ROSS already has per-workload batch and GVT settings, and on dragonfly a window.
- (c) **Measure first:** dragonfly with both settings in one allocation, 2 reps, cap 900 s. About 45 min on 2 nodes, about 1.5 node-hours. This also checks the fix's dragonfly count.
- **Either way:** ROSS's dragonfly arm takes about 10 min at 2 nodes, the longest of any engine. It will dominate stage C's cost and needs budgeting.

### §290 · Stage B part 1 on Frontier: each engine's process layout and NIC, and LCI's packet pool, at 2 nodes (design, 2026-12-08; written before the timing runs, after a 2-node preflight)

> **Status: design.** MACHINES.md section 9, stage B, first part; the window grids follow in a second job.
> - **Job script:** `scripts/frontier/stageB1.sh`; preflight `scripts/frontier/preflight_stageB.sh` (job 6121745).
> - **ROSS** is not in this job: its layout is fixed at 56 ranks per node, and its setup was decided in §289.

**Preflight** (job 6121745, frontier[07685,07689], 2 min, 0.07 node-hours; short runs, end 256,000, rates not results):
- **NIC on each NUMA domain** (sysfs, both nodes alike): domain 0 cxi2, 1 cxi1, 2 cxi3, 3 cxi0, as in GASNet's ofi-conduit README.
- **Charades:** `scripts/frontier/nic_wrap.sh` sets `LCI_ATTR_DEVICE_NAME` to the process's domain's NIC. Every process printed the expected NIC, at 8 × 7 and at 4 × 14.
- **Devastator:** `run_deva.sh` with `NEAR_NIC=1` uses `GASNET_OFI_DEVICE_TYPE="HRank / (processes per node ÷ 4)"` and the same map. GASNet's device listing showed each process on its domain's NIC.
- **Both honour the name:** a made-up device name fails in LCI ("Cannot find OFI device/domain cxi9") and in GASNet ("No OFI providers found"). Devastator then freezes until the step is cancelled.
- **One count per workload,** in both engines and every variant:
  - σ 2,000: 55,063,483 (Charades 8 × 7 and 4 × 14, default and nearest NIC, 32,768 LCI packets; Devastator `p16w7` and `p8w14`, default and nearest);
  - uniform: 55,063,215 (Charades padded local 1, Devastator `--sigma=0 --remote=1.0`).
- **LCI with 32,768 packets** (2 GB registered per process, 16 GB per node) starts.

**The job** (2 nodes, `-q debug`, at most 50 min; expected about 25):
- **Probe first:** Charades σ 2,000 htram W 400 at 8 × 7 with the default NIC. It stops the job below 95.8 M ev/s or on a wrong count.
- **Workloads at the gate's sizes**, each engine at one fixed window, Stampede3's best:
  - σ 2,000 PHOLD: Charades PP 512, W 400; Devastator W 1,000;
  - uniform PHOLD: Charades padded local 1 (PP 512, `--agg-pp-local=1 --agg-pp-pad=1`), W 400; Devastator W 1,000;
  - dragonfly (a = 17, h = 6): Charades WPs 512, buckets of 1,000 ps, W 10,000; Devastator W 20,000.
- **Arms:**
  - Charades at 8 × 7 and 4 × 14 (`+lci_ndevices` = PEs per process), each with the default and the nearest NIC;
  - on the two PHOLD workloads, also Charades 8 × 7 with 8,192 and 32,768 LCI packets (16,384 elsewhere);
  - Devastator `p16w7` (8 × 7) and `p8w14` (4 × 14), each with the default and the nearest NIC.
- **Reps:** 3, engines and arms interleaved, order reversed in rep 2.
- **Checks:** every run of a workload commits one count (σ 2,000 440,561,386; dragonfly 982,861,907). No diagnostics.

**Predictions** (2 and 3 written after seeing the preflight's short runs, where Devastator `p8w14` ran 0.69× `p16w7`):
1. The nearest NIC is within ±3% of the default for both engines at 2 nodes. One NIC's bandwidth is far above what 2 nodes send at these rates.
2. Charades runs 8 × 7 at least as fast as 4 × 14 on all three workloads, by 0–10%.
3. Devastator runs `p16w7` 1.2–1.5× `p8w14` on the PHOLD workloads.
4. LCI with 8,192, 16,384 and 32,768 packets is within ±3% on both PHOLD workloads.
5. One count per workload in every run.

**Decision rules:**
- **Layout and NIC:** each engine takes the arm with the best geometric mean, over the three workloads, of its median rate ÷ the best median on that workload.
  - Within 2% of each other, the default NIC wins over the nearest, and 8 × 7 over 4 × 14 (the FoF layout).
  - The NIC choice is made for both engines together, as section 7.4 asks: the nearest NIC only if it is the better choice for both. Otherwise the user decides.
- **Pool:** stays at 16,384 unless another size is at least 3% faster on both PHOLD workloads.
- **Probe's reference rate:** the median of the probe and the three Charades 8 × 7 default-NIC σ 2,000 runs. Later jobs stop below 0.90 of it.

### §291 · Stage B part 1 on Frontier, results: both engines at 8 × 7, the default NIC, LCI's pool unchanged; 4 × 14 costs Charades up to 16% and Devastator up to 40% (2026-12-08; debug batch job 6121788, 2 nodes, frontier[07170-07171])

> **Status: current.** Results of the §290 design.
> - **Data:** `jobs/charades-data/frontier/6121788/`. 12 min 24 s, 0.41 node-hours.
> - **Chosen:** Charades and Devastator at 8 × 7 per node, the default NIC, LCI 16,384 packets of 64 KB. The probe's reference rate is 107.1 M ev/s (stop below 96.4).

**Probe:** 105.64 M ev/s.

**Counts:** one per workload in all 84 runs: σ 2,000 440,561,386, uniform 440,561,239, dragonfly 982,861,907. All runs ok.

**Rates** (M ev/s, median of 3 reps, each run listed in the data; higher is better). Every engine runs at one fixed window per workload, Stampede3's best (§290), so these are layout and transport comparisons, not tuned engine rates.

| arm | σ 2,000 | uniform | dragonfly | score (geometric mean of ÷ the workload's best in its engine) |
|---|---|---|---|---|
| Charades 8 × 7, default NIC | 107.11 | **110.11** | 93.81 | **0.9994** |
| Charades 8 × 7, nearest NIC | **107.26** | 109.74 | **93.86** | 0.9989 |
| Charades 4 × 14, default NIC | 104.83 | 95.43 | 80.83 | 0.9002 |
| Charades 4 × 14, nearest NIC | 104.88 | 95.27 | 80.66 | 0.8992 |
| Charades 8 × 7, 8,192 LCI packets | 107.42 | 108.38 | – | – |
| Charades 8 × 7, 32,768 LCI packets | 108.23 | 108.06 | – | – |
| Devastator 8 × 7 (`p16w7`), default NIC | **95.77** | 94.34 | 97.99 | 0.9978 |
| Devastator 8 × 7, nearest NIC | 95.56 | **94.38** | **98.59** | **0.9993** |
| Devastator 4 × 14 (`p8w14`), default NIC | 65.02 | 56.22 | 74.18 | 0.6726 |
| Devastator 4 × 14, nearest NIC | 64.97 | 55.85 | 74.23 | 0.6711 |

**Decisions** (§290's rules):
- **Layout:** 8 × 7 for both engines.
  - Charades' 4 × 14 runs 0.98 of it on σ 2,000 and 0.87 on uniform and dragonfly.
  - Devastator's runs 0.68, 0.60 and 0.76.
- **NIC:** the default NIC.
  - The nearest NIC is within 0.6% of it in every cell. In Devastator's score the nearest NIC is 0.15% ahead, inside the 2% at which the default wins.
  - The rule asks for one choice for both engines; both point the same way.
- **LCI pool:** 16,384 packets stays. 8,192 and 32,768 run within −1.9% to +1.0% of it.
- **Probe reference:** the median of the probe and the three Charades 8 × 7 default σ 2,000 runs (105.64, 107.06, 107.11, 108.00) is 107.1 M ev/s. Later jobs stop below 96.4.

**Predictions checked:**
1. Right: the nearest NIC is within ±0.6% for both engines.
2. Right in direction, wrong in size: Charades 8 × 7 beats 4 × 14 by 2.2% on σ 2,000 but by 15.4% on uniform and 16.1% on dragonfly (predicted 0–10%).
3. Right on σ 2,000 (1.47×); above the range on uniform (1.68×). Predicted 1.2–1.5×.
4. Right: the three pool sizes are within ±3%.
5. Right: one count per workload.

**An observation, not a result:** at these fixed windows, Charades ÷ Devastator at 2 nodes (higher is better for Charades) is:
- 1.12 on σ 2,000, 1.17 on uniform and 0.96 on dragonfly;
- against 1.50–1.66 (σ 2,000) and 1.18 (dragonfly) on Stampede3 at 2 nodes (each at its best window).

Part 2's window grids decide the Frontier values.

### §292 · Stage B part 2 on Frontier: each engine's window grid at 2 nodes (design, 2026-12-08; written before any runs)

> **Status: design.** MACHINES.md section 9, stage B, second part.
> - **Job script:** `scripts/frontier/stageB2.sh`: group `a` for Charades and Devastator, group `b` for ROSS. Two `-q debug` jobs, one after the other.
> - **Settings:** 8 × 7 per node and the default NIC (§291). ROSS as §289's option (b).

**Workloads:** the gate's sizes at 2 nodes: σ 2,000 PHOLD, uniform PHOLD, dragonfly (a = 17, h = 6). Every run of a workload must commit one count (σ 2,000 440,561,386; uniform 440,561,239; dragonfly 982,861,907).

**Probe first** (Charades σ 2,000 htram W 400): stop below 96.4 M ev/s (§291).

**Group a** (3 reps, about 25 min):
- **Charades:**
  - htram as in §290 (PP 512; uniform padded local 1; dragonfly WPs 512);
  - the controller (`--ctl=3 --ctl-bracket=1`) and fixed W 200, 300, 400, 600, 800, 1,200 on the PHOLD workloads, 2,500 to 40,000 on dragonfly;
  - direct sends at W 400 and 10,000: aggregation's gain on this network.
- **Devastator:** W 250 to 8,000 on PHOLD, 5,000 to 80,000 on dragonfly, in factors of 2.

**Group b** (2 reps, about 80 min):
- **ROSS PHOLD** (ROSS-early, 64 read buffers): optimistic batch 16 / GVT interval 64 without a window and with windows 500 and 2,000, and conservative.
- **ROSS dragonfly** (stock ROSS, 1 read buffer): optimistic batch 2 / GVT interval 64 with windows 2,500, 5,000 and 7,500, as in F5. Cap 900 s.
- **Both:** software matching. An arm that stalls in rep 1 is skipped after.

**Predictions:**
1. Charades' best fixed W is 300–400 on σ 2,000 and uniform (Stampede3's F1 grid at 1–16 nodes), and 10,000–20,000 on dragonfly.
2. Charades' controller runs at 0.93–1.03 of its best fixed W on each workload (F1: 0.930–1.032 at 1–16 nodes).
3. Devastator's best W is 1,000–2,000 on the PHOLD workloads and 20,000–40,000 on dragonfly.
4. Charades ÷ Devastator, each at its best fixed W (higher is better for Charades): 1.05–1.25 on σ 2,000, 1.10–1.30 on uniform, 0.90–1.10 on dragonfly. §291 measured 1.12, 1.17 and 0.96 at Stampede3's windows.
5. Aggregation (htram ÷ direct sends at the same W; higher is better for htram): at least 3 on σ 2,000, 2–4 on uniform, 1.0–1.3 on dragonfly.
6. ROSS's windows change its PHOLD rate by at most 3% (Stampede3: at most 1% at 4 nodes). Conservative ROSS is slower than optimistic.
7. ROSS's best dragonfly window is 5,000 or 7,500, at 1.6–2.0 M ev/s.
8. One count per workload in every run.

**Decision rules:**
- **The grid for stage C** is each engine's best fixed W and its two neighbours in the grid; Charades keeps its controller.
  - If an engine's best is at a grid edge, a follow-up job widens the grid before stage C.
  - For ROSS: its best PHOLD setting (window or none) and conservative if within 0.9 of it; on dragonfly its best two windows.
- **Charades' direct sends** in stage C run at its best fixed W.

### §293 · Stage B part 2a on Frontier, results: Charades' best fixed W is 300 on PHOLD and 10,000 on dragonfly, Devastator's 2,000 / 1,000 / 20,000; at 2 nodes Charades ÷ Devastator is 1.22 (σ 2,000), 1.32 (uniform) and 0.96 (dragonfly), against 1.55, 2.03 and 1.18 on Stampede3 (2026-12-08; debug batch job 6121965, 2 nodes, frontier[05414-05415])

> **Status: current.** Results of §292, group a. Group b (ROSS) is in §295.
> - **Data:** `jobs/charades-data/frontier/6121965/`. 27 min 46 s, 0.93 node-hours.
> - **No grid needs widening:** every engine's best fixed W is inside its grid.

**Probe:** 104.96 M ev/s (stop below 96.4).

**Counts:** one per workload in every run that finished: σ 2,000 440,561,386 (42 runs), uniform 440,561,239 (39), dragonfly 982,861,907 (36).
- Devastator at W 8,000 on uniform did not finish within the 150 s cap in any of its 3 runs. It printed its banner and no result; at W 4,000 it finished in about 5 s.
- This is an oversized window, at the grid's edge and far from Devastator's best. It is reported as not finishing, like Devastator's capped cells in F4b (§251).

**Rates by window** (M ev/s, median of 3 reps; every run is in the data; higher is better; best fixed W in bold):

| workload | engine and arm | rates (window: M ev/s) |
|---|---|---|
| σ 2,000 | Charades htram PP 512 | 200: 105.21, **300: 115.99**, 400: 105.94, 600: 88.49, 800: 74.66, 1,200: 50.46 |
| | Charades controller | 111.53 (mean W 303–312) |
| | Charades direct sends | 400: 27.80 |
| | Devastator | 250: 71.10, 500: 82.31, 1,000: 95.18, **2,000: 95.31**, 4,000: 82.26, 8,000: 59.14 |
| uniform | Charades htram, padded local 1 | 200: 111.06, **300: 123.31**, 400: 108.08, 600: 86.94, 800: 71.74, 1,200: 50.04 |
| | Charades controller | 116.74 (mean W 310–316) |
| | Charades direct sends | 400: 25.43 |
| | Devastator | 250: 67.59, 500: 79.68, **1,000: 93.70**, 2,000: 91.57, 4,000: 83.29, 8,000: did not finish (3 of 3) |
| dragonfly (a = 17, h = 6) | Charades htram WPs 512 | 2,500: 33.93, 5,000: 67.52, **10,000: 92.99**, 20,000: 91.59, 40,000: 59.14 |
| | Charades controller | 97.58 (mean W 14,472–14,690) |
| | Charades direct sends | 10,000: 76.32 |
| | Devastator | 5,000: 72.28, 10,000: 86.46, **20,000: 97.15**, 40,000: 94.80, 80,000: 87.61 |

**Ratios** (higher is better for the first named; medians):

| workload | Charades best fixed W ÷ Devastator best W | Charades controller ÷ Devastator best W | Charades ÷ Devastator on Stampede3 at 2 nodes (F1, F5) | controller ÷ Charades best fixed W | htram ÷ direct sends at the same W |
|---|---|---|---|---|---|
| σ 2,000 | 1.22 | 1.17 | 1.55 | 0.962 | 3.81 (W 400) |
| uniform | 1.32 | 1.25 | 2.03 | 0.947 | 4.25 (W 400) |
| dragonfly | 0.96 | 1.00 | 1.18 | 1.049 | 1.22 (W 10,000) |

- **The controller** sits at about 310 on PHOLD, near the best fixed W of 300. On dragonfly it sits at about 14,500, between the grid's 10,000 and 20,000, so its 1.049 is a gap in the grid, as on Stampede3 (§259).
- **Aggregation's gain** on Slingshot at 2 nodes is as large as on Omni-Path or larger: 3.81 and 4.25 on PHOLD, against 2.85 and 3.31 at 4 nodes on Stampede3 (§223). The smaller lead over Devastator comes from Devastator running relatively faster here, not from a smaller aggregation gain. That is an interpretation; stage C's scaling will test it.

**Predictions checked** (§292):
1. Right: Charades' best fixed W is 300 on both PHOLD workloads and 10,000 on dragonfly.
2. Right on PHOLD (0.962, 0.947). Above the range on dragonfly (1.049) because of the gap in the grid.
3. Right: Devastator's best is 2,000 (1,000 within 0.2%) on σ 2,000, 1,000 on uniform and 20,000 on dragonfly.
4. Right on σ 2,000 (1.22) and dragonfly (0.96). Slightly above the range on uniform (1.32 against 1.10–1.30).
5. Right on σ 2,000 (3.81) and dragonfly (1.22). Above the range on uniform (4.25 against 2–4).
6. and 7. are for group b.
8. Right for every run that finished; Devastator's uniform W 8,000 did not finish.

**Grids for stage C** (§292's rule: the best fixed W and its neighbours; Charades keeps its controller):
- **Charades:** controller and W 200, 300, 400 on PHOLD; controller and W 5,000, 10,000, 20,000 on dragonfly. Direct sends at W 300 and 10,000.
- **Devastator:** W 1,000, 2,000, 4,000 on σ 2,000; W 500, 1,000, 2,000 on uniform; W 10,000, 20,000, 40,000 on dragonfly.
- The lookahead 10 and σ 100 workloads of section 5 were not calibrated here. Their grids scale from these as on Stampede3, unless the stage C design adds a check.

### §295 · Stage B part 2b on Frontier, results: ROSS's best PHOLD setting is optimistic without a window (W 2,000 level, W 500 0.91 and 0.95, conservative 0.84 and 0.82); its best dragonfly window is the grid's largest, 7,500 (2.08 M ev/s), so the grid widens (§296); Charades ÷ ROSS at 2 nodes, across jobs, is 14.2 (σ 2,000), 8.9 (uniform) and 46.9 (dragonfly, provisional) (2026-12-08; debug batch job 6122633, 2 nodes, frontier[04780-04781])

> **Status: current.** Results of §292, group b.
> - **Data:** `jobs/charades-data/frontier/6122633/`: the log, `results.txt` and `ross_stats.txt` (ROSS's own counters for each run). 1 h 10 min 22 s, 2.35 node-hours.
> - **ROSS's setup:** §289's option (b). PHOLD runs on ROSS-early (0151c04) with 64 read buffers, dragonfly on stock ROSS (348e12f) with 1. Both use software matching.
> - **The dragonfly grid widens:** ROSS's best window is at the grid's edge, so §292's rule asks for a follow-up job before stage C (§296).

**Probe:** 102.57 M ev/s (stop below 96.4).

**Counts:** one per workload in all 22 runs: σ 2,000 440,561,386 (8 runs), uniform 440,561,239 (8), dragonfly 982,861,907 (6). No arm stalled.

**Rates** (M ev/s, mean of 2 reps, which is their median; the two reps are within 1.3% of each other, and both are in the data; higher is better; best in bold). ROSS's efficiency is committed ÷ processed events.

| workload | ROSS arm | M ev/s | ÷ best arm | efficiency |
|---|---|---|---|---|
| σ 2,000 | optimistic, no window | **7.86** | 1 | 85.4% |
| | optimistic, W 2,000 | 7.85 | 0.999 | 85.2% |
| | optimistic, W 500 | 7.15 | 0.910 | 96.1% |
| | conservative | 6.62 | 0.843 | 100% |
| uniform | optimistic, no window | **13.12** | 1 | 94.0% |
| | optimistic, W 2,000 | 13.06 | 0.996 | 94.0% |
| | optimistic, W 500 | 12.48 | 0.951 | 98.7% |
| | conservative | 10.77 | 0.821 | 100% |
| dragonfly (a = 17, h = 6) | optimistic, W 2,500 | 1.58 | 0.757 | 98.3% |
| | optimistic, W 5,000 | 1.75 | 0.841 | 84.6% |
| | optimistic, W 7,500 | **2.08** | 1 | 53.8% |

**What sets ROSS's dragonfly rate** (from ROSS's counters in `ross_stats.txt`; an interpretation):
- Each GVT round costs 3.7–4.7 ms, nearly the same whether a PE processes 53 or 119 events in it.
- The window sets how many events a PE processes between rounds. That is 53 per PE at W 2,500, 84 at 5,000 and 119 at 7,500. Without the window binding it would be the batch × GVT interval, 2 × 64 = 128.
- So a wider window means fewer rounds (168,000 at W 2,500, 108,000 at 7,500) and a higher rate, despite more rollbacks (efficiency 98% → 54%).
- At W 7,500 the window binds in few rounds (119 of 128 events), so wider windows can save at most about 7% of the rounds while adding rollbacks. §296's predictions rest on this.
- On PHOLD a round costs about 12.7 ms and covers about 1,023 events per PE (batch 16 × interval 64 = 1,024). W 500 raises the rounds from 4,406 to 6,473 and costs 9% of the rate; W 2,000 does not bind (4,411 rounds).

**Charades ÷ ROSS at 2 nodes** (across jobs: Charades from 6121965, §293, probe 104.96 M ev/s; ROSS from this job, probe 102.57; higher is better for Charades):

| workload | Charades controller ÷ ROSS's best | Charades' best fixed W ÷ ROSS's best | Charades ÷ ROSS on Stampede3 (F1, F5) |
|---|---|---|---|
| σ 2,000 | 14.2 | 14.8 | 4.60–6.46 at 1–64 nodes |
| uniform | 8.9 | 9.4 | 3.87–5.95 at 1–64 nodes |
| dragonfly | 46.9 (provisional, §296) | 44.7 | 2.93 at 2 nodes |

- These ratios are 2–16× Stampede3's. Most of the difference is ROSS's MPI transport on Slingshot (§287, §289): on σ 2,000 ROSS's per-node rate at 2 nodes is 0.188 of its one-node rate (20.86 M ev/s, §287). On Stampede3 ROSS kept 0.60 of its per-node rate from 1 to 64 nodes on σ 2,000.
- The paper's Frontier table must say so (PAPER.md item 8).

**Predictions checked** (§292):
- 6. Half right. W 2,000 changes ROSS's PHOLD rate by 0.1% (σ 2,000) and 0.4% (uniform), but W 500 costs 9.0% and 4.9%, against at most 3% predicted. Conservative is slower than optimistic, as predicted (0.843 and 0.821).
- 7. Right on the window (7,500), slightly above the range on the rate (2.08 against 1.6–2.0). The best is at the grid's edge.
- 8. Right: one count per workload in every run.

**ROSS's settings for stage C** (§292's rule):
- **PHOLD:** optimistic without a window (batch 16, GVT interval 64; ROSS-early with 64 read buffers). Conservative is below 0.9 of it on both workloads, so stage C drops it. W 2,000 is level with no window here and adds nothing at 2 nodes.
- **Dragonfly:** decided by §296's job: W 20,000 and 10,000 (§299).

### §296 · Stage B part 2c on Frontier: ROSS's dragonfly window grid widened (design, 2026-12-08; written before any runs)

> **Status: design.** §292's rule: if an engine's best window is at a grid edge, a follow-up job widens the grid before stage C. ROSS's best dragonfly window in §295 was 7,500, the largest tried.
> - **Job script:** `scripts/frontier/stageB2.sh c`: one `-q debug` job on 2 nodes. Its ROSS step is group b's, unchanged; the dry run passes.

**Arms:** stock ROSS (348e12f) with 1 read buffer and software matching, optimistic batch 2 / GVT interval 64 as in §295. Dragonfly a = 17, h = 6 at the gate's size.
- W 7,500, §295's best, as the in-job control.
- W 10,000 and 20,000.
- No window: the limit of widening. On Stampede3 W 10,000 and above ran like no window (§223).

**Runs:** 2 reps, order reversed in rep 2. Cap 900 s per run; an arm that stalls in rep 1 is skipped after. Probe first: stop below 96.4 M ev/s. About 65–75 min, 2.2–2.5 node-hours.

**Predictions:**
1. W 10,000, 20,000 and no window run at 0.90–1.05 of W 7,500, with efficiency at most 54%. At W 7,500 each PE already processes 119 of its 128 events per GVT round (§295), so wider windows save few rounds and add rollbacks.
2. W 20,000 and no window are within 3% of each other.
3. ROSS's best dragonfly setting is W 7,500 or 10,000.
4. W 7,500 runs within 2% of §295's 2.08 M ev/s.
5. One count (982,861,907) in every run.

**Decision rule:**
- Stage C runs ROSS on dragonfly at its two best settings among W 5,000, 7,500, 10,000, 20,000 and no window, by this job's rates.
- W 5,000 counts as 0.841 of this job's W 7,500, its ratio in §295.
- No window is the widest setting, so the widening ends here whichever wins.

### §297 · Stage C on Frontier: the series at 1–64 nodes (design, 2026-12-08; written before any runs)

> **Status: design, approved by Ritvik on 2026-12-09:** the side-by-side layout and the rep counts as below, with builds and a pre-test at a smaller size before the 64-node jobs. MACHINES.md section 9, stage C.
> - **Scripts:** `scripts/frontier/build_stageC.sh` (Devastator binaries) and `scripts/frontier/stageC.sh <job>`, both to be written after approval.
> - **Settings from stage B:** 8 × 7 per node, the default NIC, LCI's pool of 16,384 (§291); window grids from §293, §295 and §296; ROSS per §289's option (b).
> - **ROSS's two dragonfly settings:** W 20,000 and 10,000 (§299).
> - **Changed after the pre-test (§300):** five grids gain a step; the timing jobs drop ROSS's optimistic arm on σ 100 from 2 nodes and its W 10,000 on dragonfly, if Cpre agrees; p1 is σ 2,000, uniform and σ 100, p2 lookahead 10.

**What it answers** (MACHINES.md section 1): whether Charades' leads over Devastator and ROSS, and their growth with node count, hold on Slingshot. The comparison is Stampede3's F1 and F5 tables in `RESULTS.md`, which do not change.

**Layout:** every job takes 64 nodes.
- **Phase 1:** streams of 32, 16, 8, 4, 2 and 1 nodes run side by side (`srun --relative`) on nodes 1–63. Node 0 is idle.
- **Phase 2:** 64 nodes alone.
- **Why:** this is F1's pattern (8, 4, 2 and 1 nodes side by side in 16) stretched to Frontier's 64. One allocation covers all seven node counts, and 63 of its 64 nodes work in phase 1. The streams share the allocation's network, as F1's did, and other users' jobs share it too.
- **One-node steps** use `--network=single_node_vni` (section 7.4).
- **64 nodes is the most this setup allows:** `PMI_MAX_KVS_ENTRIES=300000` covers the 262,144 keys of 512 Charades processes (section 7.4).

**Jobs** (each at most 2 h, the limit for 1–91 nodes; estimates from stage B's run times, with ROSS's per-node rate assumed to fall 0.5–0.8× from 2 to 32 nodes):

| job | workloads | phase 1 (1–32 nodes) | phase 2 (64 nodes) | estimate |
|---|---|---|---|---|
| build | Devastator `phold-gauss` and `dragonfly` at p8, p32, p64, p128, p256 and p512 (workers 7) | — | — | 1 node, about 10 min |
| Cpre16 | all five, short runs, in a 16-node job: 8, 4, 2 and 1 nodes side by side, then 16 alone | each arm once | — | 20–30 min, 5–8 node-hours |
| Cpre | all five, short runs | each arm once | the same, only if phase 1 passed | 20–30 min, 21–32 node-hours |
| Cp1 | σ 2,000, uniform | 5 reps | 5 reps | 60–80 min, 64–85 node-hours |
| Cp2 | σ 100, lookahead 10 σ 2,000 | 5 reps | 5 reps | 80–100 min, 85–107 node-hours |
| Cd | dragonfly | 5 reps | — | 75–110 min, 80–117 node-hours |
| Cd64 | dragonfly | — | 5 reps | 45–85 min, 48–91 node-hours |

- **Total:** about 305–440 node-hours for stage C, against the 2,000 cap (8.19 used through §299).
- **Order:** build, then Cpre16, then Cpre, then Cp1, each after the one before has been read (Ritvik, 2026-12-09: builds and a pre-test before the larger counts).
  - Cp1 verifies the timing script. Cp2, Cd and Cd64 may then be queued together, Cd64 after Cd (`--dependency=afterok`).
  - Cd writes ROSS's dragonfly setting for 64 nodes to a file. Cd64 reads it and exits if it is missing.

**Reps:**
- **Charades and Devastator:** 5 reps at every node count. Stampede3 used 3 at 1–16 nodes and 5 at 32 and 64. Here the smaller streams would otherwise sit idle while the 32-node stream finishes.
- **ROSS:** 3 reps (reps 1–3). Its reps agreed within 1.3% in §295, and its gap to Charades (9–47× at 2 nodes) needs no finer measure.
- **Order:** engines and arms interleaved per workload, reversed in even reps.

**Arms** (every rep, every node count):

| workload | Charades | Devastator W | ROSS |
|---|---|---|---|
| σ 100 (`gauss:100:1000:100`, PP 2,048) | controller; W 200, 300, 400, 600; direct sends at W 300 | 500, 1,000, 2,000, 4,000 | optimistic; conservative |
| σ 2,000 (`gauss:100:1000:2000`, PP 512) | controller; W 200, 300, 400; direct sends at W 300 | 1,000, 2,000, 4,000 | optimistic |
| uniform (`steady:100:1000:1.0`) | padded local 1: controller, W 200, 300, 400; WPs 512 and PP 512: controller, W 300; direct sends at W 300 | 500, 1,000, 2,000 | optimistic |
| lookahead 10 σ 2,000 (`gauss:10:200:2000`, end 512,000) | WPs 512: controller, W 25, 35, 50, 70, 100; PP 512: controller, W 50 | 100, 200, 400, 800 | optimistic; conservative |
| dragonfly (WPs 512, buckets of 1,000 ps; section 7.4's shape for each node count) | controller; W 5,000, 10,000, 20,000; direct sends at W 10,000 | 10,000, 20,000, 40,000 | §296's two best settings at 1–32 nodes; at 64 nodes the better of them at 32 |

- **Grids:** σ 2,000, uniform and dragonfly take §293's and §295's grids.
- **σ 100 and lookahead 10** were not calibrated in stage B, so their grids are wider. They centre on Stampede3's best values (F1 at 1–16 nodes: Charades W 300 and 50; Devastator 1,000–2,000 and 100–200), with a step either side.
- **ROSS's optimistic arm:** ROSS-early (0151c04), 64 read buffers, batch 16, GVT interval 64.
- **ROSS's conservative arm:** the same build, batch 16, GVT interval 16. It runs on σ 100 and lookahead 10 only. On Stampede3 it was ROSS's best on σ 100 (1.2× optimistic at 2 nodes, F1); on Frontier it ran at 0.84 and 0.82 of optimistic on σ 2,000 and uniform (§295).
- **ROSS on dragonfly:** stock ROSS (348e12f) with 1 read buffer, batch 2, GVT interval 64.
- **ROSS at 1 node:** on the PHOLD workloads it also runs stock ROSS with 1 read buffer, optimistic and conservative, as on Stampede3. On one node 64 buffers cost 0.90× (§288's preflight) and no network is used. On Stampede3 conservative was ROSS's best at 1 node on σ 2,000 and uniform (F1). ROSS's one-node cells take the best of all its arms.
- **All ROSS runs:** software matching.
- **Common to every engine:** 128 LPs per PE, 15 start events per LP, CLCG4.
- **Per rep and node count:** 33 Charades runs, 17 Devastator runs, 8 ROSS runs (16 at 1 node).

**Each table cell** takes each engine's best arm, the median over reps, as the Stampede3 tables do. Charades' headline arm is its controller, as on Stampede3.

**Caps:**
- Charades and Devastator: 150 s.
- ROSS: 3× its preflight time scaled to the full end time, and at least 600 s on PHOLD and 900 s on dragonfly.
- An arm that stalls in rep 1 is skipped after and reported as not finishing, as in stage B.

**Probes:** every job starts with Charades σ 2,000, htram W 400:
- on nodes 1–2: stop below 96.4 M ev/s (§291);
- on all 64 nodes: Cpre records the reference, and later jobs stop below 0.90 of it.

**Preflight (Cpre16, then Cpre):**
- **Cpre16** runs the same script in a 16-node job first: streams of 8, 4, 2 and 1 nodes side by side, then 16 alone. Cpre follows only if Cpre16 passes.
- **Phase 1:** each arm of the table once per workload, at 1, 2, 4, 8, 16 and 32 nodes side by side. Runs are a quarter of the end time: PHOLD 512,000, lookahead 10 128,000, dragonfly 77,500,000 ps.
- **Phase 2:** the same at 64 nodes, only if phase 1 had no failure. With phase 1 this is section 7.4's ramp for Charades' first runs at 8 processes per node beyond 2 nodes.
- **It passes if:**
  - every run finishes;
  - each workload and node count has one count across all engines and arms;
  - `Starting Reconverse with <N> process` appears once per Charades run, with N = 8 × nodes, and Devastator's and ROSS's process counts are right;
  - the 64-node probe is recorded.
- **It also times** every engine at every node count. That sets the ROSS caps and checks the job estimates. If a job's projected length exceeds 100 min, its split changes before it is submitted (by workload, or with ROSS's dragonfly runs in a job of their own), and the change is recorded here.

**Running rules:**
- **Time guard:** a job starts no new rep once less than 1.3 × its longest rep so far, plus 5 min, remains of its 2 h. It reports the reps it dropped, so no job reaches its time limit.
- **Stops:**
  - a wrong count or a failed run (not a stall) stops the job;
  - a probe below its threshold stops it with exit 0. Resubmit once; a second slow probe goes to Ritvik.
- **Results:** one section per job. The final tables follow `RESULTS.md`'s, with Stampede3's values beside them:
  - Charades ÷ Devastator and Charades ÷ ROSS at 1 / 2 / 4 / 8 / 16 / 32 / 64 nodes;
  - per-node rate from 1 to 64 nodes for each engine;
  - the controller ÷ Charades' best fixed W;
  - htram ÷ direct sends.

**Predictions** (every ratio is Charades ÷ other or htram ÷ direct sends; higher is better for Charades):
1. Each workload and node count commits one count across every engine and arm.
2. Charades ÷ Devastator grows with node count on σ 2,000, uniform and dragonfly. Each 64-node value exceeds the 2-node one (1.22, 1.32, 0.96; §293) by at least 0.15. On σ 100 it stays within 1.0–1.35 at every count. Stampede3: σ 2,000 1.55 → 1.70, uniform 2.03 → 3.00, dragonfly 1.18 → 2.82, σ 100 1.21–1.30.
3. At 64 nodes Charades ÷ Devastator is below Stampede3's on σ 2,000 (1.70), uniform (3.00), lookahead 10 σ 2,000 (1.55) and dragonfly (2.82): Devastator runs relatively faster on Slingshot (§293). On σ 100 it is within ±0.15 of Stampede3's 1.21.
4. Charades leads Devastator in every PHOLD cell from 2 nodes on, and on dragonfly from 8 nodes on.
5. Charades' controller runs at 0.93–1.03 of its best fixed W in every PHOLD cell and at 0.93–1.07 on dragonfly. Stampede3: 0.930–1.032 (F1); up to 1.063 on dragonfly (F5).
6. htram ÷ direct sends is at least 2.0 on σ 2,000 and uniform at every count from 2 nodes on, and 1.0–1.5 on dragonfly. Frontier at 2 nodes: 3.81, 4.25 and 1.22 (§293). Stampede3: 1.85–3.31.
7. Charades' per-node rate from 1 to 64 nodes is 0.70–0.95 on σ 100, σ 2,000 and lookahead 10 σ 2,000, 0.35–0.65 on uniform and 0.40–0.80 on dragonfly. Stampede3: 0.87, 0.85, 0.86; 0.50; 0.55.
8. ROSS's per-node rate falls most from 1 to 2 nodes: 0.15–0.30 on σ 2,000, against 0.19 in §289.
9. Charades ÷ ROSS:
   - at least 8 on every PHOLD workload and at least 30 on dragonfly, at every count from 2 nodes;
   - at 1 node, 2–7 on every workload (Stampede3 at 1 node: 2.73–4.89 on these PHOLD workloads, 3.11 on dragonfly).
10. ROSS's best 1-node arm on every PHOLD workload is a stock ROSS arm (1 read buffer), 5–15% ahead of ROSS-early's best.
11. Stage C costs 305–440 node-hours (300–430 before Cpre16 was added on 2026-12-09).

**Decision rules:**
- **Cpre fails:** diagnose and report to Ritvik before any timing job.
- **The job split** follows the preflight's timings, as above.
- **Cd64's ROSS setting** is the better of §296's two at 32 nodes in Cd.
- **A best fixed W at a grid edge** on σ 100 or lookahead 10 is reported as such. A widening job runs only if Ritvik asks: the controller is the headline arm, and the grid only checks it.

### §298 · Anvil stage A: builds and the gate (design, 2026-12-09; written after the builds, before the gate runs)

> **Status: design.** Stage A of MACHINES.md on Anvil (sections 4, 6 and 8). Builds done (job 22616018); the gate is `scripts/anvil/gate_stageA.sh`, one 2-node `debug` job. Results in §302.

**What was built** (job 22616018, a001, 5 min, 32 cores of `debug`; `scripts/anvil/build_stageA.sh`):
- **Commits:** section 4's, cloned by `scripts/anvil/clone_stageA.sh` into `/anvil/scratch/x-rrao/pads27/`.
- **Compiler and modules:** gcc 11.2.0 for all three engines; python 3.9.5, hwloc 1.11.13, and CMake 3.28.4 from pip.
  - The first build job (22609967) failed: LCI's vendored ucx sets `C_STANDARD 17`, which needs CMake ≥ 3.21. Anvil's only module is `cmake/3.20.0` (MACHINES.md, section 3).
- **Runtime:** Release, `RECONVERSE_ENABLE_CPU_AFFINITY=ON`, `LCI_NETWORK_BACKENDS=ibv;ofi`, `LCI_USE_REG_CACHE=ON`.
- **Charades r6:** the paper's flags (`-O3 -DNDEBUG`; htram `-DPDES -DBUCKETS_BY_DEST -DPDES_PAYLOAD_BYTES=24 -DNDEBUG`).
  - The strings check of F1's jobs fails here, falsely. GCC 11 at `-O3` builds short option names such as `ctl-reach-buckets` from 16-byte pieces, so `strings` cannot find them; Frontier's GCC 13 kept them whole.
  - The tree is clean at 9f7480a, and the variables are in the binaries (`nm`: `g_tw_ctl_reach_buckets`, `g_tw_msg_pool`). The gate checks those instead.
- **ROSS:** Release, mvapich2 2.3.6 (`ch3:mrail`).
- **Devastator:** GASNet-EX 2025.8.0, ibv conduit, PMI spawner over Slurm's `/usr/lib64/libpmi2`; `phold-gauss` and `dragonfly` at `p2w63` and `p4w63`.

**The gate** (2 whole nodes on `debug`, at most 1.5 h):
- **Preflight,** stopping at the first failure: one short run per engine at 2 nodes (PHOLD to 64,000).
  - Charades must print "Starting Reconverse with 4 processes" once.
  - ROSS runs first under `srun --mpi=pmi2` and must print one summary for 252 ranks. If mvapich2's ranks do not join under Slurm's PMI2, every rank runs alone and prints its own summary; the script then tries mvapich2's `mpiexec` and keeps whichever works.
- **Test tier:** F1's six configs on Simple PHOLD, `--launcher srun` (`srun --mpi=pmi2`).
- **Layouts:**
  - Charades at 2 × 63 per node: `+pemap 1-63,65-127 +lci_ndevices 63`, the first core of each socket free, as Stampede3's 2 × 23;
  - Devastator at `p4w63` (2 processes per node, `-c 64`, Slurm core binding);
  - ROSS at 126 ranks per node (as many as the other engines' PEs, so the LP count matches);
  - Charades in one process: 126 PEs, `+lci_ndevices 63 +backend_poll_thread 2`.
- **Sizes:**
  - σ 2,000: 32,256 LPs (252 PEs × 128), end 2,048,000.
  - Dragonfly: a = 22, h = 8, p = 4: 3,894 routers, 15.45 per PE, h/a 0.36, most-loaded PE ÷ mean 1.036. This is the best shape for 252 PEs by the criteria of section 7.4's table.
- **Arms:** as in §287:
  - Charades W 400 (PHOLD, htram PP 512) and W 10,000 (dragonfly, htram WPs 512), plus direct sends;
  - Devastator W 1,000 and 20,000;
  - ROSS optimistic: batch 16 and GVT interval 64 on PHOLD; batch 2, GVT interval 64 and window 5,000 on dragonfly.
- **Pass:** each workload has one committed count across the five runs; dragonfly's digest is one value in the three Charades runs; the process-count line appears once per run with 4 (or 1) processes.

**Predictions** (written before any run):
1. **Counts:** equal across engines, as on Frontier. A PHOLD LP commits about 30,731 events by 2,048,000 (§287: 440,561,386 for 14,336 LPs), so σ 2,000 should give about **991 M**. Dragonfly should give about **2.19 G** (§287: 982.9 M for 7,004 terminals, scaled to 15,576), within a few percent, since traffic per terminal depends a little on the shape.
2. **Charades' startup:** with 63 devices per process, Reconverse raises LCI's pool to 1,024 × 63 × 2 = 129,024 packets of 64 KB, 8.1 GB per process (`comm_backend_lci2.cpp:211`). LCI registers it once per device (`packet_pool.cpp:57`), 63 registrations of the same memory. Expected: startup within the 180 s preflight cap, likely under 60 s; no failure. This is the most likely place for something new to break, as Anvil has never run more than 15 devices per process.
3. **ROSS's launch:** uncertain. `mpiname -a` shows `ch3:mrail` but no Slurm PMI option, so `srun --mpi=pmi2` may start 252 one-rank jobs; then `mpiexec` should work.
4. **ROSS on InfiniBand:** mvapich2 matches messages on the host, as PSM2 does on Stampede3. So no Frontier-style slowdown (§287), and the dragonfly run should finish well inside its 900 s cap (at 5 M ev/s or more, under 450 s).
5. **Test tier:** all runs pass.
6. **Cost:** about 30–45 minutes, so 130–190 SUs (256 cores); at most 384.

**If it fails:** the job stops at the failing step. I diagnose before any resubmission, and record what happened in the results section.

### §299 · Stage B part 2c on Frontier, results: above W 7,500 ROSS's dragonfly window stops binding; W 10,000, W 20,000 and no window run level at 2.16–2.17 M ev/s, 1.07–1.08× W 7,500, so stage C runs ROSS at W 10,000 and 20,000 (2026-12-09; debug batch job 6123739, 2 nodes, frontier[08996,09040])

> **Status: current.** Results of §296.
> - **Data:** `jobs/charades-data/frontier/6123739/`: the log, `results.txt` and `ross_stats.txt` (ROSS's own counters for each run). 1 h 2 min 37 s, 2.09 node-hours.
> - **Stage C's ROSS dragonfly settings** (§296's rule): W 20,000 and W 10,000 at 1–32 nodes; at 64 nodes the better of the two at 32 (§297).

**Probe:** 105.35 M ev/s (stop below 96.4).

**Counts:** 982,861,907 in all 8 runs. No arm stalled.

**Rates** (stock ROSS, 1 read buffer, software matching, optimistic batch 2 / GVT interval 64; M ev/s, mean of 2 reps; higher is better; best in bold):

| arm | M ev/s | ÷ W 7,500 in this job | efficiency | GVT rounds | events per PE per round | ms per round |
|---|---|---|---|---|---|---|
| W 7,500 | 2.015 | 1 | 53.8% | 107,928 | 118.9 | 4.52 |
| W 10,000 | 2.165 | 1.074 | 47.7% | 105,088 | 127.2 | 4.32 |
| W 20,000 | **2.170** | 1.077 | 47.3% | 104,743 | 127.9 | 4.32 |
| no window | 2.160 | 1.072 | 47.3% | 104,712 | 128.0 | 4.35 |

- **The window stops binding above W 7,500.** From W 10,000 up, each PE processes 127–128 events per GVT round, the batch × GVT interval of 128. The three arms run within 0.5% of each other, as on Stampede3, where 10,000 and above ran like no window (§223).
- **Their gain over W 7,500 is twice what the round count explains.** Rounds fall 3% (107,900 → 104,700), and each round costs 4% less (4.52 → 4.32 ms). §295 expected at most about 7% fewer rounds, which held, and took the cost per round as fixed, which did not.
- **W 7,500 ran 3.1% slower than in §295** (2.015 against 2.08) with the same rounds (107,928 against 107,901), at 4.52 ms per round against 4.38. So the cost per round changes between allocations. The Charades probe went the other way: 105.35 here, 102.57 in §295.
- **Best of every arm tried at 2 nodes:** W 5,000 counts as 0.841 × 2.015 = 1.69 (§296's rule), so W 20,000 and W 10,000 are the best two. They are level with no window.

**Predictions checked** (§296):
1. Half right. Efficiency fell to 47.3–47.7% (at most 54% predicted), but the wider windows ran at 1.072–1.077 of W 7,500, above the 0.90–1.05 predicted.
2. Right: W 20,000 and no window are within 0.5%.
3. Wrong: the best is W 20,000. W 10,000 and no window are within 0.3% of it.
4. Wrong: W 7,500 ran 3.1% below §295's rate (within 2% predicted).
5. Right: one count in every run.

**Charades ÷ ROSS on dragonfly at 2 nodes** (across jobs: Charades' controller 97.58 M ev/s, §293; higher is better for Charades): 45.0 against ROSS at W 20,000. §295's provisional 46.9 used W 7,500. Stampede3 at 2 nodes: 2.93.

### §300 · Stage C on Frontier, pre-test at 1–16 nodes: all 298 quarter-length runs finish with one count per workload and node count; ROSS keeps 0.02–0.09 of its one-node per-node rate from 2 nodes on (uniform 0.13–0.27); the timing jobs widen five grids and drop two redundant ROSS arms (2026-12-09; debug batch job 6130840, 16 nodes, frontier[09045-09052,09054-09059,09061-09062])

> **Status: current.** The pre-test Ritvik asked for before the larger counts (§297, Cpre16). It passed; the 64-node preflight (Cpre) is §301.
> - **Data:** `jobs/charades-data/frontier/6130840/`: the log, `results.txt`, `probes.txt` and `summary.txt` (`stageC_summary.py`). 33 min, 8.80 node-hours.
> - **Devastator build:** job 6130813 built `phold-gauss` and `dragonfly` at p8, p32, p64, p128, p256 and p512 (workers 7) in 93 s on one node (0.03 node-hours; log `jobs/charades-data/frontier/buildC_6130813.out`).
> - **What ran:** `scripts/frontier/stageC.sh pre16`. Streams of 8, 4, 2 and 1 nodes ran side by side on nodes 1–15, then 16 nodes alone. Each ran all five workloads with every arm of §297 once, at a quarter of the end time.

**Probes:** 105.33 M ev/s on nodes 1–2 (stop below 96.4). 867.74 M ev/s on all 16 nodes, recorded as the 16-node reference.

**Correctness:**
- All 298 runs finished. None stalled or failed.
- Every Charades run printed `Starting Reconverse with <8 × nodes> processes` once.
- Every Devastator and ROSS run reported the right process count.
- Each workload and node count committed one count across all three engines and every arm:

| workload (quarter-length) | 1 node | 2 nodes | 4 nodes | 8 nodes | 16 nodes |
|---|---|---|---|---|---|
| σ 100 | 55,077,217 | 110,134,826 | 220,265,337 | 440,543,581 | 881,087,591 |
| σ 2,000 | 55,077,618 | 110,135,271 | 220,265,345 | 440,543,657 | 881,087,788 |
| uniform | 55,077,283 | 110,135,912 | 220,264,089 | 440,542,253 | 881,089,304 |
| lookahead 10, σ 2,000 | 68,991,187 | 137,963,435 | 275,922,343 | 551,853,473 | 1,103,686,692 |
| dragonfly (section 7.4's shapes) | 125,165,681 | 253,025,064 | 515,992,228 | 1,011,952,716 | 1,921,017,474 |

**Rates, for checking and planning only** (quarter-length runs, one rep: not results). Charades runs its controller; Devastator and ROSS each run their best arm. Higher is better.

| workload | Charades, M ev/s at 1 / 2 / 4 / 8 / 16 nodes | Charades ÷ Devastator | Charades ÷ ROSS |
|---|---|---|---|
| σ 100 | 71.7 / 141.0 / 284.0 / 572.6 / 1,106.0 | 1.34 / 1.38 / 1.39 / 1.37 / 1.33 | 1.92 / 21.1 / 21.9 / 23.6 / 24.3 |
| σ 2,000 | 57.2 / 106.5 / 208.7 / 409.6 / 804.4 | 1.12 / 1.13 / 1.12 / 1.14 / 1.17 | 2.14 / 26.4 / 26.9 / 28.2 / 29.2 |
| uniform | 59.6 / 111.2 / 203.2 / 372.9 / 649.6 | 1.14 / 1.20 / 1.23 / 1.37 / 1.71 | 2.20 / 15.9 / 9.49 / 6.72 / 5.58 |
| lookahead 10, σ 2,000 | 47.4 / 88.8 / 175.9 / 347.4 / 679.0 | 0.94 / 0.96 / 0.97 / 0.99 / 1.00 | 1.97 / 23.6 / 25.3 / 27.6 / 29.3 |
| dragonfly | 52.9 / 96.8 / 180.9 / 341.0 / 612.3 | 0.85 / 1.00 / 1.29 / 1.65 / 1.90 | 1.75 / 63.7 / 71.0 / 81.4 / 82.6 |

- **Short runs understate two things.** Charades' controller has less time to settle: it reaches 0.90–0.96 of the best fixed W on PHOLD, against 0.95–0.96 at full length in §293. ROSS's early phase is slower: σ 2,000 at 2 nodes ran at 4.04 M ev/s here, against 7.86 at full length (§295).
- **Early signs only, to be checked at full length:**
  - Charades ÷ Devastator grows with node count on uniform and dragonfly, as §297 predicts.
  - It is flat on σ 2,000, near 1.13.
  - On lookahead 10 Charades is behind or level (0.94–1.00), against §297's prediction 4.

**ROSS:**
- **From 2 nodes on,** ROSS keeps 0.06–0.09 of its one-node per-node rate on the Gaussian workloads, 0.13–0.27 on uniform and 0.02–0.03 on dragonfly. Charades and Devastator keep 0.32–1.00.
- **At 1 node,** ROSS's best arm on all four PHOLD workloads is stock ROSS with 1 read buffer, conservative. That is 1.15–1.40× ROSS-early's optimistic arm with 64 buffers.
- **On σ 100,** ROSS's optimistic arm (ROSS-early, 64 buffers) rolls back almost everything from 2 nodes on: efficiency −0.4% to 3.3%. It runs at 0.24–0.25 of conservative, its best arm.
- **On lookahead 10,** optimistic runs at 0.91–0.99 of conservative.
- **On dragonfly,** W 10,000 and W 20,000 run within 1% of each other at every count, as at 2 nodes (§299). Efficiency is 2–13% in these quarter-length runs, against 47% at full length.

**Grids:** five best fixed windows sat at a grid edge at some node count:
- Charades W 400 on σ 2,000 and uniform at 8 and 16 nodes, and W 20,000 on dragonfly at 4–16;
- Devastator W 500 on σ 100 at every count, and W 2,000 on uniform at 4–16.

**Time** (quarter-length, one rep, per stream): ROSS 123 s at 1 node and 574–794 s at 2–16 nodes; Charades 98–143 s; Devastator 37–67 s.

**Changes for the timing jobs** (made after this pre-test; Cpre keeps every arm and checks them at 32 and 64 nodes):
- **Grids gain a step at each edge:**
  - Charades: W 600 on σ 2,000 and on uniform (padded local 1), W 40,000 on dragonfly;
  - Devastator: W 250 on σ 100, W 4,000 on uniform.
- **Two redundant ROSS arms are dropped:**
  - on σ 100 from 2 nodes on, ROSS runs conservative only; optimistic stays at 1 node;
  - on dragonfly it runs W 20,000 only, so Cd64 no longer takes a setting from Cd.
  - Ritvik approved both drops on 2026-12-09. Cpre still checks them at 32 and 64 nodes (optimistic below 0.5 of conservative, the two windows within 3%), and a contrary result goes back to him.
- **The jobs are rebalanced:** p1 runs σ 2,000, uniform and σ 100; p2 runs lookahead 10.
- **Time guard:** each rep's need now adds its Charades and Devastator part and, in reps 1–3 only, its ROSS part. Reps 4 and 5 have no ROSS and are no longer judged by reps 1–3.
- **Projected lengths** (these runs scaled to full length, before Cpre's 32- and 64-node times): p1 about 75 min, p2 about 62, Cd about 60, Cd64 about 70; each under 100. Stage C's estimate stays within §297's 305–440 node-hours.

### §301 · Stage C on Frontier, preflight at 1–64 nodes: all 449 quarter-length runs finish with one count per workload and node count, and the 1–16-node counts match Cpre16's; both ROSS drops hold at 32 and 64 nodes; p1 and p2 are split by workload, and ROSS's caps are set (2026-12-09; batch job 6131213, 64 nodes, frontier[01137-01138,01256,01386,02022,02529,03174,03176,03178-03179,03307,03696-03697,03824-03825,04195,04592,04595,04957-04958,05349-05350,05746,05760,05872,06013,06016,06118-06119,06370,06374,06519-06520,06627,06633,06652,07243,07247,07249,07462-07463,07467,07515,08014,08016-08018,08157,08161-08162,08417-08418,08445,08549-08550,09064,09066,09125,09134,09145-09146,09437-09439])

> **Status: current.** §297's Cpre. It passed, and the timing jobs come next, starting with Cp1.
> - **Data:** `jobs/charades-data/frontier/6131213/`: the log, `results.txt`, `probes.txt`, `summary.txt` (`stageC_summary.py`) and `projection.txt` (`stageC_project.py`). 42 min 28 s, 45.30 node-hours.
> - **What ran:** `scripts/frontier/stageC.sh pre` at c105c9a. Streams of 32, 16, 8, 4, 2 and 1 nodes ran side by side on nodes 1–63 (19 min 23 s), then 64 nodes alone (22 min 42 s). Each ran all five workloads with every arm of §297 once, at a quarter of the end time, as Cpre16 did.

**Probes:**
- 105.37 M ev/s on nodes 1–2 (stop below 96.4).
- 2,947.44 M ev/s on all 64 nodes, recorded as the 64-node reference (`stageC_refs/probe_n64.txt`). The timing jobs stop below 2,652.7.

**Correctness:**
- All 449 runs finished (Charades 252, Devastator 133, ROSS 64). None stalled or failed.
- Every run reported the right process count: Charades' `Starting Reconverse with <8 × nodes> processes` once per run, and Devastator's and ROSS's own counts.
- Each workload and node count committed one count across all three engines and every arm.
- At 1–16 nodes, all 25 counts equal Cpre16's (§300), in another allocation. The 32- and 64-node counts:

| workload (quarter-length) | 32 nodes | 64 nodes |
|---|---|---|
| σ 100 | 1,762,147,906 | 3,524,290,170 |
| σ 2,000 | 1,762,148,550 | 3,524,293,521 |
| uniform | 1,762,152,517 | 3,524,285,377 |
| lookahead 10, σ 2,000 | 2,207,349,931 | 4,414,690,371 |
| dragonfly (section 7.4's shapes) | 4,178,383,022 | 8,352,845,768 |

**The side-by-side layout holds.** Arm by arm, this job's 1–16-node rates match Cpre16's: the median ratio per engine and node count is 0.977–1.023 for Charades and Devastator and 0.984–1.050 for ROSS. That is across allocations, with a 32-node stream beside them here and none in Cpre16.
- One exception: Charades' uniform controller on WPs 512 at 16 nodes ran at 222.1 M ev/s, against 387.4 in Cpre16. Its mean window drifted to 790 (620 in Cpre16).
- That arm is not uniform's headline, padded local 1, which matched Cpre16 within 4%.

**Rates, for checking and planning only** (quarter-length runs, one rep: not results). Charades runs its controller; Devastator and ROSS each run their best arm. Higher is better.

| workload | Charades, M ev/s at 1 / 2 / 4 / 8 / 16 / 32 / 64 nodes | Charades ÷ Devastator | Charades ÷ ROSS |
|---|---|---|---|
| σ 100 | 71.8 / 143.2 / 285.0 / 565.5 / 1,130.0 / 2,214.8 / 4,282.9 | 1.32 / 1.32 / 1.32 / 1.36 / 1.34 / 1.34 / 1.32 | 1.95 / 20.3 / 21.9 / 23.3 / 24.2 / 25.2 / 25.5 |
| σ 2,000 | 56.7 / 107.9 / 211.5 / 413.1 / 811.0 / 1,588.4 / 2,998.1 | 1.13 / 1.14 / 1.12 / 1.14 / 1.16 / 1.17 / 1.12 | 2.16 / 25.3 / 27.1 / 28.1 / 28.6 / 29.5 / 28.8 |
| uniform | 58.3 / 109.8 / 210.6 / 372.2 / 671.0 / 1,104.6 / 1,724.8 | 1.13 / 1.18 / 1.25 / 1.38 / 1.77 / 2.15 / 2.43 | 2.16 / 15.0 / 9.79 / 6.86 / 5.64 / 4.20 / 3.13 |
| lookahead 10, σ 2,000 | 46.5 / 90.0 / 179.2 / 347.6 / 692.0 / 1,328.2 / 2,538.1 | 0.94 / 0.96 / 0.97 / 0.99 / 1.02 / 1.01 / 0.97 | 1.95 / 23.1 / 25.7 / 27.6 / 29.2 / 29.7 / 29.6 |
| dragonfly | 51.0 / 97.3 / 184.8 / 337.8 / 611.9 / 1,164.5 / 2,138.4 | 0.85 / 1.00 / 1.30 / 1.65 / 1.91 / 2.01 / 1.96 | 1.70 / 61.2 / 70.3 / 79.7 / 80.1 / 80.0 / 80.9 |

**Per-node rate, 1 to 64 nodes** (each engine at its best arm; 1.0 is perfect):

| workload | Charades | Devastator | ROSS |
|---|---|---|---|
| σ 100 | 0.93 | 0.93 | 0.07 |
| σ 2,000 | 0.83 | 0.83 | 0.06 |
| uniform | 0.46 | 0.21 | 0.32 |
| lookahead 10, σ 2,000 | 0.85 | 0.82 | 0.06 |
| dragonfly | 0.66 | 0.28 | 0.01 |

**Charades' controller ÷ its best fixed W, and htram ÷ direct sends** (1 / 2 / 4 / 8 / 16 / 32 / 64 nodes):

| workload | controller ÷ best fixed W | htram ÷ direct sends, both at W 300 (dragonfly W 10,000) |
|---|---|---|
| σ 100 | 0.96 / 0.94 / 0.93 / 0.92 / 0.96 / 0.98 / 0.96 | 1.99 / 2.03 / 2.02 / 1.87 / 1.73 / 1.49 / 1.30 |
| σ 2,000 | 0.95 / 0.92 / 0.92 / 0.92 / 0.94 / 1.00 / 0.95 | 4.35 / 4.20 / 4.15 / 3.79 / 3.58 / 3.32 / 3.00 |
| uniform | 0.92 / 0.89 / 0.93 / 0.92 / 0.96 / 0.99 / 0.96 | 4.77 / 4.31 / 3.68 / 2.97 / 2.43 / 0.62 / 0.45 |
| lookahead 10, σ 2,000 | 0.96 / 0.97 / 0.96 / 0.94 / 0.95 / 0.96 / 0.98 | — |
| dragonfly | 0.99 / 1.04 / 1.05 / 1.03 / 1.00 / 0.96 / 0.92 | 1.25 / 1.22 / 1.22 / 1.15 / 1.16 / 1.06 / 0.97 |

- **On uniform, aggregation needs padded local 1 past 16 nodes.** Plain PPs 512 and WPs 512 fall at 32 and 64 nodes:
  - controller on PPs 512: 399.7 → 210.7 → 239.6 M ev/s;
  - controller on WPs 512: 222.1 → 212.5 → 119.8;
  - both fall below direct sends (363.6, 719.5).
  - Padded local 1 keeps scaling: controller 671.0 → 1,104.6 → 1,724.8; W 300 at 2.22× direct sends at 64 nodes.
  - The htram column above uses plain PPs 512, as §293 did.
- **Short runs understate two things,** as §300 noted: Charades' controller (less time to settle) and ROSS (its slow early phase).
- **Early signs only, against §297's predictions; full length decides:**
  - 2: Charades ÷ Devastator grows on uniform (1.18 → 2.43) and dragonfly (1.00 → 1.96), but not on σ 2,000 (1.14 → 1.12). On σ 100 it is 1.32–1.36, just above the 1.35 bound at 8 nodes.
  - 4: on lookahead 10 Charades is level with Devastator (0.94–1.02).
  - 5: the controller runs at 0.89–1.00 of the best fixed W on PHOLD and 0.92–1.05 on dragonfly, against 0.93–1.03 and 0.93–1.07. Short runs understate it.
  - 6: htram ÷ direct sends on uniform is below 2.0 from 32 nodes on plain PPs 512 (2.22 with padded local 1); on dragonfly it is 0.97 at 64 nodes.
  - 8: ROSS keeps 0.08 of its per-node rate from 1 to 2 nodes on σ 2,000, below the 0.15–0.30 predicted (as in §300).
  - 9: Charades ÷ ROSS on uniform falls below 8 from 8 nodes (3.13 at 64). ROSS on uniform is the one case where its per-node rate recovers with node count (0.14 at 2 nodes, 0.32 at 64). At 1 node σ 100, lookahead 10 and dragonfly are just below 2 (1.70–1.95).
  - 3 and 7 hold so far.

**Grid edges at 32 and 64 nodes** (§297's rule: reported, not widened, since the controller is the headline arm):
- Charades' best fixed W at the top of its grid at 64 nodes: W 600 on σ 100 (also at 32), σ 2,000 and uniform (padded local 1); W 100 on lookahead 10.
- Devastator's best on dragonfly was W 10,000, the bottom of its grid, at 32 (0.9% above W 20,000) and 64 nodes (3.6% above). That W is Devastator's headline arm, so the timing jobs add W 5,000. It ran clean at 2 nodes in job 6121965.

**The two ROSS drops (§300) hold at 32 and 64 nodes:**
- **σ 100:** optimistic runs at 0.246 of conservative at both counts (21.58 against 87.79 M ev/s at 32 nodes; 41.33 against 168.09 at 64). The bound was 0.5.
- **Dragonfly:** W 20,000, the window kept, is the faster one: 2.0% above W 10,000 at 32 nodes (14.55 against 14.27 M ev/s), 3.2% at 64 (26.44 against 25.62). The 64-node gap is just over the 3% bound, but in the kept window's favour, so the drop stands.

**Time** (quarter-length, one rep, per stream):
- Phase 1 took 19 min 23 s, set by the 32-node stream; phase 2 took 22 min 42 s.
- ROSS's dragonfly runs are the longest single runs: 287–293 s at 32 nodes, 316–326 s at 64.
- Charades' runs total 313 s at 64 nodes (uniform 123 s of it), Devastator's 99 s.

**Changes for the timing jobs** (made after this job; committed with this section):
- **ROSS caps** (`scripts/frontier/stageC_caps.txt`, §297's rule): 3× the slowest kept ROSS arm, scaled to the full end time. The scale factors are stage B's full ÷ quarter times at 2 nodes: 2.17 on σ 2,000 and 2.22 on uniform (optimistic, used as 2.3), 2.83 on dragonfly (used as 2.9); 4 for conservative and at 1 node. The floors are 600 s on PHOLD and 900 s on dragonfly.
  - PHOLD: 600 s everywhere, except lookahead 10 at 32 and 64 nodes (660 and 720 s).
  - Dragonfly: 900 / 1,440 / 1,740 / 2,160 / 2,220 / 2,520 / 2,820 s at 1 / 2 / 4 / 8 / 16 / 32 / 64 nodes.
- **Charades and Devastator caps rise from 150 to 240 s.** Charades' controller on WPs 512 on uniform at 64 nodes projects to 122 s at full length. A cap only matters when a run hangs, and a capped run counts as a stall (skipped after rep 1), not a stop.
- **Devastator gains W 5,000 on dragonfly** (above).
- **p1 and p2 are split by workload.** p1 as σ 2,000, uniform and σ 100 projected 109 min, over §297's 100-min line, mostly from uniform's 64-node stream (39 min).
  - p1 now runs σ 2,000 and uniform; p2 runs σ 100 and lookahead 10. That is §297's original split, back from §300's rebalance. Its longer job is within 1 min of the most even of the seven two-job splits (σ 100 with uniform, 86 min, and σ 2,000 with lookahead 10, 80).
- **Projected lengths at full length** (`projection.txt`): p1 87 min (93 node-hours), p2 80 (85), Cd 66 (70), Cd64 73 (78).
  - Stage C then totals about 380 node-hours with the pre jobs (Cpre16 8.80, Cpre 45.30, build 0.03), inside prediction 11's 305–440.
- The pre jobs keep the arms and caps they ran with, so `stageC.sh pre` still reproduces this job.
- Ritvik approved these changes on 2026-12-09, including the two not covered by §297's rules (Charades and Devastator caps of 240 s; Devastator W 5,000 on dragonfly).

**Next:** Cp1 (`sbatch -N 64 scripts/frontier/stageC.sh p1`). When it has verified the timing script, Cp2, Cd and Cd64 are queued, with Cd64 after Cd.

### §302 · Anvil stage A, results: the gate passed: one committed count per workload in all three engines and one-process Charades at 2 nodes, test tier 36/36; ROSS starts only under mvapich2's `mpiexec` (2026-12-09; batch job 22626665, 2 nodes on `wide`, a[683,687])

> **Status: current.** Results of §298, stage A of MACHINES.md on Anvil (sections 6 and 8).
> - **Gate verdict:** passed; the job printed `GATE PASS`.
> - **Changed from §298:**
>   - The job ran on `wide`, not `debug`, because `debug` projected a start on Dec 12. The script is unchanged; the partition was set on the `sbatch` command line.
>   - ROSS runs under mvapich2's `mpiexec` from now on: under `srun --mpi=pmi2` it hangs (prediction 3).
> - **Data:** `jobs/charades-data/anvil/22626665/`. Raw output, with the three per-gid dragonfly digest files (1 MB each), is in `/anvil/scratch/x-rrao/pads27/gate_22626665/`.
> - **SUs:** 53.8 (12 min 37 s × 256 cores). Stage A has used about 58 of the 20,000 budget, builds included.

**The job:** submitted 09:50 EST, started 12:42, ended 12:55. The log records each script's md5: `env.sh` 108c9321, `run_deva.sh` b34fd0e7, `ctl_sweep.sh` e808c58a, `test.py` b27efc1b, `gate_stageA.sh` 1d19cccf.

**Steps, in order** (times from the log):
1. **Checks** (12:42): the r6 tree is clean at 9f7480a, and `nm` finds `g_tw_ctl_reach_buckets` and `g_tw_msg_pool`. `ldd`:
   - Charades links the stage A runtime in `pads27/charm-pads/reconverse-linux-x86_64/lib` (`libreconverse`, `liblci`, `liblct`, `liblci-ucx`), `libibverbs` and Slurm's PMI libraries;
   - Devastator links `libibverbs` and Slurm's `libpmi2`;
   - ROSS links mvapich2 2.3.6.
2. **Preflight** (PHOLD to 64,000; 12:42–12:47):
   - Charades: 10.4 s wall, 4 processes.
   - Devastator: 81 s wall.
   - ROSS under `srun --mpi=pmi2`: printed nothing in 180 s and was killed at the cap. Under `mpiexec -n 252 -ppn 126`: one summary for 252 ranks.
3. **Test tier** (12:47–12:48): F1's six configs on Simple PHOLD with `--launcher srun`; 36/36 passed in 64 s.
4. **Count runs** (12:48–12:55): three Charades runs per workload, then Devastator and ROSS.

Committed events (each row must hold one value; equal is the pass):

| workload | Charades htram | Charades direct | Charades, one process | Devastator | ROSS |
|---|---|---|---|---|---|
| preflight: PHOLD to 64,000, 2 nodes | 30,934,444 | – | – | 30,934,444 | 30,934,444 |
| σ 2,000 PHOLD, 32,256 LPs, 2 nodes | 991,333,099 | 991,333,099 | 991,333,099 | 991,333,099 | 991,333,099 |
| dragonfly (22, 8), 2 nodes | 2,201,339,892 | 2,201,339,892 | 2,201,339,892 | 2,201,339,892 | 2,201,339,892 |

The one-process runs used 1 node (126 PEs).

- **Digests:** dragonfly's commit digest is one value in the three Charades runs (a6e3791ac92d2c8c). Their per-gid digest files (35,046 rows each) are byte-identical (md5 028f74f2…).
- **Process-count line:** once per Charades run, with 4 processes (2 nodes) or 1.
- **Affinity:**
  - Charades: "PE-core map (OS indices): 1-63,65-127", with PE i of a node's first process on core i + 1. Cores 0 and 64 stay free, as designed.
  - Devastator: on each node Slurm gave the first task cores 0–63 and the second 64–127.

**Predictions (§298), scored:**
1. **Counts: right.**
   - σ 2,000 committed 991,333,099 against about 991 M. That is 30,733.3 per LP, 1.00007× Frontier's 30,731.1 (§287).
   - Dragonfly committed 2.201 G against about 2.19 G, 0.5% above.
   - The plan's gate also asked for equality with Stampede3's count at the same LP count. No earlier run on any machine has 32,256 LPs or this dragonfly shape, so that check can only be made per LP, as above.
2. **Charades' startup with 63 devices: right.** The preflight run took 10.4 s wall for 0.19 s of simulation, so startup and shutdown took about 10 s, under the predicted 60 s. That includes the 8.1 GB packet pool, which §298 expects from the code to be registered 63 times; this job did not measure it separately.
3. **ROSS's launch: right on the outcome, wrong on the mechanism.**
   - As predicted, `srun --mpi=pmi2` fails and `mpiexec` works.
   - But `srun` did not start 252 one-rank jobs: it printed nothing and was killed at the 180 s cap, which cost 3 minutes of the job.
   - Later jobs start ROSS with `mpiexec` directly.
4. **ROSS on InfiniBand: right.** There was no slowdown like Frontier's: dragonfly finished in 42.9 s at 51.3 M ev/s and σ 2,000 in 24.9 s at 39.8 M ev/s, against a predicted floor of 5 M ev/s.
5. **Test tier: right,** 36/36.
6. **Cost: wrong, too high.** The job took 12 min 37 s and 54 SUs, against 30–45 min and 130–190 SUs. Every run was faster than assumed; the longest, Devastator's dragonfly run, took 116 s.

**Rates at the gate's settings.** One run each, at §287's windows, which were not calibrated on Anvil; not for the paper. Rates are in M committed events/s (higher is better); ratios are Charades ÷ other.

| workload, 2 nodes | Charades htram | Charades direct | Charades, one process (1 node) | Devastator | ROSS |
|---|---|---|---|---|---|
| σ 2,000 PHOLD | 184.8 (W 400) | 77.5 (W 400) | 97.9 (W 400) | 91.4 (W 1,000) | 39.8 (no window) |
| dragonfly (22, 8) | 103.4 (W 10,000) | 146.0 (W 10,000) | 172.3 (W 10,000) | 51.0 (W 20,000) | 51.3 (W 5,000) |

- **Ratios:** Charades' faster 2-node run ÷ Devastator is 2.02 on σ 2,000 (htram) and 2.86 on dragonfly (direct sends). Charades ÷ ROSS is 4.64 and 2.85.
- **Against the other machines:**
  - Charades ÷ Devastator at calibrated 2-node settings was 1.55 and 1.18 on Stampede3, and 1.22 and 0.96 on Frontier (§293). The Anvil numbers are uncalibrated, so they don't yet compare.
  - ROSS is much closer to Charades here than on Frontier, where Charades ÷ ROSS at 2 nodes was 14.2 and 46.9 (§295).
- **For stage B:**
  - **Dragonfly:** aggregation was slower than direct sends (0.71×). It rolled back 2.6× as many events (103.6 M against 40.2 M). One process on 1 node (172.3) was faster than both 2-node runs. Stage B needs the direct-send arm on dragonfly, and Charades' process layouts there.
  - **Devastator's dragonfly window:** at W 20,000 it rolled back 1.06 G of 3.26 G executed events (efficiency 67.6%, against Charades' 95.5–99.1%), so its grid must go below 20,000.
  - **σ 2,000:** aggregation gave 2.38× direct sends at 2 nodes.
  - **Devastator's fixed cost:** each run spent 73–81 s outside the simulation (wall minus its run time: 81.0 − 0.5, 83.9 − 10.8, 116.3 − 43.2 s). Stage B's time budget must allow about 80 s per Devastator run.

**Next:** stage B design (calibration at 1–2 nodes, MACHINES.md section 9):
- each engine's process layout (2 × 63, 4 × 31, 8 × 15 per node);
- the window grids;
- aggregation on and off on dragonfly;
- ROSS under `mpiexec`.

### §303 · Stage B part 1 on Anvil: each engine's process layout at 2 nodes (design, 2026-12-09; written before any runs)

> **Status: design.** MACHINES.md section 9, stage B, first part; the window grids follow in a second job.
> - **Job script:** `scripts/anvil/stageB1.sh`, one 2-node job on `wide`, at most 1.5 h. `sbatch --test-only` at 13:09 EST projected 13:25 on `wide`, Dec 11 on `wholenode` and Dec 12 on `debug`.
> - **Build, preflight and probe are steps inside the job,** each stopping it on failure. A separate preflight job would wait in the queue a second time.
> - **ROSS** is not in this job: its ranks per node follow the chosen layout.
> - **Change from the gate:** `run_deva.sh` sets `GASNET_PHYSMEM_MAX='167 GB'`, the value the probe found, so GASNet skips its 72 s probe of pinnable memory (§302).

**Layouts** (processes per node × PEs per process; one core per process left free, where Devastator puts its extra thread):

| layout | Charades `+pemap` | `+lci_ndevices` | Devastator | PEs per node | PHOLD LPs at 2 nodes |
|---|---|---|---|---|---|
| 2 × 63 | 1-63,65-127 | 63 | `p4w63`, `-c 64` | 126 | 32,256 |
| 4 × 31 | 1-31,33-63,65-95,97-127 | 31 | `p8w31`, `-c 32` | 124 | 31,744 |
| 8 × 15 | 1-15,17-31,…,113-127 | 15 | `p16w15`, `-c 16` | 120 | 30,720 |
| 16 × 7 | 1-7,9-15,…,121-127 | 7 | `p32w7`, `-c 8` | 112 | 28,672 |

- **What each layout is:**
  - 2 × 63: one process per socket, the gate's layout, like Stampede3's 2 × 23.
  - 8 × 15: one process per NUMA domain (8 domains of 16 cores).
  - 16 × 7: one process per L3 cache. An EPYC 7763 socket has 8 core complexes of 8 cores, each with its own L3. This is the shape that won on Frontier (8 × 7, §291).
- **Why 128 LPs per PE, not one LP count for all layouts:**
  - Charades places chares of 16 LPs, so 32,256 LPs over 248 or 240 PEs would give some PEs a chare more than others, up to 1.11× the mean. Devastator takes LPs per worker.
  - At 128 per PE every PE carries the same load, and the 2-node rate measures what the nodes deliver with the cores each layout uses. Stage C also runs 128 per PE.
  - So the PHOLD counts differ by layout, and the two engines must agree at each layout.
- **Dragonfly's size is set by its shape** (a = 22, h = 8: 3,894 routers), so every layout simulates the same network. Routers per PE run from 15.45 (126 PEs per node) to 17.38 (112).

**Workloads and windows:** the gate's sizes, each engine at one fixed window, Stampede3's best (as the gate and Frontier's §290):
- σ 2,000 PHOLD: Charades htram PP 512, W 400; Devastator W 1,000.
- Uniform PHOLD: Charades padded local 1 (PP 512, `--agg-pp-local=1 --agg-pp-pad=1`), W 400; Devastator `--sigma=0 --remote=1.0`, W 1,000.
- Dragonfly (a = 22, h = 8, p = 4): Charades WPs 512 and direct sends, W 10,000, buckets of 1,000 ps; Devastator W 20,000. Direct sends are an arm at every layout because they beat htram at the gate (0.71×, §302).

**Steps** (the job stops at the first failure):
0. **Devastator binaries** `p8w31`, `p16w15` and `p32w7` (phold-gauss and dragonfly), built on the batch node by `build_stageA.sh`'s `deva` step.
1. **Preflight:** for every layout and workload, one short run per engine (PHOLD to 64,000, dragonfly to 31,000,000 ps), 24 runs. Each must:
   - finish;
   - for Charades, print the launched process count;
   - commit the same count in both engines;
   - for Devastator, not probe pinnable memory.
2. **Probe:** Charades σ 2,000 htram W 400 at 2 × 63. The job stops below 166.3 M ev/s (0.90 of the gate's 184.8), or on a count other than 991,333,099.
3. **Timing runs:** 3 reps of 28 runs each (8 per PHOLD workload, 12 on dragonfly). Engines and layouts are interleaved, in reverse order in rep 2. No diagnostics.

**Predictions** (written before any run):
1. **Devastator's startup:**
   - no probe, and under 15 s per run outside the simulation (73–81 s in the gate);
   - its σ 2,000 rate at 2 × 63 within ±5% of the gate's 91.4 M ev/s, since the setting only skips the probe.
2. **Counts:**
   - at 2 × 63, σ 2,000 commits the gate's 991,333,099;
   - at each layout, σ 2,000 and uniform commit one count each, across both engines;
   - dragonfly commits 2,201,339,892 in every run.
3. **Charades on PHOLD:** more processes per node are faster, up to 8 × 15.
   - 8 × 15 runs at 1.05–1.20× 2 × 63 on σ 2,000 and uniform.
   - 16 × 7 runs at 0.90–1.05× 8 × 15.
   - Why: a 63-PE process spans four NUMA domains, and its shared structures (Reconverse's memory pools, htram's per-process buffers) cross them. On Frontier, 4 × 14 ran up to 16% slower than 8 × 7 (§291). 16 × 7 has 7% fewer PEs than 8 × 15.
4. **Devastator on PHOLD:** 8 × 15 or 16 × 7 is best, at 1.2–1.6× its 2 × 63 rate. On Frontier, `p8w14` ran up to 40% below `p16w7` (§291). Devastator's paper ran 8 processes per node on Perlmutter, whose nodes have the same CPUs as Anvil's.
5. **Dragonfly, Charades:**
   - direct sends are faster than htram at 2 × 63 (htram ÷ direct 0.6–0.9; the gate's was 0.71);
   - htram gains in smaller processes: htram ÷ direct 0.85–1.25 at 8 × 15 (Frontier at 8 × 7: 1.22, §293).
6. **Charades ÷ Devastator,** each at its best layout, at these windows (not final; higher is better for Charades): 1.2–1.8 on σ 2,000 and uniform, 1.5–3.0 on dragonfly. The gate's, at 2 × 63: 2.02 and 2.86.
7. **Cost:** 35–55 min, 150–235 SUs; at most 384.

**Decision rules** (as in §290):
- **Layout:** each engine takes the layout with the best geometric mean, over the three workloads, of its median rate ÷ the best median on that workload.
  - For Charades on dragonfly, the better of htram and direct sends at each layout counts.
  - Within 2% of each other, the layout with more PEs per node wins, since it simulates more LPs per node.
- **If the engines choose layouts with different PE counts,** their PHOLD models differ in size at every node count (128 LPs per PE). Ritvik then decides between:
  - (a) each engine at its own layout, with LP counts that differ;
  - (b) both at one layout: the one that loses least, summed over both engines.
- **Probe's reference rate:** the median of the three Charades σ 2,000 runs at its chosen layout. Later jobs probe at that layout and stop below 0.90 of it.
- **ROSS** runs as many ranks per node as the chosen layout has PEs.
- **Aggregation on dragonfly:** if direct sends win at Charades' chosen layout, part 2's grid runs them at every W.

**If it fails:** the job stops at the failing step. I diagnose before any resubmission and record what happened in the results section.

### §304 · Stage B part 1 on Anvil, results: Devastator's best layout is 16 × 7 (2.5–5.6× its 2 × 63 rate) and Charades' is 8 × 15; each at its own best, Charades ÷ Devastator at 2 nodes is 0.99 (σ 2,000), 1.02 (uniform) and 0.81 (dragonfly); Ritvik chose each engine at its own best layout (2026-12-09; wide batch job 22629172, 2 nodes)

> **Status: current.** Design and predictions in §303.
> - **Job:** 22629172 on `wide`, a[251,271], 15:44:57–16:16:22 EST, 31 min 25 s, 256 cores: **134.0 SUs**.
> - **Steps:** the Devastator layouts `p8w31`, `p16w15` and `p32w7` built in 2.5 min. Preflight passed: 24 runs, one count per layout and workload in both engines, the launched process count right, no memory probe. The probe ran at 185.36 M ev/s (stop below 166.3), with the gate's count. All 84 timing runs finished; 109 runs in all.
> - **Data:** `jobs/charades-data/anvil/22629172/`: the job log `B1_22629172.out`, `results.txt`, `deva_build.log`, Devastator's outputs (`deva/`), Charades' per-run CSVs (`charades/*.csv`). The summary script is `b1_summary.py`, with its output in `b1_summary.txt`.

**Counts.** One value per workload and layout in all six runs (3 reps × 2 engines), and 2,201,339,892 in all 36 dragonfly runs:

| layout | PHOLD LPs | σ 2,000 committed | uniform committed |
|---|---|---|---|
| 2 × 63 | 32,256 | 991,333,099 (the gate's) | 991,329,302 |
| 4 × 31 | 31,744 | 975,593,729 | 975,592,227 |
| 8 × 15 | 30,720 | 944,120,483 | 944,118,423 |
| 16 × 7 | 28,672 | 881,171,148 | 881,170,719 |

**Rates** (M committed ev/s at 2 nodes, median of 3 reps; in parentheses, max ÷ min of the reps; higher is better. Charades: σ 2,000 PP 512 W 400; uniform padded local 1 W 400; dragonfly WPs 512 (htram) or direct sends, W 10,000. Devastator: W 1,000; dragonfly W 20,000):

| workload | engine | 2 × 63 | 4 × 31 | 8 × 15 | 16 × 7 |
|---|---|---|---|---|---|
| σ 2,000 | Charades | 192.28 (1.01) | **204.93** (1.01) | 200.86 (1.01) | 150.82 (2.03) |
| | Devastator | 82.16 (1.20) | 107.37 (1.08) | 135.14 (1.14) | **206.62** (1.20) |
| uniform | Charades | 103.39 (1.10) | 151.22 (1.05) | **167.06** (1.11) | 124.16 (1.36) |
| | Devastator | 29.28 (1.04) | 59.47 (1.07) | 120.81 (1.08) | **163.57** (1.23) |
| dragonfly | Charades, htram | 101.25 (1.06) | 133.37 (1.04) | 142.25 (1.02) | 128.48 (1.32) |
| | Charades, direct sends | **143.06** (1.11) | 137.67 (1.04) | 141.90 (1.02) | 105.74 (1.49) |
| | Devastator | 49.43 (1.02) | 83.70 (1.02) | 133.90 (1.05) | **177.38** (1.11) |

(Bold: each engine's best layout per workload. Spreads above 1.10 are flagged by the plan's rule: every Charades cell at 16 × 7, and Devastator at 2 × 63, 8 × 15 and 16 × 7 on σ 2,000 and at 16 × 7 on uniform.)

**Layout scores** (§303's rule: each layout's median ÷ the engine's best median on that workload, and their geometric mean; for Charades on dragonfly, the better of htram and direct sends):

| layout | Charades: σ 2,000 / uniform / dragonfly | Charades, geometric mean | Devastator: σ 2,000 / uniform / dragonfly | Devastator, geometric mean |
|---|---|---|---|---|
| 2 × 63 | 0.938 / 0.619 / 1.000 | 0.834 | 0.398 / 0.179 / 0.279 | 0.271 |
| 4 × 31 | 1.000 / 0.905 / 0.962 | 0.955 | 0.520 / 0.364 / 0.472 | 0.447 |
| 8 × 15 | 0.980 / 1.000 / 0.994 | **0.991** | 0.654 / 0.739 / 0.755 | 0.714 |
| 16 × 7 | 0.736 / 0.743 / 0.898 | 0.789 | 1.000 / 1.000 / 1.000 | **1.000** |

- **Charades chooses 8 × 15** (120 PEs per node). **Devastator chooses 16 × 7** (112 PEs per node), best on every workload.
- **The PE counts differ, so §303 gives the choice to Ritvik:**
  - (a) each engine at its own layout, with PHOLD LP counts that differ (30,720 against 28,672 at 2 nodes);
  - (b) both at the layout that loses least summed over the two engines. That is 16 × 7 (summed loss 0.211; 8 × 15: 0.294), where Charades runs at 0.789 of its best and every Charades cell is noisy.
- **Dragonfly in Charades:** at 8 × 15, htram and direct sends are level (1.00), so part 2 runs both at every W only if (b) moves Charades to 16 × 7 or direct sends win there.

**Charades ÷ Devastator** (higher is better for Charades; these windows are not calibrated, so the values are not final):

| workload | each at its own best layout | at 2 × 63 | at 4 × 31 | at 8 × 15 | at 16 × 7 |
|---|---|---|---|---|---|
| σ 2,000 | 0.99 (4 × 31 against 16 × 7) | 2.34 | 1.91 | 1.49 | 0.73 |
| uniform | 1.02 (8 × 15 against 16 × 7) | 3.53 | 2.54 | 1.38 | 0.76 |
| dragonfly | 0.81 (2 × 63 direct sends against 16 × 7) | 2.89 | 1.64 | 1.06 | 0.72 |

At Charades' chosen 8 × 15 against Devastator's 16 × 7: 0.97, 1.02 and 0.80. At 2 nodes on the other machines (each engine at its calibrated window): Stampede3 1.55 / 2.03 / 1.18 (F1, F5), Frontier 1.22 / 1.32 / 0.96 (§293).

**Findings:**
- **Devastator gains 2.5–5.6× from 2 × 63 to 16 × 7** (σ 2,000 2.51, uniform 5.59, dragonfly 3.59), and its best is the grid's edge.
  - Per PE it runs 0.92 / 0.73 / 0.79 M ev/s at 16 × 7 against 0.33 / 0.12 / 0.20 at 2 × 63.
  - It also rolls back less in smaller processes. Committed ÷ executed: dragonfly 0.676 at 2 × 63, 0.874 at 16 × 7; uniform 0.847 and 0.989; σ 2,000 0.971 and 0.995.
  - Each Devastator process runs its workers plus a master thread on the free core, so 16 × 7 has 16 master threads per node against 2 at 2 × 63. Whether those threads are what grows is not measured.
- **The gate's ratios (2.02 and 2.86, §302) were against Devastator's slowest layout**, not a property of the network.
- **Charades gains from 2 × 63 to 8 × 15 on uniform (1.62×), not on σ 2,000 (1.045×).** Per PE, its rate is level from 4 × 31 to 8 × 15 (σ 2,000 0.826 and 0.837).
- **Charades at 16 × 7 is bimodal.**
  - σ 2,000 reps: 183.27, 150.82 and 90.31 M ev/s (preflight: 66.02); uniform 105.22–142.98 (preflight: 181.60).
  - The slow rep does the same work: 24,109 GVT updates against 24,731 in the fast rep, and 99.36% against 99.42% committed. Only the time per GVT update grows, from 194 to 405 µs.
  - Its fastest rep per PE (0.818 M ev/s) matches 8 × 15 (0.837), so Charades gains nothing from processes smaller than 8 × 15 even when 16 × 7 runs well. The cause of the slow reps is not measured; this job ran no diagnostics.
- **Dragonfly, htram ÷ direct sends,** rises as processes shrink: 0.71 / 0.97 / 1.00 / 1.22 at 2 × 63 / 4 × 31 / 8 × 15 / 16 × 7 (the last from noisy cells).
- **Devastator's time outside the simulation** is 0.8–5.1 s per run (median 1.7 s; 36 timing runs), down from 73–81 s in the gate.

**Predictions** (§303):
1. Devastator's startup: **right** on startup (no probe in any run; at most 5.1 s outside the simulation). **Wrong** on the rate: σ 2,000 at 2 × 63 is 82.16, 0.90 of the gate's 91.4 (reps 75.85–91.13; the gate's value is the top of that range).
2. Counts: **right** on all three parts.
3. Charades on PHOLD: **right** on the direction (8 × 15 beats 2 × 63, and 16 × 7 falls back), **wrong** on the sizes. 8 × 15 ÷ 2 × 63 is 1.045 on σ 2,000 and 1.62 on uniform (predicted 1.05–1.20). 16 × 7 ÷ 8 × 15 is 0.75 and 0.74 (predicted 0.90–1.05). σ 2,000's best layout is 4 × 31, with 8 × 15 at 0.98 of it.
4. Devastator on PHOLD: **right** on the layout (16 × 7), **wrong** on the size. 2.51× and 5.59× its 2 × 63 rate (predicted 1.2–1.6).
5. Dragonfly in Charades: **right.** htram ÷ direct sends is 0.71 at 2 × 63 and 1.00 at 8 × 15.
6. Charades ÷ Devastator, each at its best layout: **wrong.** 0.99, 1.02 and 0.81 (predicted 1.2–1.8 on PHOLD and 1.5–3.0 on dragonfly). The prediction carried the gate's ratios over; the gate had run Devastator at its slowest layout.
7. Cost: **wrong**, on the low side. 31 min and 134 SUs (predicted 35–55 min and 150–235 SUs).

**What it means for the check.** At 2 nodes on InfiniBand, with Devastator at its best layout, Charades is level on PHOLD and behind on dragonfly. On Frontier the 2-node ratios were also small (1.22 / 1.32 / 0.96, §293) and grew with node count on uniform and dragonfly (§301), so stage C's scaling decides claim 3 on Anvil, not these 2-node rates. The windows are calibrated in part 2.

**Decided (Ritvik, 2026-12-09):**
- **(a) each engine at its own best layout:** Charades 8 × 15, Devastator 16 × 7, at 128 LPs per PE, so the PHOLD sizes differ (30,720 against 28,672 LPs at 2 nodes). The Anvil table states it.
- **Part 2 also runs Devastator at 32 × 3** (`p64w3`), past the grid's edge. If 32 × 3 wins, it becomes Devastator's layout.
- Charades' 16 × 7 slow reps stay unexplained; (a) does not use that layout.

### §306 · Stage B part 2 on Anvil: each engine's window grid at 2 nodes, Devastator also at 32 × 3, and ROSS under `mpiexec` (design, 2026-12-09; written before any runs)

> **Status: design.** MACHINES.md section 9, stage B, second part, at the layouts Ritvik chose after part 1 (§304, option (a)).
> - **Job script:** `scripts/anvil/stageB2.sh` (md5 769b78a1), one 2-node job on `wide`, at most 1 h 45 min. Its dry run passed on Anvil; **submitted as 22631836** on 2026-12-09 at 16:47 EST (`sbatch --test-only` projected a 17:06 start).
> - **22631836 stopped at its probe** (2026-12-09 21:55–22:00 EST, a[716,875], 5 min 47 s; exit 0).
>   - The build of `p64w3` and the preflight passed, with every count right; ROSS committed Charades' counts.
>   - But Charades ran 3–3.4× below part 1 in every run. The probe ran at 60.91 M ev/s against part 1's 200.86, with the same count and the same GVT updates (23,636 against 26,671). Each GVT update took 656 µs against 177, PEs were blocked at the window's edge about 10× as often, and startup plus shutdown took 31 s against 4.
>   - Devastator ran at part 1's rates on the same nodes (preflight 0.92–0.94 of part 1's).
>   - Slurm's node records match part 1's (same features, kernel and memory). Part 1's nodes were neighbours (a251, a271); these were far apart, and the run was late in the evening. The cause is not measured.
>   - **Resubmitted unchanged as 22640919** on 2026-12-10 at 09:25 EST (projected start 13:30). It ran to the end: **results in §311.**
> - **Checked on the Mac:** the preflight checks and the timing loop's 73 runs per rep, with every run stubbed (`bash -n` and a stub harness); `check_job_script.sh` passes.

**Layouts:**
- Charades 8 × 15 per node (`+pemap 1-15,17-31,…,113-127 +lci_ndevices 15`).
- Devastator 16 × 7 (`p32w7`) and 32 × 3 (`p64w3`, new). 32 × 3 is past part 1's edge, as Ritvik asked; each process has 3 workers and its master thread.
- ROSS: 120 ranks per node under mvapich2's `mpiexec`, bound to Charades' 120 cores (`MV2_CPU_MAPPING`). At 128 LPs per rank it simulates Charades' 30,720 LPs, so its PHOLD counts must equal Charades'.

**Workloads:** the gate's sizes: σ 2,000 PHOLD, uniform PHOLD and dragonfly (a = 22, h = 8, p = 4), at 128 LPs per PE or worker.

**Arms** (3 reps; engines and windows in reverse order in rep 2):
- **Charades,** with part 1's htram settings (PP 512; uniform padded local 1; dragonfly WPs 512):
  - the controller and fixed W 200, 300, 400, 600, 800 and 1,200 on PHOLD;
  - the controller and fixed W 2,500, 5,000, 10,000, 20,000 and 40,000 on dragonfly;
  - direct sends at W 400 on PHOLD and at every dragonfly W (they were level with htram at 8 × 15 in part 1).
- **Devastator,** at both layouts: W 250 to 8,000 on PHOLD and 5,000 to 80,000 on dragonfly, in factors of 2.
- **ROSS** (stock `pads27`, `--read-buffer=1`):
  - PHOLD: optimistic (batch 16, GVT interval 64) without a window and with windows 500 and 2,000, and conservative;
  - dragonfly: optimistic (batch 2, GVT interval 64) without a window and with windows 2,500, 5,000 and 7,500.
  - An arm that stalls is skipped in later reps.

**Steps** (the job stops at the first failure):
0. Devastator `p64w3` (phold-gauss, dragonfly), built by `build_stageA.sh`.
1. **Preflight,** short runs of each workload in every engine and layout. Each must finish. Charades must launch 16 processes. ROSS must print one summary and commit Charades' count (σ 2,000 29,461,881, uniform 29,461,465). Devastator 16 × 7 must commit part 1's counts. Dragonfly must commit 225,189,680 everywhere. Devastator must not probe memory.
2. **Probe:** Charades σ 2,000 htram W 400 at 8 × 15. The job stops below 180.8 M ev/s (0.90 of part 1's median there, 200.86), or on a count other than 944,120,483.
3. **Timing:** 73 runs per rep.

**Predictions** (written before any run):
1. **Counts:** one per workload and engine layout. In PHOLD, ROSS equals Charades (944,120,483 and 944,118,423). Devastator 16 × 7 commits part 1's counts (881,171,148 and 881,170,719). Dragonfly commits 2,201,339,892 everywhere.
2. **Charades' best fixed W** is 300–400 on σ 2,000 and uniform, and 10,000–20,000 on dragonfly (Frontier: 300 and 10,000; Stampede3: 300–400 and 15,000–20,000).
3. **Charades' controller** runs at 0.93–1.03 of its best fixed W on each workload.
4. **Devastator's best W** at 16 × 7 is 1,000–2,000 on PHOLD and 20,000–40,000 on dragonfly (Frontier: 2,000 / 1,000 / 20,000).
5. **Devastator 32 × 3 ÷ 16 × 7,** each at its best W: 0.90–1.20. 16 × 7 stays Devastator's layout on at least two of the three workloads.
   - Why: 32 × 3 has 96 workers per node against 112 (0.86), so each worker must run 1.17× faster just to break even. From 8 × 15 to 16 × 7 the gain per worker was 1.42–1.64× (§304), and that gain should shrink as processes get smaller.
6. **Charades ÷ Devastator,** each at its best layout and best fixed W (higher is better for Charades): 0.90–1.15 on σ 2,000, 0.95–1.20 on uniform, 0.70–0.95 on dragonfly. Part 1 measured 0.97, 1.02 and 0.80 at Stampede3's windows.
7. **Aggregation** (htram ÷ direct sends at W 400): 2–4 on σ 2,000 and uniform. Frontier's was 3.81 and 4.25 at 2 nodes (§293), Stampede3's 2.85 and 3.31 at 4 nodes. On dragonfly 0.9–1.1 at every W.
8. **ROSS:**
   - On PHOLD, optimistic is best, its windows change the rate by at most 5%, and conservative is slower.
   - On dragonfly the best is a window of 5,000 or 7,500, or none, within 10% of each other.
   - Charades ÷ ROSS: 3–6 on PHOLD and 2–4 on dragonfly (gate, at 2 × 63: 4.64 and 2.85).
9. **Cost:** 60–90 min, 260–390 SUs.

**Decision rules** (as Frontier's §292):
- **Stage C's grid** is each engine's best fixed W and its two neighbours in the grid; Charades keeps its controller. If an engine's best is at a grid edge, a follow-up job widens the grid before stage C.
- **Devastator's layout for stage C** is the better of 16 × 7 and 32 × 3 by §303's geometric-mean rule. Within 2%, 16 × 7 wins (more workers, more LPs per node).
  - If 32 × 3 wins, its PHOLD LP count (24,576 at 2 nodes) has no Charades or ROSS run, so stage C adds a Charades count run at that LP count to keep the cross-engine check.
- **ROSS:** its best PHOLD setting, plus conservative if within 0.9 of it; on dragonfly its best two settings.
- **Charades' direct sends** run in stage C at its best fixed W. On dragonfly, if direct sends beat htram by more than 2% at the best W, Charades' dragonfly setting becomes direct sends.

**If it fails:** the job stops at the failing step. I diagnose before any resubmission and record what happened in the results section.

### §308 · Stage C on Frontier, Cp1: σ 2,000 and uniform at 1–64 nodes, full length, 5 reps. Charades ÷ Devastator grows on uniform (1.26 → 2.41) but stays flat on σ 2,000 (1.15–1.22); Charades ÷ ROSS is 14.8–17.4 on σ 2,000 and falls on uniform to 2.94 at 64 nodes; a Lustre stall cost about 18.5 node-hours, and Charades' per-PE files move off Lustre (2026-12-09; batch job 6132314, 64 nodes, frontier[00193,00196,00312,00315,00448,00453,00579,00589,00694,00696,00841-00842,00967-00968,01091,01094,01268,01393,01475,01657,01776,01907,02036,02159,02295,02415,02540,02671,02795,02919,03053,03309,03439,03569,03702,04033,04201,04328,04453,04557,04713,06398,06766,06969,07119,07237,07340,07532,07580,07713,07832,07959,08078,08216,08336,08466,08588,08718,08842,08971,09106,09231,09362,10135])

> **Status: current.** §297's Cp1, the first timing job. It verified the timing script. Cp2, Cd and Cd64 followed, and stage C's final tables, with Stampede3's values beside these cells, are in §314.
> - **Data:** `jobs/charades-data/frontier/6132314/`: the log, `results.txt`, `probes.txt` and `summary.txt` (`stageC_summary.py`). 1 h 43 min 29 s, 110.38 node-hours.
> - **What ran:** `scripts/frontier/stageC.sh p1` at ed8fcf4, with §301's changes. Streams of 32, 16, 8, 4, 2 and 1 nodes side by side on nodes 1–63, then 64 nodes alone. σ 2,000 and uniform, every arm, 5 reps (ROSS 3), full end time.

**Probes:**
- 104.61 M ev/s on nodes 1–2 (stop below 96.4).
- 2,937.85 M ev/s on all 64 nodes, 0.997 of Cpre's reference (stop below 2,652.7).

**Correctness:**
- 859 runs: Charades 560, Devastator 245, ROSS 54. 858 reported ok. The one stall was the Lustre stall below, not the run.
- Every run reported the right process count.
- Each workload and node count committed one count across all three engines, every arm and every rep. Each count is 4.000–4.001× Cpre's quarter-length count:

| workload | 1 node | 2 nodes | 4 nodes | 8 nodes | 16 nodes | 32 nodes | 64 nodes |
|---|---|---|---|---|---|---|---|
| σ 2,000 | 220,284,136 | 440,561,386 | 881,171,148 | 1,762,414,146 | 3,524,810,923 | 7,049,646,890 | 14,099,202,974 |
| uniform | 220,283,273 | 440,561,239 | 881,170,719 | 1,762,412,263 | 3,524,814,925 | 7,049,651,817 | 14,099,204,238 |

- The 2-node counts equal stage A's gate (σ 2,000) and §295's (uniform). The 64-node σ 2,000 count equals the 64-node probe's.

**The Lustre stall:**
- From about 16:40 to 16:58, every stream stopped right after a run ended, before writing its result row to Lustre. All resumed within the same minute (16:57:53 and 16:58:43).
- The runs they had just finished show normal walls (5–20 s) in their own records, and Slurm shows their steps ending on time. So the stall was in file I/O on the batch node, not in the runs or the network.
- The 1-node Devastator run at uniform, W 500, rep 5 is recorded as a stall (rc 139, 928 s). Slurm shows its step completed in 6 s with exit 0. Its output after the banner never reached Lustre, and the cap's cancel ended its `srun`.
  - Its cell's median is over the other 4 reps (46.1–46.2 M ev/s).
- Cost: each stream lost 11–21 min in one rep. Phase 1 took 55 min 17 s, against about 38 without the stall (34 projected): about 17.4 min of all 64 nodes, 18.5 node-hours.
- **What changed:** each Charades run wrote one ~100-byte statistics file per PE (`gvt_<pe>.out`) into its run directory: 572,656 files in this job, 890,680 across the three stage C jobs.
  - Nothing reads them (the CSV takes every statistic from the run's log).
  - Whether they caused the stall is not known, but they are heavy metadata traffic on a shared file system.
  - From Cp2 on, `stageC.sh` runs Charades with `srun --chdir=/tmp`, so the files go to each node's own /tmp. Its inputs are all absolute paths. A last step removes them from every node.
  - Smoke test: job 6143684 (frontier[02181-02182], 19 s, 0.01 node-hours, `scripts/frontier/smoke_chdir.sh`). 2-node and 1-node runs committed the right counts at normal rates (103.33 and 57.47 M ev/s). No file reached Lustre, the 168 per-PE files were in the nodes' /tmp, and the cleanup emptied them.
  - Ritvik approved both the change and deleting the files already written on 2026-12-10. `find ... -name 'gvt_[0-9]*.out' -delete` removed all 890,680 from `Cpre16_6130840`, `Cpre_6131213` and `Cp1_6132314` in 6 min (11:45–11:51); the 20,703 other files (CSVs, logs, outputs) remain.

**Rates** (M ev/s, the median over reps of each engine's best arm; higher is better). Charades runs its controller: on PPs 512 at 1 node, on padded local 1 from 2 nodes on uniform.

| | 1 node | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| σ 2,000, Charades | 59.5 | 111.9 | 222.1 | 440.0 | 858.8 | 1,662.7 | 3,112.8 |
| σ 2,000, Devastator | 51.8 | 95.0 | 188.4 | 367.1 | 706.6 | 1,371.0 | 2,684.3 |
| σ 2,000, ROSS | 25.0 | 7.6 | 14.6 | 27.1 | 51.4 | 95.3 | 180.3 |
| σ 2,000, Charades ÷ Devastator | 1.15 | 1.18 | 1.18 | 1.20 | 1.22 | 1.21 | 1.16 |
| σ 2,000, Charades ÷ ROSS | 2.38 | 14.8 | 15.2 | 16.2 | 16.7 | 17.4 | 17.3 |
| σ 2,000, controller ÷ best fixed W | 0.97 | 0.96 | 0.98 | 0.96 | 0.98 | 1.04 | 0.99 |
| uniform, Charades | 62.5 | 116.9 | 216.4 | 395.5 | 688.8 | 1,145.1 | 1,749.1 |
| uniform, Devastator | 52.9 | 92.9 | 167.4 | 273.9 | 383.3 | 521.1 | 724.7 |
| uniform, ROSS | 25.2 | 12.9 | 32.7 | 72.1 | 146.0 | 297.4 | 594.6 |
| uniform, Charades ÷ Devastator | 1.18 | 1.26 | 1.29 | 1.44 | 1.80 | 2.20 | 2.41 |
| uniform, Charades ÷ ROSS | 2.48 | 9.03 | 6.63 | 5.48 | 4.72 | 3.85 | 2.94 |
| uniform, controller ÷ best fixed W | 0.97 | 0.95 | 0.97 | 0.96 | 0.98 | 1.00 | 0.98 |

**Per-node rate, 1 to 64 nodes:** σ 2,000: Charades 0.82, Devastator 0.81, ROSS 0.11. Uniform: 0.44, 0.21, 0.37.

**Reps agree.** Across all arms the median spread, (max − min) ÷ median, is 0.9%. For each engine's headline arm it is 0.1–3.4%, with two exceptions at 16 nodes on uniform where one rep ran slow and the median holds:
- Devastator W 2,000: rep 3 at 244.7 M ev/s against 383.2–384.8 in the others;
- ROSS: rep 3 at 136.1 against 146.0–146.2.

**Other observations:**
- **htram ÷ direct sends** (both at W 300):
  - σ 2,000: 3.01–4.40;
  - uniform on padded local 1: 2.22–4.86, falling with node count;
  - uniform on plain PPs 512: 0.55 and 0.43 at 32 and 64 nodes.
- **On uniform, the controller on plain aggregation is bimodal from 32 nodes.** On PPs 512 at 64 nodes, reps ran at 427.6 and 451.6 M ev/s (mean window about 350) or at 167.1–197.3 (mean window 2,738–3,190). WPs 512 swings the same way from 16 nodes. The padded local 1 controller, the headline, never did.
- **Best fixed windows:**
  - Charades: W 300 at 1–4 nodes, then W 400, until W 600 (the grid's top) takes over at 64 nodes on σ 2,000 and from 32 on uniform. Reported, not widened (§297).
  - Devastator: W 1,000 at 1 node (and on uniform at 2 and 64 nodes), W 2,000 otherwise.
- **ROSS at full length** keeps 0.15 of its one-node per-node rate at 2 nodes on σ 2,000, against 0.08 in Cpre's quarter-length runs: its slow early phase weighs less.

**Against §297's predictions** (Cp1's cells only; the final tables decide):
- 1 holds.
- 2: holds on uniform (1.26 → 2.41, against a required rise of 0.15). Wrong on σ 2,000 (1.18 → 1.16).
- 3 holds: at 64 nodes both are below Stampede3's (1.16 against 1.70; 2.41 against 3.00).
- 4 holds: Charades leads Devastator in every cell, 1 node included.
- 5 holds except one cell, the controller at 1.04 of the best fixed W on σ 2,000 at 32 nodes (ahead).
- 6 holds on σ 2,000. On uniform it holds for padded local 1 and fails for plain PPs 512 from 32 nodes.
- 7 holds (0.82 within 0.70–0.95; 0.44 within 0.35–0.65).
- 8 holds, at its lower bound (0.15).
- 9 holds on σ 2,000 (14.8–17.4) and at 1 node (2.38, 2.48). Wrong on uniform from 4 nodes (6.63 → 2.94): ROSS's per-node rate on uniform recovers with node count (0.26 at 2 nodes, 0.37 at 64).
- 10: half. Stock ROSS conservative is ROSS's best 1-node arm on both workloads, but 1.32× ROSS-early's best (optimistic), not 5–15%.

**Time:**
- Phase 1: 55 min 17 s, including the stall.
- Phase 2: 47 min 46 s. 64-node reps took 617–626 s with ROSS and 496–508 s without, against 51 min projected.
- ROSS's full-length runs at 64 nodes: σ 2,000 optimistic 78 s (2.3× Cpre's quarter-length run, as §301 assumed), uniform 24 s. Well within their 600 s caps.

**Queued:** Cp2 (6143727), Cd (6143728) and Cd64 (6143729, after Cd with `--dependency=afterok`), all with the `--chdir=/tmp` change.

### §311 · Stage B part 2 on Anvil, results: Devastator stays at 16 × 7 (32 × 3 scores 0.943), no engine's best fixed W is at its grid's edge except ROSS's dragonfly window; at 2 nodes Charades ÷ Devastator is 1.06 (σ 2,000), 0.99 (uniform) and 0.79 (dragonfly), and Charades ÷ ROSS 5.2 / 5.9 / 2.8; 31 of 73 cells spread above 1.10 (2026-12-10; wide batch job 22640919, 2 nodes, a[944,953])

> **Status: current.** Design and predictions in §306. **Next:** stage C's design (§306's rules applied below; two points open).
> - **Job:** 22640919 on `wide`, a[944,953], 2026-12-10 13:51:56–15:03:31 EST, 1 h 11 min 35 s, 256 cores: **305.4 SUs**. It was §306's first attempt (22631836) resubmitted unchanged.
> - **Steps:** Devastator's `p32w7` and `p64w3` were already built (22631836). Preflight passed: 15 runs, every count as expected, the launched process counts right. The probe ran at 200.96 M ev/s (stop below 180.8), 1.000 of part 1's 200.86, with the expected count. All 219 timing runs finished (73 per rep); none stalled, so no arm was dropped.
> - **The first attempt's slowdown did not recur:** there Charades ran 3.3× slow on a[716,875] (§306). Here the cells repeated from part 1 run at 0.95–1.02 of part 1 in Charades and 0.91–1.09 in Devastator (below). The cause of the first attempt's slowdown is still not measured.
> - **Data:** `jobs/charades-data/anvil/22640919/`: the job log `B2_22640919.out`, `results.txt`, Charades' per-run CSVs (`charades/*.csv`), Devastator's outputs (`deva/`), ROSS's outputs (`ross/*.out`). Summary script `b2_summary.py`, output in `b2_summary.txt`. Charades' per-PE files and ROSS's per-LP statistics stay on Anvil in `/anvil/scratch/x-rrao/pads27/B2_22640919/` (purged after 30 days without access).

**Counts.** One value per workload and arm in every run:

| arm | PHOLD LPs | σ 2,000 committed | uniform committed | dragonfly committed |
|---|---|---|---|---|
| Charades 8 × 15 (htram and direct sends) | 30,720 | 944,120,483 | 944,118,423 | 2,201,339,892 |
| ROSS, 120 ranks per node | 30,720 | 944,120,483 | 944,118,423 | 2,201,339,892 |
| Devastator 16 × 7 | 28,672 | 881,171,148 (part 1's) | 881,170,719 (part 1's) | 2,201,339,892 |
| Devastator 32 × 3 (new) | 24,576 | 755,291,080 | 755,287,840 | 2,201,339,892 |

**Rates** (M committed events/s at 2 nodes, median of 3 reps; in parentheses max ÷ min of the reps; higher is better; bold: the arm's best fixed W).

Charades, 8 × 15, PHOLD (htram: σ 2,000 PP 512, uniform padded local 1):

| workload | W 200 | W 300 | W 400 | W 600 | W 800 | W 1,200 | controller | direct sends, W 400 |
|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 168.98 (1.03) | 198.99 (1.05) | **204.14** (1.96) | 157.47 (2.01) | 139.06 (1.03) | 88.70 (1.01) | 183.06 (2.32) | 55.02 (1.07) |
| uniform | 157.50 (1.02) | **182.58** (1.18) | 163.08 (1.00) | 126.97 (1.01) | 110.13 (1.02) | 79.23 (1.03) | 178.03 (1.03) | 37.44 (1.08) |

Devastator, PHOLD:

| workload | layout | W 250 | W 500 | W 1,000 | W 2,000 | W 4,000 | W 8,000 |
|---|---|---|---|---|---|---|---|
| σ 2,000 | 16 × 7 | 140.58 (1.05) | 174.12 (1.10) | 187.43 (1.21) | **191.11** (2.63) | 167.10 (1.21) | 73.52 (2.38) |
| | 32 × 3 | 127.94 (1.28) | 138.88 (1.20) | 161.83 (1.14) | **192.77** (1.09) | 183.87 (1.25) | 84.23 (2.53) |
| uniform | 16 × 7 | 131.07 (1.17) | 147.04 (1.24) | 178.07 (1.06) | 155.93 (1.45) | **184.43** (1.25) | 85.60 (7.13) |
| | 32 × 3 | 91.69 (1.95) | 123.15 (1.20) | 156.77 (1.40) | 157.44 (1.03) | **159.41** (1.35) | 82.16 (1.28) |

Dragonfly (Charades WPs 512 for htram):

| arm | W 2,500 | W 5,000 | W 10,000 | W 20,000 | W 40,000 | W 80,000 | controller |
|---|---|---|---|---|---|---|---|
| Charades, htram | 56.72 (1.02) | 103.44 (1.06) | 140.37 (1.16) | **148.43** (1.03) | 80.33 (1.18) | – | 150.17 (1.07) |
| Charades, direct sends | 60.27 (1.03) | 106.46 (1.04) | 134.22 (1.06) | **138.60** (1.02) | 79.45 (1.22) | – | – |
| Devastator 16 × 7 | – | 135.83 (1.02) | 165.13 (1.04) | 183.53 (1.01) | **187.13** (1.27) | 148.99 (1.16) | – |
| Devastator 32 × 3 | – | 154.81 (1.02) | 171.85 (1.01) | 180.72 (1.06) | **181.52** (1.10) | 158.14 (1.16) | – |

ROSS (stock `pads27`, `--read-buffer=1`, under `mpiexec`; PHOLD batch 16, dragonfly batch 2, GVT interval 64):

| workload | optimistic, no window | optimistic, window 1 | optimistic, window 2 | other |
|---|---|---|---|---|
| σ 2,000 | 37.24 (1.36) | W 500: 39.16 (1.01) | W 2,000: **39.39** (1.03) | conservative: 36.59 (1.01) |
| uniform | 28.95 (1.07) | W 500: 30.91 (1.00) | W 2,000: **31.03** (1.36) | conservative: 29.97 (1.03) |
| dragonfly | 36.90 (1.02) | W 2,500: **53.76** (1.03) | W 5,000: 50.91 (1.02) | W 7,500: 38.68 (1.02) |

**Across engines** (each engine at its best layout and best fixed W; higher is better for Charades):

| workload | Charades, M ev/s | Devastator, M ev/s | Charades ÷ Devastator | Charades' controller ÷ Devastator | ROSS, M ev/s | Charades ÷ ROSS |
|---|---|---|---|---|---|---|
| σ 2,000 | 204.14 (W 400) | 192.77 (32 × 3, W 2,000); 16 × 7: 191.11 | 1.06 (16 × 7: 1.07) | 0.95 | 39.39 (W 2,000) | 5.18 |
| uniform | 182.58 (W 300) | 184.43 (16 × 7, W 4,000) | 0.99 | 0.97 | 31.03 (W 2,000) | 5.88 |
| dragonfly | 148.43 (htram, W 20,000) | 187.13 (16 × 7, W 40,000) | 0.79 | 0.80 | 53.76 (W 2,500) | 2.76 |

At 2 nodes on the other machines: Frontier 1.22 / 1.32 / 0.96 (§293); Stampede3 1.55 / 2.03 / 1.18 with Devastator at 2 × 23 (F1, F5), and an estimated 1.29 / 1.30 / 1.05 with Devastator at its best layout (§307).

**Findings:**
- **Noise.** 31 of the 73 cells spread above 1.10: 22 of Devastator's 34, 6 of Charades' 18 htram cells, 1 of its 7 direct-send cells, 2 of ROSS's 12.
  - Eleven runs fell below 0.80 of their cell's median. They hit all three engines and cluster in run order: runs 1–12 (the first minutes after the probe), 41, 77–108 (the first half of rep 2) and 151 (early in rep 3), of 219.
  - Devastator's cells are noisier throughout, as in part 1 (16 × 7: 1.11–1.23, §304), and most at its largest windows (uniform 16 × 7 W 8,000: 15.01 to 107.07).
  - A median of 3 survives one slow run per cell. It does not resolve differences of a few percent: on σ 2,000 and uniform, Charades and Devastator are level within this job's noise.
- **Charades' controller** settles near the best fixed W when the machine runs evenly: σ 2,000 mean W 409 and 379 in reps 2 and 3 (best fixed W 400), uniform 348–357 (best 300), dragonfly 14,490–14,849 (best 20,000). In rep 1's slow stretch it widened σ 2,000's window to a mean of 886 and ran at 84.74; the fixed W 400 run three runs later also ran at half rate (104.60).
- **Devastator 32 × 3 ÷ 16 × 7** (each at its best W): 1.009 on σ 2,000, 0.864 on uniform, 0.970 on dragonfly. Per worker, 32 × 3 is faster by 1.18× / 1.01× / 1.13×, but it has 96 workers per node against 112, and on uniform the per-worker gain stops.
- **Aggregation** (htram ÷ direct sends at W 400): 3.71 on σ 2,000 and 4.36 on uniform (Frontier at 2 nodes: 3.81 and 4.25, §293). On dragonfly 0.94–1.07 across W, 1.07 at the best W.
- **ROSS's dragonfly window binds downward on Anvil:** W 2,500 is its best (53.76), W 5,000 0.947 of it, W 7,500 and no window 0.72 and 0.69. On Frontier it was the other way: the best was at the top of the grid and the window stopped binding above 7,500 (§299).
- **Devastator's time outside the simulation:** 1.6–5.8 s per run (median 2.2 s; 102 runs).

**Predictions** (§306):
1. Counts: **right.** Devastator 32 × 3 adds 755,291,080 and 755,287,840 (24,576 LPs).
2. Charades' best fixed W: **right.** 400 on σ 2,000, 300 on uniform, 20,000 on dragonfly.
3. Controller at 0.93–1.03 of the best fixed W: **right** on uniform (0.975) and dragonfly (1.012), **wrong, narrowly,** on σ 2,000 (0.897; reps 2 and 3 at 0.894 and 0.964 of the same rep's W 400).
4. Devastator's best W at 16 × 7: **right** on σ 2,000 (2,000) and dragonfly (40,000), **wrong** on uniform (4,000, predicted 1,000–2,000; W 1,000 is at 0.966 of it).
5. 32 × 3 ÷ 16 × 7 at 0.90–1.20, with 16 × 7 kept on at least two workloads: **right** on the layout, **wrong** on uniform's ratio (0.864).
6. Charades ÷ Devastator: **right.** 1.06, 0.99 and 0.79, inside 0.90–1.15, 0.95–1.20 and 0.70–0.95.
7. Aggregation at 2–4 on PHOLD and 0.9–1.1 on dragonfly: **right** on σ 2,000 (3.71) and dragonfly (0.94–1.07), **wrong** on uniform (4.36, above the range).
8. ROSS: **right** that optimistic is best on PHOLD and conservative slower (0.929 and 0.966 of the best). **Wrong** on the window's effect on PHOLD (5.8% and 7.2%, predicted at most 5%) and on dragonfly (best at W 2,500, and the settings span 1.46×, predicted 5,000, 7,500 or none within 10%). Charades ÷ ROSS **right:** 5.18 and 5.88 on PHOLD (predicted 3–6), 2.76 on dragonfly (predicted 2–4).
9. Cost: **right.** 71.6 min and 305 SUs (predicted 60–90 min and 260–390).

**§306's rules applied for stage C:**
- **Devastator's layout: 16 × 7** (`p32w7`). Geometric mean 0.997 against 32 × 3's 0.943; on σ 2,000, 32 × 3 is ahead by 0.9%, inside the 2% that goes to 16 × 7. No Charades count run at 24,576 LPs is needed.
- **Window grids** (best fixed W and its two neighbours; Charades keeps its controller). No Charades or Devastator best is at a grid's edge, so no widening job:

  | engine | σ 2,000 | uniform | dragonfly |
  |---|---|---|---|
  | Charades | W 300, 400, 600 + controller | W 200, 300, 400 + controller | W 10,000, 20,000, 40,000 + controller |
  | Devastator 16 × 7 | W 1,000, 2,000, 4,000 | W 2,000, 4,000, 8,000 | W 20,000, 40,000, 80,000 |
  | ROSS | optimistic W 2,000 and conservative (0.929 of it) | optimistic W 2,000 and conservative (0.966) | W 2,500 and W 5,000 |
- **Charades' direct sends** run at the best fixed W (σ 2,000 W 400, uniform W 300, dragonfly W 20,000). Dragonfly stays on htram (htram ÷ direct sends 1.07 at W 20,000).

**Open for stage C's design:**
- **ROSS's dragonfly best is at its grid's edge** (W 2,500, the smallest window), and §306's rule calls for a follow-up job that widens the grid before stage C. A separate 2-node job for one ROSS cell costs a queue wait; adding W 1,250 as a third ROSS dragonfly arm inside stage C gives the same answer at every node count. I propose the second.
- **Noise.** Stage C should run 5 reps (as Frontier's Cp1) rather than 3, keep the probe and control runs, and flag cells above 1.10. On uniform, Devastator's best (W 4,000) is within noise of W 1,000 (0.966), and W 8,000 runs at 0.46 of it; the rule's grid (2,000 / 4,000 / 8,000) leaves W 1,000 out. A short pre-test at 1–16 nodes, as Frontier's Cpre16 (§300), would settle the grids where the best moves with node count.

### §312 · Stage C on Anvil: the series at 1–16 nodes (design, 2026-12-10; written before any runs)

> **Status: design, approved by Ritvik on 2026-12-10** ("write the scripts and submit build and Cpre"), **amended 2026-12-11** (placement, below); Ca and Cb wait until Cpre1 has been read. MACHINES.md section 9, stage C, at the settings of §304 and §311. Cpre's results: §316.
> - **Amended 2026-12-11, approved by Ritvik ("1a"):** Cpre (§316) showed that on Anvil `srun --relative=<i>` does not keep a step on the allocation's nodes i, i+1, …: the 2-node probe and 16 of the 8-node stream's 24 steps (both `--relative=1`) landed partly on the other streams' nodes. Each stream's Charades and Devastator steps now name its nodes, taken from the job's own node list, with `srun --nodelist` (as ROSS's `mpiexec -hosts` already did). This is an exception to the rule against `-w`/`--nodelist`, for Anvil only and only inside our own allocation; the job never requests nodes. `check_job_script.sh --step-nodelist` allows it on srun step lines and nowhere else. `stageC.sh` also checks every step's nodes with `sacct` after the first probe (a wrong placement stops the job) and at the end (a wrong placement fails the job), and gains a job `pre1`: Cpre's phase 1 and ROSS check again, without the 16-node probe (Cpre's reference, measured alone on all 16 nodes, stands) or phase 2 (also alone, stands). Checked on the Mac with the stubs (now recording each step's nodes for a stub `sacct`): pre, pre1, a and b pass the check (124, 99, 833 and 613 steps); a misplaced probe stops the job after a 30-s retry; a misplaced 4-node step fails it at the end. Cpre1 submitted 2026-12-11 13:43 EST as **22655261** (`wide`, 25 min; `stageC.sh` 4dc9a11b, `run_deva.sh` 9f558245 on Anvil).
> - **Scripts:** `scripts/anvil/stageC.sh pre|a|b`, from `scripts/frontier/stageC.sh` with `stageB2.sh`'s launch wrappers; `scripts/anvil/run_deva.sh` gained Frontier's `SRUN_EXTRA` (for `--relative`). The Devastator binaries are built by `build_stageA.sh deva` with `DEVA_LAYOUTS="16:7 64:7 128:7 256:7"`.
> - **Checked on the Mac:** the dry run's plan for every node count, and full runs of `pre`, `a` and `b` against stubs of `srun`, `mpiexec`, `ctl_sweep.sh` and Slurm's commands: placement (`--relative`, `-hosts`), one count per workload, node count and engine class, the probes, the ROSS check, and the stops for a wrong binding, a wrong count, a slow probe, a stall and the time guard. `check_job_script.sh` passes.
> - **Submitted 2026-12-10 at about 15:40 EST:** build **22643110** (`debug`, 1 node, 32 cores, `DEVA_LAYOUTS="16:7 64:7 128:7 256:7"`; `--test-only` projected 16:46) and Cpre **22643111** (`wide`, 16 nodes, 50 min, `--dependency=afterok:22643110`; projected 19:49; `wholenode` projected Dec 14). The dry run on Anvil planned 122 runs and the 16-node probe; its only warnings were the 8 Devastator binaries the build makes. Anvil's copies: `stageC.sh` c2691966, `run_deva.sh` ee9b1439, `env.sh` 108c9321, `ctl_sweep.sh` e808c58a, `build_stageA.sh` 7a568913.
> - **Corrected before any run (2026-12-10):** the time estimates. ROSS's own "Total Time" overstates its wall time: §311's rep 1 lasted 23.1 min, of which Charades' and Devastator's runs took 14.9, so its 12 ROSS runs took about 8.2 min, about 41 s each rather than 60–105 s.
> - **Settings from stage B:** Charades 8 × 15 per node (`+pemap 1-15,17-31,…,113-127 +lci_ndevices 15 +mempool_remote_free`), Devastator 16 × 7, ROSS 120 ranks per node under mvapich2's `mpiexec` on Charades' 120 cores; window grids from §311.

**What it answers** (MACHINES.md section 1): whether Charades' leads over Devastator and ROSS, and their growth with node count, hold on HDR InfiniBand. At 2 nodes Charades ÷ Devastator is 1.06 / 0.99 / 0.79 on σ 2,000 / uniform / dragonfly (§311); on Frontier it grew with node count on uniform (1.26 at 2 nodes, 1.80 at 16) and stayed flat on σ 2,000 (1.18–1.22) (§308). The comparison is Stampede3's F1 and F5 tables and Frontier's stage C, which do not change.

**Layout:** every job takes 16 nodes, the plan's size, on `wide` or `wholenode` (both allow 16), whichever `sbatch --test-only` projects to start first.
- **Phase 1:** streams of 8, 4, 2 and 1 nodes run side by side on nodes 1–15 (`srun --relative` for Charades and Devastator; `mpiexec -hosts` with the stream's nodes for ROSS). Node 0 is idle.
- **Phase 2:** 16 nodes alone.
- **Why:** F1's pattern, as on Frontier: one allocation covers every node count, and every cross-engine ratio comes from one allocation.
- **New at this size on Anvil:**
  - Charades has run on at most 2 nodes here (16 processes). At 16 nodes it runs 128 processes, each with 15 LCI devices.
  - ROSS has run only under a plain `mpiexec` over the whole allocation. With `-hosts`, several ROSS runs share the allocation, and Anvil confines each Slurm step to the cores it asked for (charm-notes `machines/anvil.md`, 2026-11-15). So the pre-test prints ROSS's core binding in each stream and compares its 2-node rate with §311's.

**Dragonfly shapes** for 120 PEs per node, by MACHINES.md section 7.4's criteria (h even, p = 4, 14.0–15.9 routers per PE, h/a 0.31–0.63, at most 2^20 LPs), each with the smallest imbalance (routers on the most-loaded PE ÷ the mean under the block map; lower is better):

| nodes | PEs | a | h | routers | routers per PE | h/a | most-loaded PE ÷ mean |
|---|---|---|---|---|---|---|---|
| 1 | 120 | 17 | 6 | 1,751 | 14.59 | 0.35 | 1.028 |
| 2 | 240 | 21 | 8 | 3,549 | 14.79 | 0.38 | 1.014 |
| 4 | 480 | 25 | 12 | 7,525 | 15.68 | 0.48 | 1.021 |
| 8 | 960 | 32 | 14 | 14,368 | 14.97 | 0.44 | 1.002 |
| 16 | 1,920 | 39 | 20 | 30,459 | 15.86 | 0.51 | 1.009 |

At 16 nodes 36 × 22 ties at 1.009; 39 × 20 is nearer the balanced h/a of 0.5. Stage B's shape (22 × 8, 16.2 routers per PE) was outside these criteria, so stage C's 2-node dragonfly count differs from §311's.

**Jobs** (estimates from §311's run times at 2 nodes; runs at 8 and 16 nodes assumed 1.3–1.8× longer; `wide` charges 128 SUs per node-hour):

| job | workloads | runs | estimate |
|---|---|---|---|
| build | Devastator `phold-gauss` and `dragonfly` at `p16w7`, `p64w7`, `p128w7` and `p256w7` (`p32w7` exists) | — | 1 node, 32 cores, on whichever of `debug`, `shared` and `highmem` starts first; about 10 min, under 10 SUs |
| Cpre | all five workloads, quarter-length runs: per workload Charades' controller, one fixed W and direct sends (none on lookahead 10), one Devastator W, one ROSS setting; a full-length ROSS check at 2 nodes; the 16-node probe after phase 1; phase 2 only if phase 1 and that probe passed | 1 rep | 15–35 min, 500–1,200 SUs |
| Ca | σ 2,000, uniform, dragonfly | 5 reps (ROSS 3) | 2.1–2.9 h, 4,300–5,900 SUs |
| Cb | σ 100, lookahead 10 σ 2,000 | 5 reps (ROSS 3) | 1.1–1.5 h, 2,300–3,100 SUs |

- **Total:** about 7,100–10,200 SUs, with 523 used so far: 7,600–10,700 of the 20,000 Anvil may use (plan: about 14,300, plus a reserve for one rerun). (Before the correction above: 8,700–12,300.)
- **Order:** build, then Cpre; Ca and Cb after Cpre has been read, together. Anvil is down 2027-01-08 to 01-15, so all of stage C should finish by about Dec 22.
- **ROSS takes about 40 % of a rep** at 2 nodes (about 41 s per run). It runs in reps 1–3 only, as on Frontier.

**Reps:** 5 for Charades and Devastator at every node count; ROSS 3. §311 had 31 of 73 cells spread above 1.10 at 3 reps, mostly Devastator's, with slow stretches that hit every engine; a median of 5 survives two slow runs. Engines and arms are interleaved per workload, in reverse order in even reps.

**Arms** (every rep and node count; 128 LPs per PE, worker or rank; 15 start events per LP; CLCG4):

| workload | Charades | Devastator W | ROSS (stock `pads27`, 1 read buffer) |
|---|---|---|---|
| σ 100 (`gauss:100:1000:100`, PP 2,048) | controller; W 200, 300, 400, 600; direct sends at W 300 | 500, 1,000, 2,000, 4,000 | optimistic; conservative |
| σ 2,000 (`gauss:100:1000:2000`, PP 512) | controller; W 300, 400, 600; direct sends at W 400 | 1,000, 2,000, 4,000 | optimistic W 2,000; conservative |
| uniform (`steady:100:1000:1.0`) | padded local 1: controller, W 200, 300, 400; PP 512 and WPs 512: controller, W 300; direct sends at W 300 | 1,000, 2,000, 4,000, 8,000 | optimistic W 2,000; conservative |
| lookahead 10 σ 2,000 (`gauss:10:200:2000`, end 512,000) | WPs 512: controller, W 25, 35, 50, 70, 100; PP 512: controller, W 50 | 100, 200, 400, 800 | optimistic; conservative |
| dragonfly (WPs 512, buckets of 1,000 ps, the shapes above) | controller; W 10,000, 20,000, 40,000; direct sends at W 20,000 | 20,000, 40,000, 80,000 | optimistic W 1,250, 2,500, 5,000 |

- **σ 2,000, uniform and dragonfly:** §311's grids by §306's rules, with two changes:
  - Devastator's uniform grid adds W 1,000, which ran at 0.966 of the best (W 4,000) at 2 nodes, inside the noise.
  - ROSS's dragonfly adds W 1,250, because its best (W 2,500) was the grid's lower edge (§311's proposal, in place of a separate job).
- **σ 100 and lookahead 10** were not calibrated on Anvil. Their grids are Frontier's (§297), centred on Stampede3's best values.
- **ROSS:** optimistic is batch 16 and GVT interval 64 on PHOLD, batch 2 on dragonfly; conservative is batch 16 and GVT interval 16. Anvil has one ROSS build, so its 1-node runs use the same arms.
- **Per rep and node count:** 33 Charades runs, 18 Devastator runs, 11 ROSS runs (Ca 19 / 10 / 7, Cb 14 / 8 / 4).
- **Each table cell** takes each engine's best arm, the median over reps. Charades' headline arm is its controller.
- **Charades' per-PE statistics files** go to node-local `/tmp` (`--chdir=/tmp`, as Frontier since §308): at 16 nodes a run writes 1,920 of them, and stage C would write about 600,000, against scratch's 1M-file quota.

**Caps:** Charades and Devastator 240 s. ROSS 3× its Cpre time scaled to the full end time, at least 600 s on PHOLD and 900 s on dragonfly. An arm that stalls in rep 1 is skipped after and reported.

**Probes:** every job starts with Charades σ 2,000, htram W 400:
- on nodes 1–2: stop below 180.8 M ev/s (0.90 of §304's 200.86; §311's probe ran at 200.96);
- on all 16 nodes: Cpre records the reference after phase 1 (Charades' first runs beyond 2 nodes here come in the smaller streams first), and Ca and Cb probe before phase 1 and stop below 0.90 of it.
- A slow probe stops the job with exit 0. Resubmit once; a second slow probe goes to Ritvik.

**Cpre passes if:**
- every run finishes;
- each workload and node count has one count in Charades and ROSS (PHOLD), one in Devastator (PHOLD, 112 workers per node), and one across all three engines (dragonfly);
- `Starting Reconverse with <N> process` appears once per Charades run with N = 8 × nodes, Devastator reports 16 × nodes processes and ROSS 120 × nodes ranks;
- ROSS's ranks on its first node are bound one per core on Charades' 120 cores, in every stream (checked on each stream's first ROSS run);
- a full-length ROSS run at 2 nodes (σ 2,000, optimistic W 2,000), side by side with the other streams, commits 944,120,483 and runs at 0.85–1.15 of §311's 39.39 M ev/s (33.5–45.3);
- the 16-node probe is recorded.

A failed run, a wrong count or a wrong binding stops the job with exit 1; a slow probe stops it with exit 0.
It also times every engine at every node count, which sets ROSS's caps and checks the estimates. If Ca's projected length exceeds 4 h, dragonfly moves to a job of its own, and the change is recorded here.

**Running rules** (as Frontier's): a time guard starts no new rep unless 1.3 × the longest rep so far plus 5 min remains; a wrong count or a failed run (not a stall) stops the job; no diagnostics in any run.

**Results:** one section per job. The tables follow `RESULTS.md`'s, with Frontier's and Stampede3's values beside them: Charades ÷ Devastator and Charades ÷ ROSS at 1 / 2 / 4 / 8 / 16 nodes; per-node rate from 1 to 16 nodes for each engine; the controller ÷ Charades' best fixed W; htram ÷ direct sends.

**Predictions** (every ratio is Charades ÷ other, or htram ÷ direct sends; higher is better for Charades):
1. **Counts:** one per workload and node count, as in Cpre's pass rule, in every run.
2. **Charades ÷ Devastator grows with node count on uniform and dragonfly:** from 0.99 and 0.79 at 2 nodes (§311) to 1.25–1.70 and 1.00–1.40 at 16 nodes. Frontier's uniform grew 1.43× from 2 to 16 nodes (§308); Stampede3's dragonfly 1.73× (F5a).
3. **On σ 2,000 it stays flat:** within ±0.15 of 1.06 at every count from 2 to 16 nodes, as on Frontier (1.18–1.22). On σ 100 and lookahead 10 σ 2,000 it is 0.85–1.20 at every count.
4. **Charades' controller** runs at 0.88–1.03 of its best fixed W in every PHOLD cell (§311: 0.897 on σ 2,000) and 0.93–1.07 on dragonfly.
5. **htram ÷ direct sends** is at least 2.0 on σ 2,000 and uniform at every count from 2 nodes on (§311: 3.71 and 4.36), and 0.9–1.3 on dragonfly.
6. **Per-node rate from 1 to 16 nodes,** Charades: 0.70–0.95 on σ 100, σ 2,000 and lookahead 10 σ 2,000; 0.40–0.75 on uniform; 0.45–0.85 on dragonfly. Devastator's is lower than Charades' on uniform and dragonfly. Frontier at 16 nodes: Charades 0.90 and 0.69, Devastator 0.85 and 0.45 on σ 2,000 and uniform.
7. **Charades ÷ ROSS:** 3–8 on PHOLD and 2–5 on dragonfly at every count from 2 nodes (§311 at 2 nodes: 5.18, 5.88, 2.76); 1.5–5 at 1 node. ROSS's best dragonfly window is W 1,250 or 2,500 at every count.
8. **Noise:** 25–45 % of the cells spread above 1.10 (5 reps), most of them Devastator's; dropping any one rep moves a cell's median by at most 3 %.
9. **Cost:** Cpre 500–1,200 SUs; Ca 4,300–5,900; Cb 2,300–3,100 (corrected before any run, as above; first written as 700–1,200, 5,300–7,400 and 2,700–3,700).

**Decision rules:**
- **Cpre fails:** diagnose and report to Ritvik before any timing job.
- **ROSS's placement fails** (wrong binding, or its 2-node rate outside 0.85–1.15 of §311's): ROSS's streams run one at a time on the allocation's first nodes after the side-by-side phase, and the change is recorded here before Ca and Cb.
- **A best fixed W at a grid edge** on σ 100 or lookahead 10 is reported as such; a widening job runs only if Ritvik asks (the controller is the headline arm, and the grid only checks it). On σ 2,000, uniform and dragonfly, an edge at 8 or 16 nodes is also reported.
- **Charades' dragonfly setting** stays htram unless direct sends beat it by more than 2 % at its best W in most node counts.

### §314 · Stage C on Frontier, Cp2, Cd and Cd64, and stage C's final tables: Charades ÷ Devastator is 1.32–1.39 on σ 100, level on lookahead 10 σ 2,000 (0.96–1.03) and grows on dragonfly (0.86 → 2.05); Charades ÷ ROSS is 40–65 from 2 nodes on σ 100 and dragonfly and 11–13 on lookahead 10; all 1,254 runs finish with one count per cell; stage C took 364.46 node-hours (2026-12-10; batch jobs 6143727, 6143728 and 6143729, 64 nodes each)

> **Status: current.** These are §297's last three timing jobs: Cp2 (σ 100 and lookahead 10 σ 2,000), Cd (dragonfly at 1–32 nodes) and Cd64 (dragonfly at 64 nodes). With Cp1 (§308) they complete stage C on Frontier. The final tables below put Stampede3's values (`RESULTS.md`, F1 and F5) beside Frontier's.
> - **Data:** `jobs/charades-data/frontier/6143727/`, `6143728/` and `6143729/`. Each holds the log, `results.txt`, `probes.txt` and `summary.txt` (`stageC_summary.py`). `jobs/charades-data/frontier/stageC_all_summary.txt` is the summary over all four timing jobs, Cp1 included.
> - **What ran:** `scripts/frontier/stageC.sh p2`, `d` and `d64` at 45bd274. That is §301's changes plus Charades under `srun --chdir=/tmp` (§308). Cp2 and Cd started together; Cd64 waited for Cd (`afterok`):
>   - Cp2: 16:50:47–18:13:07, 1 h 22 min 20 s, 87.82 node-hours; frontier[00173,00301,00423,00553,00681,00806,00934,01061,01188,01314,01442,01570,01700,01826,01956,02085,02212,02339,02468,02596,02724,02851,02979,03106,03234,03363,03490,03618,03746,03877,04002,04130,04256,04387,04527,04633,04761,04889,05021,05149,05275,05401,05527,05655,05783,05912,06041,06168,06297,06427,06554,06681,06808,06934,07065,07192,07321,07452,07578,07709,07845,07971,08098,08238].
>   - Cd: 16:50:48–17:40:26, 49 min 38 s, 52.94 node-hours; frontier[00174,00302,00424,00554,00682,00807,00935,01062,01189,01315,01443,01571,01701,01827,01957,02086,02213,02340,02469,02597,02725,02852,02980,03107,03235,03364,03491,03619,03747,03878,04003,04131,04257,04388,04528,04634,04762,04890,05022,05152,05276,05402,05528,05656,05784,05913,06042,06170,06298,06428,06555,06682,06809,06935,07066,07193,07322,07453,07579,07710,07846,07975,08099,08244].
>   - Cd64: 18:21:23–19:16:52, 55 min 29 s, 59.18 node-hours; frontier[00966,01090,01245,01375,01500,01629,01759,01886,02013,02143,02274,02398,02527,02655,02784,02912,03038,03166,03294,03422,03550,03677,03804,03935,04059,04158,04285,04414,04542,04669,04797,04925,05053,05181,05337,05466,05593,05723,05850,05976,06104,06232,06360,06488,06617,06746,06872,07005,07127,07255,07383,07512,07643,07770,07894,08021,08149,08269,08381,08509,08768,08918,09043,09172].

**Probes** (M ev/s; Charades σ 2,000, htram W 400):

| job | nodes 1–2 (stop below 96.4) | all 64 nodes (stop below 2,652.7) | ÷ Cpre's 64-node reference (2,947.44) |
|---|---|---|---|
| Cp2 | 106.47 | 2,957.21 | 1.003 |
| Cd | 107.60 | 2,957.94 | 1.004 |
| Cd64 | 105.46 | 2,942.74 | 0.998 |

**Correctness:**
- 1,254 runs, all ok. None stalled, no arm was skipped, nothing stopped a job, and the time guard never fired.
  - Cp2: 883 runs (Charades 490, Devastator 315, ROSS 78).
  - Cd: 318 (180, 120, 18).
  - Cd64: 53 (30, 20, 3).
  - Each job ran its dry run's whole list. Cp2: 7 streams × 124 runs, plus 15 more ROSS runs at 1 node. Cd: 6 × 53.
- Every Charades run started once with 8 × nodes processes. The script marks any other banner as a failure.
- Each workload and node count committed one count across all three engines, every arm and every rep:

| workload | 1 node | 2 nodes | 4 nodes | 8 nodes | 16 nodes | 32 nodes | 64 nodes |
|---|---|---|---|---|---|---|---|
| σ 100 | 220,284,834 | 440,562,022 | 881,169,555 | 1,762,413,822 | 3,524,812,135 | 7,049,649,966 | 14,099,209,416 |
| lookahead 10 σ 2,000 | 275,914,643 | 551,831,244 | 1,103,700,084 | 2,207,490,051 | 4,414,950,993 | 8,829,883,548 | 17,659,738,132 |
| dragonfly | 486,117,423 | 982,861,907 | 2,004,309,447 | 3,930,462,687 | 7,460,637,867 | 16,228,295,100 | 32,440,999,155 |

- Against Cpre's quarter-length counts (§301), the full-length counts are:
  - σ 100: 3.9996–4.0006×;
  - lookahead 10: 3.9993–4.0002×;
  - dragonfly: 3.8837–3.8844× at every node count. A quarter of dragonfly's end time does not hold a quarter of its events.
- The 2-node dragonfly count equals stage B's (§293).
- **Per-PE files:** §308's change works. The three jobs wrote 17,705 files on Lustre and none is a `gvt_*.out`. The last step's cleanup of every node's /tmp reported no failure.

**Rates** (M ev/s, the median over reps of each engine's best arm; higher is better). Charades runs its controller:
- σ 100: PP 2,048.
- Lookahead 10: WPs 512 or PP 512, whichever is faster. The two are within 0.4% of each other in every cell.
- Dragonfly: WPs 512.

| | 1 node | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| σ 100, Charades | 75.8 | 150.6 | 292.6 | 600.5 | 1,169.6 | 2,314.0 | 4,510.4 |
| σ 100, Devastator | 57.3 | 111.8 | 214.0 | 431.2 | 844.9 | 1,688.8 | 3,302.5 |
| σ 100, ROSS | 35.2 | 3.10 | 5.65 | 10.4 | 19.6 | 36.7 | 69.5 |
| σ 100, Charades ÷ Devastator | 1.32 | 1.35 | 1.37 | 1.39 | 1.38 | 1.37 | 1.37 |
| σ 100, Charades ÷ ROSS | 2.15 | 48.6 | 51.8 | 57.8 | 59.6 | 63.0 | 64.9 |
| σ 100, controller ÷ best fixed W | 0.96 | 0.95 | 0.96 | 0.96 | 0.99 | 1.00 | 0.97 |
| lookahead 10, Charades | 49.2 | 93.6 | 179.7 | 359.8 | 704.3 | 1,365.5 | 2,618.3 |
| lookahead 10, Devastator | 51.2 | 95.0 | 181.3 | 354.0 | 683.5 | 1,336.3 | 2,619.0 |
| lookahead 10, ROSS | 22.7 | 8.81 | 16.3 | 31.0 | 57.9 | 109.3 | 207.5 |
| lookahead 10, Charades ÷ Devastator | 0.96 | 0.99 | 0.99 | 1.02 | 1.03 | 1.02 | 1.00 |
| lookahead 10, Charades ÷ ROSS | 2.17 | 10.6 | 11.0 | 11.6 | 12.2 | 12.5 | 12.6 |
| lookahead 10, controller ÷ best fixed W | 0.98 | 0.99 | 1.00 | 0.96 | 0.97 | 0.98 | 1.00 |
| dragonfly, Charades | 53.7 | 98.2 | 184.3 | 344.7 | 616.9 | 1,196.8 | 2,251.6 |
| dragonfly, Devastator | 62.3 | 95.7 | 137.9 | 206.9 | 318.8 | 581.4 | 1,095.7 |
| dragonfly, ROSS | 30.1 | 2.20 | 4.42 | 7.84 | 15.1 | 29.7 | 52.6 |
| dragonfly, Charades ÷ Devastator | 0.86 | 1.03 | 1.34 | 1.67 | 1.93 | 2.06 | 2.05 |
| dragonfly, Charades ÷ ROSS | 1.78 | 44.6 | 41.7 | 44.0 | 40.9 | 40.4 | 42.8 |
| dragonfly, controller ÷ best fixed W | 1.03 | 1.06 | 1.06 | 1.03 | 1.01 | 0.98 | 0.95 |

**Per-node rate, 1 to 64 nodes:**
- σ 100: Charades 0.93, Devastator 0.90, ROSS 0.03.
- Lookahead 10: 0.83, 0.80, 0.14.
- Dragonfly: 0.66, 0.27, 0.03. Devastator keeps 0.77 at 2 nodes and 0.29 at 32.

**Reps agree.**
- Across all 264 arms with more than one rep, the median spread, (max − min) ÷ median, is 0.5%.
- For each engine's headline arm it is 0.1–2.4%. The largest is Charades' dragonfly controller at 64 nodes.
- Three arms spread above 5%, none of them a headline arm: Devastator σ 100 W 2,000 at 8 nodes (6.0%) and W 4,000 at 64 (5.5%), and Charades lookahead 10 W 100 at 4 nodes (5.0%).

**Other observations:**
- **On lookahead 10, Charades and Devastator are level.** Charades' controller runs at 0.96–1.03 of Devastator's best.
  - Devastator's lead at 2 and 4 nodes (1.5% and 0.9%) is real: all five of its reps are above all five of Charades'.
  - At 64 nodes the reps overlap: 2,606.1–2,622.6 for Charades against 2,615.7–2,623.5 for Devastator.
  - At 1 node Devastator leads by 4% (W 200: 51.25 against 49.20).
  - Charades' best fixed W runs 1.04–1.06× Devastator at 8–32 nodes.
  - On Stampede3 Charades led by 1.27–1.55. The gap opens at 1 node (0.96 here against 1.27), so it is not the network.
  - Per node, the two engines scale alike here (0.83 and 0.80 from 1 to 64). On Stampede3 Devastator kept only 0.70.
- **On σ 100, Charades' lead is larger than on Stampede3:** 1.32–1.39 against 1.21–1.26, and flat from 4 nodes.
  - Devastator's best W at 1–4 nodes is 250, the grid's bottom, at 1.02–1.04× W 500. A smaller W might gain a few percent there.
- **ROSS on σ 100** runs only its conservative arm from 2 nodes on (optimistic thrashed in Cpre16, §300).
  - It keeps 0.03–0.04 of its one-node per-node rate.
  - From 2 nodes its full-length runs take 9.1–9.7× as long as its quarter-length ones, against 4× projected: its rate falls as a run goes on. At 2 nodes it ran 7.04 M ev/s in Cpre's quarter-length run and 3.10 here.
- **ROSS on lookahead 10:** ROSS-early optimistic is ROSS's best arm from 2 nodes, at 1.4–2.1× its conservative.
- **Dragonfly:**
  - **Charades ÷ Devastator** grows from 1.03 at 2 nodes to 2.06 at 32 and holds at 64 (2.05).
    - Devastator leads at 1 node (Charades ÷ Devastator 0.86).
    - Devastator's per-node rate falls to 0.29 by 32 nodes. From 32 to 64 nodes both engines keep 0.94.
  - **The controller** runs at 1.01–1.06 of the best fixed W at 1–16 nodes, and at 0.98 and 0.95 at 32 and 64 nodes, where W 20,000 is best. Its mean W rises from about 14,100 at 1 node to about 19,100 at 64.
  - **htram ÷ direct sends** at W 10,000 falls from 1.24 at 1 node to 0.97 at 64.
    - htram at its best W (W 20,000 from 4 nodes on) is 1.21–1.36× direct sends.
    - The controller is 1.28–1.37× direct sends.
  - **Devastator's best W** is 20,000 at 1–16 nodes and 10,000 at 32 and 64. Its added W 5,000 (§301) is never best.
  - **ROSS:**
    - It ran stock ROSS at W 20,000, the only setting left after §301's drop, so that is also Cd64's setting (Cd's 32-node choice).
    - It keeps 0.03–0.04 of its one-node per-node rate from 2 nodes on.
    - From 2 nodes its full-length runs take 1.9–2.8× as long as Cpre's quarter-length ones (2.9× projected). This is why Cd and Cd64 finished 16–18 min under their projections.
- **Best fixed windows at a grid edge** are reported, not widened (§297's rule):
  - Charades σ 100: W 600, the grid's top, at 32 and 64 nodes (1.08× and 1.22× W 400). The controller's mean W reaches 600 at 64 nodes, where it runs at 0.97 of W 600.
  - Charades lookahead 10: W 100, the top, at 64 nodes (1.02× W 70). The controller (mean W about 89) runs at 1.00 of it.
  - Devastator σ 100: W 250, the bottom, at 1–4 nodes (above).
  - Dragonfly's grids and Devastator's lookahead 10 grid have their best W inside.

**Stage C's final tables.** Frontier's values are from Cp1 (§308) and these jobs, medians of 5 reps (ROSS 3). Stampede3's are from `RESULTS.md`'s F1 and F5 tables, which do not change: medians of 3 reps at 1–16 nodes and 5 at 32–64. Each engine is at its best arm, and Charades runs its controller. Every ratio is Charades ÷ the other engine, or htram ÷ direct sends; higher is better for Charades.

Charades ÷ Devastator at 1 / 2 / 4 / 8 / 16 / 32 / 64 nodes:

| workload | Frontier | Stampede3 |
|---|---|---|
| σ 100 | 1.32 / 1.35 / 1.37 / 1.39 / 1.38 / 1.37 / 1.37 | 1.26 / 1.23 / 1.21 / 1.22 / 1.25 / 1.26 / 1.21 |
| σ 2,000 | 1.15 / 1.18 / 1.18 / 1.20 / 1.22 / 1.21 / 1.16 | 1.44 / 1.55 / 1.52 / 1.58 / 1.63 / 1.66 / 1.70 |
| uniform | 1.18 / 1.26 / 1.29 / 1.44 / 1.80 / 2.20 / 2.41 | 1.57 / 2.03 / 2.25 / 1.99 / 2.36 / 2.01 / 3.00 |
| lookahead 10, σ 2,000 | 0.96 / 0.99 / 0.99 / 1.02 / 1.03 / 1.02 / 1.00 | 1.27 / 1.41 / 1.38 / 1.46 / 1.49 / 1.51 / 1.55 |
| dragonfly | 0.86 / 1.03 / 1.34 / 1.67 / 1.93 / 2.06 / 2.05 | 1.08 / 1.18 / 1.46 / 1.69 / 2.04 / 2.17 / 2.82 |

Charades ÷ ROSS at 1 / 2 / 4 / 8 / 16 / 32 / 64 nodes (Stampede3's PHOLD rows give only the range over 1–64 nodes):

| workload | Frontier | Stampede3 |
|---|---|---|
| σ 100 | 2.15 / 48.6 / 51.8 / 57.8 / 59.6 / 63.0 / 64.9 | 2.73–4.59 |
| σ 2,000 | 2.38 / 14.8 / 15.2 / 16.3 / 16.7 / 17.4 / 17.3 | 4.60–6.46 |
| uniform | 2.48 / 9.03 / 6.63 / 5.48 / 4.72 / 3.85 / 2.94 | 3.87–5.95 |
| lookahead 10, σ 2,000 | 2.17 / 10.6 / 11.0 / 11.6 / 12.2 / 12.5 / 12.6 | 4.21–5.66 |
| dragonfly | 1.78 / 44.6 / 41.7 / 44.0 / 40.9 / 40.4 / 42.8 | 3.11 / 2.93 / 3.04 / 3.14 / 3.03 / 3.05 / 3.87 |

(σ 2,000 at 8 nodes is 16.25. §308 rounded it to 16.2.)

Per-node rate from 1 to 64 nodes, Charades / Devastator / ROSS (1.0 is perfect):

| workload | Frontier | Stampede3 |
|---|---|---|
| σ 100 | 0.93 / 0.90 / 0.03 | 0.87 / 0.91 / 0.52 |
| σ 2,000 | 0.82 / 0.81 / 0.11 | 0.85 / 0.72 / 0.60 |
| uniform | 0.44 / 0.21 / 0.37 | 0.50 / 0.26 / 0.49 |
| lookahead 10, σ 2,000 | 0.83 / 0.80 / 0.14 | 0.86 / 0.70 / 0.64 |
| dragonfly | 0.66 / 0.27 / 0.03 | 0.55 / 0.21 / 0.44 |

The controller ÷ Charades' best fixed W, over 1–64 nodes:
- Frontier: σ 100 0.95–1.00, σ 2,000 0.96–1.04, uniform 0.95–1.00, lookahead 10 0.96–1.00, dragonfly 0.95–1.06.
- Stampede3: on PHOLD 0.930–1.032 at 1–16 nodes, 0.94–0.98 at 32 and 0.934–0.979 at 64. On dragonfly up to 1.063 (F5), 0.98 at 32 nodes and 0.965 at 64.

htram ÷ direct sends at the same W, from 1 to 64 nodes:
- Frontier:
  - σ 100: 2.03–2.05 at 1–4 nodes, then falling to 1.34 (W 300).
  - σ 2,000: falls from 4.40 to 3.01 (W 300).
  - uniform: 4.80–4.86 at 1–2 nodes, then falling to 2.22 (W 300; padded local 1 from 2 nodes).
  - dragonfly: falls from 1.24 to 0.97 (W 10,000). With htram at its best W it is 1.21–1.36.
- Stampede3: 1.85–3.31 on PHOLD (§297). On dragonfly 1.17 at 32 nodes (htram W 20,000 against direct sends at 10,000) and 1.12 at 64 (W 15,000 against 20,000).

**What the tables say:**
- **Charades leads Devastator** at every node count from 2 on in four of the five workloads.
  - Its lead grows with node count on uniform (1.26 → 2.41) and dragonfly (1.03 → 2.05), as on Stampede3.
  - It is flat on σ 2,000 (1.15–1.22, where Stampede3 rose from 1.44 to 1.70) and on σ 100 (1.32–1.39).
  - Lookahead 10 is the exception: there the two are level (0.96–1.03).
- **At 64 nodes** the lead is smaller than Stampede3's on σ 2,000, uniform, lookahead 10 and dragonfly, and larger on σ 100. On PHOLD the differences already show at 1 node (Frontier 0.96–1.32, Stampede3 1.26–1.57), so part of them comes from the node, not the network.
- **Charades ÷ ROSS** from 2 nodes is 10.6–64.9 on σ 100, σ 2,000, lookahead 10 and dragonfly, against 2.73–6.46 on Stampede3.
  - The reason is that ROSS keeps only 0.03–0.37 of its one-node per-node rate on Slingshot, against 0.44–0.64 on Stampede3, even after §289's transport fixes.
  - On uniform it falls from 9.03 at 2 nodes to 2.94 at 64, because ROSS's per-node rate recovers with node count there.
  - At 1 node, where no network is used, it is 1.78–2.48. On Stampede3 at 1 node it was 2.73–4.89 on PHOLD and 3.11 on dragonfly.
- **Charades scales best of the three** from 1 to 64 nodes on all five workloads. On Stampede3 it did on three of these five: Devastator was best on σ 100, and on uniform Charades and ROSS were level.
- **The controller** is within 0.95–1.06 of the best fixed W in all 35 cells (Stampede3: 0.930–1.063).

**Against §297's predictions** (all of stage C):
- **1 holds.** Every workload and node count has one count, in all 2,112 finished timing runs and in Cpre16 and Cpre. The 2,113th timing run is §308's Lustre stall.
- **2 holds on uniform and dragonfly**, wrong on σ 2,000 and narrowly wrong on σ 100.
  - Uniform rose 1.26 → 2.41 and dragonfly 1.03 → 2.05.
  - σ 2,000 stayed flat (1.18 → 1.16).
  - σ 100 leaves 1.0–1.35 at 4–64 nodes, by at most 0.04 (1.37–1.39, Charades ahead).
- **3 holds on four of the five workloads.** At 64 nodes σ 2,000, uniform, lookahead 10 and dragonfly are at 1.16, 2.41, 1.00 and 2.05, against Stampede3's 1.70, 3.00, 1.55 and 2.82. σ 100 misses by 0.01: 1.37, against Stampede3's 1.21 ± 0.15.
- **4 holds on σ 100, σ 2,000, uniform and dragonfly.** On dragonfly Charades leads from 2 nodes. Wrong on lookahead 10: Devastator leads by 1.5% and 0.9% at 2 and 4 nodes, and the two are level at 64.
- **5 holds in 34 of 35 cells.** The one outside is σ 2,000 at 32 nodes, at 1.04 (Charades ahead; §308).
- **6 holds on σ 2,000 and uniform, and on dragonfly up to 32 nodes.**
  - σ 2,000: 3.01–4.21 from 2 nodes.
  - uniform with padded local 1: 2.22–4.86.
  - dragonfly: 1.06–1.24 at 1–32 nodes, but 0.97 at 64 (at W 10,000).
- **7 holds.** σ 100, σ 2,000 and lookahead 10 are at 0.93, 0.82 and 0.83, within 0.70–0.95. Uniform is 0.44, within 0.35–0.65, and dragonfly 0.66, within 0.40–0.80.
- **8 holds.** On σ 2,000 ROSS's per-node rate falls to 0.15 at 2 nodes, the range's bottom. On every workload the step from 1 to 2 nodes is ROSS's largest drop.
- **9 holds except on uniform from 4 nodes and on dragonfly at 1 node.**
  - From 2 nodes: 10.6–64.9 on σ 100, σ 2,000 and lookahead 10, and 40.4–44.6 on dragonfly.
  - At 1 node on PHOLD: 2.15–2.48.
  - Wrong on uniform from 4 nodes (6.63 → 2.94) and on dragonfly at 1 node (1.78).
- **10: half.** Stock ROSS conservative is ROSS's best 1-node arm on all four PHOLD workloads. Its margin over ROSS-early's best depends on which arms ROSS-early ran:
  - σ 100 and lookahead 10, where ROSS-early also runs conservative: 1.10 and 1.09, inside 5–15%.
  - σ 2,000 and uniform, where ROSS-early runs only optimistic: 1.32.
- **11 holds.** Stage C took 364.46 node-hours: build 0.03, Cpre16 8.80, Cpre 45.30, Cp1 110.38, the smoke test 0.01, Cp2 87.82, Cd 52.94 and Cd64 59.18.

**Time:**
- **Cp2:** phase 1 took 38 min 56 s and phase 2 42 min 57 s, against 80 min projected for the whole job. Its 64-node reps took up to 713 s.
- **Cd:** phase 1 took 49 min 16 s (66 min projected). Its longest rep was 817 s, at 32 nodes.
- **Cd64:** phase 2 took 55 min 9 s (73 min projected). Its longest rep was 912 s.
- **ROSS stayed well within its caps:** at most 203 s on σ 100 and 178 s on lookahead 10 (caps 600–720 s), and 617 s on dragonfly (cap 2,820 s at 64 nodes).
- **Charades and Devastator** took at most 38 s (cap 240 s).
- **Frontier's total** for this work is now 372.65 of 2,000 node-hours.

**Stage C on Frontier is done.**
- **Grid edges:** Ritvik decided on 2026-12-11 not to widen any grid. The three edges above stay as reported: Charades σ 100 W 600 at 32–64 nodes, Devastator σ 100 W 250 at 1–4, Charades lookahead 10 W 100 at 64.
- **Still open, for Ritvik:** how the Frontier table goes into the paper (PAPER.md item 8).

### §315 · Stage C on Frontier at 128 and 256 nodes: each engine's headline arms, one node count per job (design, 2026-12-11; written before any runs)

> **Status: design.** Ritvik asked on 2026-12-11 whether Frontier could run past 64 nodes, then approved this plan ("write the design and then submit the jobs"). The jobs go in the order below, each submitted only after the one before it has been read and has passed.
> - **Scripts:** `scripts/frontier/stageC.sh x2|x128pre|x128|x256pre|x256`. These are new modes of stage C's script: the same run functions, checks, probes, time guard and stops. `scripts/frontier/build_stageC.sh "1024:7 2048:7"` builds the Devastator binaries. `jobs/charades-data/frontier/stageX_project.py` turns each pre-test into ROSS caps and a job length.
> - **Not the paper's main check:** Stampede3 has no runs past 64 nodes, so these columns compare the three engines on Frontier only. They extend §314's tables; they do not change them.

**What it answers:** whether §314's results hold past 64 nodes on Slingshot:
- Charades' leads over Devastator (flat on σ 2,000 and σ 100, level on lookahead 10, growing on uniform and dragonfly);
- its lead over ROSS, which falls with node count on uniform (2.94 at 64 nodes);
- each engine's per-node rate.

**Why 256 is the top** (§314's reply to Ritvik):
- **The paper's LCI** (ca88ce2c) writes one PMI key per pair of processes, so P processes need about P² keys.
  - 128 nodes is 1,024 processes, so this design sets `PMI_MAX_KVS_ENTRIES` to 2 × P² (2.1 M).
  - 256 nodes is 2,048 processes: 8.4 M keys. ACIC ran 8.4 M at 2,048 processes on this LCI (`charm_graph_code` design notes, job 6050195).
  - 512 nodes (4,096 processes) overflows Cray PMI's 32-bit exchange buffer. Only a newer LCI fixes that, and it is not the paper's.
- **LCI's start also grows with P².** It takes about 4.4 s per Charades run at 64 nodes (stage C's logs). ACIC measured 15–18 s at 1,024 processes and 104–113 s at 2,048. This start is outside each run's measured time and costs only node-hours. It is the reason for the lean arm list below.

**Jobs** (in this order; the estimates scale stage C's 64-node runs by the per-node rates measured from 32 to 64 nodes, and add the start costs above):

| job | what | nodes | time limit | estimate |
|---|---|---|---|---|
| build | Devastator `phold-gauss` and `dragonfly` at p1024w7 and p2048w7 (`debug`) | 1 | 0:30 | 3 min, 0.05 node-hours |
| x2 | smoke test of the new code paths at 2 nodes: every arm once at quarter length, its own 2-node probe, and a check that a step sees the raised `PMI_MAX_KVS_ENTRIES` (`debug`) | 2 | 0:30 | 7 min, 0.25 |
| x128pre | every arm once at quarter length; records the 128-node probe reference | 128 | 0:45 | 17 min, ~36 |
| x128 | full length, 3 reps (ROSS 3) | 128 | 2:30 | ~90 min, ~190 |
| x256pre | as x128pre at 256 nodes | 256 | 1:00 | ~29 min, ~125 |
| x256 | full length, 3 reps (ROSS 3) | 256 | 3:00 | ~115 min, ~500 |

- **Total:** about 850 node-hours (700–1,100). Frontier has used 372.65 of its 2,000.
- **If every job ran to its time limit,** the total would be 1,441.5 node-hours and Frontier's 1,814. That is still under the cap, and the time guard stops jobs short of their limits.
- **Time limits** are inside OLCF's bins (2024 policy: 92–183 nodes up to 6 h, 184–1,881 nodes up to 12 h). Charging is by use.
- **Order:**
  - build and x2 first;
  - then x128pre;
  - after it is read: x128 and x256pre together (x256pre uses the code path x128pre will have checked);
  - after x256pre is read: x256.
  - Each timing job needs its probe reference and ROSS caps from its pre-test, and stops without them.

**Arms** (every rep; only each engine's headline arms, so every Charades run's start counts):

| workload | Charades | Devastator W | ROSS |
|---|---|---|---|
| σ 2,000 | controller (PP 512); W 600 | 2,000; 4,000 | optimistic |
| uniform | controller (padded local 1); W 600 (padded local 1) | 1,000; 2,000 | optimistic |
| σ 100 | controller (PP 2,048); W 600 | 500; 1,000 | conservative |
| lookahead 10 σ 2,000 | controller (WPs 512); W 100 (WPs 512) | 400; 800 | optimistic |
| dragonfly | controller (WPs 512); W 20,000 | 10,000; 20,000 | stock W 20,000, at 128 nodes only |

- **Charades:** its controller at the htram setting that led at 64 nodes, and the best fixed W at 64 nodes (§308, §314). The controller ÷ that W stands in for "÷ best fixed W". The grids are not re-run or widened (Ritvik, 2026-12-11).
- **Devastator:** its best W at 64 nodes and the runner-up there.
- **ROSS:** its 64-node arm. Its dragonfly model refuses 2^20 LPs or more (`dragonfly.main.c:836`, the tie-break priority). 256 nodes at stage C's 14.0–15.9 routers per PE needs 1.92 M LPs, so ROSS runs no dragonfly at 256 nodes.
- **Dropped: htram ÷ direct sends.** It would need two more Charades runs per workload, each with the full start, and stage C has measured it at 1–64 nodes. (The reply that proposed this plan said the headline arms give every ratio in §314's tables; this one is the exception.)
- **Per rep:** 10 Charades, 10 Devastator and 5 ROSS runs (4 at 256 nodes). Engines are interleaved per workload, and the order is reversed in even reps.

**Settings** (otherwise stage C's: 8 × 7 per node, default NIC, LCI pool 16,384, 128 LPs per PE, 15 start events per LP, CLCG4, ROSS per §289's option (b) with software matching):
- **`PMI_MAX_KVS_ENTRIES`** = 2 × (8 × nodes)² for Charades above 64 nodes (300,000 at and below 64, unchanged). `env.sh` now keeps a value set before it. Devastator (GASNet, P keys) and ROSS (cray-mpich) keep their own settings.
- **Charades and Devastator cap:** 480 s (240 in stage C), to cover LCI's start at 2,048 processes.
- **ROSS caps:** 600 s on PHOLD and 900 s on dragonfly in the pre-tests (projected under 400 s). In the timing jobs, 3 × the projection from the pre-test (`stageX_project.py`), with the same floors, appended to `scripts/frontier/stageC_caps.txt`.
- **Dragonfly shapes** (MACHINES.md section 7.4's criteria: h even, p = 4, 14.0–15.9 routers per PE, h/a 0.31–0.63, the least imbalance under the block map):

  | nodes | PEs | a | h | groups | routers | routers per PE | h/a | most-loaded PE ÷ mean | LPs |
  |---|---|---|---|---|---|---|---|---|---|
  | 128 | 7,168 | 56 | 34 | 1,905 | 106,680 | 14.88 | 0.61 | 1.008 | 960,120 |
  | 256 | 14,336 | 75 | 38 | 2,851 | 213,825 | 14.92 | 0.51 | 1.006 | 1,924,425 |

  - The same search reproduces section 7.4's 64-node shape (45, 28; 1.011).
  - Charades' and Devastator's group fields are 16-bit; 2,851 groups fit. Neither has an LP limit near these sizes. ROSS's PHOLD model has none either; its 1.84 M LPs at 256 nodes are checked by the one-count rule.

**Probes:**
- Charades σ 2,000, htram W 400, on nodes 1–2 (stop below 96.4 M ev/s, §291).
- On all nodes: the pre-test records the reference, and the timing job stops below 0.90 of it.
- x2 runs only its 2-node probe.

**Running rules:** stage C's (§297).
- A failed run or a wrong count stops the job.
- A stall in rep 1 skips that arm after.
- The time guard starts no rep it cannot finish.
- A low probe stops the job with exit 0: resubmit once, and a second slow probe goes to Ritvik.
- Charades' per-PE files go to node-local /tmp (§308).

**Results:** one section per pre-test and timing job, then §314's tables with 128- and 256-node columns:
- Charades ÷ Devastator and Charades ÷ ROSS;
- per-node rate from 64 to 128 and 128 to 256 nodes, and from 1 to 256;
- the controller ÷ the 64-node best fixed W;
- Charades' start time per run.

**Predictions** (Charades ÷ other; higher is better for Charades):
1. Each workload and node count commits one count across every engine and arm, at 128 and 256 nodes.
2. **Charades ÷ Devastator:**
   - within ±0.15 of its 64-node value on σ 100 (1.37), σ 2,000 (1.16) and lookahead 10 (1.00);
   - 1.9–2.3 on dragonfly (2.06 and 2.05 at 32 and 64);
   - on uniform, 2.4–3.0, at least its 64-node 2.41 (it rose by 0.40 and then 0.21 per doubling).
3. Charades leads Devastator in every cell except on lookahead 10, where the two stay within 0.90–1.10.
4. **Charades ÷ ROSS:**
   - σ 2,000 15–20, σ 100 55–80 and lookahead 10 11–15 at both node counts;
   - dragonfly 35–50 at 128 nodes;
   - on uniform it keeps falling but stays above 1: 1.8–2.8 at 128 nodes and 1.3–2.4 at 256.
5. **Per-node rate per doubling** (64 → 128 and 128 → 256):
   - Charades 0.90–1.00 on σ 100, σ 2,000, lookahead 10 and dragonfly, and 0.65–0.85 on uniform;
   - Devastator 0.90–1.00 on σ 100, σ 2,000 and lookahead 10, 0.85–1.00 on dragonfly, and 0.60–0.80 on uniform.
   - At 32 → 64 nodes these were 0.94–0.97 and 0.76 for Charades, and 0.94–0.98 and 0.70 for Devastator.
6. Charades' controller runs at 0.93–1.07 of the 64-node best fixed W in every cell.
7. Charades' start (wall minus run time) is 12–25 s per run at 128 nodes and 90–130 s at 256.
8. §315 costs 700–1,100 node-hours.

**Decision rules:**
- **A pre-test or the smoke test fails** (a failed run, a wrong count, a missing banner, the KVS check): nothing further is submitted. I diagnose it and report to Ritvik.
- **Before each submission,** Frontier's total plus every unfinished job's worst case (nodes × time limit) must stay under 2,000 node-hours.
- **If x256pre projects x256 above 3 h or 650 node-hours, or Charades' 256-node start above 200 s per run,** it goes to Ritvik before x256 is submitted.
- **A 128- or 256-node cell whose best arm is at the edge of these two-arm lists** is reported as such, not widened.

### §316 · Stage C on Anvil, pre-test (Cpre): correctness passes, but `srun --relative` did not keep the side-by-side streams on their own nodes; 12 steps shared a node with another while running, so their times and the ROSS check are void (2026-12-10; batch job 22643111, 16 nodes, a[365,387,396,672,695,712,722,740,749,753,758,762-763,776,779,784])

> **Status: current.** §312's Cpre. Its correctness checks pass. Its placement failed, so §312 was amended (2026-12-11, approved by Ritvik): steps name their stream's nodes with `srun --nodelist`, and `sacct` checks every step. Phase 1 and the ROSS check run again as Cpre1 before Ca and Cb: 22655261 stopped at its 2-node probe (2026-12-11; see below), resubmitted unchanged as 22675334 (2026-12-12), which passed: §325.
> - **Data:** `jobs/charades-data/anvil/22643111/`: the log `C_22643111.out`, `results.txt` (and per stream), `probes.txt`, the count files, the stream logs, Charades' CSVs, Devastator's and ROSS's outputs, `steps_sacct.txt` (every step's nodes and times) and `placement.py` with its output `placement.txt`. Raw output: `/anvil/scratch/x-rrao/pads27/Cpre_22643111/`.
> - **What ran:** `scripts/anvil/stageC.sh pre` at c2691966 (commit c7fbe49), after build 22643110 (2 min 52 s on a006: Devastator `p16w7`, `p64w7`, `p128w7`, `p256w7`; `p32w7` existed). Cpre ran 2026-12-10 23:42:32–23:59:46 EST (17 min 14 s): the probe, phase 1 (streams of 8, 4, 2 and 1 nodes side by side, 23:42:50–23:51:24), the 16-node probe, then phase 2 (16 nodes alone, 23:51:41–23:59:45). Quarter-length runs, one rep: per workload Charades' controller, one fixed W and direct sends, one Devastator W and one ROSS arm; plus a full-length ROSS run at 2 nodes.
> - **SUs:** 588.2 (17 min 14 s × 2,048 cores), inside §312's 500–1,200; build 1.5.

**Correctness passes.**
- **Probes:** 208.20 M ev/s on nodes 1–2 (stop below 180.8), committing 944,120,483. 1,014.70 M ev/s on all 16 nodes, recorded as the reference (`stageC_refs/probe_n16.txt`): Ca and Cb stop below 913.2.
- **Runs:** all 121 finished (Charades 70, Devastator 25, ROSS 26). None stalled or failed.
- **Process counts:** every Charades run printed `Starting Reconverse with <8 × nodes> processes` once, including 128 processes at 16 nodes; every Devastator run `gasnet, <16 × nodes> process(es) x 7 worker`; every ROSS run `Found world size to be <120 × nodes>`.
- **Counts:** each of the 48 count files (workload, node count and engine class, plus the probes and the full-length ROSS run) holds one value.
- **ROSS's placement and binding:** every ROSS run was on its stream's nodes (`mpiexec -hosts`), and each stream's first ROSS run printed exactly Charades' 120 cores.

**The side-by-side streams were misplaced.** On Anvil, `srun --relative=<i> -N <n>` did not put a step on the allocation's nodes i to i + n − 1. It only removed the first i nodes from the choice, and Slurm picked n among the rest.
- **Which steps moved:** those placed at node 1 (`--relative=1`). The 2-node probe ran on a[740,749] (nodes 7–8), not a[387,396], although no other step was running. 16 of the 8-node stream's 24 steps ran on node sets that overlapped the 4-, 2- and 1-node streams' nodes, for example a[672,695,740,749,753,758,762-763]. The 4-, 2- and 1-node streams (`--relative` = 9, 13, 15) and the 16-node steps were all where intended. On Stampede3, DLS 3814183 had every step where intended under the same flag.
- **Which runs were disturbed:** 12 steps (6 pairs) shared a node with another step while both ran (`placement.py`; ROSS's step records give the job's start as their start, so the script takes the end of the stream's previous step instead). In every pair an 8-node Charades or Devastator run sat on a node of a ROSS run from another stream:

| 8-node run (M ev/s) | ROSS run on a shared node (M ev/s) | overlap (s) |
|---|---|---|
| Devastator σ 100 W 1,000 (18.75) | 1 node, σ 100 optimistic (2.44) | up to 50 |
| Charades σ 100 direct sends W 300 (479.92) | 1 node, σ 2,000 W 2,000 (25.35) | 2 |
| Charades σ 2,000 controller (330.53) | 2 nodes, uniform W 2,000 (19.57) | 10 |
| Charades σ 2,000 W 400 (60.26) | 4 nodes, uniform W 2,000 (11.98) | 35 |
| Charades uniform controller, padded local 1 (238.42) | 2 nodes, dragonfly W 2,500 (41.26) | 4 |
| Charades uniform W 300, padded local 1 (10.96) | 2 nodes, the full-length ROSS check (8.51) | 109 |

- **The ROSS check is void:** it ran at 8.51 M ev/s against §311's 39.39 (pass at 33.5–45.3) while an 8-node Charades run occupied its two nodes for 109 s. It says nothing about ROSS's own placement, which was right.
- **The other 109 steps** ran alone on their nodes. Their times serve for planning (caps), not as results.
- **Phase 2 and the 16-node probe stand:** nothing else ran on the allocation then.

**Quarter-length rates are not comparable across engines.** At 16 nodes Charades' σ 2,000 W 400 (htram) ran 413.6 M ev/s at quarter length and 1,014.7 at full length (the probe), so short runs understate Charades more than Devastator. No ratios are drawn from this job. Longest rep per stream (s): 8 nodes 514, 4 nodes 302, 2 nodes 334 (with the ROSS check), 1 node 263, 16 nodes 484.

**What changed** (§312, amended 2026-12-11, approved by Ritvik):
- Each stream's Charades and Devastator steps name its nodes, taken from the job's own node list, with `srun --nodelist`, as ROSS's `mpiexec -hosts` already did. This is an exception to section 2 of MACHINES.md for Anvil, inside our own allocation; `check_job_script.sh --step-nodelist` allows it on srun step lines only.
- `stageC.sh` checks every step's nodes with `sacct` after the first probe (a misplaced step stops the job, after one 30-s retry) and at the end (it fails the job).
- **Cpre1** (job `pre1`) runs phase 1 and the full-length ROSS check again, without the 16-node probe or phase 2, whose results stand. Submitted 2026-12-11 as **22655261** (`wide`, 25 min, about 300–350 SUs). Then `stageC_caps.txt` (ROSS's caps) from Cpre's phase 2 and Cpre1, and Ca and Cb after Ritvik has read it.
- **22655261 stopped at its 2-node probe** (2026-12-11 17:00–17:00:44 EST, 38 s, about 22 SUs). Charades σ 2,000 ran at 69.06 M committed ev/s (higher is better) against Cpre's 208.20 (stop below 180.8), with the right count (944,120,483).
  - **Placement was right:** the step ran on a484 and a486, the job's nodes 1–2 (`sacct`), so `--nodelist` worked.
  - **Uniformly slow:** the run was about 3 times slower from start to end (GVT progress lines steady; 13.67 s against 4.53 s), and launch to start took 18.5 s against 7.6 s. That points at those two nodes or their links, not at the script. Slurm showed nothing wrong with them afterwards.
  - **Resubmitted unchanged** as **22675334** (2026-12-12, Ritvik: "resubmit Cpre1"), the same scripts (`stageC.sh` 4dc9a11b, `run_deva.sh` 9f558245, `env.sh` 108c9321, `ctl_sweep.sh` e808c58a; `check_job_script.sh --step-nodelist` passed).

### §319 · Stage C on Frontier at 128 nodes, pre-test (x128pre): all 25 quarter-length runs finish with one count per workload; Charades' start is 32–41 s per run, about twice §315's prediction, which puts 256 nodes as designed at roughly 1,000–1,200 node-hours; x128 is queued and x256pre held for Ritvik (2026-12-11; batch job 6159985, 128 nodes; build 6159759 and smoke test 6159856 before it)

> **Status: current.** §315's first three jobs.
> - **Data:** `jobs/charades-data/frontier/6159985/`: the log, `results.txt`, `probes.txt`, `summary.txt` (`stageC_summary.py`) and `projection.txt` (`stageX_project.py`). Also `jobs/charades-data/frontier/6159856/` (x2) and `buildC_6159759.out`.
> - **What ran:** `scripts/frontier/stageC.sh x128pre` at bc35301, 21:39:24–21:56:12 (16 min 48 s, 35.84 node-hours). Every §315 arm once at quarter length on all 128 nodes.

**Build and smoke test** (§315's first two jobs, both on 2026-12-11):
- **Build 6159759** (frontier01732, 56 s, 0.02 node-hours): Devastator `phold-gauss` and `dragonfly` at p1024w7 and p2048w7, with stage C's source and flags. All four OK.
- **x2 6159856** (frontier[08539-08540], `debug`, 6 min 3 s, 0.20 node-hours):
  - all 25 runs ok;
  - each workload's count equals Cpre's 2-node quarter-length count (§301);
  - the 2-node probe ran 105.66 M ev/s;
  - a job step saw `PMI_MAX_KVS_ENTRIES=4194304` through `env.sh` ("KVS CHECK ok");
  - no per-PE file reached Lustre.
- `debug` takes one submitted job per user, so x2 went in after the build.

**Probes:**
- 104.66 M ev/s on nodes 1–2 (stop below 96.4).
- 5,155.41 M ev/s on all 128 nodes, recorded as x128's reference (x128 stops below 4,639.9). That is 1.749× the 64-node reference (2,947.44): 0.875 per node.

**Correctness:**
- All 25 runs ok: Charades 10, Devastator 10, ROSS 5. Every Charades run started once with 1,024 processes.
- One count per workload across the three engines:

| workload | count at 128 nodes (quarter length) |
|---|---|
| σ 2,000 | 7,048,589,833 |
| uniform | 7,048,592,857 |
| σ 100 | 7,048,592,189 |
| lookahead 10 σ 2,000 | 8,829,430,000 |
| dragonfly (56, 34) | 15,732,386,341 |
| probe (σ 2,000, full length) | 28,198,373,248 |

- No per-PE file reached Lustre.
- ROSS ran dragonfly at 960,120 LPs (below its 2^20 limit) with the same count as Charades and Devastator.

**Charades' start** (wall minus run time) is 31.9–41.3 s per run, and 40.8 s for the 128-node probe. At 64 nodes it was 4.4 s (median, stage C), so the start grew 8.4× from 512 to 1,024 processes. ACIC's runs grew about 4× over the same step and reached 15–18 s, and §315 predicted 12–25 s (prediction 7). The start is outside every measured run time; it costs only node-hours.

**What the pre-test projects for x128** (`stageX_project.py`: each quarter-length run scaled by its arm's full ÷ quarter ratio at 64 nodes):
- **Per rep:** Charades 461 s (runs of 39–55 s, mostly start), Devastator 177 s, ROSS 1,205 s (dragonfly 677 s, σ 100 243 s).
- **Job:** about 94 min and 202 node-hours, against §315's 90 min and 190. The limit is 2:30.
- **ROSS caps** (appended to `scripts/frontier/stageC_caps.txt`): dragonfly 2,040 s, σ 100 780 s, 600 s for the others.

**Early signs** (quarter length, one rep; x128 decides). Each column is the controller ÷ the 64-node best fixed W / Charades ÷ Devastator (the better of its two Ws) / Charades ÷ ROSS:

| workload | Cpre, 64 nodes | x128pre, 128 nodes |
|---|---|---|
| σ 2,000 | 0.95 / 1.12 / 28.8 | 0.91 / 1.04 / 27.2 |
| uniform | 0.96 / 2.43 / 3.13 | 1.22 / 2.23 / 2.08 |
| σ 100 | 0.96 / 1.32 / 25.5 | 0.96 / 1.17 / 22.2 |
| lookahead 10 σ 2,000 | 0.98 / 0.97 / 29.6 | 0.95 / 0.93 / 29.0 |
| dragonfly | 0.92 / 1.96 / 80.9 | 0.80 / 1.57 / 66.6 |

- Charades ÷ Devastator is lower at 128 nodes on every workload in these short runs.
- On dragonfly the controller runs at 0.80 of W 20,000.
- On uniform it runs 1.22× W 600, so the best fixed W has moved.
- ROSS's lead on uniform shrinks: Charades ÷ ROSS is 2.08.

**What this means for 256 nodes:**
- **Charades' start.** If it grows 6.5–8.4× again from 1,024 to 2,048 processes (ACIC's step, or this one), it will be about 240–310 s per run, inside the 480 s cap.
- **x256pre as designed:** 11 Charades runs (with its probe) of 4–5 min each, so about 50–65 min and 220–280 node-hours, against its 1:00 limit and §315's 125. The time guard would end it short.
- **x256 as designed:** 30 Charades runs of 4.5–5.5 min plus Devastator and ROSS, so about 2.9–3.4 h and 750–880 node-hours. That is above §315's 650 node-hour threshold for asking Ritvik and around its 3 h one, and the start is above the 200 s one.
- **x256pre is therefore held, not submitted with x128** as §315 planned. Its own estimate no longer holds, and the 256-node choice goes to Ritvik now instead of after a pre-test.

**Node-hours:** 35.84 (x128pre), 0.22 (build and x2). Frontier's total is 408.71 of 2,000.

**Queued:** x128 (6164420, 128 nodes, limit 2:30).

### §320 · Frontier: a Charades build on LCI with upstream's allgather start-up, for 256 nodes. The 2-node A/B check passes: all 38 runs commit stage C's counts, rates are 0.990–1.008 of the paper's build, and LCI's log names each build's exchange (2026-12-12; build 6164449, 1 node; check 6164510, 2 nodes, `debug`)

> **Status: current.** Ritvik's decision of 2026-12-12, after §319 found Charades' start at 1,024 processes was 32–41 s per run: "use a newer lci commit. do a 2 node debug check".
> - **Data:** `jobs/charades-data/frontier/6164510/` (the log and `results.txt`) and `jobs/charades-data/frontier/buildAG_6164449.out`.
> - **Scripts:** `scripts/frontier/build_lciag.sh`, `scripts/frontier/lciag_check.sh`. `stageC.sh` now runs x256pre and x256 on this build (`CTREE`).

**Why:**
- The paper's LCI (82ff447 = upstream ca88ce2 + the psm2 provider) exchanges endpoint addresses at start-up through Cray PMI.
  - Each process writes one key per peer, so P processes write P² keys (`src/bootstrap/bootstrap.cpp:91`).
  - Then a PMI fence copies the whole key store to every node, and each process reads P keys.
- §319's step splits put almost all of Charades' start there:
  - launch to "Simulation Starting" takes 3.8 s at 512 processes and 35 s at 1,024, on every workload;
  - Devastator starts 1,024 processes in 2–4 s, and ROSS 7,168 in about 7 s.
- At 2,048 processes it would be about 4–5 min per run.

**The change:**
- **LCI:** branch `pads27-psm2-allgather`, commit cfa1ba3 = the paper's 82ff447 plus a cherry-pick of upstream 0674802, "Use allgather for OFI bootstrap" (#194). That commit is ca88ce2's direct child upstream. The patch is identical to upstream's (`git patch-id`: 185f38d5…, both).
  - It touches only start-up: `bootstrap.cpp`, `bootstrap.hpp` and five lines of `backend_ofi.cpp`.
  - Each process publishes one key, and every process reads the P keys.
  - Devices 1–6 exchange by LCI's allgather over device 0, instead of its all-to-all.
  - The data path is unchanged.
- **Every other commit is the paper's:** Charm++ 9d6a55780, Reconverse 75719d5, Charades r6 9f7480a, htram 978e065.
  - They are clean clones beside the paper's trees, in `/ccs/proj/csc710/rrao/pads27/`: `lci-pads27-ag`, `charm-pads-ag`, `charades-r6-ag`, `htram-ag`.
  - htram has its own clone because Charades' make writes htram's generated headers into it.
  - The paper's trees and builds are untouched.

**Build 6164449** (frontier05760, 2 min 51 s, 0.05 node-hours):
- These are build_stageA.sh's runtime and Charades steps with the new paths.
- Release, -O3 -DNDEBUG, gcc 13, hwloc 2.13.0, libfabric 2.3.1 and Cray PMI 6.1.17: the same as the paper's runtime.
- `lci::bootstrap::allgather` is in liblci.
- Both Charades binaries link only the new runtime, and they carry the same feature strings as the paper's (6 and 6).

**Check 6164510** (frontier[05760,09088], 5 min 19 s, 0.18 node-hours):
- Both builds ran A/B in one allocation, 2 nodes at 8 × 7, as stage C's `cs()` runs them, at full length.
- The six arms: the probe (σ 2,000, htram W 400), and the controller on σ 2,000 (PP 512), uniform (padded local 1), σ 100 (PP 2,048), lookahead 10 σ 2,000 (WPs 512) and dragonfly (WPs 512, 17, 6).
- 3 reps, the order alternating. Then one probe per build with `LCI_LOG_LEVEL=info`.

| arm | paper's build (M ev/s, median of 3) | new build | new ÷ paper's |
|---|---|---|---|
| probe | 104.61 | 103.57 | 0.990 |
| σ 2,000 | 109.56 | 109.46 | 0.999 |
| uniform | 114.78 | 114.99 | 1.002 |
| σ 100 | 144.40 | 145.60 | 1.008 |
| lookahead 10 σ 2,000 | 89.60 | 89.87 | 1.003 |
| dragonfly | 96.59 | 96.39 | 0.998 |

- **Counts:** all 38 runs are ok. Each committed stage C's 2-node count (440,561,386; 440,561,239; 440,562,022; 551,831,244; 982,861,907), with the 16-process banner once.
- **Run times agree to about 0.1 s** in every arm: for example, dragonfly 10.17–10.21 s against 10.17–10.22 s.
- **The info logs name the exchange in all 16 processes:**
  - paper's build: "Bootstrap round 0 with LCT PMI", then "round 1… with LCI alltoall";
  - new build: "round 0 with LCT PMI allgather", then "with LCI allgather".
  - Round 0 took 14 ms and 6 ms (rank 0's log times).
- **The start** (wall minus run time) is 1.3–4.4 s in both builds at 16 processes. The difference only shows at scale, and x256pre measures it.

**Use** (from this section on):
- **x256pre and x256 run Charades on this build.** `PMI_MAX_KVS_ENTRIES` stays 300,000 for it (P keys per exchange).
- **x128 (6164420, queued) keeps the paper's build,** as its pre-test did.
- **The Frontier table** states the change for the 256-node column: LCI one upstream commit past the paper's, start-up exchange only, 2-node rates within 1% of the paper's build.
- **§315's 256-node estimates return to about the design's, or below:**
  - x256pre about 10 min (about 45 node-hours);
  - x256 about 1 h (about 260 node-hours), if the start is a few seconds at 2,048 processes.
  - §315's prediction 7 (90–130 s at 256 nodes) assumed the paper's LCI and is withdrawn for this build.

**Node-hours:** 0.23. Frontier's total is 408.94 of 2,000.

### §324 · Stage C on Frontier at 256 nodes, pre-test (x256pre): all 24 quarter-length runs and both probes finish with one count per workload; on §320's allgather build Charades starts in 4.7–7.3 s per run at 2,048 processes; x256 projects to 51 min and 217 node-hours and is queued. Charades' uniform rate falls from 2,268 M ev/s at 128 nodes to 836–1,017 at 256: its GVT round takes 3.6 ms instead of 1.0 ms with the same work per round (2026-12-12; batch job 6164515, 256 nodes)

> **Status: current.** §315's x256pre.
> - **Data:** `jobs/charades-data/frontier/6164515/`: the log, `results.txt`, `probes.txt`, `summary.txt` (`stageC_summary.py`) and `projection.txt` (`stageX_project.py`).
> - **What ran:** `scripts/frontier/stageC.sh x256pre` at baf662b, 20:41:25–20:47:40 (6 min 15 s, 26.67 node-hours). Every §315 arm at 256 nodes ran once at quarter length. Charades used `charades-r6-ag` on `charm-pads-ag` (§320). Devastator and ROSS were unchanged.

**Probes:**
- 109.03 M ev/s on nodes 1–2 (stop below 96.4).
- 8,156.60 M ev/s on all 256 nodes, recorded as x256's reference (x256 stops below 7,340.9). That is 1.582× the 128-node reference (5,155.41): 0.791 per node, against 0.875 from 64 to 128.

**Correctness:**
- All 24 runs ok: Charades 10, Devastator 10, ROSS 4. As §315 planned, ROSS runs no dragonfly at 1,924,425 LPs.
- Every Charades run started once with 2,048 processes and 14,336 PEs.
- Each workload has one count across the engines. Every count is close to twice the 128-node count, since the workloads scale with node count:

| workload | count at 256 nodes (quarter length) |
|---|---|
| σ 2,000 | 14,097,233,796 |
| uniform | 14,097,226,156 |
| σ 100 | 14,097,241,688 |
| lookahead 10 σ 2,000 | 17,658,844,483 |
| dragonfly (75, 38) | 31,592,271,000 |
| probe (σ 2,000, full length) | 56,396,758,529 |

- No Charades per-PE file reached Lustre, and no LCI, CXI or libfabric warning appears in any log.
- ROSS writes one LP-stats file per rank (`ross_all_lp_stats/pe_N.txt`), and each ROSS run overwrites the last run's files: 14,336 files here and 7,168 in x128pre. §319's "no per-PE file reached Lustre" meant Charades' files.

**Charades' start** (wall minus run time):
- 4.74–7.28 s per run and 5.6 s for the 256-node probe. From launch to "Simulation Starting" the median is 4.7 s (maximum 5.8 s).
- The paper's build took 31.9–41.3 s per run at 128 nodes (§319). §315's prediction 7 (90–130 s at 256) assumed the paper's exchange and was withdrawn in §320.
- The allgather removes almost all of the start's growth with process count.

**What the pre-test projects for x256** (`stageX_project.py`, as for x128):
- **Per rep:** Charades and Devastator 445 s, ROSS 543 s.
- **Job:** about 51 min and 217 node-hours. §315 estimated 115 min and 500 node-hours, assuming the paper's start.
- **ROSS caps** (appended to `scripts/frontier/stageC_caps.txt` in 9b5fab1): σ 100 780 s, 600 s for the others.
- **Against §315's rule:** the projection is below 3 h and 650 node-hours, and the start is below 200 s. So x256 went in without asking Ritvik.
- **Limit:** x256 is job 6166660. Its limit is 1:30, about 1.8× the projection, instead of §315's 3:00. This halves its worst case, and the time guard still ends it short of the limit. The dry run plans 72 runs (Charades 30, Devastator 30, ROSS 12).

**Early signs** (quarter length, one rep; x256 decides). Each column is the controller ÷ the 64-node best fixed W / Charades ÷ Devastator (Charades' controller, Devastator's better W) / Charades ÷ ROSS:

| workload | Cpre, 64 nodes | x128pre, 128 nodes | x256pre, 256 nodes |
|---|---|---|---|
| σ 2,000 | 0.95 / 1.12 / 28.8 | 0.91 / 1.04 / 27.2 | 0.94 / 0.89 / 24.2 |
| uniform | 0.96 / 2.43 / 3.13 | 1.22 / 2.23 / 2.08 | 0.82 / 0.54 / 0.36 |
| σ 100 | 0.96 / 1.32 / 25.5 | 0.96 / 1.17 / 22.2 | 1.13 / 0.95 / 19.6 |
| lookahead 10 σ 2,000 | 0.98 / 0.97 / 29.6 | 0.95 / 0.93 / 29.0 | 0.94 / 0.79 / 25.9 |
| dragonfly | 0.92 / 1.96 / 80.9 | 0.80 / 1.57 / 66.6 | 0.94 / 1.60 / — |

Per-node rate from 128 to 256 nodes, each engine at its better arm (§315's prediction 5 asks for this from the timing jobs):

| workload | Charades | Devastator | ROSS |
|---|---|---|---|
| σ 2,000 | 0.82 | 0.99 | 0.96 |
| uniform | 0.22 | 0.76 | 1.05 |
| σ 100 | 0.81 | 1.04 | 0.96 |
| lookahead 10 σ 2,000 | 0.87 | 1.01 | 0.97 |
| dragonfly | 0.82 | 0.94 | — |

**Charades on uniform at 256 nodes.** Charades runs uniform at 836 M ev/s (controller) and 1,017 (W 600), against 2,268 and 1,860 at 128 nodes. That is lower in total, not just per node. Devastator gains 1.52× and ROSS 2.11× on the same nodes. If x256 confirms this, Charades ÷ Devastator on uniform will be 0.54–0.66, against prediction 2's 2.4–3.0, and Charades ÷ ROSS 0.36–0.44, against prediction 4's 1.3–2.4. The logs show where the time goes. Charades' W 600 run, rounds by node count:

| nodes | processes | GVT rounds | ms per round | htram messages per process per round | events per message | efficiency % |
|---|---|---|---|---|---|---|
| 1–8 (Cp1) | 8–64 | 30,700 | 0.16–0.18 | 10–30 | 77–29 | 98.6–99.7 |
| 16 (Cp1) | 128 | 29,700 | 0.20 | 50 | 18.4 | 99.8 |
| 32 (Cp1) | 256 | 17,600 | 0.35 | 146 | 10.7 | 99.5 |
| 64 (Cp1) | 512 | 14,900 | 0.53 | 262 | 7.2 | 97.6 |
| 128 (x128pre, ¼) | 1,024 | 3,745 | 1.01 | 386 | 4.95 | 96.0 |
| 256 (x256pre, ¼) | 2,048 | 3,851 | 3.60 | 517 | 3.72 | 92.6 |

- **The work per round does not change.** Under weak scaling, each process handles the same events per round. Each process's message rate peaks near 494,000 per second at 64 nodes, then falls to 382,000 at 128 and 144,000 at 256. All processes together send 250–390 M htram messages per second at 64, 128 and 256 nodes: the total stops growing with node count. The rounds are waiting, not working.
- **The other four workloads do not do this.** Their W runs' rounds take 0.25, 0.30 and 0.37 ms at 64, 128 and 256 nodes (σ 2,000), 0.19, 0.26 and 0.37 (σ 100), 0.23, 0.27 and 0.34 (lookahead 10), and 0.19, 0.22 and 0.29 (dragonfly W 20,000). Each round costs 1.2–1.4× more per doubling, which accounts for Charades' 0.81–0.87 per-node rates above. Only uniform sends every event to a random LP anywhere in the machine.
- **The build is not the cause, for three reasons:**
  - §320's commit changes only the start-up exchange. The paper's version sent every peer the same record, so both versions hand LCI the same address table, and everything after it is the same code.
  - §320's 2-node A/B check matched on uniform (1.002).
  - The four other workloads change smoothly from 128 to 256 nodes, where the build changes, as they did from 64 to 128 nodes, where it does not.
- **The allocation is not the cause on this evidence:** Devastator and ROSS scaled on uniform on the same 256 nodes. One rep on one allocation cannot rule it out, though. x256 runs uniform three more times on another allocation.
- **Not established:** why the round grows with process count only under all-to-all traffic. Candidates are tail latency over 517 destinations per process per round, LCI's per-device receive resources, and Slingshot congestion. Telling them apart needs runs that §315 did not plan. A uniform run of the new build at 128 nodes would also test the build directly (about 10 node-hours). Neither runs without Ritvik.
- **The controller** chose a mean window of 703, near W 600, and ran at 0.82 of it. Under §315's rule, the cell is reported as is, not widened.

**Node-hours:** 26.67 (x256pre). Frontier's total is 435.61 of 2,000.

**Queued:**
- x128: 6164420, 128 nodes, limit 2:30, the paper's build. Slurm estimates its start at 2026-12-13 07:04.
- x256: 6166660, 256 nodes, limit 1:30, §320's build.
- If both ran to their limits, Frontier's total would be 1,139.61 node-hours.

### §325 · Stage C on Anvil, pre-test again (Cpre1): placement, correctness and the ROSS check pass; every ROSS cap is its floor; Ca projects to 2.7–3.0 h and Cb to 1.2–1.3 h, so dragonfly stays in Ca (2026-12-13; batch job 22675334, 16 nodes, a[424,434,501,528,534,673,714,794,799,801,822,824,832,870,883,953])

> **Status: current.** §316's Cpre1, resubmitted unchanged after 22655261's slow probe. It passes every check §312 and its amendment set. With Cpre's phase 2 and 16-node probe (§316, which stand), stage C's pre-test is complete.
> - **Ca and Cb submitted** 2026-12-14 after Ritvik's go ("yes, submit Ca and Cb"): Ca **22736514** (`sbatch -p wide -t 3:45:00 stageC.sh a`), Cb **22736515** (`sbatch -p wide -t 1:45:00 stageC.sh b`). Anvil's scripts match Cpre1's (`stageC.sh` 4dc9a11b, `run_deva.sh` 9f558245, `env.sh` 108c9321, `ctl_sweep.sh` e808c58a) plus `stageC_caps.txt` 67d0a2b7; `check_job_script.sh --step-nodelist` passed on the script and both submit lines; `--test-only` projected 2026-12-14 14:34 on `wide` and 2026-12-20 on `wholenode`.
> - **Data:** `jobs/charades-data/anvil/22675334/`:
>   - the log `C_22675334.out`, `results.txt` (and per stream), `probes.txt`, the count files, the stream logs and `longest_rep_n*`;
>   - `steps_sacct.txt`, every step's nodes and times;
>   - `project_C.py`, the projection below.
>
>   Raw output: `/anvil/scratch/x-rrao/pads27/Cpre1_22675334/`; its per-run directories (941 MB) stay there.
> - **What ran:** `scripts/anvil/stageC.sh pre1` (4dc9a11b; `run_deva.sh` 9f558245, `env.sh` 108c9321, `ctl_sweep.sh` e808c58a) on `wide`, 2026-12-13 02:41:00–02:47:47 EST (6 min 49 s). In order:
>   - the 2-node probe;
>   - phase 1: streams of 8, 4, 2 and 1 nodes side by side, 02:41:12–02:47:44, quarter-length runs, one rep;
>   - the full-length ROSS check at 2 nodes.
> - **SUs:** 232.7 (6 min 49 s × 2,048 cores).

**Checks (all pass):**
- **Probe:** 199.74 M ev/s on nodes 1–2, committing 944,120,483. The stop line is 180.8; Cpre ran 208.20, so this is 0.96 of it.
- **Placement:** `sacct` after the probe (1 step) and at the end (99 steps): every step ran on its stream's nodes. All 102 step records are COMPLETED.
- **Runs:** all 97 finished with status ok (Charades 56, Devastator 20, ROSS 21).
  - The script's checks of process counts (Charades 8 × nodes, Devastator 16 × nodes, ROSS 120 × nodes) and of ROSS's binding to Charades' 120 cores passed; any failure would have marked its run not ok.
- **Counts:** each of the 38 count files holds one value, equal to Cpre's file of the same name.
- **ROSS check:** the full-length σ 2,000 run, optimistic with W 2,000, at 2 nodes beside the other streams. It committed 944,120,483 at 40.54 M ev/s, 1.03 of §311's 39.39 (pass band 33.5–45.3).

**Run-to-run variation (quarter length; for planning, not results).** Same runs, Cpre1's rate ÷ Cpre's (M ev/s; higher means Cpre1 was faster), leaving out the 12 steps that shared nodes in Cpre (§316):

| engine | runs | median | range | outside 0.8–1.25 |
|---|---|---|---|---|
| Charades | 51 | 0.980 | 0.284–1.471 | 14 |
| Devastator | 19 | 1.009 | 0.794–1.581 | 5 |
| ROSS | 15 | 0.995 | 0.805–1.100 | 0 |

- **Charades' slow runs are single runs, not stretches.** The two worst were at 2 nodes: σ 2,000 W 400 at 74.7 M ev/s against 195.8, and uniform W 300 (padded local 1) at 51.2 against 180.4. Each sits between runs at 0.95–1.19 of Cpre's, on the same nodes.
- **They are about 3× slow,** as were 22655261's 2-node probe (§316) and 22631836's (§311). Five reps with medians should absorb single slow runs. A slow probe stops Ca or Cb with exit 0, and a second slow probe goes to Ritvik (§312).
- Quarter-length Charades runs are short (exec 0.9–4.2 s at 2 nodes), so their rates vary more than full-length ones.

**ROSS caps** (`scripts/anvil/stageC_caps.txt`, §312's rule): 3× the pre-test time scaled to full length (× 4; Anvil's own full ÷ quarter ratio is 3.67 on σ 2,000 at 2 nodes), at least 600 s on PHOLD and 900 s on dragonfly.
- Times come from Cpre1 (1–8 nodes) and Cpre's phase 2 (16 nodes).
- Every scaled value is below its floor. The largest is uniform at 4 nodes: 27.4 s × 12 = 329 s. So every cap is its floor: 600 s on PHOLD and 900 s on dragonfly, at 1, 2, 4, 8 and 16 nodes.
- The dry runs of `a` and `b` read the file: each ROSS run plans cap 600 or 900.

**Projected job lengths** (`project_C.py`). Per planned run, from the dry runs' plans (Ca 166 runs per node count, Cb 118):
- **Charades:** launch overhead (wall − exec) plus quarter-length exec × k_C, by class (controller, fixed W, direct sends). k_C = 1.5–2.5; measured 1.50 at 2 nodes (the probe against the same arm's quarter-length run) and 1.63 at 16 nodes (§316).
- **Devastator:** overhead plus exec × 4.
- **ROSS:** an inferred launch overhead (5–18 s per run, from each stream's rep total) plus exec × 4. The conservative arm takes the optimistic arm's time; §311: 25.9 against 24.1–27.4 s on σ 2,000, 31.7 against 30.6–34.0 s on uniform.
- **The job:** the longest phase-1 stream, plus the 16-node stream, plus 2 min for probes and checks. SUs at 2,048 per hour (16 nodes on `wide`).
- **Checked against §311's measured full-length runs at 2 nodes:** Charades σ 2,000 W 400 projects to 11.0–14.2 s of wall time (measured 8.3–13.1 s); ROSS σ 2,000 to 25.4 s of run time before its launch overhead (measured 24.1–27.4 s).

| job | streams of 8 / 4 / 2 / 1 nodes (min) | 16 nodes (min) | job (h) | SUs | §312's estimate |
|---|---|---|---|---|---|
| Ca (σ 2,000, uniform, dragonfly) | 61–70 / 69–76 / 46–53 / 27–31 | 89–101 | 2.66–2.98 | 5,450–6,100 | 2.1–2.9 h, 4,300–5,900 SUs |
| Cb (σ 100, lookahead 10 σ 2,000) | 34–37 / 28–31 / 20–21 / 16–17 | 37–41 | 1.22–1.34 | 2,490–2,740 | 1.1–1.5 h, 2,300–3,100 SUs |

- **Ca is under 4 h, so dragonfly stays in Ca** (§312's rule). Ca is at the top of §312's estimate, and up to 200 SUs above it.
- **Time limits proposed:** Ca 3 h 45 min, Cb 1 h 45 min, about 1.25× the high projections. If a stream runs long, the time guard drops its last reps rather than letting the job hit its limit.
- **Budget:** this work has used about 1,367 SUs of its 20,000 (MACHINES.md). Ca and Cb add 7,940–8,840, for 9,300–10,200 in all. On 2026-12-14 the shared asc050025 allocation had 42,472 SUs left (`mybalance`).
- **Timing:** Anvil is down Jan 8–15. Cpre1 waited about 18 h in `wide`'s queue.

### §327 · Stage C on Frontier at 128 nodes, results (x128): all 75 runs finish with one count per workload. Charades ÷ Devastator is 1.34 (σ 100), 1.07 (σ 2,000), 0.93 (lookahead 10), 1.79 (dragonfly) and 2.26 (uniform), each 0.03–0.26 below its 64-node value; Charades ÷ ROSS is 12.4–63.8, and 2.03 on uniform. x256 stopped at a script check before any run and is resubmitted (2026-12-13; batch job 6164420, 128 nodes; x256 6166660, 256 nodes)

> **Status: current.** §315's x128, and x256's first attempt.
> - **Data:** `jobs/charades-data/frontier/6164420/` (the log, `results.txt`, `probes.txt`, `summary.txt`) and `jobs/charades-data/frontier/6166660/` (x256's log).
> - **What ran:** `scripts/frontier/stageC.sh x128` at 6cf2e33 on the paper's build, 07:00:31–08:18:12 (1 h 17 min 41 s, 165.72 node-hours, against x128pre's projection of 94 min and 202). Every §315 arm at 128 nodes ran three times at full length.

**Probes:** 106.69 M ev/s on nodes 1–2 (stop below 96.4), and 5,177.59 M ev/s on all 128 nodes. That is 1.004× x128pre's reference (5,155.41); the job stops below 4,639.9.

**Correctness:**
- All 75 runs ok: Charades 30, Devastator 30, ROSS 15.
- One count per workload across the three engines: σ 2,000 28,198,373,248 (the probe's count too), uniform 28,198,370,752, σ 100 28,198,377,737, lookahead 10 σ 2,000 35,319,491,328, dragonfly (56, 34) 61,101,092,010.
- No Charades per-PE file reached Lustre. ROSS's 7,168 LP-stats files did, as in x128pre (§324).
- **Spread** (max ÷ min of 3 reps) is at most 1.03 in 20 of 25 arms. The exceptions:
  - Charades' dragonfly controller, 1.255: one rep ran 3,011 M ev/s, the other two 3,645 and 3,781;
  - Charades' uniform W 600, 1.126;
  - Devastator's uniform W 1,000, 1.081;
  - Devastator's σ 2,000 W 4,000, 1.062;
  - Devastator's lookahead 10 W 800, 1.033.
  The medians below take the middle rep.

**Results at 128 nodes**, medians in M ev/s. Charades ÷ Devastator uses Charades' controller against Devastator's better W, as in §314. The 64-node values come from §314:

| workload | Charades controller | Charades fixed W (the 64-node best) | ctl ÷ fixed | Devastator | ROSS | C ÷ D (64 nodes) | C ÷ R (64 nodes) |
|---|---|---|---|---|---|---|---|
| σ 100 | 8,328.74 | 8,177.09 (W 600) | 1.02 | 6,219.13 (W 500) | 130.46 | 1.34 (1.37) | 63.8 (64.9) |
| σ 2,000 | 5,662.36 | 6,052.89 (W 600) | 0.94 | 5,292.73 (W 2,000) | 339.26 | 1.07 (1.16) | 16.7 (17.3) |
| uniform | 2,391.83 | 1,854.67 (W 600) | 1.29 | 1,056.60 (W 1,000) | 1,179.95 | 2.26 (2.41) | 2.03 (2.94) |
| lookahead 10 σ 2,000 | 4,846.59 | 4,992.36 (W 100) | 0.97 | 5,184.44 (W 400) | 392.36 | 0.93 (1.00) | 12.4 (12.6) |
| dragonfly | 3,645.38 | 3,973.42 (W 20,000) | 0.92 | 2,038.01 (W 10,000) | 94.07 | 1.79 (2.05) | 38.8 (42.8) |

- At its better arm Charades ÷ Devastator is 1.14 on σ 2,000, 0.96 on lookahead 10 and 1.95 on dragonfly.
- §319's quarter-length signs hold at full length: Charades ÷ Devastator is lower than at 64 nodes on every workload.

**Per-node rate from 64 to 128 nodes**, each engine at its better arm:

| workload | Charades | Devastator | ROSS |
|---|---|---|---|
| σ 100 | 0.89 | 0.94 | 0.94 |
| σ 2,000 | 0.96 | 0.99 | 0.94 |
| uniform | 0.67 | 0.73 | 0.99 |
| lookahead 10 σ 2,000 | 0.95 | 0.99 | 0.95 |
| dragonfly | 0.84 | 0.93 | 0.89 |

**Charades' start** (wall minus run time) is 14.0–19.6 s per run (median 15.3 s). x128pre took 31.9–41.3 s with the same build and settings on another allocation. At 1,024 processes the paper's start-up exchange therefore varies about 2× between allocations. Either way it falls outside the timed run.

**Uniform's GVT round** at full length takes 1.01–1.14 ms (W 600), as in x128pre (1.01 ms). Quarter-length rounds match full-length ones, so x256pre's 3.6 ms at 256 nodes (§324) is not an effect of the short runs. The uniform controller chose a mean window of 452–458 and ran 1.29× W 600. At 256 nodes it chose 703 and ran 0.82× W 600.

**§315's predictions at 128 nodes** (x256 tests the 256-node half):
1. **Holds:** one count per workload.
2. **Partly:**
   - σ 100, σ 2,000 and lookahead 10 hold (within ±0.15 of 64 nodes').
   - Dragonfly is wrong: 1.79, not 1.9–2.3. Charades' fixed W 20,000 would give 1.95.
   - Uniform is wrong: 2.26 fell from 2.41 instead of rising to 2.4–3.0.
3. **Holds:** Charades leads in every cell except lookahead 10, which is 0.93.
4. **Holds on all five:** σ 2,000 16.7, σ 100 63.8, lookahead 10 12.4, dragonfly 38.8, uniform 2.03.
5. **Partly:**
   - Charades holds on σ 2,000 (0.96), lookahead 10 (0.95) and uniform (0.67, range 0.65–0.85). It is below 0.90 on σ 100 (0.89) and dragonfly (0.84).
   - Devastator holds on all five (0.93–0.99, uniform 0.73).
6. **Partly:** it holds on σ 100, σ 2,000 and lookahead 10 (0.94–1.02). It is wrong on uniform (1.29, above the range) and dragonfly (0.92).
7. **Holds for x128 but not x128pre:** x128 started in 14.0–19.6 s, inside 12–25 s; x128pre took 31.9–41.3 s.
8. **Open until x256.** So far §315 has cost 228.89 node-hours: 0.22 (build and x2), 35.84 (x128pre), 165.72 (x128), 0.23 (§320), 26.67 (x256pre) and 0.21 (x256's first attempt).

**x256's first attempt (6166660)** stopped 3 s after it started, before any run, with "no ROSS cap for df at 256 nodes". The cost was 0.21 node-hours.
- **The check:** `stageC.sh` checks a ROSS cap for every workload, including dragonfly at 256 nodes, where §315 runs no ROSS arm. `stageX_project.py` correctly appended no cap for it.
- **Why the dry run missed it:** the check ran only in batch jobs. In a dry run, `rcap` answers "?" for a missing cap.
- **The fix (afc54ab):** the check skips dragonfly at 256 nodes in the headline jobs, as the arm list does, and now runs in dry runs too.
- **Tests:** the x256 and x128 dry runs pass (72 and 75 runs). A copy of the script reading a cap file without `uni 256` stops in its dry run with the same message.
- x256 is resubmitted as 6179121 (256 nodes, limit 1:30).

**Node-hours:** 165.72 (x128) and 0.21 (x256's first attempt). Frontier's total is 601.54 of 2,000. With x256 at its limit it would be 985.54.

### §328 · Why Charades' GVT round grows with process count on Frontier: §116's and §132's traces at 64 and 128 nodes, and 4 × 14 against 8 × 7 (design, 2026-12-14; written before any runs; results in §329)

> **Status: design; results in §329.**
> - **Ritvik's request (2026-12-14):** "design and then queue the traced run tests", after the survey of the existing scaling work, which is in this session's reply and summarized under **Why** below.
> - **Scripts:**
>   - `scripts/frontier/traceG.sh t2|t128`;
>   - `jobs/charades-data/frontier/trace_summary.py <job dir>`, which reads the traces straight from per-node tarballs.

**Why:**
- **The time per GVT round grows with process count.** Charades' round at its fixed W, from 64 to 128 to 256 nodes (§324, §327):
  - σ 2,000: 0.25 → 0.30 → 0.37 ms;
  - uniform: 0.53 → 1.01 → 3.60 ms.
  
  The work per round stays the same (weak scaling, about 270 events per PE per round on uniform). Charades runs 5–7× as many rounds as Devastator on σ 2,000 and lookahead 10, so the growth costs it more. Devastator's rounds stay at 1.7–1.8 ms on σ 2,000 from 1 to 256 nodes.
- **What Stampede3 found, at up to 128 processes** (2 × 23 per node, 64 nodes):
  - The cross-process reduction is hidden (§118, §120).
  - Each advance is paced by the late PE, which contributes after its 128th event. From 4 to 16 nodes that PE ran its events more slowly after each GVT result, because of a burst of arrivals (§120).
  - On uniform, the flush at each GVT update is on the critical path, and its message count grows with the destination processes (§128, §132).
  - Every one of these grows with process count.
- **Frontier is past every diagnosed process count.** At 8 × 7 per node, Frontier has 128 processes at 16 nodes and 1,024 at 128. Its processes also have 7 PEs instead of 23, so each sends fewer events per destination. No trace has been taken on Frontier: stage C ran without diagnostics.
- **The layout was chosen at 2 nodes** (§291). 4 × 14 halves the process count, and its cost there (Charades 0.98 on σ 2,000, 0.87 on uniform) may not hold at 128 nodes.

**Design: two node counts × two layouts, in one 128-node allocation:**

| | 8 × 7 per node | 4 × 14 per node |
|---|---|---|
| 64 nodes (nodes 0–63; the other 64 idle) | 512 processes, 3,584 PEs | 256 processes |
| 128 nodes | 1,024 processes, 7,168 PEs | 512 processes |

- 4 × 14 at 128 nodes has 8 × 7's process count at 64 nodes and 8 × 7's LP and node count at 128.
- **Two tests:**
  - If the round follows process count, 4 × 14 at 128 nodes runs close to 8 × 7 at 64.
  - If it follows nodes or LPs, it runs close to 8 × 7 at 128.

**Runs, per cell and workload:**
- **Workloads:** stage C's quarter-length σ 2,000 (PP 512, W 600) and uniform (PP 512 local 1 padded, W 600). These are the 64-node best fixed Ws and the same commands as stage C's fixed arms. Quarter-length rounds matched full-length ones at 128 nodes (§327).
- **Arms:**
  - untraced, 3 reps: rates, ms per round and the build check;
  - `--gvt-trace=4 --pe-stats=1`, 2 reps: per-process waves (`gvt_waves_*`), every PE's records at every 4th contribution (`gvt_rec_*`), PE 0's waves (`gvt_trace.csv`), `recv_parts_*` and `pe_stats.csv`. This is §116's level.
  - `--gvt-trace=5 --pe-stats=1`, 1 rep: as level 4 plus `exec_parts_*`, the `execute()` split and the GVT-result step split. This is §132's level.
- **Totals:** 12 runs per cell, 48 in all. Workloads and layouts alternate, reversed in even reps.
- **Build:** Charades on §320's allgather build (`charades-r6-ag`) at every cell. It starts in about 5 s instead of 15–40 s at 128 nodes, and its data path is the paper's. Its untraced 8 × 7 runs at 128 nodes give a direct build check at scale against x128pre's quarter-length runs on the paper's build.
- **Launch:**
  - 8 × 7 exactly as stage C.
  - 4 × 14 exactly as §291: `--ntasks-per-node=4`, `+lci_ndevices 14`, the same pemap, 128 LPs per PE.
  - `srun --chdir=/tmp` as in §308, because Charades writes one `gvt_<pe>.out` per PE.
- **Trace files:**
  - After every run, one step per node tars that node's trace files from `/tmp` into the run's directory on Lustre (one `.tgz` per node), then deletes Charades' files there.
  - A traced run at 128 nodes writes about 21,000 small files. Unpacked on Lustre, all of them would come to about 400,000, the file count that stalled Lustre in §308, so they stay packed.
  - The script checks each traced run's file counts: one `gvt_waves` per process, one `gvt_rec` per PE, at level 5 one `exec_parts` per PE, and one `gvt_trace.csv` and `pe_stats.csv`.
- **Probes** as in stage C: σ 2,000 W 400 at full length on 2 nodes (stop below 96.4), then 64 nodes before the 64-node runs and 128 nodes before the 128-node runs. Each stops below 0.90 of stage C's reference (2,947.44 and 5,155.41).

**Analysis** (`trace_summary.py`, waves 10–95% of each run, as in §80 and §116):
- **A. Rates:**
  - untraced M ev/s, ms per round, events per htram message and efficiency per cell;
  - traced ÷ untraced;
  - the build check.
- **B. The advance split** (§80's definitions, from `gvt_waves_*`): advance, reduction floor, median process work, slowest process work, straggler cost, and the spread inside the slowest process. Also which node and which rank hold the advance up.
- **C. The late PE against the median PE of its process** (§116, from `gvt_rec_*`):
  - delay, pickup, and pickup → contribution;
  - events, arrivals (and those near GVT);
  - time in execute, drains, receives, rollbacks and node GVT work;
  - the share of waves where it contributed by count;
  - its rank.
- **D. The GVT-result step and `execute()` split** (§128, §132, from `exec_parts_*`, `recv_parts_*` and `pe_stats.csv`): per PE per GVT update, fossil collection, the GVT-time flush and its messages, receives (calls, items, time), drains and rollbacks.
- **E. PE 0's waves:** µs per wave, buckets completed per wave, and the share of waves with events in transit.

**Predictions** (8 × 7 unless named):
1. **Counts:** one per workload and node count across both layouts and all three trace settings:
   - 64 nodes: σ 2,000 3,524,293,521, uniform 3,524,285,377 (Cpre, §301);
   - 128 nodes: 7,048,589,833 and 7,048,592,857 (x128pre, §319);
   - the 2-node smoke test: 110,135,271 and 110,135,912 (x2).
2. **The build at 128 nodes:** untraced rates are 0.95–1.05 of x128pre's quarter-length W 600 runs on the paper's build (σ 2,000 5,958.80, uniform 1,860.49 M ev/s). Rounds take 0.28–0.32 and 0.92–1.10 ms. At 64 nodes the rounds are within 10% of Cp1's (0.25 and 0.53 ms).
3. **Trace cost:** level 4 runs at 0.93–1.00 of untraced, level 5 at 0.85–0.95 (Stampede3: 0.95–0.99 and 0.85–0.90).
4. **Process count sets the round:**
   - 4 × 14 at 128 nodes runs its rounds within ±15% of 8 × 7 at 64 nodes on both workloads.
   - It is faster than 8 × 7 at 128 nodes by at least 10% on σ 2,000 and at least 30% on uniform.
   - At 64 nodes 4 × 14 runs its rounds faster than 8 × 7 on uniform.
5. **σ 2,000 follows §116 and §120,** from 64 to 128 nodes:
   - the late PE contributes by count in at least 90% of waves;
   - the reduction floor grows but stays under 40% of the advance;
   - most of the advance's growth (about +50 µs) is the late PE's time from pickup to contribution;
   - the late PE receives at least 1.1× the median PE's arrivals;
   - no wave finds a passed bucket open with events in transit.
6. **Uniform's GVT-time flush:**
   - It sends about 34 messages per PE per update at 64 nodes and 48 at 128, as stage C's "GVT Update" counts give, and its time grows in proportion.
   - It explains less than half of the round's growth from 64 to 128 nodes (+0.48 ms).
   - The rest is in the late PE's receives and drains after pickup, which at least double per wave. If instead the reduction floor carries the rest (at least 0.2 ms at 128 nodes), this prediction is wrong and the floor is the target.
7. **4 × 14's messages:** uniform carries at least 2.5× 8 × 7's events per htram message at 128 nodes (8 × 7: 4.95). Each destination buffer collects from twice the PEs, and there are half the destinations.

**Jobs, each submitted only after the one before has been read:**

| job | what | nodes | limit | estimate |
|---|---|---|---|---|
| T2 | smoke test: both layouts × both workloads × untraced, level 4 and 5 at 2 nodes, 1 rep, then `trace_summary.py` on its own output (`debug`) | 2 | 0:20 | 5 min, 0.2 node-hours |
| T128 | the design above | 128 | 0:45 | 15–20 min, 32–43 node-hours |

**Decision rules:**
- **T2 fails** (a failed run, a wrong count, a wrong banner, missing trace files, a summary that cannot read a run, or `/tmp` not emptied): T128 is not submitted, and I diagnose it.
- **In T128:**
  - A failed run or a wrong count stops the job, as in stage C.
  - A low probe stops it with exit 0: resubmit once.
  - A traced run with incomplete files is recorded as such and the job goes on, since its rates still count.
- **Budget:** Frontier's total plus every unfinished job's worst case stays under 2,000 node-hours. Now: 601.54 + x256's 384 + T128's 96 + T2's 0.7 = 1,082.2.
- **Layout:** whatever 4 × 14 shows does not change stage C's tables. A layout change at scale would need Devastator at its own best layout too (p512w14 and the like, not built), and that goes to Ritvik.

### §329 · Traced runs on Frontier, results (T2, T128). At 512–1,024 processes Charades' GVT round is latency, not work: every PE contributes as soon as it picks up a result (88–100% of waves). The round is the slowest process's pickup, its GVT-result step and the cross-process reduction, which alone is 44–62% of it. On uniform, 4 × 14 runs 1.35× faster than 8 × 7 at 128 nodes (2026-12-14; T2 6179357, 2 nodes, `debug`; T128 6179397, 128 nodes)

> **Status: current.** §328's two jobs.
> - **Data:**
>   - `jobs/charades-data/frontier/6179357/` (T2) and `6179397/` (T128): logs, `results.txt`, `probes.txt` and `summary.txt` (`trace_summary.py`, run on a login node for T128);
>   - for T128 also `reasons_pestats.txt`: why PEs contributed, and `pe_stats` per rank;
>   - the traces themselves (8.6 GB of per-node tarballs) stay on Lustre in `/lustre/orion/csc710/proj-shared/rrao/pads27/Tt128_6179397/`.
> - **What ran:** `scripts/frontier/traceG.sh` on §320's allgather build.
>   - T2 at 701192e: 12:37:16–12:39:11, 0.06 node-hours.
>   - T128 at 342a519: 13:24:01–13:31:46 (7 min 45 s, 16.53 node-hours, against 15–20 min estimated).

**Checks:**
- **T2 passed all its checks:**
  - 12 runs ok, with x2's counts in both layouts;
  - every traced run's files complete, and `/tmp` empty at the end;
  - the summary read every run.
- **T128:**
  - All 48 runs ok, with one count per workload and node count across both layouts and all three trace settings, exactly the predicted counts.
  - Every traced run's files complete, and no Charades file left in any node's `/tmp`.
  - Probes: 105.68 on 2 nodes, 2,962.28 on 64 (1.005 of stage C's reference) and 5,159.76 on 128 (1.001).

**A. Rates and rounds** (untraced, median of 3 reps; M ev/s, higher is better; ms per GVT round and rounds per run, lower is better):

| workload | cell | processes | M ev/s | ms per round | rounds | events per htram message | efficiency % | run s |
|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 64 nodes, 8 × 7 | 512 | 3,123.2 | 0.250 | 4,518 | 28.1 | 99.90 | 1.13 |
| σ 2,000 | 64 nodes, 4 × 14 | 256 | 3,034.7 | 0.213 | 5,457 | 53.7 | 99.97 | 1.16 |
| σ 2,000 | 128 nodes, 8 × 7 | 1,024 | 6,007.3 | 0.304 | 3,863 | 24.1 | 99.93 | 1.17 |
| σ 2,000 | 128 nodes, 4 × 14 | 512 | 5,923.7 | 0.267 | 4,452 | 41.6 | 99.98 | 1.19 |
| uniform | 64 nodes, 8 × 7 | 512 | 1,782.4 | 0.535 | 3,705 | 7.12 | 97.64 | 1.98 |
| uniform | 64 nodes, 4 × 14 | 256 | 1,546.8 | 0.380 | 6,004 | 17.4 | 99.97 | 2.28 |
| uniform | 128 nodes, 8 × 7 | 1,024 | 1,808.0 | 1.046 | 3,730 | 4.96 | 95.73 | 3.90 |
| uniform | 128 nodes, 4 × 14 | 512 | 2,440.3 | 0.629 | 4,596 | 10.70 | 99.95 | 2.89 |

- **The build at 128 nodes** runs 1.008 (σ 2,000) and 0.972 (uniform) of x128pre's paper-build runs, with stage C's rounds (0.304 and 1.046 ms; stage C 0.30 and 1.01).
- **4 × 14 ÷ 8 × 7:**
  - σ 2,000: 0.97 at 64 nodes and 0.99 at 128;
  - uniform: 0.87 at 64 nodes and **1.35 at 128**.
  
  On uniform the better layout changes between 64 and 128 nodes.
- **Shorter rounds do not always mean a faster run.** On σ 2,000, 4 × 14's rounds are 12–15% shorter, but it runs 15–21% more of them.
- **Uniform's rounds per run do not change with node count at 8 × 7** (3,705 and 3,730; 17.2 buckets per wave in both). Every microsecond added to the round shows in the run time, which doubles (1.98 → 3.90 s).
- **Trace cost:**
  - Level 4 is 0.957–0.993 of untraced.
  - Level 5 is 0.806–0.833 on σ 2,000 and 0.898–0.906 on uniform.
  - **The exception, uniform 8 × 7 at 128 nodes,** where tracing made the run faster: level 4 by 1.04×, and the single level-5 run by 1.37× (2.85 s against 3.83–3.94). Against the untraced runs, that run sent fewer than half as many urgent htram messages (85 M against 199–204 M), 0.23× the window-blocked batches and 0.71× the rollbacks. Slowing each PE a little relieved something. Its section-D numbers below are kept, but they come from a faster run than the untraced ones.

**B. A GVT advance** (µs, waves 10–95%, 2 level-4 reps; §80's definitions; the late PE from `gvt_rec`):

| workload | cell | advance | floor (reduction) | slowest process's work | median process's work | straggler | late PE: pickup / pickup → contribution | median PE of that process: pickup / → contribution | late PE is rank 0 |
|---|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 64, 8 × 7 | 250 | 154 | 92 | 43 | 49 | 30 / 61 | 2 / 38 | 0.96 |
| σ 2,000 | 64, 4 × 14 | 214 | 127 | 83 | 39 | 44 | 27 / 56 | 2 / 31 | 0.68 |
| σ 2,000 | 128, 8 × 7 | 304 | 178 | 115 | 55 | 60 | 52 / 62 | 3 / 48 | 0.94 |
| σ 2,000 | 128, 4 × 14 | 262 | 154 | 102 | 51 | 51 | 19 / 82 | 2 / 44 | 0.92 |
| uniform | 64, 8 × 7 | 533 | 318 | 213 | 104 | 109 | 7 / 205 | 2 / 195 | 0.76 |
| uniform | 64, 4 × 14 | 389 | 193 | 195 | 147 | 48 | 25 / 169 | 1 / 161 | 0.95 |
| uniform | 128, 8 × 7 | 1,017 | 487 | 523 | 183 | 340 | 18 / 457 | 4 / 439 | 0.62 |
| uniform | 128, 4 × 14 | 607 | 268 | 336 | 276 | 60 | 5 / 329 | 2 / 313 | 0.90 |

**What a round is on Frontier:**
- **PEs contribute as soon as they pick up a result.**
  - In 88–100% of all PEs' contributions the reason is "at pickup, idle" (`reasons_pestats.txt`): the PE had nothing left to run inside the window.
  - "By count at pickup" makes up the other 0–12%. A PE never held its contribution for its 128 events.
  - Between pickup and contribution the late PE runs 0–4 events, and its timed drains, receives and rollbacks are near zero.
  - So pickup → contribution is the GVT-result step itself: fossil collection, the GVT-time flush and the controller.
- **The round is therefore three latencies in a row:**
  - the slowest process's pickup;
  - its GVT-result step;
  - the cross-process reduction (the floor).
  
  Pickup + pickup → contribution + floor reproduces the advance within 5% in every cell (σ 2,000 at 128 nodes, 8 × 7: 52 + 62 + 178 = 292 against 304; uniform: 18 + 457 + 487 = 962 against 1,017).
- **The floor is 59–62% of the advance on σ 2,000 and 44–60% on uniform.**
- **This is not Stampede3's regime.** At 16 nodes (32 processes) the late PE contributed after its 128 events in 93–99% of waves, and that work hid a 70 µs floor (§116, §120). On Frontier nothing hides the reduction.
- **No wave waits on events in transit:** 0.000–0.005 of PE 0's waves had events in flight or left a passed bucket open (section E of the summary).

**What grows from 64 to 128 nodes** (8 × 7):
- **σ 2,000: +54 µs per advance.**
  - The floor +24 µs.
  - Rank 0 picks the result up 23 µs later (30 → 52 µs, against 2–3 µs for the median PE). Rank 0 is the late PE in 94–96% of waves, against 14% by chance. Its time per executed event is the median's (1.06 against 1.08 µs; `pe_stats`), so the delay lies outside `execute()`, as on Stampede3 (§84).
  - Pickup → contribution +2 µs.
  - Rounds fall from 4,518 to 3,863 as they lengthen, so the run takes only 1.04× as long (0.97 per node).
- **Uniform: +484 µs per advance.**
  - The slowest process's GVT-result step grows 205 → 457 µs. The whole process is late: the spread inside it is 18–42 µs.
  - The floor grows 318 → 487 µs, 2.7× σ 2,000's 178 µs at the same process count. The same reduction is slower under uniform's traffic.
  - The level-5 run's GVT-time flush sends 26.6 messages per PE per update at 64 nodes and 51.7 at 128, taking 76 and 141 µs (17–18% of the round, PE average).
  - Time in `execute()` per executed event doubles (1.48 → 2.90 µs), while σ 2,000's stays at 1.02–1.08.
  - Efficiency falls 97.6 → 95.7%.

**4 × 14 at 128 nodes against 8 × 7** (uniform):
- **Half the processes give a smaller floor** (268 against 487 µs), a much smaller straggler (60 against 340 µs) and almost no rollbacks (99.95% against 95.7%).
- **Its GVT-time flush** sends 16 messages per PE per update at 12.6 µs each, against 51.7 at 2.7 µs. The shared buffers are fuller (10.7 events per message against 5.0), but each flush costs more, which needs looking into.
- **σ 2,000 barely changes:** the floor is 154 against 178 µs and rank 0's pickup 19 against 52 µs, but more rounds cancel the gain.

**Why Devastator scales better past 64 nodes** (Ritvik's question, 2026-12-14):
- **Charades pays a reduction latency per round, many times more often than Devastator.** Its fixed W (600 on these workloads, against Devastator's 1,000–2,000) advances GVT by about 17 buckets (137 time units) per round. With every PE idle at each pickup, its run time is close to rounds × (pickup + GVT-result step + reduction), and all three grow with process count.
- **Devastator's rounds are 1.7–1.8 ms of event work on σ 2,000 from 1 to 256 nodes** (from its logs). A longer reduction hides inside them.
- **The same mechanism appears on Stampede3 only at 128 processes or fewer**, where it was hidden. That is why Charades scaled better there.

**§328's predictions:**
1. **Right.** One count per workload and node count, exactly the predicted values.
2. **Right.** The build: 1.008 and 0.972; rounds 0.304 and 1.046 ms, and at 64 nodes within 1% of stage C's.
3. **Partly wrong.**
   - Level 4 is in range (0.957–0.993) in 7 of 8 cells.
   - Level 5 is below 0.85 on σ 2,000 (0.806–0.833).
   - Both levels made uniform 8 × 7 at 128 nodes faster.
4. **Right on round time, but rounds are not run time.**
   - 4 × 14 at 128 nodes is within 15% of 8 × 7 at 64 nodes on σ 2,000 (+7%), but not on uniform (+18%).
   - Against 8 × 7 at 128 nodes its rounds are shorter by 12% (σ 2,000) and 40% (uniform).
   - At 64 nodes it is shorter on uniform (0.380 against 0.535 ms).
   - The rates do not follow the rounds on σ 2,000, or on uniform at 64 nodes.
5. **Wrong.**
   - The late PE contributes by count in 10–17% of waves, not 90%.
   - The floor is about 60% of the advance, not under 40%.
   - σ 2,000's growth is the floor and rank 0's pickup, not the late PE's work.
   - Only two parts hold: arrivals (1.15× the median at 128 nodes, 1.07× at 64) and no wave with events in transit.
6. **Partly right.**
   - The GVT-time flush's messages (26.6 and 51.7 per PE per update) and time (76 and 141 µs) grow as predicted, and the flush alone is a small part of the round's growth.
   - But the rest is not in receives and drains after pickup, which are near zero. It is the slowest process's whole GVT-result step (+252 µs) and the floor (+170 µs, 487 µs at 128 nodes, above the 0.2 ms the prediction named). By the prediction's own alternative, the floor is a target.
7. **Wrong at 128 nodes.** 4 × 14 carries 2.16× 8 × 7's events per message on uniform, not 2.5× (2.44× at 64 nodes).

**What this suggests:** none of these is run or decided; each needs Ritvik.
1. **A faster cross-process reduction.** It was hidden on Stampede3 (§118, §120) but is now on the critical path. `--gvt-wave-allreduce` (512 and 1,024 processes are powers of two) or a tree could be tried against the default at 128 nodes in a short job.
2. **Wider windows at scale.** Uniform's rounds per run are fixed by W, so a wider W means fewer rounds, against more rollbacks. Stage C's grids stay as reported (Ritvik, 2026-12-11), so this would be a separate question.
3. **Rank 0's late pickup on σ 2,000,** and why uniform's GVT-result step is 2.5× longer in the slowest process than the median.
4. **4 × 14 at 128 and 256 nodes** helps uniform, but a layout change would need Devastator at its own best layout too (not built).
5. **Uniform's faster traced runs** at 128 nodes point to a feedback between urgent shipments, rollbacks and window stalls that slowing PEs relieves.

**Node-hours:** 16.53 (T128) and 0.06 (T2). Frontier's total is 618.13 of 2,000.

### §330 · The cross-process reduction on the critical path: recursive doubling (`--gvt-wave-allreduce=1`) against the default reduction and broadcast, at 64 and 128 nodes (design, 2026-12-14; written before any runs)

> **Status: design; results in §332.**
> - **Ritvik's request (2026-12-14):** "design and queue the allreduce test", after §329.
> - **Scripts:** `scripts/frontier/traceG.sh a2|a128`, new modes of §328's script, and `scripts/frontier/argv_wrap.sh`. `trace_summary.py` gains a reduction column and an allreduce ÷ default section.

**Why:**
- **§329 found the reduction on the critical path.** At 512–1,024 processes every PE contributes as soon as it picks up a result, so a round is the slowest process's pickup, its GVT-result step and the cross-process reduction. That reduction ("floor") is 44–62% of the round: σ 2,000 154–178 µs, uniform 268–487 µs.
- **Stampede3 tried recursive doubling where nothing gained from it** (§52, §118): at 32 processes the floor was hidden behind the late PE's 128 events, and recursive doubling ran 0.98× the default. Here nothing hides the floor.
- **The two paths:**
  - **Default:** a Charm++ nodegroup reduction up a tree, then a broadcast of the result down a tree. Reconverse's trees take 4 children, so at 1,024 processes that is about 5 hops up and 5 down. Each hop waits for a PE of the receiving process to run the message (§118).
  - **`--gvt-wave-allreduce=1`:** log2 P rounds of pairwise exchange (9 at 512 processes, 10 at 1,024). There is no fan-in at one process and no broadcast, but every round waits for the partner's sums.
  
  All three cells below have power-of-two process counts.

**Design** (one 128-node allocation, as in §328):
- **Cells:** 64 nodes 8 × 7 (512 processes), 128 nodes 8 × 7 (1,024) and 128 nodes 4 × 14 (512).
- **Workloads:** σ 2,000 and uniform at stage C's quarter length, PP 512 (uniform local 1 padded), W 600, Charades on §320's allgather build. These are the same commands as §328's.
- **Per cell, workload and reduction (default, allreduce):** 3 untraced reps, and 1 rep at `--gvt-trace=4 --pe-stats=1` for the advance split and the late PE.
- **Order:**
  - Workloads, layouts and reductions alternate, reversed in even reps.
  - The level-4 runs are in rep 1.
- **Totals:** 16 runs per cell, 48 in all.
- **Launch check:**
  - Every run goes through `argv_wrap.sh`, which prints task 0's command line ("ARGV:") into the run's log and then runs it unchanged. Charades prints nothing when the allreduce is on, only a message when it falls back for a process count that is not a power of two.
  - An allreduce run must show the flag and no fallback message, and a default run must not show the flag. Otherwise the run fails.
- **Probes** as in §328: 2 nodes, then 64 and 128 nodes against stage C's references.
- **Smoke test a2:**
  - Both layouts × both workloads × both reductions × untraced and level 4 at 2 nodes (16 and 8 processes): 16 runs.
  - Then the summary on its own output.

**Measures:**
- **Rates:** allreduce ÷ default (untraced medians), per cell and workload, with rounds per run and ms per round.
- **The advance:** from the level-4 runs. §118 showed that recursive doubling's floor is not comparable with the tree's: the slowest process finds its partners' sums already waiting. So the advance, the late PE's pickup and its pickup → contribution are the comparison, and the floor is reported with that caveat.

**Predictions:**
1. **Counts:** every run commits §328's counts for its workload and node count (2, 64 and 128 nodes).
2. **σ 2,000:**
   - The allreduce shortens the advance by 5–20% at 128 nodes in both layouts and by 0–15% at 64.
   - The rate is 1.00–1.08× the default. Rounds per run rise as rounds shorten (§329), which gives back part of the gain.
3. **Uniform:**
   - Rounds per run are fixed by W (§329), so a shorter advance shows in full in the run time.
   - The allreduce shortens the advance by 10–30% at 128 nodes 8 × 7, where the default floor is 487 µs, and runs 1.05–1.30× the default.
   - At 4 × 14 and at 64 nodes it gains less (1.00–1.15×).
4. **If the allreduce is no faster anywhere,** the hops are not the limit. The wait is then for PEs to run the messages, which recursive doubling does not change, and the next target is when PEs run GVT messages (§118's options 1–3).

**Jobs, each submitted only after the one before has been read:**

| job | what | nodes | limit | estimate |
|---|---|---|---|---|
| a2 | smoke test (`debug`) | 2 | 0:20 | 3 min, 0.1 node-hours |
| a128 | the design above | 128 | 0:40 | 10 min, about 21 node-hours |

**Decision rules:**
- **A failed smoke test** (a failed run, a wrong count, a missing or wrong ARGV line, missing trace files, or a summary error) stops the work. I diagnose it.
- **In a128,** a failed run stops the job.
- **Budget:** Frontier's 618.13 node-hours plus x256's worst case (384) plus a128's (85.3) and a2's (0.7) is 1,088.1, under 2,000.
- **Defaults:** whatever the allreduce shows does not change stage C's runs or the paper's defaults. That goes to Ritvik.

### §332 · The allreduce test, results (a2, a128). Recursive doubling shortens the GVT advance by 11–42% in every cell, but each wave then completes fewer buckets (a wave completes exactly a third of the buckets every PE has passed), so every run takes more rounds. The rate falls on σ 2,000 (0.84–0.95×) and holds on uniform at 512 processes (0.98–1.00×); only uniform at 1,024 processes gains, 1.50× (2026-12-14; a2 6179945, 2 nodes, `debug`; a128 6179957, 128 nodes)

> **Status: current.** §330's two jobs.
> - **Data:**
>   - `jobs/charades-data/frontier/6179945/` (a2) and `6179957/` (a128): logs, `results.txt`, `probes.txt` and `summary.txt` (`trace_summary.py`, run on a login node for a128);
>   - for a128 also `pe_buckets.txt` and the script that wrote it, `pe_buckets.py`: per-PE time and contribution reasons from `pe_stats` and `gvt_rec`, and PE 0's buckets per wave from `gvt_trace.csv`;
>   - the a128 traces (5.1 GB of per-node tarballs) stay on Lustre in `/lustre/orion/csc710/proj-shared/rrao/pads27/Ta128_6179957/`.
> - **What ran:** `scripts/frontier/traceG.sh` on §320's allgather build.
>   - a2 at 36d166b: 14:05:56–14:08:15, 0.08 node-hours.
>   - a128 at e490bb9: 15:54:14–16:13:38 (19 min 24 s, 41.39 node-hours, against 10 min and 21 node-hours estimated; 12 minutes of it were one stall, below).

**Checks:**
- **a2 passed all its checks:**
  - 16 runs ok, with x2's counts;
  - each run's ARGV line showed its reduction, and no run printed the fallback message;
  - traces complete, `/tmp` empty, and the summary read every run.
  
  At 2 nodes the allreduce ran 0.993–1.019 of the default.
- **a128:**
  - All 48 runs ok, with exactly §328's counts for each workload and node count.
  - The ARGV lines show the flag on every allreduce run and on no default run, and no run printed the fallback message. The status check requires all of this.
  - Every traced run's files complete, and no Charades file left in any node's `/tmp`.
  - Probes: 106.36 on 2 nodes, 2,976.03 on 64 (1.010 of stage C's reference) and 5,218.48 on 128 (1.012).
  - The default runs repeat §329's T128 to within 3% (0.973–1.013). At 128 nodes they run 1.009 (σ 2,000) and 0.984 (uniform) of x128pre's paper-build runs, with stage C's rounds (1.01).
  - Level 4 runs at 0.941–1.031 of untraced.
- **A 12-minute stall:**
  - The 128-node probe ended at 15:56:41, and `ctl_sweep.sh` wrote its CSV row at 15:56:42. Its next line, to its log on Lustre, is stamped 16:08:34, and no Slurm step ran in between (steps 37 and 38). The most likely cause is a Lustre write stall.
  - It cost 25.4 node-hours of idle allocation and touched no run: the probe had finished, and every later run is in range.
  - It appears in no other job of this campaign: T128 and x128 have no gap over a minute between steps.

**A. Rates and rounds** (untraced, median of 3 reps; M ev/s and allreduce ÷ default, higher is better; ms per round and rounds per run, default → allreduce, lower is better):

| workload | cell | processes | default | allreduce | allreduce ÷ default | ms per round | rounds | efficiency % |
|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 64 nodes, 8 × 7 | 512 | 3,038.4 | 2,541.2 | **0.836** | 0.242 → 0.184 | 4,790 → 7,506 | 99.90 → 99.91 |
| σ 2,000 | 128 nodes, 8 × 7 | 1,024 | 6,011.6 | 5,256.6 | **0.874** | 0.302 → 0.220 | 3,873 → 6,084 | 99.93 → 99.92 |
| σ 2,000 | 128 nodes, 4 × 14 | 512 | 5,953.3 | 5,663.7 | 0.951 | 0.265 → 0.216 | 4,457 → 5,728 | 99.98 → 99.97 |
| uniform | 64 nodes, 8 × 7 | 512 | 1,794.1 | 1,787.9 | 0.997 | 0.523 → 0.302 | 3,744 → 6,499 | 97.76 → 99.54 |
| uniform | 128 nodes, 8 × 7 | 1,024 | 1,831.1 | 2,740.5 | **1.497** | 1.024 → 0.607 | 3,760 → 4,220 | 95.81 → 97.37 |
| uniform | 128 nodes, 4 × 14 | 512 | 2,431.5 | 2,385.3 | 0.981 | 0.603 → 0.466 | 4,811 → 6,353 | 99.95 → 99.92 |

- **The reps do not overlap between the reductions** in the three bold cells:
  - σ 2,000 at 64 nodes: 2,495–2,806 against 3,000–3,080;
  - σ 2,000 at 128 nodes, 8 × 7: 5,058–5,414 against 6,010–6,036;
  - uniform at 128 nodes, 8 × 7: 2,729–2,750 against 1,800–1,845.
  
  σ 2,000 at 4 × 14 and uniform at 64 nodes overlap. Uniform at 4 × 14 just misses (2,368–2,420 against 2,423–2,441).
- **Every round is shorter with the allreduce (0.58–0.82×), and every run takes more of them (1.12–1.74×).** The run is faster only where rounds rise least: uniform at 1,024 processes.
- **Uniform 8 × 7 at 128 nodes with the allreduce (2,740.5) is the fastest Charades uniform run at 128 nodes so far.** Before it: x128's controller 2,391.83 (§327, full length) and T128's 4 × 14 2,440.3 (§329). Per node it runs 0.76 of 64 nodes' rate, against 0.51 with the default.

**B. A GVT advance** (µs, waves 10–95%, the level-4 rep; §80's definitions. The late PE and the median PE of its process come from `gvt_rec`; "by count" is the share of waves in which the late PE contributed after its 128 events. Buckets come from PE 0's `gvt_trace.csv` (`pe_buckets.txt`): valid = buckets every PE had passed, completed = buckets the wave completed):

| workload | cell | reduction | advance | floor | late PE: pickup / → contribution | median PE: → contribution | late PE by count | valid | completed per wave |
|---|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 64, 8 × 7 | default | 236 | 147 | 26 / 59 | 35 | 0.07 | 38.2 | 12.7 |
| | | allreduce | 189 | 73 | 20 / 87 | 24 | 0.64 | 26.8 | 8.9 |
| σ 2,000 | 128, 8 × 7 | default | 301 | 173 | 58 / 61 | 49 | 0.13 | 49.1 | 16.3 |
| | | allreduce | 231 | 101 | 66 / 30 | 37 | 0.03 | 34.1 | 11.4 |
| σ 2,000 | 128, 4 × 14 | default | 249 | 149 | 16 / 79 | 41 | 0.05 | 38.3 | 12.7 |
| | | allreduce | 222 | 106 | 37 / 59 | 35 | 0.22 | 34.3 | 11.4 |
| uniform | 64, 8 × 7 | default | 525 | 308 | 10 / 204 | 196 | 0.07 | 50.9 | 17.0 |
| | | allreduce | 303 | 114 | 57 / 114 | 97 | 0.47 | 28.4 | 9.5 |
| uniform | 128, 8 × 7 | default | 1,005 | 468 | 19 / 483 | 470 | 0.02 | 51.1 | 17.0 |
| | | allreduce | 612 | 272 | 52 / 236 | 241 | 0.25 | 45.6 | 15.2 |
| uniform | 128, 4 × 14 | default | 599 | 265 | 5 / 323 | 308 | 0.02 | 39.0 | 13.0 |
| | | allreduce | 458 | 170 | 60 / 212 | 212 | 0.22 | 29.5 | 9.8 |

**What the allreduce changes:**
- **The advance is shorter in every cell:**
  - σ 2,000: by 20% at 64 nodes, 23% at 128 nodes 8 × 7 and 11% at 4 × 14;
  - uniform: by 42%, 39% and 24%.
  
  The floor falls 29–63%. §118's caveat holds: under recursive doubling the slowest process finds its partners' sums already waiting, so its floor is not the tree's.
- **The late PE is busier.** In five of six cells it contributes by count in 22–64% of waves, against 2–7% with the default. That is a step back toward Stampede3's regime, where the late PE's work hid the reduction (§116, §120). The exception is σ 2,000 8 × 7 at 128 nodes (0.03), where rank 0's late pickup (66 µs) still sets the round.

**Why shorter rounds do not give faster runs:**
- **A wave completes exactly a third of the buckets every PE has passed:** completed ÷ valid is 0.332–0.333 in all 12 traced runs. This is the bookkeeping §59–60 found on Stampede3. With `--gvt-ask-ahead` off (the default), a wave reports counts only for the buckets the previous wave left open, so a bucket completes about three waves after every PE has passed it.
- **So a round advances GVT by valid ÷ 3 buckets, and valid falls when rounds shorten:** the slowest PE has got less far when it contributes.
  - On σ 2,000 valid falls 38 → 27, 49 → 34 and 38 → 34 buckets.
  - On uniform at 512 processes it falls 51 → 28 and 39 → 30.
  
  Rounds per run rise roughly in proportion (1.29–1.74×), which cancels the shorter round or more.
- **Uniform at 1,024 processes is the exception:** valid stays near the default's (51 → 46), so the 41% shorter round shows almost in full (rounds 1.12×, rate 1.50×). The default's 1.02 ms round there was much longer than the slowest PE needed to reach about 50 buckets.
- **§329's "uniform's rounds per run are fixed by W" needs a condition.** The window holds 75 buckets at W 600. The rounds stay fixed only while rounds are long enough for the slowest PE to get as far as it did with the default: valid 51 at both 64 and 128 nodes, so 17 buckets (136 time units) per wave and about 512,000 ÷ 136 ≈ 3,765 rounds. With the allreduce's shorter rounds at 512 processes it reaches 28–30 buckets.

**Time per executed event** (`pe_stats`, all PEs except rank 0; `exec_s` brackets the whole of `execute_pass()`, including the GVT-result step in `poll()`):
- **σ 2,000 at 8 × 7:** +13% (1.055 → 1.196 µs) at 64 nodes and +10% (1.049 → 1.154) at 128, about the rate loss.
  - The average PE's GVT-result step gets shorter (33 → 24 and 45 → 33 µs) but runs more often. That accounts for under a tenth of the extra time per PE at 64 nodes (+0.01 of +0.14 s).
  - Level 4 does not split the rest.
  - At 4 × 14 the time per event is unchanged (1.132 → 1.124).
- **Uniform 8 × 7 at 128 nodes: −34%** (2.913 → 1.936 µs), back toward 64 nodes' 1.48–1.58.
  - The slowest process's GVT-result step halves (late PE 483 → 236 µs, the median PE of that process 470 → 241). The average PE's (the PEs of the first 8 nodes) stays at 225 µs.
  - With the default, the slowest process's step was 2.1× the average PE's. With the allreduce it is about the average. The straggler falls 350 → 136 µs.
  - Where inside `execute_pass()` the rest of the saving lies, level 4 does not say.

**§330's predictions:**
1. **Right.** All 48 runs commit exactly §328's counts.
2. **Wrong.**
   - The advance shortened more than predicted: 20% at 64 nodes against 0–15%, and 23% at 128 nodes 8 × 7 against 5–20%. 4 × 14's 11% is in range.
   - But the rate fell to 0.84–0.95× instead of 1.00–1.08×. Rounds rose 1.29–1.57× and gave back all of the gain and more, not part of it.
3. **Partly right.**
   - Uniform 8 × 7 at 128 nodes gains, and by more than predicted: the advance is 39% shorter (predicted 10–30%) and the rate 1.50× (predicted 1.05–1.30×).
   - 4 × 14 and 64 nodes run 0.98× and 1.00×: at the bottom of 1.00–1.15× or just below it.
   - "Rounds per run are fixed by W" is wrong for the allreduce: they rise 1.12–1.74×.
4. **Not met as stated,** since the allreduce is faster in one cell. The hops are a real part of the round, since the advance falls 11–42%. But in five of six cells a shorter round does not make a faster run, because each wave completes only a third of the buckets every PE has passed.

**What this suggests** (none of these is run or decided; each needs Ritvik):
1. **Ask ahead at scale.**
   - `--gvt-ask-ahead=-1` lets a bucket complete one wave after every PE has passed it, instead of about three.
   - On Stampede3 it gained little (§60: 0.90–1.05×), because passed buckets still had events in transit.
   - On Frontier at 512–1,024 processes, only 0.000–0.004 of PE 0's waves had events in transit or left a passed bucket open (summary, section E), so the three-wave limit may bind here.
   - A short job like a128, with ask-ahead off and on under each reduction, would test it.
2. **The allreduce for uniform at 1,024 processes and above.**
   - It runs 1.50× the default at 128 nodes.
   - 256 nodes at 8 × 7 is 2,048 processes, a power of two, and it is where uniform collapses (§324).
   - Using the allreduce in the reported runs would change a default. Stage C's runs and the paper's defaults are unchanged (§330's decision rules).
3. **Why the default slows uniform at 1,024 processes:** the slowest process's GVT-result step is 2.1× the average PE's, and every PE's `execute_pass()` takes 1.5× as long per event as with the allreduce. A level-5 run of that cell under each reduction would split `execute_pass()`.

**Node-hours:** 41.39 (a128) and 0.08 (a2). Frontier's total is 659.60 of 2,000.

### §333 · Count waves that ask ahead at 512–1,024 processes: `--gvt-ask-ahead=-1` with each cross-process reduction, at 64 and 128 nodes (design, 2026-12-14; written before any runs)

> **Status: design; results in §339.**
> - **Ritvik's request (2026-12-14):** "design and queue the ask-ahead test", after §332.
> - **k2:** the first attempt (6181264, 2026-12-14) failed before any run: Slurm's primary controller was down, and the probe's `srun` got "Unable to confirm allocation ... Socket timed out" (`jobs/charades-data/frontier/6181264/`). Paused by Ritvik for the OLCF system issue and resubmitted unchanged on 2026-12-16.
> - **k2 6189644 passed** (`jobs/charades-data/frontier/6189644/`):
>   - 32 runs ok with x2's counts in all four arms; the ARGV checks passed; traces complete; `/tmp` empty; the summary read every run.
>   - The ask-ahead arms ask about 77 buckets, and completed ÷ valid is exactly 0.500 (0.333 without), as the code gives.
>   - At 2 nodes, though, completed per wave is unchanged (8.31–8.35), because valid fell from 25.0 to 16.6–16.7. That is the progress-bound reading below.
>   - There ask-ahead ran 0.947–0.952 of the same reduction without it (one rep each): rounds 5% longer, efficiency 0.3–0.4 points lower.
> - **k128 6189660** queued (128 nodes, limit 0:45).
> - **Scripts:** `scripts/frontier/traceG.sh k2|k128`, new modes of §328's script. `trace_summary.py` gains asked, valid and completed ÷ valid in section E, and a section K (ask-ahead against off, under each reduction).

**Why:**
- **§332 found the count waves' bookkeeping on the critical path.** A wave completes exactly a third of the buckets every PE has passed (completed ÷ valid 0.333 in all 12 a128 traces). So the allreduce's 11–42% shorter advance came back as 1.12–1.74× more rounds.
- **Where the third comes from** (`BucketGVT::wave_done`): a bucket completes at wave k only if every PE had passed it at wave k − 1, wave k − 1 reported its counts, and the counts match. In a128 the counts always matched (`completed` = `prev_valid` in nearly every wave, events in transit in 0.000–0.004 of waves). So the limit is which buckets wave k − 1 reported.
  - With `--gvt-ask-ahead` off (the default), a wave reports only the buckets the previous wave left open: asked(k) = valid(k) − c(k). Then c(k + 1) = asked(k) − c(k), and in steady state c = valid ÷ 3.
  - With `--gvt-ask-ahead=-1`, a wave reports every bucket up to the window (W ÷ bucket + 2 = 77 at W 600). Then c(k + 1) = valid(k) − c(k), and c = valid ÷ 2.
- **What sets valid at 512–1,024 processes** (a128's traces): at pickup PE 0 sits at the old window's edge, so `passed0` = W_b − c (W_b = 75 buckets). For example, uniform: 58 = 75 − 17; σ 2,000 at 64 nodes: 61.6 against 62.3. The slowest PE trails that edge by δ, so valid = W_b − c − δ.
  - Default: c = (W_b − δ) ÷ 4.
  - Ask-ahead: c = (W_b − δ) ÷ 3, which is 4/3 of the default at the same δ, and at most 25 buckets.
  - In a128 δ was 7–10 buckets where the slowest PE nearly kept up with the window (uniform 8 × 7, σ 2,000 at 128 nodes 8 × 7) and 23–24 elsewhere with the default; with the allreduce it was 14 (uniform at 1,024 processes) and 29–39 elsewhere.
- **On Stampede3 (§60)** ask-ahead moved completion only from 7.5 to 8.4–8.9 buckets per wave (0.90–1.05×), because events in transit held passed buckets open. Frontier at this scale has almost none, so the 4/3 may show here.

**Design** (one 128-node allocation, as in §330):
- **Cells, workloads and commands:** a128's. That is 64 nodes 8 × 7 (512 processes), 128 nodes 8 × 7 (1,024) and 128 nodes 4 × 14 (512); σ 2,000 and uniform at stage C's quarter length, PP 512 (uniform local 1 padded), W 600; Charades on §320's allgather build.
- **Four arms:**
  - nw: the default reduction;
  - ar: `--gvt-wave-allreduce=1`;
  - nwk: `--gvt-ask-ahead=-1`;
  - ark: both flags.
  
  nw and ar repeat a128 in the same allocation as the ask-ahead arms.
- **Per cell, workload and arm:** 3 untraced reps, and 1 rep at `--gvt-trace=4 --pe-stats=1` (PE 0's buckets per wave, the advance split, the late PE).
- **Order:**
  - Workloads, layouts and arms alternate, reversed in even reps.
  - The level-4 runs are in rep 1.
- **Totals:** 32 runs per cell, 96 in all.
- **Launch check:** every run goes through `argv_wrap.sh`. Its ARGV line must show exactly the arm's flags: `--gvt-wave-allreduce=1` on ar and ark only, `--gvt-ask-ahead=-1` on nwk and ark only, and no fallback message. Otherwise the run fails (status `no_allreduce`, `wrong_reduction` or `wrong_ask_ahead`).
- **Probes** as in §328: 2 nodes, then 64 and 128 nodes against stage C's references.
- **Smoke test k2:**
  - Both layouts × both workloads × four arms × untraced and level 4 at 2 nodes (16 and 8 processes, both powers of two): 32 runs.
  - Then the summary on its own output, which must show asked = 77 in the ask-ahead arms.
- **Script checks before submitting:**
  - Dry runs of t2, t128, a2 and a128 plan the same runs as before the change; k2 plans 32 runs and k128 96.
  - The summary on a2's data is unchanged outside section E's new fields.
  - On a synthetic job (a2's runs again as nwk and ark), section K reads every arm (ratios 1.000).

**Measures:**
- **Rates:** each ask-ahead arm ÷ the same reduction without it (nwk ÷ nw, ark ÷ ar), ark ÷ nwk, and ark ÷ nw (untraced medians), with rounds per run and ms per round.
- **Buckets** (PE 0's `gvt_trace.csv`, level 4): asked, valid, completed per wave, completed ÷ valid, and δ = 75 − completed − valid.
- **The advance and the late PE** as in §332.

**Predictions:**
1. **Counts:** every run commits §328's counts for its workload and node count. Asking ahead changes when buckets complete, not which events commit (§60's G4).
2. **The bookkeeping:**
   - In the ask-ahead arms asked is 77 except near the end of a run.
   - completed ÷ valid is 0.45–0.50 in every cell and workload, against 0.333 without.
3. **Buckets per wave and rounds** (nwk against nw, and ark against ar):
   - Completed per wave rises 1.10–1.33× and never exceeds 25.
   - Rounds per run fall to 0.75–0.92×.
   - The rise is largest where δ is small: uniform 8 × 7 and σ 2,000 at 128 nodes 8 × 7 under the default reduction, and uniform at 1,024 processes under the allreduce.
4. **Rates with the default reduction (nwk ÷ nw):**
   - σ 2,000: 1.00–1.15×.
   - Uniform: 1.05–1.20×.
   - Each round now commits up to 4/3 the events, so the GVT-result step grows, and the PEs, already busy 75–88% of the time inside `execute_pass()` (§332), approach being busy throughout. So less than the 1.33× fewer rounds would give.
5. **Rates with the allreduce:**
   - ark ÷ ar is 1.00–1.10× at 512 processes, where with the allreduce the slowest PE is behind by its work (δ 29–39, late PE by count 22–64%). There the bookkeeping is not what holds it back.
   - At uniform 1,024 processes ark ÷ ar is 1.05–1.20×.
   - ark ÷ nwk:
     - σ 2,000: 0.85–1.00×, still not faster;
     - uniform at 1,024 processes: 1.20–1.50×;
     - uniform at 512 processes: 0.95–1.05×.
   - The fastest arm is nwk in the σ 2,000 cells and in uniform at 512 processes, and ark in uniform at 1,024 processes.
6. **Efficiency** changes by less than 1 point with ask-ahead. The window still bounds optimism from GVT.

**How to read the outcome:**
- **completed ÷ valid stays at 0.333:** the option is not taking effect. Check asked (77) and the ARGV lines.
- **completed ÷ valid stays below 0.45 with asked at 77:** events in transit hold passed buckets open, as on Stampede3 (§60). The transit columns will show it.
- **completed ÷ valid near 0.5 but completed per wave not up** (δ grows by as much): the slowest PE's own progress per round sets the pace, and the bookkeeping only sets how far GVT trails it.

**Jobs, each submitted only after the one before has been read:**

| job | what | nodes | limit | estimate |
|---|---|---|---|---|
| k2 | smoke test (`debug`) | 2 | 0:20 | 5 min, 0.2 node-hours |
| k128 | the design above | 128 | 0:45 | 16 min (a128 ran 7 s per run at 64 nodes and 9 s at 128), about 34 node-hours |

**Decision rules:**
- **A failed smoke test** stops the work, and I diagnose it. Failures: a failed run, a wrong count, a missing or wrong ARGV line, asked not 77 in an ask-ahead arm, missing trace files, or a summary error.
- **In k128,** a failed run stops the job.
- **Budget:** Frontier's 659.60 node-hours plus x256's worst case (384), k128's (96) and k2's (0.7) is 1,140.3, under 2,000.
- **Defaults:** whatever ask-ahead shows does not change stage C's runs or the paper's defaults. That goes to Ritvik.

### §336 · Stage C on Anvil, Ca and Cb: both stopped at their 2-node probe (2026-12-16; jobs 22736514 and 22736515, wide)

> **Status: current.** Results of Ca and Cb (§312's design; caps and projections in §325). Both jobs stopped at their 2-node probe, as the stop rule says, before any timing run. Charades ran at 63.24 and 59.16 M ev/s against a stop line of 180.8. Both probes ran on the same two nodes, a[381-382], 4 min apart. They are the fifth and sixth 2-node Charades runs on Anvil to run about 3× slow (§306/§311, §316, §325). §312's rule sends a second slow probe to Ritvik, so neither job was resubmitted; the next step is his decision.

**Jobs** (`wide`, 16 nodes a[373,381-383,405,417,419,482-483,495,499,516,523,919,926,957], the same set for both):
- **Ca 22736514:** 2026-12-14 18:43:48–18:44:20 (32 s), 18.2 SUs.
- **Cb 22736515:** 18:47:48–18:48:22 (34 s), 19.3 SUs.
- Each ran only its probe, `probe_n2` (step .0 on a[381-382]), committed the right count (944,120,483), and stopped with exit 0 ("slow allocation").
- **Data:** `jobs/charades-data/anvil/22736514/` and `22736515/` (log, `probes.txt`, the probe's CSV and sweep log).

**The slow probes against the normal ones** (Charades, 2 nodes, σ 2,000, PP 512, W 400; same build and settings in every job; rates in M committed ev/s, higher is better):

| job | probe nodes | rate (M ev/s) | execution (s) | GVT rounds | ms per round | rolled back | events per htram message |
|---|---|---|---|---|---|---|---|
| Cpre 22643111 (§316) | a[740,749] | 208.20 | 4.53 | 26,304 | 0.17 | 781,659 | 60.16 |
| Cpre1 22675334 (§325) | a[434,501] | 199.74 | 4.73 | 25,932 | 0.18 | 743,509 | 58.35 |
| Cpre1 22655261 (§316), slow | a[484,486] | 69.06 | 13.67 | 23,933 | 0.57 | 1,371,158 | 49.96 |
| Ca 22736514, slow | a[381-382] | 63.24 | 14.93 | 23,760 | 0.63 | 1,727,980 | 50.49 |
| Cb 22736515, slow | a[381-382] | 59.16 | 15.96 | 23,540 | 0.68 | 2,138,199 | 50.78 |

- **The signature repeats.** The three slow probes ran 0.28–0.35 of the normal rate and committed the same events in 8–11% fewer GVT rounds. Each round took 3.1–3.9× longer.
- **Not rollbacks:** there were 1.8–2.9× as many rolled-back events, but efficiency is still 99.8%.
- **Aggregation filled less:** each htram message carried about 50 events instead of 58–60.
- **Not one node:** the three slow probes and §306's slow runs (a[716,875]) share no node, and the normal probes ran on other nodes again.
- **Unknown:** whether a slow probe is slow from start to end or has a slow phase. Charades prints no per-second status, so the CSV gives only whole-run totals.
- **Like Devastator's slow phases on Stampede3** (§323, §335): the same work in about the same number of rounds, each much longer. Here the factor is about 3.5, not 20–40. Whether the two share a cause is not known: different machines, networks and runtimes.
- **Two slow probes on the same pair 4 min apart** suggest a condition that lasts minutes on those nodes. A rerun-once rule, like §334's, would probably not have rescued Ca.

**What is known about Charades' 3× slow runs on Anvil, all at 2 nodes:**
- §306, §311: 22631836, stage B part 2's first attempt, stopped at its 2-node probe (3.3× slow on a[716,875]).
- §316: 22655261, Cpre1's first attempt, stopped at its 2-node probe (above).
- §325: two single runs in Cpre1's 2-node stream (σ 2,000 at 74.7 M ev/s against 195.8; uniform at 51.2 against 180.4), each between normal runs on the same nodes.
- Here: both probes, on one pair.
- Larger runs: no 4–16-node Charades run on Anvil has been seen 3× slow. Cpre1's other variation was within 0.8–1.25 except at 2 nodes. But 2 nodes is also where most short runs and every probe have run.

**Cost:** 37.5 SUs for both. This work has used about 1,405 of its 20,000 SUs; asc050025's balance was 42,397.6 on 2026-12-16.

**Decision (Ritvik's):**
- (a) Resubmit Ca and Cb unchanged. They will probably get other nodes, and a probe stop costs about 19 SUs. If the slow mode is common, the 2-node stream's 5 reps may include slow runs, which the medians absorb if they are single runs.
- (b) First, a short 2-node diagnostic job on Anvil to find what changes in a slow Charades run (per-second GVT and network counters, as STALL did for Devastator), then Ca and Cb.
- (c) Both: resubmit Ca and Cb now, and run the diagnostic alongside.

**Decision, 2026-12-16:** Ritvik chose (c) ("yes, resubmit Ca and Cb and write the diagnostic design"). Resubmitted unchanged the same day: Ca **22802027** (`sbatch -p wide -t 3:45:00 stageC.sh a`), Cb **22802028** (`sbatch -p wide -t 1:45:00 stageC.sh b`). Anvil's scripts were checked against their md5s (stageC 4dc9a11b, run_deva 9f558245, env 108c9321, ctl_sweep e808c58a, caps 67d0a2b7), and `check_job_script.sh` passed on the script and both submit lines. The diagnostic's design follows in its own section.

### §337 · Charades' 3× slow 2-node runs on Anvil: a diagnostic job (design, 2026-12-16; written before any runs)

> **Status: design; results in §341** (ran 2026-12-16, 26 min 21 s). Ritvik asked for it on 2026-12-16, after §336 ("yes, resubmit Ca and Cb and write the diagnostic design"), and approved it the same day ("yes, submit the diagnostic job"). Submitted 2026-12-16 as **22802817** (`sbatch /anvil/scratch/x-rrao/pads27/scripts/slowdiag.sh`; `check_job_script.sh --step-nodelist` and `--cmd` passed; md5s on Anvil: slowdiag 79d398dc, env 108c9321, run_deva 9f558245, ctl_sweep e808c58a). Job SD: `scripts/anvil/slowdiag.sh` (md5 79d398dc, copied to `$P/scripts/` on Anvil, md5 checked there). Its partition is `wide`: `sbatch --test-only` projected `wholenode` to start on 2026-12-26 and `wide` on 2026-12-16 at 18:40.

**Question.** Six times, a 2-node Charades run on Anvil has run about 3× slow (§336): the same work in 8–11% fewer GVT rounds, each 3.1–3.9× longer, with about 50 events per htram message instead of 58–60. What changes during such a run?
- **Is it slow throughout, or in a phase?**
- **Which process is late in each round?**
- **Does the network show retries, or a receiver without buffers?**
- **Is anything else using the nodes' cores?**
- **Is Devastator slow on the same nodes at the same time?**

**Design.** 9 nodes (`wide`, 35 min). Node 0 is idle: it runs the batch script, and steps start from it. The other eight form four pairs from the job's own node list: P1 = nodes 1–2, P2 = 3–4, P3 = 5–6 and P4 = 7–8.
- **Phase A:** each pair alone in turn runs one Charades run. These are the job's first runs on those nodes. Four of the seven stage-B/C 2-node probes, each the first run of its job, were slow; Cpre1's later 2-node runs had only two.
- **Phase B:** the four pairs side by side, as stage C's streams run. Each pair repeats a Charades run, then a Devastator run, until 10 min are left.
- **Phase C:** each pair alone again runs one Charades run, as a comparison with phase A.
- **The Charades run** is stage C's 2-node probe exactly: σ 2,000, PP 512, W 400, full length, which commits 944,120,483. Its launch is stage C's: 8 × 15 per node, `+pemap 1-15,17-31,…,113-127 +lci_ndevices 15 +mempool_remote_free`, `srun --mpi=pmi2 --chdir=/tmp`. It adds `--gvt-trace=2 --pe-stats=1`, which record:
  - PE 0's time for each count wave (`gvt_trace.csv`);
  - each process's times for each wave (`gvt_waves_<process>.csv`: its first and last contribution, its last PE, when the result arrived);
  - per-PE totals (`pe_stats.csv`).

  At level 2 the trace cost nothing measurable on Stampede3 (traced ÷ untraced 0.92–1.06, median 1.00; §80). After each run, both nodes' trace files are tarred from `/tmp` into the run's folder, and Charades' files in `/tmp` are deleted.
- **The Devastator run:** σ 2,000, 16 × 7 per node (stage C's layout), W 2,000, full length, through `run_deva.sh`. It prints rank 0's status line every second (`deva_chitter_secs=1`; §331: no measurable cost).
- **A sampler on every node:** `srun --overlap`, one task per node, a script the job writes. Every second it appends one line with:
  - every file in the InfiniBand port's `counters/` and `hw_counters/`, including `port_xmit_wait`, the error counters, `out_of_buffer` (a packet arrived with no receive buffer posted), `rnr_nak_retry_err`, `local_ack_timeout_err`, `out_of_sequence`, `packet_seq_err` and `duplicate_request`;
  - `/proc/stat`'s cpu line;
  - the load average.

  Every 5 s it also writes the five busiest processes that are not this user's. Each line is written as it is taken, so stopping the sampler (`scancel --signal=TERM` on its step) loses nothing. STALL's sampler lost its end-of-job dumps (§323); this one has none to lose.

  The counters cover all of a node's InfiniBand traffic, including the file system's. Slow and normal runs are compared on the same nodes.
- **Placement:** steps name their pair's nodes with `--nodelist`, from this job's own node list (Anvil only, approved by Ritvik 2026-12-11; `check_job_script.sh --step-nodelist`). The job itself never requests nodes. At the end, `sacct` checks that every 2-node step ran on a pair and the rest on all 9 nodes.
- **Stops (exit 1):**
  - a failed run;
  - a wrong count (Charades must commit 944,120,483, and Devastator one count);
  - a Charades run without its 1 + 16 trace files;
  - a sampler that has written nothing on some node after 20 s;
  - a full-node step (8 tasks × 16 cores per node) that cannot start beside the sampler within 90 s.

  Every stop still runs the end steps: stop the sampler, empty `/tmp`, check placement, summarize.
- **Timing guards:** a phase-B cycle starts only with 10 min left; a phase-C run only with 5 min left.
- **The job's own summary:**
  - Charades runs under 0.5 × the job's median rate are flagged slow;
  - Devastator runs are flagged slow under 0.5 × its median, or with 2 or more consecutive status lines under 0.15 of the run's highest (§334's rule).

**Analysis, after the job** (on the Mac, from the copied folder), for each slow Charades run against the normal runs on the same pair:
1. Wave times over the run (`gvt_trace.csv`): slow from start to end, or a slow phase?
2. Per process (`gvt_waves_*.csv`): how often each process is the last to contribute; and where the extra time goes: in each process's own work (last contribution minus the previous result), or in waiting for the result.
3. The pair's InfiniBand counters, summed over the run's start-to-end window (per second of run), against normal runs.
4. Busy processes that are not ours, and `/proc/stat`'s irq, softirq and steal, during the run.
5. Devastator on the same pair just before and after, and the other pairs' runs at the same time.

**What each cause would look like:**
- **H1, network retries or a receiver without buffers:** `out_of_buffer`, `rnr_nak_retry_err`, `local_ack_timeout_err` or `out_of_sequence` rise on the pair during slow runs and not during normal ones. Every process waits longer for the round's result.
- **H2, a node or link problem on the pair:** Devastator on the same pair is slow too, or has a slow phase, at the same time. `port_xmit_wait` or the link error counters rise.
- **H3, CPU interference:** a process that is not ours is busy on one of the pair's nodes (or irq, softirq or steal rises there). That node's processes are the last to contribute in most rounds.
- **H4, inside Charades, Reconverse or LCI:** none of the above shows. The trace then says whether one process is late (its own work grows) or all of them wait (delivery).

**Mac checks** (a stub harness: fake `srun`, `ctl_sweep.sh`, Slurm commands, `hostname` and `ps`; each fake node has its own `/tmp`; trace files are written by the fake Charades run; Devastator status lines come from the fake `srun`):
- **The dry run** prints the plan: P1–P4 on nodes 1–8, phases A, B and C.
- **A full run:**
  - the sampler wrote 9 files and a line per second each, then stopped through `scancel --signal=TERM`;
  - a full-node step ran beside it;
  - phase A ran 4 runs, phase B 54–55 cycles per pair, and phase C 4 runs;
  - each Charades run's 1 + 16 trace files were tarred per node;
  - every fake `/tmp` was empty at the end;
  - all 676 steps were on a pair or on all nodes.

  The summary flagged exactly the injected slow runs: 2 Charades runs (phase A on P2, and phase B) and 1 Devastator run with 3 slow status lines.
- **Each stop path** stopped the job with exit 1 and still ran the end steps, leaving no sampler running:
  - a Charades run without trace files (phase A);
  - a failed run in phase B (the other pairs stopped at their next check);
  - a sampler that wrote nothing;
  - a step refused beside the sampler.
- **`check_job_script.sh --step-nodelist`** passes (4 step lines with `--nodelist`), as does `--cmd` on the submit line.

**Predictions** (written before any run):
1. **The checks pass,** and every run commits its count:
   - Charades commits 944,120,483, and Devastator one count;
   - every Charades run has 1 + 16 trace files;
   - the sampler writes about one line a second on all 9 nodes;
   - every step is on its pair, and `/tmp` is empty at the end.
2. **Normal traced Charades runs** run at 190–215 M ev/s, like the untraced probes of Cpre (208.20) and Cpre1 (199.74), so the trace costs nothing measurable.
3. **At least one Charades run is slow** (likely, not certain).
   - About 180 Charades runs are expected (8 in phases A and C, about 44 cycles × 4 pairs in phase B). Slow runs have appeared in about 15% of 2-node runs after a job's first one, and in 4 of 7 first runs.
   - If none is slow, the job is inconclusive.
   - If slow runs come only in phase A, the cause is tied to a job's start.
4. **A slow run is slow from start to end,** with no slow phase: Ca's and Cb's probes on the same pair, 4 min apart, were both slow.
5. **The cause:** I expect H1 or H4, a delivery problem rather than a computing one. The slow probes carried fewer events per message, which points to messages arriving late rather than PEs computing slowly. Devastator has not been seen 3× slow on Anvil (§325: 0.79–1.58 of Cpre), which argues against H2, though the two have rarely run on the same pair at the same time.
6. **Cost:** about 27 min of the 35-min limit (the job runs until its guard). That is about 520 SUs, at most 672 (9 nodes × 128 cores × 35 min).

**Decision rules:**
- **A clear signal** (one of H1–H4 in every slow run and in no normal run): reported to Ritvik, with a proposed test of a fix. The test is a separate design; for H1, for example, LCI's receive buffers. No fix enters stage C without his decision.
- **Slow runs only in phase A:** reported. A warm-up run before stage C's probe is the obvious change; it is Ritvik's decision.
- **No slow run:** inconclusive; reported; no resubmission without Ritvik.
- **No number from this job goes into a table.**

**Submission, after approval:** `sbatch /anvil/scratch/x-rrao/pads27/scripts/slowdiag.sh` (the script's own lines: `wide`, 9 nodes, 35 min).

### §338 · Stage C on Frontier at 256 nodes, results (x256), and §315's predictions at 128 and 256 nodes: all 72 runs finish with one count per workload. Charades ÷ Devastator falls again on every workload, to 1.16 (σ 100), 0.92 (σ 2,000), 0.83 (lookahead 10), 1.70 (dragonfly) and 1.19 (uniform); on uniform ROSS overtakes Charades (Charades ÷ ROSS 0.79) (2026-12-16; batch job 6179121, 256 nodes, ran 2026-12-15)

> **Status: current.** §315's x256, and the close of §315.
> - **Data:** `jobs/charades-data/frontier/6179121/`: the log, `results.txt`, `probes.txt` and `summary.txt` (`stageC_summary.py`).
> - **What ran:** `scripts/frontier/stageC.sh x256` on §320's allgather build (`charades-r6-ag`, `charm-pads-ag`). The job started from the repository at e63593a; the script is afc54ab's.
>   - It ran 2026-12-15 17:56:05–18:41:43: 45 min 38 s, 194.70 node-hours, against x256pre's projection of 51 min and 217 (§324).
>   - Every §315 arm at 256 nodes ran three times at full length. ROSS runs no dragonfly at 256 nodes (§315).
>   - It started the day after the OLCF system issue of 2026-12-14 (Slurm's primary controller down) and was not affected by it: every step ran, and the probes are in range.

**Probes:** 107.45 M ev/s on nodes 1–2 (stop below 96.4), and 8,224.32 on all 256 nodes. That is 1.008× x256pre's reference (8,156.60); the job stops below 7,340.9.

**Correctness:**
- All 72 runs ok: Charades 30, Devastator 30, ROSS 12. The time guard never fired.
- One count per workload across the three engines: σ 2,000 56,396,758,529 (the probe's count too), uniform 56,396,751,351, σ 100 56,396,753,720, lookahead 10 σ 2,000 70,638,956,407, dragonfly (56, 34) 122,697,623,532.
- **Spread** (max ÷ min of 3 reps) is at most 1.027 in 22 of 24 arms. The exceptions are both Charades on uniform: the controller, 1.121 (1,811–2,030 M ev/s), and W 600, 1.045. The medians below take the middle rep.

**Results at 256 nodes**, medians in M ev/s. Charades ÷ Devastator uses Charades' controller against Devastator's better W, as in §314 and §327:

| workload | Charades controller | Charades fixed W (the 64-node best) | ctl ÷ fixed | Devastator | ROSS | C ÷ D at 64 / 128 / 256 nodes | C ÷ R at 64 / 128 / 256 nodes |
|---|---|---|---|---|---|---|---|
| σ 100 | 14,769.85 | 12,863.52 (W 600) | 1.15 | 12,705.68 (W 1,000) | 244.92 | 1.37 / 1.34 / **1.16** | 64.9 / 63.8 / 60.3 |
| σ 2,000 | 9,589.89 | 9,916.97 (W 600) | 0.97 | 10,378.47 (W 2,000) | 633.80 | 1.16 / 1.07 / **0.92** | 17.3 / 16.7 / 15.1 |
| uniform | 1,874.14 | 1,206.10 (W 600) | 1.55 | 1,578.95 (W 1,000) | 2,363.85 | 2.41 / 2.26 / **1.19** | 2.94 / 2.03 / **0.79** |
| lookahead 10 σ 2,000 | 8,465.86 | 8,773.57 (W 100) | 0.96 | 10,232.13 (W 400) | 736.49 | 1.00 / 0.93 / **0.83** | 12.6 / 12.4 / 11.5 |
| dragonfly | 6,494.06 | 6,476.57 (W 20,000) | 1.00 | 3,812.76 (W 10,000) | — | 2.05 / 1.79 / **1.70** | 42.8 / 38.8 / — |

- **At its better arm** Charades ÷ Devastator is 0.96 on σ 2,000 and 0.86 on lookahead 10 (fixed W), and the same as the table on the other three.
- **Devastator now leads on σ 2,000,** as well as on lookahead 10. On σ 2,000 the crossing lies between 128 nodes (1.07) and 256 (0.92).
- **Two better arms changed from 128 nodes:** Devastator's on σ 100 (W 500 to 1,000), and Charades' on dragonfly (W 20,000 to the controller, by 0.3%).

**Per-node rate from 128 to 256 nodes**, each engine at its better arm (64 → 128 from §327 in parentheses):

| workload | Charades | Devastator | ROSS |
|---|---|---|---|
| σ 100 | 0.89 (0.89) | 1.02 (0.94) | 0.94 (0.94) |
| σ 2,000 | 0.82 (0.96) | 0.98 (0.99) | 0.93 (0.94) |
| uniform | **0.39** (0.67) | 0.75 (0.73) | **1.00** (0.99) |
| lookahead 10 σ 2,000 | 0.88 (0.95) | 0.99 (0.99) | 0.94 (0.95) |
| dragonfly | 0.82 (0.84) | 0.94 (0.93) | — (0.89) |

- **Devastator keeps 0.94–1.02 per doubling** on four workloads, as before (0.93–0.99 from 64 to 128).
- **Charades loses more with each doubling:** 0.82–0.89 on those four, against 0.84–0.96 from 64 to 128. §329 and §332 trace why at 512–1,024 processes. The PEs run out of work inside the window before each GVT result arrives (88–100% of contributions are made idle at pickup), so the run waits once per round on GVT's latency: the slowest process's pickup, its GVT-result step and the cross-process reduction, in a row. Each round then moves GVT only about 17 buckets, because a wave completes a third of the buckets every PE has passed. σ 2,000's round grows from 0.30 ms at 128 nodes (§327) to 0.364–0.367 ms here (exec time ÷ GVT computations, both arms).

**Uniform at 256 nodes:**
- **W 600's round is 2.98–3.11 ms,** against 1.01–1.14 at 128 nodes (§327), as x256pre's quarter-length runs showed (3.6 ms, §324).
- **The controller chose a mean window of 506–559** (x256pre's quarter-length runs: 703). Its rounds are 1.20–1.44 ms, and it runs 1.41–1.51× as many of them as W 600, at 1.55× W 600's rate. This is the reverse of §332, where shorter rounds came with fewer buckets per wave and gave no faster run. Why a narrower window gives the shorter round here is not measured.
- **ROSS keeps its per-node rate (1.00)** from 128 to 256 nodes and runs 1.26× Charades' controller and 1.50× Devastator.

**Charades' start** (wall minus run time) is 4.7–7.9 s per run (median 5.9 s) at 2,048 processes on the allgather build, as in x256pre (4.7–7.3 s). That is a third of x128's 14.0–19.6 s at 1,024 processes on the paper's build. Either way it falls outside the timed run.

**§315's predictions, final** (128 nodes from §327, 256 nodes from this job):
1. **Holds at both:** one count per workload and node count across every engine and arm.
2. **Holds at 128 nodes on σ 100, σ 2,000 and lookahead 10, and at 256 on none:**
   - σ 100 1.34 and 1.16 (range 1.22–1.52);
   - σ 2,000 1.07 and 0.92 (1.01–1.31);
   - lookahead 10 0.93 and 0.83 (0.85–1.15).
   
   Dragonfly 1.79 and 1.70 (predicted 1.9–2.3) and uniform 2.26 and 1.19 (predicted 2.4–3.0) are wrong at both.
3. **Holds at 128 nodes, wrong at 256:** Devastator leads on σ 2,000 (0.92), and lookahead 10 (0.83) falls below 0.90.
4. **Holds except uniform at 256 nodes:** σ 2,000 16.7 and 15.1, σ 100 63.8 and 60.3, lookahead 10 12.4 and 11.5, dragonfly 38.8 at 128 nodes. Uniform is 2.03 at 128 nodes, but 0.79 at 256, below 1 against the predicted 1.3–2.4.
5. **Wrong for Charades from 128 to 256, right for Devastator:**
   - Charades: 0.82–0.89 on σ 100, σ 2,000, lookahead 10 and dragonfly (predicted 0.90–1.00), and 0.39 on uniform (predicted 0.65–0.85).
   - Devastator: 0.94–1.02 and uniform 0.75, all inside its ranges (σ 100's 1.02 just above 1.00).
6. **Partly, at both:**
   - ctl ÷ fixed is inside 0.93–1.07 on σ 2,000 and lookahead 10 at both node counts (0.94–0.97), on σ 100 at 128 nodes (1.02) and on dragonfly at 256 (1.00).
   - It is outside on uniform (1.29 and 1.55), σ 100 at 256 nodes (1.15) and dragonfly at 128 (0.92).
7. **Wrong at 256 nodes, in the good direction:** 4.7–7.9 s per run, not 90–130 s. The prediction was for the paper's LCI; the allgather build (§320) was chosen after it.
8. **Wrong, below the range:** §315 cost 423.59 node-hours, not 700–1,100. That is 228.89 before x256 (§327) plus x256's 194.70. The allgather build's start and x256's 46 minutes did it.

**What this means for the paper's Frontier table** (for Ritvik; PAPER.md item 8):
- **Through 128 nodes** Charades leads Devastator on every workload except lookahead 10, which is level (0.93).
- **At 256 nodes (2,048 processes)** Devastator leads on σ 2,000 and lookahead 10. Charades leads on σ 100, dragonfly and uniform, though by much less on uniform. On uniform ROSS leads both.
- **The scaling cause is traced** (§329, §332): the PEs run out of work inside the window before each GVT result arrives. Each round therefore costs the cross-process reduction, the slowest process's pickup and its GVT-result step, and moves GVT only a third of the buckets every PE has passed (the count waves' valid ÷ 3 bookkeeping). §339's ask-ahead test lifted the bookkeeping and slowed Charades, so ask-ahead stays off.

**Node-hours:** 194.70. Frontier's total is 854.40 of 2,000.

### §339 · The ask-ahead test, results (k2, k128). `--gvt-ask-ahead=-1` does what the code says (completed ÷ valid 0.333 → 0.500) but slows Charades almost everywhere: 0.88–0.95× on σ 2,000 and 0.77–0.99× on uniform with the default reduction. Valid falls further than the bookkeeping gains, and every PE's time per event rises 8–30%. It stays off (2026-12-16; k2 6189644, 2 nodes, `debug`; k128 6189660, 128 nodes)

> **Status: current.** §333's two jobs (k2's first attempt, 6181264, failed in the Slurm outage before any run; §333's status).
> - **Data:**
>   - `jobs/charades-data/frontier/6189644/` (k2) and `6189660/` (k128): logs, `results.txt`, `probes.txt` and `summary.txt` (`trace_summary.py`, run on a login node for k128);
>   - for k128 also `pe_buckets.txt` and `pe_buckets.py` (§332's script, run on all four arms);
>   - the k128 traces stay on Lustre in `/lustre/orion/csc710/proj-shared/rrao/pads27/Tk128_6189660/`.
> - **What ran:** `scripts/frontier/traceG.sh` at ce33979's script on §320's allgather build.
>   - k2: 2026-12-16 13:58:59–14:03:10, 0.14 node-hours.
>   - k128: 14:24:05–14:37:05 (13 min, 27.73 node-hours, against 16 min and 34 estimated).
> - **Data note:** in k2's and k128's `results.txt` the `wall=` field holds 0 or 1, a flag that reused the wall-time variable (fixed for §340). The wall times are in each run's CSV (`wall_s`); no number here uses the field.

**Checks:**
- **k2 passed** (§333's status): 32 runs ok, asked 77 and completed ÷ valid 0.500 in the ask-ahead arms.
- **k128:**
  - All 96 runs ok, with exactly §328's counts.
  - The ARGV checks passed on every run (the status requires them).
  - Every traced run's files complete, and `/tmp` empty at the end.
  - Probes: 105.39 on 2 nodes, 2,970.15 on 64 (1.008 of stage C's reference) and 5,194.93 on 128 (1.008).
  - The nw and ar arms repeat a128 (§332) within 2% in 10 of 12 cells. The exceptions are σ 2,000's allreduce at 64 nodes (1.108; a128's reps spread 2,495–2,806) and uniform's default at 1,024 processes (0.982).
- **Two single reps collapsed,** both in rep 3 at 128 nodes. Each kept its rounds, but its round was 1.5–2× as long:
  - uniform 8 × 7 default: 1,183 M ev/s against 1,799–1,875, round 1.59 ms against 1.01–1.05;
  - uniform 4 × 14 ask-ahead: 1,146 against 2,330–2,378, round 1.15 ms against 0.57–0.60.
  
  This is the signature of uniform's collapse at 256 nodes (§338). The medians take the middle rep.

**A. Rates** (untraced, median of 3 reps, M ev/s; ratios higher is better for the first arm; rounds per run in brackets):

| workload | cell | nw | ar | nwk | ark | nwk ÷ nw | ark ÷ ar | ark ÷ nwk |
|---|---|---|---|---|---|---|---|---|
| σ 2,000 | 64 nodes, 8 × 7 | **3,090.6** (4,632) | 2,815.1 (6,852) | 2,716.6 (5,715) | 2,394.9 (7,678) | 0.879 | 0.851 | 0.882 |
| σ 2,000 | 128 nodes, 8 × 7 | **6,010.2** (3,860) | 5,266.6 (6,083) | 5,290.7 (4,678) | 4,543.0 (7,307) | 0.880 | 0.863 | 0.859 |
| σ 2,000 | 128 nodes, 4 × 14 | **5,901.7** (4,473) | 5,579.8 (6,080) | 5,610.9 (4,842) | 5,235.1 (6,497) | 0.951 | 0.938 | 0.933 |
| uniform | 64 nodes, 8 × 7 | **1,787.4** (3,719) | 1,770.5 (6,831) | 1,773.0 (3,381) | 1,718.7 (7,039) | 0.992 | 0.971 | 0.969 |
| uniform | 128 nodes, 8 × 7 | 1,798.6 (3,743) | 2,719.1 (4,143) | 1,383.8 (3,065) | **2,750.8** (5,491) | **0.769** | 1.012 | 1.988 |
| uniform | 128 nodes, 4 × 14 | **2,432.2** (4,692) | 2,375.5 (6,742) | 2,330.4 (5,303) | 2,351.7 (6,745) | 0.958 | 0.990 | 1.009 |

The default (nw) is fastest in five of six cells. In the sixth, uniform at 1,024 processes, the allreduce with ask-ahead runs 1.01× the allreduce alone.

**B. Buckets per wave** (PE 0's `gvt_trace.csv`, level 4: asked / valid / completed per wave; µs per advance from section B of the summary):

| workload | cell | nw | nwk | ar | ark |
|---|---|---|---|---|---|
| σ 2,000 | 64, 8 × 7 | 27 / 40.9 / 13.6, 247 µs | 77 / 22.1 / 11.1, 229 | 17 / 25.8 / 8.6, 186 | 77 / 16.7 / 8.4, 197 |
| σ 2,000 | 128, 8 × 7 | 33 / 49.0 / 16.3, 303 | 77 / 27.3 / 13.7, 287 | 22 / 32.7 / 10.9, 229 | 77 / 17.4 / 8.7, 217 |
| σ 2,000 | 128, 4 × 14 | 29 / 42.7 / 14.2, 266 | 77 / 25.9 / 12.9, 260 | 21 / 31.1 / 10.3, 209 | 77 / 19.8 / 9.9, 208 |
| uniform | 64, 8 × 7 | 34 / 51.4 / 17.1, 531 | 77 / 36.2 / 18.1, 569 | 20 / 29.3 / 9.8, 308 | 77 / 17.7 / 8.9, 293 |
| uniform | 128, 8 × 7 | 34 / 51.1 / 17.0, 1,002 | 77 / 42.9 / 20.8, 1,567 | 30 / 44.8 / 15.0, 601 | 77 / 23.8 / 11.9, 477 |
| uniform | 128, 4 × 14 | 28 / 41.8 / 13.9, 631 | 77 / 25.1 / 12.5, 591 | 21 / 31.4 / 10.5, 480 | 77 / 18.5 / 9.2, 440 |

- **The bookkeeping changes exactly as the code says:** completed ÷ valid is 0.332–0.333 without ask-ahead and 0.486–0.500 with it.
- **But valid falls further:** by 16–46% with the default reduction and 35–47% with the allreduce. So completed per wave falls in ten of twelve comparisons. It rises only for uniform under the default reduction at 64 nodes (1.06×) and at 1,024 processes (1.22×).
- **§333's model assumed the slowest PE's lag behind the window's edge (δ) stays put when GVT trails less.** It does not:
  - σ 2,000 at 64 nodes: δ = 75 − completed − valid goes from 20.5 to 41.8.
  - σ 2,000 at 128 nodes, 8 × 7: δ goes from 9.7 to 34.0.
  
  With GVT closer, the slowest PE simply gets less far per round. That is §333's third reading: its own progress sets the pace.

**C. Why the PEs get less far: time per event rises** (`pe_stats`, all PEs except rank 0, µs per executed event inside `execute_pass()`, level-4 rep):

| workload | cell | nw | nwk | ar | ark |
|---|---|---|---|---|---|
| σ 2,000 | 64, 8 × 7 | 1.022 | 1.177 (+15%) | 1.219 | 1.315 (+8%) |
| σ 2,000 | 128, 8 × 7 | 1.064 | 1.210 (+14%) | 1.188 | 1.436 (+21%) |
| σ 2,000 | 128, 4 × 14 | 1.084 | 1.166 (+8%) | 1.175 | 1.217 (+4%) |
| uniform | 64, 8 × 7 | 1.483 | 1.501 (+1%) | 1.559 | 1.646 (+6%) |
| uniform | 128, 8 × 7 | 2.898 | 3.771 (+30%) | 1.931 | 1.963 (+2%) |
| uniform | 128, 4 × 14 | 2.470 | 2.574 (+4%) | 2.490 | 2.598 (+4%) |

- **The rise tracks the rate loss:** σ 2,000 +8–15% for 0.88–0.95×; uniform at 1,024 processes +30% for 0.77×.
- **The share of time inside `execute_pass()` hardly moves** (0.861 → 0.869, 0.866 → 0.882). The PEs are not idler; each event costs more.
- **The allreduce did the same in §332** (+10–13% on σ 2,000 at 8 × 7, reproduced here: +19% and +12%).
- So both changes that make GVT follow the PEs more closely (results more often, or less lag) make every event dearer. Where inside `execute_pass()` the time goes (event loop, drains, idle flushes, cancel queue, the GVT-result step) needs a level-5 pair; level 4 does not split it.
- **Events per htram message rise with ask-ahead on σ 2,000** (28.1 → 33.6, 23.7 → 29.7, 41.6 → 46.9; uniform within ±4%). Fewer, fuller messages, so the extra time is not more urgent flushes of small messages.

> **Note (2026-12-16, added after §340's design): table C does not separate costlier events from waiting at the window's edge.**
> - Its µs per executed event is `execute_pass()` time ÷ executed events. That time also counts passes in which a PE is blocked at the window's edge and executes nothing: `--sched-park` is off, so a blocked PE spins through `execute_pass()` (`src/scheduler/optimistic.C`). The share of time inside `execute_pass()` has the same problem.
> - So a PE that waits longer at the window's edge raises these numbers just as a costlier event would. The readings that rest on them are not established: "the PEs are not idler; each event costs more" and "both changes ... make every event dearer" above, and the open question under "What it means" (why every event costs more when GVT follows the PEs more closely). §332's +10–13% under the allreduce is the same measure.
> - w2 (§340) fits this at 2 nodes. W 1,200 doubled the window-blocked batches and raised µs per executed event from 0.99–1.00 to 1.33–1.34. Its efficiency also fell to 87%, so rollbacks add to that rise.
> - `--blocked-time=1` measures the waiting directly: each PE's time from the pass that stops at the window's edge to its next executed event. It is in the paper's build, and §248 ran it, together with `--commit-digest`, at 0.98–1.00 of runs without either.

**§333's predictions:**
1. **Right.** All 96 runs (and k2's 32) commit §328's counts.
2. **Right.** asked is 77.0, and completed ÷ valid is 0.486–0.500.
3. **Wrong.**
   - Completed per wave falls (0.80–0.98×) in ten of twelve comparisons, instead of rising 1.10–1.33×.
   - Rounds per run rise (1.03–1.33×) in nine, and are level in one (uniform 4 × 14 with the allreduce). They fall only for uniform 8 × 7 under the default reduction (0.82× at 1,024 processes, 0.91× at 64 nodes).
   - Only uniform at 1,024 processes with the default reduction rises as predicted (17.0 → 20.8, under 25).
4. **Wrong.** nwk ÷ nw is 0.88–0.95 on σ 2,000 (predicted 1.00–1.15) and 0.77–0.99 on uniform (predicted 1.05–1.20).
5. **Mostly wrong.**
   - ark ÷ ar is 0.85–0.99 at 512 processes (predicted 1.00–1.10) and 1.01 at uniform 1,024 (predicted 1.05–1.20).
   - ark ÷ nwk is in range on σ 2,000 (0.86–0.93) and uniform at 512 processes (0.97–1.01), and above it at uniform 1,024 (1.99, predicted 1.20–1.50).
   - The fastest arm is the default in five cells, not nwk. ark at uniform 1,024 is right, by 1%.
6. **Right except one cell:** efficiency moves at most 0.21 points, except uniform 8 × 7 at 1,024 processes: 95.75 → 93.99 with the default reduction and 97.24 → 98.50 with the allreduce.

**What it means:**
- **`--gvt-ask-ahead` stays off,** as after §60. On Frontier no events in transit block it; it fails because the PEs then progress less per round.
- **The count waves' bookkeeping is not what limits Charades at scale.** Lifting it lets GVT follow the slowest PE more closely, and the slowest PE then gets less far.
- **The new open question:** why every event costs more when GVT follows the PEs more closely. It is now the common factor of §332 and this test. A level-5 pair (nw against nwk, σ 2,000 at 128 nodes 8 × 7) would split `execute_pass()`.
- **For §338's scaling problem:** this removes ask-ahead from the list. It also weakens the fixed-δ model behind the estimate for wider windows. That test (W above 600 at scale) is still the direct check, and the per-event cost should be measured in it too.

**Node-hours:** 27.73 (k128) and 0.14 (k2). Frontier's total is 882.27 of 2,000.

### §340 · Wider optimism windows at 1,024 processes: W 600 to 4,800 and the controller with longer periods on σ 2,000 and uniform, and a level-5 pair for §339's per-event cost (design, 2026-12-16; written before any runs)

> **Status: design.**
> - **Ritvik's request (2026-12-16):** "design and queue the wider-window test", after §338 (x256) and §339 (ask-ahead), in answer to his question of how to fix the scaling problem.
> - **w2 6190192 passed** (`jobs/charades-data/frontier/6190192/`; 3.5 hours waiting on priority in `debug`, then 4 minutes):
>   - 26 runs ok with x2's counts in every arm; the ARGV checks passed; traces complete; `/tmp` empty; the summary read every run, with section W for all six arms on both workloads and the level-5 pair.
>   - **At 2 nodes the window does not bind,** so 2 nodes cannot test predictions 2 and 3. At W 600 the slowest PE is 41.7 buckets behind the window's edge, against 9.7 at 128 nodes (k128, §339: 75 − 16.3 − 49.0). Per wave, valid is 25.0 and completed is 8.33 at W 600 and at W 1,200, and 25.7–26.0 and 8.57–8.68 at W 2,400 and 4,800. Every fixed W takes 7,384–7,692 rounds.
>   - **There a wider window only costs.** W 1,200 runs 0.57–0.58× W 600. Its efficiency is 86.8–87.6%, and its µs per executed event is 1.33–1.34 against 0.99–1.00. Its window-blocked batches double (82–113M to 170–173M), so per Ritvik's note above part of that per-event rise is waiting, not costlier events.
>   - **Above W 1,200 the deadline policy stops aggregating.** Its horizon follows the window: events with ts below GVT + W + 8 ship at once, each in its own message. Nearly every remote event falls inside the horizon at W 2,400 and 4,800:
>     - events shipped urgently are 0.34–0.37% of htram's at W 600, 2.8–3.2% at 1,200, 78–79% at 2,400 and 98.7–98.8% at 4,800 (both workloads);
>     - events per message fall from 33.0 to 17.9, 1.28 and 1.01 on σ 2,000 (uniform: 67.0, 28.9, 1.28, 1.02);
>     - W 2,400 and 4,800 run 0.29–0.32× W 600, at 2.5–3.2 µs per executed event, though window-blocked batches fall to 0.64–0.69M.
>   - This is stage C's configuration working as written, not a fault, and the controllers face the same coupling. The horizon cannot simply be pinned below W: `src/simcore/aggregation.C` sets it at the window because a shorter horizon delivers events late (its own measurement: 8% stragglers). So at 128 nodes **W 2,400 and 4,800 measure a wider window and unaggregated sends together.** W 1,200 is the arm that isolates the window, with 3% of its events unaggregated.
>   - The controllers went narrower at 2 nodes: ctl's mean window is 356–369, at 1.19–1.29× W 600; ctlL's is 463–477, at 1.06–1.14×.
>   - **The level-5 pair at 2 nodes:**
>     - ask-ahead adds 4.2% to `execute_pass()` per executed event (1.249 to 1.302 µs);
>     - the event loop is level (0.752 and 0.755);
>     - the rest of the rise is spread over the drains, rollbacks, idle flush, cancel queue and GVT-result step (0.004–0.008 µs each).
> - **w128 6190986 was cancelled unrun (2026-12-16) at Ritvik's word,** to add `--blocked-time=1` after his note in §339: µs per executed event counts the passes a PE spins at the window's edge, so it cannot tell costlier events from waiting.
>   - Level-4 and level-5 runs now carry the flag; untraced runs do not, so the rates stay comparable with w2's and stage C's.
>   - The result line gains `blocked_pct`. The ARGV check requires the flag on traced runs and refuses it on untraced ones.
>   - Section W adds three readings: blocked passes per executed event, blocked time as a share of PE time, and (exec − blocked) ÷ executed, a lower bound on µs per event outside blocked spells. Prediction 6 is read with these beside it.
>   - The counts are already in w2's per-PE stats. Blocked passes per executed event are 0.57 (σ 2,000) and 0.70 (uniform) at W 600, 0.91 and 0.82 at W 1,200, and 0.06 at W 2,400 and 4,800. The time spent blocked was not measured.
> - **w2 again: 6191110 passed** (`jobs/charades-data/frontier/6191110/`; 2026-12-17, 4 minutes):
>   - 26 runs ok with x2's counts, the ARGV checks passed, traces complete, `/tmp` empty, no summary error.
>   - Every traced run reports `blocked_pct`; every untraced run reports none.
>   - Untraced rates are within 2.8% of w2 6190192's in every arm, and traced ones within 3.2%, in both directions (one rep each).
>   - **At 2 nodes most of W 600's µs per executed event is waiting.** PEs are blocked at the window's edge for 40.6% (σ 2,000) and 42.4% (uniform) of PE time. Outside blocked spells an event costs at least 0.445 and 0.423 µs, of the 0.98 measured.
>   - **W 1,200's rise is waiting too.** Blocked time grows to 46.3% and 52.1%, while the lower bound falls to 0.407 and 0.289 µs (µs per event: 1.32–1.33).
>   - **W 2,400 and 4,800's rise is real cost.** Blocked time is 0.0–0.1%, so their 2.50–3.13 µs per event is spent executing, with one event per message.
>   - The controllers are blocked 23.5–24.5% (ctl) and 30.8–32.3% (ctlL).
>   - The level-5 pair: blocked 32.3% without ask-ahead and 36.2% with it. Execute per event rises 3.9%.
> - **w128 6191696** queued (128 nodes, limit 0:40).
> - **Scripts:** `scripts/frontier/traceG.sh w2|w128`, new modes of §328's script. `trace_summary.py` gains section W.
> - **A diagnostic only.** Stage C's grids stay as reported (Ritvik, 2026-12-11), and nothing here changes the paper's runs or defaults.

**Why:**
- **Past 64 nodes the PEs run out of work inside the window before each GVT result arrives** (§329: 88–100% of contributions are made idle at pickup), so a run waits once per round on GVT's latency (§338). From 128 to 256 nodes on σ 2,000 at W 600:
  - rounds per run are 15,443–15,970 and 15,551–15,572: the same W gives the same rounds;
  - each round's latency grows from 0.30 to 0.365 ms;
  - so the run takes 1.21× as long and the per-node rate is 0.82.
  
  On uniform the rounds are again unchanged (about 15,000) while the round triples.
- **The rounds per run are set by W.** At W 600 a wave completes about 17 buckets at 1,024 processes, and 2,048,000 ÷ (17 × 8) ≈ 15,000. At pickup PE 0 sits at the window's edge in every a128 cell (`passed0` = W ÷ 8 − completed, §333), and PEs contribute idle in 88–100% of waves (§329).
- **Charades' fixed-W grid in stage C stops at 600** on σ 100, σ 2,000 and uniform (200–600). Devastator's goes to 4,000, and its best is 2,000 on σ 2,000 and 1,000 on uniform. On σ 2,000 Charades runs at 99.9% efficiency at W 600, so the window is not buying fewer rollbacks.
- **The controller (`--ctl=3 --ctl-bracket=1`) could go to about 4,264** (the delay histogram's 0.99 quantile in x256's log) but held 598–629 on σ 2,000 at 128 and 256 nodes. It compares periods of 8 rounds after 2 settling rounds, about 3 ms at these round lengths.
  - In the one cell where it went wider, σ 100 at 256 nodes (852–868), it ran 1.15× W 600.
  - On uniform at 256 nodes it went narrower (506–559) and ran 1.55× W 600.
- **The caveat from §339:** the model behind "doubling W doubles the buckets per wave" assumed the slowest PE's lag behind the window's edge stays put, and it did not under ask-ahead. There, the time inside `execute_pass()` per executed event also rose 8–30% when GVT followed the PEs more closely. That time includes passes spent blocked at the window's edge (`--sched-park` is off), so it does not separate costlier events from longer waits. So the test measures buckets, rounds and µs per event directly. It also adds a level-5 pair to find where §339's extra time per event goes.

**Design** (one 128-node allocation; 128 nodes 8 × 7 only, 1,024 processes):
- **Workloads:** σ 2,000 and uniform at stage C's quarter length, PP 512 (uniform local 1 padded), as in §328–§339. Charades on §320's allgather build, default reduction, ask-ahead off.
- **Six arms per workload:**
  - fixed W 600, 1,200, 2,400 and 4,800;
  - ctl: stage C's controller, `--ctl=3 --ctl-bracket=1`;
  - ctlL: the same with `--ctl-period=32 --ctl-settle=8`, four times as long a measurement.
- **Per workload and arm:** 3 untraced reps and 1 rep at `--gvt-trace=4 --pe-stats=1` (buckets, the advance, the late PE, µs per event).
- **The level-5 pair:** σ 2,000 at W 600 with `--gvt-trace=5 --pe-stats=1`, without and with `--gvt-ask-ahead=-1`, in reps 1 and 2, order swapped in rep 2. That is 4 runs.
- **Order:**
  - Workloads and arms alternate, reversed in even reps.
  - The level-4 runs are in rep 1; the pair follows reps 1 and 2.
- **Totals:** 48 + 4 = 52 runs.
- **Launch check** (`argv_wrap.sh`):
  - A fixed-W arm's ARGV line must show its `--optimism-window` and no controller.
  - ctl must show `--ctl=3 --ctl-bracket=1` without `--ctl-period=32`; ctlL must show both.
  - The allreduce must be absent everywhere, and ask-ahead present only in the pair's second arm.
  - Otherwise the run fails (`wrong_window`, `wrong_ask_ahead`, ...).
- **Result lines** now also carry `mean_W` (the run's time-weighted mean window).
- **Fixes in this change:** k2's and k128's result lines recorded `wall=` as a 0/1 flag, because a shell variable was reused. Wall times are in each run's CSV, and no §339 number used the field.
- **Probes:** 2 nodes, then 128 nodes against stage C's reference.
- **Smoke test w2:** all six arms × both workloads × untraced and level 4 at 2 nodes, plus the pair once: 26 runs. Then the summary on its own output.
- **Script checks before submitting:**
  - Dry runs of t2, t128, a2, a128, k2 and k128 plan the same runs as before.
  - The summary on t2's, a2's and k2's data is unchanged.
  - On a synthetic job (t2's 8 × 7 runs again as the six arms and the pair), section W reads every arm.

**Measures** (section W of the summary):
- **Per arm:** rate (untraced medians) and ÷ W 600, rounds per run, ms per round, efficiency, events per message and mean window.
- **From the level-4 rep:**
  - valid and completed per wave, and δ = W ÷ 8 − completed − valid for the fixed W arms;
  - the advance and the floor;
  - the late PE's share of contributions by count;
  - µs per executed event and the share of time inside `execute_pass()`.
- **For the pair:** `execute_pass()` per executed event split into the event loop (and its sends), drains, rollbacks, idle flush, cancel queue and the GVT-result step (fossil collection, GVT-time flush, controller).

**Predictions:**
1. **Counts:** every run commits §328's count for its workload. The window changes what rolls back, not what commits.
2. **σ 2,000, buckets and rounds:**
   - Completed per wave rises with W: at least 1.3× W 600's at W 1,200 and 1.6× at W 2,400.
   - Rounds per run fall to at most 0.77× and 0.62×.
   - completed ÷ valid stays 0.333.
3. **σ 2,000, rates:**
   - The best fixed W is 1,200 or 2,400, at 1.05–1.25× W 600. W 4,800 is below the best.
   - Efficiency stays at or above 99.5% through W 2,400.
   - At the best W the late PE contributes by count in at least 30% of waves (against 0.13 at W 600, §339): rounds become work-bound.
4. **Uniform:**
   - Wider windows do not help: W 1,200 runs 0.85–1.05× W 600, and W 2,400 and 4,800 below 0.90×.
   - Efficiency falls with W, below 90% at W 4,800 (95.8% at W 600).
5. **The controllers:**
   - On σ 2,000, ctl's mean window is 550–700 and it runs 0.95–1.03× W 600, as in stage C at 128 and 256 nodes.
   - ctlL ends wider (mean window at least 1.3× ctl's) and runs within 5% of the best fixed W.
   - On uniform both run 0.95–1.35× W 600.
6. **Per-event cost on σ 2,000** (level 4): µs per executed event changes by less than 10% from W 600 to the best W.
7. **The level-5 pair:**
   - Ask-ahead raises `execute_pass()` per executed event by at least 8% (§339: +14%).
   - At least half of the rise is in the event loop's sends and the idle flush, and under a quarter is in the GVT-result step.

**How to read the outcome:**
- **σ 2,000 runs faster at a wider W, with fewer rounds:** the window is the scaling lever at 1,024 processes, and the 256-node gap (§338) is worth a follow-up at 256 nodes and for the controller.
- **Rounds fall but the rate does not rise:** the PEs are already busy enough that the work per round, not the round count, sets the time. Then µs per event and the late PE's count share say why.
- **Rounds do not fall** (valid shrinks as W grows): the slowest PE's own progress sets the pace, as under ask-ahead (§339).

**Jobs, each submitted only after the one before has been read:**

| job | what | nodes | limit | estimate |
|---|---|---|---|---|
| w2 | smoke test (`debug`) | 2 | 0:20 | 4 min, 0.15 node-hours |
| w2 again | smoke test after adding `--blocked-time=1` to the traced runs (`debug`) | 2 | 0:20 | 4 min, 0.15 node-hours |
| w128 | the design above | 128 | 0:40 | 12 min (a128 and k128 ran 9–10 s per run at 128 nodes), about 26 node-hours |

**Decision rules:**
- **A failed smoke test** stops the work, and I diagnose it. Failures: a failed run, a wrong count, a missing or wrong ARGV line, missing trace files, or a summary error.
- **In w128,** a failed run stops the job.
- **Budget:** Frontier's 882.27 node-hours plus w128's worst case (85.3) and w2's (0.7) is 968.3, under 2,000.
- **Defaults:** whatever wider windows show does not change stage C's runs or the paper's defaults. That goes to Ritvik.

### §341 · Charades' slow 2-node runs on Anvil, diagnostic results (SD): the slowness is inside our own processes. In each slow run 1–9 of the 16 processes take about 10× the usual minor page faults and system time from start to end, and are the last to contribute in most GVT waves; their node's hardware-interrupt time rises with them. The network's error counters stay at zero, and Devastator runs normally on the same nodes. 69 of 258 runs fell below half the median (2026-12-16; batch job 22802817, 9 nodes, `wide`, a[680-681,685,693,696,703,706,709-710])

> **Status: current.** §337's job.
> - **Data:** `jobs/charades-data/anvil/22802817/`:
>   - the job log `SD_22802817.out`, `results.txt` and `results_p1.txt`–`results_p4.txt`, `sampler.sh`, `beside.log`, `cleanup.txt`;
>   - the analysis scripts and their outputs:
>     - `sd_341.py` (runs, overlap, counters, cpu, procs, deva, perrun) → `sd_341.txt`, `sd_341_perrun.txt`;
>     - `sd_341_all.py` (each process's faults and system time in every run, read from the trace tarballs) → `sd_341_all.txt`;
>     - `sd_341_traces.py` (one run in detail) → `sd_341_traces.txt`: c_B2_p3 (normal), c_B12_p3, c_B17_p3 and c_B21_p3 (slow).
>   - The whole job folder (2.3 GB: each run's trace tarball per node, the sampler's nine files) is on the Mac in `~/charades-data/anvil/22802817/`, and on Anvil in `$P/SD_22802817/`.
> - **What ran:** `scripts/anvil/slowdiag.sh` (md5 79d398dc), Charades `charades-r6` 9f7480a.
>   - 2026-12-16 20:44:44–21:11:05: 26 min 21 s, exit 0.
>   - Phase A ran 4 runs. In phase B, P1–P4 ran 67, 58, 58 and 67 cycles, each a Charades run and then a Devastator run. Phase C ran 4 runs.
>   - In all, 258 Charades runs and 250 Devastator runs.
> - **Cores:** the job had all 1,152 (9 × 128). `squeue` and `sacct` show 9 *requested* CPUs, because `-N 9 --exclusive` asks for one per node and `--exclusive` then gives each node's 128. Every Charades step had its pair's 256.
> - **Cost:** 505.9 SUs.

**Checks:**
- Every run finished:
  - Charades committed 944,120,483 in all 258 runs, and Devastator 881,171,148 in all 250.
  - Every Charades run has its 1 + 16 trace files.
- The sampler wrote 1,491–1,511 lines per node, about one a second, and stopped on its signal. The full-node step started beside it.
- All 768 steps ran on a pair or on all nine nodes, and `/tmp` was empty on all nine at the end.

**A. How often, and where** (M ev/s, higher is better; "slow" is under half the job's median of 195.81, the job's own rule):

| pair | Charades runs | slow (under 97.91) | under 190 | range | median of runs not slow |
|---|---|---|---|---|---|
| P1 (a681, a685) | 69 | 12 | 18 | 60.53–209.91 | 202.46 (phase B) |
| P2 (a693, a696) | 60 | 18 | 29 | 59.85–210.06 | 198.06 |
| P3 (a703, a706) | 60 | 28 | 41 | 54.25–207.92 | 198.42 |
| P4 (a709, a710) | 69 | 11 | 23 | 61.10–212.20 | 201.55 |
| all | 258 | **69 (27%)** | **111 (43%)** | | |

- **Slowness is a continuum, not a 3× mode.** 147 runs are at 190–212, and the other 111 are spread from 54 to 190.
- **All four pairs and all three phases have slow runs.**
  - Phase A: P3 at 93.18, its first run in the job.
  - Phase C: P3 at 113.09, 0.58× the median, alone again.
- **Slow runs are not clustered in time.**
  - Per minute of the job, 0–6 of 6–13 runs were slow.
  - While a run was slow, 1.12 other pairs on average also had a slow run, against 1.20 while a run was normal.
  - A slow run is followed by another on the same pair with probability 0.30, against 0.25 after a normal run.
- **Devastator on other pairs doesn't explain them.** By how many other pairs were running Devastator at a run's midpoint (0 / 1 / 2 / 3), the slow share was 0.17 / 0.38 / 0.27 / 0.14: no trend.
- **The signature is §336's:**

  | per run, median | normal runs | slow runs |
  |---|---|---|
  | GVT rounds | 26,600 | 23,670 |
  | events per htram message | 60.0 | 50.6 |
  | rolled-back events | 0.74 M | 1.59 M |
  | execution time | 4.72 s | 12.31 s |

**B. The traces: a few processes are late in every wave, and they take page faults** (`gvt_waves_<process>.csv` records each process's `getrusage` deltas per wave). A *high-fault process* here is one with more than 100,000 minor page faults over the run; a run's other processes take 8,000–60,000.
- **Every slow run has at least one** (69 of 69): median 4, at most 9.
- **Of the 189 runs not slow, 17 have one** (at most 3), and they are degraded runs above the cut.
  - 16 of the 17 ran at 100–140 M ev/s.
  - The 17th (c_A_p2, 200.35, 105,396 faults) had its high-fault process last in only 12% of waves.
- **The rate falls with their number** (median M ev/s, higher is better):

  | high-fault processes in the run | 0 | 1 | 2 | 3 | 4 | 5 | 6–9 |
  |---|---|---|---|---|---|---|---|
  | runs | 172 | 12 | 13 | 21 | 12 | 15 | 13 |
  | median M ev/s | 200.87 | 110.69 | 93.83 | 88.88 | 78.59 | 67.90 | 61–67 |

  Rate against the run's total system time: Spearman −0.953. Against its worst process's faults: −0.891.
- **They are the last to contribute** in 89% of waves (median over runs with one). Their own time per wave, from the result reaching them to their last contribution, has a median of 44–264 µs for 14 of the 16 in the three slow traced runs (36–37 µs for the other two), against 22–39 µs for other processes.
- **Their extra time is in the kernel.** Per process over a run:

  | | high-fault processes | other processes |
  |---|---|---|
  | minor faults | 138,000–472,000 | 8,000–60,000 |
  | system time | 7.4–26.2 s | 0.5–2.8 s |
  | user time | 9–18% less than the others' | |

- **They fault from start to end.** In c_B17_p3, process 15 took 24,000–56,000 faults in every tenth of the run. In the normal c_B2_p3, the same position took 1,000–4,000.
- **PE 0's waves stay long throughout:**

  | run | wave µs, medians by tenth of the run |
  |---|---|
  | c_B2_p3 (normal) | 125–171 |
  | c_B12_p3 | 418 at the start, falling to 197–236 |
  | c_B17_p3 | 427–992 |
  | c_B21_p3 | 542–967 |

- **Which processes, and where:**
  - Every position on the node: 34–50 cases at each of the 8, the NUMA domain of each process.
  - Both nodes of every pair.
  - Grouped by run: 172 of 258 runs have none, where 73 would have none if each process were affected independently at the overall rate (315 of 4,128 processes, 7.6%).
  - Grouped by node: in 78 of 86 runs, all of them are on one node of the pair.

**C. The node's interrupts follow those processes** (sampler, `/proc/stat`; jiffies per second at 100 Hz, so 100 is one core's worth):
- **The pair's busier node in hardware-interrupt time:**

  | jiffies per second | median | q10–q90 | above 150 | above 200 |
  |---|---|---|---|---|
  | slow runs | 282 | 200–422 | 67 of 69 | 62 of 69 |
  | normal runs | 77 | 57–136 | 16 of 189 | 7 of 189 |

- **The node with more interrupt time holds more of the run's high-fault processes** in 84 of 86 runs.
- **System time rises on that node too.** Its median over slow runs is 241–354 jiffies per second (567 in one run), against 197–229 over normal runs.
- **Softirq stays at 1–2 and steal at 0.**

**D. The network shows nothing** (InfiniBand port counters, per second of run, both nodes):
- **Zero in every Charades run, slow or normal:** `out_of_buffer`, `rnr_nak_retry_err`, `local_ack_timeout_err`, `out_of_sequence`, `packet_seq_err`, `duplicate_request`, `implied_nak_seq_err`, `req_rnr_retries_exceeded`, `req_transport_retries_exceeded`, `port_xmit_discards`, `port_rcv_errors`, `symbol_error`, `link_downed` and `link_error_recovery`.
- **Not usable:** `port_xmit_wait` reads 4,294,967,295 on these nodes, its 32-bit maximum.
- **Traffic per committed event:** slow runs send 1.13× the packets (0.0475 against 0.0422 per committed event), as fewer events per message implies. Packets per second fall with the rate.

**E. Devastator on the same nodes runs normally:**
- 250 runs, median 190.12 M ev/s. Per pair: medians 188.66–191.58, minima 78.89–148.81.
- **Three runs were slow,** with 3–4 slow status lines each (78.89–85.55): d_B11_p2, d_B34_p2 and d_B11_p3. That is §334's kind of slow phase, not this signature.
- **Right after a slow Charades run on the same pair,** Devastator ran at a median of 189.99 (68 runs), against 190.15 after a normal one (182).

**F. Other users' processes don't line up with slow runs.** The sampler's top-five list (by `ps`'s lifetime-average CPU share, so short bursts don't show) holds Anvil's node health check `nhc`, `zabbix_agent2`, `rpm` run by `zabbix`, `mmsysmon.py`, `slurmstepd`, and kernel workers.
- `nhc` appeared in the window of 1 of 69 slow runs and 7 of 189 normal ones; `rpm` in 2 of 69 and 2 of 189.
- `zabbix_agent2` and `mmsysmon.py` appeared in every run's window.
- Kernel workers for the network card's command interface and its memory-registration cache (`mlx5_cmd`, `mkey_cache`) appear on every node. Whether they are busier in slow runs is not measured.

**§337's hypotheses:**
- **H1 (network retries, or a receiver without buffers): no.** No error counter moved.
- **H2 (a node or link problem on the pair): no.** Devastator runs normally on the same pairs, before and after slow Charades runs, and all four pairs have slow runs.
- **H3 (CPU interference from another process): no.** The interrupt time it predicts does rise, but it comes with our own processes' faults, and no other process lines up with slow runs.
- **H4 (inside Charades, Reconverse, LCI or the libraries and kernel they use): yes.** In a slow run, some of our processes spend about ten times the usual system time taking page faults, from start to end. Each wave then waits for them. It is not delivery: the other processes wait on a few slow ones.

**What causes the faults is not measured.** The candidates, with what would show each:
- **Automatic NUMA balancing.**
  - It is on (`/proc/sys/kernel/numa_balancing` = 1).
  - Every Anvil Charades run already runs under `numactl --localalloc` (`ctl_sweep.sh`'s default `NUMA_WRAP`; §164). That kept NUMA balancing away on Stampede3, but it isn't checked on Anvil's kernel (4.18.0-553, RHEL 8).
  - It would show in `/proc/vmstat` as `numa_hint_faults` and `numa_pages_migrated`.
- **Transparent huge pages.**
  - `enabled` is `always`, `defrag` `madvise`.
  - A process whose memory falls back to 4 KB pages takes up to 512 faults for each one it would take on 2 MB pages.
  - It would show as `thp_fault_fallback` and `compact_stall` in `/proc/vmstat`.
- **glibc 2.28 handing freed memory back to the kernel and faulting it in again,** through trimming and mmap of large blocks. §91–§95 and §158 measured this on Stampede3, where no-trim gave Charades 1.055× and Devastator 0.25–0.53×. It would show as faults without either signature above, and a `GLIBC_TUNABLES` arm would test it.
- **Memory registration with the network card** (the `mlx5_cmd` and `mkey_cache` workers above).

In each case, `/proc/interrupts`' TLB-shootdown (`TLB`) and function-call (`CAL`) rows would show whether the extra interrupt time is page-table invalidation. Neither file was sampled.

**§337's predictions:**
1. **Right.** All the checks passed.
2. **Right.** Normal traced runs ran at 198.06–202.46 per pair (phase B medians) and 197.88–204.78 in phases A and C, inside 190–215.
3. **Right, and more often than expected.** 69 of 258 runs (27%) were slow, against about 15%, and 111 (43%) ran under 190. Slow runs came in every phase, so the cause is not tied to a job's start.
4. **Right.** A slow run is slow from start to end.
5. **Half right.** It is H4. But it is not "a delivery problem rather than a computing one": a few processes are slow in the kernel, and the rest wait for them.
6. **Right.** 26 min 21 s and 505.9 SUs, against about 27 min and 520.

**Decision rule:** a clear signal, H4's processes with more than 100,000 faults, is in every slow run. It is in no normal run except degraded ones just above the cut, and one at full speed where it was rarely last. Per §337 this goes to Ritvik with a proposed test, as a separate design. Nothing changes in stage C without his decision.

**What it means for stage C on Anvil** (Ca 22802027 and Cb 22802028, queued unchanged):
- If 2-node Charades runs in Ca and Cb degrade as often as here, about 40% of their probes would fall below their stop line. A stop costs little: §336's took 32–34 s.
- **The cost is in the runs after a probe that passes.** If runs degrade independently at 43%, about 37% of 2-node Charades cells would have a degraded median of 5.
- How often runs at more nodes degrade is not measured here. Cpre and Cpre1 (§316, §325) had only single slow 2-node runs.
- No number from this job goes into a table (§337).

### §342 · Charades' slow 2-node runs on Anvil: where the slow processes' page faults come from, and two fixes (glibc no-trim; transparent huge pages off), a diagnostic job (design, 2026-12-17; written before any runs; batch job 22820709)

> **Status: design; ran.** Results in §343: SF stopped after phase A (its own check, on glibc 2.28's cut tunables value), and the samples answer the question. Ritvik asked for it on 2026-12-17, after §341 ("yes, hold Ca and Cb and write the follow-up design"), and approved it the same day ("yes, submit SF"). Submitted 2026-12-17 as **22820709** (`sbatch /anvil/scratch/x-rrao/pads27/scripts/slowfault.sh`; md5s on Anvil equal the repository's: slowfault 3c6ed49f, sf_sampler dd900c06, thpoff.c faf1c7f8, and SD's env 108c9321, run_deva 9f558245, ctl_sweep e808c58a; the script's dry run on a login node passed its checks against the real build). Ca 22802027 and Cb 22802028 are held on Anvil (`scontrol hold`, 2026-12-17; `squeue` reason JobHeldUser) until this job reports and Ritvik decides.
> - **Job SF:** `scripts/anvil/slowfault.sh` (md5 3c6ed49f), with `scripts/anvil/sf_sampler.py` (dd900c06) and `scripts/anvil/thpoff.c` (faf1c7f8), all three to be copied to `$P/scripts/` on Anvil.
> - **Partition:** `wide`, 9 nodes, 32 min, like SD (§337).
> - `check_job_script.sh --step-nodelist` passes on the script (4 step lines with `--nodelist`) and with `--cmd` on the submit line.

**Question.** §341 found the slowness inside our own processes: in each slow run, 1–9 of the 16 take about 10× the usual minor page faults and system time from start to end, and their node's hardware-interrupt time rises. Where do the faults come from, and does a change to the launch remove them?

**What SD's data already say about the source.** A high-fault process (more than 100,000 minor faults over a run) rarely recurs in the same place, but some nodes have many more than others (`jobs/charades-data/anvil/22802817/sd_342_persist.py` → `sd_342_persist.txt`):
- **Same NUMA domain, next run:** if a node and position (process mod 8, one NUMA domain) has a high-fault process, the pair's next run has one there 10% of the time, against 7.6% for any process.
- **Same node, next run:** 26%, against 18% for any node.
- **By node** (high-fault processes over the job, all positions together):

  | node | a681 | a685 | a693 | a696 | a703 | a706 | a709 | a710 |
  |---|---|---|---|---|---|---|---|---|
  | runs on the node | 69 | 69 | 60 | 60 | 60 | 60 | 69 | 69 |
  | high-fault processes | 33 | 26 | 8 | 74 | 63 | 61 | 15 | 35 |

  Within a node they are spread over the 8 positions.
- **What this suggests:** a condition of the whole node that changes from run to run, with each run's processes hit at random. Memory too fragmented to give every process 2 MB pages would fit. A fault in one NUMA domain would not, and neither would glibc's behaviour alone, which is the same on every node.

**The candidates and what tells them apart:**
- **N, automatic NUMA balancing** (`numa_balancing` = 1 on Anvil). Every run is under `numactl --localalloc`, which kept the balancer off our processes on Stampede3 (§164).
  - **Signature:** `numa_maps` shows a policy other than `local`, and the process's `numa_scan_seq` and `total_numa_faults` (`/proc/<pid>/sched`) rise during the run.
  - Node-wide, `numa_hint_faults` and `numa_pte_updates` rise.
- **T, transparent huge pages** (`enabled` [always], `defrag` [madvise], so no direct compaction for ordinary memory). A process that cannot get 2 MB pages gets 4 KB pages and takes up to 512 faults where it would take one.
  - **Signature:** the high-fault processes have a smaller share of their anonymous memory in huge pages (`AnonHugePages` ÷ `Anonymous`, `smaps_rollup`) than the run's other processes.
  - Their NUMA domain has fewer free order-9 and order-10 blocks (2 MB and 4 MB, `/proc/buddyinfo`) at the run's start.
  - `thp_fault_fallback` rises during slow runs.
- **G, glibc returning freed memory to the kernel and faulting it in again** (glibc 2.28: trimming, and `mmap`/`munmap` of large blocks). §92 traced Stampede3's rank-0 faults to this, and no-trim made Charades 1.055–1.083× faster there (§92, §95, §159).
  - **Signature:** the heap's size and the number of mappings move up and down during the run.
  - Shrinking memory in a process with 16 threads interrupts the CPUs of its other threads to flush their TLBs. So TLB shootdowns (`/proc/interrupts`, `TLB`) and hardware-interrupt time would concentrate on the high-fault process's own 16 cores.
- **G and T together:** the faults throughout a run come from G's cycle of returning and faulting memory, and they cost 512× more where T leaves a process on 4 KB pages. This fits both SD's faults from start to end and the node differences above, and it is my working guess.
- **R, memory registration with the network card:** unlikely for htram's messages, which fit in LCI's 65,536-byte packets (`env.sh`) and so are sent from memory registered once. Left if N, T and G are ruled out.

**Design.** SD's layout and runs, with a new sampler and three Charades arms side by side, so any fix is compared with the same job's base runs.
- **Nodes:** 9 (`wide`, 32 min). Node 0 is idle: it runs the batch script, and steps start from it. The other eight form four pairs from the job's own node list: P1 = nodes 1–2, P2 = 3–4, P3 = 5–6, P4 = 7–8.
- **The Charades run** is SD's: stage C's 2-node probe (σ 2,000, PP 512, W 400, full length, 944,120,483 committed), traced as in SD (`--gvt-trace=2 --pe-stats=1`), with the same launch and trace collection. Each run is in one of three arms:
  - **base:** as SD.
  - **notrim:** `GLIBC_TUNABLES=glibc.malloc.trim_threshold=1073741824:glibc.malloc.top_pad=67108864`, §92's `mtrim`. glibc keeps freed memory instead of returning it. Only Charades' runs get it; §95 found it harmful to Devastator.
  - **thpoff:** the binary runs under `thpoff` (`thpoff.c`, built at the job's start), which turns transparent huge pages off for our processes and everything they start (`prctl(PR_SET_THP_DISABLE)`, kept across `exec`). `ctl_sweep.sh` puts it in front of `numactl` (`BIN_WRAP`).
- **Phase A:** the four pairs side by side, one run each: notrim on P1, thpoff on P2, base on P3, notrim on P4. Then `sf_sampler.py --check` (below).
- **Phase B:** the four pairs side by side, each repeating a cycle of three Charades runs, one per arm, then one Devastator run (SD's: σ 2,000, 16 × 7 per node, W 2,000, `deva_chitter_secs=1`).
  - **The order of the arms rotates** with the cycle and the pair. Each arm is the run right after Devastator in a third of the cycles. In each cycle, P2 and P3 run the arms in orders different from each other and from P1 and P4 (which share one), so the arms are not run in step across the pairs.
  - **No run starts with less than 6 min left,** enough for a run at its 240-s cap and the end steps.
- **The sampler** (`sf_sampler.py`, one task per node, `srun --overlap`). It tries to pin itself to core 0, which Charades' `+pemap` leaves free, and records whether it could. It appends lines to one file per node as it takes them.
  - **Every second:**
    - the InfiniBand port's counters, as SD;
    - `/proc/stat`: user, system, hardware-interrupt and soft-interrupt time for each block of 16 cores. Block k is NUMA domain k and the cores of the node's k-th Charades process.
    - `/proc/interrupts`: TLB shootdowns, function-call interrupts and the network card's (`mlx5`) interrupts per block, and rescheduling interrupts in total;
    - `/proc/vmstat`: NUMA balancing, huge-page allocation and fallback, huge-page splits, compaction, page migration, page faults and reclaim;
    - each of our processes' minor and major faults, user and system time, threads and resident size.
  - **Every 5 s:**
    - each process's huge-page share (`smaps_rollup`'s `Rss`, `Anonymous`, `AnonHugePages`);
    - its NUMA-balancing counters (`sched`: `numa_scan_seq`, `total_numa_faults`, `numa_pages_migrated`);
    - its number of mappings and its heap's size;
    - each thread's faults, times and last core;
    - each NUMA node's free blocks by order in its Normal zone (`buddyinfo`), and its free memory and huge pages (node `meminfo`);
    - the five busiest processes that are not ours (`ps`, run in the background).
  - **Once per process:** its `SLURM_PROCID` and `SLURM_LOCALID`, its `GLIBC_TUNABLES`, `THP_enabled` (`status`), allowed cores and memory nodes, and the memory policies in `numa_maps`.
  - **Devastator's processes** (named `phold-gauss-…`) are recorded the same way, for comparison on the same nodes.
- **Before the runs, on every node:** `thpoff` must take. A process touching 64 MB under `thpoff numactl --localalloc` must get no huge pages. Without `thpoff` the same touch records how many huge pages a new process got on each node at the job's start.
- **Phase A's check** (`sf_sampler.py --check`), on each of phase A's four runs and both its nodes:
  - the sampler saw 8 Charades processes, each with a huge-page reading;
  - notrim's processes carry its `GLIBC_TUNABLES`, the others none;
  - thpoff's processes have no huge pages in any reading.

  It also prints each node's processes' huge-page amounts and memory policies.
- **Placement:** as SD's. Steps name their pair's nodes with `--nodelist`, from this job's own node list (Anvil only, approved by Ritvik 2026-12-11). The job itself never requests nodes. At the end, `sacct` checks that every 2-node step ran on a pair and the rest on all 9 nodes.
- **Stops (exit 1):**
  - `thpoff` does not build, or does not take on some node (before anything else starts);
  - SD's stops: a failed run, a wrong count, a Charades run without its 1 + 16 trace files, a sampler that has written nothing on some node after 20 s, a full-node step that cannot start beside the sampler within 90 s;
  - phase A's check.

  Every stop after the sampler starts still runs the end steps: stop the sampler, empty `/tmp`, check placement, summarize.
- **The job's own summary,** per arm: runs, median rate, runs under half the base arm's median (SD's "slow"), and runs under 190 M ev/s. Devastator as SD.

**Analysis, after the job** (on the Mac, from the copied folder):
1. **Per arm:** the share of slow runs, rates, and high-fault processes per run (from the trace tarballs, as in §341).
2. **For each base run,** high-fault processes against the others:
   - huge-page share;
   - heap size and number of mappings over the run;
   - NUMA-balancing counters and memory policy;
   - faults by thread.
3. **Per node and NUMA domain at each run's start:** free order-9 and order-10 blocks, against which processes become high-fault.
4. **Per node during each run:**
   - `thp_fault_fallback`, `thp_split_pmd`, `compact_stall`, `numa_hint_faults` and `pgfault` per second;
   - TLB shootdowns, function-call interrupts and hardware-interrupt time per block of cores, against where the high-fault processes run.
5. **notrim and thpoff:** the same readings, to see what each changed.
6. **Devastator's processes on the same nodes:** faults and huge-page share.

**What each answer would look like:**

| candidate | high-fault processes' huge-page share | NUMA counters, policy | notrim | thpoff |
|---|---|---|---|---|
| N | any | rise; policy not `local` | no change | no change |
| T alone (4 KB pages at first touch) | low | zero; `local` | no change | most runs slow |
| G alone | like the others' | zero; `local` | slow runs gone | no change, or slower |
| G and T | low | zero; `local` | slow runs gone | most runs slow |
| THP's own work (splitting, compaction) | any | zero; `local` | slow runs gone only if glibc's trimming causes the splits | slow runs gone |
| R, or other | like the others' | zero; `local` | no change | no change |

**Mac checks** (a stub harness, adapted from SD's):
- **The harness:**
  - fake `srun`, `ctl_sweep.sh`, Slurm commands, `gcc`, `numactl` and `thpoff`;
  - a fake `/proc` and `/sys` for each node;
  - while a fake run lasts, 8 fake Charades processes per node, with the arm's tunables or no huge pages.
- **The dry run** prints the plan: the arms in phase A, and each pair's rotation.
- **A full run:**
  - `thpoff` took on 9 of 9 nodes;
  - the sampler wrote every kind of line on all 9 nodes, and stopped on its signal;
  - phase A's check passed 8 of 8;
  - phase B ran 47–48 cycles per pair (190–191 runs per arm);
  - the job's `srun` log shows `GLIBC_TUNABLES` only in notrim runs and `BIN_WRAP` only in thpoff runs;
  - the injected slow runs (2 Charades, 1 Devastator) were flagged;
  - all 1,335 steps were on a pair or on all nodes, and every fake `/tmp` was empty;
  - no process was left running.
- **Each stop path** exited 1:
  - `thpoff` failing to build, or not taking on one node;
  - phase A's check, for a thpoff run with huge pages and for a run whose processes the sampler did not see;
  - a failed run, and a run without trace files, in phase B (the other pairs stopped at their next check);
  - a sampler that wrote nothing;
  - a step refused beside the sampler.

  From the sampler's start on, each still ran the end steps and left no sampler running.
- **Three problems found by these tests and fixed:**
  - a process read in the instant after `exec` now has its first line retried for up to 3 s;
  - a process read as it exits gets no huge-page line, where it would have read as unknown and failed a correct thpoff check;
  - a log line no longer lists the working directory when the sampler wrote nothing.

**Anvil checks** (2026-12-17, on a login node, light commands only; kernel 4.18.0-553.162.1.el8_10; the sampler records each compute node's kernel; test files in `$P/sftest/`):
- **`thpoff`:** built with gcc 11.2. A new process touching 64 MB got 65,536 kB of huge pages without it and 0 under `thpoff numactl --localalloc`. The kernel shows `THP_enabled` in `/proc/<pid>/status`: 1 normally, 0 under `thpoff`.
- **The sampler:** ran beside two copies of `sleep` named `phold`, one under `thpoff`. It wrote every kind of line, and every reading parsed. `/proc/<pid>/` files of another of the user's processes are readable (Yama `ptrace_scope` 0). The `nr_tlb_*` counters are not in this kernel's `vmstat` and read NA.
- **`ps`:** took 1.35 s on the login node (2,842 processes) and made some seconds late, so it now runs in the background. After that, 11 lines in 11 s, every gap 1 s. Each other reading takes 0.1–13 ms.

**Predictions** (written before any run):
1. **The checks pass.**
   - `thpoff` takes on all 9 nodes, and phase A's check passes.
   - Every Charades run commits 944,120,483 in every arm, and every Devastator run 881,171,148 (SD's count).
   - The sampler writes about one line a second on all 9 nodes. Every step is on its pair, and `/tmp` is empty at the end.
2. **Base repeats SD.**
   - 15–35% of base runs fall under half the base median (SD: 27%).
   - Every slow base run has a high-fault process.
   - Base runs that are not slow run at 190–215 M ev/s, so the new sampler costs nothing measurable.
3. **Not NUMA balancing.** Every Charades process shows the `local` policy. Its `numa_scan_seq` and `total_numa_faults` stay at 0, as on Stampede3 under `--localalloc` (§164).
4. **Huge pages are involved.**
   - In most slow base runs, the high-fault processes' huge-page share is under half the median of the run's other processes.
   - At the run's start, their nodes have fewer free order-9 and order-10 blocks than nodes without high-fault processes.
   - `thp_fault_fallback` rises faster during slow runs. Confidence moderate.
5. **TLB shootdowns land on the high-fault processes' own cores.** The block of each high-fault process gets at least 5× the median block's TLB shootdowns, and its hardware-interrupt time is the one that rises.
6. **notrim removes most slow runs.**
   - Its share of slow runs is at most a quarter of base's.
   - Its median is at or above base's (1.00–1.08× on runs that are not slow; §92, §95 and §159 measured 1.055–1.083× on Stampede3).
7. **thpoff makes runs slower.** Most of its runs fall under half the base median, and its median is under 120 M ev/s, because every process then faults on 4 KB pages. This is predictions 4 and 6 together (G and T). If instead thpoff removes the slow runs, the cost is the kernel's own huge-page work, not fallback; I give that lower odds.
8. **Devastator runs as in SD:** median 185–195 M ev/s, at most 3% slow.
9. **Runs and cost.**
   - About 30 cycles per pair, so about 120 Charades runs per arm (fewer for thpoff if prediction 7 holds) and 120 Devastator runs.
   - About 26.5 min (the job runs until its 6-min guard), so about 510 SUs, at most 614 (9 nodes × 128 cores × 32 min).
   - Anvil's total would become about 2,420 of 20,000 SUs.

**Decision rules:**
- **notrim removes the slow runs** (prediction 6): reported to Ritvik with two options. No change enters stage C without his decision, and Ca and Cb stay held until then.
  - **(a) No-trim in Ca and Cb's Charades runs.** Devastator and ROSS are unchanged. Anvil's Charades launch would then differ from Stampede3's, and the paper says so.
  - **(b) A change in Charades or htram** so that its allocations stop returning memory and faulting it back in, tested in a later job.
- **thpoff removes them:** the same, with `thpoff` in place of no-trim.
- **Both remove them:** reported with both arms' rates on runs that are not slow. Ritvik chooses.
- **Neither does:** reported with the per-process readings, and a next diagnostic designed from them (for example, LCI's memory registration).
- **Base does not repeat SD** (under 5% slow): inconclusive about the fixes; reported. Ritvik decides whether to release Ca and Cb unchanged.
- **NUMA counters rise:** reported, with which processes lack the `local` policy.
- **No number from this job goes into a table.**

**Submission, after approval:** copy the three files to `$P/scripts/` and check their md5s there, then `sbatch /anvil/scratch/x-rrao/pads27/scripts/slowfault.sh` (the script's own lines: `wide`, 9 nodes, 32 min).

### §343 · Job SF results: the slow processes are NUMA balancing on memory without huge pages; `numactl --localalloc` does not stop the balancer on Anvil (2026-12-17; batch job 22820709, stopped after phase A)

> **Status: current.** Design and predictions in §342.
> - **Allocation:** a[318,331,336,340,345,485-486,493-494], 09:03:24–09:04:50 (86 s), 27.5 SUs (9 nodes × 128 cores × 86 s). Pairs P1 a331,a336; P2 a340,a345; P3 a485,a486; P4 a493,a494; a318 beside.
> - **Stopped by its own check after phase A.** The phase A check failed on the notrim arm's tunables, and the job stopped as designed (exit 1). Phase B and Devastator never ran.
> - **The failure was the check, not the arm.** glibc 2.28 writes a NUL after each tunable it recognises while parsing `GLIBC_TUNABLES`. So `/proc/<pid>/environ` shows the value cut at the first colon (`glibc.malloc.trim_threshold=1073741824`), followed by `glibc.malloc.top_pad=67108864` as a separate entry. This was reproduced on a login node with `sleep`. The cut value is evidence that glibc read the setting. The Mac stub wrote the whole string, so the stub tests never met this.
> - **What ran and how it checked out:**
>   - all four phase A Charades runs were ok and committed 944,120,483;
>   - `thpoff` took on 9 of 9 nodes;
>   - the sampler wrote one T line a second on all 9 nodes (72 each);
>   - 12 steps were on their pair or on all nodes; `/tmp` was empty at the end.
> - **Data:** small files and the samples in `jobs/charades-data/anvil/22820709/`. The full folder, with the Charades traces (34 MB), is in the Mac's `~/charades-data/anvil/22820709/`.
> - **Analysis:** `sf_A.py` → `sf_A.txt` (per run, node and process), and `sf_A_series.py` → `sf_A_series_a336.txt`, `sf_A_series_a485.txt` (per second).

**Answer.** The slow processes are the ones whose startup memory came back in 4 KB pages instead of 2 MB huge pages. The kernel's automatic NUMA balancing then works on those pages for the whole run. `numactl --localalloc` was meant to keep the balancer away, but on Anvil it doesn't.

Three conditions combine:
1. **Our processes run under the default memory policy.** Anvil's `numactl` is Spack's 2.0.14 (it comes first in `PATH`, with or without `env.sh`'s modules). On a login node, `numactl --localalloc numactl --show` prints `policy: default`, against `policy: preferred` for `--preferred=0`. So the balancer scans every Charades process. Stampede3's `numactl` set a real policy and stopped it (§164).
2. **Each process touches its startup memory before its threads are pinned.** Each process touches about 5.2 GB in its first 2 s, from its main thread, with no pinning yet. So that memory lands in whichever NUMA domain the scheduler ran the main thread in.
3. **One domain on each node already holds memory that isn't ours.** It holds about 8 GB of huge-page memory before our runs start, and on some nodes that domain has few free 2 MB blocks left. A process whose startup memory lands there gets 4 KB pages.

**Phase A runs** (M ev/s, higher is better; "4 KB share" is the share of a process's anonymous memory not in huge pages, at the run's last reading):

| run | arm | nodes | M ev/s | exec (s) | processes with 4 KB share over 10% | most minor faults in one process | node's THP fallbacks during the run |
|---|---|---|---|---|---|---|---|
| P3 | base | a485, a486 | 197.64 | 4.78 | 0 of 16 (3–4% each) | 74 k | 0, 0 |
| P4 | notrim | a493, a494 | 222.89 | 4.24 | 0 of 16 (1%) | 29 k | 0, 0 |
| P1 | notrim | a331, a336 | **81.32** | 11.61 | **2 of 16** (a336's processes 12 and 14: 40% and 58%) | **1,263 k** | 0, **2,244** |
| P2 | thpoff | a340, a345 | **42.12** | 22.42 | 16 of 16 (100%, by design) | 4,266 k | 0, 0 |

**What the samples show:**

- **The balancer scans every process in every arm.**
  - Each process's `total_numa_faults` (`/proc/<pid>/sched`) reaches up to 261 k in the fast runs, 159 k–579 k in the slow notrim run and 0.98–1.6 M under thpoff.
  - Node-wide on a485 (fast run), the balancer makes 0.02–3.5 M page-table entries inaccessible per second. That is the steady scanning whose cost §164 measured on Stampede3 (1.024–1.049× at 16 nodes once it was stopped).
  - Every Anvil Charades run so far used `ctl_sweep.sh`'s `--localalloc` (§342), so stage B, Cpre and SD all ran with the balancer on.
  - `numa_maps` reads `default` for every mapping, with or without `--localalloc`, so the sampler's `policies` field can't show the policy on this kernel. §342's prediction 3 relied on it.
- **The startup memory is touched before pinning.**
  - At the sampler's first reading of each process (about 2 s in), it has 2 threads. Its main thread has already taken all the startup faults: in a336's processes 12 and 14, 538 k and 630 k (4 KB pages); in a normal process, 8 k (huge pages). That main thread was then on CPUs 82–84 in all three processes read.
  - Five seconds later each process has 16 threads, pinned to its own block: process 8 to cores 1–15, process 12 to 65–79, process 14 to 97–111. Block k is NUMA domain k (MACHINES.md).
  - **Memory doesn't follow the processes.** On a336, domains 3 and 4 used about 1 GB each during the run, and domains 0 and 6 about 9 GB each. On the fast pair's a485, domains 0 and 6 used about 1 GB each, and domains 3, 5 and 7 about 9–10 GB each.
- **One domain per node is already short of 2 MB blocks.** At the first reading, before our runs, every one of the 9 nodes had 8.0–8.3 GB of huge-page memory in exactly one domain. The domain differs by node (a318 0, a331 7, a336 6, a340 5, a345 6, a485 1, a486 5, a493 5, a494 4).:

  | node, domain | MemFree (GB) | free in 2 MB and 4 MB blocks (GB) |
  |---|---|---|
  | a336, domain 6 | 16.7 | **3.7** |
  | a340, domain 5 | 16.6 | **5.6** |
  | the other 7 nodes' busy domains | 22.3–22.8 | 14.3–18.8 |
  | all other domains | 21.8–31.1 | 10.0–30.0 |

  Two processes' 5.2 GB each can't come back as huge pages in a336's domain 6.
- **The slow run (P1) is a336's processes 12 and 14.**
  - **Startup:** a336 recorded 2,244 THP fallbacks (all at startup), the only node in phase A with any. During the run, processes 12 and 14 had 40% and 58% of their memory in 4 KB pages; every other process had at most 6%.
  - **Where those pages are:** domain 6 lost 9.1 GB of free memory, but its huge-page memory rose only 3.7 GB. The other 5.4 GB matches the two processes' 5.1 GB of 4 KB pages. So their 4 KB pages are in domain 6 (inferred from the per-domain totals, not read per process).
  - So process 14's 4 KB pages are local (it is pinned to domain 6), and process 12's are remote (it is pinned to domain 4).
- **During the run, both take NUMA hinting faults all the way through. Only process 12 drives a TLB-shootdown storm.**

  | a336, over P1's 20 s | process 12 (domain 4, 4 KB pages remote) | process 14 (domain 6, 4 KB pages local) | the node's other 6 processes |
  |---|---|---|---|
  | minor faults per second after startup (thousands) | 20–47 (5 in the first second) | 21–52 (182 in one second) | 0–4 (11–69 in one second) |
  | system time, whole process (jiffies; 100 a second) | 2,473 | 557 | 208–298 |
  | TLB-shootdown interrupts on its 16 cores (millions) | **53.8** (3.0–5.7 M a second) | 0.09 | 0.23–0.85 per block |
  | hardware-interrupt time on its block (jiffies) | **2,065** | 128 | 140–177 per block |
  | user time on its block (jiffies) | 13,647 | 17,604 | 17,543–18,071 per block |

  - **Faults:** for 10 consecutive seconds of the run, a336 takes 62–101 k faults a second, 95–99% of them NUMA hinting faults. Every 4 KB page the balancer marks costs one fault, so a process with 2–3 GB of 4 KB pages takes about 512× more hinting faults than the same memory in huge pages.
  - **Shootdowns:** they sit on the one process whose 4 KB pages are remote. A likely source is the balancer trying to move those pages: node-wide it records 0.06–1.5 M failed and 0–13 k successful migrations a second. The counters don't show this directly, because the fast pair's a485 also reports up to 2.6 M failed migrations a second.
  - **Effect on the run:** process 12's block lost about a fifth of its user time to kernel and interrupt time. Its partner a331 shows nothing unusual: all 8 processes at 99% huge pages, 31–41 k faults, block interrupt time 132–150 jiffies.
- **thpoff makes every process like process 14 or 12.**
  - Every process took 3.1–4.3 M minor faults. Each node took 17–19 M hinting faults, and 13 of the 16 blocks 39–70 M TLB shootdowns.
  - Rate 42.12 M ev/s, 0.21× the base run.
  - This shows what 4 KB pages cost with the balancer on, not what they cost without it.
- **notrim doesn't prevent it.** One of its two runs was the slow P1, with the signature above. Its faults are startup faults and hinting faults (above), not memory returned and faulted back in.
- **Why Devastator was normal on the same nodes in SD** (consistent with this; Devastator didn't run in SF): `run_deva.sh` launches it with `srun --cpu-bind=cores`. So Slurm binds each Devastator process to its 16 cores before it touches memory, and its startup memory lands in its own domain. Charades launches with `--cpu-bind=none` and pins its PE threads only after the startup allocation.
- **SD's per-node pattern fits** (§341 and §342; SD's nodes were different, so this is not a check).
  - Where the 8 GB sits, and how many 2 MB blocks that domain has left, is a property of the node at the time.
  - Where the main threads run at startup changes every run.
  - That gives high-fault processes that rarely repeat in one domain (10% against 7.6%), but much more often on some nodes than others.

**Predictions (§342):**
1. **Checks: wrong, because of the check itself.** Everything else held: `thpoff` 9 of 9, counts right in all 4 runs, sampler 1 line a second, placement right, `/tmp` empty. But the phase A check stopped the job on glibc 2.28's cut tunables value (above). Devastator never ran.
2. **Base repeats SD: not scored.** One base run, at 197.64 M ev/s (in 190–215), with no high-fault process.
3. **Not NUMA balancing: wrong.** No process has a real policy, and every process's balancer counters rise. The cause is Anvil's `numactl`, not the kernel.
4. **Huge pages are involved: right.** The two high-fault processes had 42% and 60% of their memory in huge pages during the run, against 95–99% for the rest of the run: 0.42× and 0.61× the median, so under half for one. Their domain had the fewest free 2 MB blocks of the 72 domains, and the only THP fallbacks were on their node. Only one slow run, so "most" can't be scored.
5. **TLB shootdowns on the high-fault processes' cores: half right.** Process 12's block got about 80× the node's median block (53.8 M against 0.66 M), and its interrupt time is the one that rose. Process 14's block got 0.09 M. Shootdowns need the high fault rate *and* remote pages, which §342 didn't foresee.
6. **notrim removes most slow runs: wrong in substance** (2 runs, not scored formally). Its P1 run was slow with the full signature.
7. **thpoff makes runs slower: right** (one run, 42.12 M ev/s, under 120). §342's reason, that every process faults on 4 KB pages, holds. It also shows the balancer is what makes those faults so costly.
8. **Devastator: not run.**
9. **Runs and cost: not reached.** 86 s, 27.5 SUs instead of about 510. Anvil's total is about 1,940 of 20,000 SUs.

**What this means for a fix** (not tested; no change enters stage C without Ritvik's decision; Ca 22802027 and Cb 22802028 stay held):
- **Candidate: launch each Charades process bound to its own domain from the start.** This is §164's "bound" arm: `scripts/stampede3/numabind.sh`, which runs `numactl --cpunodebind=$SLURM_LOCALID --membind=$SLURM_LOCALID`; 8 processes per node here, one per domain. It does two things:
  - **It sets a real policy**, so the balancer skips the process, as `--localalloc` did on Stampede3. That removes the hinting faults and shootdowns, and probably the steady scanning cost in fast runs too (§164: 2–5%).
  - **It puts the startup memory in the process's own domain,** as Slurm already does for Devastator.
- **It doesn't make 2 MB blocks.** On a node like a336, the process pinned to the domain holding the 8 GB would still get about 1.5 GB of 4 KB pages, now without the balancer. What that costs isn't known: thpoff's 0.21× includes the balancer.
- **Fairness.** The bound launch gives Charades on Anvil what `--localalloc` gave it on Stampede3. Devastator keeps Slurm's binding with the default policy (balancer on, local memory), as on Stampede3.
- **Fixes to the check for any rerun:**
  - compare the tunables only up to the first colon (or drop the notrim arm, which this job rules out);
  - record each process's policy with `numactl --show` from inside the launch, as `numabind.sh` does, not from `numa_maps`.
- **No number from this job goes into a table.**

### §344 · Charades' slow 2-node runs on Anvil: binding each process to its own NUMA domain, a test job (design, 2026-12-18; written before any runs; batch job 22854171)

> **Status: design; submitted.** Ritvik asked for it on 2026-12-18, after §343 ("queue the short follow up job"). Submitted 2026-12-18 as **22854171** (`sbatch /anvil/scratch/x-rrao/pads27/scripts/slowbind.sh`; md5s on Anvil equal the repository's), pending on `wide`.
> - **Job SB:** `scripts/anvil/slowbind.sh` (md5 f03a34f7), with `scripts/anvil/numabind.sh` (9742045e), `scripts/anvil/sf_sampler.py` (e60dc33b, SF's with one more reading) and `scripts/anvil/thpoff.c` (faf1c7f8). All four are in `$P/scripts/` on Anvil, with md5s equal to the repository's. `env.sh` 108c9321, `run_deva.sh` 9f558245 and `ctl_sweep.sh` e808c58a are SD's and SF's.
> - **Partition:** `wide`, 9 nodes, 32 min, like SD and SF.
> - `check_job_script.sh --step-nodelist` passes on the script (4 step lines with `--nodelist`) and with `--cmd` on the submit line.

**Question.** §343 found the slow runs to be automatic NUMA balancing working on startup memory that came back in 4 KB pages. Does launching each Charades process bound to its own NUMA domain remove them? What does binding gain or cost in runs that are not slow? And what do 4 KB pages cost once the balancer is off? That last answer says whether the huge-page fallback that binding can't prevent still matters.

**Why binding** (checked on an Anvil login node, 2026-12-18):
- **`numactl --localalloc` leaves the balancer on here.** `strace` shows it calling `set_mempolicy(MPOL_DEFAULT)`, the same as no policy. `numactl --cpunodebind=1 --membind=1` calls `set_mempolicy(MPOL_BIND, node 1)`.
- **Measured on a process touching 256 MB for 7 s** (`total_numa_faults` in `/proc/<pid>/sched`):
  - plain launch: 97,828–114,084 in 3 of 3 trials;
  - `--localalloc`: 113,792–114,689 in 2 of 3 trials, and 0 in the first (not explained);
  - `numabind.sh`: 0 in 3 of 3.
- **Binding also places the startup memory.** With CPUs and memory bound to domain `SLURM_LOCALID` from the start, the main thread's 5.2 GB comes from the process's own domain. This is what Slurm's `--cpu-bind=cores` already does for Devastator.
- **It is §164's "bound" arm,** which on Stampede3 was level with `--localalloc` (paired, 0.993–1.003).

**Design** (SF's layout and runs, with the arms changed):
- **Arms,** each Charades run being stage C's 2-node probe (σ 2,000, PP 512, W 400, full length, 944,120,483 committed, traced):
  - **base:** as SD, SF and stage C (`numactl --localalloc`).
  - **bind:** under `numabind.sh` instead, which runs `numactl --cpunodebind=k --membind=k`, k = `SLURM_LOCALID` (process k's PEs are on domain k's cores by `+pemap`). Each task writes its binding to the run's log.
  - **bindthp:** bind, plus `thpoff` (transparent huge pages off): 4 KB pages without the balancer.
- **Phase A:** the four pairs side by side, one run each (bind P1, bindthp P2, base P3, bind P4), then the sampler's check.
- **Phase B:** cycles of three Charades runs (one per arm, order rotating by cycle and pair) and one Devastator run (SD's) until 6 min are left.
- **Checks that stop the job:**
  - **At the start, on all 9 nodes:** `numabind` + `thpoff --touch` must report policy bind on domain 0 and get huge pages, and `thpoff` + `numabind` + `thpoff --touch` must report policy bind and no huge pages. This is the bindthp chain.
  - **Every Charades run:** a bound run's log must show all 16 tasks with `policy: bind` and `cpubind` and `membind` equal to their local id; a base run's log must show none.
  - **Phase A:** every bound process must have no balancer faults (`total_numa_faults` 0 in every reading) and at least 95% of its pages on its own domain; bindthp's must have no huge pages.
  - **SF's other stops:** a failed run, a wrong count, missing trace files, the sampler, the step beside it.
- **The sampler** is SF's plus an M line every 5 s: each process's pages on each NUMA node, summed from `numa_maps`. On a login node a reading took 7 ms per 512 MB of 4 KB pages (about 70 ms for a 5.2 GB process) and 0.4 ms with huge pages. SF's memory readings walk the same page tables and kept the sampler on time.
- **Mac stub test** (`scratchpad/slowbind`):
  - a full run: rc 0; about 320 runs per arm; each arm's settings reached only its runs (321/322/321 by the wrapper log); bound runs `numabind=16/16`, base `0/0`; injected slow runs flagged; 2,250 steps placed right; `/tmp` empty.
  - seven stop paths, each exit 1: `numabind` not taking on a node; a task on the wrong domain (phase A and phase B); a `numabind` line in a base run; balancer faults in a bound process; bound memory off its domain; huge pages under `thpoff`.
- **Login-node checks:** `numabind.sh` prints `policy: bind cpubind: 1  membind: 1` and binds through `exec`, and through `thpoff`. The dry run passes against the real build (charades-r6 9f7480a).

**Analysis plan:**
1. Per arm: runs, slow runs (under half the base median), median, and median of runs not slow. Also bind ÷ base and bindthp ÷ bind paired by pair and cycle.
2. Each slow run: per process, minor and hinting faults, 4 KB share, own-domain share (M lines); per block, TLB shootdowns and interrupt time. Does every slow base run have a process with many 4 KB pages, and is the shootdown storm on the one whose pages are remote?
3. Bound processes: own-domain share, and 4 KB share on each node's busy domain (the one holding the 8 GB that isn't ours), and whether those runs are slower.
4. bindthp against bind: rate, faults, shootdowns.
5. Devastator as in SD, and each node's memory state at the start (N lines).

**Predictions** (written before any run):
1. **The checks pass.**
   - `numabind` and `thpoff` take on 9 of 9 nodes.
   - Every bound run shows 16/16 and every base run 0/0.
   - Phase A's check passes: bound processes take no balancer faults and have at least 95% of their pages on their own domain.
   - Counts are 944,120,483 (Charades) and 881,171,148 (Devastator). The sampler stays on time, every step is on its pair, and `/tmp` is empty at the end.
2. **Base repeats SD.**
   - 15–35% of base runs are slow (SD 27%).
   - Each slow base run has at least one process with at least 20% of its memory in 4 KB pages.
   - In most, one block gets at least 5× the node's median block's TLB shootdowns, and that block's process has under half its pages on its own domain.
3. **bind removes the slow runs:** at most 1 bind run under half the base median. Confidence high.
4. **bind gains in runs that are not slow:** its median is 1.00–1.06× the median of base's runs that are not slow (§164: 1.024–1.049 from keeping the balancer away). Paired by cycle, the same.
5. **Bound memory is local:** every bound process has at least 99% of its pages on its own domain. Base processes range widely, some under half.
6. **The fallback left under bind doesn't make runs slow.** On nodes whose busy domain is short of 2 MB blocks, the process bound there sometimes has 4 KB pages (up to about 30% of its memory). Its runs are within 5% of bind's median. Confidence moderate.
7. **4 KB pages without the balancer cost little:** bindthp's median is 0.80–0.97× bind's, with no slow runs and no shootdown storms (no block at 5× the median block). Confidence moderate: Anvil has no measurement of 4 KB pages without the balancer yet. thpoff's 0.21× in §343 was with it.
8. **Devastator runs as in SD:** median 185–195 M ev/s, at most 3% slow.
9. **Runs and cost:**
   - 25–30 cycles per pair (fewer if bindthp is slower), so 100–120 Charades runs per arm and about 100 Devastator runs.
   - About 26.5 min, so about 510 SUs, at most 614 (9 nodes × 128 cores × 32 min).
   - Anvil's total would become about 2,450 of 20,000 SUs.

**Decision rules:**
- **bind removes the slow runs (prediction 3) and is at or above base's runs that are not slow:** reported to Ritvik, with the recommendation to run Ca and Cb's Charades runs under `numabind.sh`. That means cancelling the held 22802027 and 22802028 and resubmitting with the bound launch.
  - Devastator (already bound by Slurm) and ROSS (MPI binding) are unchanged.
  - The paper says Charades' processes are bound to their NUMA domain on Anvil.
  - Ritvik decides, including whether stage B's calibration needs another look.
- **bindthp has slow runs or shootdown storms:** the fallback left under bind could still matter on crowded nodes. This is reported with the per-node readings, and fixes for it (for example, asking for huge pages with `madvise`) are a separate decision.
- **bind does not remove the slow runs:** reported with the per-process readings, and a next diagnostic designed from them.
- **Base does not repeat SD** (under 5% slow): inconclusive about the slow runs. bind's effect on runs that are not slow is still measured, and Ritvik decides.
- **Phase A's check fails on bound processes** (balancer faults, or memory off their domain): the job stops after about 2 min, about 30 SUs. That means something inside the process undoes the binding; it is reported with the readings.
- **No number from this job goes into a table.**

**Submission:** `sbatch /anvil/scratch/x-rrao/pads27/scripts/slowbind.sh` (the script's own lines: `wide`, 9 nodes, 32 min). Ca 22802027 and Cb 22802028 stay held.
