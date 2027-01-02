<script lang="ts">
  /** What the map's marks mean (docs/change-of-state.md §5.2, §7.2), drawn as the map draws them. */
  import { markerPath, PLAYER_LOOKS } from "./mapParts";
  const players = ["Your", "Bo's", "Cal's"];
</script>

<ul>
  {#each PLAYER_LOOKS.slice(0, players.length) as look, i}
    <li><svg viewBox="-30 -30 60 60" aria-hidden="true"><path d={markerPath(i)} style:fill="var({look.color})" /></svg>{players[i]} troops</li>
  {/each}
  <li><svg viewBox="-30 -30 60 60" aria-hidden="true"><path class="neutral" d={markerPath(null)} /></svg>Neutral troops</li>
  <li><svg viewBox="-22 -22 44 44" aria-hidden="true"><path class="city" d="M-10 9V-4L-5 -9L0 -4V9ZM0 9V-10H9V9Z" /></svg>City</li>
  <li><svg viewBox="-22 -22 44 44" aria-hidden="true"><circle class="ring" r="18" cy="-1" /><path class="city" d="M-10 9V-4L-5 -9L0 -4V9ZM0 9V-10H9V9Z" /></svg>Home city</li>
  <li>
    <svg viewBox="-22 -22 44 44" aria-hidden="true"><path class="city" d="M-10 9V-4L-5 -9L0 -4V9ZM0 9V-10H9V9Z" /><path class="wall" d="M-16 15V3H-11V7H-6V3H-1V7H4V3H9V7H13V3H17V15Z" /></svg>Fort
  </li>
  <li><svg class="wide" viewBox="0 0 60 30" aria-hidden="true"><path class="line" d="M4 15H46" /><path class="head" d="M42 7L56 15L42 23Z" /></svg>Move</li>
  <li><svg class="wide" viewBox="0 0 60 30" aria-hidden="true"><path class="line dash" d="M4 15H46" /><path class="head" d="M42 7L56 15L42 23Z" /></svg>Support</li>
  <li><svg class="wide" viewBox="0 0 60 30" aria-hidden="true"><path class="line dot" d="M4 24Q24 2 45 13" /><path class="head" d="M42 7L56 15L42 23Z" /></svg>Bombard</li>
</ul>

<style>
  ul { list-style: none; margin: 16px 0 20px; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 8px 14px; font-size: 14px; }
  li { display: flex; align-items: center; gap: 8px; }
  svg { flex: none; width: 26px; height: 26px; }
  svg.wide { width: 40px; height: 20px; }
  .neutral { fill: var(--surface); stroke: var(--muted); stroke-width: 2; }
  .city, .head { fill: var(--game-blue); }
  .city { stroke: var(--surface); }
  .wall { fill: var(--ink); stroke: var(--surface); }
  .ring { fill: var(--surface); stroke: var(--game-blue); stroke-width: 2.5; }
  .line { fill: none; stroke: var(--game-blue); stroke-width: 4; stroke-linecap: round; }
  .dash { stroke-dasharray: 9 7; }
  .dot { stroke-dasharray: 0.1 8; }
</style>
