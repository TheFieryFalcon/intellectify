# Frontline Campaign: rules for players

{N_WORD} players ({ROSTER}) on a grid map. {TURNS} turns at most: Spring and Fall each year, ending in the Spring of year 18.
All players submit orders at the same time; then everything resolves at once.

## Map
- Regions are grid cells named column+row (a1, c3...). A region borders the cells directly left, right, above and below it. Diagonals do NOT border.
- `~` sea and `^` mountain cells are not regions. Mountains block. With the Navigation tech, regions on either side of a sea cell border each other.
- Cells show owner letter (or `.` for neutral), troops, `*` for a city, `#` fort, `h` home city. Example: `B7*h` = Bo's home city with 7 troops.
- Every neutral city is a **city-state**: starts with 12 troops, gains 2 each Fall (max 30). Whenever one falls, every other city-state gains 3 (max 30). If you attack it and it holds, next turn it strikes back: half its troops hit your weakest region next to it; if they win, that region turns neutral.

## Each turn
1. **Supply**: up to 3 questions. For each pick a tier 1-4 and whether it pays troops (t) or Insight (i). Pay if right: Tier 1 = 1, Tier 2 = 3, Tier 3 = 6, Tier 4 = 10. You are an average student: you get Tier 1 right 95% of the time, Tier 2 85%, Tier 3 70%, Tier 4 50%. Troops go to your reserve. (Questions are answered before your orders take effect, so `*` amounts below use what you earned.)
2. **Orders** (all optional):
   - `place c3 5` put 5 reserve troops on your region c3 (`place c3 *` = all free reserve). Placed troops hold there this turn: they can move, support or bombard from the next turn.
   - `move c3 d3 4` move 4 troops from c3 into a neighboring region; an attack if it isn't yours (`*` = all free troops there). Leaving a region empty keeps it yours unless someone moves in.
   - `support c3 d3 B 4` 4 troops in c3 add to player B's army in neighboring d3 (attacking or holding) without moving. Works for anyone, even without an alliance. Cut if c3 is attacked.
   - `tech Cavalry` research a tech with Insight (see techs below).
   - `fort c3`, `colony e2`, `bomb c3 d3 6`: need Star Forts, Colonies, Cannon.
   - `gift B 5` give up to 5 reserve troops to B.
   - `ally B 6 3 2` propose an alliance to B: 6 turns (0 = until ended), stake 3 troops each from reserve (yours leaves your reserve when you propose; the other player puts up as much as their reserve holds when they accept), Infamy 2 turns (0-6). They answer on their next turn. `accept B`, `decline B`, `end B` (end by agreement, stakes back), `break B` (break now).
3. **Battles**: the strongest force in a region wins (attackers plus supports vs holders plus supports). The winner loses as many troops as the next strongest force had (keeps at least 1); the others are destroyed. Equal strength: standoff, attackers go back unharmed. Two armies swapping across the same border fight on the border first.
4. **Fall** (every second turn): each city you hold pays 2 a year, +1 for every year held without a break, up to 5. It pays troops, or Insight if you've ordered `income insight` (switch back with `income troops`).

## Techs (Insight cost, needs)
Every tech anyone researches is announced to everyone when the turn resolves.
- Embassies 5: make alliances (both players need it; you can ally with anyone, anywhere on the map).
- Navigation 20: cross seas. Cavalry 25: move up to two regions a turn (first step through your own land).
- Printing Press 40: answers taken as troops also pay half their value in Insight. Unspent Insight is private (you see only your own). When a player with Printing Press reaches 60%, 75% and 90% of the Scientific Revolution's cost ({A60}, {A75} and {A90} of {SR}), everyone is told.
- Cannon 40: bombard: troops destroy a third of their number in a neighboring region (never take it).
- Star Forts 20 (needs Cannon): fort in a city for 10 troops; its holders count 1.5x.
- Colonies 20 (needs Navigation): found a city for 10 troops in a region of yours not bordering a city, max 3.
- Post Roads 20 (needs Cavalry): move any distance through your own land, then one region beyond.
- Scientific Revolution {SR} on this map (needs Printing Press): you WIN at the end of the next Fall if you still hold your home city{SR_EXTRA}. If your home city falls before then, it becomes a fallen science city: whoever then holds it at the end of two Falls in a row wins (you included, if you retake it){SEAT_EXTRA}. The board shows who holds it and their count.

## Alliances
Allies can't attack each other or support attacks on each other. Breaking one: your stake goes to the other player and you are Infamous for the agreed turns (can't ally; the betrayed player counts 1.2x against you, attacking or defending; on the turn of the break, whatever the Infamy, they count 1.5x against you; Infamy still running at the end costs 2 points a turn). When an alliance runs out, stakes come back. Allies still win alone.

## What you can see
Every region's troops and every player's reserve. Each of your cities lists its biggest threat: the most troops one rival could bring into it next turn (their troops that can reach it; reserve placed this turn can't move yet). `!!` marks a city that the threat already beats.

## Losing your home and going out
If your home city is taken, you lose half your unspent Insight. A player with no regions is out.

## Winning (first one wins)
On the same Fall, science counts before a fallen science city, and that before an outright win. If two players meet the science win together, the one with more cities wins, then the one with more correct answers.
- **Outright**: after a Fall, hold more than half of all cities AND at least two other players' home cities (with 3 players: both rival homes).
- **Science**: the Scientific Revolution, then hold your home city{SR_EXTRA} through the next Fall.
- **Fallen science city**: hold a fallen science city at the end of two Falls in a row{SEAT_EXTRA}.
- **Score** after turn 35: 3 points per city, 1 per other region.

## Talking
You can send private messages to any player, or to everyone. Messages arrive at the start of their next turn. Promises are not binding. Orders are secret; results are public.
