#!/bin/bash
# wait.sh <game folder> <letter>: check and submit the player's draft, then wait for the turn to resolve and print their new view
A=$(cd "$(dirname "$0")" && pwd); G=$(cd "$1" && pwd); P=$G/players; L=$2
grep -q "YOU ARE OUT OF THE GAME\|THE GAME IS OVER" "$P/${L}_view.txt" 2>/dev/null && { cat "$P/${L}_view.txt"; exit 0; }
python3 "$A/submit.py" "$G" "$L" || exit 0
for i in $(seq 1 27); do [ -f "$P/${L}_reply.json" ] || break; sleep 4; done
if [ -f "$P/${L}_reply.json" ]; then echo "STILL WAITING: run this script again"; exit 0; fi
sleep 1; cat "$P/${L}_view.txt"
