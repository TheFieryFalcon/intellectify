<script lang="ts">
  /**
   * Draw a structure (SPEC §7.1): tap to place an atom, drag from it to bond a new one, tap a bond to make it
   * double or triple. The drawing is kept as text (writeStructure) and checked like any typed answer.
   * A photo of a drawing on paper is read onto the pad, for the student to check (SPEC §10.5).
   * Keyboard: arrows move, Enter uses the tool, Shift+arrow bonds that way, Delete erases.
   */
  import { emptyStructure, GROUPS, OPEN, readStructure, structureFromReading, writeStructure, type Structure, type StructureSpec } from "@intellectify/checker";
  import { session } from "$lib/session.svelte";
  import { atomLabel, charge as chargeText, structureShapes, UNIT } from "@intellectify/content/molecule";

  let { value = $bindable(""), spec, disabled = false, label }: { value?: string; spec: StructureSpec; disabled?: boolean; label: string } = $props();

  const read = (text: string): Structure => {
    try {
      return readStructure(text);
    } catch {
      return emptyStructure();
    }
  };
  const s = $derived(read(value));
  const lewis = $derived(!!spec.lonePairs);
  const elements = $derived(lewis ? ["H", "C", "N", "O", "S", "P", "F", "Cl", "Br", "I", "B", "Be", "Si", "Xe"] : ["C", "H", "O", "N", "Cl", "Br", "F", "CH3", "CH2", "CH", "OH", "NH2", "COOH"]);
  const unit = $derived(spec.key.includes(OPEN));
  type Tool = { id: string; show: string; name: string };
  const tools = $derived<Tool[]>([
    ...(unit ? [{ id: OPEN, show: "—", name: "Open bond" }] : []),
    ...(lewis ? [{ id: "lone", show: "••", name: "Lone pair" }] : [{ id: "+", show: "+", name: "Positive charge" }, { id: "-", show: "−", name: "Negative charge" }]),
    { id: "move", show: "Move", name: "Move" },
    { id: "erase", show: "Erase", name: "Erase" },
  ]);
  let tool = $state("C");
  const placing = $derived(elements.includes(tool) || tool === OPEN);

  let width = $state(0);
  const ROWS = 7;
  const cols = $derived(Math.max(9, Math.floor(width / UNIT), ...s.atoms.map((a) => Math.ceil(a.x) + 1)));
  const rows = $derived(Math.max(ROWS, ...s.atoms.map((a) => Math.ceil(a.y) + 1)));

  let past = $state<string[]>([]);
  function save(next: Structure) {
    const text = writeStructure(next);
    if (text === value) return;
    past = [...past.slice(-60), value];
    value = text;
  }
  const undo = () => {
    value = past.at(-1) ?? "";
    past = past.slice(0, -1);
  };
  const copy = (): Structure => ({ atoms: s.atoms.map((a) => ({ ...a })), bonds: s.bonds.map((b) => ({ ...b })), charge: s.charge });

  let svg = $state<SVGSVGElement>();
  type P = { x: number; y: number };
  const at = (e: PointerEvent): P => {
    const r = svg!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * cols, y: ((e.clientY - r.top) / r.height) * rows };
  };
  const snap = (p: P): P => ({ x: Math.min(cols - 0.5, Math.max(0.5, Math.floor(p.x) + 0.5)), y: Math.min(rows - 0.5, Math.max(0.5, Math.floor(p.y) + 0.5)) });
  const atomAt = (p: P, r = 0.45) => {
    let best = -1;
    let d = r;
    s.atoms.forEach((a, i) => {
      const dist = Math.hypot(a.x - p.x, a.y - p.y);
      if (dist < d) [best, d] = [i, dist];
    });
    return best;
  };
  const bondAt = (p: P) =>
    s.bonds.findIndex((b) => {
      const [a, c] = [s.atoms[b.a]!, s.atoms[b.b]!];
      const [dx, dy] = [c.x - a.x, c.y - a.y];
      const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy);
      return t > 0.1 && t < 0.9 && Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy) < 0.3;
    });

  function bond(next: Structure, a: number, b: number) {
    const hit = next.bonds.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    if (hit) hit.order = (hit.order % 3) + 1;
    else next.bonds.push({ a, b, order: 1 });
  }
  const newAtom = (next: Structure, p: P) => next.atoms.push({ el: placing ? tool : "C", charge: 0, lone: 0, ...p }) - 1;
  function eraseAtom(next: Structure, i: number) {
    next.atoms.splice(i, 1);
    next.bonds = next.bonds.filter((b) => b.a !== i && b.b !== i).map((b) => ({ ...b, a: b.a - (b.a > i ? 1 : 0), b: b.b - (b.b > i ? 1 : 0) }));
    if (!next.atoms.length) next.charge = 0;
  }
  /** The tool used at a point, as a tap. */
  function tap(p: P) {
    const next = copy();
    const i = atomAt(p);
    if (i >= 0) {
      const a = next.atoms[i]!;
      if (tool === "erase") eraseAtom(next, i);
      else if (tool === "lone") a.lone = a.el === OPEN ? 0 : (a.lone + 1) % 5;
      else if (tool === "+" || tool === "-") a.charge = Math.max(-3, Math.min(3, a.charge + (tool === "+" ? 1 : -1)));
      else if (placing) Object.assign(a, { el: tool, lone: 0, charge: 0 });
      return save(next);
    }
    const b = bondAt(p);
    if (b >= 0) {
      if (tool === "erase") next.bonds.splice(b, 1);
      else next.bonds[b]!.order = (next.bonds[b]!.order % 3) + 1;
      return save(next);
    }
    if (placing) {
      newAtom(next, snap(p));
      save(next);
    }
  }

  let drag = $state<{ from: number; start: P; now: P; moved: boolean } | null>(null);
  function down(e: PointerEvent) {
    if (disabled || !e.isPrimary || e.button) return;
    e.preventDefault();
    svg!.setPointerCapture(e.pointerId);
    svg!.focus({ preventScroll: true });
    cursor = null;
    const p = at(e);
    drag = { from: atomAt(p), start: p, now: p, moved: false };
  }
  function move(e: PointerEvent) {
    if (!drag) return;
    const now = at(e);
    drag = { ...drag, now, moved: drag.moved || Math.hypot(now.x - drag.start.x, now.y - drag.start.y) > 0.4 };
  }
  function up() {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.moved || d.from < 0) return d.moved ? undefined : tap(d.start);
    const next = copy();
    const to = atomAt(d.now);
    if (tool === "move") {
      const place = snap(d.now);
      if (to < 0 || to === d.from) Object.assign(next.atoms[d.from]!, place);
    } else if (tool === "erase" || to === d.from) return;
    else bond(next, d.from, to >= 0 ? to : newAtom(next, snap(d.now)));
    save(next);
  }

  /** Keyboard: a cell of the grid. */
  let cursor = $state<P | null>(null);
  const STEP: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  function key(e: KeyboardEvent) {
    if (disabled) return;
    const step = STEP[e.key];
    if (step || e.key === "Enter" || e.key === " " || e.key === "Delete" || e.key === "Backspace") e.preventDefault();
    if (!step && e.key !== "Enter" && e.key !== " " && e.key !== "Delete" && e.key !== "Backspace") return;
    const c = cursor ?? { x: 0.5, y: Math.floor(rows / 2) + 0.5 };
    if (!cursor) {
      cursor = c;
      if (step) return;
    }
    if (step) {
      const to = snap({ x: c.x + step[0], y: c.y + step[1] });
      const from = atomAt(c);
      if (e.shiftKey && from >= 0 && (to.x !== c.x || to.y !== c.y)) {
        const next = copy();
        const hit = atomAt(to);
        bond(next, from, hit >= 0 ? hit : newAtom(next, to));
        save(next);
      }
      cursor = to;
    } else if (e.key === "Delete" || e.key === "Backspace") {
      const i = atomAt(c);
      if (i < 0) return;
      const next = copy();
      eraseAtom(next, i);
      save(next);
    } else tap(c);
  }

  /** A photo (SPEC §10.5): read onto the pad, where Undo brings back what was there. It isn't kept. */
  let reading = $state(false);
  let fromPhoto = $state<string | null>(null);
  let photoError = $state("");
  async function photo(e: Event & { currentTarget: HTMLInputElement }) {
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = "";
    if (!file || !session.backend) return;
    reading = true;
    photoError = "";
    try {
      const { shrinkPhoto, transcribePhotos } = await import("$lib/photo");
      const got = structureFromReading(await transcribePhotos(session.backend, [await shrinkPhoto(file)], "structure"), { lonePairs: lewis });
      if (disabled) return;
      save(got);
      fromPhoto = value;
    } catch (err) {
      photoError = (err as Error).message;
    } finally {
      reading = false;
    }
  }

  const shapes = $derived(structureShapes({ ...s, charge: 0 }).body);
  const setCharge = (by: number) => {
    const next = copy();
    next.charge = Math.max(-4, Math.min(4, next.charge + by));
    save(next);
  };
  const said = $derived(s.atoms.length ? `${s.atoms.map((a) => (a.el === OPEN ? "open bond" : a.el)).join(", ")}; ${s.bonds.length} bond${s.bonds.length === 1 ? "" : "s"}` : "Empty");
