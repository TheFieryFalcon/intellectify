<script lang="ts">
  import "./game.css";
  /** What a player who missed turns is told (docs/change-of-state.md §9.3): a banner, then a notice to dismiss on any page. */
  let { missed, href = "/games", onclose }: { missed: 1 | 2; href?: string; onclose?: () => void } = $props();
</script>

{#if missed === 1}
  <p class="banner" role="status">Missed 1 turn, a bot takes over at 3</p>
{:else}
  <div class="full plain" role="alertdialog" aria-modal="true" aria-labelledby="missed-title">
    <div class="box">
      <h2 id="missed-title">Missed 2 turns</h2>
      <p>Miss one more turn in Change of State and a bot takes your seat for good</p>
      <div><a class="btn primary" {href} onclick={onclose}>Play my turn</a><button class="btn quiet" onclick={onclose}>Dismiss</button></div>
    </div>
  </div>
{/if}

<style>
  .banner { margin: 0; padding: 9px 20px; color: var(--bg); background: var(--ink); }
  .full { position: fixed; inset: 0; z-index: 60; display: grid; align-content: end; padding: 40px 48px; background: #111; color: #fff; --ink: #fff; --on-accent: #111; }
  h2 { font-size: 40px; margin: 0 0 12px; }
  p { font-size: 18px; margin: 0 0 24px; max-width: 24em; }
  .box div { display: flex; align-items: baseline; gap: 24px; }
</style>
