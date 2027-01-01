<script lang="ts">
  /** Past papers (SPEC §8.7): every paper, and the student's results across the papers they've marked. */
  import { page } from "$app/state";
  import { SITE, jsonLdScript } from "$lib/seo";
  import { session } from "$lib/session.svelte";
  import { pastPaperMarks } from "$lib/pastPaperMarks.svelte";
  import { paperResult, percent, results, sortRows, yearSpan } from "$lib/pastPapers";
  import { DIFFICULTY_LABEL, difficultyStep } from "@intellectify/content/past-paper-format";

  let { data } = $props();
  const store = $derived(pastPaperMarks(data.course.id));
  const marks = $derived(store?.loaded && !store.failed ? store.marks : null);
  const signedIn = $derived(!!session.user);
  const res = $derived(marks ? results(data.course, data.papers, marks) : null);
  let order = $state<"syllabus" | "weakest" | "strongest">("syllabus");
  // Sorted, the table lists skills alone (weakest or strongest first); in syllabus order, units and sections too.
  const rows = $derived(!res ? [] : order === "syllabus" ? res.rows : sortRows(res.rows.filter((r) => r.kind === "skill"), order));
  const nextOrder = () => (order = order === "syllabus" ? "weakest" : order === "weakest" ? "strongest" : "syllabus");
  const years = $derived(data.index.papers.map((p) => p.year));
  const url = `${SITE}/${page.params.course}/past-papers`;
  const jsonLd = $derived(
    jsonLdScript([
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Intellectify", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${data.course.name} Past Papers`, item: url },
        ],
      },
    ]),
  );
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <link rel="canonical" href={url} />
  {@html jsonLd}
</svelte:head>

<div class="wrap narrow">
  <h1>{data.course.name} Past Papers</h1>
  {#if years.length}<p class="muted meta">{years.length} {years.length === 1 ? "paper" : "papers"}, {yearSpan(years)}</p>{/if}

  {#if !data.index.papers.length}
    <p class="muted">The papers are being transcribed.</p>
  {:else}
    <ul class="papers">
      {#each data.index.papers as p (p.year)}
        {@const paper = data.papers.find((x) => x.year === p.year)}
        {@const r = paper && marks ? paperResult(paper, marks.papers[p.year]) : null}
        <li>
          <a href="/{data.course.id}/past-papers/{p.year}">{p.year}</a>
          <span class="muted">{p.sections.map((s) => `${s.calculator ? "Calculator-assumed" : "Calculator-free"} ${s.points} points`).join(", ")}</span>
          {#if marks}<span class="score">{r?.score == null ? "Not marked" : percent(r.score)}{#if r?.partial}<span class="muted aside">{r.partial}</span>{/if}</span>{/if}
        </li>
      {/each}
    </ul>

    <section class="results">
      <h2>Your results</h2>
      {#if !signedIn}
        <p class="muted">Sign in to save your marks and see your results. <a href="/login?next={encodeURIComponent(`/${data.course.id}/past-papers`)}">Sign in</a></p>
      {:else if store?.failed}
        <p class="error" role="alert">Couldn't load your marks. <button class="btn link" onclick={() => location.reload()}>Reload</button></p>
      {:else if !res}
        <p class="muted">Loading…</p>
      {:else if !res.marked}
        <p class="muted">Mark a paper to see how you did on every unit, section, and skill.</p>
      {:else}
        <dl class="summary">
          <div><dt>Exam average</dt><dd>{percent(res.average)}</dd></div>
          <div><dt>Calculator-free</dt><dd>{percent(res.calculatorFree)}</dd></div>
          <div><dt>Calculator-assumed</dt><dd>{percent(res.calculatorAssumed)}</dd></div>
        </dl>
        <dl class="summary levels" aria-label="By difficulty">
          {#each res.byDifficulty as d (d.difficulty)}<div><dt class="step s{difficultyStep(d.difficulty)}">{DIFFICULTY_LABEL[d.difficulty]}</dt><dd>{percent(d.score)}</dd></div>{/each}
        </dl>
        <table>
          <thead>
            <tr>
              <th scope="col">Skill</th>
              <th scope="col" class="num">Points</th>
              <th scope="col" class="num" aria-sort={order === "syllabus" ? "none" : order === "weakest" ? "ascending" : "descending"}>
                <button class="sort" onclick={nextOrder}>%{order === "weakest" ? " ↑" : order === "strongest" ? " ↓" : ""}</button>
              </th>
              <th scope="col"><span class="sr">Practice</span></th>
            </tr>
          </thead>
          <tbody>
            {#each rows as r (r.kind + r.id)}
              <tr class="{r.kind} {order === 'syllabus' ? '' : 'flat'}" class:thin={r.thin && r.kind === "skill"}>
                <th scope="row">{r.name}</th>
                <td class="num">{r.tally.available ? `${r.tally.earned} / ${r.tally.available}` : ""}</td>
                <td class="num">{percent(r.score)}</td>
                <td>{#if r.practice}<a href={r.practice}>Practice</a>{/if}</td>
              </tr>
            {/each}
          </tbody>
        </table>
        <p class="muted note">Skills with under 6 points available are shown in gray and never rank as strengths or weaknesses.</p>
      {/if}
    </section>
  {/if}

  <p class="credit muted">Papers and marking keys © School Curriculum and Standards Authority, transcribed with every question tagged by skill. <a href={data.papers[0]?.source ?? "https://senior-secondary.scsa.wa.edu.au/"} rel="noopener">SCSA's past exams</a></p>
</div>

<style>
  h1 { font-size: 32px; margin: 0 0 4px; }
  .meta { margin: 0 0 18px; }
  .papers { list-style: none; padding: 0; margin: 0; }
  .papers li { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; padding: 10px 0; border-top: 1px solid var(--line); }
  .papers a { font-size: 18px; font-weight: 600; text-decoration: none; min-width: 3.2em; }
  .papers .muted { font-size: 13px; }
  .score { margin-left: auto; font-variant-numeric: tabular-nums; font-weight: 600; }
  .score .muted { font-weight: 400; }
  .results { margin-top: 32px; }
  h2 { font-size: 20px; margin: 0 0 10px; }
  .summary { display: flex; flex-wrap: wrap; gap: 8px 28px; margin: 0 0 14px; }
  .summary dt { font-size: 12px; color: var(--muted); }
  .summary dd { margin: 0; font-size: 22px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .levels { gap: 8px 22px; }
  .levels dd { font-size: 16px; }
  .levels dt.step { color: var(--step); font-weight: 500; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th, td { text-align: left; padding: 6px 8px 6px 0; border-top: 1px solid var(--line); font-weight: 400; }
  thead th { font-size: 12px; color: var(--muted); border-top: 0; }
  .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  tr.unit th { font-weight: 600; padding-top: 14px; }
  tr.section th { font-weight: 500; }
  tr.skill th { padding-left: 14px; }
  tr.flat th { padding-left: 0; }
  tr.thin { color: var(--muted); }
  .sort { border: 0; background: none; padding: 0; font: inherit; color: var(--accent); cursor: pointer; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .note { font-size: 12px; margin-top: 8px; }
  .credit { font-size: 12px; margin-top: 32px; }
  .error { color: var(--bad); }
  .aside { margin-left: 0.35em; }
</style>
