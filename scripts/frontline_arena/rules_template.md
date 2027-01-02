# Frontline Campaign: rules for players

{N_WORD} players ({ROSTER}) on {MAP_KIND}. {TURNS} turns at most: Spring and Fall each year, ending in the Spring of year 18.
All players submit orders at the same time; then everything resolves at once.

## Map
{MAP_RULES}
- Cells show owner letter (or `.` for neutral), troops, `*` for a city, `#` fort, `h` home city. Example: `B7*h` = Bo's home city with 7 troops.
- Every neutral city is a **city-state**: starts with 12 troops, gains 2 each Fall (max 30). Whenever one falls, every other city-state gains 3 (max 30). If you attack it and it holds, next turn it strikes back: half its troops hit your weakest region next to it; if they win, that region turns neutral.

## Before turn 1
Everyone rolls a number from 1 to 100, and ties roll again. From the highest roll down, each player picks a **slot**: 1 picks their start first, 2 second, and so on. Then everyone picks a start in slot order, seeing who took what. Picking early gets the start you want; picking late lets you see where everyone else is. Each start is a home city with 3 troops. Starts nobody picks become city-states.

## Each turn
1. **Supply**: one question. Pick a tier 1-4 and whether it pays troops (t) or Insight (i). Full pay: Tier 1 = 3, Tier 2 = 9, Tier 3 = 18, Tier 4 = 30. Your luck is rolled twice, and each roll that's right pays half. You are an average student: each roll is right 95% of the time at Tier 1, 85% at Tier 2, 70% at Tier 3, and 50% at Tier 4. Choose as a real student would: a lower tier when a miss would hurt (a city under threat, or one answer short of a tech) and after a wrong answer. Troops go to your reserve. (Questions are answered before your orders take effect, so `*` amounts below use what you earned.)
2. **Orders** (all optional):
   - `place {R1} 5` put 5 reserve troops on your region {R1} (`place {R1} *` = all free reserve). Placed troops hold there this turn: they can move, support or bombard from the next turn.
   - `move {R1} {R2} 4` move 4 troops from {R1} into a neighboring region; an attack if it isn't yours (`*` = all free troops there). Leaving a region empty keeps it yours unless someone moves in.
   - `support {R1} {R2} B 4` 4 troops in {R1} add to player B's army in neighboring {R2} (attacking or holding) without moving. Works for anyone, even without an alliance. Cut if {R1} is attacked.
   - `tech Cavalry` research a tech with Insight (see techs below).
   - `fort {R1}`, `colony {R3}`, `bomb {R1} {R2} 6`: need Star Forts, Colonies, Cannon.
   - `gift B 5` give up to 5 reserve troops to B.
   - `ally B 6 3 2` propose an alliance to B: 6 turns (0 = until ended), stake 3 troops each from reserve (yours leaves your reserve when you propose; the other player puts up the same when they accept, and can't accept with less free), Infamy 2 turns (0-6). They answer on their next turn. `accept B`, `decline B`, `end B` (end by agreement, stakes back), `break B` (break now).
3. **Battles**: the strongest force in a region wins (attackers plus supports vs holders plus supports). The winner loses as many troops as the next strongest force had (keeps at least 1); the others are destroyed. Equal strength: standoff, attackers go back unharmed. Two armies swapping across the same border fight on the border first.
4. **Fall** (every second turn): each city you hold pays 2 a year, +1 for every year held without a break, up to 5. It pays troops, or Insight if you've ordered `income insight` (switch back with `income troops`).

## Techs (Insight cost, needs)
Every tech anyone researches is announced to everyone when the turn resolves.
- Embassies 5: make alliances (both players need it; you can ally with anyone, anywhere on the map).
- Navigation 20: cross seas. Cavalry 25: move up to two regions a turn (first step through your own land).
- Printing Press 40: answers taken as troops also pay half their value in Insight. Unspent Insight is private (you see only your own). When a player with Printing Press reaches 60% and 80% of the Scientific Revolution's cost ({A60} and {A80} of {SR}), everyone is told.
- Cannon 40: bombard: troops destroy a third of their number in a neighboring region (never take it).
- Star Forts 20 (needs Cannon): fort in a city for 10 troops; its holders count 1.5x.
- Colonies 20 (needs Navigation): found a city for 10 troops in a region of yours not bordering a city, max 3.
- Post Roads 20 (needs Cavalry): move any distance through your own land, then one region beyond.
- Scientific Revolution {SR} on this map (needs Printing Press): you WIN at the end of the next Fall if you still hold your home city{SR_EXTRA}. If your home city falls before then, it becomes a fallen science city: whoever then holds it at the end of two Falls in a row wins (you included, if you retake it){SEAT_EXTRA}. The board shows who holds it and their count.

## Alliances
Allies can't attack each other or support attacks on each other. Breaking one: your stake goes to the other player and you are Infamous for the agreed turns (can't ally; the betrayed player counts 1.2x against you, attacking or defending; on the turn of the break, whatever the Infamy, they count 1.5x against you; Infamy still running at the end costs 10 points a turn). When an alliance runs out, stakes come back. Allies still win alone.

## What you can see
Every region's troops and every player's reserve. Each of your cities lists its biggest threat: the most troops one rival could bring into it next turn (their troops that can reach it; reserve placed this turn can't move yet). `!!` marks a city that the threat already beats.

## Losing your home and going out
If your home city is taken, you lose half your unspent Insight. A player with no regions is out.

## Winning (first one wins)
On the same Fall, a player's own Scientific Revolution counts first, then an outright win, then a fallen science city. If two players meet the science win together, the one with more cities wins, then the one with more correct answers.
- **Outright**: after a Fall, hold more than half of all cities AND at least two other players' home cities (with 3 players: both rival homes).
- **Science**: the Scientific Revolution, then hold your home city{SR_EXTRA} through the next Fall.
- **Fallen science city**: hold a fallen science city at the end of two Falls in a row{SEAT_EXTRA}.
- **Score** after turn 35: 15 points per city, 5 per other region.

## Talking
You can send private messages to any player, or to everyone. Messages arrive at the start of their next turn. Promises are not binding. Orders are secret; results are public.
{BORDERS}