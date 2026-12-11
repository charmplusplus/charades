#!/usr/bin/env python3
"""placement.py: where Cpre's steps ran (job 22643111, Anvil, results section 316).

Reads steps_sacct.txt (sacct -n -P -o JobID,JobName,NNodes,NodeList,Start,End)
and C_22643111.out (the job's node list). For every step it prints its stream's
intended nodes (stageC.sh: streams 8:1 4:9 2:13 1:15 by position in the job's
sorted node list, 16:0, the probe 2:1), whether it ran there, and every other
step that shared a node with it while both ran. A run whose step shared a node
with another step is "disturbed": its time is not a measurement.
hydra's steps (ROSS) report the job's start as their start; this script takes
the end of the step of the same size before them instead (streams run one step
at a time). Usage: python3 placement.py [dir]  (default: this script's directory)
"""
import os, re, sys
from datetime import datetime

d = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))

def expand(nl):
    """a[365,387,762-763] -> ['a365', 'a387', 'a762', 'a763']"""
    m = re.fullmatch(r'([a-z]+)\[([0-9,\-]+)\]', nl)
    if not m:
        return [nl]
    out = []
    for part in m.group(2).split(','):
        if '-' in part:
            a, b = part.split('-')
            out += ['%s%0*d' % (m.group(1), len(a), i) for i in range(int(a), int(b) + 1)]
        else:
            out.append(m.group(1) + part)
    return out

steps = []
for line in open(os.path.join(d, 'steps_sacct.txt')):
    jid, name, nn, nl, st, en = line.rstrip('\n').split('|')
    if '.' not in jid or jid.endswith(('.batch', '.extern')):
        if '.' not in jid:
            hosts = sorted(expand(nl))
        continue
    steps.append(dict(id=jid.split('.', 1)[1], name=name, n=int(nn), nodes=set(expand(nl)),
                      t0=datetime.fromisoformat(st), t1=datetime.fromisoformat(en)))

# hydra's steps (ROSS under mpiexec) report the job's start as their start; a
# stream runs one step at a time, so such a step started when the step of the
# same size before it ended (the job's start for the first)
uniq = {}
for s in steps:
    uniq.setdefault((s['id'], s['name'], tuple(sorted(s['nodes']))), s)
steps = list(uniq.values())
job_t0 = min(s['t0'] for s in steps)
for n in {s['n'] for s in steps}:
    prev = job_t0
    for s in sorted((s for s in steps if s['n'] == n), key=lambda s: s['t1']):
        if s['name'] == 'hydra_pmi_proxy' and s['t0'] == job_t0:
            s['t0'] = prev
        prev = s['t1']

want = {}   # n -> list of intended node sets
for n, rel in [(8, 1), (4, 9), (2, 13), (1, 15), (16, 0), (2, 1)]:
    want.setdefault(n, []).append(set(hosts[rel:rel + n]))

seen = set()
rows, bad, disturbed = [], 0, 0
for s in steps:
    key = (s['id'], s['name'], tuple(sorted(s['nodes'])))
    if key in seen:          # hydra steps are listed twice
        continue
    seen.add(key)
    ok = s['nodes'] in want.get(s['n'], [])
    bad += not ok
    others = [o for o in steps if o['id'] != s['id'] and o['nodes'] & s['nodes']
              and o['t0'] < s['t1'] and s['t0'] < o['t1']]
    ids = sorted({o['id'] for o in others}, key=int)
    disturbed += bool(ids)
    rows.append((s, ok, ids))

print('job node list (position: host):', ' '.join('%d:%s' % (i, h) for i, h in enumerate(hosts)))
print('intended: 8 nodes 1-8, 4 nodes 9-12, 2 nodes 13-14 (probe 1-2), 1 node 15, 16 nodes all')
print('%d steps, %d not on their stream\'s nodes, %d sharing a node with another step while both ran' % (len(rows), bad, disturbed))
print()
print('%-5s %-3s %-5s %-8s %-8s %-52s %s' % ('step', 'n', 'where', 'start', 'end', 'name', 'shared a node with steps'))
for s, ok, ids in rows:
    print('%-5s %-3d %-5s %-8s %-8s %-52s %s' % (s['id'], s['n'], 'ok' if ok else 'WRONG',
          s['t0'].strftime('%H:%M:%S'), s['t1'].strftime('%H:%M:%S'), s['name'][:52], ' '.join(ids) or '-'))
print()
print('per stream (node count): steps, misplaced, disturbed')
for n in (8, 4, 2, 1, 16):
    rs = [(s, ok, ids) for s, ok, ids in rows if s['n'] == n]
    print('  %2d nodes: %3d steps, %3d misplaced, %3d disturbed' % (n, len(rs), sum(not ok for _, ok, _ in rs), sum(bool(i) for _, _, i in rs)))
