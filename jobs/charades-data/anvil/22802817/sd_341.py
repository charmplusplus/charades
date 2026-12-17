#!/usr/bin/env python3
"""§341: analysis of SD (22802817), the Anvil 2-node slow-run diagnostic (§337).

usage: sd_341.py <SD folder (copy of $P/SD_22802817)> [section ...]
sections: runs overlap counters cpu procs deva (default: all). The trace
sections (waves, procs_late) are in sd_341_traces.py.

Reads results.txt (one line per run: engine, tag, pair, nodes, start, end, ...)
and samp/<host>.txt (sampler: T lines every second with the InfiniBand port's
counters and /proc/stat's cpu line; P lines every 5 s with the five busiest
processes not ours, by ps's lifetime-average pcpu).
"""
import os, re, sys, statistics as st
from collections import defaultdict

D = sys.argv[1]
SECTIONS = sys.argv[2:] or ["runs", "overlap", "counters", "cpu", "procs", "deva"]
PAIRS = {"P1": ("a681", "a685"), "P2": ("a693", "a696"),
         "P3": ("a703", "a706"), "P4": ("a709", "a710")}


def kv(line):
    return dict(re.findall(r"(\S+?)=(\S+)", line))


runs = []
for ln in open(os.path.join(D, "results.txt")):
    if not ln.startswith("engine="):
        continue
    r = kv(ln)
    r["start"], r["end"] = int(r["start"]), int(r["end"])
    r["rate"] = float(r["M_ev_s"])
    m = re.match(r"([cd])_([ABC])(\d*)_p(\d)", r["tag"])
    r["phase"], r["cycle"] = m.group(2), int(m.group(3) or 0)
    runs.append(r)
C = [r for r in runs if r["engine"] == "charades"]
V = [r for r in runs if r["engine"] == "deva"]
cmed = st.median(r["rate"] for r in C)
vmed = st.median(r["rate"] for r in V)
for r in C:
    r["slow"] = r["rate"] < 0.5 * cmed
for r in V:
    r["slow"] = r["rate"] < 0.5 * vmed or int(r.get("longest_slow_status_run", 0)) >= 2


def q(xs, p):
    xs = sorted(xs)
    if not xs:
        return float("nan")
    k = (len(xs) - 1) * p
    i = int(k)
    return xs[i] if i + 1 >= len(xs) else xs[i] + (xs[i + 1] - xs[i]) * (k - i)


