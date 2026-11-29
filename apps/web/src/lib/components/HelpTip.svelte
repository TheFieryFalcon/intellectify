<script lang="ts">
  /**
   * A (?) beside a setting: hovering it (or tapping or focusing it) says what the setting does.
   * The tip opens above the nearest positioned ancestor (the setting's row), so it stays inside the card.
   */
  let { text, label = "What this does" }: { text: string; label?: string } = $props();
  const id = `tip-${Math.random().toString(36).slice(2, 9)}`;
</script>

<span class="help">
  <button type="button" class="q" aria-label={label} aria-describedby={id}>?</button>
  <span class="tip" role="tooltip" {id}>{text}</span>
</span>

<style>
  .help { display: inline-flex; vertical-align: middle; }
  .q { width: 18px; height: 18px; padding: 0; border: 1px solid var(--accent); border-radius: 50%; background: none; color: var(--accent); opacity: 0.75; font: inherit; font-size: 11px; font-weight: 600; line-height: 16px; cursor: help; }
  .q:hover, .q:focus-visible { opacity: 1; background: var(--accent-soft); }
  .q:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .tip {
    position: absolute; left: 0; bottom: calc(100% + 6px); z-index: 20;
    width: max-content; max-width: min(320px, 100%); box-sizing: border-box; padding: 8px 10px; border-radius: 8px;
    background: var(--surface); color: var(--ink); border: 1px solid var(--accent); font-size: 12px; line-height: 1.4; font-weight: 400;
    box-shadow: 0 6px 20px rgb(0 0 0 / 0.2); pointer-events: none; opacity: 0; visibility: hidden; transition: opacity 0.12s;
  }
  .help:hover .tip, .q:focus + .tip { opacity: 1; visibility: visible; }
</style>
