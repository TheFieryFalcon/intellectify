<script lang="ts">
  import AuthGate from "$lib/components/AuthGate.svelte";
  import { gate } from "$lib/gate.svelte";
  import { currentMoment, dismissMoment, toasts } from "$lib/celebrations.svelte";
  import { fx } from "$lib/fx.svelte";
  import AxiomMoment from "$lib/components/economy/AxiomMoment.svelte";
  import CelebrationArt from "$lib/components/economy/CelebrationArt.svelte";
  import ConjectureMoment from "$lib/components/economy/ConjectureMoment.svelte";
  import CountUp from "$lib/components/economy/CountUp.svelte";
  import LemmaIcon from "$lib/components/economy/LemmaIcon.svelte";
  import { emptyEquipped, equippedColors, lemmasLong } from "@intellectify/engine";
  import { themeCss } from "$lib/cosmetics";
  import { cosmetics } from "$lib/economy.svelte";
  import "$lib/archive.css";
  import "$lib/archive-tokens.css";
  import { archiveStage } from "$lib/archiveStage";
  import Constellations from "$lib/components/economy/Constellations.svelte";
  // The site's fonts, served from this site rather than a font CDN: no extra connections before text shows,
  // and visitors' addresses aren't sent to a third party (SPEC §16.1). The weights app.css uses. Each file declares
  // every script with its unicode-range, and a browser downloads only the ones a page shows.
  import "@fontsource/inter/400.css";
  import "@fontsource/inter/500.css";
  import "@fontsource/inter/600.css";
  import "@fontsource/stix-two-text/400.css";
  import "@fontsource/stix-two-text/400-italic.css";
  import "@fontsource/stix-two-text/500.css";
  import "@fontsource/stix-two-text/600.css";
  import "../app.css";
  import "katex/dist/katex.min.css";
  import { browser } from "$app/environment";
  import { beforeNavigate, goto } from "$app/navigation";
  import { page, updated } from "$app/state";
  import MissedToast from "$lib/components/game/MissedToast.svelte";
  import { missedTurns } from "$lib/game/missed.svelte";
  import LevelBadge from "$lib/components/LevelBadge.svelte";
  import Logo from "$lib/components/Logo.svelte";
  import TierCelebration from "$lib/components/TierCelebration.svelte";
  import TierGem from "$lib/components/TierGem.svelte";
  import YearKeeper from "$lib/components/year/YearKeeper.svelte";
  import YearReviewCard from "$lib/components/year/YearReviewCard.svelte";
  import { profileFor } from "$lib/profile.svelte";
  import { courseLabel, loadCourseIndex, type CourseEntry } from "$lib/courses";
  import { markingFor, markingToasts } from "$lib/marking.svelte";
  import { session, startSession } from "$lib/session.svelte";
  import { isPrerenderedPath, isPreviewPath, isPublicPath } from "$lib/routes";
  import { SITE_DESCRIPTION } from "$lib/seo";

  let { children } = $props();
  // Firebase runs in the browser only; public pages are also rendered at build time (SPEC §16.5b).
  if (browser) startSession();

  const profile = $derived(profileFor(session.backend, session.user));
  // Free-response marking runs in the background wherever the student is (SPEC §10.2).
  const marking = $derived(markingFor(session.backend, session.user));
  /** A link per course signed up to (SPEC §2.2), default first; Specialist until the profile loads. */
  let courseList = $state<CourseEntry[]>([]);
  $effect(() => {
    if (session.user) void loadCourseIndex(fetch).then((l) => (courseList = l));
  });
  const navCourses = $derived.by(() => {
    if (!profile?.loaded) return ["specialist"];
    const d = profile.defaultCourse;
    return [d, ...profile.enrolled.filter((c) => c !== d)];
  });
  /** Marking opens a course with an answer waiting, else the default course. */
  const markingCourse = $derived(marking?.jobs.find((j) => j.status === "pending" || j.appeal?.status === "pending")?.course ?? navCourses[0]);

  $effect(() => {
    if (!markingToasts.length) return;
    const t = setTimeout(() => markingToasts.shift(), 6000);
    return () => clearTimeout(t);
  });

  // Toasts, one at a time: rank-up, then achievement, then level-up (SPEC §12.1, §13.11).
  const shownToast = $derived(toasts[0] ?? null);
  $effect(() => {
    if (!shownToast) return;
    const t = setTimeout(() => toasts.shift(), 10_000);
    return () => clearTimeout(t);
  });
  // Full-screen moments, one at a time: level tier, Axiom, Conjecture, WACE Rewind.
  const moment = $derived(currentMoment());
  const economy = $derived(profile?.economy ?? null);
  const rewards = $derived(!!economy && economy.visible && !economy.failed);
  // The equipped color recolors the whole site (SPEC §13.8); it shows even with rewards hidden.
  const colorCss = $derived.by(() => {
    const { light, dark } = equippedColors(economy?.state.equipped ?? emptyEquipped());
    const style = (id: string | null) => (id ? (cosmetics.colors[id]?.style ?? null) : null);
    const css = themeCss(style(light), style(dark));
    return css ? `<style>${css}</style>` : "";
  });
  const onHub = $derived(page.url.pathname.startsWith("/lemmas") && rewards && !!economy?.loaded);
  const stage = $derived(archiveStage(economy));
  // The equipped answer celebration plays over the page for a moment.
  let playing = $state<{ id: string; at: number } | null>(null);
  $effect(() => {
    const p = fx.play;
    if (!p) return;
    playing = { id: p.id, at: p.at };
    const t = setTimeout(() => (playing = null), 2300);
    return () => clearTimeout(t);
  });

  // One description per page (SPEC §16.5b): the page's own, or the site's. Prerendered pages have it as built.
  const description = $derived(page.data.meta?.description ?? SITE_DESCRIPTION);

  const publicRoute = $derived(isPublicPath(page.url.pathname));
  const prerendered = $derived(isPrerenderedPath(page.url.pathname));
  /** Opens signed out: a public page, or a page that shows a read-only preview until sign-in (a shared problem). */
  const openRoute = $derived(publicRoute || isPreviewPath(page.url.pathname));
  $effect(() => {
    if (session.ready && !session.user && !openRoute) goto(`/login?next=${encodeURIComponent(page.url.pathname + page.url.search)}`, { replaceState: true });
  });
  // Onboarding: signed-in students give their maths mark once, before anything else (SPEC §5.3).
  $effect(() => {
    if (profile?.loaded && !profile.failed && (!profile.profile.placement?.tiers || (session.user?.google && !profile.profile.nameSet)) && !publicRoute && !page.url.pathname.startsWith("/onboarding") && !page.url.pathname.startsWith("/dev"))
      goto("/onboarding", { replaceState: true });
  });

  // After a deploy, an open tab is still running the old version. Load the new one at the next page change
  // (a full load, not an in-app one), so old code never keeps saving progress (SPEC §17.2).
  beforeNavigate(({ willUnload, to }) => {
    if (updated.current && !willUnload && to?.url) location.href = to.url.href;
  });
