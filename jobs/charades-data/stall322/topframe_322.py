#!/usr/bin/env python3
"""Top frame of each thread in a STALL 3821720 snapshot, grouped: main thread (TID == PID) in sched_yield,
in GASNet/libfabric/libpsm2 polling, or elsewhere; libpsm2 interrupt thread; workers in progress_begin,
in the local barrier, or elsewhere.  Usage: topframe_322.py <snap dir> <snapshot>"""
import sys,glob,os,re,collections
d,snap=sys.argv[1],sys.argv[2]
c=collections.Counter()
for f in glob.glob(os.path.join(d,snap,'*.txt')):
    pid=tid=None; first=None
    def fl():
        if tid is None: return
        kind='main' if tid==pid else 'other'
        fr=first or ''
        if kind=='main':
            if 'sched_yield' in fr: c['main sched_yield']+=1
            elif re.search(r'psm2_|ips_|psmi_|psmx2_|gasnetc_|gasneti_|hfi_',fr): c['main in gasnet/libfabric/psm2 poll']+=1
            else: c['main other']+=1
        else:
            if 'ips_ptl_pollintr' in allf: c['psm2 intr']+=1
            elif 'progress_begin' in fr: c['worker progress_begin']+=1
            elif 'barrier_state_local' in fr: c['worker barrier_state_local']+=1
            else: c['worker other']+=1
    allf=''
    for ln in open(f):
        m=re.match(r'PID (\d+)',ln)
        if m: fl(); tid=None; pid=m.group(1); continue
        m=re.match(r'TID (\d+):',ln)
        if m: fl(); tid=m.group(1); first=None; allf=''; continue
        m=re.match(r'#(\d+)\s+0x[0-9a-f]+\s+(.*)',ln)
        if m and tid:
            allf+=m.group(2)
            if m.group(1)=='0': first=m.group(2)
    fl()
print(snap, dict(sorted(c.items())))
