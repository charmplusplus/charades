#!/usr/bin/env python3
"""Section 321 (charades results/baselines.md): DLS edge-window results (e32, 3819462)
and Devastator's ~30-s stalls in every DLS job. Reads runs.txt of each job folder here
and steps_sacct_321.txt (sacct of jobs 3814183 3814185 3818478 3819461 3819462).
Rates: M committed events/s, higher is better. Ratios: Charades / Devastator."""
import collections, statistics, re, datetime as dt, os
H = os.path.dirname(os.path.abspath(__file__))
def runs(j):
    out = []
    for l in open(os.path.join(H, j, 'runs.txt')):
        f = l.split()
        if len(f) >= 8 and f[5] == 'ok':
            out.append(dict(n=int(f[0]), eng=f[1], wl=f[2], lay=f[3], arm=f[4], cnt=int(f[6]), rate=float(f[7])))
    return out
def cells(rs):
    c = collections.defaultdict(list)
    for r in rs: c[(r['n'], r['eng'], r['wl'], r['lay'], r['arm'])].append(r)
    return c
def is_stall(w, base): return w > 1.3 * base and w - base > 3
JOBS = ['j3814183', 'j3818478', 'j3819462']
print('== 1. stalls: runs whose simulation took > 1.3 x and > 3 s more than the fastest rep of the same arm')
tot = collections.Counter(); slow = collections.Counter(); extras = []
for j in JOBS:
    for k, rs in cells(runs(j)).items():
        ws = [r['cnt'] / (r['rate'] * 1e6) for r in rs]; b = min(ws)
        g = '1' if k[0] == 1 else ('2-8' if k[0] <= 8 else str(k[0]))
        for w in ws:
            tot[(g, k[1])] += 1
            if is_stall(w, b): slow[(g, k[1])] += 1; extras.append(round(w - b, 1))
for g in ['1', '2-8', '16', '32']:
    print('  nodes %-4s Devastator %3d of %4d   Charades %d of %d' % (g, slow[(g, 'D')], tot[(g, 'D')], slow[(g, 'C')], tot[(g, 'C')]))
e = sorted(extras)
print('  seconds lost (sorted):', e)
print('  25-35 s: %d of %d; 50-65 s: %d' % (sum(25 <= x <= 35 for x in e), len(e), sum(50 <= x <= 65 for x in e)))
print('== 2. effect on the best Devastator arm per node count and workload: median of all reps vs of stall-free reps')
worst = 0
for j in JOBS:
    best_a, best_c = {}, {}
    for k, rs in cells(runs(j)).items():
        if k[1] != 'D': continue
        ws = [r['cnt'] / (r['rate'] * 1e6) for r in rs]; b = min(ws)
        a = statistics.median([r['rate'] for r in rs])
        c = statistics.median([r['rate'] for r, w in zip(rs, ws) if not is_stall(w, b)])
        key = (k[0], k[2])
        if key not in best_a or a > best_a[key]: best_a[key] = a
        if key not in best_c or c > best_c[key]: best_c[key] = c
    for key in sorted(best_a):
        worst = max(worst, abs(best_c[key] / best_a[key] - 1))
print('  largest change: %.1f%%' % (100 * worst))
print('== 3. when (sacct): stalled steps by Slurm elapsed time against the fastest rep of the same arm')
rows = []
for l in open(os.path.join(H, 'steps_sacct_321.txt')):
    f = l.rstrip('\n').split('|')
    if len(f) < 7 or '.' not in f[0] or f[0].endswith(('.batch', '.extern')) or not f[1].startswith(('pg_', 'dv_', 'cs_')): continue
    m = re.match(r'(.*)_r(\d+)$', f[1])
    rows.append(dict(job=f[0].split('.')[0], name=f[1], base=m.group(1) if m else f[1], nn=int(f[2]), st=dt.datetime.fromisoformat(f[3]), el=int(f[5])))
g = collections.defaultdict(list)
for r in rows: g[(r['job'], r['nn'], r['base'])].append(r)
st = []
for k, rs in g.items():
    if len(rs) < 2: continue
    lo = min(r['el'] for r in rs)
    st += [r for r in rs if r['el'] >= lo + 20 and r['el'] >= 1.3 * lo]
