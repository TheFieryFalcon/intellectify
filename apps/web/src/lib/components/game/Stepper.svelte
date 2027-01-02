<script lang="ts">
  /** A number of troops: − and +, a slider, and All (docs/change-of-state.md §7.2). */
  let { value, min = 1, max, label, all = true, onchange }: { value: number; min?: number; max: number; label: string; all?: boolean; onchange: (n: number) => void } = $props();
  const set = (n: number) => onchange(Math.max(min, Math.min(Math.max(min, max), Math.round(n) || min)));
</script>

<div class="stepper" role="group" aria-label={label}>
  <button type="button" aria-label="One fewer" disabled={value <= min} onclick={() => set(value - 1)}>−</button>
  <input class="n" type="text" inputmode="numeric" aria-label={label} {value} onchange={(e) => { set(Number(e.currentTarget.value)); e.currentTarget.value = String(value); }} />
  <button type="button" aria-label="One more" disabled={value >= max} onclick={() => set(value + 1)}>+</button>
  <input type="range" aria-label={label} {min} max={Math.max(min, max)} {value} disabled={max <= min} oninput={(e) => set(Number(e.currentTarget.value))} />
  {#if all}<button type="button" class="all" disabled={value === max || max < min} onclick={() => set(max)}>All</button>{/if}
</div>

<style>
  .stepper { display: flex; align-items: center; gap: 8px; }
  button { border: 0; background: none; padding: 2px 5px; color: inherit; font: inherit; cursor: pointer; font-size: 18px; line-height: 1.4; }
  button:disabled { opacity: 0.35; cursor: default; }
  .all { font-size: 13px; }
  input.n { width: 38px; padding: 2px 0; text-align: center; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }
  input[type="range"] { flex: 1; width: 0; min-width: 40px; height: 2px; accent-color: var(--ink); }
</style>
