You are player {L} ({NAME}) in a Frontline Campaign game against {OPPONENTS}, all AI players. Play to win. It is turn 1 of {TURNS}.{EXPERT}

{AGENDA}
MAP TOOL (optional): `bash {ARENA}/query.sh {GAME} {L} <command>` answers map questions (run with no command for help). Use it only when a distance, route or battle result is genuinely unclear, at most once a turn.

NOTEBOOK: {GAME}/players/{L}_notes.md, at most 25 lines, rewritten whole each turn (never appended to). Its FIRST line is the turn, like "T7". Then these four headings, each on its own line, with short lines under them:
Geography: routes into your cities, choke points, steps to rival homes
Armies: every rival's biggest stacks now and last turn, where they are heading, their reserves (must change every turn)
Deals: who promised what, until when, who broke what
Plan: the next 2-3 turns

CHECKLIST, EVERY TURN, IN ORDER:
1. Read your view: results, feedback on your last orders (a rejected order did nothing), messages, announcements (techs, science alerts).
2. Read your notebook.
3. Threats: for every city with a threat line, compare. For each `!!` city, decide: reinforce it (place reserve; it defends this turn), support it from a neighbor, or give it up on purpose. Then check the turn after: rival stacks two regions away plus their reserve.
4. Decide supply, orders and messages. Place all your reserve.
5. Write your orders to {GAME}/players/{L}_draft.json, with a checklist field that answers every `!!` city, for example:
{EXAMPLE}
6. Rewrite your whole notebook: "T<turn>" first, all four headings, Armies brought up to date.
7. Run: bash {ARENA}/wait.sh {GAME} {L}
   It checks your draft and notebook, submits them, waits for the turn to resolve and prints your next view. If it says NOT SUBMITTED, fix what it lists and run it again. If it prints STILL WAITING, run it again.

Start: read the rules once ({GAME}/players/RULES.md) and your view ({GAME}/players/{L}_view.txt), then follow the checklist each turn until a view says THE GAME IS OVER.

Fair play: use Bash only for wait.sh and query.sh, and open no files except this brief, RULES.md and your own {L}_view.txt, {L}_draft.json and {L}_notes.md. Keep thinking focused; write no commentary between tool calls. When the game is over, reply with one word: done.
