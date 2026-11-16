module use /opt/apps/modulefiles >/dev/null 2>&1; module load gcc/13.2.0 cmake >/dev/null 2>&1
cd $WORK/acic-ab/acic-$1 || exit 1
make sssp_smp graph_convert CHARMC_SMP=$WORK/charm-pads-perf/bin/charmc HTRAM_DIR=$WORK/acic-ab/htram-$1 -j8 > build.log 2>&1; rc=$?
echo "acic-$1 build exit $rc; $(ls -la sssp_smp graph_convert 2>&1 | wc -l) outputs"; tail -3 build.log