mins = collections.Counter(r['st'].minute // 10 for r in st)
print('  stalled steps: %d (%d Charades); by 10-minute bin of the hour: %s' % (len(st), sum(r['name'].startswith('cs_') for r in st), dict(sorted(mins.items()))))
for j in sorted({r['job'] for r in st}):
    ts = sorted(r['st'] for r in st if r['job'] == j)
    print('  %s: %d, %s to %s' % (j, len(ts), ts[0].strftime('%H:%M'), ts[-1].strftime('%H:%M')))
b = [r for r in st if r['job'] == '3818478']
print('  3818478: %d in 14:10-15:00, %d after 15:00' % (sum(r['st'].hour == 14 for r in b), sum(r['st'].hour == 15 and r['st'].minute > 0 for r in b)))
print('== 4. e32 (3819462): medians, M committed ev/s')
E = {k: statistics.median([r['rate'] for r in rs]) for k, rs in cells(runs('j3819462')).items()}
O = {}
for j in ['j3814183', 'j3818478']:
    O.update({k: statistics.median([r['rate'] for r in rs]) for k, rs in cells(runs(j)).items()})
def m(n, eng, wl, lay, arm): return E.get((n, eng, wl, lay, arm))
print('  new window / current best arm (same allocation):')
for n in (8, 16, 32):
    print('   n%-2d dragonfly 8x5 W10000/W20000 %.3f | 4x11 %.3f 6x7 %.3f of 8x5 W20000' % (n, m(n, 'D', 'df', '8x5', 'w10000') / m(n, 'D', 'df', '8x5', 'w20000'),
          m(n, 'D', 'df', '4x11', 'w10000') / m(n, 'D', 'df', '8x5', 'w20000'), m(n, 'D', 'df', '6x7', 'w10000') / m(n, 'D', 'df', '8x5', 'w20000')))
    print('       uniform W4000/W2000: 6x7 %.3f 8x5 %.3f; 4x11 W4000 / best %.3f' % (m(n, 'D', 'uni', '6x7', 'w4000') / m(n, 'D', 'uni', '6x7', 'w2000'),
          m(n, 'D', 'uni', '8x5', 'w4000') / m(n, 'D', 'uni', '8x5', 'w2000'), m(n, 'D', 'uni', '4x11', 'w4000') / max(m(n, 'D', 'uni', '6x7', 'w2000'), m(n, 'D', 'uni', '8x5', 'w2000'))))
    print('       sigma 4,000 6x7: W4000/W2000 %.3f, W1000/W2000 %.3f' % (m(n, 'D', 'g4000', '6x7', 'w4000') / m(n, 'D', 'g4000', '6x7', 'w2000'), m(n, 'D', 'g4000', '6x7', 'w1000') / m(n, 'D', 'g4000', '6x7', 'w2000')))
print('  controls / section 317 medians:')
cd, cc = [], []
for k, v in sorted(E.items()):
    if k[1] == 'D' and k in O: cd.append(v / O[k])
    if k[1] == 'C':
        o = [vv for kk, vv in O.items() if kk[0] == k[0] and kk[1] == 'C' and kk[2] == k[2]]
        if o: cc.append(v / o[0])
print('   Devastator %d arms %.3f-%.3f; Charades %d %.3f-%.3f' % (len(cd), min(cd), max(cd), len(cc), min(cc), max(cc)))
print('  Charades / Devastator (best arm here), section 317 in brackets:')
p317 = {('g4000', 8): 1.29, ('g4000', 16): 1.35, ('g4000', 32): 1.32, ('uni', 8): 1.13, ('uni', 16): 1.42, ('uni', 32): 1.38, ('df', 8): 1.19, ('df', 16): 1.30, ('df', 32): 1.32}
for wl in ('g4000', 'uni', 'df'):
    out = []
    for n in (8, 16, 32):
        c = [v for k, v in E.items() if k[0] == n and k[1] == 'C' and k[2] == wl][0]
        d = max(v for k, v in E.items() if k[0] == n and k[1] == 'D' and k[2] == wl)
        out.append('%d: %.2f (%.2f; %.2f / %.2f)' % (n, c / d, p317[(wl, n)], c, d))
    print('   %-6s %s' % (wl, '   '.join(out)))
