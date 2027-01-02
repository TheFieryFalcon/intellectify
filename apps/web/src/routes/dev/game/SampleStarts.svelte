<script lang="ts">
  /** Starts with three sample rivals, who act after a moment. */
  import { draftTurn, newDraft, pickForThem, pickStart, rollStart, RULES, type Region } from "@intellectify/game";
  import Starts from "$lib/components/game/Starts.svelte";
  import { mapFor } from "$lib/game/maps";
  import { PEOPLE } from "$lib/game/sample";
  import type { Person } from "$lib/game/view";

  let { tie = false, people = PEOPLE, ondone }: { tie?: boolean; people?: Person[]; ondone: () => void } = $props();
  const YOU = 0;
  // svelte-ignore state_referenced_locally
  const drawn = mapFor(people.length)!;
  const set = tie ? [[64, 31], [88], [64, 77], [12]] : [[57], [88], [41], [12], [73], [35], [26]];
  // svelte-ignore state_referenced_locally
  let draft = $state.raw(newDraft(drawn.map, people.length));
  let seconds = $state(15);
  const roll = (q: number) => {
    const r = rollStart(draft, q, set[q]![draft.rolls[q]!.length] ?? 1 + Math.floor(Math.random() * RULES.rollMax));
    if (r.ok) draft = r.draft;
  };
  const pick = (choice: number | Region) => {
    const r = pickStart(draft, YOU, choice);
    if (r.ok) draft = r.draft;
  };
  $effect(() => {
    const turn = draftTurn(draft);
    if (!turn) {
      const t = setTimeout(ondone, 3500);
      return () => clearTimeout(t);
    }
    seconds = turn.picks === "start" ? 30 : 15;
    const clock = setInterval(() => (seconds = Math.max(0, seconds - 1)), 1000);
    const others = turn.picks === "roll" ? turn.seats.filter((q) => q !== YOU) : turn.seat === YOU ? [] : [turn.seat];
    const wait = others.length
      ? setTimeout(() => (turn.picks === "roll" ? roll(others[0]!) : (draft = pickForThem(draft))), turn.picks === "roll" ? 1300 : 3600)
      : undefined;
    return () => {
      clearInterval(clock);
      clearTimeout(wait);
    };
  });
</script>

<Starts {draft} {people} you={YOU} {drawn} {seconds} onroll={() => roll(YOU)} onpick={pick} />
