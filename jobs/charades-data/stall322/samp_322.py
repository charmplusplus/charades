#!/usr/bin/env python3
"""Per-node card counters and thread states from STALL 3821720's sampler, over
time windows.  Usage: samp_322.py <samp dir> name:t0:t1 [name:t0:t1 ...]
(t0, t1 absolute epoch seconds).  For each window and node: rate of xmit/rcv
data (counter units per s), change in each error counter, TxWait and RcvHdrOvr
per s; and from the p lines, mean running threads per process and wchan counts."""
import sys, os, glob, collections
d = sys.argv[1]
wins = [(w.split(':')[0], float(w.split(':')[1]), float(w.split(':')[2])) for w in sys.argv[2:]]
ERR = ['port_xmit_discards','port_rcv_errors','link_error_recovery','link_downed',
       'local_link_integrity_errors','excessive_buffer_overrun_errors','symbol_error',
       'PktDrop','DcRxReplay','DcTxReplay']
def num(v):
    try: return int(v)
    except ValueError: return None
nodes = {}
for f in sorted(glob.glob(os.path.join(d, '*.txt'))):
    h = os.path.basename(f)[:-4]; T = []; P = []
    for ln in open(f):
        if ln.startswith('t '):
            p = ln.split(); t = float(p[1])
            T.append((t, {k: num(v) for k, v in (x.split('=') for x in p[2:])}))
        elif ln.startswith('p '):
            a, _, b = ln.partition('|'); p = a.split()
            t = float(p[1]); kv = dict(x.split('=') for x in p[2:])
            th = [x.split(':') for x in b.split()]
            P.append((t, kv['pid'], int(kv['cpu']), int(kv['R']), int(kv['notR']), th))
    nodes[h] = (T, P)
for name, t0, t1 in wins:
    print(f'== window {name}: {t1-t0:.1f} s')
    print('  node      xmit/s     rcv/s    TxWait/s  RcvHdrOvr/s  errors changed     R/proc  cpu%/proc  top wchan of non-running threads')
    for h, (T, P) in nodes.items():
        w = [x for x in T if t0 <= x[0] <= t1]
        if len(w) < 2: print(f'  {h}  (no samples)'); continue
        (ta, a), (tb, b) = w[0], w[-1]; dt = tb - ta
        def r(k): return (b[k] - a[k]) / dt if a.get(k) is not None and b.get(k) is not None else float('nan')
        errs = [f'{k}+{b[k]-a[k]}' for k in ERR if a.get(k) is not None and b.get(k) is not None and b[k] != a[k]]
        pw = [x for x in P if t0 <= x[0] <= t1]
        Rm = sum(x[3] for x in pw) / len(pw) if pw else float('nan')
        # cpu% per process: ticks (1/100 s) per wall second, by pid
        bypid = collections.defaultdict(list)
        for x in pw: bypid[x[1]].append((x[0], x[2]))
        cp = [ (v[-1][1]-v[0][1]) / (v[-1][0]-v[0][0]) for v in bypid.values() if len(v) > 1 and v[-1][0] > v[0][0]]
        cpu = sum(cp) / len(cp) if cp else float('nan')
        wc = collections.Counter()
        for x in pw:
            for th in x[5]: wc[f'{th[1]}:{th[2]}'] += 1
        top = ' '.join(f'{k}x{v/len(pw):.1f}' for k, v in wc.most_common(3)) if pw else ''
        print(f'  {h}  {r("port_xmit_data"):9.3g} {r("port_rcv_data"):9.3g} {r("TxWait"):10.3g} {r("RcvHdrOvr_sum"):10.3g}  {",".join(errs) or "-":14s}  {Rm:6.1f}  {cpu:7.0f}  {top}')
