<script lang="ts">
  /**
   * A skill's worksheet (SPEC §16.5c): its practice questions, easiest first, to read, print or answer online.
   * Public and prerendered for search engines. No solutions: those stay in the app.
   */
  import { page } from "$app/state";
  import Markdown from "$lib/components/Markdown.svelte";
  import { setGlossarySkill } from "$lib/glossary.svelte";
  import { indexSkills } from "$lib/content";
  import { session } from "$lib/session.svelte";
  import { SITE, jsonLdScript } from "$lib/seo";

  let { data } = $props();
  setGlossarySkill(() => page.params.skill);
  const index = $derived(indexSkills(data.course));
  const entry = $derived(index.get(page.params.skill!)!);
  const qs = $derived(data.questions);
  const tiers = $derived([...new Set(qs.map((q) => q.tier))].sort());
  const tierLabel = $derived(tiers.length > 1 ? `Tiers ${tiers[0]}–${tiers[tiers.length - 1]}` : `Tier ${tiers[0]}`);
  const signedIn = $derived(!!session.user);
  const go = (href: string) => (signedIn ? href : `/login?next=${encodeURIComponent(href)}`);
  // The other worksheets in this section, for the links at the foot.
  const siblings = $derived([...index.values()].filter((e) => e.section.id === entry.section.id && e.skill.questionCount > 0 && e.skill.id !== entry.skill.id));
  const url = $derived(`${SITE}/${data.course.id}/worksheets/${page.params.skill}`);
  const jsonLd = $derived(
    jsonLdScript([
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: `${entry.skill.name} Practice Questions`,
        description: data.meta.description,
        url,
        learningResourceType: "Worksheet",
        educationalLevel: `Year ${entry.year}`,
        teaches: entry.skill.name,
        inLanguage: "en-AU",
        isAccessibleForFree: true,
        isPartOf: { "@type": "Course", name: `${data.course.name} (WACE ATAR)`, url: `${SITE}/${data.course.id}/worksheets` },
        provider: { "@type": "Organization", name: "Intellectify", url: `${SITE}/` },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Intellectify", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${data.course.name} Practice Questions`, item: `${SITE}/${data.course.id}/worksheets` },
          { "@type": "ListItem", position: 3, name: entry.skill.name, item: url },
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

<div class="wrap narrow sheet">
  <a class="back screen" href="/{data.course.id}/worksheets">← {data.course.name} practice questions</a>
  <p class="eyebrow">{data.course.name}, Unit {entry.unit}, Year {entry.year}, {entry.section.name}</p>
  <h1>{entry.skill.name}: Practice Questions</h1>
  <p class="muted meta">{qs.length} questions, {tierLabel}</p>
  <p class="lead">
    Practice questions on {entry.skill.name} for WACE ATAR {data.course.name} (Spec), easiest first: a worksheet to work on
    paper, then answer online to have it checked.
  </p>
  <p class="actions screen">
    <button class="btn" onclick={() => print()}>Print</button>
    {#if entry.skill.hasTutorial}<a class="btn" href="/{data.course.id}/learn/{entry.skill.id}">Tutorial</a>{/if}
    <a class="btn primary" href={go(`/${data.course.id}/practice/${entry.skill.id}`)}>Practice this skill</a>
  </p>

  <ol class="qs">
    {#each qs as q, i (q.id)}
      <li>
        <h2><span class="n">{i + 1}.</span> {q.title}</h2>
        <p class="tags">Tier {q.tier}, {q.calculator ? "Calculator-assumed" : "Calculator-free"}{q.written ? ", Written" : ""}</p>
        <Markdown text={q.stem} />
        {#each q.parts as p (p.id)}
          {#if p.prompt || p.options.length}
            <div class="part">
              {#if q.parts.length > 1}<span class="pid">({p.id})</span>{/if}
              {#if p.prompt}<Markdown text={p.prompt} inline />{/if}
              {#if p.options.length}
                <ol class="options">{#each p.options as o (o.id)}<li><Markdown text={o.text} inline /></li>{/each}</ol>
              {/if}
            </div>
          {/if}
        {/each}
        <a class="answer screen" href={go(q.href)}>Answer online</a>
      </li>
    {/each}
  </ol>

  <nav class="more screen" aria-label="More practice questions">
    {#if siblings.length}
      <h2>More {entry.section.name} practice questions</h2>
      <ul>{#each siblings as s (s.skill.id)}<li><a href="/{data.course.id}/worksheets/{s.skill.id}">{s.skill.name}</a></li>{/each}</ul>
    {/if}
    <p><a href="/{data.course.id}/worksheets">All {data.course.name} practice questions</a></p>
  </nav>
</div>

<style>
  .back { font-size: 13px; color: var(--muted); text-decoration: none; }
  .back:hover { color: var(--accent); }
  .eyebrow { margin: 14px 0 0; font-size: 13px; color: var(--muted); }
  h1 { font-size: 32px; margin: 4px 0 6px; }
  .meta { margin: 0 0 10px; }
  .lead { max-width: 68ch; line-height: 1.6; margin: 0 0 14px; }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 8px; }
  .qs { list-style: none; padding: 0; margin: 24px 0 0; }
  .qs > li { padding: 18px 0 20px; border-top: 1px solid var(--line); line-height: 1.6; max-width: 72ch; break-inside: avoid; }
  h2 { font-size: 19px; margin: 0 0 2px; }
  .n { color: var(--muted); font-variant-numeric: tabular-nums; margin-right: 4px; }
  .tags { margin: 0 0 8px; font-size: 13px; color: var(--muted); }
  .part { margin: 8px 0; }
  .pid { color: var(--muted); margin-right: 4px; }
  .options { list-style: upper-alpha; padding-left: 28px; margin: 6px 0 0; }
  .options li { margin: 4px 0; }
  .answer { display: inline-block; margin-top: 8px; font-size: 14px; }
  .more { margin-top: 32px; padding-top: 16px; border-top: 1px solid var(--line); }
  .more h2 { font-family: var(--font-body); font-size: 13px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
  .more ul { margin: 0 0 12px; padding-left: 18px; }
  @media print {
    :global(header), .screen { display: none !important; }
    .sheet { max-width: none; padding: 0; }
    h1 { font-size: 22pt; }
    .qs > li { border-top-color: #ccc; }
  }
</style>
