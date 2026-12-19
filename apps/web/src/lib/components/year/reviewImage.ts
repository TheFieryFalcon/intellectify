/**
 * The WACE Rewind card as a PNG to share (SPEC §5.3a), drawn on a canvas in the site's fonts. Always the
 * light palette, so it reads the same wherever it's posted.
 */
import type { YearReview } from "$lib/backend";
import { RANK_LABEL } from "$lib/ranks";
import type { RankLevel } from "@intellectify/engine";

const W = 1080;
const H = 1350;
const fmt = (n: number) => n.toLocaleString("en-US");

/** The rank counts, highest first: "Gold 4, Silver 9, Bronze 12". */
export const rankLine = (ranks: Record<string, number>) =>
  [5, 4, 3, 2, 1]
    .filter((r) => (ranks[r] ?? 0) > 0)
    .map((r) => `${RANK_LABEL[r as RankLevel]} ${ranks[r]}`)
    .join(", ");

/** The card's figures, in order: the label and the value. Cards and Axioms only with rewards shown. Ranks are a block of their own. */
export function reviewRows(r: YearReview, rewards: boolean): [string, string][] {
  const rows: [string, string][] = [
    ["Questions answered", fmt(r.questions)],
    ["Written answers marked", `${fmt(r.written)}${r.writtenCapped ? "+" : ""}`],
    ["XP", fmt(r.xp)],
  ];
  if (rewards) rows.push(["Thinker cards", fmt(r.cards)], ["Axioms", fmt(r.axioms)]);
  return rows;
}

export async function reviewImage(r: YearReview, rewards: boolean): Promise<Blob> {
  await document.fonts?.ready;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f7f8fb";
  g.fillRect(0, 0, W, H);
  // The card.
  g.fillStyle = "#ffffff";
  g.strokeStyle = "#3355cc";
  g.lineWidth = 6;
  g.beginPath();
  g.roundRect(60, 60, W - 120, H - 120, 40);
  g.fill();
  g.stroke();

  const left = 130;
  // The same 70px margin inside the card on every side: text starts at its top edge, the footer sits on its bottom.
  let y = 160;
  g.fillStyle = "#5b6170";
  g.font = '600 34px Inter, sans-serif';
  g.fillText("YEAR 12", left, y);
  y += 90;
  g.fillStyle = "#1f2430";
  g.font = '600 88px "STIX Two Text", Georgia, serif';
  g.fillText("WACE Rewind", left, y);
  y += 56;
  g.fillStyle = "#5b6170";
  g.font = '400 36px Inter, sans-serif';
  g.fillText(r.sinceJoining ? `Year 11, since you joined, to ${r.schoolYear}` : `Year 11, ${r.schoolYear}`, left, y);
  y += 84;

  for (const [label, value] of reviewRows(r, rewards)) {
    g.fillStyle = "#5b6170";
    g.font = '400 34px Inter, sans-serif';
    g.fillText(label, left, y);
    g.fillStyle = "#1f2430";
    g.font = '600 50px Inter, sans-serif';
    g.textAlign = "right";
    g.fillText(value, W - left, y + 6);
    g.textAlign = "left";
    y += 78;
  }
  const small = (label: string) => {
    g.fillStyle = "#5b6170";
    g.font = '400 34px Inter, sans-serif';
    g.fillText(label, left, y);
    y += 52;
  };
  const ranks = rankLine(r.ranks);
  if (ranks) {
    small("Ranks");
    // Wrap at the commas.
    g.fillStyle = "#1f2430";
    g.font = '600 36px Inter, sans-serif';
    let line = "";
    for (const part of ranks.split(", ")) {
      const next = line ? `${line}, ${part}` : part;
      if (line && g.measureText(next).width > W - 2 * left) {
        g.fillText(`${line},`, left, y);
        y += 48;
        line = part;
      } else line = next;
    }
    g.fillText(line, left, y);
    y += 66;
  }
  if (r.best.length) {
    small("Best skills");
    for (const b of r.best) {
      g.fillStyle = "#1f2430";
      g.font = '600 36px Inter, sans-serif';
      g.fillText(b.name, left, y, W - 2 * left - 220);
      g.fillStyle = "#5b6170";
      g.font = '400 32px Inter, sans-serif';
      g.textAlign = "right";
      g.fillText(RANK_LABEL[b.rank as RankLevel], W - left, y);
      g.textAlign = "left";
      y += 54;
    }
  }
  g.fillStyle = "#3355cc";
  g.font = '600 40px "STIX Two Text", Georgia, serif';
  g.fillText("Intellectify", left, H - 130);
  g.fillStyle = "#5b6170";
  g.font = '400 30px Inter, sans-serif';
  g.textAlign = "right";
  g.fillText("intellectify.net", W - left, H - 130);
  return new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error("No image"))), "image/png"));
}

/** Share the card: the system share sheet where it takes files (phones), else a download. */
export async function shareReview(r: YearReview, rewards: boolean): Promise<void> {
  const blob = await reviewImage(r, rewards);
  const file = new File([blob], `wace-rewind-${r.schoolYear}.png`, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: "WACE Rewind" }).catch(() => {});
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}
