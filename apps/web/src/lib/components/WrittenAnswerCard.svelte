<script lang="ts">
  import { setGlossarySkill } from "$lib/glossary.svelte";
  import { checkGate, gateReady } from "$lib/gate.svelte";
  /**
   * A free-response question (SPEC §6.3): one written answer per rubric part, and the answer
   * boxes of any auto-checked parts, all submitted together. Two submissions in normal mode
   * (one on the daily, which has its own Try again); Iterate Mode resubmits until it passes (SPEC §6.4).
   * Answers are edited as they read, with maths inline (MathTextEditor), and stored with maths between $…$.
   */
  import { tierOf } from "@intellectify/engine";
  import { MAX_ANSWER } from "@intellectify/content/marking";
  import type { QuestionT } from "$lib/content";
  import { answered, shownAnswer } from "$lib/autoParts";
  import AutoAnswer from "./AutoAnswer.svelte";
  import Markdown from "./Markdown.svelte";
  import MathKeypad from "./MathKeypad.svelte";
  import MathTextEditor from "./MathTextEditor.svelte";
  import { handOffSignals, newSignals, provideSignals } from "$lib/paste";
  import InkPad from "./InkPad.svelte";
  import SketchPad from "./SketchPad.svelte";
  import { stylusOn } from "$lib/ink";
  import type { Key } from "$lib/keypad";
  import { isTouch } from "$lib/mathlive";
  import PaperFirst from "./PaperFirst.svelte";
  import PaperTip from "./PaperTip.svelte";
  import { MAX_IMAGES, shrinkPhoto, transcribePhotos } from "$lib/photo";
  import { session } from "$lib/session.svelte";
  import { clearDraft, draftKey, loadDraft, pruneDrafts, saveDraft } from "$lib/draft";

  /** `previous`: the answers from an earlier try, put back so "Try again" can build on them. */
  let {
    question,
    onsubmit,
    submitted = false,
    previous,
    submissions = "1 submission",
    iterate = false,
  }: {
    question: QuestionT;
    onsubmit: (answers: Record<string, string>) => void | Promise<void>;
    submitted?: boolean;
    previous?: Record<string, string>;
    /** The header's submissions label: "2 submissions" in normal practice, "1 submission" on the daily. */
    submissions?: string;
    iterate?: boolean;
  } = $props();
  // Glossary terms in this question mean its own section's ones (SPEC §3.1).
  setGlossarySkill(() => question.skills.primary);

  const parts = $derived(question.parts);
  const written = $derived(parts.filter((p) => p.rubric));
  const tier = $derived(tierOf(question.rating));
  const points = $derived(parts.reduce((a, p) => a + (p.rubric?.criteria.reduce((b, c) => b + c.points, 0) ?? p.marks), 0));
  /** The written answers so far (SPEC §16.4e), kept over a reload until submitted. Photos are not kept. */
  const key = draftKey(question);
  pruneDrafts();
  const kept = loadDraft<Record<string, string>>(key);
  /** The draft is newer than `previous` (an earlier try), so it wins part by part. */
  let answers = $state<Record<string, string>>({
    ...previous,
    ...(kept && typeof kept === "object" ? Object.fromEntries(Object.entries(kept).filter(([id, v]) => typeof v === "string" && question.parts.some((p) => p.id === id))) : {}),
  });
  /** Set once the submission went through, so the draft is dropped and not written again. */
  let sent = false;
  /**
   * Photo answers (SPEC §10.5), per part: a tray of pages (camera shots or uploads, in order), read
   * together into text for the student to check. Photos stay on the device until read, then are dropped.
   */
  let photos = $state<Record<string, string[]>>({});
  let reading = $state<Record<string, boolean>>({});
  let photoError = $state<Record<string, string>>({});
  /** What the text in the answer was last read from. */
  let readFrom = $state<Record<string, "photo" | "drawing">>({});

  async function addPhotos(partId: string, e: Event & { currentTarget: HTMLInputElement }) {
    const files = [...(e.currentTarget.files ?? [])];
    e.currentTarget.value = "";
    photoError[partId] = "";
    const room = MAX_IMAGES - (photos[partId]?.length ?? 0);
    if (files.length > room) photoError[partId] = `Up to ${MAX_IMAGES} photos per answer`;
    try {
      const shrunk = await Promise.all(files.slice(0, Math.max(0, room)).map(shrinkPhoto));
      photos[partId] = [...(photos[partId] ?? []), ...shrunk];
    } catch (err) {
      photoError[partId] = (err as Error).message;
    }
  }
  const removePhoto = (partId: string, i: number) => (photos[partId] = (photos[partId] ?? []).filter((_, j) => j !== i));

  function addText(partId: string, text: string, from: "photo" | "drawing") {
    const before = (answers[partId] ?? "").trim();
    answers[partId] = before ? `${before}\n\n${text}` : text;
    readFrom[partId] = from;
  }

  async function readPhotos(partId: string) {
    const pages = photos[partId] ?? [];
    if (!pages.length || !session.backend) return;
    reading[partId] = true;
    photoError[partId] = "";
    try {
      const text = await transcribePhotos(session.backend, pages);
      addText(partId, text, "photo");
      photos[partId] = [];
    } catch (err) {
      photoError[partId] = (err as Error).message;
    } finally {
      reading[partId] = false;
    }
  }

  /** The keypad types into the answer last used (computers; phones use the maths keyboard). */
  const touch = isTouch();
  let editors = $state<Record<string, MathTextEditor | AutoAnswer | undefined>>({});
  let activePart = $state<string | null>(null);
  const typeable = (p: (typeof parts)[number]) => p.rubric || !["mcq", "multi-select", "structure", "formula", "chemical-equation"].includes(p.answer!.type);
  const target = () => editors[activePart && editors[activePart] ? activePart : (parts.find(typeable)?.id ?? "")];
  const press = (key: Key) => target()?.insert(key);
  const over = $derived(written.some((p) => (answers[p.id] ?? "").length > MAX_ANSWER));

  let sending = $state(false);
  /** Handwriting (SPEC §7.2): the pad's maths goes into the part it was opened from. */
  let pad = $state<InkPad>();
  let inkPart = $state<string | null>(null);
  const writeIn = (partId: string) => {
    inkPart = partId;
    pad?.open();
  };
  /** Drawings (SPEC §7.2): offered where the question asks for one. */
  let sketch = $state<SketchPad>();
  let sketchPart = $state<string | null>(null);
  const drawIn = (p: (typeof parts)[number]) => {
    sketchPart = p.id;
    sketch?.open(p.id, p.drawing === true || !p.drawing ? null : p.drawing);
  };
  /** Paste detector signals for this answer (SPEC §7.2), shared with its editors. */
  const signals = newSignals();
  provideSignals(signals);
  const ready = $derived(parts.every((p) => answered(p, answers[p.id])));

  $effect(() => {
    const d = Object.fromEntries(parts.map((p) => [p.id, answers[p.id] ?? ""]).filter(([, v]) => v.trim()));
    if (submitted || sent || !Object.keys(d).length) clearDraft(key);
    else saveDraft(key, d);
  });

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    if (!ready || sending || submitted) return;
    sending = true;
    handOffSignals(signals);
    await onsubmit(Object.fromEntries(parts.map((p) => [p.id, answers[p.id]!.trim()])));
    sent = true;
    clearDraft(key);
    sending = false;
  }

  // A new question: anonymous accounts past their limit must sign up or log in first (SPEC §2.1a).
  let gateChecked = false;
  $effect(() => {
    if (gateChecked || !gateReady()) return;
    gateChecked = true;
    checkGate();
  });
