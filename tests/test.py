"""Charades correctness tests for Charm++ on Reconverse.

Every model configuration carries an expected-events value that the simulator
checks itself (it aborts on a mismatch), so a test passes when the run exits 0
and reports success. Each model configuration is run under every
synchronization configuration in test_configs/, at several PE counts, in one
process and across processes.

Usage: python3 test.py [--tier change|engine|full] [--quick] [--all]
                       [--no-build] [--launcher lcrun|srun|srun-plain] [--nodes N]
                       [--launch PxQ ...] [--timeout SECONDS] [--repeat N]
                       [--model NAME ...] [test_config ...]

Tiers (--tier; the whole matrix is ~3,250 runs and rarely needed):
  change  the named test_configs on the core model configs (CORE_MODEL_CFGS)
          at the core shapes (1 PE, 4 PEs, 2 processes x 2 PEs): a routine
          change, 1-3 minutes on the Mac.
  engine  (the default) every working test_config on the core model configs
          at the core shapes (~400 runs), then the named test_configs, if any,
          again --repeat times (default 20) at the multi-PE shapes on
          REPEAT_MODEL_CFGS (80 runs per named config): a change to a GVT,
          the scheduler, aggregation or the controller.
  full    every test_config on every model config at seven shapes: before
          merging a large branch or starting a paper's runs.

--model NAME (repeatable) runs only the named models (e.g. --model Dragonfly);
in the engine tier's repeat pass, a named model without REPEAT_MODEL_CFGS
entries repeats its core model configs.

Races in the optimistic engine and the GVT algorithms show up in a few percent
of runs or fewer, and repeats find them where breadth does not, so one pass
can miss them; --repeat N runs every case N times.
"""

import argparse
import glob
import os
import platform
import re
import signal
import subprocess
import sys
import time

test_dir = os.path.dirname(os.path.abspath(__file__))
src_dir = os.path.join(test_dir, '..', 'src')
model_dir = os.path.abspath(os.path.join(test_dir, '..', 'models'))

# Known to hang at more than one PE on every runtime (not Reconverse-specific):
# the CD GVT, and the phased GVT (issue #11). Run them with --all.
KNOWN_BROKEN = {'cd', 'phased'}

# The change and engine tiers run these model configs only. Every bug the
# full matrix has found showed up in one of them: PHOLD base (the engine),
# phases (the controller's phase changes), Imbalanced combo (load imbalance
# and the 24 B payload slot), Traffic base (sensitive to the order of
# equal-timestamp events; it found the non-strict comparator). The others
# differ mostly in size and end time. Dragonfly base and congested: three LP
# types, nine message types, a custom mapper, and (congested) the routers'
# waiting lists, whose reverse computation leans on commit handlers;
# gentime, the generation window used for weak scaling (--gen-time). Traffic
# trips: cars keep driving (--trip-radius), its form for weak scaling.
# VLSI base and span: copies of a netlist joined in a ring, on one group of
# LPs and spread over two (--span), in the balanced layout (--chunk); file:
# span in the file-order layout (--chunk=0).
CORE_MODEL_CFGS = {
  'Simple PHOLD': ['base', 'phases'],
  'Imbalanced PHOLD': ['combo'],
  'Traffic': ['base', 'trips'],
  'Dragonfly': ['base', 'congested', 'gentime'],
  'VLSI': ['base', 'span', 'file'],
}
# The engine tier's repeat pass looks for races, which need concurrency and
# depend on timing more than on the model: multi-PE shapes only, on PHOLD
# base and the imbalanced combo.
REPEAT_MODEL_CFGS = {
  'Simple PHOLD': ['base'],
  'Imbalanced PHOLD': ['combo'],
}


def config_value(name):
  """A variable from src/config.mk, which the model Makefiles also use."""
  with open(os.path.join(src_dir, 'config.mk')) as f:
    for line in f:
      key, _, value = line.partition('=')
      if key.strip() == name and value.strip():
        return value.strip()
  return None


def charm_dir():
  return config_value('CHARM_DIR') or sys.exit('CHARM_DIR not set in src/config.mk')


