import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { buildContent } from "../src/index.js";

export const contentDir = resolve(__dirname, "../../../content");

const otherQuestions = /[\\/]questions[\\/](?!specialist)[^\\/]+[\\/].*\.yaml$/;

/**
 * Copy the real content to a temp dir, apply an edit, and build it. Other courses' questions stay out, because
 * the edits are all to Specialist and four full courses take about 20 seconds a build.
 */
export function buildWith(edit: (dir: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "content-"));
  cpSync(contentDir, dir, { recursive: true, filter: (src) => !otherQuestions.test(src.slice(contentDir.length)) });
  edit(dir);
  return buildContent(dir);
}
export const replaceIn = (path: string, from: string | RegExp, to: string) => writeFileSync(path, readFileSync(path, "utf8").replace(from, to));
/** Add a fixture question file, so tests don't depend on real question content. */
export const fixture = (dir: string, yaml: string) => writeFileSync(join(dir, "questions/specialist/unit1/zz-fixture.yaml"), yaml);
export const projectionQuestion = (key: string, skill = "spec.vectors-2d.projection", responseSkills = "{ calculation: 1250 }") => `
- id: fixture.vector-projection
  title: "Fixture Projection"
  skills: { primary: ${skill} }
  subsection: Vector projection
  rating: 1300
  responseSkills: ${responseSkills}
  stem: Find the vector projection of $4\\mathbf{i} + 2\\mathbf{j}$ onto $3\\mathbf{i} + 4\\mathbf{j}$.
  parts:
    - id: a
      answer: { type: vector, key: ${key}, form: [exact] }
  solution: It is $\\tfrac{20}{25}(3\\mathbf{i} + 4\\mathbf{j})$.
`;
