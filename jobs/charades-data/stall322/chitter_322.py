#!/usr/bin/env python3
"""Parse Devastator's timestamped drain() status lines (.out.ts) from STALL 3821720.
Usage: chitter_322.py <deva dir> [run ...]  -> per-second gvt and commit rate."""
import sys, os, re
d = sys.argv[1]
runs = sys.argv[2:]
def parse(path):
    t0 = None; rows = []; cur = {}
    for ln in open(path):
        p = ln.rstrip('\n').split(' ', 1)
        if len(p) < 2: continue
        try: t = float(p[0])
        except ValueError: continue
        if t0 is None: t0 = t
        s = p[1].strip()
        if s.startswith('pdes::drain() status'): cur = {'t': t - t0}
        elif s.startswith('gvt ='): cur['gvt'] = float(s.split('=')[1])
        elif s.startswith('commits/sec ='): cur['cps'] = float(s.split('=')[1])
        elif s.startswith('efficiency ='):
            cur['eff'] = float(s.split('=')[1]); rows.append(cur)
    return rows
for r in runs:
    rows = parse(os.path.join(d, r + '.out.ts'))
    print(f'== {r}: {len(rows)} status lines')
    print('  t (s)   gvt (sim time)   commits/s (M)  eff   gap since previous line (s)')
    prev = None
    for x in rows:
        gap = x['t'] - prev if prev is not None else 0
        print(f"  {x['t']:6.2f}  {x['gvt']:12.0f}  {x['cps']/1e6:10.1f}  {x['eff']:.2f}  {gap:5.2f}")
        prev = x['t']
