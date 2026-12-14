#!/usr/bin/env python3
"""Mean GVT round time in each Devastator run's slow phase (status lines under 100 M
commits/s) and in its normal phase.  Rounds in a phase = GVT advance / (end time /
window_updates), since every run takes about the same number of rounds.
Usage: rounds_326.py <deva dir> run ..."""
import sys, os, re
d = sys.argv[1]
for r in sys.argv[2:]:
    rp = open(os.path.join(d, r + '.rp')).read()
    upd = int(re.search(r'window_updates=(\d+)', rp).group(1))
    wall = float(re.search(r'wall_s=([\d.]+)', rp).group(1))
    end = 128000 if r.startswith('pf_') else 2048000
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
        elif s.startswith('commits/sec =') and t is not None: rows.append((t, g, float(s.split('=')[1])))
    slow_t = slow_g = 0.0
    for (ta, ga, _), (tb, gb, cb) in zip(rows, rows[1:]):
        if cb < 1e8: slow_t += tb - ta; slow_g += gb - ga
    fast_t = wall - slow_t
    fast_g = end - slow_g
    s_ms = 1000 * slow_t / (slow_g / per) if slow_g else float('nan')
    f_ms = 1000 * fast_t / (fast_g / per)
    print(f'{r:6s} rounds {upd}  sim time/round {per:5.0f}  slow phase {slow_t:5.1f} s, {slow_g/per:5.0f} rounds, {s_ms:6.1f} ms/round;  rest {f_ms:5.1f} ms/round')
