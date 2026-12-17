#!/usr/bin/env python3
"""Traced runs of results section 328: why Charades' GVT round grows with process count.

Usage: trace_summary.py <job dir>     (the output directory of scripts/frontier/traceG.sh)

Reads <job dir>/results.txt and, for each traced run, the per-node tarballs
<job dir>/n<N>/<layout>/<tag>/trace/*.tgz (never unpacked on disk). Waves 10-95%
of each run, as in sections 80 and 116. Sections:
  A. rates, ms per GVT round, events per htram message; traced / untraced; the build check
  B. the advance split from gvt_waves_* (section 80's definitions)
  C. the late PE against the median PE of its process, from gvt_rec_* (section 116)
  D. the GVT-result step and execute() split, from exec_parts_*, recv_parts_*, pe_stats.csv (section 132)
  E. PE 0's waves (gvt_trace.csv): µs per wave, buckets asked, valid and completed, events in transit
  R. (section 330) allreduce ÷ default reduction, per cell and workload
  K. (section 333) --gvt-ask-ahead=-1 against off, under each reduction, with the buckets per wave
  W. (section 340) fixed W and controller arms against W 600, and the level-5 split per executed event
Cells are (nodes, layout, arm); the arm column (nw default, ar
--gvt-wave-allreduce=1, nwk and ark the same with --gvt-ask-ahead=-1; w<W> a fixed window,
w<W>k with ask-ahead, ctl and ctlL the controller) is shown when a job ran more than one.
A workload and arm with no runs of a section's level is left out of that section. A run that cannot be read prints ERROR, a traced run without files NO TRACE.
"""
import glob, io, statistics as st, sys, tarfile
from collections import Counter, defaultdict
import numpy as np

D = sys.argv[1]
WL = {"g2000": "σ 2,000", "uni": "uniform"}
LAY = {"8x7": (8, 7), "4x14": (4, 14)}
# x128pre's quarter-length W 600 runs on the paper's build (section 319), and
# Cp1's 64-node rounds at full length (section 324's table), for prediction 2
BUILD_REF = {("g2000", 128): 5958.80, ("uni", 128): 1860.49}
ROUND_REF = {("g2000", 64): 0.25, ("uni", 64): 0.53, ("g2000", 128): 0.30, ("uni", 128): 1.01}
med = st.median
fmean = lambda v: (sum(v) / len(v)) if v else float("nan")


def kv(line):
    return dict(x.split("=", 1) for x in line.split() if "=" in x)


R = [kv(l) for l in open(f"{D}/results.txt") if l.startswith("engine=charades")]
for x in R:
    x.setdefault("red", "nw")
ORDER = {"nw": 0, "ar": 1, "nwk": 2, "ark": 3, "ctl": 2e6, "ctlL": 3e6}


def order(v):
    if v in ORDER:
        return ORDER[v]
    if v[:1] == "w" and v[1:].rstrip("k").isdigit():
        return 10 + int(v[1:].rstrip("k")) + (0.5 if v.endswith("k") else 0)
    return 9e6


CELLS = sorted({(int(x["n"]), x["layout"], x["red"]) for x in R}, key=lambda c: (c[0], c[1] != "8x7", order(c[2])))
HAS = {(x["wl"], int(x["n"]), x["layout"], x["red"], x["arm"]) for x in R}


def has(wl, n, lay, red, arm=None):
    return any(h[:4] == (wl, n, lay, red) and (arm is None or h[4] == arm) for h in HAS)
REDS = sorted({x["red"] for x in R})


def lab(n, lay, red):
    return f"{n:>3} nodes {lay:4}" + (f" {red}" if len(REDS) > 1 else "")


def runs(n, lay, wl, arm, red="nw"):
    return [x for x in R if int(x["n"]) == n and x["layout"] == lay and x["wl"] == wl
            and x["arm"] == arm and x["red"] == red and x["status"] == "ok"]


def fl(x, k):
    try:
        return float(x[k])
    except (KeyError, ValueError):
        return float("nan")


