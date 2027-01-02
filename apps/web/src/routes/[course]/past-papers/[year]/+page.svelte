<script lang="ts">
  /**
   * One past paper (SPEC §8.7): read it, then Mark my paper to enter points part by part against SCSA's key.
   * Difficulty, skill tags and the key show only in mark mode, so the paper gives no hints. Public and prerendered.
   */
  import { page } from "$app/state";
  import Markdown from "$lib/components/Markdown.svelte";
  import { indexSkills } from "$lib/content";
  import { DIFFICULTY_LABEL, difficultyStep, partAnchor, partLabel } from "@intellectify/content/past-paper-format";
  import { markKey, mergeEntered, paperResult, percent } from "$lib/pastPapers";
  import { pastPaperMarks } from "$lib/pastPaperMarks.svelte";
  import { session } from "$lib/session.svelte";
  import { SITE, jsonLdScript } from "$lib/seo";

  let { data } = $props();
  const paper = $derived(data.paper);
  const course = $derived(data.course);
  const skills = $derived(indexSkills(course));
  const total = $derived(paper.sections.reduce((t, s) => t + s.points, 0));
  const store = $derived(pastPaperMarks(course.id));
  const saved = $derived(store?.loaded && !store.failed ? store.marks.papers[paper.year] : undefined);
  const signedIn = $derived(!!session.user);

  /** Mark mode: the boxes, as typed. */
  let marking = $state(false);
  let draft = $state<Record<string, string>>({});
  let asking = $state(false);
  let saving = $state(false);
  let saveError = $state("");

  const parts = $derived(paper.sections.flatMap((s) => s.questions.flatMap((q) => q.parts.map((p) => ({ key: markKey(q.number, p.id), max: p.points })))));
  const valueOf = (text: string | undefined, max: number): number | null | "bad" => {
    const t = (text ?? "").trim();
    if (!t) return null;
    const v = Number(t);
    return Number.isFinite(v) && v >= 0 && v <= max && Number.isInteger(v * 2) ? v : "bad";
  };
  const entered = $derived.by(() => {
    const out: Record<string, number> = {};
    for (const p of parts) {
      const v = valueOf(draft[p.key], p.max);
      if (typeof v === "number") out[p.key] = v;
    }
    return out;
  });
  const bad = $derived(parts.filter((p) => valueOf(draft[p.key], p.max) === "bad").map((p) => p.key));
  const empty = $derived(parts.filter((p) => valueOf(draft[p.key], p.max) === null).length);
  const live = $derived(paperResult(paper, marking ? { parts: entered, updated: 0 } : saved));

  /** The saved points when marking started, to tell what was changed here from what another device saved. */
  let started: Record<string, number> = {};
  function startMarking() {
    started = { ...saved?.parts };
    draft = Object.fromEntries(Object.entries(saved?.parts ?? {}).map(([k, v]) => [k, String(v)]));
    saveError = "";
    marking = true;
  }
  function save() {
    if (bad.length) return;
    if (empty && empty < parts.length) asking = true;
    else void commit(empty === parts.length ? "clear" : "keep");
  }
  async function commit(how: "zero" | "keep" | "clear") {
    asking = false;
    if (!store) return;
    await store.refresh().catch(() => {});
    const out = mergeEntered(entered, started, saved?.parts ?? {});
    if (how === "zero") for (const p of parts) out[p.key] ??= 0;
    saving = true;
    saveError = "";
    try {
      await store.save(paper.year, how === "clear" ? null : { parts: out, updated: Date.now() });
      marking = false;
    } catch (e) {
      saveError = (e as Error).message;
    }
    saving = false;
  }

  const sectionLabels = (s: (typeof paper.sections)[number]) =>
    [`${s.readingMinutes} minutes reading`, `${s.workingMinutes} minutes working`, `${s.points} points`, `${s.weight}% of the exam`].join(", ");
  const tagHref = (id: string) => {
    const k = skills.get(id)?.skill;
    return k?.hasTutorial ? `/${course.id}/learn/${id}` : k && k.questionCount > 0 ? `/${course.id}/worksheets/${id}` : null;
  };

  const url = $derived(`${SITE}/${course.id}/past-papers/${paper.year}`);
  const jsonLd = $derived(
    jsonLdScript([
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: `${paper.year} WACE ${course.name} Exam`,
        description: data.meta.description,
        url,
        learningResourceType: "Exam",
        educationalLevel: "Year 12",
        inLanguage: "en-AU",
        isAccessibleForFree: true,
        copyrightHolder: { "@type": "Organization", name: "School Curriculum and Standards Authority" },
        provider: { "@type": "Organization", name: "Intellectify", url: `${SITE}/` },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Intellectify", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${course.name} Past Papers`, item: `${SITE}/${course.id}/past-papers` },
          { "@type": "ListItem", position: 3, name: String(paper.year), item: url },
        ],
      },
    ]),
  );
  const sectionTally = (id: string) => live.sections.find((s) => s.id === id)!.tally;
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <link rel="canonical" href={url} />
  {@html jsonLd}
