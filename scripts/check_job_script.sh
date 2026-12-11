#!/bin/bash
# check_job_script.sh: refuse job scripts and submit commands that choose or
# exclude compute nodes, before anything is submitted (MACHINES.md, "Rules").
#
# Usage: check_job_script.sh [--tacc|--step-nodelist] [--cmd "<submit command>"] [file ...]
#   Checks every line of each file, and the --cmd string, for these options
#   on lines that mention sbatch, srun, salloc or idev (including variables
#   such as SRUN_ARGS) and on #SBATCH lines:
#     -x, --exclude      exclude nodes        (forbidden everywhere)
#     -w, --nodelist     request named nodes  (forbidden everywhere, except:)
#     --export           only with --tacc: TACC's user guide forbids it
#   --step-nodelist (Anvil only; Ritvik approved it on 2026-12-11): allows
#     --nodelist on srun step lines inside a job, for steps that name nodes of
#     the job's own node list (stage C's side-by-side streams; srun --relative
#     does not place by position there). Still refused: --nodelist on any
#     sbatch, salloc, idev or #SBATCH line, -w, -x, --exclude. Not with --tacc.
#   Comment lines are checked too, so no script documents a forbidden command.
# Exit status: 0 if nothing was found, 1 otherwise (each finding is printed).
set -u
tacc=0; stepnl=0; cmds=(); files=()
while [ $# -gt 0 ]; do
  case $1 in
    --tacc) tacc=1 ;;
    --step-nodelist) stepnl=1 ;;
    --cmd) shift; cmds+=("${1:?--cmd needs a command}") ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) files+=("$1") ;;
  esac
  shift
done
[ ${#files[@]} -eq 0 ] && [ ${#cmds[@]} -eq 0 ] && { sed -n '2,20p' "$0"; exit 2; }
[ $tacc = 1 ] && [ $stepnl = 1 ] && { echo "--step-nodelist is for Anvil only, not with --tacc"; exit 2; }

launch='(sbatch|srun|salloc|idev|SBATCH)'
bad='(^|[[:space:]"'"'"'=(])(-x|-w|--exclude|--nodelist)([[:space:]=]|$)'
exp='(^|[[:space:]"'"'"'])--export([[:space:]=]|$)'
strict='(^|[[:space:]"'"'"'=(])(-x|-w|--exclude)([[:space:]=]|$)'   # never allowed
found=0 allowed=0
check_line() { # where text
  local where=$1 text=$2
  printf '%s\n' "$text" | grep -Eiq "$launch" || return 0
  if printf '%s\n' "$text" | grep -Eq "$bad"; then
    if [ $stepnl = 1 ] && ! printf '%s\n' "$text" | grep -Eq "$strict" && ! printf '%s\n' "$text" | grep -Eiq '(sbatch|salloc|idev)'; then
      allowed=$((allowed + 1))
    else
      echo "NODE CHOICE  $where: $text"; found=1
    fi
  fi
  if [ $tacc = 1 ] && printf '%s\n' "$text" | grep -Eq "$exp"; then
    echo "--export     $where: $text"; found=1
  fi
}
for c in "${cmds[@]+"${cmds[@]}"}"; do check_line "command" "$c"; done
for f in "${files[@]+"${files[@]}"}"; do
  [ -r "$f" ] || { echo "cannot read $f"; found=1; continue; }
  n=0
  while IFS= read -r line || [ -n "$line" ]; do
    n=$((n + 1)); check_line "$f:$n" "$line"
  done < "$f"
done
[ $stepnl = 1 ] && echo "check_job_script.sh: $allowed srun step lines with --nodelist allowed (--step-nodelist)"
[ $found = 0 ] && echo "check_job_script.sh: no node choice$([ $tacc = 1 ] && echo ' or --export') found"
exit $found