def rundir(x):
    return f"{D}/n{x['n']}/{x['layout']}/{x['tag']}"


def members(run, prefixes):
    """(name, text) of each tarball member starting with one of prefixes."""
    tars = sorted(glob.glob(f"{run}/trace/*.tgz"))
    if not tars:
        raise FileNotFoundError("NO TRACE")
    for t in tars:
        with tarfile.open(t, "r:gz") as tf:
            for m in tf:
                if m.isfile() and m.name.startswith(prefixes):
                    yield m.name, tf.extractfile(m).read().decode()


def member_one(run, name):
    """Text of one member, found through the per-node .lst files."""
    for l in sorted(glob.glob(f"{run}/trace/*.lst")):
        if name in open(l).read().split():
            with tarfile.open(l[:-4] + ".tgz", "r:gz") as tf:
                return tf.extractfile(name).read().decode()
    raise FileNotFoundError(f"NO TRACE {name}")


def num(name):
    return int(name.rsplit("_", 1)[1].split(".")[0])


# ---------------------------------------------------------------- A
print("A. Rates (untraced, median of reps; M committed ev/s, higher is better; ms per GVT round, lower is better)")
for wl in WL:
    for n, lay, red in CELLS:
        if not has(wl, n, lay, red):
            continue
        U = runs(n, lay, wl, "U", red)
        if not U:
            print(f"  {WL[wl]:8} {lab(n, lay, red)}: no untraced run")
            continue
        r = [fl(x, "M_ev_s") for x in U]; m = med(r)
        ms = med(fl(x, "ms_round") for x in U)
        em = med(fl(x, "ev_msg") for x in U); ef = med(fl(x, "eff") for x in U)
        tr = []
        for arm in ("T4", "T5"):
            T = runs(n, lay, wl, arm, red)
            tr.append(f"{arm}/U {med(fl(x, 'M_ev_s') for x in T) / m:.3f}" if T else f"{arm}/U -")
        ref = ""
        if (wl, n) in BUILD_REF and lay == "8x7" and red == "nw":
            ref += f" | ÷ x128pre (paper's build) {m / BUILD_REF[wl, n]:.3f}"
        if (wl, n) in ROUND_REF and lay == "8x7" and red == "nw":
            ref += f" | round ÷ stage C's {ms / ROUND_REF[wl, n]:.2f}"
        print(f"  {WL[wl]:8} {lab(n, lay, red)}: {m:9.2f} ({', '.join(f'{v:.1f}' for v in r)}) "
              f"ms/round {ms:.3f} ev/msg {em:.2f} eff {ef:.2f} | {', '.join(tr)}{ref}")
print("  probes: " + "; ".join(l.split("tag=")[1].split()[0] + " " + kv(l).get("M_ev_s", "?")
                               for l in open(f"{D}/probes.txt") if "engine=" in l)
      if glob.glob(f"{D}/probes.txt") else "  probes: none")


# ------------------------------------------------------------ loaders
def load_waves(x, ppn):
    """Per-process wave records -> arrays (P x K): first, last, result, last_rank."""
    P = ppn * int(x["n"]); rows = {}
    for name, text in members(rundir(x), ("gvt_waves_",)):
        lines = text.split("\n")[1:]
        rows[num(name)] = [l.split(",") for l in lines if l]
    if len(rows) != P:
        raise ValueError(f"gvt_waves for {len(rows)} of {P} processes")
    K = min(len(v) for v in rows.values())
    A = np.empty((4, P, K))
    for p, v in rows.items():
        a = np.array([[float(c[0]), float(c[1]), float(c[2]), float(c[3])] for c in v[:K]])
        A[:, p, :] = a.T
    return A


REC_COLS = ["pick_us", "contrib_us", "exec_us", "drain_us", "recv_us", "rollback_us", "node_gvt_us",
            "events", "reason", "arrivals", "near", "lag_mean"]


