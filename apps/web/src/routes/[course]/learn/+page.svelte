<script lang="ts">
  /**
   * Every tutorial in the course, by unit and section (SPEC §3.1). Public, like the tutorials themselves,
   * so search engines can find them all from one page.
   */
  import { session } from "$lib/session.svelte";
  import { SITE, jsonLdScript } from "$lib/seo";
  import { topicPath } from "$lib/topics";

  let { data } = $props();
  const units = $derived(
    data.course.units
      .map((u) => ({ ...u, sections: u.sections.map((s) => ({ ...s, skills: s.skills.filter((k) => k.hasTutorial) })).filter((s) => s.skills.length) }))
      .filter((u) => u.sections.length),
  );
  const count = $derived(units.reduce((a, u) => a + u.sections.reduce((b, s) => b + s.skills.length, 0), 0));
  const url = $derived(`${SITE}/${data.course.id}/learn`);
  const jsonLd = $derived(
    jsonLdScript({
      "@context": "https://schema.org",
      "@type": "Course",
      name: `${data.course.name} (WACE ATAR)`,
      description: data.meta?.description,
      url,
      inLanguage: "en-AU",
      isAccessibleForFree: true,
      provider: { "@type": "Organization", name: "Intellectify", url: `${SITE}/` },
      hasPart: units.flatMap((u) => u.sections.flatMap((s) => s.skills.map((k) => ({ "@type": "LearningResource", name: k.name, url: `${url}/${k.id}` })))),
    }),
  );
</script>

<svelte:head>
  <title>{data.course.name} Tutorials for WACE ATAR · Intellectify</title>
  <link rel="canonical" href={url} />
  {@html jsonLd}
</svelte:head>

<div class="wrap narrow">
  {#if session.user}<a class="back" href="/{data.course.id}">← {data.course.name}</a>{:else}<a class="back" href="/">← Intellectify</a>{/if}
  <h1>{data.course.name} Tutorials</h1>
  <p class="muted meta">{count} tutorials, Years 11 and 12</p>
  <p class="lead">
    Free tutorials for every WACE ATAR {data.course.name} (Spec) skill, each from first principles to a typical exam question, with
    worked examples. Each skill also has <a href="/{data.course.id}/worksheets">practice questions</a> to print or answer online.
  </p>

  {#each units as u (u.number)}
    <section>
      <h2>Unit {u.number} <span class="muted">Year {u.year}</span></h2>
      {#each u.sections as s (s.id)}
        <h3><a href={topicPath(data.course.id, s.id)}>{s.name}</a></h3>
        <ul>
          {#each s.skills as k (k.id)}
            <li>
              <a href="/{data.course.id}/learn/{k.id}">{k.name}</a>
              <p class="muted">{k.summary}</p>
            </li>
          {/each}
        </ul>
      {/each}
    </section>
  {/each}

  {#if !session.user}
    <p class="cta"><a class="btn primary" href="/login">Start practicing</a></p>
  {/if}
</div>

<style>
  .back { font-size: 13px; color: var(--muted); text-decoration: none; }
  .back:hover { color: var(--accent); }
  h1 { font-size: 32px; margin: 6px 0 8px; }
  .meta { margin: 0 0 8px; }
  .lead { max-width: 68ch; line-height: 1.6; }
  section { margin-top: 28px; }
  h2 { font-size: 22px; margin: 0 0 4px; padding-bottom: 6px; border-bottom: 1px solid var(--line); }
  h2 .muted { font-size: 14px; font-family: var(--font-body); font-weight: 400; margin-left: 6px; }
  h3 { font-family: var(--font-body); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin: 18px 0 6px; }
  h3 a { color: inherit; text-decoration: none; }
  h3 a:hover { color: var(--accent); }
  ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  li { padding: 8px 0; }
  li a { font-weight: 600; text-decoration: none; color: var(--ink); }
  li a:hover { color: var(--accent); }
  li p { margin: 2px 0 0; font-size: 14px; line-height: 1.5; }
  .cta { margin-top: 36px; }
</style>
