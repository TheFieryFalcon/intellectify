# Change of State: Screens and Player Experience

Status: **rules** (`packages/game`), **manual, and the three maps (§5.6–5.8) built; laptop screens built with a sample game, in review (§16)**. The rules are in [`SPEC.md`](SPEC.md) §15.2–15.4b. This file covers what players see and do in **Campaign**. Live keeps its rules there; its screens aren't designed yet.

## 1. Name

**Change of State**, formerly Frontline. In science it's melting, freezing, and boiling. Here it's states changing hands, and allies changing sides.

- In text: "Change of State". In tight spaces (phone header, Elo lists): the same name on two lines, never an acronym.
- Modes: **Campaign** and **Live**.

## 2. Principles

1. **The map is the game.** It stays in view whenever the screen has room. Chat, techs, and alliances sit beside it or over part of it.
2. **Laptop first.** The phone version has every feature, arranged for one hand.
3. **Mistakes should be about people, not the interface.** In 5 of 22 test games a rival's win might have been stopped by a better-placed order; the causes included orders that didn't fit together and orders that couldn't work. Order suggestions (§8.3), order checks (§7.4), and win warnings (§10.2) exist for this.
4. **Secrets stay secret.** The interface never hints at what someone is planning, read, or changed.
5. **Clean and abstract.** The site's own style (§16.1 of the spec): flat color, Inter and STIX, no textures, no sound.
6. **Copy** follows SPEC §16.1: labels and numbers, errors and labels as one phrase with no full stop. Tips (§12.2) and the manual use full sentences.

## 3. Where it lives

| Address | What |
|---|---|
| `/games` | Your games, **New game**, **Join with a code** |
| `/games/join/<code>` | Invite link, opens the lobby |
| `/games/<id>` | Lobby, line-up, game, or result, whichever the game is at |
| `/manual`, `/manual/<article>` | The manual (§12), public |

- **Header:** a **Games** link, with a count badge of games where it's your turn.
- **Course map:** a **Your turn** tile beside the daily problem, only while a game is waiting on you.
- **Games list:** one row per game: the players' names, turn (**Turn 8 of 35**), your place, and a status: **Your turn**, **Waiting for Cal**, **Lobby**, or **Finished**. Games waiting on you come first, and finished games are under their own tab.
- **Accounts:** playing needs a signed-in account. A signed-out or anonymous visitor who opens an invite signs in or signs up, then lands in the lobby.

### 3.1 Notifications

On the site only: no push and no email.

| Event | Where it shows |
|---|---|
| Your turn | Header badge, course map tile, browser tab title |
| Message | Dot on the thread's tab, and a toast if you're in the game |
| Alliance offer, or a request to end one | A card at the top of Players that stays until answered, and a toast if you're in the game |
| Missed turn | A toast on any page (§9.3) |

Toasts never cover the map's center, and none shows over an open question.

## 4. Lobby and start

Everyone starts together, then plays at their own pace.

### 4.1 Lobby

The host shares a link or a 6-character code. 3 to 7 people. Settings are the host's, and everyone sees them change:

| Setting | Options | Default |
|---|---|---|
| **Mode** | Campaign, Live (once Live is built) | Campaign |
| **Map** | Strait (3–4 players), Crossroads (4–6), Continents (6–7) | The smallest with room for everyone |
| **Questions** | Course, then the whole course, units, or sections. One scope for the table. Changing the course keeps the units ticked, and each course's sections are as they were left | The host's default course |
| **Battle forecasts** | On, Off (§7.3) | On |

- **The map** is drawn, with its players, regions, cities, and Scientific Revolution cost listed under it. The host can pick one before there are enough players for it, and the lobby says how many more it needs. Maps too small for everyone can't be picked, and when one more joins than the picked map holds, the next with room takes over.
- **Question supply.** A full game can use 35 questions a player: 105 for three, 245 for seven. One section has 22 to 331 usable questions, a unit 184 to 887 (January 2027). The lobby shows how many the scope has at each tier (**Tier 4: 70**) and, when the total is below what a full game needs, **Too few questions for a full game**. The game can still start.
- **Color:** each player picks one of seven, first come. Changing it is free until the start.
- **Ready:** each player presses **Ready**. Changing a setting clears everyone's Ready. Closing the page clears your own. The game starts when there are enough players for the map and all are ready.

### 4.2 Line-up

Plays for everyone at once when the last player is ready, about 10 seconds.

- **One card a player,** side by side across the whole screen (on phones, a stack). Cards come in one at a time, each with its owner's **entrance**, then hold together.
- **On the card:** a full-height block in the player's color, drawn over with their **line-up banner**, with their display name in its frame, **level**, equipped **title**, and **rating** with its tier (SPEC §15.7, with "?" while provisional). Their profile picture sits above the name.
- **Level, rating, and title each show their tier in their own way.** All three use the site's tier materials (SPEC §12.4), with a 1px dark edge so they read on any player's color. Names and levels are bold, in light fills that vary only a little within a letter, so they read at a glance. The banner, the picture, and the rest of the card are never covered or changed.
  - **Level** fills the letters of the name and the level. Every name is the same size.
  - **Rating** is its tier's name and the number ("Expert 1688"), the size of the level, in white that deepens into the material's color at the foot of the letters.
  - **Title** is in italics, in its rarity's color, beside its gem. Solarium titles have light passing over them, and Antimatter titles run through the spectrum. Axiom titles are ink small caps with ∈, as on profiles.
  - **Only on these cards.** Everywhere else in the game, such as the result table (§10.3), levels, ratings, and titles are plain text.

| Level tier | The name's and level's letters |
|---|---|
| Basic | Plain |
| Bronze, Silver, Gold, Platinum | Two-tone metal, still |
| Diamond, Ruby, Tanzanite | Cut facets, with a band of light passing every few seconds |
| Vibranium | Metal with light rippling through it |
| Solarium | Heat rising through the letters |
| Antimatter | White, with a moving iridescent rim |

