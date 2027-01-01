<script lang="ts">
  /** Which later units a question draws on (SPEC §8.4), e.g. "Uses Unit 2: Matrices". Nothing for most questions. */
  import type { QuestionT } from "@intellectify/content";
  import type { Snippet } from "svelte";
  import type { CourseBundle } from "$lib/content";

  let { course, question, children }: { course: CourseBundle; question: QuestionT; children?: Snippet } = $props();
  const names = $derived(course.units.flatMap((u) => u.sections.filter((s) => question.requires.includes(s.id)).map((s) => `Unit ${u.number}: ${s.name}`)));
</script>

{#if names.length}
  <div class="later" role="note">
    <span>Uses {names.join(", ")}</span>
    {@render children?.()}
  </div>
{/if}

<style>
  .later { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 10px; padding: 8px 8px 8px 14px; border-radius: 10px; background: var(--region); font-size: 13px; color: var(--muted); }
</style>