</script>

<article class="question">
  <div class="meta">
    <span class="tier step-chip s{tier}">Tier {tier}</span>
    <span class="muted">Rating {question.rating}</span>
    <span class="muted">Written, {points} point{points === 1 ? "" : "s"}</span>
    {#if question.requiresCalculator}<span class="muted">Calculator</span>{/if}
    <PaperFirst />
    {#if iterate}<span class="chip iterate" title="Iterate Mode: resubmit until it passes">Iterate</span>{/if}
    <span class="muted right">{iterate ? "Resubmit until it passes" : submissions}</span>
  </div>
  <PaperTip written />

  <Markdown text={question.stem} />

  <form onsubmit={submit}>
    {#each parts as p (p.id)}
      <div class="part">
        {#if parts.length > 1}<span class="part-id">({p.id})</span>{/if}
        <div class="part-body">
          {#if p.prompt}<Markdown text={p.prompt} />{/if}
          {#if submitted}
            <div class="preview" aria-live="polite">
              {#if (answers[p.id] ?? "").trim()}<Markdown text={shownAnswer(p, answers[p.id]!)} glossary={false} />{:else}<p class="muted">—</p>{/if}
            </div>
          {:else if p.answer}
            <AutoAnswer
              bind:this={editors[p.id]}
              bind:value={() => answers[p.id] ?? "", (v) => (answers[p.id] = v)}
              questionId={question.id}
              part={p}
              disabled={sending}
              label="Answer{parts.length > 1 ? ` to part ${p.id}` : ''}"
              onfocus={() => (activePart = p.id)}
            />
          {:else}
            <MathTextEditor
              bind:this={editors[p.id]}
              bind:value={answers[p.id]}
              disabled={sending}
              label="Answer{parts.length > 1 ? ` to part ${p.id}` : ''}"
              placeholder={p.drawing ? "Draw it here or on paper, or describe it" : "Your working. Use the keypad or type $ for maths"}
              onfocus={() => (activePart = p.id)}
            />
            {#if photos[p.id]?.length}
              <div class="tray">
                {#each photos[p.id] as img, i (img)}
                  <figure class="page">
                    <img src={img} alt="Page {i + 1}" />
                    <button type="button" class="remove" aria-label="Remove page {i + 1}" disabled={reading[p.id]} onclick={() => removePhoto(p.id, i)}>×</button>
                    <figcaption>{i + 1}</figcaption>
                  </figure>
                {/each}
                <button type="button" class="btn primary read" disabled={reading[p.id] || sending} onclick={() => readPhotos(p.id)}>
                  {reading[p.id] ? "Reading" : `Read ${photos[p.id]!.length} photo${photos[p.id]!.length === 1 ? "" : "s"}`}
                </button>
              </div>
            {/if}
            <div class="under">
              {#if p.drawing}
                <button type="button" class="photo btn link" disabled={sending} onclick={() => drawIn(p)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 2 V13.5 H14 M4.5 11 C7 11 6.5 4.5 9 4.5 S11.5 8.5 13.5 8.5" /></svg>
                  Draw
                </button>
              {/if}
              <button type="button" class="photo btn link" disabled={sending} onpointerdown={(e) => e.preventDefault()} onclick={() => (editors[p.id] as MathTextEditor | undefined)?.addMath()}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 9 H4.5 L6.8 13.5 L10 2.5 H14" /></svg>
                Maths
              </button>
              {#if stylusOn()}
                <button type="button" class="photo btn link" disabled={sending} onclick={() => writeIn(p.id)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 L3.6 10.4 L10.8 3.2 L12.8 5.2 L5.6 12.4 Z M9.6 4.4 L11.6 6.4" /></svg>
                  Handwrite
                </button>
              {/if}
              <label class="photo btn link">
                <input type="file" accept="image/*" capture="environment" disabled={reading[p.id] || sending} onchange={(e) => addPhotos(p.id, e)} />
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5.5 H4.6 L5.8 3.8 H10.2 L11.4 5.5 H14 V12.6 H2 Z" /><circle cx="8" cy="8.9" r="2.3" /></svg>
                Take photo
              </label>
              <label class="photo btn link">
                <input type="file" accept="image/*" multiple disabled={reading[p.id] || sending} onchange={(e) => addPhotos(p.id, e)} />
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 11 V3 M4.8 6.2 L8 3 L11.2 6.2 M2.5 10.5 V13 H13.5 V10.5" /></svg>
                Upload
              </label>
              {#if readFrom[p.id] && !reading[p.id]}<span class="from-photo">From {readFrom[p.id]}: check it</span>{/if}
              {#if photoError[p.id]}<span class="photo-error" role="status">{photoError[p.id]}</span>{/if}
              <span class="count muted" class:bad={(answers[p.id] ?? "").length > MAX_ANSWER}>{(answers[p.id] ?? "").length} / {MAX_ANSWER}</span>
            </div>
          {/if}
        </div>
      </div>
    {/each}

    {#if !submitted && !touch}<MathKeypad oninsert={press} />{/if}
    {#if !submitted && stylusOn()}<InkPad bind:this={pad} oninsert={(latex) => inkPart && editors[inkPart]?.insert({ insert: latex } as Key)} />{/if}

    {#if !submitted && parts.some((p) => p.drawing)}<SketchPad bind:this={sketch} ondone={(text) => sketchPart && addText(sketchPart, text, "drawing")} />{/if}

    {#if !submitted}
      <div class="actions">
        <button class="btn primary" disabled={!ready || sending || over}>{sending ? "Submitting" : "Submit for marking"}</button>
      </div>
    {/if}
  </form>
</article>

<style>
  .chip.iterate { font-size: 11px; font-weight: 600; color: var(--accent); border: 1px solid var(--accent); border-radius: 999px; padding: 0 8px; }
  .question { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; }
  .meta { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; font-size: 12px; margin-bottom: 14px; }
  .tier { font-weight: 600; }
  .right { margin-left: auto; }
  form { display: flex; flex-direction: column; gap: 16px; margin-top: 16px; }
  .part { display: flex; gap: 10px; }
  .part-id { font-weight: 600; padding-top: 2px; }
  .part-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .preview { border: 1px solid var(--line); border-radius: 8px; padding: 10px 12px; background: var(--bg); min-height: 60px; }
  .under { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
  .count { font-size: 11px; margin-left: auto; }
  .count.bad { color: var(--bad); }
  .photo { position: relative; gap: 5px; }
  .photo input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
  .photo svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linejoin: round; }
  .tray { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .page { position: relative; margin: 0; width: 64px; height: 84px; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; background: var(--bg); }
  .page img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .page figcaption { position: absolute; left: 4px; bottom: 3px; font-size: 10px; font-weight: 600; color: #fff; background: rgba(15, 22, 35, 0.6); border-radius: 3px; padding: 0 4px; }
  .page .remove { position: absolute; top: 2px; right: 2px; width: 18px; height: 18px; border: 0; border-radius: 50%; background: rgba(15, 22, 35, 0.6); color: #fff; font-size: 12px; line-height: 18px; cursor: pointer; padding: 0; }
  .read { padding: 6px 12px; font-size: 13px; }
  .photo:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .from-photo { font-size: 12px; color: var(--accent); font-weight: 500; }
  .photo-error { font-size: 12px; color: var(--bad); }
  .actions { display: flex; gap: 8px; }
</style>
