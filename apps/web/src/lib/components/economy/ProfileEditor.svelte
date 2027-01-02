<script lang="ts">
  /**
   * Edit profile (SPEC §13.11): one sheet with a live preview on top and a tab for each thing a profile shows.
   * Cosmetics save at once with the next batched write; the name and picture save with Save. Without the economy (still
   * loading, or it failed to load) only the name and picture can be edited.
   */
  import { levelProgress, RARITIES } from "@intellectify/engine";
  import { PROFILE_SLOTS, profileItems, SLOT_NAME, type ProfileSlot } from "$lib/cosmetics";
  import type { Card, EconomyStore } from "$lib/economy.svelte";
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
  type Tab = "name" | "picture" | ProfileSlot | "showcase";
  const tabs = $derived<{ id: Tab; label: string }[]>([
    { id: "name", label: "Name" },
    { id: "picture", label: "Picture" },
    ...(economy ? [...PROFILE_SLOTS.map((id) => ({ id, label: SLOT_NAME[id] })), { id: "showcase" as const, label: "Showcase" }] : []),
  ]);
  let tab = $state<Tab>("name");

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
  /** A name being typed shows in the preview; the other tabs show the saved one. */
  const shownName = $derived((tab === "name" && cleanName(name)) || saved);

  const slot = $derived(tab === "name" || tab === "picture" || tab === "showcase" ? null : tab);
  const items = $derived(slot && economy?.config ? profileItems(economy.config, titles.map, slot, economy.ownedIn(slot)) : []);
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
    {#if tabs.length > 1}
      <div class="tabs" role="tablist" aria-label="Edit profile">
        {#each tabs as t (t.id)}<button role="tab" aria-selected={tab === t.id} class:on={tab === t.id} onclick={() => (tab = t.id)}>{t.label}</button>{/each}
      </div>
    {/if}
  </div>

  <div class="body">
  {#if tab === "name"}
    <form onsubmit={rename}>
      <label for="display-name">Display name</label>
      <div class="namerow">
        <input id="display-name" type="text" maxlength={NAME_MAX} autocomplete="off" bind:value={name} oninput={() => (note = null)} aria-invalid={!!err} aria-describedby="name-note" />
        <button class="btn primary" disabled={!!err || saving || !changed}>Save</button>
      </div>
      <p id="name-note" class="note" class:err={!!err || (!!note && note !== "Saved")} role="status">{err ?? note ?? ""}</p>
    </form>
  {:else if tab === "picture"}
    <PictureEditor name={saved} {tier} frame={equipped?.pictureFrame ?? null} />
  {:else if economy?.failed}
    <p class="err">Couldn't load your Lemmas, so this can't be changed</p>
  {:else if tab === "showcase"}
    <p class="muted count">{equipped?.showcase.length ?? 0} of 3 cards</p>
    <div class="cards">
      {#each collected as c (c.id)}
        <div class="pickcard" class:on={equipped?.showcase.includes(c.id)}>
          <CardFace card={c} width={84} foil={foils[c.id]} onclick={() => toggle(c.id)} />
        </div>
      {:else}
        <p class="muted">No cards yet</p>
      {/each}
    </div>
  {:else if slot && economy}
    <ul class="opts">
      <li>
        <button class="opt" class:on={!equipped?.[slot]} aria-pressed={!equipped?.[slot]} onclick={() => economy.equip(slot, null)}>
          {#if slot !== "title"}<span class="sample">{@render sample(slot, null)}</span>{/if}
          <span class="nm">{slot === "title" ? "None" : "Default"}</span>
        </button>
      </li>
      {#each items as { item, owned } (item.id)}
        <li>
          {#if owned}
            <button class="opt" class:on={equipped?.[slot] === item.id} aria-pressed={equipped?.[slot] === item.id} onclick={() => economy.equip(slot, item.id)}>
              <span class="sample">{@render sample(slot, item.id)}</span>
              {#if slot !== "title"}<span class="nm">{item.name}</span>{/if}
            </button>
          {:else}
            <div class="opt locked">
              <span class="sample" aria-hidden="true"><span class="shape {slot}"></span></span>
              <span class="nm">{item.name}<span class="cond">{item.price !== undefined ? "Shop" : item.condition}</span></span>
            </div>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
  </div>
</Sheet>

<style>
  h2 { margin: 0 0 12px; font-size: 20px; }
  /* The preview and the tabs stay in view while the choices scroll under them. */
  .top { position: sticky; top: -24px; z-index: 2; background: var(--surface); margin: 0 -22px 14px; padding: 8px 22px 0; border-bottom: 1px solid var(--line); }
  .tabs { display: flex; flex-wrap: wrap; gap: 0 16px; margin-top: 10px; }
  .tabs button { font-size: 13px; font-weight: 500; white-space: nowrap; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--muted); padding: 0; min-height: 40px; cursor: pointer; }
  .tabs button.on { color: var(--ink); border-bottom-color: var(--accent); }
  /* The phone sheet is as tall as its content: hold its height, so the tabs stay put between short and long ones. */
  .body { min-height: 50vh; }
  label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 6px; }
  .namerow { display: flex; gap: 8px; }
  .namerow input { flex: 1; min-width: 0; }
  .note { font-size: 12px; min-height: 18px; margin: 6px 0 0; color: var(--good); }
  .note.err { color: var(--bad); }
  .count { margin: 0 0 10px; font-size: 13px; }
  .cards { display: flex; flex-wrap: wrap; gap: 8px; }
  .pickcard { border-radius: 8px; padding: 2px; border: 2px solid transparent; }
  .pickcard.on { border-color: var(--accent); }
  .opts { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; }
  .opts li { display: flex; }
  .opt { width: 100%; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 8px; text-align: left; padding: 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--ink); cursor: pointer; min-height: 44px; }
  .opt.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent); }
  .opt.locked { color: var(--muted); border-style: dashed; cursor: default; background: none; }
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
