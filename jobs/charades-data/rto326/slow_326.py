#!/usr/bin/env python3
"""Slow phases in RTO 3829001's Devastator runs, measured inside the phase only.
A status line is slow if commits/s < 100 M.  For each pair of consecutive slow lines,
round time = elapsed / (GVT advance / sim time per round), where sim time per round =
end time / window_updates.  Prints per run: slow lines, where the phase lies (s after
the first timestamped line), commit rate in the phase (M/s and % of the run's median
fast line), and the median and range of the per-interval round times.
Usage: slow_326.py <deva dir> run ..."""
import sys, os, re, statistics as st
d = sys.argv[1]
print('run    arm  slow lines  phase (s)      commits in phase (M/s)  % of fast  '
      'round in phase (ms): median [range] over n intervals')
for r in sys.argv[2:]:
    rp = open(os.path.join(d, r + '.rp')).read()
    upd = int(re.search(r'window_updates=(\d+)', rp).group(1))
    end = 2048000
    per = end / upd
    rows = []; t0 = None; t = None; g = None
    for ln in open(os.path.join(d, r + '.out.ts')):
        p = ln.split(' ', 1)
        try: tt = float(p[0])
        except ValueError: continue
        if t0 is None: t0 = tt
        s = p[1].strip() if len(p) > 1 else ''
        if s.startswith('pdes::drain() status'): t = tt - t0
        elif s.startswith('gvt ='): g = float(s.split('=')[1])
        elif s.startswith('commits/sec =') and t is not None:
            rows.append((t, g, float(s.split('=')[1])))
    slow = [x for x in rows if x[2] < 1e8]
    if not slow: continue
    fast = [x[2] for x in rows if x[2] >= 1e8]
    fmed = st.median(fast) if fast else float('nan')
    ms = [1000 * (b[0] - a[0]) / ((b[1] - a[1]) / per)
          for a, b in zip(rows, rows[1:]) if a[2] < 1e8 and b[2] < 1e8 and b[1] > a[1]]
    lo = min(x[2] for x in slow) / 1e6; hi = max(x[2] for x in slow) / 1e6
    med = st.median(ms) if ms else float('nan')
    rng = f'[{min(ms):.0f}-{max(ms):.0f}]' if ms else '[]'
    print(f'{r:6s} {r[0]:3s}  {len(slow):10d}  {slow[0][0]:5.1f}-{slow[-1][0]:5.1f}  '
          f'{lo:6.1f}-{hi:6.1f}           {1e8*lo/fmed:4.1f}-{1e8*hi/fmed:4.1f}  '
          f'{med:6.0f} {rng} n={len(ms)}')