</script>

<!-- A page's own description (its load's `meta`), else the site's (SPEC §16.5b). -->
<svelte:head>
  <meta name="description" content={description} />
  <meta property="og:title" content={page.data.meta?.title ?? "Intellectify"} />
  <meta property="og:description" content={description} />
  {@html colorCss}
</svelte:head>

<!-- On the Lemmas hub the whole page, header included, takes the archive look (SPEC §13.11). -->
<div class="page" class:archive={onHub} data-era={onHub ? stage.era : undefined} data-night={onHub && stage.night ? stage.night : undefined} data-stars={onHub && stage.stars ? stage.stars : undefined}>
{#if onHub && stage.stars}<Constellations count={stage.stars} />{/if}
<header>
  <div class="bar">
    <a class="brand" href="/"><Logo size={26} />Intellectify</a>
    {#if session.user}
      <nav>
        {#each navCourses as c (c)}<a href="/{c}">{courseLabel(c, courseList)}</a>{/each}
        {#if marking?.waiting}<a class="marking" href="/{markingCourse}/marked" title="Written answers waiting for a mark">Marking {marking.waiting}</a>{/if}
        <a href="/leaderboards">Leaderboards</a>
        {#if rewards}<a href="/lemmas">Lemmas</a>{/if}
        <a class="profile" href="/profile/{session.user.uid}">Profile{#if profile?.loaded}<LevelBadge progress={profile.progress} xp={profile.profile.xp} bar />{/if}</a>
        {#if rewards && economy?.loaded}
          <a class="balance" href="/lemmas" title={lemmasLong(economy.balance)} aria-label="Lemmas: {lemmasLong(economy.balance)}{economy.toProve ? ', Axiom to prove' : ''}">
            <CountUp value={economy.balance} /><LemmaIcon id={economy.state.equipped.lemmaIcon} />
            {#if economy.toProve}<span class="pip" aria-hidden="true"></span>{/if}
          </a>
        {/if}
        <a class="settings" href="/settings">Settings</a>
        <button class="btn link signout" onclick={() => session.backend?.signOut()}>Sign out</button>
      </nav>
    {:else if session.ready && !page.url.pathname.startsWith("/login")}
      <nav class="visitor">
        <a href="/specialist/learn">Tutorials</a>
        <a href="/specialist/past-papers">Past papers</a>
        <a class="btn primary" href="/login">Sign in</a>
      </nav>
    {/if}
  </div>
  {#if session.backend?.kind === "local" && session.user}
    <p class="local">Local mode: saved in this browser</p>
  {/if}
  {#if profile?.failed}
    <p class="load-failed" role="alert">Couldn't load your progress{profile.loadError ? ` (${profile.loadError})` : ""}, so nothing is being saved. <button class="btn link" onclick={() => location.reload()}>Reload</button></p>
  {/if}
</header>
{#if onHub}<div class="era-band" aria-hidden="true"></div>{/if}

{#if shownToast?.kind === "achievement"}
  {@const a = shownToast.achievement}
  <div class="toast" role="status">
    <TierGem tier={a.tier} size={14} />
    <span><span class="muted">Achievement</span> {a.name} <span class="pts">+{a.points}</span></span>
  </div>
{:else if shownToast?.kind === "rankUp"}
  <div class="toast" role="status"><span><span class="muted">Rank up</span> {shownToast.label}</span></div>
{:else if shownToast?.kind === "levelUp"}
  <div class="toast" role="status">
    <TierGem tier={shownToast.tier.key} size={12} />
    <span>Level {shownToast.level}</span>
  </div>
{/if}

<!-- Change of State's missed turns, on any page but a game's own (docs/change-of-state.md §9.3). -->
{#if session.user && missedTurns.waiting.length && !page.url.pathname.startsWith("/games/")}
  {@const m = missedTurns.waiting[0]!}
  {#key m}<MissedToast miss={m} onclose={() => missedTurns.close(m)} />{/key}
{/if}

{#if markingToasts.length}
  {@const m = markingToasts[0]!}
  <div class="toast marked" role="status">
    <a href="/{m.course}/marked/{m.jobId}"><span class="muted">{m.appeal ? "Appeal re-marked" : "Marked"}</span> {Math.round(m.score * 100)}%</a>
  </div>
{/if}

{#if moment?.kind === "tier"}
  {@const m = moment}
  <TierCelebration levelUp={{ level: m.level, tier: m.tier, newTier: true }} packs={rewards ? (m.packs ?? 0) : 0} onclose={() => dismissMoment(m)} />
{:else if moment?.kind === "axiom" && rewards}
  {@const m = moment}
  <AxiomMoment axioms={m.axioms} onclose={() => dismissMoment(m)} />
{:else if moment?.kind === "conjecture" && rewards}
  {@const m = moment}
  <ConjectureMoment conjecture={m.conjecture} index={m.index} rateBefore={m.rateBefore} rateAfter={m.rateAfter} onclose={() => dismissMoment(m)} />
{:else if moment?.kind === "yearReview"}
  {@const m = moment}
  <YearReviewCard review={m.review} rewards={economy?.visible !== false} onclose={() => dismissMoment(m)} />
{/if}
{#if browser && session.user}<YearKeeper />{/if}
{#if playing}{#key playing.at}<CelebrationArt id={playing.id} />{/key}{/if}

{#if gate.open && session.user?.anonymous}<AuthGate />{/if}

<main>
  <!-- Prerendered pages show at once (search engines read them as built); the rest wait for sign-in. -->
  {#if prerendered || (session.ready && (session.user || openRoute))}
    {@render children()}
  {:else if !session.ready}
    <p class="loading muted">Loading…</p>
  {/if}
</main>
</div>

<style>
  header { border-bottom: 1px solid var(--line); background: var(--surface); }
  .bar { max-width: 1320px; margin: 0 auto; padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .brand { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-display); font-weight: 600; font-size: 20px; color: var(--ink); text-decoration: none; }
  nav { display: flex; align-items: baseline; gap: 14px; }
  nav a { color: var(--ink); text-decoration: none; font-weight: 500; }
  nav a.settings { font-size: 13px; color: var(--muted); font-weight: 400; }
  .local { margin: 0; padding: 6px 16px; text-align: center; font-size: 12px; color: var(--muted); background: var(--region); }
  .loading { text-align: center; padding: 64px 16px; }
  nav.visitor { align-items: center; }
  nav.visitor a.btn { color: var(--on-accent); padding: 6px 14px; }
  nav a.balance { white-space: nowrap; position: relative; display: inline-flex; align-items: baseline; gap: 2px; font-size: 13px; color: var(--ink); }
  .pip { position: absolute; top: -2px; right: -7px; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
  .toast.marked { bottom: calc(env(safe-area-inset-bottom, 0px) + 128px); }
  .toast.marked a { color: var(--ink); text-decoration: none; }
  nav a.marking { font-size: 13px; color: var(--accent); }
  nav a.profile { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  nav .signout { font-size: 13px; }
  /* Phones: the nav takes its own row under the brand. */
  @media (max-width: 640px) {
    .bar { flex-wrap: wrap; row-gap: 4px; padding: 8px 16px; }
    nav { width: 100%; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; font-size: 13px; }
    nav.visitor { width: auto; gap: 14px; }
    nav a.profile :global(.track) { display: none; }
  }
  .toast .pts { color: var(--accent); font-variant-numeric: tabular-nums; }
  .toast { position: fixed; z-index: 30; left: 50%; transform: translateX(-50%); bottom: calc(env(safe-area-inset-bottom, 0px) + 24px); display: flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 8px 24px rgba(15, 22, 35, 0.18); font-weight: 500; animation: rise 0.25s ease-out; }
  @keyframes rise { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
  .load-failed { margin: 0; padding: 8px 16px; font-size: 13px; text-align: center; background: color-mix(in srgb, var(--bad) 12%, var(--surface)); color: var(--ink); }
  .load-failed .btn { margin-left: 6px; font-size: 13px; color: var(--bad); }
</style>