</script>

<div class="structure field" bind:clientWidth={width}>
  {#if !disabled}
    <div class="bar" role="toolbar" aria-label="Atoms and tools">
      {#each elements as el (el)}
        <button type="button" class:on={tool === el} aria-pressed={tool === el} aria-label={el} onclick={() => (tool = el)}>{atomLabel(el)}</button>
      {/each}
      <span class="gap"></span>
      {#each tools as t (t.id)}
        <button type="button" class="tool" class:on={tool === t.id} aria-pressed={tool === t.id} aria-label={t.name} title={t.name} onclick={() => (tool = t.id)}>{t.show}</button>
      {/each}
    </div>
  {/if}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <svg
    bind:this={svg}
    viewBox="0 0 {cols * UNIT} {rows * UNIT}"
    class:still={disabled}
    role="application"
    aria-label="{label}: {said}"
    tabindex={disabled ? -1 : 0}
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={() => (drag = null)}
    onkeydown={key}
    onblur={() => (cursor = null)}
  >
    {#if !disabled}
      {#each Array(cols) as _, i}{#each Array(rows) as _, j}<circle class="dot" cx={(i + 0.5) * UNIT} cy={(j + 0.5) * UNIT} r="1.3" />{/each}{/each}
    {/if}
    {#each s.atoms as a}{#if a.el === OPEN && !disabled}<circle class="open" cx={a.x * UNIT} cy={a.y * UNIT} r="5" />{/if}{/each}
    {@html shapes}
    {#if drag?.moved && drag.from >= 0 && tool !== "erase"}
      {@const a = s.atoms[drag.from]!}
      {@const to = snap(drag.now)}
      <line class="ghost" x1={a.x * UNIT} y1={a.y * UNIT} x2={to.x * UNIT} y2={to.y * UNIT} />
    {/if}
    {#if cursor}<rect class="cursor" x={(cursor.x - 0.42) * UNIT} y={(cursor.y - 0.42) * UNIT} width={0.84 * UNIT} height={0.84 * UNIT} rx="6" />{/if}
    {#if !s.atoms.length && !disabled}<text class="hint" x={(cols * UNIT) / 2} y={UNIT * 0.95} text-anchor="middle">Tap to place, drag to bond</text>{/if}
  </svg>
  {#if !disabled || s.charge}
    <div class="foot">
      {#if lewis}
        <span class="charge">
          Charge
          {#if !disabled}<button type="button" aria-label="Lower the charge" disabled={!s.atoms.length} onclick={() => setCharge(-1)}>−</button>{/if}
          <output>{s.charge ? chargeText(s.charge) : "0"}</output>
          {#if !disabled}<button type="button" aria-label="Raise the charge" disabled={!s.atoms.length} onclick={() => setCharge(1)}>+</button>{/if}
        </span>
      {/if}
      {#if !disabled}
        <label class="photo btn quiet" class:busy={reading}>
          <input type="file" accept="image/*" capture="environment" disabled={reading} onchange={photo} />
          Take photo
        </label>
        <label class="photo btn quiet" class:busy={reading}>
          <input type="file" accept="image/*" disabled={reading} onchange={photo} />
          Upload
        </label>
        {#if reading}<span class="note" role="status">Reading</span>
        {:else if photoError}<span class="note bad" role="status">{photoError}</span>
        {:else if fromPhoto && fromPhoto === value}<span class="note" role="status">From photo: check it</span>{/if}
        <span class="right">
          <button type="button" class="btn quiet" disabled={!past.length} onclick={undo}>Undo</button>
          <button type="button" class="btn quiet" disabled={!s.atoms.length} onclick={() => save(emptyStructure())}>Clear</button>
        </span>
      {/if}
    </div>
  {/if}
</div>

<style>
  .structure { border: 1px solid var(--line); border-radius: 10px; background: var(--surface); overflow: hidden; }
  .bar { display: flex; flex-wrap: wrap; gap: 5px; padding: 8px; border-bottom: 1px solid var(--line); }
  .bar button { min-width: 36px; height: 34px; padding: 0 7px; font: inherit; font-size: 14px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--ink); cursor: pointer; }
  .bar button:hover { border-color: var(--accent); }
  .bar button.on { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); font-weight: 600; }
  .gap { width: 8px; }
  svg { display: block; width: 100%; height: auto; color: var(--ink); background: var(--bg); touch-action: none; cursor: crosshair; user-select: none; -webkit-user-select: none; outline: none; }
  svg:focus-visible { box-shadow: inset 0 0 0 2px var(--accent); }
  svg.still { cursor: default; touch-action: auto; }
  .dot { fill: var(--line); }
  .open { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; }
  .ghost { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 4 4; }
  .cursor { fill: none; stroke: var(--accent); stroke-width: 2; }
  .hint { fill: var(--muted); font-size: 15px; }
  .foot { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; padding: 6px 8px; border-top: 1px solid var(--line); font-size: 13px; }
  .charge { display: inline-flex; align-items: center; gap: 6px; color: var(--muted); }
  .charge button { width: 30px; height: 30px; font: inherit; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--ink); cursor: pointer; }
  .charge output { min-width: 22px; text-align: center; color: var(--ink); font-weight: 600; }
  .foot .btn { padding: 6px 8px; }
  .photo { position: relative; }
  .photo input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
  .photo:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .photo.busy { opacity: 0.5; }
  .note { font-size: 12px; color: var(--accent); font-weight: 500; }
  .note.bad { color: var(--bad); font-weight: 400; }
  .right { margin-left: auto; display: flex; gap: 4px; }
  @media (pointer: coarse) {
    .bar button { min-width: 40px; height: 40px; }
    .charge button { width: 40px; height: 40px; }
  }
</style>
