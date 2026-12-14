<script lang="ts">
  import PastExamQuestions from "$lib/components/pastPapers/PastExamQuestions.svelte";
  import { setGlossarySkill } from "$lib/glossary.svelte";
  import { page } from "$app/state";
  import Markdown from "$lib/components/Markdown.svelte";
  import ReportButton from "$lib/components/ReportButton.svelte";
  import { indexSkills } from "$lib/content";
  import { profileFor } from "$lib/profile.svelte";
  import { readingSeconds } from "$lib/reading";
  import { session } from "$lib/session.svelte";
  import { SITE, jsonLdScript } from "$lib/seo";
  import { topicPath } from "$lib/topics";

  let { data } = $props();
  const index = $derived(indexSkills(data.course));
  const entry = $derived(index.get(page.params.skill));
  setGlossarySkill(() => page.params.skill);
  const prereqs = $derived((entry?.skill.prereqs ?? []).map((id) => index.get(id)?.skill).filter((k) => k !== undefined));
  // Tutorials are public (SPEC §3.1): signed out, links to pages behind sign-in go to the tutorials list or the login page.
  const signedIn = $derived(!!session.user);
  // The course's tutorials in map order, for the links to the previous and next one.
  const tutorials = $derived([...index.values()].filter((e) => e.skill.hasTutorial));
  const at = $derived(tutorials.findIndex((e) => e.skill.id === page.params.skill));
  const prev = $derived(at > 0 ? tutorials[at - 1] : undefined);
  const next = $derived(at >= 0 ? tutorials[at + 1] : undefined);
  const practiceHref = $derived(`/${data.course.id}/practice/${page.params.skill}`);
  const url = $derived(`${SITE}/${data.course.id}/learn/${page.params.skill}`);
  /** schema.org data: a free tutorial in the course, and where it sits (SPEC §16.5b). */
  const jsonLd = $derived.by(() => {
    if (!entry) return "";
    const ld = [
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: entry.skill.name,
        description: entry.skill.summary,
        url,
        learningResourceType: "Tutorial",
        educationalLevel: `Year ${entry.year}`,
        inLanguage: "en-AU",
        isAccessibleForFree: true,
        teaches: entry.skill.name,
        isPartOf: { "@type": "Course", name: `${data.course.name} (WACE ATAR)`, url: `${SITE}/${data.course.id}/learn` },
        provider: { "@type": "Organization", name: "Intellectify", url: `${SITE}/` },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Intellectify", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${data.course.name} Tutorials`, item: `${SITE}/${data.course.id}/learn` },
          { "@type": "ListItem", position: 3, name: entry.skill.name, item: url },
        ],
      },
    ];
    // The terms it defines, for "what is …" searches.
    const terms = data.tutorial?.terms ?? [];
    if (terms.length)
      ld.push({
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: `${entry.skill.name}: key terms`,
        url,
        hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.definition })),
      } as never);
    return jsonLdScript(ld);
  });
  // Loaded with the page (+page.ts), so the built page has the tutorial in it.
  const tutorial = $derived(data.tutorial);

  // Reading a tutorial earns 40 XP the first time per skill (SPEC §12.4), once the student has reached the
  // end and spent the time it takes to read it at 600 words a minute, counting only while the page is in view.
  const profile = $derived(profileFor(session.backend, session.user));
  let end = $state<HTMLElement | null>(null);
  let earned = $state(0);
  let reachedEnd = $state(false);
  let readFor = $state(0);
  const needed = $derived(tutorial ? readingSeconds(tutorial.markdown) : Infinity);
  $effect(() => {
    void page.params.skill;
    reachedEnd = false;
    readFor = 0;
    earned = 0;
  });
  $effect(() => {
    if (!tutorial) return;
    const tick = setInterval(() => {
      if (document.visibilityState === "visible" && document.hasFocus()) readFor += 1;
    }, 1000);
    return () => clearInterval(tick);
  });
  $effect(() => {
    const el = end;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) reachedEnd = true;
    });
    seen.observe(el);
    return () => seen.disconnect();
  });
  let granting = false;
  $effect(() => {
    const p = profile;
    const skill = page.params.skill;
    if (!p?.loaded || !skill || !reachedEnd || readFor < needed || earned || granting) return;
    granting = true;
    void p.grantTutorial(data.course.id, skill).then((xp) => {
      earned = xp;
      granting = false;
    });
  });
</script>

<svelte:head>
  <title>{data.meta?.title ?? "Tutorial · Intellectify"}</title>
  <link rel="canonical" href={url} />
  {@html jsonLd}
</svelte:head>

