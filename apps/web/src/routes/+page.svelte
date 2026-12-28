<script lang="ts">
  /** The home page (SPEC §16.5b). Signed in: straight to the course map. Signed out (and for search engines): HomePage. */
  import { goto } from "$app/navigation";
  import HomePage from "$lib/components/HomePage.svelte";
  import { defaultCourseId } from "$lib/courses";
  import { profileFor } from "$lib/profile.svelte";
  import { SITE, SITE_TITLE, siteJsonLd } from "$lib/seo";
  import { session } from "$lib/session.svelte";

  // From the content files, loaded at build time (+page.server.ts), so the built page has them.
  let { data } = $props();

  // Signed in: straight to the default course's map (SPEC §2.2), once the profile says which it is.
  const profile = $derived(profileFor(session.backend, session.user));
  $effect(() => {
    if (session.user && profile?.loaded) goto(`/${profile.failed ? defaultCourseId(null) : profile.defaultCourse}`, { replaceState: true });
  });
</script>

<svelte:head>
  <title>{SITE_TITLE}</title>
  <link rel="canonical" href="{SITE}/" />
  {@html siteJsonLd()}
</svelte:head>

<!-- Signed out, or before sign-in is known (the page is prerendered for search engines, SPEC §16.5b) -->
{#if !session.user}<HomePage {data} />{/if}
