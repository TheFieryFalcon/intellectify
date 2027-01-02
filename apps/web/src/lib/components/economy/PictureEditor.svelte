<script lang="ts">
  /**
   * The Picture tab of Edit profile (docs/change-of-state.md §11.1): pick an image, drag and zoom it into the
   * circle, and Save sends it to be checked. The old picture stays until the new one passes.
   */
  import { centered, clampCrop, cropSide, MAX_ZOOM, pictureOf, removePicture, renderCrop, savePicture, type Crop } from "$lib/picture.svelte";
  import { profileFor } from "$lib/profile.svelte";
  import { session } from "$lib/session.svelte";
  import ProfilePicture from "./ProfilePicture.svelte";

  let { name, tier, frame }: { name: string; tier: string; frame: string | null } = $props();
  const VIEW = 240;
  const current = $derived(pictureOf(session.user?.uid));
  let input = $state<HTMLInputElement | null>(null);
  let image = $state.raw<ImageBitmap | null>(null);
  let canvas = $state<HTMLCanvasElement | null>(null);
  let crop = $state<Crop>({ x: 0, y: 0, zoom: 1 });
  let busy = $state(false);
  let note = $state<{ text: string; bad: boolean } | null>(null);
  $effect(() => {
    const shown = image;
    return () => shown?.close();
  });

  async function pick() {
    const file = input?.files?.[0];
    if (!file) return;
    input!.value = "";
    note = null;
    try {
      const next = await createImageBitmap(file);
      crop = centered(next.width, next.height);
      image = next;
    } catch {
      note = { text: "Couldn't read that image, try another", bad: true };
    }
  }
  $effect(() => {
    if (!image || !canvas) return;
    const px = VIEW * Math.min(3, devicePixelRatio || 1);
    canvas.width = canvas.height = px;
    const side = cropSide(image.width, image.height, crop);
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, crop.x - side / 2, crop.y - side / 2, side, side, 0, 0, px, px);
  });
  /** Move the image by this many screen pixels. */
  function move(dx: number, dy: number) {
    if (!image || busy) return;
    const k = cropSide(image.width, image.height, crop) / VIEW;
    crop = clampCrop(image.width, image.height, { ...crop, x: crop.x - dx * k, y: crop.y - dy * k });
  }
  const zoom = (z: number) => {
    if (image) crop = clampCrop(image.width, image.height, { ...crop, zoom: z });
  };
  let last: { x: number; y: number } | null = null;
  function down(e: PointerEvent) {
    canvas!.setPointerCapture(e.pointerId);
    last = { x: e.clientX, y: e.clientY };
  }
  function drag(e: PointerEvent) {
    if (!last) return;
    move(e.clientX - last.x, e.clientY - last.y);
    last = { x: e.clientX, y: e.clientY };
  }
  const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
  function key(e: KeyboardEvent) {
    const by = ARROWS[e.key];
    if (!by) return;
    e.preventDefault();
    move(...by);
  }
  /** Tell this account's other open devices; the picture itself is already saved. */
  const tell = () => void profileFor(session.backend, session.user)?.pictureChanged().catch(() => {});
  async function save() {
    if (!image || busy || !session.backend || !session.user) return;
    busy = true;
    note = null;
    const error = await renderCrop(image, crop).then(
      (blob) => savePicture(session.backend!, session.user!.uid, blob),
      () => "Couldn't read that image, try another",
    );
    busy = false;
    if (!error) {
      image = null;
      tell();
    }
    note = error ? { text: error, bad: true } : { text: "Saved", bad: false };
  }
  async function remove() {
    if (busy || !session.backend || !session.user) return;
    busy = true;
    const ok = await removePicture(session.backend, session.user.uid);
    busy = false;
    if (ok) tell();
    note = ok ? { text: "Removed", bad: false } : { text: "Couldn't remove, try again", bad: true };
  }
</script>

{#if session.user?.anonymous}
  <p class="muted">Sign up to add a picture</p>
{:else}
  <input class="file" type="file" accept="image/*" bind:this={input} onchange={pick} tabindex="-1" aria-hidden="true" />
  {#if image}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
    <canvas bind:this={canvas} style="--view:{VIEW}px" tabindex="0" role="img" aria-label="Picture, drag or use the arrow keys to move" onpointerdown={down} onpointermove={drag} onpointerup={() => (last = null)} onpointercancel={() => (last = null)} onkeydown={key}></canvas>
    <label class="zoom">Zoom <input type="range" min="1" max={MAX_ZOOM} step="0.01" value={crop.zoom} disabled={busy} oninput={(e) => zoom(Number(e.currentTarget.value))} /></label>
    <div class="acts">
      <button class="btn primary" disabled={busy} onclick={save}>{busy ? "Checking…" : "Save"}</button>
      <button class="btn" disabled={busy} onclick={() => ((image = null), (note = null))}>Cancel</button>
    </div>
  {:else}
    <div class="now"><ProfilePicture {name} {tier} src={current} {frame} size={112} /></div>
    <div class="acts">
      <button class="btn primary" disabled={busy} onclick={() => input?.click()}>{current ? "Change picture" : "Upload picture"}</button>
      {#if current}<button class="btn" disabled={busy} onclick={remove}>Remove</button>{/if}
    </div>
  {/if}
  <p class="note" class:bad={note?.bad} role="status">{note?.text ?? ""}</p>
{/if}

<style>
  .file { display: none; }
  .now { padding: 26px; }
  canvas { display: block; width: var(--view); height: var(--view); margin: 4px 0 14px; border-radius: 50%; background: var(--track); cursor: grab; touch-action: none; }
  canvas:active { cursor: grabbing; }
  .zoom { display: flex; align-items: center; gap: 10px; width: var(--view, 240px); max-width: 100%; margin-bottom: 14px; font-size: 13px; color: var(--muted); }
  .zoom input { flex: 1; min-width: 0; min-height: 32px; accent-color: var(--accent); }
  .acts { display: flex; flex-wrap: wrap; gap: 8px; }
  .acts .btn { min-height: 44px; }
  .note { font-size: 12px; min-height: 18px; margin: 8px 0 0; color: var(--good); }
  .note.bad { color: var(--bad); }
</style>
