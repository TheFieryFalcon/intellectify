<script lang="ts">
  import { setGlossarySkill } from "$lib/glossary.svelte";
  import { checkGate, gateReady } from "$lib/gate.svelte";
  /**
   * One question: stem, parts and answer inputs, with attempts per part (SPEC §16.4).
   * Calls `onresolve` once every part is solved, out of attempts, or given up.
   * Iterate Mode (docs/proposal-iterate-mode.md §4): no Give up, unlimited attempts (choice types options − 1),
   * a repeated wrong answer uses no attempt, and a stuck prompt shows once at the tier's normal limit.
   */
  import { maxAttempts, tierOf, type AnswerMode } from "@intellectify/engine";
  import { ITERATE_FACTS, STUCK_COPY, stuck, stuckPromptFor } from "$lib/iterate.svelte";
  import { onDestroy } from "svelte";
  import { structureKey, type AnswerSpec, type StructureSpec } from "@intellectify/checker";
  import type { QuestionT } from "$lib/content";
  import { partRating } from "@intellectify/content/schema";
  import { answerHint, type PartResult } from "$lib/practice";
  import Markdown from "./Markdown.svelte";
  import ChemField from "./ChemField.svelte";
  import MathField from "./MathField.svelte";
  import MathKeypad from "./MathKeypad.svelte";
  import StructurePad from "./StructurePad.svelte";
  import type { Key } from "$lib/keypad";
  import PaperFirst from "./PaperFirst.svelte";
  import PaperTip from "./PaperTip.svelte";
  import { paperFirst } from "$lib/paper.svelte";
  import { handOffSignals, newSignals, provideSignals } from "$lib/paste";
  import InkPad from "./InkPad.svelte";
  import { stylusOn } from "$lib/ink";
  import { shownOptions } from "$lib/options";
  import { clearDraft, draftKey, loadDraft, pruneDrafts, saveDraft } from "$lib/draft";

  /**
   * `previous`: the answers from an earlier try (as given to `onresolve`), put back so "Try again" can build on them.
   * `mode`: the rules this question was served under. `onattempt`: called after every attempt that counts.
   * `attempts`: a limit on every part in place of its tier's (one in Change of State).
   */
  let {
    question,
    onresolve,
    header = true,
    previous,
    mode = "normal",
    onattempt,
    attempts,
  }: {
    question: QuestionT;
    onresolve: (parts: PartResult[], answers: string[]) => void | Promise<void>;
    header?: boolean;
    previous?: string[];
    mode?: AnswerMode;
    onattempt?: () => void;
    attempts?: number;
  } = $props();
  // Glossary terms in this question mean its own section's ones (SPEC §3.1).
  setGlossarySkill(() => question.skills.primary);
  const iterate = $derived(mode === "iterate");

  /** `tried`: wrong answers already given to this part (Iterate Mode), so repeating one uses no attempt. */
  type PartState = { answer: string; choice: string[]; features: string[]; none: boolean[]; attempts: number; solvedOn: number | null; done: boolean; message: string | null; marks: boolean[] | null; tried: string[] };
  const isChoice = (spec: AnswerSpec | undefined) => spec?.type === "mcq" || spec?.type === "multi-select";
  const isChem = (spec: AnswerSpec | undefined) => spec?.type === "formula" || spec?.type === "chemical-equation";
  const isStructure = (spec: AnswerSpec | undefined) => spec?.type === "structure";
  const featuresOf = (spec: AnswerSpec | undefined) => (spec?.type === "features" ? spec.features : null);
  const fresh = (q: QuestionT, before?: string[]): PartState[] =>
    q.parts.map((p, i) => {
      const n = featuresOf(p.answer as AnswerSpec | undefined)?.length ?? 0;
      const st: PartState = { answer: "", choice: [], features: Array(n).fill(""), none: Array(n).fill(false), attempts: 0, solvedOn: null, done: false, message: null, marks: null, tried: [] };
      const prev = before?.[i] ?? "";
      if (!prev) return st;
      if (n) {
        const given = prev.split("\n");
        st.features = st.features.map((_, j) => (given[j] === "none" ? "" : (given[j] ?? "")));
        st.none = st.none.map((_, j) => given[j] === "none");
      } else if (isChoice(p.answer as AnswerSpec | undefined)) {
        const ids = new Set((p.options ?? []).map((o) => o.id));
        st.choice = prev.split(",").filter((c) => ids.has(c));
      } else st.answer = prev;
      return st;
    });
  /** A feature-entry part's answers, one per feature ("none" where None is ticked). */
  const featureAnswers = (st: PartState) => st.features.map((f, j) => (st.none[j] ? "none" : f));
  /**
   * Attempts are kept in this browser until the question is resolved, so a reload doesn't give the
   * tries back (keyed by question and its stem, so another variant starts fresh).
   */
  const SAVED_FOR_MS = 7 * 86_400_000;
  const savedKey = (q: QuestionT) => `intellectify:attempts:${q.id}`;
  const fingerprint = (q: QuestionT) => `${q.stem}\u0000${q.parts.map((p) => JSON.stringify(p.answer ?? null)).join("\u0000")}`;
  function restore(q: QuestionT): PartState[] {
    const base = fresh(q, previous);
    try {
      const raw = JSON.parse(localStorage.getItem(savedKey(q)) ?? "null") as { f: string; at: number; stuck?: boolean; parts: Pick<PartState, "attempts" | "solvedOn" | "done" | "message" | "marks" | "tried">[] } | null;
      if (!raw || raw.f !== fingerprint(q) || Date.now() - raw.at > SAVED_FOR_MS || raw.parts.length !== base.length) return base;
      stuckShown = !!raw.stuck;
      return base.map((st, i) => ({ ...st, ...raw.parts[i]!, tried: raw.parts[i]!.tried ?? [] }));
    } catch {
      return base;
    }
  }
  function saveAttempts() {
    try {
      const k = savedKey(question);
      if (parts.every((p) => p.done) || parts.every((p) => p.attempts === 0 && !p.done)) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify({ f: fingerprint(question), at: Date.now(), stuck: stuckShown, parts: parts.map(({ attempts, solvedOn, done, message, marks, tried }) => ({ attempts, solvedOn, done, message, marks, tried })) }));
    } catch {
      /* storage blocked: attempts last until the page goes */
    }
  }
  /** The stuck prompt has been shown for this question (once per question, §7). */
  let stuckShown = $state(false);
  /** What has been entered so far (SPEC §16.4e), kept over a reload until the question is resolved. */
  type Draft = Pick<PartState, "answer" | "choice" | "features" | "none">[];
  const key = draftKey(question);
  pruneDrafts();
  /** The draft is newer than `previous` or a restored attempt's answer, so it wins. */
  function withDraft(base: PartState[]): PartState[] {
    const d = loadDraft<Draft>(key);
    if (!Array.isArray(d) || d.length !== base.length) return base;
    return base.map((st, i) => {
      const p = d[i];
      if (!p) return st;
      const same = (a: unknown, n: number) => Array.isArray(a) && a.length === n;
      return {
        ...st,
        answer: typeof p.answer === "string" ? p.answer : "",
        choice: Array.isArray(p.choice) ? p.choice.filter((c) => typeof c === "string") : [],
        features: same(p.features, st.features.length) ? p.features.map(String) : st.features,
        none: same(p.none, st.none.length) ? p.none.map(Boolean) : st.none,
      };
    });
  }
  let parts = $state<PartState[]>(withDraft(restore(question)));
  let checking = $state(false);
  /** Paste detector signals for this answer (SPEC §7.2), shared with its fields. */
  const signals = newSignals();
  provideSignals(signals);
  let checker: typeof import("@intellectify/checker") | null = null;
  import("@intellectify/checker").then((m) => (checker = m));

  const tier = $derived(tierOf(question.rating));
  /** Ratings are per part (SPEC §5.1): each part has its own tier and attempts. */
  const partTiers = $derived(question.parts.map((p) => tierOf(partRating(question, p))));
  const mixed = $derived(new Set(partTiers).size > 1);
  const kindOf = (i: number) => {
    const p = question.parts[i];
    return { type: p?.answer?.type, options: p?.options?.length };
  };
  const allowedFor = (i: number) => attempts ?? maxAttempts(partTiers[i] ?? tier, mode, kindOf(i));
  /** The header's count: one part's own limit, or the tier's when every part shares it. */
  const allowed = $derived(question.parts.length === 1 ? allowedFor(0) : (attempts ?? maxAttempts(tier, mode)));
  /** Normal mode's limit for a part: where Iterate Mode's stuck prompt appears (§7). */
  const normalLimit = (i: number) => maxAttempts(partTiers[i] ?? tier);
  /** The stuck prompt for this question, once shown: Tutorial for Tier ≤ 3, Share for Tier ≥ 4. */
  let prompt = $state<"tutorial" | "share" | null>(null);
  /** A new question clears any stuck highlight; a reload brings it back. */
  stuck.current = null;
  $effect(() => {
    if (iterate && stuckShown && prompt === null) {
      const i = parts.findIndex((p, j) => !p.done && p.attempts >= normalLimit(j));
      prompt = stuckPromptFor(partTiers[i < 0 ? 0 : i] ?? tier);
      stuck.current = prompt;
    }
  });
  onDestroy(() => (stuck.current = null));
  /** What a part's answer is, for spotting a repeat: choices in any order, typed answers ignoring spaces. */
  const answerKey = (i: number, st: PartState): string => {
    const spec = question.parts[i]?.answer as AnswerSpec | undefined;
    if (isChoice(spec)) return [...st.choice].sort().join(",");
    if (featuresOf(spec)) return featureAnswers(st).map((a) => a.replace(/\s+/g, "")).join("\n");
    if (isStructure(spec)) return structureKey(st.answer);
    return st.answer.replace(/\s+/g, "");
  };
  const resolved = $derived(parts.length > 0 && parts.every((p) => p.done));

  $effect(() => {
    if (resolved) return clearDraft(key);
    const d: Draft = parts.map(({ answer, choice, features, none }) => ({ answer, choice: [...choice], features: [...features], none: [...none] }));
    if (d.some((p) => p.answer.trim() || p.choice.length || p.features.some((f) => f.trim()) || p.none.some(Boolean))) saveDraft(key, d);
    else clearDraft(key);
  });

  /** One keypad per question (computers; phones use the field's own keyboard): it types into the last answer box used. */
  const touch = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
  let pad = $state<InkPad>();
  /** Answer boxes by "part" or "part.feature". */
  let fields = $state<Record<string, MathField | undefined>>({});
  let active = $state("0");
  const typed = $derived(question.parts.some((p) => !isChoice(p.answer) && !isChem(p.answer) && !isStructure(p.answer)));
  const boxes = $derived(
    question.parts.flatMap((p, i) => (isChoice(p.answer) || isStructure(p.answer) ? [] : (featuresOf(p.answer as AnswerSpec | undefined)?.map((_, j) => `${i}.${j}`) ?? [`${i}`]))),
  );
  function press(key: Key) {
    const open = (k: string) => {
      const [i, j] = k.split(".").map(Number);
      return !parts[i!]?.done && !(j !== undefined && parts[i!]?.none[j]) && fields[k];
    };
    const k = open(active) ? active : boxes.find(open);
    if (k) fields[k]!.insert(key);
  }

  async function check() {
    if (resolved || checking) return;
    checking = true;
    let counted = false;
    checker ??= await import("@intellectify/checker");
    question.parts.forEach((p, i) => {
      const st = parts[i]!;
      if (st.done || !p.answer) return;
      const feats = featuresOf(p.answer as AnswerSpec);
      const given = isChoice(p.answer) ? (p.answer.type === "mcq" ? (st.choice[0] ?? "") : st.choice) : feats ? featureAnswers(st) : st.answer;
      if ((typeof given === "string" && !given.trim()) || (Array.isArray(given) && (given.length === 0 || (feats && given.some((g) => !g.trim()))))) {
        st.message = "Enter an answer first";
        return;
      }
      const key = answerKey(i, st);
      if (iterate && st.tried.includes(key)) {
        st.message = "Already tried";
        return;
      }
      const verdict = checker!.checkAnswer(p.answer as AnswerSpec, given);
      st.attempts += 1;
      counted = true;
      if (verdict.correct) {
        st.solvedOn = st.attempts;
        st.done = true;
        st.message = null;
      } else {
        const left = allowedFor(i) - st.attempts;
        if (iterate) {
          st.tried = [...st.tried, key];
          st.message = `${verdict.message}, attempt ${st.attempts}`;
          if (!stuckShown && !st.done && left > 0 && st.attempts >= normalLimit(i)) stuckShown = true;
        } else st.message = left > 0 ? `${verdict.message}, ${left} attempt${left === 1 ? "" : "s"} left` : verdict.message;
        if (left <= 0) st.done = true;
      }
      // Once a feature-entry part is over, show which features were right.
      if (st.done && feats) st.marks = checker!.checkFeatures(feats, featureAnswers(st));
    });
    checking = false;
    saveAttempts();
    if (counted) onattempt?.();
    if (parts.every((p) => p.done)) await finish();
  }

  async function giveUp() {
    parts.forEach((p) => {
      if (!p.done) {
        p.done = true;
        p.message = null;
      }
    });
    saveAttempts();
    await finish();
  }

  async function finish() {
    handOffSignals(signals);
    await onresolve(
      question.parts.map((p, i) => ({ id: p.id, marks: p.marks, solvedOn: parts[i]!.solvedOn })),
      parts.map((p, i) => (featuresOf(question.parts[i]?.answer as AnswerSpec | undefined) ? featureAnswers(p).join("\n") : p.answer || p.choice.join(","))),
    );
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
  {#if header}
    <div class="meta">
      <span class="tier step-chip s{tier}">Tier {tier}</span>
      <span class="muted">Rating {question.rating}</span>
      {#if question.requiresCalculator}<span class="muted">Calculator</span>{/if}
      {#if paperFirst(question)}<PaperFirst />{/if}
      {#if iterate}<span class="chip iterate" title={ITERATE_FACTS}>Iterate</span>{/if}
      {#if !resolved && (!mixed || iterate || attempts)}<span class="muted attempts">{allowed === Infinity ? "Unlimited attempts" : iterate ? `${allowed} attempt${allowed === 1 ? "" : "s"}` : `${allowed} attempt${allowed === 1 ? "" : "s"} per part`}</span>{/if}
    </div>
    {#if paperFirst(question)}<PaperTip />{/if}
  {/if}

  <Markdown text={question.stem} />

  <form onsubmit={(e) => { e.preventDefault(); check(); }}>
    {#each question.parts as p, i (p.id)}
      {@const st = parts[i]!}
      <div class="part" class:solved={st.solvedOn !== null} class:failed={st.done && st.solvedOn === null}>
        {#if question.parts.length > 1}<span class="part-id">({p.id}){#if mixed}<span class="part-tier">T{partTiers[i]}</span>{/if}</span>{/if}
        <div class="part-body">
          {#if p.prompt}<Markdown text={p.prompt} />{/if}
          {#if isChoice(p.answer)}
            <div class="options" role={p.answer?.type === "mcq" ? "radiogroup" : "group"}>
              {#each shownOptions(question.id, p.options) as o (o.id)}
                <label class="option" class:picked={st.choice.includes(o.id)} class:tried={iterate && p.answer?.type === "mcq" && st.tried.includes(o.id)}>
                  {#if p.answer?.type === "mcq"}
                    <input type="radio" name="part-{p.id}" value={o.id} disabled={st.done || (iterate && st.tried.includes(o.id))} checked={st.choice[0] === o.id} onchange={() => (st.choice = [o.id])} />
                  {:else}
                    <input type="checkbox" value={o.id} disabled={st.done} checked={st.choice.includes(o.id)}
                      onchange={(e) => (st.choice = e.currentTarget.checked ? [...st.choice, o.id] : st.choice.filter((c) => c !== o.id))} />
                  {/if}
                  <Markdown text={o.text} inline />
                </label>
              {/each}
            </div>
          {:else if p.answer?.type === "features"}
            <div class="features">
              {#each p.answer.features as f, j (f.id)}
                <div class="feature" class:good={st.marks?.[j] === true} class:bad={st.marks?.[j] === false}>
                  <span class="flabel">{f.label}</span>
                  {#if st.none[j]}
                    <span class="none-box">None</span>
                  {:else}
                    <MathField bind:this={fields[`${i}.${j}`]} bind:value={st.features[j]} disabled={st.done} label={f.label} onsubmit={check} onfocus={() => (active = `${i}.${j}`)} />
                  {/if}
                  <label class="none"><input type="checkbox" bind:checked={st.none[j]} disabled={st.done} /> None</label>
                </div>
              {/each}
            </div>
          {:else if isStructure(p.answer)}
            <StructurePad bind:value={st.answer} spec={p.answer as StructureSpec} disabled={st.done} label="Answer{question.parts.length > 1 ? ` to part ${p.id}` : ''}" />
          {:else if isChem(p.answer)}
            <ChemField bind:value={st.answer} equation={p.answer?.type === "chemical-equation"} disabled={st.done} label="Answer{question.parts.length > 1 ? ` to part ${p.id}` : ''}" onsubmit={check} onfocus={() => (active = `${i}`)} />
            {#if answerHint(p.answer) && !st.done}<p class="field-hint">{answerHint(p.answer)}</p>{/if}
          {:else}
            <MathField bind:this={fields[`${i}`]} bind:value={st.answer} disabled={st.done} label="Answer{question.parts.length > 1 ? ` to part ${p.id}` : ''}" onsubmit={check} onfocus={() => (active = `${i}`)} />
            {#if answerHint(p.answer) && !st.done}<p class="field-hint">{answerHint(p.answer)}</p>{/if}
          {/if}
          {#if st.solvedOn !== null}
            <p class="feedback good">Correct{st.solvedOn > 1 ? ` on attempt ${st.solvedOn}` : ""}</p>
          {:else if st.message}
            <p class="feedback bad" role="status">{st.message}</p>
          {/if}
        </div>
      </div>
    {/each}

    {#if !resolved && typed && !touch}<MathKeypad oninsert={press} />{/if}
    {#if !resolved && typed && stylusOn()}
      <button type="button" class="btn link write" onclick={() => pad?.open()}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 L3.6 10.4 L10.8 3.2 L12.8 5.2 L5.6 12.4 Z M9.6 4.4 L11.6 6.4" /></svg> Handwrite</button>
      <InkPad bind:this={pad} oninsert={(latex) => press({ insert: latex } as Key)} />
    {/if}

    {#if !resolved && prompt}<p class="stuck-line" role="status">{STUCK_COPY[prompt]}</p>{/if}
    {#if !resolved}
      <div class="actions">
        <button class="btn primary" disabled={checking}>Check</button>
        {#if !iterate}<button type="button" class="btn quiet" onclick={giveUp}>Give up</button>{/if}
      </div>
    {/if}
  </form>
</article>

<style>
  .question { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 22px; }
  .meta { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; font-size: 12px; margin-bottom: 14px; }
  .tier { font-weight: 600; }
  .attempts { margin-left: auto; }
  form { display: flex; flex-direction: column; gap: 16px; margin-top: 16px; }
  .part { display: flex; gap: 10px; }
  .part-id { font-weight: 600; padding-top: 2px; display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .part-tier { font-size: 10px; font-weight: 600; color: var(--accent); }
  .part-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
  .part.solved :global(.field) { border-color: var(--good); }
  .part.failed :global(.field) { border-color: var(--bad); }
  .options { display: flex; flex-direction: column; gap: 6px; }
  .option { display: flex; align-items: center; gap: 10px; border: 1px solid var(--line); border-radius: 8px; padding: 9px 12px; cursor: pointer; }
  .option.picked { border-color: var(--accent); background: var(--accent-soft); }
  .option.tried { opacity: 0.45; cursor: default; text-decoration: line-through; }
  .chip.iterate { font-size: 11px; font-weight: 600; color: var(--accent); border: 1px solid var(--accent); border-radius: 999px; padding: 0 8px; }
  .stuck-line { margin: 0; font-size: 13px; color: var(--accent); }
  .features { display: flex; flex-direction: column; gap: 8px; }
  .feature { display: grid; grid-template-columns: minmax(110px, 30%) 1fr auto; align-items: center; gap: 10px; }
  @media (max-width: 520px) { .feature { grid-template-columns: 1fr auto; } .flabel { grid-column: 1 / -1; } }
  .flabel { font-size: 13px; color: var(--muted); }
  .none { font-size: 13px; display: flex; align-items: center; gap: 4px; color: var(--muted); }
  .none-box { border: 1px dashed var(--line); border-radius: 8px; padding: 8px 12px; font-size: 14px; color: var(--muted); }
  .feature.good :global(.field), .feature.good .none-box { border-color: var(--good); }
  .feature.bad :global(.field), .feature.bad .none-box { border-color: var(--bad); }
  .feedback { margin: 0; font-size: 13px; }
  .field-hint { margin: 6px 0 0; font-size: 12px; color: var(--muted); }
  .good { color: var(--good); }
  .bad { color: var(--bad); }
  .actions { display: flex; gap: 8px; }
  .write { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; }
  .write svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linejoin: round; }
</style>
