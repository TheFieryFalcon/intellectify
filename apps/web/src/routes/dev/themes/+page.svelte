<script lang="ts">
  /** Every node theme and site color on the full skill trees, owned or not. Nothing is equipped or saved. */
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { themeTokens } from "@intellectify/engine";
  import { emptyProgress, type CourseProgress } from "$lib/backend";
  import TechTree from "$lib/components/TechTree.svelte";
  import { loadCourse, type CourseBundle } from "$lib/content";
  import { themeVars } from "$lib/cosmetics";
  import { loadEconomyData, type EconomyData } from "$lib/economy.svelte";
  import { computeRollups } from "$lib/practice";
  import { sampleProgress } from "$lib/sampleProgress";

  const COURSES = { specialist: "Specialist", methods: "Methods", chemistry: "Chemistry", physics: "Physics" };
  const MODES = { light: "Light", dark: "Dark" };
  const RANKS = { sample: "Sample", none: "Unranked" };

  // The choices live in the address, so a theme can be reloaded or shared as a link.
  const pick = <T extends string>(key: string, options: Record<T, string>, fallback: T): T => {
    const v = page.url.searchParams.get(key) as T | null;
    return v && v in options ? v : fallback;
  };
  const courseId = $derived(pick("course", COURSES, "specialist"));
  const mode = $derived(pick("mode", MODES, "light"));
  const ranks = $derived(pick("ranks", RANKS, "sample"));
  const theme = $derived(page.url.searchParams.get("theme"));
  const color = $derived(page.url.searchParams.get("color"));
  function set(key: string, value: string | null) {
    const q = new URLSearchParams(page.url.searchParams);
    if (value) q.set(key, value);
    else q.delete(key);
    void goto(`?${q}`, { replaceState: true, noScroll: true, keepFocus: true });
  }

  let economy = $state<EconomyData | null>(null);
  let course = $state<CourseBundle | null>(null);
  let failed = $state(false);
  loadEconomyData().then((d) => (economy = d)).catch(() => (failed = true));
  $effect(() => {
    const id = courseId;
    loadCourse(fetch, id).then((c) => { if (id === courseId) course = c; }).catch(() => (failed = true));
  });

  const themes = $derived(
    economy ? [...economy.config.shop, ...economy.config.axioms.list.flatMap((a) => a.cosmetics)].filter((c) => c.slot === "nodeTheme") : [],
  );
  const colors = $derived(economy?.config.colors ?? []);
  const progress = $derived<CourseProgress>(course && ranks === "sample" ? sampleProgress(course) : emptyProgress());

  // Recolors the whole page. One :root more than the equipped color's rule, so this one wins.
  const css = $derived.by(() => {
    const style = colors.find((c) => c.id === color)?.style;
    if (!style) return "";
    const t = themeTokens(style)[mode];
    return `<style>:root:root:root,.site-look.site-look.site-look{${themeVars(t)}color-scheme:${t.scheme}}</style>`;
  });
</script>

<svelte:head>
  <title>Theme Preview – Intellectify</title>
  <meta name="robots" content="noindex" />
  {@html css}
</svelte:head>

{#snippet choices(label: string, key: string, options: [string | null, string][], current: string | null)}
  <div class="row" role="group" aria-label={label}>
    <span class="name">{label}</span>
    <span class="options">
      {#each options as [id, name] (id)}<button aria-pressed={current === id} onclick={() => set(key, id)}>{name}</button>{/each}
    </span>
  </div>
{/snippet}

<div class="wrap wide">
  <h1>Themes</h1>
  {#if failed}<p class="error" role="alert">Couldn't load the themes, reload to try again</p>{/if}
  {@render choices("Node theme", "theme", [[null, "Default"], ...themes.map((t): [string, string] => [t.id, t.name])], theme)}
  {@render choices("Color", "color", [[null, "Yours"], ...colors.map((c): [string, string] => [c.id, c.name])], color)}
  {#if color}{@render choices("Mode", "mode", Object.entries(MODES), mode)}{/if}
  {@render choices("Course", "course", Object.entries(COURSES), courseId)}
  {@render choices("Ranks", "ranks", Object.entries(RANKS), ranks)}
  {#if course && economy}
    <div class="tree">
      <!-- Drawn anew for each theme, so an opening animation plays every time. -->
      {#key `${theme} ${course.id}`}<TechTree {course} {progress} rollups={computeRollups(course, progress)} {theme} />{/key}
    </div>
  {:else if !failed}
    <p class="muted">Loading…</p>
  {/if}
</div>

<style>
  h1 { margin: 0 0 14px; font-size: 28px; }
  .row { display: flex; gap: 12px; margin: 8px 0; font-size: 13px; }
  .name { flex: none; width: 82px; padding: 4px 0; color: var(--muted); }
  .options { display: flex; flex-wrap: wrap; gap: 4px; }
  .options button { padding: 4px 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); color: var(--ink); font-size: 13px; cursor: pointer; }
  .options button[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); font-weight: 600; }
  .tree { margin-top: 20px; }
  .error { color: var(--bad); }
  @media (max-width: 640px) { .row { flex-direction: column; gap: 2px; } }
</style>
