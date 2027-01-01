<script lang="ts">
  /**
   * Sketch pad (SPEC §7.2): a drawing for a written answer, such as an energy profile, a graph on axes or a
   * labeled cell. Pen, straight lines, arrows and typed labels. The picture is read into words, which the student
   * checks before submitting, as with a photo. Once a pen is used, touches are ignored (palm rejection).
   */
  import { transcribePhotos } from "$lib/photo";
  import { session } from "$lib/session.svelte";
  import { tick } from "svelte";

  let { ondone }: { ondone: (text: string) => void } = $props();

  type Axes = { x: string; y: string } | null;
  type Mark = { kind: "pen"; pts: [number, number][] } | { kind: "line" | "arrow"; a: [number, number]; b: [number, number] } | { kind: "text"; at: [number, number]; text: string };
  type Tool = "pen" | "line" | "arrow" | "text" | "erase";
  const TOOLS: { id: Tool; name: string }[] = [
    { id: "pen", name: "Pen" },
    { id: "line", name: "Line" },
    { id: "arrow", name: "Arrow" },
    { id: "text", name: "Label" },
    { id: "erase", name: "Eraser" },
  ];

  /** The drawing's own size, whatever the screen: a phone and a computer show the same sketch. */
  const [W, H] = [800, 560];
  const uid = `sketch-${Math.random().toString(36).slice(2, 9)}`;
  let dialog = $state<HTMLDialogElement>();
  let canvas = $state<HTMLCanvasElement>();
  let axes = $state<Axes>(null);
  let marks = $state<Mark[]>([]);
  let past = $state<Mark[][]>([]);
  let tool = $state<Tool>("pen");
  let live = $state<Mark | null>(null);
  let penSeen = false;
  let erasing = false;
  /** A label being typed, at a place on the drawing. */
  let typing = $state<{ at: [number, number]; text: string } | null>(null);
  let typeBox = $state<HTMLInputElement>();
  let reading = $state(false);
  let error = $state<string | null>(null);
  let owner = "";

  /** Opens the pad for a part. Opened again for the same part, the drawing is still there. */
  export function open(part: string, withAxes: Axes = null) {
    if (part !== owner) {
      marks = [];
      past = [];
    }
    owner = part;
    axes = withAxes;
    typing = null;
    error = null;
    dialog?.showModal();
    requestAnimationFrame(show);
  }

  function paint(ctx: CanvasRenderingContext2D, ink: string, all: Mark[]) {
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = ctx.fillStyle = ink;
    ctx.font = "20px system-ui, sans-serif";
    const head = ([x, y]: [number, number], d: number) => {
      ctx.beginPath();
      ctx.moveTo(x - 14 * Math.cos(d - 0.45), y - 14 * Math.sin(d - 0.45));
      ctx.lineTo(x, y);
      ctx.lineTo(x - 14 * Math.cos(d + 0.45), y - 14 * Math.sin(d + 0.45));
      ctx.stroke();
    };
    if (axes) {
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(70, 30);
      ctx.lineTo(70, H - 60);
      ctx.lineTo(W - 30, H - 60);
      ctx.stroke();
      head([70, 30], -Math.PI / 2);
      head([W - 30, H - 60], 0);
      ctx.textAlign = "center";
      ctx.fillText(axes.x, W / 2 + 20, H - 22);
      ctx.save();
      ctx.translate(38, H / 2 - 15);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(axes.y, 0, 0);
      ctx.restore();
    }
    ctx.lineWidth = 3;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    for (const m of all) {
      if (m.kind === "text") {
        ctx.fillText(m.text, ...m.at);
        continue;
      }
      ctx.beginPath();
      if (m.kind === "pen") {
        m.pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
        if (m.pts.length === 1) ctx.lineTo(m.pts[0]![0] + 0.1, m.pts[0]![1]);
      } else {
        ctx.moveTo(...m.a);
        ctx.lineTo(...m.b);
      }
      ctx.stroke();
      if (m.kind === "arrow") head(m.b, Math.atan2(m.b[1] - m.a[1], m.b[0] - m.a[0]));
    }
    ctx.textBaseline = "alphabetic";
  }

  function show() {
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    const scale = Math.min(3, ((window.devicePixelRatio || 1) * canvas.getBoundingClientRect().width) / W) || 1;
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    paint(ctx, getComputedStyle(canvas).color, live ? [...marks, live] : marks);
  }

  const point = (e: PointerEvent): [number, number] => {
    const r = canvas!.getBoundingClientRect();
    return [Math.round(((e.clientX - r.left) / r.width) * W), Math.round(((e.clientY - r.top) / r.height) * H)];
  };
  const keep = (next: Mark[]) => {
    past = [...past.slice(-60), marks];
    marks = next;
    error = null;
    show();
  };
  const near = (m: Mark, [x, y]: [number, number]): boolean => {
    const seg = (a: [number, number], b: [number, number]) => {
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) < 14;
    };
    if (m.kind === "text") return x > m.at[0] - 8 && x < m.at[0] + 11 * m.text.length + 8 && Math.abs(y - m.at[1]) < 18;
    if (m.kind === "pen") return m.pts.length === 1 ? seg(m.pts[0]!, m.pts[0]!) : m.pts.some((p, i) => i > 0 && seg(m.pts[i - 1]!, p));
    return seg(m.a, m.b);
  };
  /** The eraser takes away whole marks, one step of Undo for each. */
  const erase = (p: [number, number]) => {
    const left = marks.filter((m) => !near(m, p));
    if (left.length < marks.length) keep(left);
  };

  function down(e: PointerEvent) {
    if (e.pointerType === "pen") penSeen = true;
    else if (penSeen && e.pointerType === "touch") return;
    if (reading || !e.isPrimary || e.button) return;
    e.preventDefault();
    finishLabel();
    canvas!.setPointerCapture(e.pointerId);
    const p = point(e);
    if (tool === "erase") {
      erasing = true;
      erase(p);
    } else if (tool === "text") {
      typing = { at: p, text: "" };
      tick().then(() => typeBox?.focus());
    } else live = tool === "pen" ? { kind: "pen", pts: [p] } : { kind: tool, a: p, b: p };
    show();
  }
  function move(e: PointerEvent) {
    if (erasing) return erase(point(e));
    if (!live) return;
    if (live.kind === "pen") for (const ev of e.getCoalescedEvents?.() ?? [e]) live.pts.push(point(ev));
    else if (live.kind !== "text") live.b = point(e);
    show();
  }
  function up() {
    erasing = false;
    if (!live) return;
    const m = $state.snapshot(live) as Mark;
    live = null;
    if ((m.kind === "line" || m.kind === "arrow") && Math.hypot(m.a[0] - m.b[0], m.a[1] - m.b[1]) < 8) return show();
    keep([...marks, m]);
  }
  function finishLabel() {
    const t = typing;
    typing = null;
    if (t?.text.trim()) keep([...marks, { kind: "text", at: t.at, text: t.text.trim() }]);
  }
  const undo = () => {
    marks = past.at(-1) ?? [];
    past = past.slice(0, -1);
    show();
  };

  /** Black on white at a size the reader sees well, whatever the theme. */
  function picture(): string {
    const out = document.createElement("canvas");
    [out.width, out.height] = [W * 1.5, H * 1.5];
    const ctx = out.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.scale(1.5, 1.5);
    paint(ctx, "#000", marks);
    return out.toDataURL("image/jpeg", 0.9);
  }

  async function read() {
    finishLabel();
    if (!marks.length || reading || !session.backend) return;
    reading = true;
    error = null;
    try {
      ondone(await transcribePhotos(session.backend, [picture()]));
      dialog?.close();
    } catch (err) {
      error = (err as Error).message || "Couldn't read that, try again";
    } finally {
      reading = false;
    }
  }
