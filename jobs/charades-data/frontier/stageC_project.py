# Project Cpre's quarter-length runs to full length: ROSS caps and job lengths (results §301).
# Usage: python3 stageC_project.py <Cpre results.txt> <caps file to write>. projection.txt in
# 6131213/ is its output; its JOBS are the pre-split ones (p1 = σ 2,000, uniform, σ 100).
import re, sys, collections, math
res = sys.argv[1]
runs = []
for l in open(res):
    d = dict(re.findall(r'(\w+)=(\S+)', l))
    if 'n' not in d or d['tag'].startswith('probe'): continue
    tag = re.sub(r'_r\d+$', '', d['tag']); wl, arm = tag.split('_', 1)
    runs.append((d['engine'], int(d['n']), wl, arm, d))
def ross_ratio(n, wl, arm):
    if n == 1: return 4.0
    if wl == 'df': return 2.9
    return 4.0 if 'cons' in arm else 2.3
full = {}  # (engine,n,wl,arm) -> projected full-length seconds
for e, n, wl, arm, d in runs:
    if e == 'charades': t = float(d['wall']) + 3 * float(d['exec_s'])
    elif e == 'deva': t = float(d['wall']) + 3 * float(d['run_s'])
    else: t = float(d['run_s']) * ross_ratio(n, wl, arm) + 5
    full[(e, n, wl, arm)] = t
# ROSS arms kept in the timing jobs
def keep(n, wl, arm):
    if arm in ('rsopt', 'rscons'): return n == 1
    if wl == 'g100' and arm == 'ropt': return n == 1
    if wl == 'df' and arm == 'rdw10000': return False
    return True
NS = (1, 2, 4, 8, 16, 32, 64)
print('ROSS caps (3x projected full length; floor 600 PHOLD, 900 dragonfly):')
caps = []
for wl in ('g100', 'g2000', 'uni', 'l10', 'df'):
    row = []
    for n in NS:
        ts = [t for (e, nn, w, a), t in full.items() if e == 'ross' and nn == n and w == wl and keep(n, w, a)]
        cap = max(900 if wl == 'df' else 600, int(math.ceil(3 * max(ts) / 60.0) * 60))
        caps.append((wl, n, cap)); row.append('%d:%.0f->%d' % (n, max(ts), cap))
    print(' ', wl, ' '.join(row))
open(sys.argv[2], 'w').write(''.join('%s %d %d\n' % c for c in caps))
print('Charades/Devastator runs projected over 100 s (cap 150):')
for (e, n, wl, a), t in sorted(full.items()):
    if e != 'ross' and t > 100: print('  %s n=%d %s_%s %.0f s' % (e, n, wl, a, t))
JOBS = {'p1': ('g2000', 'uni', 'g100'), 'p2': ('l10',), 'd': ('df',), 'd64': ('df',)}
def stream(n, wls):
    cd = sum(t for (e, nn, w, a), t in full.items() if e != 'ross' and nn == n and w in wls)
    r = sum(t for (e, nn, w, a), t in full.items() if e == 'ross' and nn == n and w in wls and keep(n, w, a))
    return 5 * cd + 3 * r, cd, r
print('projected stream lengths (min) = 5 x C/D rep + 3 x ROSS part:')
for j, wls in JOBS.items():
    p = {n: stream(n, wls) for n in NS}
    ph1 = max(p[n][0] for n in NS[:-1]) if j != 'd64' else 0
    ph2 = p[64][0] if j != 'd' else 0
    print('  %-4s ' % j + ' '.join('%d:%.0f' % (n, p[n][0] / 60) for n in NS) +
          '  | phase1 %.0f + phase2 %.0f + 2 (probes) = %.0f min, %.0f node-h' % (ph1 / 60, ph2 / 60, (ph1 + ph2) / 60 + 2, ((ph1 + ph2) / 60 + 2) * 64 / 60))
    for n in (32, 64): print('       n=%d per rep: C/D %.0f s, ROSS %.0f s' % (n, p[n][1], p[n][2]))
print('per workload stream minutes (5 C/D reps + 3 ROSS reps):')
for wl in ('g100', 'g2000', 'uni', 'l10', 'df'):
    print('  %-6s' % wl + ' '.join('%d:%.1f' % (n, stream(n, (wl,))[0] / 60) for n in NS))
import itertools
print('two-job splits of g100 g2000 uni l10 (phase1 max + phase2 + 2):')
W = ('g100', 'g2000', 'uni', 'l10')
def jl(wls):
    if not wls: return 0
    return (max(stream(n, wls)[0] for n in NS[:-1]) + stream(64, wls)[0]) / 60 + 2
for k in (1, 2):
    for a in itertools.combinations(W, k):
        b = tuple(w for w in W if w not in a)
        print('  %-20s %4.0f | %-20s %4.0f' % (' '.join(a), jl(a), ' '.join(b), jl(b)))
