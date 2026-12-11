#!/usr/bin/env python3
"""DLS (charades results/baselines.md section 309): Devastator's process layouts at
1-64 nodes on Stampede3, with Charades' controller in the same allocation.

Reads each job directory's runs.txt (written by dls309.slurm's summary: nodes,
engine C|D, workload, layout or htram setting, window or ctl, status, committed,
M committed ev/s) and the job's counts/ and exit_crash.txt. Prints:
  1. counts: one per (nodes, workload, layout); Charades equal to Devastator 2 x 23
     on PHOLD (the same LPs); dragonfly one count across all layouts and Charades
  2. controls (prediction 3): Devastator 2 x 23 per window, and Charades'
     controller, against the paper's jobs (F1a/F1b, R8, F1-32, P64; F5a2, R8,
     F5-32b, A64 for dragonfly; UL and L64b for uniform at 16 and 64 nodes)
  3. Devastator per layout at its best W, best / 2 x 23, edges (predictions 4-6)
  4. Charades / Devastator in the same allocation (prediction 7)
  5. spread between reps (max / min) of each cell's chosen arms
M committed ev/s; medians of reps; ratios Charades / other, higher is better
for Charades; best / 2 x 23 higher means smaller processes help Devastator.
The references read ~/charades-data (the paper jobs' raw output).
Usage: dls_summary.py <job dir> [...]   (default: this folder's j* job dirs)"""
import collections, csv, glob, os, re, statistics as st, sys

here = os.path.dirname(os.path.abspath(__file__))
dirs = sys.argv[1:] or sorted(d for d in glob.glob(os.path.join(here, 'j*')) if os.path.exists(os.path.join(d, 'runs.txt')))
NAMES = {'g2000': 'σ 2,000', 'g4000': 'σ 4,000', 'uni': 'uniform', 'l10g2000': 'lookahead 10, σ 2,000', 'df': 'dragonfly'}
WLS = list(NAMES)
GRID = {'g2000': [500, 1000, 2000], 'g4000': [500, 1000, 2000], 'uni': [500, 1000, 2000], 'l10g2000': [100, 200, 400]}
def grid(wl, lay):
    if wl == 'df': return [10000, 20000, 40000] if lay == '2x23' else [20000, 40000, 80000]
    return GRID[wl]
LAYS = {'g2000': ['2x23', '6x7'], 'g4000': ['2x23', '6x7'], 'l10g2000': ['2x23', '6x7'],
        'uni': ['2x23', '4x11', '6x7', '8x5'], 'df': ['2x23', '4x11', '6x7', '8x5']}
F307 = {'g2000': 1.199, 'g4000': 1.486, 'l10g2000': 1.234, 'uni': 1.558, 'df': 1.124}   # section 307's 2-node best / 2 x 23

# ---- this job's runs
D = collections.defaultdict(list)   # (wl, N, layout, W) -> rates
C = collections.defaultdict(list)   # (wl, N) -> controller rates
CS = {}                              # (wl, N) -> Charades' htram setting
cnt = collections.defaultdict(set)   # (N, wl, layout or 'charades') -> counts
notok = []; xcrash = []
for d in dirs:
    for l in open(os.path.join(d, 'runs.txt')):
        f = l.split()
        N, eng, wl, a, b, status, co, rate = int(f[0]), f[1], f[2], f[3], f[4], f[5], f[6], float(f[7])
        if status != 'ok': notok.append(l.strip()); continue
        if eng == 'C':
            C[(wl, N)].append(rate); CS[(wl, N)] = a; cnt[(N, wl, 'charades')].add(co)
        else:
            D[(wl, N, a, int(b[1:]))].append(rate); cnt[(N, wl, a)].add(co)
    p = os.path.join(d, 'exit_crash.txt')
    if os.path.exists(p): xcrash += [x.strip() for x in open(p)]
NS = sorted({k[1] for k in C})
med = st.median

# ---- references from the paper's jobs
R = os.path.expanduser('~/charades-data')
NAMES0 = NAMES
exec(open(os.path.join(here, '..', 'f1', 'f1_240_summary.py')).read().split('argv = sys.argv[1:]')[0])   # load()
med, NAMES = st.median, NAMES0   # the exec above defines its own med and NAMES
refD = {}   # (wl, N, W) -> median, Devastator 2 x 23
for dd, Ns in [([R + '/f1/scale240/a_j3689004', R + '/f1/scale240/b_j3689513'], {1, 2, 4, 16}),
               ([R + '/f1/r8_260/j3695259'], {8}), ([R + '/f1/scale240/big_j3688916'], {32}), ([R + '/s64_262/p_j3696079'], {64})]:
    _, dv, _, _ = load(dd)
    for (wl, N, W), v in dv.items():
        if N in Ns and wl in NAMES: refD[(wl, N, W)] = med(x for x, _ in v)