- **Nothing else.** No ranks, records, or showcase cards.
- **Styling your card:** banner, entrance, frame, title, and picture, from **Edit** on your own profile or in the Shop's Wardrobe (§11), with a live preview of the whole card.
- **Afterward** it can be opened again from Players. Reduced motion shows every card at once, with nothing moving.

### 4.3 Starts

The map appears with the starts marked.

1. **Roll.** Each player presses **Roll** and gets a number from 1 to 100.
   - **The animation:** the number spins, slows, and lands, in about 1.5 seconds. Everyone sees every roll land, their own included, beside that player's name. A roll made before the page opened is just shown.
   - **Order:** once everyone has rolled, the names move into order, highest first.
   - **Ties:** once their rolls have landed, tied players are marked **Tied** and each press **Roll again**. Only the new number spins, beside the first, which stays put crossed out (**64**, then **31**). Only the tie is settled by it, so nobody moves past a player who beat them.
   - **Time:** 15 seconds to press, then it rolls by itself.
   - **Fair:** the Worker draws the number when the button is pressed and saves it, so reloading the page can't change it. Reduced motion shows the number at once.
2. **Slots.** From the highest roll down, each player picks when they'll choose their start: **1st**, **2nd**, and so on to **Last**. 15 seconds each. Picking early gets the start you want, and picking late shows you where everyone else is.
3. **Starts.** In slot order, each player picks a start, seeing who took what. 30 seconds each. Selecting a start shows its city-states within two regions, its neighbors, and its nearest rival start.

The order runs along the top: every slot, which turns into a block of its player's color once it's taken. Anyone still to roll sees **Roll**. Whoever's pick it is sees **Pick your slot** or **Pick your start**, and the others see **Bo is picking a slot**.

At zero, or if someone has left the page, the first free slot is taken, or the first free start in the map's list. When only one choice is left, it's made at once. Then turn 1 opens, and nobody has to stay. That's about 3 minutes at most for four players, and 5 for seven, plus 15 seconds for a tie.

## 5. The map

### 5.1 Geography

- **Invented geography with real names.** Each region is one **hexagon tile**, and the map's shape is irregular: ragged coasts, bays, islands, and narrow crossings, never a full grid. Mountains are tiles nobody can enter, and seas and lakes are where there are no tiles. Flat color throughout. Where a place lies on the map says nothing about where it was.
- **Cities have city names, and other regions have region names:** Ur, Baghdad, and Florence are cities, and Sumer, Persia, and Tuscany aren't. All were hubs of thought by the Enlightenment. A region that becomes a colony takes a city name from then on: Sicily becomes Syracuse. History and old messages keep the name it had at the time, and finding either name finds the region.
- **Names** come from the lists in Appendix A. On one map, no two names share their first three letters, colony names included, and none is longer than 14 characters, so chat can find them and labels fit. Names should be easy to say.
- **Borders show who touches whom.** Two regions border each other when their tiles share a side, so a region has at most six neighbors. Hexagons never meet only at a point, so adjacency is never in doubt. Sea crossings (Navigation) are dotted lines, drawn once you have the tech or when you turn them on, and clear of the troops at both ends. None lands on a start, so a home is never taken by sea without a turn's warning. They're always drawn in the lobby and while picking starts, and a region's card lists what it reaches **By sea**.
- **Lands across the sea:** a map may have lands that only Navigation reaches (§5.8). With as many players as the map takes, every start can still reach another by land, whichever are left over, so nobody is alone at first.
- **Size:** every region fits its number and name inside it when the whole map fits a 1280 × 720 laptop window. Names are sized for that view, about 10 pixels on every map and never under 7, and the lobby's small preview leaves them out.

### 5.2 What a region shows

| Element | How |
|---|---|
| Owner | The whole tile in their color, with the same thin gap around every tile. Neutral regions are gray, and the sea is the background. Mountains are small and faint |
| Troops | A white number. City-states have a black one, and an empty region shows nothing |
| City | A small white shape under the troops. Each color has its own fixed **shape**: circle, square, diamond, pentagon, shield, triangle, octagon (no hexagon, which would be lost on the tiles). City-states have a black ring. A **city style** (§11) replaces the shape |
| Home city | The city inside a ring |
| Fort | A wall under the city |
| Name | Above the troops, bold for a city and regular for anywhere else. Fades out on phones when zoomed far out |
| Threat | A red tag to the left of the troops on your cities, with the number coming, only when it beats them |
| Fallen science city | A telescope mark with the holder's count (**1 of 2 Falls**) |

- **Your troop numbers are live.** They show what's left as you give orders: 12 becomes 4 after ordering 8 away. Troops placed this turn show apart (**4 +5**), because they can't move yet. Other players' numbers are as the last turn left them.
- **Colors** are the map's own, in a light and a dark set, and a color bought in the Shop never changes them. Color is never the only signal: the shape repeats it on every city and beside every name, and pointing at a player fades everyone else's regions. A test checks that the colors have 3:1 contrast on the surface and that any two colors stay at least 8 apart (OKLab distance × 100) in normal, deuteranope, protanope, and tritanope vision. That needs the seven to differ in lightness as well as hue; a trial search found sets above 12.

### 5.3 Between turns

- **Last turn's arrows:** a toggle (**L**) that draws every move, support, and bombardment from last turn, in a paler color, while you plan. Off by default, and remembered.

### 5.4 Selecting

Selecting any region shows its card in the right bar (a sheet on phones): owner, troops, city and how long it's been held, what it pays, its threat, neighbors, and **History**.

- **Region history:** who has held it and when, and each battle there.
- **Player history,** from Players: their alliances made, ended, and broken, techs with the turn, homes taken, and attacks on you. All of it is already public.

### 5.5 Moving around

Laptop: scroll to zoom, drag empty map to pan, **F** to fit, **H** for your home city. Phone: pinch and pan, opening on your own land. The whole map always fits at the smallest zoom.

### 5.6 Strait (3–4 players)

`content/change-of-state/maps/strait.json`, previewed at `/dev/maps`.

