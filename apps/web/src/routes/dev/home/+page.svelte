<script lang="ts">
  /** The visitors' home page while signed in (SPEC §16.5b), where / goes to the course map. */
  import HomePage from "$lib/components/HomePage.svelte";

  let { data } = $props();
</script>

<svelte:head>
  <title>Home Page Preview – Intellectify</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<HomePage {data} />
