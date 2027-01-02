<script lang="ts">
  /** What the map's marks mean (docs/change-of-state.md §5.2, §7.2), drawn as the map draws them. */
  import { markerPath, PLAYER_LOOKS, WALL } from "./mapParts";
  const players = ["Yours", "Bo's", "Cal's"];
</script>

<ul>
  {#each PLAYER_LOOKS.slice(0, players.length) as look, i}<li><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M0 0H60V44H0Z" style:fill="var({look.color})" /><text class="on" x="30" y="32">9</text></svg>{players[i]}</li>{/each}
  <li><svg viewBox="0 0 60 44" aria-hidden="true"><path class="free" d="M0 0H60V44H0Z" /><text x="30" y="32">9</text></svg>Nobody's</li>
  <li>{@render tile("city")}City</li>
  <li>{@render tile("home")}Home city</li>
  <li>{@render tile("fort")}Fort</li>
  <li><svg viewBox="0 0 60 44" aria-hidden="true"><path class="line" d="M0 22H44" /><path class="head" d="M40 10L60 22L40 34Z" /></svg>Move</li>
  <li><svg viewBox="0 0 60 44" aria-hidden="true"><path class="line dash" d="M0 22H44" /><path class="head" d="M40 10L60 22L40 34Z" /></svg>Support</li>
  <li><svg viewBox="0 0 60 44" aria-hidden="true"><path class="line dot" d="M0 36Q20 4 44 20" /><path class="head" d="M42 9L60 27L36 33Z" /></svg>Bombard</li>
</ul>

{#snippet tile(what: "city" | "home" | "fort")}
  <svg viewBox="-30 -22 60 44" aria-hidden="true"><path class="head" d="M-30 -22H30V22H-30Z" /><path class="mark" transform="scale(0.4)" d={markerPath(0)} />{#if what === "home"}<circle class="ring" r="15" />{:else if what === "fort"}<path class="mark" d={WALL} />{/if}</svg>
{/snippet}

<style>
  ul { list-style: none; margin: 16px 0 20px; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px 14px; }
  li { display: flex; align-items: center; gap: 10px; }
  svg { flex: none; width: 48px; height: 35px; }
  text { font: 600 32px "STIX Two Text", Georgia, serif; text-anchor: middle; fill: var(--ink); }
  .on { fill: var(--bg); }
  .free { fill: color-mix(in srgb, var(--ink) 13%, var(--bg)); }
  .head { fill: var(--game-blue); }
  .mark { fill: var(--bg); }
  .ring { fill: none; stroke: var(--bg); stroke-width: 2; }
  .line { fill: none; stroke: var(--game-blue); stroke-width: 7; }
  .dash { stroke-dasharray: 11 5; }
  .dot { stroke-dasharray: 4 5; }
</style>
