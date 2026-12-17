#!/usr/bin/env python3
"""§342 (design): do SD's high-fault processes recur on the same node and NUMA
domain from one run to the next on a pair?

usage: sd_342_persist.py   (reads ~/charades-data/anvil/22802817 through
sd_341_all.py's loader; a high-fault process has more than 100,000 minor faults)
Prints the base rates, the next-run recurrence by node and position and by
node, and each node's count by position (process mod 8 = NUMA domain).
"""
import os, sys, io, contextlib, collections
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sd_341_all.py")
src = open(A).read()
src = src[:src.index("    out.append((r, heavy, heavy_last, tot, irq, hn))") + len("    out.append((r, heavy, heavy_last, tot, irq, hn))")]
sys.argv = [A, os.path.expanduser("~/charades-data/anvil/22802817")]
g = {"__file__": A}
with contextlib.redirect_stdout(io.StringIO()):
    exec(compile(src, A, "exec"), g)
out = g["out"]
bypair = collections.defaultdict(list)
for r, heavy, hl, tot, irq, hn in out:
    bypair[r["pair"]].append((r, set((tot[p]["node"], p % 8) for p in heavy), {h for h in hn if hn[h] > 0}))
same_pos = n_pos = 0; base_pos = 0; tot_pos = 0
same_node = n_node = 0; node_base = [0, 0]
pos_count = collections.Counter()
for pr, rs in bypair.items():
    for i, (r, hp, hnodes) in enumerate(rs):
        tot_pos += 16; base_pos += len(hp)
        for x in hp: pos_count[x] += 1
        for h in g["PAIRS"][pr]:
            node_base[0] += 1; node_base[1] += h in hnodes
        if i == 0: continue
        prev = rs[i - 1]
        for x in prev[1]:
            n_pos += 1; same_pos += x in hp
        for h in prev[2]:
            n_node += 1; same_node += h in hnodes
print(f"process-level base rate {base_pos}/{tot_pos} = {base_pos/tot_pos:.3f}")
print(f"P(same node+position heavy in next run on the pair | heavy now) = {same_pos}/{n_pos} = {same_pos/max(1,n_pos):.3f}")
print(f"node-level base rate (node has >=1 heavy) {node_base[1]}/{node_base[0]} = {node_base[1]/node_base[0]:.3f}")
print(f"P(node has heavy in next run | has heavy now) = {same_node}/{n_node} = {same_node/max(1,n_node):.3f}")
print("per node: heavy count by position 0..7 (runs on that node)")
for pr in sorted(bypair):
    for h in g["PAIRS"][pr]:
        print(f"  {h}: " + " ".join(f"{pos_count[(h, k)]:3d}" for k in range(8)) + f"   (runs {len(bypair[pr])})")