if "runs" in SECTIONS:
    print(f"== runs: Charades {len(C)} (median {cmed:.2f} M ev/s), Devastator {len(V)} (median {vmed:.2f})")
    print("rate histogram, Charades (M ev/s, bins of 10):")
    h = defaultdict(int)
    for r in C:
        h[int(r["rate"] // 10) * 10] += 1
    for b in sorted(h):
        print(f"  {b:4d}-{b + 9:<4d} {h[b]:4d} " + "#" * h[b])
    print("per pair and phase: runs / slow (rate < 0.5 x median) / median rate of normal and of slow runs")
    for p in PAIRS:
        for ph in "ABC":
            xs = [r for r in C if r["pair"] == p and r["phase"] == ph]
            s = [r["rate"] for r in xs if r["slow"]]
            n = [r["rate"] for r in xs if not r["slow"]]
            print(f"  {p} {ph}: {len(xs):3d} runs, {len(s):3d} slow, normal median "
                  f"{st.median(n) if n else float('nan'):7.2f}, slow median {st.median(s) if s else float('nan'):7.2f}")
    # rounds, events per message, rollbacks: slow against normal
    for key in ("rounds", "ev_per_msg", "rolled_back", "exec_s"):
        s = [float(r[key]) for r in C if r["slow"]]
        n = [float(r[key]) for r in C if not r["slow"]]
        print(f"  {key}: normal median {st.median(n):.4g} (q10-q90 {q(n, .1):.4g}-{q(n, .9):.4g}), "
              f"slow median {st.median(s):.4g} ({q(s, .1):.4g}-{q(s, .9):.4g})")
    # runs of consecutive slow Charades runs on each pair (phase B order)
    print("sequence per pair (phase A, B cycles, C; S = slow, . = normal; d = slow Devastator after that cycle):")
    for p in PAIRS:
        seq = ""
        for r in sorted([r for r in runs if r["pair"] == p], key=lambda r: r["start"]):
            if r["engine"] == "charades":
                seq += "S" if r["slow"] else "."
            elif r["slow"]:
                seq += "d"
        print(f"  {p}: {seq}")
    # does a slow run make the next one on the same pair more likely slow?
    a = b = c = d = 0
    for p in PAIRS:
        xs = sorted([r for r in C if r["pair"] == p], key=lambda r: r["start"])
        for x, y in zip(xs, xs[1:]):
            if x["slow"]:
                a += y["slow"]; b += 1
            else:
                c += y["slow"]; d += 1
    print(f"  P(slow | previous slow) = {a}/{b} = {a / b:.2f}; P(slow | previous normal) = {c}/{d} = {c / d:.2f}")


def overlap(r, x):
    return max(0, min(r["end"], x["end"]) - max(r["start"], x["start"]))


if "overlap" in SECTIONS:
    print("== overlap: what the other pairs ran during each phase-B Charades run")
    # for each Charades run, the share of its window during which each other pair ran
    # Devastator, and how many other pairs had a slow Charades run overlapping it
    rows = []
    for r in C:
        if r["phase"] != "B":
            continue
        w = max(1, r["end"] - r["start"])
        dev = sum(overlap(r, x) for x in V if x["pair"] != r["pair"]) / w
        cha = sum(overlap(r, x) for x in C if x["pair"] != r["pair"]) / w
        sl = len({x["pair"] for x in C if x["pair"] != r["pair"] and x["slow"] and overlap(r, x) > 0})
        rows.append((r, dev, cha, sl))
    for lab, f in (("slow", True), ("normal", False)):
        xs = [t for t in rows if t[0]["slow"] == f]
        print(f"  {lab:6s} ({len(xs)}): other pairs' Devastator pair-seconds per second {st.mean(t[1] for t in xs):.2f}, "
              f"Charades {st.mean(t[2] for t in xs):.2f}; other pairs with a slow run at the same time {st.mean(t[3] for t in xs):.2f}")
    # slow share by number of other pairs running Devastator at the run's midpoint
    by = defaultdict(lambda: [0, 0])
    for r, _, _, _ in rows:
        mid = (r["start"] + r["end"]) / 2
        k = sum(1 for x in V if x["pair"] != r["pair"] and x["start"] <= mid < x["end"])
        by[k][0] += r["slow"]; by[k][1] += 1
    for k in sorted(by):
        print(f"  {k} other pairs running Devastator at the midpoint: {by[k][0]}/{by[k][1]} slow ({by[k][0] / by[k][1]:.2f})")
    # time clustering: slow runs per minute of the job, all pairs
    t0 = min(r["start"] for r in runs)
    m = defaultdict(lambda: [0, 0])
    for r in C:
        k = (r["start"] - t0) // 60
        m[k][0] += r["slow"]; m[k][1] += 1
    print("  slow / runs per minute of the job: " + " ".join(f"{m[k][0]}/{m[k][1]}" for k in sorted(m)))


def load_samples(host):
    T = []
    for ln in open(os.path.join(D, "samp", host + ".txt")):
        if ln.startswith("T "):
            parts = ln.split()
            t = float(parts[1])
            d = {}
            for p in parts[2:]:
                k, _, v = p.partition("=")
                d[k] = v
            T.append((t, d))
    return T


SAMP = {}


def samples(host):
    if host not in SAMP:
        SAMP[host] = load_samples(host)
    return SAMP[host]


def window(host, t0, t1):
    """first sample at or after t0 and last at or before t1"""
    T = samples(host)
    a = next((s for s in T if s[0] >= t0), None)
    b = next((s for s in reversed(T) if s[0] <= t1), None)
    return a, b


IBKEYS = ["out_of_buffer", "rnr_nak_retry_err", "local_ack_timeout_err", "out_of_sequence",
          "packet_seq_err", "duplicate_request", "implied_nak_seq_err", "roce_adp_retrans",
          "roce_adp_retrans_to", "rx_dct_connect", "req_rnr_retries_exceeded",
          "req_transport_retries_exceeded", "port_xmit_discards", "port_rcv_errors",
          "symbol_error", "link_downed", "link_error_recovery", "port_rcv_packets",
          "port_xmit_packets", "port_rcv_data", "port_xmit_data"]


def rate_delta(host, r, keys):
    a, b = window(host, r["start"], r["end"])
    if not a or not b or b[0] <= a[0]:
        return None
    dt = b[0] - a[0]
    out = {}
    for k in keys:
        try:
            out[k] = (float(b[1][k]) - float(a[1][k])) / dt
        except (KeyError, ValueError):
            out[k] = float("nan")
    return out


if "counters" in SECTIONS:
    print("== counters: per second of run, per node, Charades runs; median over slow and over normal runs on each pair")
    for p, hosts in PAIRS.items():
        xs = [r for r in C if r["pair"] == p]
        for h in hosts:
            print(f"  {p} {h}:")
            for k in IBKEYS:
                s = [d[k] for r in xs if r["slow"] for d in [rate_delta(h, r, [k])] if d]
                n = [d[k] for r in xs if not r["slow"] for d in [rate_delta(h, r, [k])] if d]
                if not s and not n:
                    continue
                ms = st.median(s) if s else float("nan")
                mn = st.median(n) if n else float("nan")
                if ms == 0 and mn == 0 and max(s + n) == 0:
                    continue
                print(f"    {k:28s} normal {mn:14.1f} (max {max(n) if n else 0:12.1f})   slow {ms:14.1f} (max {max(s) if s else 0:12.1f})")
    print("  Devastator runs, same counters (median per second, all pairs):")
    for k in ("out_of_buffer", "rnr_nak_retry_err", "local_ack_timeout_err", "out_of_sequence",
              "duplicate_request", "rx_dct_connect", "port_rcv_packets", "port_xmit_packets"):
        n = [d[k] for r in V for h in PAIRS[r["pair"]] for d in [rate_delta(h, r, [k])] if d]
        print(f"    {k:28s} {st.median(n):14.1f} (max {max(n):12.1f})")


if "cpu" in SECTIONS:
    print("== cpu: /proc/stat shares during runs (jiffies per second per node; 128 cores = 12,800 at 100 Hz)")
    names = ["user", "nice", "sys", "idle", "iowait", "irq", "softirq", "steal"]
    for p, hosts in PAIRS.items():
        xs = [r for r in C if r["pair"] == p]
        for h in hosts:
            line = []
            for lab, f in (("normal", False), ("slow", True)):
                vals = defaultdict(list)
                for r in xs:
                    if r["slow"] != f:
                        continue
                    a, b = window(h, r["start"], r["end"])
                    if not a or not b or b[0] <= a[0]:
                        continue
                    ca = [int(v) for v in a[1]["cpu"].split(",")]
                    cb = [int(v) for v in b[1]["cpu"].split(",")]
                    dt = b[0] - a[0]
                    for i, nm in enumerate(names):
                        vals[nm].append((cb[i] - ca[i]) / dt)
                line.append(lab + " " + " ".join(f"{nm} {st.median(vals[nm]):.0f}" for nm in names if vals[nm]))
            print(f"  {p} {h}: " + " | ".join(line))


if "procs" in SECTIONS:
    print("== procs: processes not ours seen in the top 5 (ps's lifetime-average pcpu), by node")
    for p, hosts in PAIRS.items():
        for h in hosts:
            seen = defaultdict(list)
            for ln in open(os.path.join(D, "samp", h + ".txt")):
                if ln.startswith("P "):
                    f = ln.split()
                    seen[(f[2], f[5])].append(float(f[4]))
            print(f"  {p} {h}: " + "; ".join(f"{u}/{c} max {max(v):.1f}%" for (u, c), v in sorted(seen.items(), key=lambda kv: -max(kv[1]))[:6]))


if "deva" in SECTIONS:
    print("== deva: Devastator on each pair; and Devastator right after a slow / normal Charades run on that pair")
    for p in PAIRS:
        xs = [r["rate"] for r in V if r["pair"] == p]
        print(f"  {p}: {len(xs)} runs, median {st.median(xs):.2f}, min {min(xs):.2f}, max {max(xs):.2f}, "
              f"slow {sum(r['slow'] for r in V if r['pair'] == p)}")
    after = {True: [], False: []}
    for p in PAIRS:
        seq = sorted([r for r in runs if r["pair"] == p], key=lambda r: r["start"])
        for x, y in zip(seq, seq[1:]):
            if x["engine"] == "charades" and y["engine"] == "deva":
                after[x["slow"]].append(y["rate"])
    for f in (True, False):
        xs = after[f]
        print(f"  after a {'slow' if f else 'normal'} Charades run: {len(xs)} Devastator runs, median {st.median(xs):.2f}, "
              f"min {min(xs):.2f}")
    for r in V:
        if r["slow"]:
            print(f"  slow Devastator {r['tag']}: {r['rate']:.2f}, slow status lines {r['longest_slow_status_run']}")


if "perrun" in SECTIONS:
    print("== perrun: each Charades run's irq and sys jiffies per second on each node, packets per committed event, and other users' processes in its window")
    rows = []
    for r in sorted(C, key=lambda r: r["start"]):
        cells = []
        for h in PAIRS[r["pair"]]:
            a, b = window(h, r["start"], r["end"])
            ca = [int(v) for v in a[1]["cpu"].split(",")]
            cb = [int(v) for v in b[1]["cpu"].split(",")]
            dt = b[0] - a[0]
            irq, sys_ = (cb[5] - ca[5]) / dt, (cb[2] - ca[2]) / dt
            pk = (float(b[1]["port_rcv_packets"]) - float(a[1]["port_rcv_packets"])) + \
                 (float(b[1]["port_xmit_packets"]) - float(a[1]["port_xmit_packets"]))
            others = set()
            for ln in open(os.path.join(D, "samp", h + ".txt")):
                if ln.startswith("P "):
                    f = ln.split()
                    t = float(f[1])
                    if r["start"] - 5 <= t <= r["end"] and f[5] not in ("slurmstepd", "systemd", "mmfsd", "pmdaproc"):
                        others.add(f[5])
            cells.append((h, irq, sys_, pk, others))
        rows.append((r, cells))
    for r, cells in rows:
        hi = max(cells, key=lambda c: c[1])
        print(f"  {r['tag']:9s} {'SLOW' if r['slow'] else '    '} {r['rate']:7.2f} | " +
              " | ".join(f"{h} irq {i:5.0f} sys {s:4.0f}" for h, i, s, _, _ in cells) +
              f" | pkts/ev {sum(c[3] for c in cells) / float(r['committed']):.4f} | " + ",".join(sorted(set().union(*[c[4] for c in cells]))))
    # irq of the pair's busier node against slowness
    print("  pair's higher irq per second (jiffies): slow runs / normal runs")
    s = [max(c[1] for c in cells) for r, cells in rows if r["slow"]]
    n = [max(c[1] for c in cells) for r, cells in rows if not r["slow"]]
    print(f"    slow   q10 {q(s, .1):.0f} median {st.median(s):.0f} q90 {q(s, .9):.0f}")
    print(f"    normal q10 {q(n, .1):.0f} median {st.median(n):.0f} q90 {q(n, .9):.0f}")
    for thr in (100, 150, 200):
        a = sum(1 for x in s if x > thr); b = sum(1 for x in n if x > thr)
        print(f"    above {thr}: slow {a}/{len(s)}, normal {b}/{len(n)}")
