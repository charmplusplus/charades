#!/usr/bin/env python3
"""Project the lengths of Anvil stage C's timing jobs Ca and Cb (section 312) from the
pre-tests: Cpre1 22675334 (phase 1: 1, 2, 4, 8 nodes side by side) and Cpre 22643111's
phase 2 (16 nodes alone).  Usage: project_C.py <Cpre1 dir> <Cpre dir> <plan dir Ca> <plan dir Cb>
(plan dirs from `stageC.sh a|b` dry runs: plan_n<N>.txt, one line per run).
Each planned run's full-length time = its launch overhead (wall - exec, measured) + the
measured quarter-length exec time of the same engine, workload and node count (Charades by
class: controller, fixed W, direct sends) times k: Charades k_C (1.5 low, 2.5 high; measured
1.50 at 2 nodes and 1.63 at 16 nodes from the probes), Devastator and ROSS 4 (linear).
ROSS's launch overhead per run is inferred from each stream's rep total."""
import sys, os, re, collections
c1, c0, pa, pb = sys.argv[1:5]
def parse(path):
    out = []
    for ln in open(path):
        if not ln.startswith('engine='): continue
        v = dict(x.split('=', 1) for x in ln.split() if '=' in x)
        out.append(v)
    return out
R = parse(os.path.join(c1, 'results.txt')) + parse(os.path.join(c0, 'results_n16.txt'))
def cls(tag):
    a = tag.split('_')[1]
    return 'cctl' if a.startswith('cctl') else 'cdir' if a.startswith('cdir') else 'cw' if a.startswith('cw') else a[:1]
M = {}   # (engine, wl, n, class) -> (overhead, exec)
ross_run = collections.defaultdict(float); nross = collections.Counter(); known = collections.defaultdict(float)
for v in R:
    e, n, tag = v['engine'], int(v['n']), v['tag']
    if tag.startswith('probe') or tag.endswith('rfull'): continue
    wl = tag.split('_')[0]
    if e == 'charades':
        ex = float(v['exec_s']); ov = float(v['wall']) - ex; M[(e, wl, n, cls(tag))] = (ov, ex); known[n] += float(v['wall'])
    elif e == 'deva':
        ex = float(v['run_s']); ov = float(v['wall']) - ex; M[(e, wl, n, 'd')] = (ov, ex); known[n] += float(v['wall'])
    else:
        ex = float(v['run_s']); M[(e, wl, n, 'r')] = (None, ex); ross_run[n] += ex; nross[n] += 1
rep = {}
for n in (1, 2, 4, 8):
    rep[n] = float(open(os.path.join(c1, f'longest_rep_n{n}')).read().split()[0])
rep[16] = float(open(os.path.join(c0, 'longest_rep_n16')).read().split()[0])
extra = {2: 23.29 + 0}   # Cpre1's 2-node rep also ran the full-length ROSS check (run_s 23.29)
rov = {}
for n in rep:
    rov[n] = max(2.0, (rep[n] - known[n] - ross_run[n] - extra.get(n, 0)) / nross[n])
print('ROSS launch overhead per run, inferred (s): ' + ', '.join(f'{n} nodes {rov[n]:.1f}' for n in sorted(rov)))
print('Cpre reps (s): ' + ', '.join(f'{n} nodes {rep[n]:.0f}' for n in sorted(rep)))
def plan(path):
    runs = []
    for ln in open(path):
        m = re.search(r' (charades|deva|ross) (\S+)', ln)
        if m: runs.append((m.group(1), m.group(2)))
    return runs
def stream_time(runs, n, kC):
    t = 0.0; miss = set()
    for e, tag in runs:
        wl = tag.split('_')[0]
        c = cls(tag) if e == 'charades' else ('d' if e == 'deva' else 'r')
        key = (e, wl, n, c)
        if key not in M: miss.add(key); continue
        ov, ex = M[key]
        if e == 'charades': t += ov + ex * kC
        elif e == 'deva': t += ov + ex * 4
        else: t += rov[n] + ex * 4
    return t, miss
for name, pdir in (('Ca', pa), ('Cb', pb)):
    print(f'== {name}')
    for kC in (1.5, 2.5):
        st = {}
        for n in (1, 2, 4, 8, 16):
            st[n], miss = stream_time(plan(os.path.join(pdir, f'plan_n{n}.txt')), n, kC)
            if miss: print('  missing', sorted(miss))
        ph1 = max(st[n] for n in (1, 2, 4, 8)); total = ph1 + st[16] + 120   # + probes and checks
        print(f'  k_C {kC}: streams (min) ' + ', '.join(f'{n}n {st[n]/60:.0f}' for n in (8, 4, 2, 1, 16)) +
              f'; phase 1 {ph1/60:.0f} min, phase 2 {st[16]/60:.0f} min; job {total/3600:.2f} h = {total/3600*16*128:.0f} SUs')