for p, Ns in [(R + '/f1/scale240/f5a_j3690453/deva.txt', {1, 2, 4, 16}), (R + '/f1/r8_260/j3695259/deva_f5.txt', {8}),
              (R + '/f1/scale240/f5big_j3690451/deva.txt', {32}), (R + '/s64_262/a_j3696080/deva_f5.txt', {64})]:
    v = collections.defaultdict(list)
    for l in open(p):
        kv = dict(x.split('=', 1) for x in l.split() if '=' in x)
        if kv.get('app') == 'dragonfly' and kv.get('status') == 'ok' and int(kv['nodes']) in Ns:
            v[(int(kv['nodes']), int(kv['arm']))].append(float(kv['M_ev_s']))
    for (N, W), xs in v.items(): refD[('df', N, W)] = med(xs)
# Charades' controller at the paper's setting per cell (settings_281_phold.py / _apps.py output;
# uniform 16 nodes UL, 64 nodes L64b, both local 1; table_284.py)
refC = {'g2000': [42.4, 77.4, 152.7, 304.0, 594.7, 1163.5, 2307.4], 'g4000': [41.8, 77.4, 144.0, 278.4, 552.3, 1067.6, 2056.1],
        'uni': [45.9, 79.3, 151.9, 229.0, 450.5, 627.8, 1467.8], 'l10g2000': [36.6, 67.8, 132.2, 260.8, 519.3, 1012.8, 2006.0],
        'df': [44.4, 73.9, 126.5, 234.5, 433.2, 743.5, 1556.1]}
refC = {(wl, N): v for wl, xs in refC.items() for N, v in zip([1, 2, 4, 8, 16, 32, 64], xs)}
# the paper's Charades / Devastator (RESULTS.md, Devastator 2 x 23)
paperCD = {'g2000': [1.44, 1.55, 1.52, 1.58, 1.63, 1.66, 1.70], 'g4000': [1.46, 1.90, 1.86, 1.82, 1.93, 1.98, 1.94],
           'uni': [1.57, 2.03, 2.25, 1.99, 2.36, 2.01, 3.00], 'l10g2000': [1.27, 1.41, 1.38, 1.46, 1.49, 1.51, 1.55],
           'df': [1.08, 1.18, 1.46, 1.69, 2.04, 2.17, 2.82]}
paperCD = {(wl, N): v for wl, xs in paperCD.items() for N, v in zip([1, 2, 4, 8, 16, 32, 64], xs)}

print('jobs: ' + ', '.join(os.path.basename(d) for d in dirs) + '; node counts ' + ' '.join(map(str, NS)))
print('runs not ok: %d%s' % (len(notok), ''.join('\n  ' + x for x in notok)))
print('Devastator exit crashes after a correct result (counted, flagged): %d %s' % (len(xcrash), '; '.join(xcrash)))

# ---- 1. counts
print('\n1. counts (one per node count, workload and layout; Charades = Devastator 2 x 23; dragonfly one across all)')
bad = [(k, v) for k, v in cnt.items() if len(v) != 1]
for N in NS:
    for wl in WLS:
        c = cnt.get((N, wl, 'charades'), set()); d23 = cnt.get((N, wl, '2x23'), set())
        if c != d23: bad.append(((N, wl, 'charades vs 2x23'), c | d23))
        if wl == 'df':
            alls = set().union(*(cnt.get((N, 'df', x), set()) for x in LAYS['df'] + ['charades']))
            if len(alls) != 1: bad.append(((N, 'df', 'all layouts'), alls))
print('  problems: %s' % (bad or 'none'))

# ---- 2. controls
print('\n2. controls (prediction 3: 0.93-1.07): this job / the paper job')
print('  Devastator 2 x 23, per window (W: ratio):')
dctl = []
for wl in WLS:
    for N in NS:
        xs = []
        for W in grid(wl, '2x23'):
            k = (wl, N, '2x23', W)
            if k in D and (wl, N, W) in refD:
                xs.append((W, med(D[k]) / refD[(wl, N, W)])); dctl.append(xs[-1][1])
        print('    %-22s %2d  %s' % (NAMES[wl], N, '  '.join('%d: %.3f' % x for x in xs) or '-'))
