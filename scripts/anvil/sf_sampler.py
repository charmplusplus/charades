#!/usr/bin/python3
"""sf_sampler.py: the per-node sampler of jobs SF (results section 342) and SB
(section 344); Python 3.6.

  sf_sampler.py <out dir> <stop epoch> <user>
      Appends to <out dir>/<host>.txt until <stop epoch> or SIGTERM. Every line
      is written as it is taken:
  H  once: kernel, NUMA balancing, transparent-huge-page settings, the sampler's
     CPU affinity, the InfiniBand port
  T  every 1 s: the port's counters and hw_counters; /proc/stat's cpu line, and
     user, system, irq and softirq for each block of 16 CPUs (block k = NUMA
     domain k = the cores of the node's k-th Charades process); /proc/interrupts'
     TLB-shootdown (TLB), function-call (CAL) and mlx5 rows per block, and RES;
     /proc/vmstat counters; the load average
  I  the first time each of this user's processes named phold* is seen (read
     again for up to 3 s while its environment or numa_maps is unreadable): pid,
     name, SLURM_PROCID, SLURM_LOCALID, GLIBC_TUNABLES, THP_enabled (if the
     kernel shows it), Cpus_allowed_list, Mems_allowed_list, and the memory
     policies in numa_maps with their mapping counts
  Q  every 1 s, each such process: minor and major faults, user and system
     ticks, threads, resident pages
  S  every 5 s, each: smaps_rollup's Rss, Anonymous and AnonHugePages (kB);
     sched's numa_scan_seq, total_numa_faults and numa_pages_migrated; the
     number of mappings; the [heap] mapping's size (kB)
  R  every 5 s, each: each thread's minor faults, user and system ticks, CPU
  M  every 5 s, each: its pages on each NUMA node, summed over numa_maps'
     N<k>= fields (4 KB pages; a huge page counts 512) - where its memory is
     (added for SB)
  N  every 5 s, each NUMA node: free blocks of each order in its Normal zone
     (/proc/buddyinfo); its MemFree and AnonHugePages (kB)
  P  every 5 s: the five busiest processes that are not <user>'s (ps, run in
     the background; the line's time is when ps started)
  E  at the end, or on SIGTERM

  sf_sampler.py --check <samp dir> <results file> [<tunables>]
      After phase A: for each Charades run in <results file> (lines with
      engine=charades, arm=, nodes=, start=, end=), each of its two nodes must
      have I lines for 8 phold processes seen during the run, each with an S
      line that has a value. By arm:
        notrim          GLIBC_TUNABLES up to its first colon equals <tunables>'
                        (glibc 2.28 writes a NUL into the variable after each
                        tunable it reads, so environ shows only the first one;
                        section 343); every other arm: no GLIBC_TUNABLES
        thpoff, bindthp AnonHugePages 0 in every such S line
        bind, bindthp   total_numa_faults 0 in every such S line (the balancer
                        leaves the process alone), and at least 95% of its
                        pages on NUMA node SLURM_LOCALID at its last M line
      Prints one line per run and node (with each process's share of pages on
      its own node); exit 1 on any failure.

PROC_ROOT, SYS_ROOT, IB_SYS and FAKE_HOST replace /proc, /sys, the InfiniBand
class directory and the host name (for the Mac stub test).
"""
import glob, os, signal, socket, subprocess, sys, tempfile, time

PROC = os.environ.get("PROC_ROOT", "/proc")
SYS = os.environ.get("SYS_ROOT", "/sys")
IB = os.environ.get("IB_SYS", SYS + "/class/infiniband")
BLOCK = 16
VMSTAT = ["pgfault", "pgmajfault", "numa_pte_updates", "numa_huge_pte_updates", "numa_hint_faults",
          "numa_hint_faults_local", "numa_pages_migrated", "pgmigrate_success", "pgmigrate_fail",
          "thp_fault_alloc", "thp_fault_fallback", "thp_collapse_alloc", "thp_collapse_alloc_failed",
          "thp_split_page", "thp_split_pmd", "thp_deferred_split_page", "nr_anon_transparent_hugepages",
          "compact_stall", "compact_fail", "compact_success", "compact_migrate_scanned", "compact_free_scanned",
          "nr_free_pages", "pgalloc_normal", "pgfree", "allocstall_normal", "allocstall_movable",
          "pgscan_kswapd", "pgscan_direct", "numa_miss", "numa_foreign",
          "nr_tlb_remote_flush", "nr_tlb_remote_flush_received", "nr_tlb_local_flush_all", "nr_tlb_local_flush_one"]


