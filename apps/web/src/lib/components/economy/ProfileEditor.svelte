<script lang="ts">
  /**
   * Edit profile (SPEC §13.11): one sheet with a live preview on top and a short list of rows that open in place.
   * Cosmetics save at once with the next batched write; the name and picture save with Save. Without the economy (still
   * loading, or it failed to load) only the name and picture can be edited.
   */
  import { levelProgress, RARITIES } from "@intellectify/engine";
  import { PROFILE_ROWS, profileItems, SLOT_NAME, type ProfileRow, type ProfileSlot } from "$lib/cosmetics";
  import { cosmetics, type Card, type EconomyStore } from "$lib/economy.svelte";
  import type { ProfileStore } from "$lib/profile.svelte";
  import { loadBannedWords } from "$lib/moderation";
  import { cleanName, NAME_MAX, nameError } from "$lib/names";
  import { pictureOf } from "$lib/picture.svelte";
  import { session } from "$lib/session.svelte";
  import { loadTitles, titles } from "$lib/titles.svelte";
  import Banner from "./Banner.svelte";
  import CardFace from "./CardFace.svelte";
  import PictureEditor from "./PictureEditor.svelte";
  import NamePlate from "./NamePlate.svelte";
  import ProfileHero from "./ProfileHero.svelte";
  import ProfilePicture from "./ProfilePicture.svelte";
  import Sheet from "./Sheet.svelte";
  import Title from "./Title.svelte";

  let { economy, profile, onclose }: { economy: EconomyStore | null; profile: ProfileStore; onclose: () => void } = $props();
  loadTitles();
  /** Name and Picture work without the economy; the other rows are all cosmetics. */
  const rows = $derived(PROFILE_ROWS.filter((r) => economy || r.id === "name" || r.id === "picture"));
  let open = $state<Partial<Record<ProfileRow, boolean>>>({});

  const saved = $derived(session.user?.displayName ?? "");
  let name = $state(session.user?.displayName ?? "");
  let banned = $state<string[]>([]);
  $effect(() => void loadBannedWords().then((w) => (banned = w)).catch(() => {}));
  const err = $derived(nameError(name, banned));
  const changed = $derived(cleanName(name) !== saved);
  let saving = $state(false);
  let note = $state<string | null>(null);
  async function rename(e: SubmitEvent) {
    e.preventDefault();
    if (err || saving || !changed) return;
    saving = true;
    note = null;
    try {
      await profile.rename(cleanName(name));
      note = "Saved";
    } catch {
      note = "Couldn't save, try again";
    } finally {
      saving = false;
    }
  }

  const tier = $derived(levelProgress(profile.profile.xp).tier.key);
  const picture = $derived(pictureOf(session.user?.uid));
  const equipped = $derived(economy?.state.equipped ?? null);
  const cardMap = $derived(new Map<string, Card>((economy?.data?.cards ?? []).map((c) => [c.id, c])));
  const foils = $derived(Object.fromEntries(Object.entries(economy?.state.cards ?? {}).map(([id, o]) => [id, o.foil])));
  /** A name being typed shows in the preview while its row is open. */
  const shownName = $derived((open.name && cleanName(name)) || saved);

  /** What a row has now, shown while it's closed. */
  const current = $derived.by((): Record<ProfileRow, string> => {
    const title = equipped?.title ?? null;
    const banner = equipped?.banner ?? null;
    return {
      name: saved,
      picture: "",
      title: title ?? "None",
      banner: banner ? (cosmetics.map[banner]?.name ?? "") : "Default",
      showcase: `${equipped?.showcase.length ?? 0} of 3`,
    };
  });
  const collected = $derived(
    (economy?.data?.cards ?? []).filter((c) => (economy!.state.cards[c.id]?.n ?? 0) > 0).sort((a, b) => RARITIES.indexOf(a.rarity) - RARITIES.indexOf(b.rarity) || a.name.localeCompare(b.name)),
  );
  const toggle = (id: string) => {
    const cur = economy!.state.equipped.showcase;
    economy!.setShowcase(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id].slice(-3));
  };
</script>

