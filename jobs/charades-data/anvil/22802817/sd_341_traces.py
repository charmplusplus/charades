#!/usr/bin/env python3
"""§341: SD (22802817) trace analysis, per Charades run.

usage: sd_341_traces.py <run dir> [<run dir> ...]
A run dir holds one subfolder per node (unpacked <node>.tgz) with
gvt_waves_<process>.csv (every process), gvt_trace.csv and pe_stats.csv (the
node of process 0).

gvt_waves columns: first_s, last_s, result_s, last_rank, handled_s, minflt,
nivcsw, utime_us, stime_us, stime_max_us, stime_max_rank (one row per count
wave; minflt .. stime are the process's getrusage deltas since its previous row).
"""
import csv, glob, os, sys, statistics as st


def load(rd):
    procs = {}
    for f in glob.glob(os.path.join(rd, "*", "gvt_waves_*.csv")):
        node = os.path.basename(os.path.dirname(f))
        p = int(os.path.basename(f)[len("gvt_waves_"):-4])
        rows = list(csv.DictReader(open(f)))
        procs[p] = (node, [{k: float(v) for k, v in r.items()} for r in rows])
    tr = glob.glob(os.path.join(rd, "*", "gvt_trace.csv"))
    waves = [{k: float(v) for k, v in r.items()} for r in csv.DictReader(open(tr[0]))] if tr else []
    ps = glob.glob(os.path.join(rd, "*", "pe_stats.csv"))
    pes = [{k: (float(v) if k not in () else v) for k, v in r.items()} for r in csv.DictReader(open(ps[0]))] if ps else []
    return procs, waves, pes


for rd in sys.argv[1:]:
    procs, waves, pes = load(rd)
    name = os.path.basename(rd.rstrip("/"))
    n = min(len(r) for _, r in procs.values())
    nodes = sorted({nd for nd, _ in procs.values()})
    print(f"== {name}: {len(procs)} processes on {', '.join(nodes)}, {n} waves")
    # 1. round length over the run (PE 0's waves), by tenth of the run
    if waves:
        t0, t1 = waves[1]["start_s"], waves[-1]["end_s"]
        dec = [[] for _ in range(10)]
        for w in waves[1:]:
            k = min(9, int(10 * (w["start_s"] - t0) / (t1 - t0)))
            dec[k].append(1e6 * (w["end_s"] - w["start_s"]))
        print("  wave µs (PE 0), median by tenth of the run: " + " ".join(f"{st.median(d):.0f}" for d in dec if d))
        comp = [w["completed"] for w in waves[1:]]
        val = [w["valid"] for w in waves[1:]]
        print(f"  per wave: valid {st.mean(val):.1f}, completed {st.mean(comp):.2f}")
    # 2. which process is last in each wave, and where its time goes
    last = {p: 0 for p in procs}
    work = {p: [] for p in procs}
    for i in range(2, n):
        lp = max(procs, key=lambda p: procs[p][1][i]["last_s"])
        last[lp] += 1
        for p, (_, r) in procs.items():
            work[p].append(1e6 * (r[i]["last_s"] - r[i - 1]["result_s"]))
    by_node = {nd: sum(last[p] for p in procs if procs[p][0] == nd) for nd in nodes}
    print("  last process per wave, share by node: " + ", ".join(f"{nd} {by_node[nd] / (n - 2):.2f}" for nd in nodes))
    top = sorted(last, key=lambda p: -last[p])[:4]
    print("  most often last: " + ", ".join(f"process {p} ({procs[p][0]}) {last[p] / (n - 2):.2f}" for p in top))
    # 3. per process totals over the run (rows 1..: skip the start-up row)
    print("  per process: work µs per wave (median), minor faults, involuntary switches, user s, sys s, largest single-PE sys s")
    for p in sorted(procs):
        nd, r = procs[p]
        mf = sum(x["minflt"] for x in r[1:])
        cs = sum(x["nivcsw"] for x in r[1:])
        ut = sum(x["utime_us"] for x in r[1:]) / 1e6
        stt = sum(x["stime_us"] for x in r[1:]) / 1e6
        smx = max(x["stime_max_us"] for x in r[1:]) / 1e6
        print(f"    {p:2d} {nd}: work {st.median(work[p]):6.0f}  minflt {mf:9.0f}  nivcsw {cs:7.0f}  user {ut:7.2f}  sys {stt:6.2f}  max PE sys/wave {smx:.4f}")
    # 4. pe_stats: per node, exec and blocked
    if pes:
        for nd in nodes:
            ps = [x for x in pes if procs.get(int(x["process"]), ("?",))[0] == nd]
            if ps:
                print(f"  pe_stats {nd}: exec_s median {st.median(x['exec_s'] for x in ps):.2f}, total_s {st.median(x['total_s'] for x in ps):.2f}, "
                      f"window-blocked batches median {st.median(x['batches_window'] for x in ps):.0f}, rolled back {sum(x['rolled_back'] for x in ps):.0f}")
