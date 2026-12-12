#!/usr/bin/env python3
"""Timeline of receive-header-queue overflows (RcvHdrOvr, packets the card dropped
because a receive context's header queue was full) against the runs of STALL 3821720.
Usage: timeline_322.py <job dir>.  For each Devastator run (start/end from its .ts
file) and each gap: overflow drops per second summed over nodes, nodes with drops,
and the run's slow phases (status lines under 100 M commits/s)."""
import sys, os, glob, re
J = sys.argv[1]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# per node: list of (t, RcvHdrOvr_sum, xmit)
S = {}
for f in sorted(glob.glob(os.path.join(J, 'samp', '*.txt'))):
    h = os.path.basename(f)[:-4]; S[h] = []
    for ln in open(f):
        if ln.startswith('t '):
            p = ln.split(); kv = dict(x.split('=') for x in p[2:])
            S[h].append((float(p[1]), int(kv['RcvHdrOvr_sum']), int(kv['port_xmit_data'])))
def ovr(t0, t1):
    tot = 0; nodes = {}
    for h, v in S.items():
        w = [x for x in v if t0 <= x[0] <= t1]
        if len(w) < 2: continue
        dlt = w[-1][1] - w[0][1]
        if dlt: nodes[h] = dlt; tot += dlt
    return tot, nodes
def status(path):
    t0 = None; rows = []; t = None
    for ln in open(path):
        p = ln.split(' ', 1)
        try: tt = float(p[0])
        except ValueError: continue
        if t0 is None: t0 = tt
        s = p[1].strip() if len(p) > 1 else ''
        if s.startswith('pdes::drain() status'): t = tt
        elif s.startswith('commits/sec =') and t: rows.append((t, float(s.split('=')[1])))
    return t0, tt, rows
runs = []
for f in glob.glob(os.path.join(J, 'deva', '*.out.ts')):
    r = os.path.basename(f)[:-7]; t0, t1, rows = status(f); runs.append((t0, t1, r, rows))
runs.sort()
print('run      start(s)  dur(s)  slow(s)  drops  drops/s  nodes with drops')
T0 = runs[0][0]; prev_end = None
for t0, t1, r, rows in runs:
    if prev_end is not None:
        tot, nodes = ovr(prev_end, t0)
        if tot: print(f'  (gap)  {prev_end-T0:7.1f}  {t0-prev_end:6.1f}           {tot:5d}  {tot/(t0-prev_end):7.2f}  {nodes}')
    slow = sum(1 for _, c in rows if c < 1e8)
    tot, nodes = ovr(t0, t1)
    print(f'{r:7s}  {t0-T0:7.1f}  {t1-t0:6.1f}  {slow:6d}  {tot:5d}  {tot/(t1-t0):7.2f}  {nodes if nodes else ""}')
    prev_end = t1
