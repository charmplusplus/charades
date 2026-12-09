#!/bin/bash
#SBATCH -J pads27-buildC
#SBATCH -A csc710
#SBATCH -p batch
#SBATCH -q debug
#SBATCH -N 1
#SBATCH -t 00:30:00
#SBATCH -o /lustre/orion/csc710/proj-shared/rrao/pads27/logs/buildC_%j.out
# NOT YET VERIFIED. Stage C's Devastator binaries on Frontier (results section
# 297): phold-gauss and dragonfly at 8 processes x 7 workers per node for 1, 4,
# 8, 16, 32 and 64 nodes (2 nodes, p16w7, exists from stage A, job 6119842).
# Runs build_stageA.sh's deva step with these layouts and its own log; the
# source, GASNet and configure flags are stage A's.
# Usage (from the repository root): sbatch scripts/frontier/build_stageC.sh
set -u
export DEVA_LAYOUTS="8:7 32:7 64:7 128:7 256:7 512:7" DEVA_LOG=deva_buildC.log
exec bash /autofs/nccs-svm1_home2/$USER/charades/scripts/frontier/build_stageA.sh deva
