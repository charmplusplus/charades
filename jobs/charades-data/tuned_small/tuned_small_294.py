#!/usr/bin/env python3
"""Charades results section 294: "tuned small, run large". A fixed optimism
window W chosen as the best fixed W at a small size (or on another workload)
is used at a larger size; how does it compare with the controller there?
No new runs: data from jobs GC (3694715), F1 (3689004, 3689513), P64
(3696079), F5a2 (3690453), A64 (3696080) and F4b (3691176).

For each cell: the tuned W, then at the target size and in one job:
  tuned W / best fixed W   (ratio of median rates; higher is better)
  controller / best fixed W (ratio of median rates; higher is better)
Rates are M committed events/s, medians over reps. The tuned W comes from
the small size's own grid; when the target job did not run that W, the cell
says so. "edge" marks a best fixed W at the end of the target grid (the
true best may lie beyond it, so the tuned W's ratio is an upper bound).
Usage: tuned_small_294.py"""
import csv, glob, os, re, statistics as st
from collections import defaultdict
H = os.path.expanduser('~/charades-data/')
med = st.median

def load(d):
    """{(N, tag): {arm: [rates]}} from Charades ctl_sweep CSVs under d/n<N>/<tag>_r<k>.csv."""
    out = defaultdict(lambda: defaultdict(list))
    for f in glob.glob(d + '/n*/*_r[0-9].csv'):
        N = int(re.search(r'/n(\d+)/', f).group(1))
        tag = re.sub(r'_r\d\.csv$', '', os.path.basename(f))
        for x in csv.DictReader(open(f)):
            if x['status'] == 'ok':
                out[(N, tag)][x['arm']].append(float(x['event_rate']) / 1e6)
    return out

def summary(arms):
    m = {a: med(v) for a, v in arms.items()}
    fixed = {int(a[2:]): r for a, r in m.items() if a.startswith('w:')}
    return m, fixed

def best(fixed):
    w = max(fixed, key=fixed.get); return w, fixed[w]

def cell(src, tgt, wt_src=None):
    """src, tgt: arm dicts at the small and large size. Returns a row dict."""
    _, fs = summary(src) if src is not None else (None, None)
    mt, ft = summary(tgt)
    wt = wt_src if wt_src is not None else best(fs)[0]
    wb, rb = best(ft)
    edge = wb in (min(ft), max(ft))
    tuned = ft[wt] / rb if wt in ft else None
    ctl = mt['mb:0'] / rb if 'mb:0' in mt else None
    return dict(wt=wt, wb=wb, edge=edge, tuned=tuned, ctl=ctl, grid=sorted(ft))

def fmt(r):
    t = '%.3f' % r['tuned'] if r['tuned'] is not None else 'not run'
    c = '%.3f' % r['ctl'] if r['ctl'] is not None else '-'
    return '%-8s %-14s %-9s %-9s %s' % (r['wt'], '%s%s' % (r['wb'], ' (edge)' if r['edge'] else ''), t, c,
                                       '/'.join(str(w) for w in r['grid']))

HDR = '%-24s %-8s %-14s %-9s %-9s %s' % ('workload', 'tuned W', 'best W there', 'tuned÷best', 'ctl÷best', 'target grid')
NAME = {'la10': 'lookahead 10, σ 500', 'g100': 'σ 100', 'g2000': 'σ 2,000', 'uni': 'uniform', 'tr': 'traffic', 'df': 'dragonfly',
        'g500': 'σ 500', 'g1000': 'σ 1,000', 'g4000': 'σ 4,000', 'l10g500': 'lookahead 10, σ 500', 'l10g2000': 'lookahead 10, σ 2,000',
        'phases': 'phase-changing PHOLD'}

# ---- Part A: GC, 4 -> 16 nodes, one allocation, fine grids, 5 reps
gc = load(H + 'gc/j3694715')
print('# A. Tuned at 4 nodes, run at 16 (job GC 3694715: both sizes in one allocation; 5 reps)')
print(HDR)
A = {}
for wl in ('la10', 'g100', 'g2000', 'uni', 'tr', 'df'):
    r = A[wl] = cell(gc[(4, 'c_' + wl)], gc[(16, 'c_' + wl)])
    print('%-24s %s' % (NAME[wl], fmt(r)))