def rd(path):
    try:
        with open(path) as f:
            return f.read()
    except Exception:
        return None


def rdb(path):
    try:
        with open(path, "rb") as f:
            return f.read()
    except Exception:
        return None


def host():
    return os.environ.get("FAKE_HOST") or socket.gethostname().split(".")[0]


def proc_stat():
    """cpu line (8 fields) and per-block user+nice, system, irq, softirq"""
    s = rd(PROC + "/stat") or ""
    tot, blk = "NA", {}
    for line in s.splitlines():
        if not line.startswith("cpu"):
            continue
        f = line.split()
        v = [int(x) for x in f[1:9]] + [0] * max(0, 8 - len(f[1:9]))
        if f[0] == "cpu":
            tot = ",".join(str(x) for x in v)
        else:
            b = int(f[0][3:]) // BLOCK
            a = blk.setdefault(b, [0, 0, 0, 0])
            a[0] += v[0] + v[1]; a[1] += v[2]; a[2] += v[5]; a[3] += v[6]
    return tot, "|".join(":".join(str(x) for x in blk[b]) for b in sorted(blk)) or "NA"


def interrupts():
    """TLB, CAL and mlx5 rows summed per block of CPUs; RES summed"""
    s = rd(PROC + "/interrupts")
    if not s:
        return "NA", "NA", "NA", "NA"
    lines = s.splitlines()
    ncpu = len(lines[0].split())
    nb = (ncpu + BLOCK - 1) // BLOCK
    tlb, cal, mlx = [0] * nb, [0] * nb, [0] * nb
    res = 0
    for line in lines[1:]:
        f = line.split()
        if not f:
            continue
        name = f[0]
        cnt = []
        for x in f[1:1 + ncpu]:
            if not x.isdigit():
                break
            cnt.append(int(x))
        if name == "TLB:":
            dst = tlb
        elif name == "CAL:":
            dst = cal
        elif name == "RES:":
            res = sum(cnt); continue
        elif "mlx5" in line:
            dst = mlx
        else:
            continue
        for i, c in enumerate(cnt):
            dst[i // BLOCK] += c
    j = lambda a: ",".join(str(x) for x in a)
    return j(tlb), j(cal), j(mlx), str(res)


def vmstat():
    v = {}
    for line in (rd(PROC + "/vmstat") or "").splitlines():
        f = line.split()
        if len(f) == 2:
            v[f[0]] = f[1]
    return " ".join("%s=%s" % (k, v.get(k, "NA")) for k in VMSTAT)


def ib_port():
    d = sorted(glob.glob(IB + "/*/ports/1"))
    return d[0] if d else None


def ib_counters(d):
    if not d:
        return ""
    out = []
    for k in sorted(glob.glob(d + "/counters/*")) + sorted(glob.glob(d + "/hw_counters/*")):
        v = (rd(k) or "NA").strip() or "NA"
        out.append("%s=%s" % (os.path.basename(k), v))
    return " ".join(out)


def our_procs(uid):
    """pid -> name for this user's processes named phold*"""
    out = {}
    try:
        names = os.listdir(PROC)
    except Exception:
        return out
    for p in names:
        if not p.isdigit():
            continue
        try:
            if os.stat(PROC + "/" + p).st_uid != uid:
                continue
        except Exception:
            continue
        c = (rd(PROC + "/" + p + "/comm") or "").strip()
        if c.startswith("phold"):
            out[p] = c
    return out


def stat_fields(path):
    """fields after the name: index 0 is field 3 (state)"""
    s = rd(path)
    if not s or ")" not in s:
        return None
    return s[s.rindex(")") + 2:].split()


def ident(p, name):
    """the I line, and whether it is complete (SLURM_PROCID read)"""
    env = {}
    for kv in (rdb(PROC + "/" + p + "/environ") or b"").split(b"\0"):
        k, _, v = kv.partition(b"=")
        if k in (b"SLURM_PROCID", b"SLURM_LOCALID", b"GLIBC_TUNABLES"):
            env[k.decode()] = v.decode(errors="replace")
    st = {}
    for line in (rd(PROC + "/" + p + "/status") or "").splitlines():
        k, _, v = line.partition(":")
        if k in ("THP_enabled", "Cpus_allowed_list", "Mems_allowed_list"):
            st[k] = v.strip()
    pol = {}
    for line in (rd(PROC + "/" + p + "/numa_maps") or "").splitlines():
        f = line.split()
        if len(f) > 1:
            pol[f[1]] = pol.get(f[1], 0) + 1
    return ("pid=%s name=%s procid=%s localid=%s tunables=%s thp_enabled=%s cpus=%s mems=%s policies=%s" % (
        p, name, env.get("SLURM_PROCID", "NA"), env.get("SLURM_LOCALID", "NA"), env.get("GLIBC_TUNABLES", "none"),
        st.get("THP_enabled", "NA"), st.get("Cpus_allowed_list", "NA"), st.get("Mems_allowed_list", "NA"),
        ",".join("%s:%d" % kv for kv in sorted(pol.items())) or "NA"), "SLURM_PROCID" in env and bool(pol))


def q_line(p):
    f = stat_fields(PROC + "/" + p + "/stat")
    if not f or len(f) < 22:
        return None
    return "pid=%s minflt=%s majflt=%s utime=%s stime=%s threads=%s rss=%s" % (p, f[7], f[9], f[11], f[12], f[17], f[21])


def s_line(p):
    """None if smaps_rollup cannot be read (the process has just exited)"""
    roll = rd(PROC + "/" + p + "/smaps_rollup")
    if roll is None:
        return None
    sm = {}
    for line in roll.splitlines():
        k, _, v = line.partition(":")
        if k in ("Rss", "Anonymous", "AnonHugePages"):
            sm[k] = v.split()[0] if v.split() else "NA"
    sc = {}
    for line in (rd(PROC + "/" + p + "/sched") or "").splitlines():
        k, _, v = line.partition(":")
        k = k.strip()
        if k in ("mm->numa_scan_seq", "total_numa_faults", "numa_pages_migrated"):
            sc[k] = v.strip()
    maps = rd(PROC + "/" + p + "/maps")
    nmap, heap = "NA", "NA"
    if maps is not None:
        ml = maps.splitlines()
        nmap = str(len(ml))
        for line in ml:
            if line.endswith("[heap]"):
                a, _, b = line.split()[0].partition("-")
                heap = str((int(b, 16) - int(a, 16)) // 1024)
    return "pid=%s rss_kB=%s anon_kB=%s anon_huge_kB=%s numa_scan_seq=%s numa_faults=%s numa_migrated=%s maps=%s heap_kB=%s" % (
        p, sm.get("Rss", "NA"), sm.get("Anonymous", "NA"), sm.get("AnonHugePages", "NA"),
        sc.get("mm->numa_scan_seq", "NA"), sc.get("total_numa_faults", "NA"), sc.get("numa_pages_migrated", "NA"), nmap, heap)


def r_line(p):
    out = []
    try:
        tids = sorted(os.listdir(PROC + "/" + p + "/task"), key=int)
    except Exception:
        return None
    for t in tids:
        f = stat_fields(PROC + "/" + p + "/task/" + t + "/stat")
        if f and len(f) > 36:
            out.append("%s:%s:%s:%s:%s" % (t, f[7], f[11], f[12], f[36]))
    return "pid=%s %s" % (p, " ".join(out))


def m_line(p, nn):
    """pages on each NUMA node (numa_maps' N<k>= fields); None if unreadable"""
    txt = rd(PROC + "/" + p + "/numa_maps")
    if txt is None:
        return None
    pages = [0] * nn
    for line in txt.splitlines():
        for tok in line.split()[2:]:
            if tok[:1] == "N" and "=" in tok:
                k, _, v = tok[1:].partition("=")
                if k.isdigit() and v.isdigit() and int(k) < nn:
                    pages[int(k)] += int(v)
    return "pid=%s pages=%s total=%d" % (p, ":".join(map(str, pages)), sum(pages))


def n_lines():
    free = {}
    for line in (rd(PROC + "/buddyinfo") or "").splitlines():
        f = line.replace(",", " ").split()
        # Node <n> zone <name> c0 ... c10
        if len(f) > 4 and f[0] == "Node" and f[3] == "Normal":
            free[f[1]] = ",".join(f[4:])
    out = []
    for n in sorted(free, key=int):
        mi = {}
        for line in (rd("%s/devices/system/node/node%s/meminfo" % (SYS, n)) or "").splitlines():
            f = line.split()
            if len(f) >= 4 and f[2].rstrip(":") in ("MemFree", "AnonHugePages"):
                mi[f[2].rstrip(":")] = f[3]
        out.append("node=%s free=%s memfree_kB=%s anon_huge_kB=%s" % (n, free[n], mi.get("MemFree", "NA"), mi.get("AnonHugePages", "NA")))
    return out


def ps_start():
    """ps in the background, so a slow ps never delays the 1-s readings; its
    output goes to an unlinked temporary file (a pipe read only at the end
    could fill and stop ps)"""
    try:
        out = tempfile.TemporaryFile()
        return subprocess.Popen(["ps", "-eo", "user:20,pid,pcpu,comm", "--sort=-pcpu", "--no-headers"],
                                stdout=out, stderr=subprocess.DEVNULL), out
    except Exception:
        return None


def ps_collect(ps, me):
    """the five busiest processes not <me>'s, once ps has finished; None while it runs"""
    proc, out = ps
    if proc.poll() is None:
        return None
    res = []
    try:
        out.seek(0)
        for line in out.read().decode(errors="replace").splitlines():
            f = line.split()
            if f and f[0] != me:
                res.append(" ".join(f))
                if len(res) == 5:
                    break
    finally:
        out.close()
    return res


def sample(outdir, until, me):
    h = host()
    path = os.path.join(outdir, h + ".txt")
    f = open(path, "a", buffering=1)
    w = lambda s: f.write(s + "\n")

    def stop(signum, frame):
        w("E %.3f stopped" % time.time())
        f.close()
        sys.exit(0)
    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)
    try:
        os.sched_setaffinity(0, {0})
        aff = "cpu0"
    except Exception as e:
        aff = "unpinned(%s)" % type(e).__name__
    try:
        aff += " allowed=%d" % len(os.sched_getaffinity(0))
    except Exception:
        pass
    port = ib_port()
    thp = lambda k: (rd(SYS + "/kernel/mm/transparent_hugepage/" + k) or "NA").strip()
    w("H %.3f host=%s kernel=%s numa_balancing=%s thp_enabled=[%s] thp_defrag=[%s] khugepaged_defrag=%s "
      "max_ptes_none=%s affinity=%s port=%s" % (
          time.time(), h, (rd(PROC + "/sys/kernel/osrelease") or "NA").strip(),
          (rd(PROC + "/sys/kernel/numa_balancing") or "NA").strip(), thp("enabled"), thp("defrag"),
          thp("khugepaged/defrag"), thp("khugepaged/max_ptes_none"), aff, port))
    uid = os.getuid()
    nn = len(glob.glob(SYS + "/devices/system/node/node[0-9]*")) or 8
    seen, tries = set(), {}
    ps, ps_t = None, 0.0
    t0 = time.time()
    i = 0
    while time.time() < until:
        t = time.time()
        cpu, blk = proc_stat()
        tlb, cal, mlx, res = interrupts()
        la = (rd(PROC + "/loadavg") or "NA NA NA").split()[:3]
        w("T %.3f %s cpu=%s blk=%s tlb=%s cal=%s mlx5=%s res=%s %s load=%s" % (
            t, ib_counters(port), cpu, blk, tlb, cal, mlx, res, vmstat(), ",".join(la)))
        procs = our_procs(uid)
        for p in sorted(procs, key=int):
            if p not in seen:  # an incomplete reading (just after exec) is retried for up to 3 s
                line, complete = ident(p, procs[p])
                tries[p] = tries.get(p, 0) + 1
                if complete or tries[p] >= 3:
                    seen.add(p)
                    w("I %.3f %s" % (time.time(), line))
            q = q_line(p)
            if q:
                w("Q %.3f %s" % (time.time(), q))
        if i % 5 == 0:
            for p in sorted(procs, key=int):
                s = s_line(p)
                if s:
                    w("S %.3f %s" % (time.time(), s))
                r = r_line(p)
                if r:
                    w("R %.3f %s" % (time.time(), r))
                m = m_line(p, nn)
                if m:
                    w("M %.3f %s" % (time.time(), m))
            for n in n_lines():
                w("N %.3f %s" % (time.time(), n))
            if ps is None:
                ps, ps_t = ps_start(), time.time()
        if ps is not None:
            done = ps_collect(ps, me)
            if done is not None:
                for p in done:
                    w("P %.3f %s" % (ps_t, p))
                ps = None
        i += 1
        nxt = t0 + i
        now = time.time()
        if nxt > now:
            time.sleep(nxt - now)
        else:  # behind: skip to the next whole period
            i = int(now - t0) + 1
            time.sleep(max(0.0, t0 + i - time.time()))
    w("E %.3f until" % time.time())
    f.close()


def kv(line):
    return dict(x.split("=", 1) for x in line.split() if "=" in x)


def check(sampdir, results, tunables=None):
    runs = []
    for line in open(results):
        if "engine=charades" in line:
            runs.append(kv(line))
    bad = 0
    for r in runs:
        arm, t0, t1 = r.get("arm"), float(r.get("start", 0)), float(r.get("end", 0)) + 2
        for h in r.get("nodes", "").split(","):
            ids, srows, mrows = {}, {}, {}
            for line in open(os.path.join(sampdir, h + ".txt")):
                f = line.split()
                if len(f) < 3 or f[0] not in ("I", "S", "M"):
                    continue
                t = float(f[1])
                if not t0 - 2 <= t <= t1:
                    continue
                d = kv(line)
                if f[0] == "I" and d.get("name") == "phold":
                    ids[d["pid"]] = d
                elif f[0] == "S" and d.get("anon_huge_kB", "NA").isdigit():
                    srows.setdefault(d["pid"], []).append(d)
                elif f[0] == "M" and d.get("total", "0").isdigit() and int(d.get("total", "0")) > 0:
                    mrows.setdefault(d["pid"], []).append(d)
            probs = []
            if len(ids) != 8:
                probs.append("%d phold processes, not 8" % len(ids))
            nos = [p for p in ids if p not in srows]
            if nos:
                probs.append("%d without an S line" % len(nos))
            want = (tunables or "").split(":")[0] if arm == "notrim" else "none"
            wrong = [p for p in ids if ids[p].get("tunables", "none").split(":")[0] != want]
            if wrong:
                probs.append("%d with tunables not %s" % (len(wrong), want))
            if arm in ("thpoff", "bindthp"):
                huge = [p for p in srows if p in ids and any(x.get("anon_huge_kB") != "0" for x in srows[p])]
                if huge:
                    probs.append("%d with AnonHugePages not 0" % len(huge))
            own = {}
            for p in ids:
                if p in mrows and ids[p].get("localid", "NA").isdigit():
                    pg = [int(x) for x in mrows[p][-1]["pages"].split(":")]
                    k = int(ids[p]["localid"])
                    own[p] = pg[k] / float(sum(pg)) if k < len(pg) and sum(pg) else 0.0
            if arm in ("bind", "bindthp"):
                nf = [p for p in srows if p in ids and any(x.get("numa_faults") != "0" for x in srows[p])]
                if nf:
                    probs.append("%d with NUMA-balancing faults" % len(nf))
                nom = [p for p in ids if p not in own]
                if nom:
                    probs.append("%d without an M line" % len(nom))
                far = [p for p in own if own[p] < 0.95]
                if far:
                    probs.append("%d with under 95%% of pages on their own node" % len(far))
            ahp = sorted(int(x["anon_huge_kB"]) for p in srows if p in ids for x in srows[p][-1:])
            ow = ",".join("%.2f" % own[p] for p in sorted(own, key=lambda p: int(ids[p].get("localid", 0)))) or "NA"
            print("check %s arm=%s node=%s processes=%d anon_huge_kB_last=%s own_node_share=%s: %s" % (
                r.get("tag"), arm, h, len(ids), ",".join(map(str, ahp)) or "NA", ow,
                "ok" if not probs else "FAIL (" + "; ".join(probs) + ")"))
            bad += bool(probs)
    return 1 if bad else 0


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--check":
        sys.exit(check(sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else None))
    sample(sys.argv[1], float(sys.argv[2]), sys.argv[3])
