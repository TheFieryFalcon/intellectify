<script lang="ts">
  /** What a player who missed turns is told (docs/change-of-state.md §9.3): a banner, then a notice to dismiss on any page. */
  let { missed, href = "/games", onclose }: { missed: 1 | 2; href?: string; onclose?: () => void } = $props();
</script>

{#if missed === 1}
  <p class="banner" role="status">Missed 1 turn, a bot takes over at 3</p>
{:else}
  <div class="full" role="alertdialog" aria-modal="true" aria-labelledby="missed-title">
    <div class="box">
      <h2 id="missed-title">Missed 2 turns</h2>
      <p>Miss one more turn in Change of State and a bot takes your seat for good</p>
      <div><a class="btn primary" {href} onclick={onclose}>Play my turn</a><button class="btn quiet" onclick={onclose}>Dismiss</button></div>
    </div>
  </div>
{/if}

<style>
  .banner { margin: 0; padding: 7px 14px; border-radius: 9px; font-weight: 500; color: var(--bad); background: var(--surface); border: 1px solid var(--bad); }
  .full { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; padding: 20px; background: var(--bg); }
  .box { max-width: 460px; text-align: center; }
  h2 { font-size: 34px; margin: 0 0 10px; color: var(--bad); }
  p { font-size: 18px; margin: 0 0 24px; }
  .box div { display: flex; justify-content: center; gap: 8px; }
</style>
