import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { QuestionT } from "../src/schema.js";
import { verifyQuestions } from "../src/verify-core.js";

const sympy = spawnSync("python3", ["-c", "import sympy, yaml"]).status === 0;

describe("verifyQuestions", () => {
  // A commit that changed 203 question files failed with E2BIG: the IDs didn't fit in one argument.
  it.skipIf(!sympy)("takes more question IDs than a command line can hold", () => {
    const file = join(mkdtempSync(join(tmpdir(), "verify-")), "q.yaml");
    writeFileSync(file, `- id: t.one\n  verify: |\n    def answers(**rest):\n        return {"a": 2}\n- id: t.two\n  verify: |\n    def answers(**rest):\n        return {"a": 3}\n`);
    const q = { id: "t.one", verify: "x", parts: [{ id: "a", answer: { type: "numeric", key: "2" } }] } as unknown as QuestionT;
    const only = new Set(["t.one", ...Array.from({ length: 6000 }, (_, i) => `t.a-long-question-name.number-${i}`)]);
    const r = verifyQuestions(new Map([["t.one", q]]), file, { only });
    expect(r).toMatchObject({ errors: [], answers: 1 });
  });

  it.skipIf(!sympy)("checks a select-all answer with several right options", () => {
    const file = join(mkdtempSync(join(tmpdir(), "verify-")), "q.yaml");
    writeFileSync(file, `- id: t.pick\n  verify: |\n    def answers(**rest):\n        return {"a": ["a", "c"]}\n`);
    const pick = (key: string[]) => ({ id: "t.pick", verify: "x", parts: [{ id: "a", answer: { type: "multi-select", key } }] }) as unknown as QuestionT;
    expect(verifyQuestions(new Map([["t.pick", pick(["c", "a"])]]), file).errors).toEqual([]);
    expect(verifyQuestions(new Map([["t.pick", pick(["a", "b"])]]), file).errors).toHaveLength(1);
  });
});