Two coasts, 45 regions, 14 cities (5 starts and 9 city-states), and 4 mountains. By land, only two single regions join the coasts: **Armenia** in the north, which is open, and **Constantinople** in the south, a city-state. Three sea crossings join them too, one in each stretch of water: Leiden and Khorasan, Sicily and Sogdia, Cyrenaica and Phoenicia.

| Start | Where | City-states within 2 and 3 regions | Nearest rival start | Wins with 3 players | With 4 |
|---|---|---|---|---|---|
| Paris | Northwest corner | 2, 2 | Florence, 4 | 0.92 | 1.05 |
| Florence | West coast | 2, 3 | Paris, 4 | 0.97 | 0.80 |
| Samarkand | East, by Armenia: rich, with five borders | 3, 4 | Baghdad, 4 | 1.07 | 0.94 |
| Alexandria | Southwest corner: quiet and poor | 0, 1 | Baghdad, 5 | 0.90 | 0.94 |
| Baghdad | Southeast, near Constantinople | 3, 3 | Samarkand, 4 | 1.13 | 1.27 |

Wins are against a fair share (1.00), from 4,000 bot games at each number of players, with starts given at random rather than chosen (§4.3). Only six regions can take a colony, since no others are clear of a city: Sicily (Syracuse), Macedon (Stagira), Aragon (Zaragoza), Maghreb (Fez), Armenia (Ani), and Chaldea (Babylon). Four games between AI players are in `docs/methods-queue/games.md` (On Strait): one with three players went to points, two with four ended in outright wins, and one with four was won by holding a fallen science city. People haven't played it yet.

### 5.7 Crossroads (4–6 players)

`content/change-of-state/maps/crossroads.json`. 63 regions, 21 cities (7 starts and 14 city-states), and 10 mountains.

**The heartland** is seven regions around Pergamon, four of them cities (Pergamon, Delphi, Athens, and Ephesus), walled in by mountains and water. Only five passes lead into it: **Vienna** in the northwest, **Hungary** in the north, **Umbria** in the west, **Cappadocia** in the east, and **Caria** in the south. Whoever holds it has all five to guard. Two sea crossings slip past the passes: Coimbra to Athens, and Lydia to Thrace.

**Vienna is a start** on its pass, next to the heartland and everyone else's way in. The other six starts lie around the edge, 3 or 4 steps from the heartland. Narrow coast roads join each to the next, so there's always a way around, and two more crossings shorten it: Silesia to Poland, and Nubia to Ethiopia.

**Room for colonies:** cities stand in clusters, with open country between them. Fifteen regions can take a colony at the start, at least ten of them at once, and every start has room for two or more within 3 regions.

| Start | Where | City-states within 2 and 3 regions | Nearest rival start | Wins with 4 players | With 5 | With 6 |
|---|---|---|---|---|---|---|
| Samarkand | Northeast | 1, 3 | Luoyang, 5 | 0.96 | 1.03 | 0.96 |
| Paris | Northwest | 1, 2 | Toledo, 4 | 1.13 | 1.08 | 1.15 |
| Vienna | On the northwest pass | 2, 4 | Paris, 5 | 0.89 | 0.91 | 0.96 |
| Toledo | West, between two bays | 2, 2 | Alexandria, 4 | 1.05 | 1.10 | 1.01 |
| Luoyang | East | 2, 2 | Isfahan, 5 | 0.99 | 1.01 | 1.00 |
| Alexandria | South coast, two borders | 2, 5 | Isfahan, 4 | 0.92 | 0.90 | 0.87 |
| Isfahan | Southeast | 2, 3 | Alexandria, 4 | 1.07 | 0.99 | 1.07 |

Wins are as in §5.6, from 4,000 bot games at each number of players. Players found 4 to 5 colonies a game between them. With five players, a bot that expands through colonies wins 0.97 of its fair share, and 0.69 if it never founds one. Defensive science wins 1.26 times its fair share with four players, 1.48 with five, and 0.67 with six, who need a second city. At Strait's 260 Insight it would be 1.9 with four, so the Scientific Revolution costs 360 here. Only bots have played it.

### 5.8 Continents (6–7 players)

`content/change-of-state/maps/continents.json`. 81 regions, 27 cities (9 starts and 18 city-states), 7 mountains, and 13 sea crossings. Five lands, and only Navigation leads from one to another:

- **Two home continents,** west (32 regions, four starts) and east (30 regions, five starts). Seven players always leave a rival on each. With six, a player has the west to themselves only if the other five take every start in the east.
- **The middle continent** has 13 regions and 6 cities, more for its size than anywhere else, and nobody starts there. Each home continent has crossings to it.
- **Two groups of three islands,** north and south, with no cities: stepping stones, and room for colonies.

An outright win takes 14 cities, more than any one continent has, so it takes Navigation too.

| Start | Where | City-states within 2 and 3 regions | Nearest rival start | Wins with 6 players | With 7 |
|---|---|---|---|---|---|
| Edinburgh | West: north coast, by the crossing to the northern islands | 1, 2 | Paris, 4 | 1.16 | 1.14 |
| Paris | West: northwest coast | 2, 3 | Edinburgh, 4 | 1.05 | 0.94 |
| Toledo | West: the middle of the coast | 2, 3 | Paris, 4 | 0.98 | 0.78 |
| Timbuktu | West: south, by the crossing to the southern islands | 1, 2 | Toledo, 4 | 1.14 | 1.27 |
| Samarkand | East: north coast | 2, 2 | Luoyang, 4 | 1.08 | 1.12 |
| Luoyang | East: northeast coast | 3, 4 | Samarkand, 4 | 0.97 | 0.96 |
| Baghdad | East: west coast, between three rivals | 3, 4 | Cairo, 4 | 0.81 | 0.74 |
| Hangzhou | East: southeast corner, with a single border | 1, 2 | Baghdad, 4 | 0.87 | 0.94 |
| Cairo | East: south coast | 1, 2 | Baghdad, 4 | 0.95 | 1.11 |