<div class="wrap narrow">
  {#if signedIn}
    <a class="back" href="/{data.course.id}/skill/{page.params.skill}">← {entry?.skill.name ?? "Skill"}</a>
  {:else}
    <a class="back" href="/{data.course.id}/learn">← {data.course.name} tutorials</a>
  {/if}
  {#if tutorial === undefined}
    <p class="muted">Loading…</p>
  {:else if tutorial === null}
    <h1>{entry?.skill.name}</h1>
    <p class="muted">No tutorial yet</p>
  {:else}
    <article>
      {#if entry}<p class="eyebrow">{data.course.name}, Unit {entry.unit}, Year {entry.year}, <a href={topicPath(data.course.id, entry.section.id)}>{entry.section.name}</a></p>{/if}
      <h1>{entry?.skill.name}</h1>
      {#if entry}
        <p class="meta">
          <span class="dp">{[...entry.skill.dotPoints, ...entry.skill.reviewDotPoints].join(", ")}</span>
          {#if prereqs.length || entry.skill.external.length}
            <span class="label">Builds on</span>
            {#each prereqs as k (k.id)}
              {#if k.hasTutorial || signedIn}<a class="chip" href="/{data.course.id}/{k.hasTutorial ? "learn" : "skill"}/{k.id}">{k.name}</a>{:else}<span class="chip">{k.name}</span>{/if}
            {/each}
            {#each entry.skill.external as e (e.dotPoints.join())}<span class="chip ext" title={e.note}>Methods {e.dotPoints.join(", ")}</span>{/each}
          {/if}
        </p>
      {/if}
      <Markdown text={tutorial.markdown} />
    </article>
    <p class="end" bind:this={end}>
      {#if earned}<span class="xp">+{earned} XP</span>{/if}
      {#if entry?.skill.questionCount}<a class="btn" href="/{data.course.id}/worksheets/{page.params.skill}">Practice questions</a>{/if}
      {#if signedIn}
        <a class="btn primary" href={practiceHref}>Practice this skill</a>
        <ReportButton course={data.course.id} tutorial={page.params.skill!} />
      {:else}
        <a class="btn primary" href="/login?next={encodeURIComponent(practiceHref)}">Practice this skill</a>
      {/if}
    </p>
  {/if}
  <PastExamQuestions course={data.course.id} parts={data.pastParts} />
  {#if prev || next}
    <nav class="pager" aria-label="Other tutorials">
      {#if prev}<a class="prev" href="/{data.course.id}/learn/{prev.skill.id}"><span class="muted">Previous</span>{prev.skill.name}</a>{:else}<span></span>{/if}
      {#if next}<a class="next" href="/{data.course.id}/learn/{next.skill.id}"><span class="muted">Next</span>{next.skill.name}</a>{/if}
    </nav>
  {/if}
</div>

<style>
  .back { font-size: 13px; color: var(--muted); text-decoration: none; }
  .back:hover { color: var(--accent); }
  h1 { font-size: 30px; margin: 2px 0 8px; }
  .eyebrow { margin: 14px 0 0; font-size: 13px; color: var(--muted); line-height: 1.5; }
  .eyebrow a { color: inherit; text-decoration: none; }
  .eyebrow a:hover { color: var(--accent); }
  .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 0 0 18px; font-size: 13px; color: var(--muted); }
  .dp { font-variant-numeric: tabular-nums; margin-right: 8px; }
  .label { text-transform: uppercase; letter-spacing: 0.06em; font-size: 11px; }
  .chip { padding: 2px 9px; border: 1px solid var(--line); border-radius: 999px; color: var(--ink); text-decoration: none; background: var(--surface); }
  a.chip:hover { border-color: var(--accent); color: var(--accent); }
  .chip.ext { color: var(--muted); }
  article { line-height: 1.65; max-width: 68ch; }
  article :global(h2) { font-size: 20px; margin: 28px 0 8px; }
  article :global(h3) { font-family: var(--font-body); font-size: 15px; font-weight: 600; margin: 20px 0 6px; }
  article :global(strong) { font-weight: 600; }
  article :global(ul) { padding-left: 20px; }
  article :global(li) { margin: 4px 0; }
  article :global(blockquote) { margin: 12px 0; padding: 8px 14px; border-left: 3px solid var(--accent); background: var(--accent-soft); border-radius: 0 8px 8px 0; }
  article :global(table) { border-collapse: collapse; margin: 10px 0; }
  article :global(th), article :global(td) { border: 1px solid var(--line); padding: 6px 10px; }
  .xp { color: var(--accent); font-weight: 600; font-size: 14px; }
  .pager { max-width: 68ch; margin-top: 36px; padding-top: 16px; border-top: 1px solid var(--line); display: flex; justify-content: space-between; gap: 16px; }
  .pager a { display: flex; flex-direction: column; gap: 2px; text-decoration: none; color: var(--ink); font-weight: 500; max-width: 48%; }
  .pager a:hover { color: var(--accent); }
  .pager .next { text-align: right; margin-left: auto; }
  .pager span.muted { font-size: 12px; font-weight: 400; }
  .end { max-width: 68ch; margin-top: 28px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
</style>
