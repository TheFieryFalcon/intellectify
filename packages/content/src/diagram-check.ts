import { mapDiagrams, renderDiagram } from "./diagram.js";
import { mapMolecules, renderMolecule } from "./molecule.js";

/** Parse and render every diagram and structure in a Markdown string; return the problems found (SPEC §9.4). */
export function diagramErrors(markdown: string): string[] {
  const errors: string[] = [];
  mapDiagrams(
    markdown,
    (d) => {
      try {
        // Axes share one scale, so a view much taller than it is wide renders as a strip thousands of pixels tall.
        const [, w, h] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(renderDiagram(d)) ?? [];
        if (Number(h) > 2.5 * Number(w)) errors.push(`diagram is ${Math.round(Number(h))} px tall and ${Math.round(Number(w))} px wide; both axes share one scale, so rescale the tall one (e.g. y in hundreds, saying so in its label)`);
      } catch (err) {
        errors.push(`diagram failed to render: ${(err as Error).message}`);
      }
      return "";
    },
    (err) => (errors.push(err.message), ""),
  );
  mapMolecules(
    markdown,
    (m) => (renderMolecule(m), ""),
    (err) => (errors.push(err.message), ""),
  );
  return errors;
}