Wins are as in §5.6, from 4,000 bot games at each number of players. Twelve regions can take a colony: all six islands, and Northumbria (York), Sogdia (Bukhara), Andalusia (Seville), Attica (Athens), Kansai (Kyoto), and Egypt (Memphis). The bots win 86% of games on points, 8–9% by science, and 2–4% outright, and four in five players research Navigation. Defensive science wins less than half its fair share, since it needs a second city. Only bots have played it.

## 6. Screens

**Look:** flat blocks of the players' colors on white (on near-black in dark mode), in the site's fonts.

- **Color runs to the edges.** Players, the selected region, the line-up, and the end are whole blocks of a player's color, with no frame around them. So are **Submit**, **Open question**, and **Ready**, in your color.
- **Each fill means one thing:**
  - **A player's color** is that player's: their land, row, card, or offer. Yours is also what's yours to press.
  - **Gray** is nobody's: an open region, seat, or slot. A stronger gray is one you can pick now.
  - **No other fills.** What's selected or current has a 2 px underline. Notices, popups, and other buttons have no fill, and what opens over the map is the page's own surface in a 1 px edge.
- **One type scale:** 13, 15, 18, and 24, with 40 for the lobby's code and the full screens. A number is the size of the text around it, whatever it's worth, and every army on the map is the same size. A selected tab is underlined, at the same size and weight as the rest.
- **Profile pictures** go wherever a player is listed, and with each chat message.
- **Size follows importance:** the question, a player's score, your resources, and the troops you're setting are 18. Their labels are 13.
- **One line weight:** every underline is 2 px, and every gap on the map is the same. Radios, sliders, and checkboxes are drawn in the text's color.
- **One set of margins:** 20 px at the side of every screen, panel, and bar. Each opens with the same 56 px bar, its back link, title, count, and buttons on one baseline. Between things, 4 px, 8 px, 12 px, 16 px, 20 px, or 40 px, more between groups than inside them.
- **No** cards, shadows, pills, tints, dividers, or icons where a word will do.

`lib/components/game/game.css` holds the shared styles.

### 6.1 Laptop (1024 px and up)

The site header gives way to the game's own bar, to leave the map the height.

```
+------------------------------------------------------------------+
| ← Games  Year 4 Spring 7 of 35   14 troops +6   62 Insight       |
| 4 of 8 cities   1 of 2 homes             Techs  Notes  Manual  ⋯ |
+-----------+------------------------------------------+-----------+
| Bo   105  |                                          | Supply    |
|  Ally     |                                          | Orders    |
| Cal  120  |                                          | Submitted |
|  submitted|                                          |           |
| Dev   45  |                  MAP                     | Ur → Ionia|
|           |                                          |  Move   8 |
|-----------|                                          | Elea      |
| Table  Bo |                                          |  Place  5 |
| (chat)    |                                          |           |
| ...       |                                          | [Submit]  |
+-----------+------------------------------------------+-----------+
```

- **Top bar, resources:** year, season, and turn; **troops** in reserve; **Insight**; what the next Fall pays, beside whichever it goes to; your progress to an outright win (**4 of 8 cities, 1 of 2 homes**). Buttons for **Techs**, **Notes**, and **Manual**. The ⋯ menu has Replay, Game settings, and Leave game.
- **Left bar, everyone else:** players at the top, and chat in what's left, never less than the last message and a reply. With six or seven players the rows are closer together, and the list scrolls if it has to. A button grows chat to the full bar and back.
- **Right bar, you:** the turn, step by step, with your orders and **Submit**. A selected region's card opens above the orders.
- **Panels** for techs, alliances, notes, and the manual open over the map. One at a time, closed with **Close** or Escape, and never over the two bars.
- **Under 1200 px** the bars narrow to 220 px. **Under 1024 px** the phone layout is used.

### 6.2 Players

One row each, by score: a block of their color, with their picture, shape, name, score, cities, reserve, techs count, and **Submitted** once they have. Under the name, whichever apply: **Ally, 3 turns left**, **Infamous, 2 turns**, **Missed 1 of 3**, **Bot**, **Out**, and any win warning (§10.2). Selecting a row opens that player: **Message**, **Alliance**, **Gift troops**, History, Line-up card, Profile, and **Block**.

### 6.3 Phone

```
+----------------------+
| Yr 4 Spr  T 14  I 62 |
|----------------------|
|                      |
|         MAP          |
|                      |
|----------------------|
| Ur → Ionia   Move 8  |
| Place 5      Elea    |
|       [Submit]       |
|----------------------|
| Turn  Chat  Players  More |
+----------------------+
```

- **Bottom bar:** Turn, Chat, Players, More. Each opens a sheet at half height, so the map stays in view. Drag it up for full height or down to close.
- **More:** Techs, Notes, Manual, Replay, Game settings, Leave game.
- The same dots and badges as on a laptop, on the bar's icons. Touch targets are at least 44 px.

## 7. Taking a turn

Three steps, in order: **What happened → Supply → Orders**. Only orders are locked until Supply is done. The map, chat, alliances, techs, notes, and the manual are open throughout.

### 7.1 Supply

- **One question a turn.** Choose a tier (1 to 4, with its pay: 3, 9, 18, 30) and what it pays, **Troops** or **Insight**. **Open question** opens it at once, with nothing to confirm, and uses it up.
- **The question opens over the map,** with both bars still in view, and has a **Map** button that hides it for a look around. On a phone it fills the screen. It's the site's own question card: one attempt, paper-first label, answer pad, no Iterate Mode. **Give up** counts as a wrong answer. A half-typed answer is kept.
- **The answer** shows at once: **+18 troops** or **Incorrect**, the usual θ and XP row, and the **worked solution**. Then **Go to orders**.
- **Skipping it:** **Go to orders** is always there. Before the question is opened it asks **Skip this turn's question?** There's no coming back to Supply that turn. An opened question must be answered or given up first.
- **Privacy:** other players see your reserve as the last turn left it. They learn what you earned when the turn resolves.
- **No repeats in a game.** Because solutions show straight away, one game never serves the same question with the same numbers twice, to anyone. When a tier has no unseen questions left in the scope, it uses ones with fresh numbers, and when those run out the tier shows **None left**.

