// After `vite build`: the public pages are prerendered for search engines (SPEC §16.5b). Fails the build if any
// is missing, has no text of its own, or lacks exactly one title, description, og:title and og:description;
// and checks the app shell (200.html) the Worker serves for every other page.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const build = new URL("../build/", import.meta.url);
const read = (path) => readFileSync(new URL(path, build), "utf8");
const problems = [];
/** Branch previews leave tutorials, topics, and past papers to the browser (PRERENDER_REFERENCE, lib/backend/context.ts). */
const reference = !(process.env.WORKERS_CI === "1" && process.env.WORKERS_CI_BRANCH !== "main");

/** The visible text of a page's body: no scripts, styles or tags. */
const text = (html) =>
  (html.split("<body")[1] ?? "")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const count = (html, re) => (html.match(re) ?? []).length;

const pages = ["index.html", "privacy.html", "manual.html"];
// The Change of State manual: a page for every article.
for (const f of readdirSync(new URL("../../../content/change-of-state/manual/", import.meta.url))) pages.push(`manual/${f.replace(/\.md$/, ".html")}`);
for (const { id, public: shown } of JSON.parse(read("content/index.json"))) {
  // Pages are found from the home page's links, and it shows only public courses (SPEC §2.2).
  if (!shown) continue;
  pages.push(`${id}/learn.html`, `${id}/worksheets.html`);
  // Past papers (SPEC §8.7): the index and every paper, once the course has any.
  const past = JSON.parse(read(`content/${id}/past-papers.json`));
  if (reference && past.papers.length) pages.push(`${id}/past-papers.html`, ...past.papers.map((p) => `${id}/past-papers/${p.year}.html`));
  const course = JSON.parse(read(`content/${id}/course.json`));
  for (const u of course.units)
    for (const s of u.sections) {
      if (reference && s.skills.some((k) => k.hasTutorial || k.questionCount > 0)) pages.push(`${id}/topics/${s.id}.html`);
      for (const k of s.skills) {
        if (reference && k.hasTutorial) pages.push(`${id}/learn/${k.id}.html`);
        if (k.questionCount > 0) pages.push(`${id}/worksheets/${k.id}.html`);
      }
    }
}

for (const page of pages) {
  if (!existsSync(new URL(page, build))) {
    problems.push(`${page}: not prerendered`);
    continue;
  }
  const html = read(page);
  if (count(html, /<title>/g) !== 1) problems.push(`${page}: ${count(html, /<title>/g)} titles`);
  if (html.includes("<title>Intellectify</title>")) problems.push(`${page}: only the default title`);
  for (const tag of ['name="description"', 'property="og:title"', 'property="og:description"'])
    if (count(html, new RegExp(tag, "g")) !== 1) problems.push(`${page}: ${count(html, new RegExp(tag, "g"))} × ${tag}`);
  if (text(html).length < 300) problems.push(`${page}: only ${text(html).length} characters of text`);
}

if (!existsSync(new URL("200.html", build))) problems.push("200.html: no app shell");
else if (!read("200.html").includes("<title>Intellectify</title>")) problems.push("200.html: no default title");

if (problems.length) {
  console.error(`Prerendered pages (SPEC §16.5b):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`Prerendered pages: ${pages.length} checked`);
