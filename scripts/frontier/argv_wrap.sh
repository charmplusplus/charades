#!/bin/bash
# Launch wrapper for ctl_sweep.sh's BIN_WRAP (results section 330): task 0
# prints the command line it runs into the run's log ("ARGV: ..."), then every
# task runs it unchanged. Charades prints nothing when --gvt-wave-allreduce is
# on, so this line is what shows the flag reached the run.
[ "${SLURM_PROCID:-0}" = 0 ] && echo "ARGV: $*"
exec "$@"
