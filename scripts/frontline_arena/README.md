# Frontline Arena

Runs a Frontline Campaign game (`docs/SPEC.md` §15.4a) between 3–7 AI players, one Claude agent per player, with the rules from `scripts/frontline_play.py`. A game master resolves each turn once every player has submitted.

Players get one agenda each, dealt round the seats: A scientist, B warmonger, C schemer, D scientist, and so on (`agendas/`). Each player's brief is `brief_template.md` filled in for their seat and game.

## Run one game

1. Make a game folder and start the game (seed and players 3–7 are yours to choose; use a new folder per game). For one of the game's own maps, add its name at the end, such as `23 3 strait`; without it, the map is a random square grid:

   ```bash
   G=$(mktemp -d /tmp/frontline_XXXXXX)
   python3 scripts/frontline_arena/gm.py new "$G" 113 3
   ```

   It prints the folder, and each player's letter, name, agenda, and roll. Players choose their own starts once they're running (`start.sh`), and the last pick opens turn 1. Note the folder: every step below needs it.

2. Start the game master in the background (Bash tool, `run_in_background: true`):

   ```bash
   bash scripts/frontline_arena/run.sh "$G"
   ```

3. Start one player per letter (A, B, C, ... up to the player count) with the Agent tool: `subagent_type: general-purpose`, `model: sonnet`, `run_in_background: true`. Each gets this prompt, with its letter, name and the game folder filled in:

   > You are player A (Ada) in a board game playtest. Read your full brief at `<G>/briefs/A.md` and follow it exactly, from turn 1 until the game is over. You may also open that brief file again whenever you need it. When the game is over, reply with one word: done.

   Names by letter: A Ada, B Bo, C Cal, D Dev, E Eve, F Fin, G Gus.

4. Wait for the notifications. The game is finished when `run.sh` exits and `<G>/log.txt` ends with `DONE`. Each player then replies `done`.

**Answers:** the script marks them. Each one's luck is rolled twice, and each roll that's right pays half: 95%, 85%, 70%, and 50% of the time for Tiers 1 to 4, an average student. The rules ask players to take a lower tier when a miss would hurt.

## Results

Everything is in the game folder:

- `result.json`: how the game ended, the last turn and season, and every player's agenda, home, score, cities, techs, Insight and whether they went out. Written when the game ends.
- `log.txt`: the rolls and starts, then one block per turn: each player's one-line note, rejected orders, every message, the results and a status line. Ends with `GAME OVER: ...` and `DONE`.
- `answers.log`: one line per accepted submission: the `!!` cities shown and the player's answer for each, and notebook length.
- `msgs.json`: the full record: notes, results, order feedback and messages for every turn.
- `meta.json`: seed, player count and each letter's agenda.
- `players/<L>_notes.md`: each player's notebook as it ended.

The folder is temporary: copy what you need into the repo or your report before the session ends.

## Things that trip people up

- **A failed game shows in the log.** `TIMED OUT waiting for replies` means a player stopped submitting for an hour (change with `TURN_TIMEOUT=<seconds>`); `RESOLVE FAILED` means the game master crashed (the error is in the log above it). If a player agent dies mid-game, start it again with the same prompt: it carries on from its view and notebook.
- **The rules are read live** from `scripts/frontline_play.py`, so don't change that file while a game is running.
- **Players need Bash without permission prompts** for `start.sh`, `wait.sh`, and `query.sh`, or they stall before the first turn.
- **Several games can run at once,** each with its own folder, `run.sh` and players.
- **Out players** see `YOU ARE OUT OF THE GAME` and reply `done`; the game goes on without them.
- **Cost:** a 3-player game of 30–35 turns used about 430k tokens (about 140k per player). Bigger games use more per player: longer views and more messages.
- **Fair play is on trust:** briefs tell players to open only their own view, draft, notebook, the rules and their brief.

## The turn checklist

`wait.sh <G> <L>` runs `submit.py`, which refuses a turn (`NOT SUBMITTED`, with the reasons) unless:

- the draft is valid JSON,
- the notebook's first line has the turn (`T7`), it has at most 25 lines, it has `Geography:`, `Armies:`, `Deals:` and `Plan:` headings with something under each, and `Armies:` changed since the last turn,
- every city the view marks `!!` has an answer in the draft's `checklist.threats`.

## Files

| File | What it does |
|---|---|
| `gm.py` | `new <G> <seed> <players> [map]` sets up a game, its rules and briefs; `resolve <G>` resolves a turn |
| `run.sh <G>` | resolves turns as replies come in, until the game ends |
| `start.sh <G> <L> [choice]` | a player's slot and start picks: waits for their turn, shows the choices, and prints their first view once everyone has a start |
| `wait.sh <G> <L>` | a player's submit-and-wait: checks the draft, submits it and prints the next view |
| `submit.py <G> <L>` | the checklist above |
| `query.sh <G> <L> <command>` | optional map tool for players (distances, routes, reach, battles) |
| `brief_template.md`, `agendas/` | the player brief and the three agendas |
| `rules_template.md` | the rules players read, filled in with the map's science cost and win conditions |
| `selftest.py [players] [seed] [turns] [map]` | plays dummy turns with no agents and no tokens; `python3 scripts/frontline_arena/selftest.py 7 1 1` checks a 7-player game starts and resolves a turn |
