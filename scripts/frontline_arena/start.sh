#!/bin/bash
# start.sh <game folder> <letter> [choice]: pick a slot or a start, then wait for the player's next pick or for turn 1
A=$(cd "$(dirname "$0")" && pwd); G=$(cd "$1" && pwd); L=$2; C=$3
for i in $(seq 1 50); do
  OUT=$(python3 "$A/start.py" "$G" "$L" $C); R=$?
  [ $R -eq 3 ] || { echo "$OUT"; exit 0; }
  echo "$OUT" | grep "^You picked"
  C=""; sleep 2
done
echo "STILL WAITING: run this script again without a choice"
