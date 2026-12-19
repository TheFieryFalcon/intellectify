<script lang="ts">
  /** A skill's past exam questions (SPEC §8.7): one row per tagged part, newest paper and last question first, linking the part. */
  import { DIFFICULTY_LABEL, difficultyStep, partAnchor, partLabel, type PastPartRef } from "@intellectify/content/past-paper-format";

  let { course, parts }: { course: string; parts: PastPartRef[] } = $props();
</script>

{#if parts.length}
  <section class="past" id="past-exam-questions" aria-labelledby="past-exam-title">
    <h2 id="past-exam-title">Past exam questions</h2>
    <ul>
      {#each parts as p (`${p.year}:${p.question}:${p.part}`)}
        <li>
          <span class="year">{p.year}</span>
          <a href="/{course}/past-papers/{p.year}#{partAnchor(p.question, p.part)}">Question {partLabel(p.question, p.part)}</a>
          <span class="meta muted"><span>{p.calculator ? "Calculator-assumed" : "Calculator-free"}</span><span class="step s{difficultyStep(p.difficulty)}">{DIFFICULTY_LABEL[p.difficulty]}</span></span>
          <span class="muted pts">{p.points} {p.points === 1 ? "point" : "points"}</span>
        </li>
      {/each}
    </ul>
  </section>
{/if}

<style>
  .past { max-width: 68ch; margin-top: 32px; padding-top: 16px; border-top: 1px solid var(--line); }
  h2 { font-family: var(--font-body); font-size: 13px; font-weight: 600; color: var(--muted); margin: 0 0 6px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; padding: 6px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
  .year { font-variant-numeric: tabular-nums; font-weight: 600; min-width: 3em; }
  .pts { margin-left: auto; font-variant-numeric: tabular-nums; }
  .meta { display: inline-flex; gap: 12px; }
  /* Phones: year, question and points on one line; calculator and difficulty under the question. */
  @media (max-width: 520px) {
    .pts { order: 1; }
    .meta { order: 2; flex-basis: 100%; padding-left: calc(3em + 12px); font-size: 13px; }
  }
</style>
