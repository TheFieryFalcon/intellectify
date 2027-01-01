import { error } from "@sveltejs/kit";
import { ARTICLES, articleById } from "$lib/manual/manual";

// Rendered at build time, like the other public pages (docs/change-of-state.md §12.1).
export const ssr = true;
export const prerender = true;
export const entries = () => ARTICLES.map((a) => ({ article: a.id }));

export function load({ params }) {
  const article = articleById(params.article);
  if (!article) error(404, "No such article");
  return { id: article.id, meta: { title: `${article.title}: Change of State Manual`, description: `${article.summary}, in Change of State, Intellectify's game of alliances and betrayal.` } };
}