print('    range %.3f-%.3f over %d cells; outside 0.93-1.07: %d' % (min(dctl), max(dctl), len(dctl), sum(not 0.93 <= x <= 1.07 for x in dctl)))
print('  Charades controller (setting):')
cctl = []
for wl in WLS:
    row = []
    for N in NS:
        r = med(C[(wl, N)]) / refC[(wl, N)]; cctl.append(r); row.append('%d %.3f (%s)' % (N, r, CS[(wl, N)]))
    print('    %-22s %s' % (NAMES[wl], '  '.join(row)))
print('    range %.3f-%.3f over %d cells; outside 0.93-1.07: %d' % (min(cctl), max(cctl), len(cctl), sum(not 0.93 <= x <= 1.07 for x in cctl)))

# ---- 3. Devastator per layout
print('\n3. Devastator per layout at its best W (M ev/s; * = best W at the grid\'s end), best / 2 x 23')
best = {}
for wl in WLS:
    print('  %s' % NAMES[wl])
    for N in NS:
        per = {}
        for lay in LAYS[wl]:
            ws = {W: med(D[(wl, N, lay, W)]) for W in grid(wl, lay) if (wl, N, lay, W) in D}
            if ws:
                bw = max(ws, key=ws.get); per[lay] = (ws[bw], bw, bw in (grid(wl, lay)[0], grid(wl, lay)[-1]))
        bl = max(per, key=lambda x: per[x][0]); best[(wl, N)] = (bl,) + per[bl] + (per['2x23'][0],)
        edge_lay = bl == LAYS[wl][-1]
        print('    %2d  %s  best %s W %d%s: %.3f%s' % (N, '  '.join('%s %.1f (W %d%s)' % (l, v, w, '*' if e else '') for l, (v, w, e) in per.items()),
              bl, per[bl][1], '*' if per[bl][2] else '', per[bl][0] / per['2x23'][0], ' (smallest layout run)' if edge_lay and len(LAYS[wl]) > 2 else ''))
print('  6 x 7 / 2 x 23 on the Gaussian workloads (prediction 4: within 0.10 of section 307\'s 2-node factor; 1 node 1.00-1.30):')
for wl in ['g2000', 'g4000', 'l10g2000']:
    xs = []
    for N in NS:
        b67 = max(med(D[(wl, N, '6x7', W)]) for W in grid(wl, '6x7') if (wl, N, '6x7', W) in D)
        b23 = max(med(D[(wl, N, '2x23', W)]) for W in grid(wl, '2x23') if (wl, N, '2x23', W) in D)
        xs.append('%d %.3f' % (N, b67 / b23))
    print('    %-22s (307: %.3f)  %s' % (NAMES[wl], F307[wl], '  '.join(xs)))
print('  best / 2 x 23 on uniform and dragonfly (predictions 5 and 6):')
for wl in ['uni', 'df']:
    print('    %-22s (307: %.3f)  %s' % (NAMES[wl], F307[wl], '  '.join('%d %.3f %s' % (N, best[(wl, N)][1] / best[(wl, N)][4], best[(wl, N)][0]) for N in NS)))

# ---- 4. Charades / Devastator
print('\n4. Charades / Devastator in the same allocation (prediction 7); paper = RESULTS.md (Devastator 2 x 23, other jobs)')
print('  %-22s %s' % ('workload', '  '.join('%17d' % N for N in NS)))
for wl in WLS:
    print('  %-22s %s' % (NAMES[wl], '  '.join('%5.2f %5.2f %5.2f' % (med(C[(wl, N)]) / best[(wl, N)][1], med(C[(wl, N)]) / best[(wl, N)][4],
                                                                     paperCD[(wl, N)]) for N in NS)))
print('  (per node count: against Devastator\'s best layout and W; against 2 x 23 at its best W, both here; the paper\'s)')
print('  Charades controller / Devastator best, M ev/s:')
for wl in WLS:
    print('    %-22s %s' % (NAMES[wl], '  '.join('%d %.1f/%.1f' % (N, med(C[(wl, N)]), best[(wl, N)][1]) for N in NS)))

# ---- 5. spread
print('\n5. spread between reps (max / min) of Charades\' controller and Devastator\'s best (layout, W)')
for wl in WLS:
    row = []
    for N in NS:
        c = C[(wl, N)]; b = best[(wl, N)]; d = D[(wl, N, b[0], b[2])]
        row.append('%d %.2f/%.2f' % (N, max(c) / min(c), max(d) / min(d)))
    print('    %-22s %s' % (NAMES[wl], '  '.join(row)))
