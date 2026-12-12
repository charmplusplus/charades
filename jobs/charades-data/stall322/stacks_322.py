#!/usr/bin/env python3
"""Classify eu-stack thread stacks from STALL 3821720 snapshots.
Usage: stacks_322.py <snap dir> <snapshot> [depth] -> counts of stack signatures,
split into the main thread (TID == PID), PSM2's interrupt thread and workers."""
import sys, os, glob, re, collections
d, snap = sys.argv[1], sys.argv[2]
depth = int(sys.argv[3]) if len(sys.argv) > 3 else 3
def short(fn):
    fn = re.sub(r'\(.*', '', fn)                       # drop argument lists
    fn = re.sub(r'<[^<>]*(<[^<>]*(<[^<>]*>[^<>]*)*>[^<>]*)*>', '<>', fn)  # collapse templates
    fn = re.sub(r'^(void|int|bool|unsigned|auto) ', '', fn)
    return fn.strip()
cnt = {'main': collections.Counter(), 'psm2-intr': collections.Counter(), 'worker': collections.Counter()}
nproc = 0; nodes = 0
for f in sorted(glob.glob(os.path.join(d, snap, '*.txt'))):
    nodes += 1; pid = None; tid = None; frames = []
    def flush():
        if tid is None: return
        sig = ' < '.join(short(x) for x in frames[:depth]) or '(no frames)'
        kind = 'main' if tid == pid else ('psm2-intr' if any('ips_ptl_pollintr' in x for x in frames) else 'worker')
        cnt[kind][sig] += 1
    for ln in open(f):
        m = re.match(r'PID (\d+)', ln)
        if m: flush(); tid = None; pid = m.group(1); nproc += 1; frames = []; continue
        m = re.match(r'TID (\d+):', ln)
        if m: flush(); tid = m.group(1); frames = []; continue
        m = re.match(r'#\d+\s+0x[0-9a-f]+\s+(.*)', ln)
        if m and tid: frames.append(m.group(1))
    flush()
print(f'== {snap}: {nodes} nodes, {nproc} processes')
for k, c in cnt.items():
    tot = sum(c.values())
    print(f'  {k}: {tot} threads')
    for sig, n in c.most_common(8): print(f'    {n:5d}  {sig[:230]}')
