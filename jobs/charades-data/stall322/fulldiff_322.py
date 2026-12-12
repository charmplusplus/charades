#!/usr/bin/env python3
"""Card counters that changed between the sampler's start and end dumps, per node.
Usage: fulldiff_322.py <samp dir> [counter-regex]"""
import sys, glob, os, re, collections
d = sys.argv[1]; pat = re.compile(sys.argv[2]) if len(sys.argv) > 2 else None
tot = collections.Counter(); per = collections.defaultdict(dict)
for f in sorted(glob.glob(os.path.join(d, '*.txt'))):
    h = os.path.basename(f)[:-4]; st = {}; en = {}
    for ln in open(f):
        m = re.match(r'full (start|end) (\S+):(\d+)$', ln.strip())
        if not m: continue
        (st if m.group(1) == 'start' else en)[m.group(2)] = int(m.group(3))
    for k in set(st) | set(en):
        dl = en.get(k, 0) - st.get(k, 0)
        if dl and (pat is None or pat.search(k)):
            tot[k] += dl; per[k][h] = dl
for k, v in sorted(tot.items()):
    n = len(per[k]); mx = max(per[k].items(), key=lambda x: x[1])
    print(f'{k:45s} total {v:>16d}  nodes {n:2d}  max {mx[0]} {mx[1]}')