class Launch:
  """How to start a run: number of processes and total PEs."""
  def __init__(self, procs, pes):
    self.procs, self.pes = procs, pes
    self.name = str(pes) if procs == 1 else '%dx%d' % (procs, pes // procs)

  def command(self, exe, args, launcher):
    # CHARADES_RUN_ARGS: extra runtime or engine flags for every run, e.g.
    # "+mempool_remote_free --agg-input-buffer-mode=2"
    run = [exe, '+pe', str(self.pes)] + args + \
        os.environ.get('CHARADES_RUN_ARGS', '').split()
    if launcher.kind in ('srun', 'srun-plain'):
      # Even single-process runs: inside an allocation LCI reads the inherited
      # SLURM_NTASKS and would wait for peers that never start. One bad task
      # ends the step instead of leaving the others blocked. -c gives each
      # process a core per PE (by default a task gets one CPU, and all its PEs
      # would share it); -N spreads the processes over up to --nodes nodes.
      nodes = min(launcher.nodes, self.procs)
      # srun-plain (Frontier): no --mpi, because --mpi=pmi2 starts every task
      # as its own one-process job there; and a step on one node needs
      # --network=single_node_vni, or LCI's fi_domain fails (ENOSYS).
      mpi = ['--mpi=pmi2'] if launcher.kind == 'srun' else []
      vni = ['--network=single_node_vni'] \
          if launcher.kind == 'srun-plain' and nodes == 1 else []
      return ['srun'] + mpi + vni + ['--kill-on-bad-exit=1', '--wait=30',
              '-N', str(nodes), '-n', str(self.procs),
              '-c', str(self.pes // self.procs)] + run
    if self.procs == 1:
      return run
    return [launcher.lcrun, '-n', str(self.procs)] + run


class Launcher:
  def __init__(self, kind, charm, nodes=1):
    self.kind, self.nodes = kind, nodes
    self.lcrun = None
    if kind == 'lcrun':
      found = glob.glob(os.path.join(charm, '*', '_deps', 'lci-src', 'lcrun'))
      self.lcrun = found[0] if found else None


class Model:
  def __init__(self, name, root, exe, skip=()):
    self.name, self.root = name, os.path.join(model_dir, root)
    self.skip = set(skip)  # test_configs this model cannot run
    self.exe = os.path.join(self.root, exe)
    cfg_dir = os.path.join(self.root, 'test_configs')
    self.cfgs = sorted(os.path.join(cfg_dir, c) for c in os.listdir(cfg_dir)
                       if os.path.isfile(os.path.join(cfg_dir, c)))


MODELS = [
  Model('Simple PHOLD', 'phold/simple', 'phold'),
  Model('Imbalanced PHOLD', 'phold/imbalanced', 'phold'),
  Model('Example', 'example', 'example'),
  # Traffic's events carry their own cars, so its committed count depends on
  # the order of equal-timestamp events: it found the non-strict comparator
  # in CustomEventComparator (see event.C).
  Model('Traffic', 'traffic', 'traffic'),
  # A CODES-derived dragonfly network (routers, terminals, MPI processes);
  # its remote messages fit the 24 B htram payload slot
  Model('Dragonfly', 'dragonfly', 'dragonfly'),
  # Gate-level simulation of a netlist (ITC'99 .bench), copies joined in a
  # ring (RESULTS.md section 190); its events never tie at a gate in a way
  # that matters, by construction (pin changes at even times, evaluations at
  # odd ones)
  Model('VLSI', 'vlsi', 'vlsi'),
]


def main():
  parser = argparse.ArgumentParser(description='Run the Charades test matrix.')
  parser.add_argument('configs', nargs='*',
                      help='test_configs: those to run (change, full) or to '
                      'repeat after the full pass (engine); default all '
                      'working ones (full) or none (engine)')
  parser.add_argument('--tier', choices=['change', 'engine', 'full'],
                      default='engine',
                      help='how much to run (see the module docstring)')
  parser.add_argument('--quick', action='store_true',
                      help='only +pe 1, +pe 4 and 2 processes x 2 PEs')
  parser.add_argument('--all', action='store_true',
                      help='include the known-broken GVTs (cd, phased)')
  parser.add_argument('--no-build', action='store_true',
                      help='do not rebuild the models first')
  parser.add_argument('--launcher', choices=['lcrun', 'srun', 'srun-plain'],
                      default='lcrun',
                      help='multi-process launcher: lcrun (Mac), srun '
                      '(srun --mpi=pmi2: Stampede3, Anvil) or srun-plain '
                      '(srun without --mpi, and --network=single_node_vni '
                      'on one node: Frontier)')
  parser.add_argument('--nodes', type=int, default=1,
                      help='with srun: spread multi-process runs over up to '
                      'this many nodes')
  # Generous for Reconverse builds without the idle-progress-poll scheduler
  # fix, where each quiescence-detection GVT round costs ~11 ms with one PE
  # per process and the conservative long config takes ~70-80 s at 2x1 and
  # 4x1. With the fix the slowest run takes ~5 s.
  parser.add_argument('--launch', action='append', metavar='PxQ',
                      help='run only these shapes: P processes of Q PEs '
                      '(repeatable; e.g. --launch 4x4 --launch 1x8)')
  parser.add_argument('--repeat', type=int, default=None,
                      help='run every case this many times (finds races); '
                      'with --tier engine, the repeat pass over the named '
                      'test_configs (default 20)')
  parser.add_argument('--timeout', type=float, default=180.0,
                      help='seconds before a run counts as hung')
  parser.add_argument('--model', action='append', metavar='NAME',
                      help='run only this model (repeatable): ' +
                      ', '.join(m.name for m in MODELS))
  opts = parser.parse_args()

  models = MODELS
  repeat_cfgs = REPEAT_MODEL_CFGS
  if opts.model:
    unknown = set(opts.model) - set(m.name for m in MODELS)
    if unknown:
      sys.exit('Unknown models: ' + ', '.join(sorted(unknown)))
    models = [m for m in MODELS if m.name in opts.model]
    repeat_cfgs = {m.name: REPEAT_MODEL_CFGS.get(m.name) or
                   CORE_MODEL_CFGS.get(m.name, []) for m in models}

  charm = charm_dir()
  launcher = Launcher(opts.launcher, charm, opts.nodes)
  env = dict(os.environ)
  libvar = 'DYLD_LIBRARY_PATH' if platform.system() == 'Darwin' \
      else 'LD_LIBRARY_PATH'
  env[libvar] = os.path.join(charm, 'lib') + \
      (':' + env[libvar] if env.get(libvar) else '')

  cfg_path = os.path.join(test_dir, 'test_configs')
  all_names = sorted(os.listdir(cfg_path))
  unknown = set(opts.configs) - set(all_names)
  if unknown:
    sys.exit('Unknown test configs: ' + ', '.join(sorted(unknown)))
  if opts.tier == 'change' and not opts.configs:
    sys.exit('--tier change runs the test_configs you name; name at least one')
  working = all_names if opts.all else \
      [n for n in all_names if n not in KNOWN_BROKEN]
  named = [n for n in all_names if n in opts.configs]
  # The agg_* configs send events through htram, which is built in only when
  # src/config.mk sets HTRAM_DIR (see src/htram.mk)
  if not config_value('HTRAM_DIR'):
    skipped = sorted({n for n in working + named if n.startswith('agg_')})
    if skipped:
      print('HTRAM_DIR not set in src/config.mk; skipping ' + ', '.join(skipped))
    working = [n for n in working if not n.startswith('agg_')]
    named = [n for n in named if not n.startswith('agg_')]

  if opts.tier == 'full':
    launches = [Launch(1, 1), Launch(1, 2), Launch(1, 3), Launch(1, 4),
                Launch(2, 2), Launch(2, 4), Launch(4, 4)]
  else:
    launches = [Launch(1, 1), Launch(1, 4), Launch(2, 4)]
  if opts.quick:
    launches = [Launch(1, 1), Launch(1, 4), Launch(2, 4)]
  if opts.launch:
    launches = []
    for shape in opts.launch:
      p, _, q = shape.partition('x')
      if not (p.isdigit() and q.isdigit()):
        sys.exit('--launch takes PxQ (processes x PEs per process), not ' + shape)
      launches.append(Launch(int(p), int(p) * int(q)))
  if opts.launcher == 'lcrun' and launcher.lcrun is None:
    print('lcrun not found under %s; skipping multi-process runs' % charm)
    launches = [l for l in launches if l.procs == 1]

  if not opts.no_build:
    for m in models:
      subprocess.run(['make', '-s', '-C', m.root], check=True)

  # Passes of (test_configs, repeats, model configs, shapes): full and change
  # run what was named (or, for full, everything) at --repeat; engine runs
  # everything once, then repeats what was named where races can show
  if opts.tier == 'full':
    passes = [(named or working, opts.repeat or 1, None, launches)]
  elif opts.tier == 'change':
    passes = [(named, opts.repeat or 1, CORE_MODEL_CFGS, launches)]
  else:
    passes = [(working, 1, CORE_MODEL_CFGS, launches)]
    if named:
      passes.append((named, opts.repeat or 20, repeat_cfgs,
                     [l for l in launches if l.pes > 1] or launches))

  results = []
  for names, repeat, model_cfgs, shapes in passes:
    for m in models:
      mcfgs = m.cfgs
      if model_cfgs is not None:
        keep = model_cfgs.get(m.name, [])
        mcfgs = [c for c in m.cfgs if os.path.basename(c) in keep]
      for mcfg in mcfgs:
        for name in names:
          if name in m.skip:
            continue
          tcfg = os.path.join(cfg_path, name)
          for launch in shapes:
            # The sequential scheduler only runs on one PE.
            if name == 'sequential' and launch.pes > 1:
              continue
            for rep in range(repeat):
              results.append(run(m, mcfg, name, tcfg, launch, launcher, env,
                                 opts.timeout, rep if repeat > 1 else None))

  passed = sum(r == 'pass' for r in results)
  failed = sum(r == 'fail' for r in results)
  hung = sum(r == 'timeout' for r in results)
  print('================')
  print('Passed:    %d/%d' % (passed, len(results)))
  print('Failed:    %d/%d' % (failed, len(results)))
  print('Timed out: %d/%d' % (hung, len(results)))
  sys.exit(0 if passed == len(results) else 1)


def run(model, mcfg, name, tcfg, launch, launcher, env, timeout, rep=None):
  outdir = os.path.join(test_dir, 'test_output',
                        os.path.relpath(model.root, model_dir),
                        os.path.basename(mcfg), name, launch.name)
  if rep is not None:
    outdir = os.path.join(outdir, str(rep))
  os.makedirs(outdir, exist_ok=True)
  out_path = os.path.join(outdir, 'test.out')
  cmd = launch.command(model.exe, [mcfg, tcfg], launcher)
  label = '%-17s %-8s %-19s %-5s' % (model.name, os.path.basename(mcfg),
                                    name, launch.name)
  if rep is not None:
    label += ' #%-3d' % rep
  start = time.time()
  with open(out_path, 'w') as out:
    # Own process group, so a hung multi-process run's ranks die with the
    # launcher instead of lingering and skewing later runs.
    proc = subprocess.Popen(cmd, stdout=out, stderr=subprocess.STDOUT,
                            cwd=outdir, env=env, start_new_session=True)
    try:
      rc = proc.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
      # TERM first: a SIGKILLed srun cannot deregister its step, which then
      # holds the nodes and blocks every later srun in the allocation.
      os.killpg(proc.pid, signal.SIGTERM)
      try:
        proc.wait(timeout=30)
      except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGKILL)
        proc.wait()
      rc = None
  elapsed = time.time() - start
  with open(out_path) as out:
    text = out.read()
  ok = 'Simulation Executed Successfully!' in text
  note = ''
  if launcher.kind != 'lcrun':
    # A launch whose processes never joined runs N one-process copies, each
    # printing this line with "1 process" and each passing on its own
    starts = re.findall(r'Starting Reconverse with (\d+) process', text)
    if starts != [str(launch.procs)]:
      ok = False
      note = '  (process-count line: %s, expected one with %d)' % (
          ', '.join(starts) or 'none', launch.procs)
  if rc is None:
    status = 'timeout'
  elif rc == 0 and ok:
    status = 'pass'
  else:
    status = 'fail'
  print('%s %-7s %6.2fs%s%s' % (label, status.upper(), elapsed,
                                '' if status == 'pass' else '  ' + out_path,
                                note))
  return status


if __name__ == '__main__':
  main()
