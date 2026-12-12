#!/usr/bin/env python3
"""Project a 128- or 256-node pre-test (results section 315) to its timing job.

Usage: python3 stageX_project.py <x pre results.txt> <nodes> [caps file to append to]

Each quarter-length run is scaled by the full / quarter ratio its own arm
showed at 64 nodes: stage C's full-length jobs (6132314, 6143727, 6143729)
against Cpre (6131213), with the medians of each. Charades and Devastator keep
their start-up once (projected wall = wall + (ratio - 1) x run time); ROSS's
projected run time gets 30 s for its start. Prints each run's projection, the
ROSS caps (3 x projected, at least 600 s on PHOLD and 900 s on dragonfly, as in
section 297) and the timing job's length: probes + 3 reps of every run. With a
caps file, appends "<workload> <nodes> <cap>" lines it does not already hold.
"""
import math, os, re, sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
REPS = 3


def rows(path):
    for l in open(path):
        d = dict(re.findall(r'(\w+)=(\S+)', l))
        if 'n' not in d or 'tag' not in d or d['tag'].startswith('probe') or d.get('status') != 'ok':
            continue
        wl, arm = re.sub(r'_r\d+$', '', d['tag']).split('_', 1)
        yield d['engine'], int(d['n']), wl, arm, d


def med(v):
    v = sorted(v)
    n = len(v)
    return v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2


def run_time(e, d):
    return float(d['exec_s'] if e == 'charades' else d['run_s'])


def ratios():
    q, f = defaultdict(list), defaultdict(list)
    for e, n, wl, arm, d in rows(os.path.join(HERE, '6131213', 'results.txt')):
        if n == 64:
            q[(e, wl, arm)].append(run_time(e, d))
    for j in ('6132314', '6143727', '6143729'):
        for e, n, wl, arm, d in rows(os.path.join(HERE, j, 'results.txt')):
            if n == 64:
                f[(e, wl, arm)].append(run_time(e, d))
    return {k: med(f[k]) / med(q[k]) for k in q if k in f}


def main():
    res, N = sys.argv[1], int(sys.argv[2])
    rat = ratios()
    proj, probe = {}, 0.0
    pf = os.path.join(os.path.dirname(os.path.abspath(res)), 'probes.txt')
    for l in open(pf if os.path.exists(pf) else res):   # the job's probes are in probes.txt
        d = dict(re.findall(r'(\w+)=(\S+)', l))
        if d.get('tag') == 'probe_n%d' % N:
            probe = float(d['wall'])
    for e, n, wl, arm, d in rows(res):
        if n != N:
            continue
        r = rat.get((e, wl, arm))
        if r is None:   # not an arm of the 128/256-node jobs
            print('  skipped (no 64-node full / quarter ratio): %s %s_%s' % (e, wl, arm))
            continue
        t = run_time(e, d)
        if e == 'ross':
            p = t * r + 30
        else:
            p = float(d['wall']) + (r - 1) * t
        proj[(e, wl, arm)] = (t, r, p)
    print('projected full-length runs at %d nodes (quarter run time, 64-node ratio, projected s):' % N)
    for k in sorted(proj):
        t, r, p = proj[k]
        print('  %-8s %-5s %-16s %7.1f x %5.2f -> %7.1f' % (k + (t, r, p)))
    caps = {}
    for (e, wl, arm), (t, r, p) in proj.items():
        if e == 'ross':
            caps[wl] = max(900 if wl == 'df' else 600, int(math.ceil(3 * p / 60.0) * 60))
    print('ROSS caps: ' + ', '.join('%s %d s' % kv for kv in sorted(caps.items())))
    cd = sum(p for (e, _, _), (_, _, p) in proj.items() if e != 'ross')
    ro = sum(p for (e, _, _), (_, _, p) in proj.items() if e == 'ross')
    total = 10 + probe * 1.5 + REPS * (cd + ro) + 60
    print('per rep: Charades and Devastator %.0f s, ROSS %.0f s; job about %.0f min (probes %.0f s, %d reps, 1 min cleanup), %.0f node-hours'
          % (cd, ro, total / 60, 10 + probe * 1.5, REPS, total / 3600 * N))
    if len(sys.argv) > 3:
        have = {tuple(l.split()[:2]) for l in open(sys.argv[3]) if l.strip() and not l.startswith('#')}
        new = ['%s %d %d\n' % (wl, N, c) for wl, c in sorted(caps.items()) if (wl, str(N)) not in have]
        open(sys.argv[3], 'a').write(''.join(new))
        print('appended %d cap lines to %s' % (len(new), sys.argv[3]))


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main()
