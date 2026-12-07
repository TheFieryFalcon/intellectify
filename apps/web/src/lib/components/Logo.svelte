<script lang="ts">
  /**
   * The Intellectify mark (SPEC §16.1): Euclid's Elements I.1, the first proposition of the first mathematics
   * text. Two compass arcs raise an equilateral triangle on a given line, and its three corners make ∴.
   * Drawn in the accent color, so dark mode and an equipped color theme recolor it. static/favicon.svg and
   * static/logo.svg are the same drawing.
   */
  let { size = 24 }: { size?: number } = $props();
</script>

<svg class="logo" width={size} height={size} viewBox="4 3.5 24 24" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path class="arcs" d="M24.5 22.5A17 17 0 0 0 12.19 6.16M7.5 22.5A17 17 0 0 1 19.81 6.16" stroke-width="1.3" />
    <path d="M7.5 22.5H24.5L16 7.78Z" stroke-width="1.6" />
  </g>
  <g fill="currentColor"><circle cx="16" cy="7.78" r="2.4" /><circle cx="7.5" cy="22.5" r="2.4" /><circle cx="24.5" cy="22.5" r="2.4" /></g>
</svg>

<style>
  .logo { color: var(--accent); flex: none; display: block; }
  .arcs { opacity: 0.6; }
</style>