### 7.2 Orders

**Select, then target** (laptop and phone):

1. Select one of your regions. Everywhere its troops can reach stays bright, techs included, and the rest of the map fades. An ally's region beyond next door fades too, since nothing can be done there.
2. Select a target. The order sheet opens with the likely order already chosen: **Move**. It offers only what can reach: Cavalry and Post Roads carry a move further, but never a support or a bombardment.
3. Set the order and the number of troops (− and +, a slider, **All**), then **Add order**.

Selecting your own region twice opens **Place**, and also **Fort**, **Colony**, or **Hold** when they apply.

**Drag** (laptop only): drag from a region, and an arrow snaps to whichever region in reach is under the pointer. Anywhere else there's no arrow, and releasing does nothing. Releasing on a region opens the same sheet with every free troop chosen. Enter accepts it.

| Order | On the map |
|---|---|
| Move | A solid arrow in the player's color |
| Support | A dashed arrow |
| Bombard | A dotted arrow |
| Place | +5 on the region |
| Fort, Colony | The new building, outlined |
| Gift | Listed only |

- **Pointing at an arrow** shows how many troops it is, **8 troops**.
- **Arrows keep clear** of the names, numbers, and cities in the regions they join, and of each other. Next door, they run side by side over the border. Further, they bend around what's on the way, and never run along a border between two tiles.
- **Support** asks who it backs, naming each army that could be there: **Bo, attacking**, **Cal, holding**. Backing your own move is the first choice.
- **The list** in the right bar shows every order. Pointing at one highlights its arrow. Each can be changed or removed, and **Undo** (Ctrl+Z) steps back.
- Troops without an order hold, and the list says so once: **The rest hold**.
- **City income,** each Fall: a **Troops / Insight** switch at the foot of the list.

### 7.3 Battle forecasts

A lobby setting for the whole table, fixed once the game starts.

**On.** The order sheet and the list show what an order does against what's visible. Ur has 12 troops, and Cal has 5 in Ionia and 9 next door in Caria:

```
Ur → Ionia            Move 12
If nobody else acts   You take Ionia, 7 left
If Cal backs Ionia    Cal holds, 2 left
Ur is left empty      Bo can bring 6
```

- Line 1 counts your own orders, and any multiplier that applies (fort, Infamy).
- Line 2 is the worst one rival could do, using the same reach as the threat number (SPEC §15.4). The region's holder also counts their visible reserve, since troops they place there defend the same turn.
- Line 3 shows only when the order opens one of your regions to a stronger attack.
- It never guesses what anyone will do, and it leaves out order suggestions from chat.

**Off.** The sheet shows troop numbers only, and the player works out the battle. Threat marks and order checks stay, because they're in the rules.

### 7.4 Order checks and Submit

- **An order that can't work** is flagged as it's made, in red with the reason: **You're allied with Bo**, **Out of reach**, **Only 4 troops free**. Submit stays off until it's fixed or removed.
- **A likely slip** is flagged in amber and doesn't block: an empty home city, a support with no matching attack of yours, unspent reserve.
- **Submit** puts a tick by your name for everyone. The bar then shows **Waiting for Cal, Dev**.
- **Changing your mind:** orders can be edited until the turn resolves. The submitted set stands until you press **Submit changes**, so nobody waits longer and nobody is told.
- The turn resolves the moment the last player submits.

## 8. Talking and dealing

### 8.1 Chat

- **Tabs.** Only **Table** is there at the start. **+** adds a tab for one player or a group. Tabs scroll sideways, and × removes one without deleting the messages. A new message from someone without a tab adds it, with a dot.
- **Messages** are up to 500 characters, in plain text. The banned-words list applies. A region's name becomes a link that highlights it on the map, and typing its first letters offers it.
- **Signals:** **typing…**, and the submitted tick in Players. No read receipts and no online dot.
- **Typing** travels over the game's live connection (§14) and is never stored. It isn't peer to peer, because that would show players' IP addresses to each other.
- **Players who are out** keep their chats, and can still talk to anyone.
- Chat stays private when the game ends. There's no publishing it, and it's deleted 30 days later.

### 8.2 Blocking

**Block** is on a player's row in a game and on their profile, and works across the site.

- The blocker no longer sees the other player's messages, table chat and order suggestions included, or their posts in Discussions.
- The blocked player can still write, and is told once: **Cal blocked Bo** appears in the table chat of each game they share.
- Alliance offers and gifts still work between them.
- **Unblock** is in the same place and in Settings. It's announced nowhere.

### 8.3 Suggesting an order

The **Order** button in the message box attaches up to four orders, made on the map in the usual way, for the other player or as a statement of your own:

```
Bo   Hit Ionia together?
     You   Move 8     Lucania → Ionia
     Me    Support 6  Ur → Ionia
     [Show on map]  [Add to my orders]
```

- **Show on map** draws them like any other order. **Add to my orders** copies only yours, and is off until you reach Orders. If one can't work, it says why.
- Nothing is binding. The sender is never told whether you added it, and it can be a lie.

### 8.4 Alliances

Opened from a player's row, in a panel over the map. Both players need Embassies, and without it the panel says who's missing it.

- **Offer:** length (2 to 10 turns, or **Until ended**), stake, Infamy (0 to 6 turns), then **Offer alliance**. The stake leaves your reserve at once.
- **Answer:** **Accept**, **Change terms**, or **Decline**, at any time. Accepting takes the same stake, so **Accept** is off without that many troops free in your reserve: **Needs 5 troops, 3 in your reserve**.
- **Current:** turns left, both stakes, Infamy, **Offer to end**, and **Break**.
- **When it counts:** an accepted alliance, or an agreed end, takes effect when the turn resolves, so it never undoes orders already given.
- **Break** is a secret order for this turn, and can be taken back until the turn resolves. Its sheet lists the price before you confirm: **Bo gets your stake, 12 troops**, **Infamous for 4 turns**, **Bo fights you at 1.5 times this turn**. Once it's in, attacks on them are allowed in the same turn.

