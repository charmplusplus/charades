# Other networks

The check that the paper's conclusions hold beyond Omni-Path: builds, gates, calibration and scaling on Anvil (HDR InfiniBand) and Frontier (Slingshot-11). Setup, rules and per-machine status are in [../MACHINES.md](../MACHINES.md); the Stampede3 tables do not change. Part of the Charades results: the current paper tables are on the front page, [../RESULTS.md](../RESULTS.md), and every section's date, job, status and file is in [INDEX.md](INDEX.md).

| § | date | status | section |
|---|---|---|---|
| 287 | 2026-12-08 | current | Frontier stage A: builds and the gate: one committed count per workload in all three engines at 2 nodes; RO… |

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
