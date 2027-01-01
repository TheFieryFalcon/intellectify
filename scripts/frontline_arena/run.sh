#!/bin/bash
# run.sh <game folder>: resolve turns as soon as every player still in has replied, until the game ends.
# Writes a compact log to <game folder>/log.txt, ending in DONE. TURN_TIMEOUT (seconds, default 3600) caps the wait for one turn.
A=$(cd "$(dirname "$0")" && pwd); G=$(cd "$1" && pwd); LIMIT=${TURN_TIMEOUT:-3600}
over() { python3 -c "import json,sys; sys.exit(0 if json.load(open('$G/game.json'))['over'] else 1)"; }
letters=$(python3 -c "import json; print(' '.join(p['letter'] for p in json.load(open('$G/game.json'))['players']))")
all_in() { for L in $letters; do [ -f "$G/players/${L}_reply.json" ] || return 1; done; }
while ! over; do
  waited=0
  until all_in; do
    sleep 2; waited=$((waited + 2))
    if [ $waited -ge $LIMIT ]; then echo "TIMED OUT waiting for replies" >> "$G/log.txt"; exit 1; fi
  done
  sleep 2
  python3 "$A/gm.py" resolve "$G" >> "$G/log.txt" 2>&1 || { echo "RESOLVE FAILED" >> "$G/log.txt"; exit 1; }
done
echo "DONE" >> "$G/log.txt"