## 9. Keeping a game moving

### 9.1 Skipping

After 24 hours on a turn, **Skip Cal** appears for the others. When everyone else who's still playing agrees, the turn resolves and Cal's troops hold.

### 9.2 Votekick

- Any time while a player's **most recent turn was skipped**, the others can vote to remove them. Everyone else who's still playing must agree.
- Playing a turn clears it, so nobody can be kicked for winning.
- A bot takes the seat for good, and the player is placed last.

### 9.3 Missed turns

Three skipped turns in a row hand the seat to a bot for good, and the player is placed last. The warnings, on the site:

| Missed | The player sees | Others see |
|---|---|---|
| 1 or 2 | A toast, **Missed 1 of 3 turns** | **Missed 1 of 3** |
| 3 | **A bot has your seat**, with the game still open to watch | **Bot** |

**The toast** shows on whatever page of the site they open first, and never in the game itself. It says who the game is with and that a bot takes the seat at 3, with **Play my turn**. It sits in the bottom corner until closed or followed, and each miss is told once. With several games, the one nearest to losing its seat comes first. The header badge turns red too.

Leaving the game (⋯, **Leave game**, which names the cost) also gives the seat to a bot, and places the player last.

### 9.4 The bot

- It plays its turn at once, and defends: it puts its reserve on its most threatened cities, and never attacks, researches, or talks.
- It answers no questions, so it has only its cities' income, in troops.
- Its alliances end with both stakes returned and no Infamy, and it declines every offer.
- It can't win, and doesn't vote. Its home city still counts toward an outright win.
- When only one person is left, the game ends and they win.

### 9.5 Knocked out

A player with no regions sees **Out on turn 17**, keeps the map, replays, and chat, and sees only what's public. They have no vote.

### 9.6 Notes

A private notebook: a line for each rival and a free page, saved to the game so it follows you between devices. Nobody else can read it, including after the game.

## 10. What happened

### 10.1 The replay

**What happened** opens by itself the first time you come back after a turn resolves. It answers what changed and why: a list in plain words beside the map, where picking a line shows it. Nothing plays until asked. **Your turn** leaves it, and **Previous turn** and **Next turn** step through turns resolved without you.

**The list,** in order:

1. **Your battles,** each as a headline from your side: **You lost Baghdad to Cal**, **You took Samos**, **Bo beat you to Ur**, **You held Ur against Cal and Dev**. What you lost comes first, then what you took, then the rest, the biggest first. Under each, who fought and with how many, winner first, and how it ended: **Cal 14 + 6, Bo 12, 8 left**. The second number is support.
2. **Alliances** made, ended, and broken.
3. **Other battles,** the same way.
4. **Empty regions** anyone moved into, a line a player.
5. **News:** techs, science alerts, win warnings, home cities fallen, city-states striking back, players out.
6. **City income** (Falls only).

**The map** shows one of three things:

- **5 regions changed,** on opening: the map after the turn, with every region that changed hands lit and the rest faded.
- **A battle,** once picked: only its regions lit, its arrows, and the troops that fought. After a second, the result.
- **All orders:** everyone's arrows on the map from before the turn.

**Play** goes through the battles in the list's order, 3 seconds each. **↑** and **↓** pick a battle, and **←** and **→** change turn.

**A broken alliance** is a toast in the map's top corner, for everyone: the two players' colors, with their pictures, torn apart, and **Cal broke the alliance with Bo**. The player it was broken with sees **Dev broke your alliance** and the stake they get. Both say how long the breaker is Infamous. It stays 7 seconds, closes with ×, and plays the breaker's **betrayal effect**.

The list says everything the map shows, which is what screen readers use.

### 10.2 Win warnings

Everyone is told when a player gets close, in the replay's news and as a label on their row for as long as it's true:

| Win | Told when | Label |
|---|---|---|
| Science | 60% and 80% of the cost (with the Printing Press), and on the Scientific Revolution | **Science 80%**, then **Wins at the end of Year 12 Fall** |
| Outright | One capture away | **1 city from winning**, or **1 home city from winning** |
| Outright | They already have enough, before a Fall | **Wins this Fall** |
| Fallen science city | They've held it through one Fall | **Wins next Fall if held** |

The outright warning is a rule change (SPEC §15.4a) that hasn't been playtested.

### 10.3 The end

1. **Victory:** full screen, in the winner's color, with their picture, **Bo wins**, their **victory effect**, and how they won.
2. **Result:** places, scores, and rating changes, then:
   - **Awards:** one for every player, from the table below.
   - **Cities:** a chart of cities by player over the turns, marked where a home city fell or an alliance broke. Clicking it jumps the replay below to that turn, and a line marks the turn on show.
   - **Replay:** a timeline of every turn on one map, with **Play** to run through the game. **What happened** opens that turn (§10.1). All orders are shown, those submitted and then replaced left out, along with every alliance's terms. Chat and notes stay private.
   - **Rematch:** a new lobby with the same settings, and an invite to everyone who played.

**Awards** have names from history, with what each is for in brackets: **Napoleonic Conqueror (13 Cities Taken)**. A player gets the first one below that they lead. Tied players share it, unless everyone is tied.

| Award | Most |
|---|---|
| Napoleonic Conqueror | Cities taken |
| Machiavellian Ruler | Alliances broken |
| Virtuoso | Accuracy |
| Newtonian Genius | Scientific Revolution researched |
| Visigoth Raider | Home cities sacked |
| Warwick the Kingmaker | Troops backing others |
| Byzantine Defender | Attacks on a city held off |
| Archimedean Solver | Tier 4 questions right |
| Westphalian Diplomat | Alliances kept to their end |
| Spartan Defender | Outnumbered in a battle they held |
| Bourbon Restorer | Cities retaken |
| Mongol Khan | Regions at once |
| Vauban's Apprentice | Forts built |
| Phoenician Founder | Colonies founded |
| Ottoman Gunner | Troops bombarding |
| Medici Patron | Techs |
| Malian Benefactor | Troops given away |
| Egyptian Pharaoh | Turns in a row holding one city, homes aside |
| Persian Commander | Troops in one attack |
| Hanseatic Merchant | Income from cities |
| Alexandrian Scholar | Questions right |
| Betrayed Caesar | Alliances broken by the other player |
| Hundred Years' Warrior | Battles |
| Pyrrhic Victor | Troops lost in battles won |
| Trojan Exile | Turns without their home city |
| Parthian Rider | Moves |
| Prussian Drillmaster | Troops placed |
| Fabian Strategist | Troops in reserve at once |
| Venetian Doge | Never lost a city |

