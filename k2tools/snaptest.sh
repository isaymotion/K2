#!/usr/bin/env bash
# Tests a SNAPSHOT of the app, so the app can be edited meanwhile. Runs the suite in two halves at the same time (fulltest; e2e group), each with its own server.
# Usage: bash snaptest.sh   -> logs /tmp/k2snapA.log and /tmp/k2snapB.log; finished when both contain DONE.
S=/home/claude/k2snap; T=/home/claude/k2snaptools; rm -rf $S $T; mkdir -p $S $T
(cd /home/claude/k2 && tar --exclude=.git -cf - .) | tar -xf - -C $S
cp -r /home/claude/k2tools/tools/. $T/
sed -i "s#APP = '/home/claude/k2'#APP = '$S'#" $T/k2common.py
sed -i "s#^APP=/home/claude/k2\$#APP=$S#; s#LOG=/tmp/k2tests#LOG=\${K2LOG:-/tmp/k2tests}#" $T/run-all.sh
sed 's/^for s in e2e .*$//' $T/run-all.sh > $T/runA.sh
sed '/^step validate/d;/^step srcs/d;/^step fulltest/d' $T/run-all.sh > $T/runB.sh
cd $T; export K2DIR=$S
(K2PORT=8141 K2LOG=/tmp/k2testsA nohup bash runA.sh > /tmp/k2snapA.log 2>&1; echo DONE >> /tmp/k2snapA.log) &
(K2PORT=8142 K2LOG=/tmp/k2testsB nohup bash runB.sh > /tmp/k2snapB.log 2>&1; echo DONE >> /tmp/k2snapB.log) &
disown -a; echo started