def load_rec(x, pepp, want_cols=450):
    """gvt_rec_* (every 4th contribution of every PE), sampled to about want_cols waves."""
    n = int(x["n"]); npe = 56 * n
    gv = int(float(x.get("gvts", "0") or 0)) or 4000
    step = max(1, gv // 4 // want_cols)
    ncol = gv // 4 // step + 64
    A = np.full((len(REC_COLS), npe, ncol), np.nan, dtype=np.float32)
    idx = None; seen = 0
    for name, text in members(rundir(x), ("gvt_rec_",)):
        pe = num(name); seen += 1
        lines = text.split("\n")
        if idx is None:
            h = lines[0].split(","); idx = [h.index(c) for c in REC_COLS]
        for l in lines[1:]:
            if not l:
                continue
            k = int(l[:l.index(",")]) // 4
            if k % step:
                continue
            col = k // step
            if col >= ncol:
                continue
            c = l.split(",")
            A[:, pe, col] = [float(c[i]) for i in idx]
    if seen != npe:
        raise ValueError(f"gvt_rec for {seen} of {npe} PEs")
    return A


# ---------------------------------------------------------------- B, C, E
SPLIT = ["advance", "floor", "median_work", "slowest_work", "straggler", "spread"]
LATE = ["delay", "pick", "after", "events", "arrivals", "near", "exec", "drain", "recv", "rollback", "node_gvt", "count"]
B = defaultdict(lambda: defaultdict(list)); Bn = defaultdict(Counter); Br0 = defaultdict(list)
CL = defaultdict(lambda: defaultdict(list)); CM = defaultdict(lambda: defaultdict(list)); Cr = defaultdict(Counter)
E = defaultdict(lambda: defaultdict(list))
for x in R:
    if x["arm"] != "T4" or x["status"] != "ok" or x["wl"] not in WL:
        continue
    key = (x["wl"], int(x["n"]), x["layout"], x["red"]); ppn, pepp = LAY[x["layout"]]
    try:
        A = load_waves(x, ppn)
        first, last, result, lrank = A
        K = A.shape[2]; lo, hi = max(1, K // 10), K * 95 // 100
        work = last[:, lo:hi] - result[:, lo - 1:hi - 1]
        wait = result[:, lo:hi] - last[:, lo:hi]
        adv = result[:, lo:hi] - result[:, lo - 1:hi - 1]
        spread = last[:, lo:hi] - first[:, lo:hi]
        sp = work.argmax(axis=0); cols = np.arange(work.shape[1])
        mw = np.median(work, axis=0)
        v = {"advance": np.median(adv, axis=0), "floor": wait.min(axis=0), "median_work": mw,
             "slowest_work": work[sp, cols], "straggler": work[sp, cols] - mw, "spread": spread[sp, cols]}
        for k in SPLIT:
            B[key][k].append(1e6 * float(np.mean(v[k])))
        Bn[key].update((sp // ppn).tolist())
        Br0[key].append(float(np.mean(lrank[sp, lo + cols] == 0)))
    except Exception as e:
        print(f"ERROR B {x['tag']} n={x['n']}: {e}")
    try:
        A = load_rec(x, pepp)
        F = {c: A[i] for i, c in enumerate(REC_COLS)}
        ok = ~np.isnan(F["contrib_us"]).any(axis=0) & (np.nan_to_num(F["events"], nan=2e9) < 1e9).all(axis=0)
        cols = np.flatnonzero(ok)
        if len(cols) < 10:
            raise ValueError(f"only {len(cols)} waves with every PE recorded")
        cols = cols[len(cols) // 10: len(cols) * 95 // 100]
        P = 56 * int(x["n"]) // pepp
        Cc = F["contrib_us"][:, cols].reshape(P, pepp, len(cols))
        spr = Cc.max(axis=1).argmax(axis=0)
        for j, w in enumerate(cols):
            blk = Cc[spr[j], :, j]; o = np.argsort(blk)
            for X, rk in ((CL, o[-1]), (CM, o[(pepp - 1) // 2])):
                pe = spr[j] * pepp + rk; g = lambda c: float(F[c][pe, w])
                X[key]["delay"].append(g("contrib_us")); X[key]["pick"].append(g("pick_us"))
                X[key]["after"].append(g("contrib_us") - g("pick_us")); X[key]["events"].append(g("events"))
                X[key]["arrivals"].append(g("arrivals")); X[key]["near"].append(g("near"))
                for c in ("exec", "drain", "recv", "rollback", "node_gvt"):
                    X[key][c].append(g(c + "_us"))
                X[key]["count"].append(1.0 if int(g("reason")) in (2, 3) else 0.0)
            Cr[key][int(o[-1])] += 1
    except Exception as e:
        print(f"ERROR C {x['tag']} n={x['n']}: {e}")
    try:
        txt = [t for nm, t in members(rundir(x), ("gvt_trace.csv",))]
        if not txt:
            raise FileNotFoundError("NO TRACE gvt_trace.csv")
        rows = [dict(zip(txt[0].split("\n")[0].split(","), l.split(","))) for l in txt[0].split("\n")[1:] if l]
        W = rows[len(rows) // 10: len(rows) * 95 // 100]
        E[key]["us_wave"].append(1e6 * fmean([float(r["end_s"]) - float(r["start_s"]) for r in W]))
        E[key]["completed"].append(fmean([int(r["completed"]) for r in W]))
        E[key]["asked"].append(fmean([int(r["asked"]) for r in W]))
        E[key]["valid"].append(fmean([int(r["valid"]) for r in W]))
        E[key]["transit_share"].append(fmean([int(r["transit_total"]) > 0 for r in W]))
        E[key]["open_share"].append(fmean([int(r["prev_valid"]) - int(r["completed"]) > 0 for r in W]))
        E[key]["waves"].append(len(rows))
    except Exception as e:
        print(f"ERROR E {x['tag']} n={x['n']}: {e}")

print("\nB. A GVT advance, split (µs, waves 10-95%, mean of the level-4 reps; lower is better; section 80's definitions)")
for wl in WL:
    for n, lay, red in CELLS:
        if not has(wl, n, lay, red, "T4"):
            continue
        k = (wl, n, lay, red)
        if k not in B:
            print(f"  {WL[wl]:8} {lab(n, lay, red)}: NO TRACE")
            continue
        tot = sum(Bn[k].values()); top = Bn[k].most_common(1)[0]
        print(f"  {WL[wl]:8} {lab(n, lay, red)}: " + ", ".join(f"{s} {fmean(B[k][s]):.1f}" for s in SPLIT)
              + f" | slowest process on node {top[0]} in {top[1] / tot:.2f} of waves; its last PE is rank 0 in {fmean(Br0[k]):.2f}")

print("\nC. The late PE (the slowest process's last PE) against the median PE of that process (gvt_rec, waves 10-95%, level-4 reps)")
print("   delay, pick, after = µs after the previous result (after = pickup -> contribution); exec..node_gvt = µs between pickup")
print("   and contribution; events and arrivals since the previous contribution; count = share contributed by count")
for wl in WL:
    for n, lay, red in CELLS:
        if not has(wl, n, lay, red, "T4"):
            continue
        k = (wl, n, lay, red)
        if k not in CL:
            print(f"  {WL[wl]:8} {lab(n, lay, red)}: NO TRACE")
            continue
        f = lambda X: " ".join(f"{c} {fmean(X[k][c]):.2f}" if c == "count" else f"{c} {fmean(X[k][c]):.1f}" for c in LATE)
        nw = sum(Cr[k].values())
        print(f"  {WL[wl]:8} {lab(n, lay, red)} ({nw} waves):")
        print(f"    late  : {f(CL)}")
        print(f"    median: {f(CM)}")
        print(f"    late ÷ median arrivals {fmean(CL[k]['arrivals']) / max(fmean(CM[k]['arrivals']), 1e-9):.2f} | late PE's rank: "
              + ", ".join(f"r{r} {c / nw:.2f}" for r, c in Cr[k].most_common(3)))

print("\nE. PE 0's waves (gvt_trace.csv, waves 10-95%, level-4 reps)")
for wl in WL:
    for n, lay, red in CELLS:
        if not has(wl, n, lay, red, "T4"):
            continue
        k = (wl, n, lay, red)
        if k not in E:
            print(f"  {WL[wl]:8} {lab(n, lay, red)}: NO TRACE")
            continue
        print(f"  {WL[wl]:8} {lab(n, lay, red)}: waves {fmean(E[k]['waves']):.0f}, µs/wave {fmean(E[k]['us_wave']):.1f}, "
              f"completed/wave {fmean(E[k]['completed']):.2f}, waves with events in transit {fmean(E[k]['transit_share']):.3f}, "
              f"with a passed bucket left open {fmean(E[k]['open_share']):.3f} | asked {fmean(E[k]['asked']):.1f}, "
              f"valid {fmean(E[k]['valid']):.1f}, completed ÷ valid {fmean(E[k]['completed']) / max(fmean(E[k]['valid']), 1e-9):.3f}")

# ---------------------------------------------------------------- D
print("\nD. The GVT-result step and execute() split (level-5 run; µs per PE per GVT update; lower is better)")
if not any(x["arm"] == "T5" for x in R):
    print("  (no level-5 runs in this job)")
for wl in (WL if any(x["arm"] == "T5" for x in R) else ()):
    for n, lay, red in CELLS:
        if not has(wl, n, lay, red, "T5"):
            continue
        T = runs(n, lay, wl, "T5", red)
        if not T:
            print(f"  {WL[wl]:8} {lab(n, lay, red)}: NO TRACE")
            continue
        x = T[0]
        try:
            ex, rv, ps = [], [], []
            for nm, t in members(rundir(x), ("exec_parts_", "recv_parts_", "pe_stats.csv")):
                L = t.split("\n"); h = L[0].split(",")
                rows = [dict(zip(h, l.split(","))) for l in L[1:] if l]
                (ex if nm.startswith("exec") else rv if nm.startswith("recv") else ps).extend(rows)
            npe = 56 * n
            if len(ex) != npe or not ps:
                raise ValueError(f"exec_parts for {len(ex)} of {npe} PEs, pe_stats rows {len(ps)}")
            S = lambda rows, c: sum(float(r[c]) for r in rows)
            upd = S(ex, "gvt_done_n")
            u = lambda c: 1e6 * S(ex, c) / upd
            poll, fos, fl_, ctl = u("poll_s"), u("fossil_s"), u("flush_gvt_s"), u("ctl_gvt_s")
            msgs = S(ex, "flush_gvt_msgs") / upd
            rnd = 1000 * fl(x, "ms_round")
            recv = (f"htram receives {S(rv, 'calls') / upd:.1f} calls, {S(rv, 'items') / upd:.1f} items, "
                    f"{1e6 * S(rv, 'total_s') / upd:.1f} µs") if rv else "no recv_parts"
            com = S(ps, "committed")
            pt = defaultdict(lambda: [0.0, 0.0])
            for r in ps:
                pt[int(float(r["process"]))][0] += float(r["exec_s"]); pt[int(float(r["process"]))][1] += float(r["executed"])
            upe = sorted(1e6 * a / max(b, 1) for a, b in pt.values())
            print(f"  {WL[wl]:8} {lab(n, lay, red)}: round {rnd:.0f} µs | GVT-result step {poll:.1f} = fossil {fos:.1f} + "
                  f"GVT-time flush {fl_:.1f} ({msgs:.2f} messages, {fl_ / rnd:.0%} of the round) + controller {ctl:.1f} + other {poll - fos - fl_ - ctl:.1f}")
            print(f"    per update: execute loop {u('loop_s'):.1f}, sends {u('send_total_s'):.1f}, drains {u('drain_s'):.1f}, "
                  f"rollbacks {u('rollback_s'):.1f}, idle flush {u('flush_idle_s'):.1f}; {recv}; "
                  f"committed per PE per update {com / upd:.1f}; µs per executed event by process: median {med(upe):.3f}, max {upe[-1]:.3f}")
        except Exception as e:
            print(f"ERROR D {x['tag']} n={n}: {e}")

# ---------------------------------------------------------------- R
if "ar" in REDS:
    print("\nR. Allreduce (--gvt-wave-allreduce=1) ÷ the default reduction (untraced medians; level-4 rep for the advance)")
    print("   rate: higher is better for the allreduce; round, rounds, advance: lower is better. The floor is not comparable")
    print("   between the two (section 118): the advance, the late PE's pickup and pickup -> contribution are the comparison")
    for wl in WL:
        for n, lay in sorted({(c[0], c[1]) for c in CELLS}, key=lambda c: (c[0], c[1] != "8x7")):
            Un, Ua = runs(n, lay, wl, "U", "nw"), runs(n, lay, wl, "U", "ar")
            if not Un or not Ua:
                print(f"  {WL[wl]:8} {n:>3} nodes {lay:4}: missing a reduction")
                continue
            m = lambda U, k: med(fl(x, k) for x in U)
            line = (f"  {WL[wl]:8} {n:>3} nodes {lay:4}: rate {m(Ua, 'M_ev_s') / m(Un, 'M_ev_s'):.3f} "
                    f"({m(Un, 'M_ev_s'):.1f} -> {m(Ua, 'M_ev_s'):.1f}), round {m(Ua, 'ms_round') / m(Un, 'ms_round'):.3f} "
                    f"({m(Un, 'ms_round'):.3f} -> {m(Ua, 'ms_round'):.3f} ms), rounds {m(Ua, 'gvts') / m(Un, 'gvts'):.3f}, "
                    f"efficiency {m(Un, 'eff'):.2f} -> {m(Ua, 'eff'):.2f}")
            kn, ka = (wl, n, lay, "nw"), (wl, n, lay, "ar")
            if kn in B and ka in B:
                line += (f" | advance {fmean(B[kn]['advance']):.0f} -> {fmean(B[ka]['advance']):.0f} µs, "
                         f"floor {fmean(B[kn]['floor']):.0f} -> {fmean(B[ka]['floor']):.0f}")
            if kn in CL and ka in CL:
                line += (f" | late PE pickup {fmean(CL[kn]['pick']):.0f} -> {fmean(CL[ka]['pick']):.0f}, "
                         f"pickup -> contribution {fmean(CL[kn]['after']):.0f} -> {fmean(CL[ka]['after']):.0f}")
            print(line)

# ---------------------------------------------------------------- K
if {"nwk", "ark"} & set(REDS):
    print("\nK. --gvt-ask-ahead=-1 against off (untraced medians; level-4 rep for the advance and PE 0's buckets per wave)")
    print("   nwk = default reduction with ask-ahead, ark = allreduce with ask-ahead. rate: higher is better for the first arm;")
    print("   round, rounds, advance: lower is better. Buckets: asked / valid / completed per wave, completed ÷ valid")
    PAIRS = [("nwk", "nw"), ("ark", "ar"), ("ark", "nwk"), ("ark", "nw")]
    for wl in WL:
        for n, lay in sorted({(c[0], c[1]) for c in CELLS}, key=lambda c: (c[0], c[1] != "8x7")):
            print(f"  {WL[wl]:8} {n:>3} nodes {lay:4}:")
            for red in ("nw", "ar", "nwk", "ark"):
                k = (wl, n, lay, red)
                if k in E:
                    print(f"    {red:3} buckets {fmean(E[k]['asked']):5.1f} / {fmean(E[k]['valid']):5.1f} / {fmean(E[k]['completed']):5.2f}, "
                          f"completed ÷ valid {fmean(E[k]['completed']) / max(fmean(E[k]['valid']), 1e-9):.3f}"
                          + (f", advance {fmean(B[k]['advance']):.0f} µs" if k in B else ""))
            for a, b in PAIRS:
                Ua, Ub = runs(n, lay, wl, "U", a), runs(n, lay, wl, "U", b)
                if not Ua or not Ub:
                    print(f"    {a} ÷ {b}: missing an arm")
                    continue
                m = lambda U, c: med(fl(x, c) for x in U)
                print(f"    {a} ÷ {b}: rate {m(Ua, 'M_ev_s') / m(Ub, 'M_ev_s'):.3f} ({m(Ub, 'M_ev_s'):.1f} -> {m(Ua, 'M_ev_s'):.1f}), "
                      f"round {m(Ua, 'ms_round') / m(Ub, 'ms_round'):.3f} ({m(Ub, 'ms_round'):.3f} -> {m(Ua, 'ms_round'):.3f} ms), "
                      f"rounds {m(Ua, 'gvts') / m(Ub, 'gvts'):.3f}, efficiency {m(Ub, 'eff'):.2f} -> {m(Ua, 'eff'):.2f}")

# ---------------------------------------------------------------- W
WV = [r for r in sorted(REDS, key=order) if (r[:1] == "w" and r[1:].isdigit()) or r in ("ctl", "ctlL")]
if WV:
    print("\nW. Window and controller arms (section 340): untraced medians; level-4 rep for buckets, advance, late PE and µs per event")
    print("   rate and ÷ W 600: higher is better; rounds, ms per round, advance: lower is better. delta = W / 8 - completed - valid")
    print("   (fixed W only); µs/event = exec_s / executed over all PEs but rank 0 (pe_stats), in execute = exec_s / total_s")
    print("   blocked passes/event = batches_window / executed (all PEs but rank 0). With --blocked-time (section 340 after w2 6190192):")
    print("   blocked = blocked_s / total_s, and net = (exec_s - blocked_s) / executed, a lower bound on µs per event outside blocked")
    print("   spells (exec_s counts the passes spun at the window's edge; blocked_s also counts time outside execute)")
    PS = {}
    for x in R:
        if x["arm"] != "T4" or x["status"] != "ok" or x["red"] not in WV:
            continue
        try:
            t = member_one(rundir(x), "pe_stats.csv").split("\n"); h = t[0].split(",")
            rows = [dict(zip(h, l.split(","))) for l in t[1:] if l]
            o = [r for r in rows if r["rank"] != "0"]
            so = lambda c: sum(float(r[c]) for r in o)
            PS[(x["wl"], int(x["n"]), x["layout"], x["red"])] = (
                1e6 * so("exec_s") / max(so("executed"), 1),
                sum(float(r["exec_s"]) for r in rows) / max(sum(float(r["total_s"]) for r in rows), 1e-9),
                so("batches_window") / max(so("executed"), 1),
                so("blocked_s") / max(so("total_s"), 1e-9) if so("blocked_s") > 0 else None,
                1e6 * (so("exec_s") - so("blocked_s")) / max(so("executed"), 1))
        except Exception as e:
            print(f"ERROR W {x['tag']} n={x['n']}: {e}")
    for wl in WL:
        for n, lay in sorted({(c[0], c[1]) for c in CELLS}, key=lambda c: (c[0], c[1] != "8x7")):
            if not any(has(wl, n, lay, v) for v in WV):
                continue
            print(f"  {WL[wl]:8} {n:>3} nodes {lay:4}:")
            base = runs(n, lay, wl, "U", "w600")
            b = med(fl(x, "M_ev_s") for x in base) if base else float("nan")
            for v in WV:
                U = runs(n, lay, wl, "U", v)
                if not U:
                    print(f"    {v:5}: no untraced run")
                    continue
                m = lambda c: med(fl(x, c) for x in U)
                reps = ", ".join("%.0f" % fl(x, "M_ev_s") for x in U)
                line = (f"    {v:5}: {m('M_ev_s'):8.1f} ({reps}) ÷ W 600 {m('M_ev_s') / b:.3f}, rounds {m('gvts'):.0f}, "
                        f"ms/round {m('ms_round'):.3f}, eff {m('eff'):.2f}, ev/msg {m('ev_msg'):.2f}, mean W {m('mean_W'):.0f}")
                k = (wl, n, lay, v)
                if k in E:
                    c_, v_ = fmean(E[k]["completed"]), fmean(E[k]["valid"])
                    line += f" | valid {v_:.1f}, completed {c_:.2f}"
                    if v[1:].isdigit():
                        line += f", delta {int(v[1:]) / 8 - c_ - v_:.1f}"
                if k in B:
                    line += f", advance {fmean(B[k]['advance']):.0f} µs, floor {fmean(B[k]['floor']):.0f}"
                if k in CL:
                    line += f", late PE by count {fmean(CL[k]['count']):.2f}"
                if k in PS:
                    line += f" | µs/event {PS[k][0]:.3f}, in execute {PS[k][1]:.3f}, blocked passes/event {PS[k][2]:.3f}"
                    if PS[k][3] is not None:
                        line += f", blocked {100 * PS[k][3]:.1f}% of PE time, net >= {PS[k][4]:.3f}"
                print(line)
    T5v = sorted({x["red"] for x in R if x["arm"] == "T5"}, key=order)
    if T5v:
        print("   Level-5 split of execute_pass() per executed event (µs; all PEs, summed over the level-5 reps; the parts")
        print("   are separate timers, not a sum: rollbacks may fall inside the loop or the drains)")
    PARTS = ["loop_s", "send_total_s", "drain_s", "rollback_s", "flush_idle_s", "cancel_q_s", "iter_end_s",
             "poll_s", "fossil_s", "flush_gvt_s", "ctl_gvt_s"]
    for wl in WL:
        for n, lay in sorted({(c[0], c[1]) for c in CELLS}, key=lambda c: (c[0], c[1] != "8x7")):
            for v in T5v:
                T = runs(n, lay, wl, "T5", v)
                if not T:
                    continue
                try:
                    tot = defaultdict(float); ex_ = 0.0; exs = 0.0; npe = 0; bw = 0.0; bs = 0.0; ts = 0.0
                    for x in T:
                        for nm, t in members(rundir(x), ("exec_parts_", "pe_stats.csv")):
                            L = t.split("\n"); h = L[0].split(",")
                            rows = [dict(zip(h, l.split(","))) for l in L[1:] if l]
                            if nm.startswith("exec_parts_"):
                                npe += len(rows)
                                for r in rows:
                                    for c in PARTS:
                                        tot[c] += float(r[c])
                            else:
                                ex_ += sum(float(r["executed"]) for r in rows); exs += sum(float(r["exec_s"]) for r in rows)
                                bw += sum(float(r["batches_window"]) for r in rows); bs += sum(float(r["blocked_s"]) for r in rows)
                                ts += sum(float(r["total_s"]) for r in rows)
                    if npe != 56 * n * len(T):
                        raise ValueError(f"exec_parts for {npe} of {56 * n * len(T)} PEs")
                    u = lambda c: 1e6 * tot[c] / max(ex_, 1)
                    print(f"    {WL[wl]:8} {n:>3} nodes {lay:4} {v:6} ({len(T)} reps): execute {1e6 * exs / max(ex_, 1):.3f} | parts: event loop {u('loop_s'):.3f} "
                          f"(sends {u('send_total_s'):.3f}), drains {u('drain_s'):.3f}, rollbacks {u('rollback_s'):.3f}, idle flush {u('flush_idle_s'):.3f}, "
                          f"cancel queue {u('cancel_q_s'):.3f}, GVT-result step {u('poll_s'):.3f} "
                          f"(fossil {u('fossil_s'):.3f}, GVT-time flush {u('flush_gvt_s'):.3f}, controller {u('ctl_gvt_s'):.3f}); "
                          f"outside execute: iteration end {u('iter_end_s'):.3f} | blocked passes/event {bw / max(ex_, 1):.3f}"
                          + (f", blocked {100 * bs / max(ts, 1e-9):.1f}% of PE time" if bs > 0 else ""))
                except Exception as e:
                    print(f"ERROR W5 {T[0]['tag']} n={n}: {e}")