Anyone who leads none of them is a **Stoic Philosopher (Lasted 35 Turns)**, or **Last of the Romans (Held Out 14 Turns)** if they were knocked out.

## 11. Pictures and vanities

Cosmetic only, never affecting play. They build on the Shop and Wardrobe (SPEC §13.8).

### 11.1 Profile pictures

Free. On profiles now; the header, leaderboards, discussions, and games come later.

- **Upload:** in the **Picture** row of **Edit profile** (SPEC §13.11), pick an image, then drag and zoom it into the circle. The browser shrinks it to 256 × 256 WebP (JPEG in Safari, which can't write WebP), which drops the file's location and camera data, before it's sent.
- **Check:** the Worker sends it to **Sightengine** (nudity, weapons, violence, offensive symbols) and refuses a score of 0.5 or more. Toys, swimwear, and the Asian swastika, a religious symbol, pass. Animations are refused, since later frames could go unchecked. A pass replaces the picture at once. A fail says **Picture not allowed**. If the check can't run, nothing changes: **Couldn't check the picture, try again later**. An unchecked picture is never shown to anyone else.
- **Limits:** signed-in accounts only, 5 uploads a day each (UTC days; a check that couldn't run doesn't count). Sightengine's free plan is 2,000 operations a month and 500 a day. A check takes 3 (measured from `request.operations`, which the Worker logs), so about 660 pictures a month.
- **Default:** the first letter of the name on the level tier's color, or in a game on their game color. On a block of that color, it's a white circle with the letter in the color. Google's photo is never used.
- **Removing:** **Remove** in the Picture row. The owner has **Remove picture** on `/admin/bans`.
- **Storage:** on the Worker, one Durable Object per student, never in Firestore, where a student could write an unchecked one. Only signed-in people can load a picture.
- **Privacy Policy:** name Sightengine, what it's sent, and what's stored, in the same change.

### 11.2 New slots

| Slot | What it changes | In the Shop (first set) |
|---|---|---|
| **Line-up banner** | The card's background | Meridians, Compass, Contours, Coastline, Tessellation |
| **Entrance** | How the card comes in | Slide, Draw, Fold, Scatter |
| **City style** | Your cities, home, and forts on the map | Colonnade, Ziggurat, Dome, Pagoda |
| **Victory effect** | What everyone sees when you win or take a home city | Rings, Pennants, Sunrise, Tide |
| **Betrayal effect** | What everyone sees when you break an alliance | Tear, Shatter, Burn, Blot |

- **Prices** follow the Shop's ladder for banners (8 k∴ to 3 M∴).
- **From playing** (rated games only, can't be bought):

| Item | Slot | For |
|---|---|---|
| Observatory | City style | Winning by science |
| Triumph | Victory effect | Winning outright |
| Laurels | Line-up banner | Winning 10 games |
| Steadfast | Entrance | Winning without ever breaking an alliance |
| Two Faces | Betrayal effect | Breaking an alliance on the turn you win |

- Designs are simple geometry drawn in the player's game color, like the Shop's others. A city, a home city, and a fort stay easy to tell apart in every city style, at the smallest size.
- Effects last 3 seconds at most. Reduced motion shows a still frame.
- `/dev/cosmetics` previews every item, and `/dev/game` shows every screen with a sample game, whose buttons work but save nothing.

## 12. Learning the game

No separate tutorial. A manual, and tips that teach the game as it's played.

### 12.1 The manual

A small wiki: short linked articles with still diagrams, drawn with the game's own map parts so they never go out of date in style. It teaches the rules and how to play well, and isn't a spec: it leaves out blocking, naming, controls, and anything else that doesn't change how you'd play.

- **In the game:** opens as a panel beside your turn, with search, links between articles, and Back. It remembers where you were. **?** opens the article for whatever is selected.
- **On the site (built):** the same articles at `/manual`, open to anyone, prerendered, with search and the contents beside each article (their own page on phones). Until the game can be played, nothing links there, it's left out of the sitemap, and search engines are told not to index it.
- **Numbers come from the rules data** (`packages/game/src/rules.ts`, §14), so the manual can't disagree with the game. An article writes `{{fort.cost}}`, not 10, and a test fails on a number typed by hand.
- **Diagrams are real turns.** Each is a position and some orders on one small map (`apps/web/src/lib/manual/scenes.ts`), and the picture of the result comes from the game's own resolver.
- **Articles** are Markdown files in `content/change-of-state/manual/`. Tests check every link, number, and diagram, and the writing rules.

| Group | Articles |
|---|---|
| Start here | The Game in One Page, Turns and Seasons, Your First Turn, Ways to Win |
| Orders | Moving, Supporting, Placing Troops, Battles, Standoffs, Bombarding |
| The map | Cities and Income, City-States, Forts, Colonies, Crossing Seas, Threats |
| Questions | Supply, Troops or Insight, Techs, The Scientific Revolution |
| Players | Alliances, Breaking an Alliance, Infamy, Gifts, Suggesting an Order |
| The table | Missed Turns and Bots, Ratings, Battle Forecasts |

### 12.2 Tips

Small panels that teach the game as it's played, like Civilization's. Each points at what it's about, with a title, a sentence or two, **Got it**, and **Read more**, which opens the manual's article.

- **The first time it matters,** one at a time, and never over a question. The game stays usable behind it.
- **Closed for good** on every device, by **Got it**, **Read more**, or doing what it explains.
- **None for someone who read the manual first:** more than 3 of its pages, in the game or at `/manual`, before any tip has shown. Once one has shown, the rest still come, however much of the manual is read.

| When | Title | Points at |
|---|---|---|
| First turn | How to Win | Your cities in the top bar |
| First Supply | Supply | The tiers |
| First orders | Giving Orders | Your home's army |
| First order given | Submitting | **Submit** |
| First placed troops | Placed Troops | Where they're placed |
| First city-state selected | City-States | The city-state |
| First empty city selected | An Empty City | The city |
| First Fall | City Income | The choice of troops or Insight |
| First threat that beats your troops | Threats | The city |
| First tech you can afford | Techs | **Techs** |
| First turn submitted | Talking | Chat |
| First alliance offer | Alliances | Its terms |
| First rival close to winning | A Rival Is Close to Winning | Chat |

`/dev/game` has **Show tips again**, which also forgets the manual pages.

## 13. Techs

Opened from the top bar, over the map.

- **Laptop: a tree** of all nine, left to right along what each needs. Each shows its cost, its effect in one phrase, and the shapes of the players who have it.
- **Phone: a list** with the same content: affordable first, then the rest, then yours.
- **States:** yours (filled), affordable (**Research**), too dear (**Needs 15 more Insight**), and needs another tech first.
- **Research** is an order: it's in the list, can be taken back until the turn resolves, and is announced then. Two in one turn are allowed when one needs the other.
- **Scientific Revolution** shows your progress to its cost, and the alert points at 60% and 80%.

## 14. How it's built

- **Rendering:** the map is one SVG, with regions as paths, and arrows and markers in layers above. 54 regions and some 60 arrows need no canvas.
- **Map files:** `content/change-of-state/maps/`: each region's name and tile (column and row), a city name for each region that can become a colony, mountains, sea crossings, starts, and city-states. Borders are worked out from the tiles (`packages/game/src/hex.ts`), so they can't disagree with the picture. Tests check that every region is reachable by land or sea, no player can start alone on their land at a full table, no crossing lands on a start, and names follow §5.1, each from the right list in Appendix A.
- **Rules in one place:** `packages/game`, pure TypeScript: legal orders, threats, forecasts, and turn resolution. The client uses it for forecasts and checks, and the Worker for the real result, so the two can't disagree. Its numbers sit in `src/rules.ts`, which the manual also reads. Its tests replay whole games from the Python prototype (`scripts/frontline_fixture.py`) and compare every turn.
- **Live connection:** one Cloudflare **Durable Object** per game, over a hibernating WebSocket. It carries typing, Ready, the line-up, and the rolls, slots, and start picks with their timers, and tells open pages when something changed. It also takes submissions one at a time, so two last players submitting together resolve the turn once. Within the free plan's limits (100,000 requests a day, incoming messages counted 20 to 1).
- **Stored in Firestore** (SPEC §15.6): game state, orders, messages, and notes. Orders, notes, and alliance terms are readable only by those they belong to until the game ends, enforced in the rules, not hidden by the interface.
- **Header badge:** one small document per player, `users/{uid}/meta/games`, written by the Worker, so other pages read one document rather than every game.
- **A dropped connection** shows **Reconnecting**, keeps your draft orders in the browser, and never submits on its own. A page with an old turn can't submit: it loads the new turn first.
- **Pictures:** in Workers KV, served at an address that changes with each upload, so browsers keep them without re-checking.

## 15. Accessibility

- **Keyboard:** every region, order, and panel can be reached. Arrow keys move between neighbors, **/** finds a region by name, Enter selects, and Escape closes.
- **Screen readers:** a region reads as "Samos, Cal, city, 5 troops, threatened by 12, borders Sumer, Lucania, and Caria". Orders are a real list, and results are announced as text.
- **Contrast** is AA for all text on the map, over every tint, light and dark.
- **Reduced motion** is covered for the line-up, replay, and every effect.

## 16. Build order

The laptop screens come first, on `/dev/game` with a sample game (**built, in review**). The steps below connect them to real games.

1. Rules package, with tests against the prototype (**built**). The three maps (**built**).
2. Lobby, starts, map, Supply, orders, Submit, and resolution: a playable game.
3. Chat with suggestions, alliances, blocking, notes, skips, votekicks, and the bot.
4. Replay, win warnings, and result screens.
5. Phone layout, the manual's in-game panel (the manual itself is **built**), and tips. Link the manual, add it to the sitemap, and let search engines index it once the game is open.
6. Profile pictures, line-up, and vanities.

**Done when:** three people can play a whole game on laptops and phones without help from anyone who knows the rules, and no order fails at resolution that the interface allowed.

**Later:** filling empty seats with bots, in unrated games. Live's screens.

## 17. Defaults to confirm

Chosen here without being asked about:

| Default | Where |
|---|---|
| Skips and votekicks need every other person still playing to agree | §9.1, §9.2 |
| A votekick needs the player's most recent turn to have been skipped, not just any turn in the game | §9.2 |
| How the bot plays, and that it can't win | §9.4 |
| 15 seconds to roll, and 15 to pick a slot | §4.3 |
| Going to orders without opening the question gives it up | §7.1 |
| Alliances start and end when the turn resolves, and a break stays secret until then | §8.4 |
| Chat is deleted 30 days after a game | §8.1 |
| Playing needs an account | §3 |
| The names and conditions of the vanities | §11.2 |

## 18. Risks

- **On-site notices can't reach someone who's away.** The missed-turn warnings are seen only by players who open the site, so some will lose a seat without having seen one. Campaign games will also move slower than with push or email.
- **Private chat has no way to report a message.** Students can block, and the banned-words list applies, but the owner won't hear about a problem unless told outside the site.
- **The picture check isn't perfect.** It can pass a bad picture, or a photo of someone else. The owner can remove one.
- **Narrow scopes run out of questions** in long games (§4.1).
- **Win warnings may make outright wins too rare.** Run more test games with them before release.

## Appendix A: Names

`content/change-of-state/names.json` lists the city names (Ur, Baghdad, Florence) and the region names (Sumer, Persia, Tuscany) that maps may use.
