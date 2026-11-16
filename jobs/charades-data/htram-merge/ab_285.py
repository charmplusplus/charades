#!/usr/bin/env python3
"""charades results section 285: the SSSP parity check before htram pdes is
merged into master. ACIC's sssp_smp built against htram master d877a09 and pdes
978e065 (job htram_ab.slurm). For each node count and graph: median compute
time of each build over its reps (s, lower is better), pdes / master (lower is
better for pdes; 1.00 = no change), per-rep paired ratios, and whether the
--verify runs passed with identical digests. Gate: every run ok, identical
digests, geometric mean of pdes / master <= 1.02 at each node count.
Usage: ab_285.py <run dir with runs.tsv and logs/>"""
import csv, math, os, statistics as st, sys, collections
d = sys.argv[1]
rows = list(csv.DictReader(open(os.path.join(d, 'runs.tsv')), delimiter='\t'))
t = collections.defaultdict(dict); bad = []; dig = {}
for r in rows:
    if r['status'] != 'ok': bad.append(r); continue
    if r['rep'] == 'v':
        lg = os.path.join(d, 'logs', 'n%s_%s_%s_rv.log' % (r['nodes'], r['graph'], r['build']))
        dig[(r['nodes'], r['graph'], r['build'])] = (r['digest'], '\nVERIFY PASS' in '\n' + open(lg, errors='replace').read())
        continue
    t[(r['nodes'], r['graph'], r['build'])][r['rep']] = float(r['compute_s'])
print('runs: %d, not ok: %d' % (len(rows), len(bad)))
for b in bad: print('  NOT OK', b)
ok = not bad
for n in sorted({k[0] for k in t}):
    print('\n%s node(s): median compute time (s) over reps; pdes / master' % n)
    print('  %-8s %10s %10s %8s   %s' % ('graph', 'master', 'pdes', 'ratio', 'paired per-rep ratios'))
    logs = []
    for g in ['uniform', 'mesh', 'rmat']:
        m, p = t.get((n, g, 'master'), {}), t.get((n, g, 'pdes'), {})
        if not m or not p: print('  %-8s missing' % g); ok = False; continue
        reps = sorted(set(m) & set(p), key=int)
        ratio = st.median(p.values()) / st.median(m.values()); logs.append(math.log(ratio))
        print('  %-8s %10.4f %10.4f %8.3f   %s' % (g, st.median(m.values()), st.median(p.values()), ratio,
              ' '.join('%.3f' % (p[r] / m[r]) for r in reps)))
        dm, dp = dig.get((n, g, 'master')), dig.get((n, g, 'pdes'))
        same = dm and dp and dm[0] == dp[0] and dm[0] != ''
        print('  %-8s verify: master %s, pdes %s, digests %s' % ('', dm[1] if dm else None, dp[1] if dp else None,
              'identical' if same else 'DIFFER OR MISSING'))
        ok = ok and bool(same) and dm[1] and dp[1]
    gm = math.exp(sum(logs) / len(logs)) if logs else float('nan')
    print('  geometric mean pdes / master: %.3f (gate <= 1.02: %s)' % (gm, 'yes' if gm <= 1.02 else 'NO'))
    ok = ok and gm <= 1.02
print('\nGATE %s' % ('PASSED' if ok else 'FAILED'))
