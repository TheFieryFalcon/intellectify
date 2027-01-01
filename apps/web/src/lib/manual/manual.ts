import { marked } from "marked";
import { FACTS } from "./facts";
import { SCENES, type SceneId } from "./scenes";

/**
 * The Change of State manual (docs/change-of-state.md §12.1): short linked articles in
 * content/change-of-state/manual/. An article can use, each `{{…}}`:
 * a number from the rules (facts.ts); and, on a line of its own, `scene:<id>` (a diagram, scenes.ts), `key` (what the
 * map's marks mean), or `forecast` (the forecast for the scene above it). A link's target is another article's id.
 */
const files = import.meta.glob("../../../../../content/change-of-state/manual/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const GROUPS: { name: string; articles: string[] }[] = [
  { name: "Start here", articles: ["the-game-in-one-page", "turns-and-seasons", "your-first-turn", "ways-to-win"] },
  { name: "Orders", articles: ["moving", "supporting", "placing-troops", "battles", "standoffs", "bombarding"] },
  { name: "The map", articles: ["cities-and-income", "city-states", "forts", "colonies", "crossing-seas", "threats"] },
  { name: "Questions", articles: ["supply", "troops-or-insight", "techs", "the-scientific-revolution"] },
  { name: "Players", articles: ["alliances", "breaking-an-alliance", "infamy", "gifts", "suggesting-an-order", "blocking"] },
  { name: "The table", articles: ["missed-turns-and-bots", "votekicks", "ratings", "battle-forecasts"] },
];

export type Part = { kind: "text"; html: string } | { kind: "scene"; id: SceneId } | { kind: "key" } | { kind: "forecast" };
export interface Article {
  id: string;
  title: string;
  group: string;
  summary: string;
  body: string;
}

export function parseArticle(id: string, source: string): Article {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!m) throw new Error(`Manual article ${id} has no header`);
  const head = Object.fromEntries(m[1]!.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const { title, group, summary } = head;
  if (!title || !group || !summary) throw new Error(`Manual article ${id} needs a title, group, and summary`);
  return { id, title, group, summary, body: m[2]!.trim() };
}

const byId = new Map(Object.entries(files).map(([path, source]) => {
  const id = path.split("/").at(-1)!.replace(/\.md$/, "");
  return [id, parseArticle(id, source)] as const;
}));
/** Every article, in the order the contents list them. */
export const ARTICLES: Article[] = GROUPS.flatMap((g) => g.articles.map((id) => byId.get(id)!));
export const articleById = (id: string): Article | undefined => byId.get(id);

const fill = (text: string): string =>
  text.replace(/\{\{([^}]+)\}\}/g, (_, name: string) => {
    if (!(name in FACTS)) throw new Error(`The manual has no fact called ${name}`);
    return FACTS[name]!;
  });

/** An article's parts, ready to show. Links to articles become `base` + their id. */
export function articleParts(a: Article, base = "/manual/"): Part[] {
  return a.body
    .split(/^(\{\{(?:scene:[^}]+|key|forecast)\}\})$/m)
    .filter((t) => t.trim())
    .map((t): Part => {
      const block = /^\{\{(scene|key|forecast)(?::([^}]+))?\}\}$/.exec(t);
      if (!block) {
        const linked = fill(t).replace(/\]\(([a-z-]+)\)/g, (_, id: string) => {
          if (!byId.has(id)) throw new Error(`${a.id} links to ${id}, which isn't an article`);
          return `](${base}${id})`;
        });
        return { kind: "text", html: (marked.parse(linked, { async: false }) as string).replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, "</table></div>") };
      }
      if (block[1] !== "scene") return { kind: block[1] as "key" | "forecast" };
      if (!Object.hasOwn(SCENES, block[2]!)) throw new Error(`${a.id} has an unknown scene, ${block[2]}`);
      return { kind: "scene", id: block[2] as SceneId };
    });
}

/** What a reader sees of an article, without markup: for search. */
export const plainText = (a: Article): string =>
  fill(a.body.replace(/^\{\{(?:scene:[^}]+|key|forecast)\}\}$/gm, ""))
    .replace(/\]\([a-z-]+\)/g, "")
    .replace(/[[\]*#|]|-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Articles with every word of the query, those with it in the title first, then in the summary. */
export function searchManual(query: string): Article[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const all = (text: string) => words.every((w) => text.toLowerCase().includes(w));
  const rank = (a: Article) => (all(a.title) ? 0 : all(`${a.title} ${a.summary}`) ? 1 : all(`${a.title} ${a.summary} ${plainText(a)}`) ? 2 : 3);
  return ARTICLES.map((a) => ({ a, r: rank(a) }))
    .filter((x) => x.r < 3)
    .sort((x, y) => x.r - y.r)
    .map((x) => x.a);
}
