#!/usr/bin/env bash
# Runs every K2 check; one PASS/FAIL line per step. Starts and stops its own server on K2PORT (default 8131).
export K2PORT="${K2PORT:-8131}"
APP=/home/claude/k2
T="$(cd "$(dirname "$0")" && pwd)"
LOG=/tmp/k2tests; mkdir -p "$LOG"
if curl -s -o /dev/null --noproxy localhost "http://localhost:$K2PORT/"; then
  echo "FAIL server: port $K2PORT is already in use"; exit 1
fi
python3 -m http.server "$K2PORT" -d "$APP" >"$LOG/http.log" 2>&1 &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null' EXIT
for i in $(seq 50); do curl -s -o /dev/null --noproxy localhost "http://localhost:$K2PORT/" && break; python3 -c 'import time; time.sleep(0.2)'; done
rc=0
step() { # name, command...
  local name="$1"; shift
  if "$@" >"$LOG/$name.log" 2>&1; then echo "PASS $name"; else echo "FAIL $name (see $LOG/$name.log)"; rc=1; fi
}
step validate-learning bash -c "cd $APP && node tools/validate-learning.js --strict"
step srcs-check node "$T/srcs-check.js"
step fulltest python3 "$T/fulltest.py"
for s in e2e e2e_weak e2e_tools e2e_conf e2e_boards; do step "$s" python3 "$T/learn/$s.py"; done
exit $rc
