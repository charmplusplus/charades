#!/usr/bin/env python3
"""DLS 64 nodes with slow phases set aside (charades results/baselines.md section 334/335).
Reads j3830658/runs.txt, runs_normal.txt (runs not set aside) and slow_runs.txt.
Prints per workload: Devastator's best cell by the median over the runs kept, the same by
all runs, 2 x 23's best, Charades' controller, the controls against P64/A64, the ratios,
and whether the best is at a grid edge.  Rates in M committed ev/s (higher is better).
Usage: dls_334.py [job dir]"""
import sys, os, statistics as st, collections
d = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'j3830658')

def load(f):
    rows = []
    for ln in open(os.path.join(d, f)):
        p = ln.split()
        if len(p) < 9 or p[5] != 'ok': continue
        rows.append(dict(eng=p[1], wl=p[2], lay=p[3], win=p[4], rate=float(p[7]), label=p[8]))
    return rows

allr, keep = load('runs.txt'), load('runs_normal.txt')
def cells(rows, eng):
    c = collections.defaultdict(list)
    for r in rows:
        if r['eng'] == eng: c[(r['wl'], r['lay'], r['win'])].append(r['rate'])
    return c
Dk, Da, C = cells(keep, 'D'), cells(allr, 'D'), cells(allr, 'C')
# references: P64 (PHOLD, Devastator 2 x 23 at W 1,000, lookahead 10 W 200) and A64 (dragonfly, W 20,000)
REF_D = {'g2000': ('w1000', 1354.2), 'g4000': ('w1000', 1058.8), 'uni': ('w1000', 489.3),
         'l10g2000': ('w200', 1294.9), 'df': ('w20000', 551.1)}
REF_C = {'g2000': 2307.4, 'g4000': 2056.1, 'uni': 1467.8, 'l10g2000': 2006.0, 'df': 1556.1}
GRID = {}   # (wl, lay) -> windows run
for (wl, lay, win) in Da: GRID.setdefault((wl, lay), []).append(int(win[1:]))
LAYS = {}
for (wl, lay, win) in Da: LAYS.setdefault(wl, set()).add(lay)
med = lambda v: st.median(v)
print('workload | D best (kept): cell, median, reps kept, spread | D best (all runs): cell, median | '
      'kept/all median of the kept best | D 2x23 best (kept) | best / 2x23 | C ctl median (reps) | C / D best | '
      'controls: D 2x23 at P64/A64 W (kept) / ref; C / ref | edge')
for wl in ['g2000', 'g4000', 'uni', 'l10g2000', 'df']:
    kc = {k: v for k, v in Dk.items() if k[0] == wl}
    ac = {k: v for k, v in Da.items() if k[0] == wl}
    bk = max(kc, key=lambda k: med(kc[k])); ba = max(ac, key=lambda k: med(ac[k]))
    b23 = max((k for k in kc if k[1] == '2x23'), key=lambda k: med(kc[k]))
    cc = [v for k, v in C.items() if k[0] == wl][0]
    rw, rv = REF_D[wl]
    ctrl_d = med(kc[(wl, '2x23', rw)])
    win = int(bk[2][1:]); g = sorted(GRID[(wl, bk[1])])
    edge = []
    if win in (g[0], g[-1]): edge.append(f'W {win} at the grid end ({g[0]}-{g[-1]})')
    if bk[1] == '8x5' or (bk[1] == '6x7' and '8x5' not in LAYS[wl]): edge.append(f'layout {bk[1]} is the smallest run')
    sp = max(kc[bk]) / min(kc[bk])
    print(f"{wl} | {bk[1]} {bk[2]} {med(kc[bk]):.2f} ({len(kc[bk])}) spread {sp:.3f} | {ba[1]} {ba[2]} {med(ac[ba]):.2f} | "
          f"{med(kc[bk]) / med(ac[bk]):.3f} | {b23[2]} {med(kc[b23]):.2f} | {med(kc[bk]) / med(kc[b23]):.2f} | "
          f"{med(cc):.2f} ({len(cc)}) | {med(cc) / med(kc[bk]):.2f} | "
          f"{ctrl_d:.2f}/{rv} = {ctrl_d / rv:.3f}; {med(cc):.2f}/{REF_C[wl]} = {med(cc) / REF_C[wl]:.3f} | {'; '.join(edge) or 'inside'}")
# how much setting aside moved each cell's median
ch = sorted((med(Dk[k]) / med(Da[k]), k) for k in Da)
moved = [(r, k) for r, k in ch if abs(r - 1) > 0.02]
print(f'\ncells whose median moved by more than 2% when slow runs are set aside: {len(moved)} of {len(ch)}')
for r, k in moved: print(f'  {k[0]} {k[1]} {k[2]}: kept / all = {r:.3f}')
# slow phases by rep
byrep = collections.Counter(); aside = collections.Counter(); n = collections.Counter()
for ln in open(os.path.join(d, 'slow_runs.txt')):
    if ln.startswith('#'): continue
    p = ln.split(); rep = p[0].rsplit('_', 1)[1]
    n[rep] += 1; byrep[rep] += int(p[6]); aside[rep] += int(p[8])
print('\nby rep: runs / with a slow phase / set aside: ' + '; '.join(f'{r} {n[r]}/{byrep[r]}/{aside[r]}' for r in sorted(n)))