</script>

<svelte:window onresize={() => dialog?.open && show()} />

<dialog bind:this={dialog} class="sketch" aria-labelledby="{uid}-title">
  <header>
    <h2 id="{uid}-title">Drawing</h2>
    <button type="button" class="close" aria-label="Close" onclick={() => dialog?.close()}>×</button>
  </header>
  <div class="bar" role="toolbar" aria-label="Drawing tools">
    {#each TOOLS as t (t.id)}
      <button type="button" class:on={tool === t.id} aria-pressed={tool === t.id} disabled={reading} onclick={() => (finishLabel(), (tool = t.id))}>{t.name}</button>
    {/each}
  </div>
  <div class="area">
    <canvas bind:this={canvas} class:text={tool === "text"} aria-label="Draw here" onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}></canvas>
    {#if typing}
      <input
        bind:this={typeBox}
        bind:value={typing.text}
        class="label"
        aria-label="Label"
        placeholder="Label"
        maxlength="60"
        style="left: {Math.min(72, (typing.at[0] / W) * 100)}%; top: {(typing.at[1] / H) * 100}%"
        onkeydown={(e) => {
          if (e.key === "Enter") (e.preventDefault(), finishLabel());
          else if (e.key === "Escape") (e.preventDefault(), e.stopPropagation(), (typing = null));
        }}
        onblur={finishLabel}
      />
    {/if}
  </div>
  {#if error}<p class="bad small" role="status">{error}</p>{/if}
  <div class="row">
    <button type="button" class="btn quiet" onclick={undo} disabled={!past.length || reading}>Undo</button>
    <button type="button" class="btn quiet" onclick={() => keep([])} disabled={!marks.length || reading}>Clear</button>
    <button type="button" class="btn primary" onclick={read} disabled={(!marks.length && !typing?.text) || reading}>{reading ? "Reading" : "Use this"}</button>
  </div>
</dialog>

<style>
  .sketch { width: min(860px, calc(100vw - 24px)); box-sizing: border-box; border: 1px solid var(--line); border-radius: 14px; padding: 16px 18px 18px; background: var(--surface); color: var(--ink); box-shadow: 0 16px 48px rgb(0 0 0 / 0.25); }
  .sketch::backdrop { background: rgb(15 20 30 / 0.45); }
  header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  h2 { margin: 0; font-size: 18px; }
  .close { font: inherit; font-size: 24px; line-height: 1; padding: 2px 8px; border: 0; background: none; color: var(--muted); cursor: pointer; border-radius: 6px; }
  .bar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .bar button { height: 34px; padding: 0 12px; font: inherit; font-size: 14px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--ink); cursor: pointer; }
  .bar button:hover:not(:disabled) { border-color: var(--accent); }
  .bar button.on { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); font-weight: 600; }
  .area { position: relative; }
  canvas { display: block; width: 100%; aspect-ratio: 800 / 560; border: 1px dashed var(--edge); border-radius: 10px; background: var(--bg); color: var(--ink); touch-action: none; cursor: crosshair; box-sizing: border-box; }
  canvas.text { cursor: text; }
  .label { position: absolute; transform: translateY(-50%); width: 28%; min-width: 90px; box-sizing: border-box; font: inherit; font-size: 16px; padding: 3px 6px; border: 1px solid var(--accent); border-radius: 6px; background: var(--surface); color: var(--ink); }
  .row { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  .small { font-size: 12px; margin: 6px 0 0; }
  .bad { color: var(--bad); }
  @media (max-width: 640px) {
    .sketch { margin: auto 0 0; width: 100vw; max-width: 100vw; border-radius: 14px 14px 0 0; padding: 12px; }
    .bar button { height: 40px; padding: 0 10px; }
  }
</style>
