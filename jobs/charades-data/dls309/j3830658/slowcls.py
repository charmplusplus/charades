#!/usr/bin/env python3
"""Devastator slow phases (charades results/baselines.md section 334).
Usage: slowcls.py <out dir> <nodes>  -> <out>/slow_runs.txt and <out>/slow_cells.txt
       slowcls.py --one <run .out>   -> the run's longest run of consecutive slow lines
A run's status lines are rank 0's 'commits/sec = x' lines (deva_chitter_secs=1).
  slow line:  under 0.15 x the run's highest line; the first and the last line are
              ignored (start-up; dragonfly's drain after generation stops)
  slow phase: 2 or more consecutive slow lines
  set aside:  a slow phase, and a simulation more than 1.3 x and more than 3 s longer
              than the fastest run of its cell (section 321's criterion)
  cell:       label without its _r<rep> or _t<round> suffix (workload, layout, window)
  short cell: fewer than 3 runs not set aside, or a slow phase in every run
Only runs with status ok count; preflight (pf_) and probe runs are not classified."""
import sys, os, re
FRAC, NEED = 0.15, 3

def fields(line):
    return dict(x.split('=', 1) for x in line.split() if '=' in x)

def rates(path):
    r = []
    try:
        for ln in open(path, errors='replace'):
            m = re.match(r'\s*commits/sec = (\S+)', ln)
            if m:
                try: r.append(float(m.group(1)))
                except ValueError: pass
    except OSError: pass
    return r

def slow_run(path):   # -> (longest run of consecutive slow lines, lines used)
    r = rates(path)[1:-1]
    if len(r) < 2: return 0, len(r)
    lim = FRAC * max(r); best = cur = 0
    for x in r:
        cur = cur + 1 if x < lim else 0
        best = max(best, cur)
    return best, len(r)

if sys.argv[1] == '--one':
    print(slow_run(sys.argv[2])[0]); sys.exit(0)
out, N = sys.argv[1], sys.argv[2]
runs = []
for sub, simkey in (('deva', 'wall_s'), ('apps', 'run_s')):
    res = os.path.join(out, 'n' + N, sub, 'results.txt')
    if not os.path.exists(res): continue
    last = {}
    for ln in open(res):
        f = fields(ln)
        lab = f.get('label', '')
        if not lab or lab.startswith('pf_') or lab.startswith('probe'): continue
        last[lab] = f            # a label's last line counts
    for lab, f in last.items():
        if f.get('status') != 'ok': continue
        try: sim = float(f[simkey])
        except (KeyError, ValueError): continue
        cell = re.sub(r'_[rt]\d+$', '', lab)
        mr, nl = slow_run(os.path.join(out, 'n' + N, sub, lab + '.out'))
        runs.append(dict(label=lab, cell=cell, sim=sim, run=mr, lines=nl))

cells = {}
for r in runs: cells.setdefault(r['cell'], []).append(r)
with open(os.path.join(out, 'slow_runs.txt'), 'w') as fo:
    fo.write('# label cell simulation_s fastest_s status_lines_used longest_slow_run slow_phase over_time set_aside\n')
    for c, rs in sorted(cells.items()):
        fast = min(r['sim'] for r in rs)
        for r in sorted(rs, key=lambda r: r['label']):
            r['sp'] = int(r['run'] >= 2)
            r['ot'] = int(r['sim'] > 1.3 * fast and r['sim'] > fast + 3)
            r['aside'] = int(r['sp'] and r['ot'])
            fo.write('%s %s %.3f %.3f %d %d %d %d %d\n' % (r['label'], c, r['sim'], fast, r['lines'], r['run'], r['sp'], r['ot'], r['aside']))
with open(os.path.join(out, 'slow_cells.txt'), 'w') as fo:
    fo.write('# cell runs normal set_aside slow_phase_runs over_time_only short\n')
    for c, rs in sorted(cells.items()):
        normal = sum(1 for r in rs if not r['aside'])
        sp = sum(r['sp'] for r in rs)
        oto = sum(1 for r in rs if r['ot'] and not r['sp'])
        short = int(normal < NEED or sp == len(rs))
        fo.write('%s %d %d %d %d %d %d\n' % (c, len(rs), normal, len(rs) - normal, sp, oto, short))
