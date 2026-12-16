"""Per-PE time, contribution reasons and PE 0's per-wave buckets for the level-4 runs of a128 and k128 (sections 330, 332, 333).
usage: python3 -I pe_buckets.py <job dir>
From pe_stats.csv (all PEs): exec share = sum exec_s / sum total_s; us/ev = exec_s / executed.
From gvt_rec_* in the first 8 node tarballs of each run (every 5th recorded wave, waves 10-95%):
reason shares, pick_us and contrib_us - pick_us.
From gvt_trace.csv (PE 0, waves 10-95%): mean asked, passed0, valid and completed buckets per wave."""
import sys, os, glob, tarfile, csv, io

job = sys.argv[1]
print("# a128 level-4 runs: pe_stats.csv (all PEs) and gvt_rec_* (first 8 node tarballs per run, every 5th recorded wave, waves 10-95%)")
print("# exec = sum exec_s / sum total_s; us/ev = exec_s / executed (rank 0 vs others); reasons: 0 at pickup idle, 1 held then idle,")
print("# 2 held then by count, 3 at pickup by count; pick and pick->contrib in us after the previous result, means over PEs and waves.")
print("# exec_s brackets all of execute_pass(): poll() (the GVT-result step at pickup), drains, events, idle flushes, cancel queue.")
print("# Script: pe_buckets.py (this directory).")
for n in ("n64", "n128"):
    for lay in ("8x7", "4x14"):
        for wl in ("g2000", "uni"):
            for red in ("nw", "ar", "nwk", "ark"):
                tdir = os.path.join(job, n, lay, "%s_%s_%s_T4_r1" % (wl, lay, red), "trace")
                tgzs = sorted(glob.glob(os.path.join(tdir, "*.tgz")))
                if not tgzs:
                    continue
                ex = tot = 0.0
                r0 = [0.0, 0]; ro = [0.0, 0]
                reasons = {}; pk = []; pc = []
                pst = [t for t in tgzs if "pe_stats.csv" in open(t[:-4] + ".lst").read().split()]
                for i, t in enumerate(tgzs[:8] + [x for x in pst if x not in tgzs[:8]]):
                    with tarfile.open(t) as tf:
                        names = tf.getnames()
                        if "pe_stats.csv" in names:
                            for row in csv.DictReader(io.TextIOWrapper(tf.extractfile("pe_stats.csv"))):
                                e = float(row["exec_s"]); ex += e; tot += float(row["total_s"])
                                k = int(row["executed"])
                                (r0 if row["rank"] == "0" else ro)[0] += e
                                (r0 if row["rank"] == "0" else ro)[1] += k
                        if t not in tgzs[:8]:
                            continue
                        for nm in names:
                            if not nm.startswith("gvt_rec_"):
                                continue
                            rows = list(csv.DictReader(io.TextIOWrapper(tf.extractfile(nm))))
                            m = len(rows)
                            for j in range(int(0.10 * m), int(0.95 * m), 5):
                                w = rows[j]
                                rs = int(w["reason"]); reasons[rs] = reasons.get(rs, 0) + 1
                                p = float(w["pick_us"]); c = float(w["contrib_us"])
                                pk.append(p); pc.append(c - p)
                s = sum(reasons.values()) or 1
                rtxt = " ".join("r%d:%.2f" % (k, reasons.get(k, 0) / s) for k in range(4))
                mean = lambda v: sum(v) / len(v) if v else float("nan")
                print("n=%-4s %-4s %-5s %s exec %.3f | rank0 us/ev %.3f others %.3f | %s | pick %.1f pick->contrib %.1f | %d PE-waves"
                      % (n[1:], lay, wl, red, ex / tot if tot else float("nan"),
                         1e6 * r0[0] / r0[1] if r0[1] else float("nan"),
                         1e6 * ro[0] / ro[1] if ro[1] else float("nan"),
                         rtxt, mean(pk), mean(pc), len(pk)))

print()
print("# PE 0's waves (gvt_trace.csv, waves 10-95%): asked = buckets this wave reports counts for (those the last wave left open;")
print("# --gvt-ask-ahead is off), passed0 = buckets PE 0 had passed, valid = buckets every PE had passed, completed = buckets this wave completed")
for n in ("n64", "n128"):
    for lay in ("8x7", "4x14"):
        for wl in ("g2000", "uni"):
            for red in ("nw", "ar", "nwk", "ark"):
                tdir = os.path.join(job, n, lay, "%s_%s_%s_T4_r1" % (wl, lay, red), "trace")
                lst = [x for x in sorted(glob.glob(os.path.join(tdir, "*.lst"))) if "gvt_trace.csv" in open(x).read().split()]
                if not lst:
                    continue
                with tarfile.open(lst[0][:-4] + ".tgz") as tf:
                    rows = list(csv.DictReader(io.TextIOWrapper(tf.extractfile("gvt_trace.csv"))))
                m = len(rows); R = rows[int(0.10 * m):int(0.95 * m)]
                f = lambda k: sum(float(r[k]) for r in R) / len(R)
                print("n=%-4s %-4s %-5s %s waves %5d asked %5.1f passed0 %5.1f valid %5.1f completed %5.2f completed/valid %.3f"
                      % (n[1:], lay, wl, red, m, f("asked"), f("passed0"), f("valid"), f("completed"), f("completed") / f("valid")))
