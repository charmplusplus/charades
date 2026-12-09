#!/usr/bin/env python3
"""Summarize stage C results on Frontier (results/networks.md, section 297).

Usage: stageC_summary.py <results.txt> [more results.txt ...]

Reads the result lines scripts/frontier/stageC.sh writes, one per run:
  engine=charades n=<nodes> tag=<wl>_c<arm>_<agg>_r<rep> status= committed= M_ev_s= ...
  engine=deva     n=<nodes> tag=<wl>_d<W>_r<rep>         status= ... M_ev_s=
  engine=ross     n=<nodes> tag=<wl>_r<arm>_r<rep>       status= ... M_ev_s= efficiency= run_s=
and prints, per workload and node count (medians over reps, ok runs only):
  - the committed counts (each cell must hold one);
  - Charades' controller (the better htram setting), its best fixed W, and
    controller / best fixed W;
  - htram / direct sends at the direct-send W (the first htram setting);
  - Devastator's best W and ROSS's best arm;
  - Charades / Devastator and Charades / ROSS (controller; higher is better
    for Charades);
  - each engine's per-node rate against 1 node, where 1 node is present.
Runs that did not finish are listed. Python 3.6 or later.
"""
import re
import sys
from collections import defaultdict

WL_ORDER = ['g100', 'g2000', 'uni', 'l10', 'df']
WL_NAME = {'g100': 'σ 100', 'g2000': 'σ 2,000', 'uni': 'uniform',
           'l10': 'lookahead 10, σ 2,000', 'df': 'dragonfly'}


def median(v):
    v = sorted(v)
    n = len(v)
    if not n:
        return None
    return v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2


def parse(paths):
    runs = []
    for p in paths:
        for line in open(p):
            if not line.startswith('engine='):
                continue
            kv = dict(t.split('=', 1) for t in line.split() if '=' in t)
            m = re.match(r'([a-z0-9]+)_(.+)_r(\d+)$', kv.get('tag', ''))
            if not m or kv['tag'].startswith('probe'):
                continue
            kv['wl'], kv['arm'], kv['rep'] = m.group(1), m.group(2), int(m.group(3))
            kv['n'] = int(kv['n'])
            runs.append(kv)
    return runs


def main(paths):
    runs = parse(paths)
    cells = defaultdict(list)          # (wl, n) -> runs
    for r in runs:
        cells[(r['wl'], r['n'])].append(r)
    bad = [r for r in runs if r.get('status') != 'ok']
    rates = {}                          # (wl, n, engine, arm) -> median M ev/s
    out_rows = []
    for (wl, n) in sorted(cells, key=lambda k: (WL_ORDER.index(k[0]) if k[0] in WL_ORDER else 9, k[1])):
        rs = cells[(wl, n)]
        counts = sorted({r.get('committed') for r in rs if r.get('status') == 'ok'})
        by = defaultdict(list)
        for r in rs:
            if r.get('status') == 'ok' and r.get('M_ev_s'):
                by[(r['engine'], r['arm'])].append(float(r['M_ev_s']))
        med = {k: median(v) for k, v in by.items()}
        nreps = {k: len(v) for k, v in by.items()}
        for (e, a), v in med.items():
            rates[(wl, n, e, a)] = v
        ctl = {a: v for (e, a), v in med.items() if e == 'charades' and a.startswith('cctl')}
        fixed = {a: v for (e, a), v in med.items() if e == 'charades' and re.match(r'cw\d', a)}
        direct = {a: v for (e, a), v in med.items() if e == 'charades' and a.startswith('cdir')}
        deva = {a: v for (e, a), v in med.items() if e == 'deva'}
        ross = {a: v for (e, a), v in med.items() if e == 'ross'}
        best = lambda d: max(d.items(), key=lambda kv: kv[1]) if d else (None, None)
        c_arm, c_v = best(ctl)
        f_arm, f_v = best(fixed)
        d_arm, d_v = best(deva)
        r_arm, r_v = best(ross)
        agg_gain = None
        for a, v in direct.items():          # cdir<W>_off: htram at the same W, first setting listed
            w = re.match(r'cdir(\d+)', a).group(1)
            same = sorted(k for k in fixed if k.startswith('cw%s_' % w))
            if same:
                agg_gain = (same[0], fixed[same[0]] / v)
        out_rows.append(dict(wl=wl, n=n, counts=counts, c=(c_arm, c_v), f=(f_arm, f_v), d=(d_arm, d_v),
                             r=(r_arm, r_v), agg=agg_gain, reps=max(nreps.values()) if nreps else 0))
    for row in out_rows:
        wl, n = row['wl'], row['n']
        c, f, d, r = row['c'], row['f'], row['d'], row['r']
        fmt = lambda x: '%.2f' % x if x is not None else '—'
        ratio = lambda a, b: '%.2f' % (a / b) if a and b else '—'
        print('%-22s n=%-3d reps=%d counts=%s' % (WL_NAME.get(wl, wl), n, row['reps'],
                                                   ','.join(row['counts']) if len(row['counts']) == 1 else 'MANY ' + ' '.join(row['counts'])))
        print('    Charades ctl %s (%s)  best fixed %s (%s)  ctl/fixed %s' % (fmt(c[1]), c[0], fmt(f[1]), f[0], ratio(c[1], f[1])))
        print('    Devastator %s (%s)  ROSS %s (%s)  C/D %s  C/R %s  htram/direct %s' % (
            fmt(d[1]), d[0], fmt(r[1]), r[0], ratio(c[1], d[1]), ratio(c[1], r[1]),
            '%.2f (%s)' % (row['agg'][1], row['agg'][0]) if row['agg'] else '—'))
    # per-node rate against 1 node, each engine's best
    print('\nper-node rate / 1-node rate (each engine at its best arm; 1.0 is perfect):')
    for wl in WL_ORDER:
        rows = {row['n']: row for row in out_rows if row['wl'] == wl}
        if 1 not in rows:
            continue
        parts = []
        for e, key in (('C', 'c'), ('D', 'd'), ('R', 'r')):
            base = rows[1][key][1]
            if not base:
                continue
            parts.append('%s ' % e + ' '.join('%d:%.2f' % (n, rows[n][key][1] / n / base)
                                             for n in sorted(rows) if rows[n][key][1]))
        print('  %-22s %s' % (WL_NAME[wl], ' | '.join(parts)))
    if bad:
        print('\nruns not ok (%d):' % len(bad))
        for r in bad:
            print('  n=%d %s %s' % (r['n'], r['tag'], r.get('status')))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1:])