{#snippet sample(s: ProfileSlot, id: string | null)}
  {#if s === "banner"}<span class="mini"><Banner {id} name={saved} /></span>
  {:else if s === "pictureFrame"}<span class="pic"><ProfilePicture name={saved} {tier} src={picture} frame={id} size={48} /></span>
  {:else if s === "frame"}<NamePlate name={saved} frame={id} size={15} />
  {:else if s === "nameOrnament"}<NamePlate name={saved} ornament={id} size={15} />
  {:else if id}<Title title={id} />{/if}
{/snippet}

{#snippet choices(slot: ProfileSlot, titled: boolean)}
  {#if economy?.config}
    {@const items = profileItems(economy.config, titles.map, slot, economy.ownedIn(slot))}
    {@const locked = items.filter((x) => !x.owned)}
    {@const now = equipped?.[slot] ?? null}
    {#if titled}<h3>{SLOT_NAME[slot]}</h3>{/if}
    <ul class="opts">
      <li>
        <button class="opt" class:on={!now} aria-pressed={!now} onclick={() => economy.equip(slot, null)}>
          {#if slot !== "title"}<span class="sample">{@render sample(slot, null)}</span>{/if}
          <span class="nm">{slot === "title" ? "None" : "Default"}</span>
        </button>
      </li>
      {#each items.filter((x) => x.owned) as { item } (item.id)}
        <li>
          <button class="opt" class:on={now === item.id} aria-pressed={now === item.id} onclick={() => economy.equip(slot, item.id)}>
            <span class="sample">{@render sample(slot, item.id)}</span>
            {#if slot !== "title"}<span class="nm">{item.name}</span>{/if}
          </button>
        </li>
      {/each}
    </ul>
    {#if locked.length}
      <details class="locked">
        <summary>{locked.length} locked</summary>
        <ul class="opts">
          {#each locked as { item } (item.id)}
            <li>
              <div class="opt off">
                <span class="sample" aria-hidden="true"><span class="shape {slot}"></span></span>
                <span class="nm">{item.name}<span class="cond">{item.price !== undefined ? "Shop" : item.condition}</span></span>
              </div>
            </li>
          {/each}
        </ul>
      </details>
    {/if}
  {/if}
{/snippet}

<Sheet label="Edit profile" {onclose} wide>
  <h2>Edit profile</h2>
  <div class="top">
    <ProfileHero
      compact
      name={shownName}
      {tier}
      {picture}
      pictureFrame={equipped?.pictureFrame ?? null}
      banner={equipped?.banner ?? null}
      frame={equipped?.frame ?? null}
      title={equipped?.title ?? null}
      ornament={equipped?.nameOrnament ?? null}
      showcase={equipped?.showcase ?? []}
      cards={cardMap}
      {foils}
    />
  </div>

  <div class="rows">
    {#each rows as row (row.id)}
      <details bind:open={open[row.id]}>
        <summary><span class="lbl">{row.label}</span><span class="cur">{current[row.id]}</span></summary>
        {#if open[row.id]}
          <div class="in">
            {#if row.id === "name"}
              <form onsubmit={rename}>
                <div class="namerow">
                  <input type="text" maxlength={NAME_MAX} autocomplete="off" bind:value={name} oninput={() => (note = null)} aria-label="Display name" aria-invalid={!!err} aria-describedby="name-note" />
                  <button class="btn primary" disabled={!!err || saving || !changed}>Save</button>
                </div>
                <p id="name-note" class="note" class:err={!!err || (!!note && note !== "Saved")} role="status">{err ?? note ?? ""}</p>
              </form>
            {:else if row.id === "picture"}
              <PictureEditor />
            {:else if row.id === "showcase"}
              <div class="cards">
                {#each collected as c (c.id)}
                  <div class="pickcard" class:on={equipped?.showcase.includes(c.id)}>
                    <CardFace card={c} width={84} foil={foils[c.id]} onclick={() => toggle(c.id)} />
                  </div>
                {:else}
                  <p class="muted">No cards yet</p>
                {/each}
              </div>
            {/if}
            {#each row.slots as slot (slot)}{@render choices(slot, row.id === "name" || row.id === "picture")}{/each}
          </div>
        {/if}
      </details>
    {/each}
  </div>
</Sheet>

<style>
  h2 { margin: 0 0 12px; font-size: 20px; }
  h3 { margin: 16px 0 8px; font-family: var(--font-body); font-size: 12px; font-weight: 500; color: var(--muted); }
  /* The preview stays in view while the choices scroll under it. */
  .top { position: sticky; top: -24px; z-index: 2; background: var(--surface); margin: 0 -22px; padding: 8px 22px 12px; border-bottom: 1px solid var(--line); }
  .rows > details { border-bottom: 1px solid var(--line); }
  summary { cursor: pointer; }
  .rows > details > summary { display: flex; align-items: center; gap: 12px; min-height: 48px; list-style: none; }
  .rows > details > summary::-webkit-details-marker { display: none; }
  .rows > details > summary::after { content: ""; flex: none; width: 7px; height: 7px; margin: -3px 3px 0 0; border: solid var(--muted); border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }
  .rows > details[open] > summary::after { margin-top: 4px; transform: rotate(225deg); }
  .lbl { font-weight: 500; }
  .cur { flex: 1; min-width: 0; text-align: right; color: var(--muted); font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .in { padding: 4px 0 18px; }
  .locked { margin-top: 8px; }
  .locked summary { font-size: 13px; color: var(--muted); padding: 10px 0; }
  .namerow { display: flex; gap: 8px; }
  .namerow input { flex: 1; min-width: 0; }
  .note { font-size: 12px; min-height: 18px; margin: 6px 0 0; color: var(--good); }
  .note.err { color: var(--bad); }
  .cards { display: flex; flex-wrap: wrap; gap: 8px; }
  .pickcard { border-radius: 8px; padding: 2px; border: 2px solid transparent; }
  .pickcard.on { border-color: var(--accent); }
  .opts { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; }
  .opts li { display: flex; }
  .opt { width: 100%; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 8px; text-align: left; padding: 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--ink); cursor: pointer; min-height: 44px; }
  .opt.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent); }
  .opt.off { color: var(--muted); border-style: dashed; cursor: default; background: none; }
  .sample { display: flex; align-items: center; width: 100%; min-width: 0; }
  .nm { font-size: 13px; font-weight: 500; }
  .cond { display: block; font-size: 12px; font-weight: 400; }
  .pic { display: inline-flex; padding: 10px; }
  .mini { width: 100%; height: 48px; border-radius: 6px; overflow: hidden; }
  .mini :global(.banner) { min-height: 48px; height: 48px; }
  /* Silhouettes: the item's outline, without showing what it looks like. */
  .shape { display: block; background: var(--track); }
  .shape.banner { width: 100%; height: 48px; border-radius: 6px; }
  .shape.pictureFrame { width: 66px; height: 66px; margin: 1px; border-radius: 50%; }
  .shape.frame { width: 96px; height: 28px; border-radius: 6px; }
  .shape.nameOrnament { width: 84px; height: 12px; border-radius: 6px; }
  .shape.title { width: 72px; height: 10px; border-radius: 5px; }
</style>