# GC's 16-node traffic grid lacks W 500, the 4-node best; F4b ran both sizes
# in one allocation with W 500 at 16 nodes (3 reps)
f4b = load(H + 'f4/f4b250/j3691176')
r = A['tr_f4b'] = cell(f4b[(4, 'tr')], f4b[(16, 'tr')])
print('%-24s %s' % ('traffic (F4b 3691176)', fmt(r)))

# ---- Part B: F1 at 1 / 4 / 16 nodes -> P64 at 64 (PHOLD); F5a2 -> A64 (applications)
f1 = load(H + 'f1/scale240/a_j3689004'); f1.update(load(H + 'f1/scale240/b_j3689513'))
p64 = load(H + 's64_262/p_j3696079')
f5 = load(H + 'f1/scale240/f5a_j3690453')
a64 = load(H + 's64_262/a_j3696080')
# the htram setting of the paper's controller column at 64 nodes (P64)
PH = [('g100', 'pp2048'), ('g500', 'pp2048'), ('g1000', 'pp2048'), ('g2000', 'pp512'), ('g4000', 'pp512'),
      ('uni', 'wps512'), ('l10g500', 'pp2048'), ('l10g2000', 'wps512')]
APP = [('tr', 'pp2048'), ('df', 'wps512')]
B = {}
for n0 in (1, 4, 16):
    print('\n# B. Tuned at %d node%s (F1 / F5a2 grids), run at 64 (P64 / A64; 5 reps there)' % (n0, 's' if n0 > 1 else ''))
    print(HDR)
    for wl, agg in PH:
        tag = '%s_%s' % (wl, agg)
        r = B[(n0, wl)] = cell(f1[(n0, tag)], p64[(64, tag)])
        print('%-24s %s' % (NAME[wl] + ' (' + agg + ')', fmt(r)))
    for wl, agg in APP:
        tag = '%s_%s' % (wl, agg)
        r = B[(n0, wl)] = cell(f5[(n0, tag)], a64[(64, tag)])
        print('%-24s %s' % (NAME[wl] + ' (' + agg + ')', fmt(r)))

# ---- Part C: a window tuned on one workload, used on another (F4b, 4 and 16 nodes, 3 reps)
f4 = load(H + 'f4/f4b250/j3691176')
print('\n# C. Tuned on another workload, same size (F4b 3691176; 3 reps)')
print('%-46s %-5s %-8s %-14s %-9s %-9s %s' % ('case', 'nodes', 'used W', 'best W there', 'used÷best', 'ctl÷best', 'grid'))
C = []
for N in (4, 16):
    for case, src, tgt, w in [
            ('lookahead 100 (σ 100) -> lookahead 10', 'g100', 'la10', None),
            ('lookahead 10 -> lookahead 100 (σ 100), nearest W run', 'la10', 'g100', 100),
            ('lookahead 100 (σ 100) -> phase-changing', 'g100', 'phases', None),
            ('lookahead 10 -> phase-changing', 'la10', 'phases', None),
            ('σ 100 -> uniform (locality only)', 'g100', 'uni', None)]:
        r = cell(f4[(N, src)], f4[(N, tgt)], w)
        C.append((N, case, r))
        print('%-46s %-5d %s' % (case, N, fmt(r)))

# ---- ranges for the text
def rng(v): v = [x for x in v if x is not None]; return '%.3f-%.3f' % (min(v), max(v)) if v else '-'
print('\n# Ranges')
print('A (4 -> 16): tuned %s; controller %s' % (rng([r['tuned'] for r in A.values()]), rng([r['ctl'] for r in A.values()])))
for n0 in (1, 4, 16):
    rows = [B[(n0, wl)] for wl, _ in PH + APP]
    print('B (%d -> 64): tuned %s; controller %s; cells with the tuned W not run at 64: %d' % (
        n0, rng([r['tuned'] for r in rows]), rng([r['ctl'] for r in rows]), sum(r['tuned'] is None for r in rows)))
print('C: used %s; controller %s' % (rng([r['tuned'] for _, _, r in C]), rng([r['ctl'] for _, _, r in C])))