</svelte:head>

<div class="wrap narrow sheet">
  <a class="back screen" href="/{course.id}/past-papers">← {course.name} past papers</a>
  <p class="eyebrow">WACE ATAR, Units 3 and 4, {total} points</p>
  <h1>{paper.year} {course.name} Exam</h1>
  <p class="actions screen">
    <button class="btn" onclick={() => print()}>Print</button>
    {#if marking}
      <button class="btn quiet" onclick={() => (marking = false)}>Cancel</button>
    {:else if saved}
      <button class="btn primary" onclick={startMarking} disabled={!store?.loaded || store.failed}>Edit marks</button>
    {:else}
      <button class="btn primary" onclick={startMarking} disabled={!store?.loaded}>Mark my paper</button>
    {/if}
  </p>
  <p class="credit muted">© School Curriculum and Standards Authority. <a href={paper.source} rel="noopener">SCSA's paper and marking key</a></p>
  {#if store?.failed}<p class="error" role="alert">Couldn't load your marks, so nothing can be saved. <button class="btn link" onclick={() => location.reload()}>Reload</button></p>{/if}

  {#if marking || saved}
    <div class="totals" class:sticky={marking} aria-live="polite">
      {#each paper.sections as s (s.id)}
        {@const t = sectionTally(s.id)}
        <span>{s.name} {t.earned} / {t.available || s.points}{#if t.available}<span class="muted aside">({percent(t.earned / t.available)})</span>{/if}</span>
      {/each}
      <span class="exam">Exam {percent(live.score)}{#if live.partial}<span class="muted aside">{live.partial}</span>{/if}</span>
      {#if marking}
        <span class="save">
          {#if !signedIn}<a class="signin" href="/login?next={encodeURIComponent(page.url.pathname)}">Sign in to save and see your strengths and weaknesses</a>{/if}
          <button class="btn primary" onclick={save} disabled={saving || bad.length > 0}>{saving ? "Saving" : "Save"}</button>
        </span>
      {/if}
    </div>
    {#if saveError}<p class="error" role="alert">{saveError}</p>{/if}
  {/if}

  {#each paper.sections as s (s.id)}
    <section>
      <h2>{s.name}</h2>
      <p class="labels muted">{sectionLabels(s)}</p>
      {#each s.questions as q (q.number)}
        <article class="question" id="q{q.number}">
          <h3><span>Question {q.number}</span><span class="pts muted">{q.points} points</span></h3>
          {#if q.stem}<Markdown text={q.stem} />{/if}
          {#each q.parts as p (p.id)}
            {@const key = markKey(q.number, p.id)}
            {@const got = saved?.parts[key]}
            <div class="part" id={partAnchor(q.number, p.id)} class:short={!marking && got !== undefined && got < p.points}>
              <div class="prompt">
                {#if p.id}<span class="label">({p.id.split(".").join(")(")})</span>{/if}
                <div class="text">{#if p.prompt}<Markdown text={p.prompt} />{/if}</div>
                <span class="pts muted">{#if !marking && got !== undefined}<strong>{got}</strong> / {p.points}{:else if p.id}{p.points} {p.points === 1 ? "point" : "points"}{/if}</span>
              </div>
              {#if marking}
                <p class="tags">
                  <span class="diff step-chip s{difficultyStep(p.difficulty)}">{DIFFICULTY_LABEL[p.difficulty]}</span>
                  {#each p.skills as id (id)}
                    {@const href = tagHref(id)}
                    {@const name = skills.get(id)?.skill.name ?? id}
                    {#if href}<a {href}>{name}</a>{:else}<span>{name}</span>{/if}
                  {/each}
                </p>
                <div class="key">
                  <Markdown text={p.key} />
                  {#if p.keyNote}<div class="note"><Markdown text={`**Corrected.** ${p.keyNote}`} /></div>{/if}
                </div>
                <label class="box" class:bad={bad.includes(key)}>
                  <input inputmode="decimal" autocomplete="off" aria-label="Points for {partLabel(q.number, p.id)}" bind:value={draft[key]} placeholder="_" />
                  <span>/ {p.points}</span>
                </label>
              {/if}
            </div>
          {/each}
        </article>
      {/each}
    </section>
  {/each}
</div>

{#if asking}
  <div class="overlay" role="dialog" aria-modal="true" aria-labelledby="ask-title">
    <div class="dialog">
      <p id="ask-title">{empty} {empty === 1 ? "part has" : "parts have"} no points. Count {empty === 1 ? "it" : "them"} as 0, or leave {empty === 1 ? "it" : "them"} out?</p>
      <div class="dialog-actions">
        <button class="btn quiet" onclick={() => (asking = false)}>Cancel</button>
        <button class="btn" onclick={() => commit("keep")}>Leave out</button>
        <button class="btn primary" onclick={() => commit("zero")}>Count as 0</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .back { font-size: 13px; color: var(--muted); text-decoration: none; }
  .back:hover { color: var(--accent); }
  .eyebrow { margin: 14px 0 0; font-size: 13px; color: var(--muted); }
  h1 { font-size: 32px; margin: 4px 0 10px; }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 8px; }
  .credit { font-size: 12px; margin: 0 0 12px; }
  .error { color: var(--bad); font-size: 14px; }
  .totals { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; padding: 10px 0; margin: 8px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); font-size: 14px; font-variant-numeric: tabular-nums; background: var(--bg); }
  .totals.sticky { position: sticky; top: 0; z-index: 5; }
  .exam { font-weight: 600; }
  .save { margin-left: auto; display: flex; align-items: center; gap: 12px; }
  .signin { font-size: 13px; }
  section { margin-top: 28px; }
  h2 { font-size: 24px; margin: 0; }
  .labels { font-size: 13px; margin: 2px 0 6px; }
  .question { padding: 18px 0 8px; border-top: 1px solid var(--line); line-height: 1.6; break-inside: avoid-page; scroll-margin-top: 70px; }
  h3 { display: flex; justify-content: space-between; gap: 12px; font-size: 18px; margin: 0 0 6px; }
  .pts { font-family: var(--font-body); font-size: 13px; font-weight: 400; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .pts strong { color: var(--ink); }
  .part { margin: 10px 0 14px; scroll-margin-top: 70px; }
  .part.short .pts strong { color: var(--bad); }
  .prompt { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: baseline; }
  .label { font-weight: 500; }
  .text { min-width: 0; }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; font-size: 12px; }
  .tags > * { padding: 1px 8px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); text-decoration: none; }
  .tags > .diff { background: color-mix(in srgb, var(--step) 12%, var(--surface)); color: var(--step); }
  .key { margin: 6px 0; padding: 10px 12px; border-left: 3px solid var(--line); background: var(--surface); font-size: 14px; }
  .note { margin: 8px 0 0; font-size: 13px; }
  .box { display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .box input { width: 3.5em; padding: 6px 8px; font: inherit; text-align: right; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); color: var(--ink); }
  .box.bad input { border-color: var(--bad); }
  .overlay { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: 16px; background: rgba(10, 14, 22, 0.5); }
  .dialog { width: min(420px, 100%); padding: 20px; border-radius: 14px; background: var(--surface); border: 1px solid var(--line); }
  .dialog p { margin: 0 0 16px; }
  .dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
  @media print {
    :global(header), .screen, .save { display: none !important; }
    .sheet { max-width: none; padding: 0; }
    .totals { position: static; }
  }
  .aside { margin-left: 0.35em; }
  .key :global(ul) { list-style: none; padding-left: 0; }
</style>
