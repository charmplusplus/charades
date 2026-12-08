#!/bin/bash
# Clone the pinned sources for stage A into /ccs/proj/csc710/$USER/pads27
# (MACHINES.md, sections 4 and 7.2: builds in the project home area). Clones
# and one download only: run it on a Frontier login node. Run once; it stops
# if the folder exists.
set -e
P=/ccs/proj/csc710/$USER/pads27
[ -e $P/charm-pads ] && { echo "$P/charm-pads exists: not cloning over it"; exit 1; }
mkdir -p $P/logs $P/downloads && cd $P
git clone -q https://github.com/charmplusplus/charm charm-pads
( cd charm-pads && git checkout -q 9d6a55780 && git submodule update -q --init contrib/reconverse \
  && cd contrib/reconverse && git fetch -q origin pads27-runtime && git checkout -q 75719d5 )
git clone -q https://github.com/ritvikrao/lci lci-pads27 && git -C lci-pads27 checkout -q 82ff447
git clone -q https://github.com/UIUC-PPL/htram htram && git -C htram checkout -q 978e065
git clone -q https://github.com/charmplusplus/charades charades-r6 && git -C charades-r6 checkout -q 9f7480a
git clone -q -b pads27 https://github.com/ritvikrao/devastator devastator-src
git clone -q -b pads27 https://github.com/ritvikrao/ROSS ROSS
( cd downloads && curl -sSfLO https://gasnet.lbl.gov/EX/GASNet-2025.8.0.tar.gz )
for d in charm-pads charm-pads/contrib/reconverse lci-pads27 htram charades-r6 devastator-src ROSS; do
  printf '%-32s %s\n' $d "$(git -C $d log --oneline -1 | cut -c1-70)"
done
