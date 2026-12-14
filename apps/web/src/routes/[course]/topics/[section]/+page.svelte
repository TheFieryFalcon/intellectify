<script lang="ts">
  /**
   * A topic (SPEC §16.5d): one syllabus section, with each skill's summary, tutorial and practice questions.
   * Public and prerendered, for searches that name a topic rather than a skill.
   */
  import { page } from "$app/state";
  import { session } from "$lib/session.svelte";
  import { SITE, jsonLdScript } from "$lib/seo";
  import { topicPath, topics } from "$lib/topics";
  import { partAnchor, type PastPartRef } from "@intellectify/content/past-paper-format";

  let { data } = $props();
  const all = $derived(topics(data.course));
  const topic = $derived(all.find((t) => t.section.id === page.params.section)!);
  const s = $derived(topic.section);
  // The unit's other topics, then the rest, for the links at the foot.
  const others = $derived(all.filter((t) => t.unit === topic.unit && t.section.id !== s.id));
  const url = $derived(`${SITE}${topicPath(data.course.id, s.id)}`);
  /** A skill's past exam questions: the list at the foot of its tutorial or practice questions, else its newest part on the paper. */
  const pastHref = (k: { id: string; hasTutorial: boolean; questionCount: number }, newest: PastPartRef) =>
    k.hasTutorial ? `/${data.course.id}/learn/${k.id}#past-exam-questions`
    : k.questionCount ? `/${data.course.id}/worksheets/${k.id}#past-exam-questions`
    : `/${data.course.id}/past-papers/${newest.year}#${partAnchor(newest.question, newest.part)}`;
  const jsonLd = $derived(
    jsonLdScript([
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${s.name}: ${data.course.name} Tutorials and Practice Questions`,
        description: data.meta.description,
        url,
        inLanguage: "en-AU",
        isAccessibleForFree: true,
        about: s.name,
        educationalLevel: `Year ${topic.year}`,
        isPartOf: { "@type": "Course", name: `${data.course.name} (WACE ATAR)`, url: `${SITE}/${data.course.id}/learn` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: s.skills.map((k, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: k.name,
            url: `${SITE}/${data.course.id}/${k.hasTutorial ? "learn" : "worksheets"}/${k.id}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Intellectify", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${data.course.name} Tutorials`, item: `${SITE}/${data.course.id}/learn` },
          { "@type": "ListItem", position: 3, name: s.name, item: url },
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
  <a class="back" href="/{data.course.id}/learn">← {data.course.name} tutorials</a>
  <p class="eyebrow">{data.course.name}, Unit {topic.unit}, Year {topic.year}, Section {s.code}</p>
  <h1>{s.name}</h1>
  <p class="muted meta">{s.skills.length} skills, {topic.questions} practice questions</p>

  <ol class="skills">
    {#each s.skills as k (k.id)}
      {@const past = data.pastParts[k.id] ?? []}
      <li>
        <h2>
          {#if k.hasTutorial}<a href="/{data.course.id}/learn/{k.id}">{k.name}</a>
          {:else if k.questionCount}<a href="/{data.course.id}/worksheets/{k.id}">{k.name}</a>
          {:else}{k.name}{/if}
        </h2>
        <p class="muted">{k.summary}</p>
        {#if k.hasTutorial || k.questionCount || past.length}
          <p class="links">
            {#if k.hasTutorial}<a href="/{data.course.id}/learn/{k.id}">Tutorial</a>{/if}
            {#if k.questionCount}<a href="/{data.course.id}/worksheets/{k.id}">{k.questionCount} practice questions</a>{/if}
            {#if past.length}<a href={pastHref(k, past[0]!)}>{past.length} past exam {past.length === 1 ? "question" : "questions"}</a>{/if}
          </p>
        {/if}
      </li>
    {/each}
  </ol>

  <nav class="more" aria-label="More topics">
    {#if others.length}
      <h2>More Unit {topic.unit} topics</h2>
      <ul>{#each others as t (t.section.id)}<li><a href={topicPath(data.course.id, t.section.id)}>{t.section.name}</a></li>{/each}</ul>
    {/if}
    <p><a href="/{data.course.id}/learn">All {data.course.name} tutorials</a></p>
    <p><a href="/{data.course.id}/worksheets">All {data.course.name} practice questions</a></p>
  </nav>

  {#if !session.user}
    <p class="cta"><a class="btn primary" href="/login">Start practicing</a></p>
  {/if}
</div>

<style>
  .back { font-size: 13px; color: var(--muted); text-decoration: none; }
  .back:hover { color: var(--accent); }
  .eyebrow { margin: 14px 0 0; font-size: 13px; color: var(--muted); }
  h1 { font-size: 32px; margin: 4px 0 6px; }
  .meta { margin: 0 0 10px; }
  .skills { list-style: none; padding: 0; margin: 20px 0 0; }
  .skills > li { padding: 14px 0; border-top: 1px solid var(--line); }
  .skills h2 { font-family: var(--font-body); font-size: 16px; font-weight: 600; margin: 0; }
  .skills h2 a { color: var(--ink); text-decoration: none; }
  .skills h2 a:hover { color: var(--accent); }
  .skills p { margin: 2px 0 0; font-size: 14px; line-height: 1.5; max-width: 68ch; }
  .links { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 6px !important; }
  .more { margin-top: 28px; padding-top: 16px; border-top: 1px solid var(--line); }
  .more h2 { font-family: var(--font-body); font-size: 13px; font-weight: 600; color: var(--muted); margin: 0 0 6px; }
  .more ul { margin: 0 0 12px; padding-left: 18px; }
  .more p { margin: 4px 0; }
  .cta { margin-top: 32px; }
</style>
