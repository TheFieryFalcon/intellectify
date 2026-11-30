import { beforeAll, describe, expect, it, vi } from "vitest";
import { generateKeyPair, seal } from "../../packages/content/src/seal";
import type { Deps } from "./mark";
import { handleMonthlyFollowUp, handleMonthlyMark, handleMonthlySolution } from "./monthly";

const DEC_5 = Date.UTC(2026, 11, 5);
const JAN_2 = Date.UTC(2027, 0, 2);
const secret = { criteria: { m1: "SECRET-CRITERION one", m2: "two", m3: "three", m4: "four", m5: "five" }, solution: "THE OFFICIAL SOLUTION", estimate: [{ step: "all", hours: [6, 8] }] };
let problem: Record<string, unknown>;
let privateKey = "";

beforeAll(async () => {
  const { publicJwk, privateJwk } = await generateKeyPair();
  privateKey = JSON.stringify(privateJwk);
  problem = {
    id: "spec.monthly.2026-12-y11",
    version: 1,
    month: "2026-12",
    yearGroup: 11,
    title: "Fixture",
    skills: { primary: "spec.x.y", secondary: [] },
    dotPoints: ["1.2.7"],
    rating: 2050,
    responseSkills: { proof: 2040 },
    stem: "Show that it holds.",
    milestones: ["m1", "m2", "m3", "m4", "m5"].map((id) => ({ id, name: `Name ${id}`, points: 2, dimension: "proof" })),
    sealed: await seal(JSON.stringify(secret), publicJwk, "spec.monthly.2026-12-y11"),
  };
});

const reply = (content: unknown) => Response.json({ choices: [{ message: { content: JSON.stringify(content) } }] });
const marked = (awarded: number) => reply({ criteria: ["m1", "m2", "m3", "m4", "m5"].map((id) => ({ id: `a.${id}`, awarded, feedback: "f" })), feedback: "o" });

function deps(model: (url: string, body: { messages: { content: string }[] }, auth: string) => Response, extra: Partial<Deps> = {}) {
  const calls: { url: string; prompt: string; auth: string }[] = [];
  const fetch = (async (url: string, init?: RequestInit) => {
    if (url.endsWith("/content/specialist/monthly/2026-12-y11.json")) return Response.json(problem);
    if (url.includes("/content/")) return new Response("missing", { status: 404 });
    const body = JSON.parse(init!.body as string);
    const auth = new Headers(init!.headers).get("Authorization") ?? "";
    calls.push({ url, prompt: body.messages.map((m: { content: string }) => m.content).join("\n"), auth });
    return model(url, body, auth);
  }) as unknown as typeof globalThis.fetch;
  const d: Deps = { key: "gemini-key", firebaseProject: "p", models: [], groqKey: "groq-key", fetch, verify: async () => "uid", monthlyKey: privateKey, now: () => DEC_5, ...extra };
  return { d, calls };
}
const post = (path: string, body: unknown) => new Request(`https://site.test${path}`, { method: "POST", headers: { Authorization: "Bearer t" }, body: JSON.stringify(body) });
const base = { course: "specialist", month: "2026-12", yearGroup: 11 };

describe("/api/monthly/mark", () => {
  it("marks with one Gemini Flash request on the owner's key, against the sealed milestone guide", async () => {
    const { d, calls } = deps(() => marked(1));
    const res = await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "my proof", effort: 2 }), d);
    expect(res.status).toBe(200);
    const { result, marker } = (await res.json()) as { result: { score: number; criteria: { id: string }[] }; marker: string };
    expect(result.score).toBe(0.5);
    expect(marker).toBe("free");
    // One request per answer, even at effort 2 (which is three runs elsewhere).
    expect(calls.length).toBe(1);
    expect(calls[0]!.url).toContain("generativelanguage.googleapis.com");
    expect(calls[0]!.auth).toBe("Bearer gemini-key");
    expect(calls[0]!.prompt).toContain("SECRET-CRITERION one");
  });

  it("marks with a lent key, sent only to its provider", async () => {
    const { d, calls } = deps(() => marked(2));
    const res = await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "my proof", effort: 1, key: { provider: "gemini", key: "student-key" } }), d);
    expect(res.status).toBe(200);
    expect(((await res.json()) as { marker: string }).marker).toBe("gemini");
    expect(calls.every((c) => c.url.includes("generativelanguage.googleapis.com") && c.auth === "Bearer student-key")).toBe(true);
  });

  it("says when a lent key is refused, without echoing it", async () => {
    const { d } = deps(() => new Response("denied", { status: 401 }));
    const res = await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "x", key: { provider: "openai", key: "student-key" } }), d);
    expect(res.status).toBe(400);
    expect(await res.text()).not.toContain("student-key");
  });

  it("refuses closed months, missing problems and bad input", async () => {
    const { d } = deps(() => marked(1), { now: () => JAN_2 });
    expect((await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "x" }), d)).status).toBe(409);
    const open = deps(() => marked(1)).d;
    expect((await handleMonthlyMark(post("/api/monthly/mark", { ...base, yearGroup: 12, answer: "x" }), open)).status).toBe(404);
    expect((await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "" }), open)).status).toBe(400);
    expect((await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "x", key: { provider: "bad", key: "k" } }), open)).status).toBe(400);
  });

  it("is off without the private key", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { d } = deps(() => marked(1), { monthlyKey: JSON.stringify((await generateKeyPair()).privateJwk) });
    expect((await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "x" }), d)).status).toBe(503);
    expect((await handleMonthlyMark(post("/api/monthly/mark", { ...base, answer: "x" }), deps(() => marked(1), { monthlyKey: undefined }).d)).status).toBe(503);
    spy.mockRestore();
  });
});

describe("/api/monthly/follow-up", () => {
  it("asks about the student's own solution, then judges the replies", async () => {
    const { d, calls } = deps((_u, body) =>
      body.messages[0]!.content.includes("Ask one or two") ? reply({ questions: ["Why does step 2 hold?"] }) : reply({ answers: [{ ok: true, note: "n" }], verdict: "consistent", summary: "s" }),
    );
    const ask = await handleMonthlyFollowUp(post("/api/monthly/follow-up", { ...base, action: "ask", answer: "my proof" }), d);
    expect(((await ask.json()) as { questions: string[] }).questions).toEqual(["Why does step 2 hold?"]);
    expect(calls[0]!.prompt).not.toContain("THE OFFICIAL SOLUTION");
    const mark = await handleMonthlyFollowUp(post("/api/monthly/follow-up", { ...base, action: "mark", answer: "my proof", questions: ["Why?"], replies: ["Because"] }), d);
    expect(((await mark.json()) as { result: { verdict: string } }).result.verdict).toBe("consistent");
  });
});

describe("/api/monthly/solution", () => {
  it("stays sealed until the month ends", async () => {
    expect((await handleMonthlySolution(post("/api/monthly/solution", base), deps(() => marked(1)).d)).status).toBe(403);
    const res = await handleMonthlySolution(post("/api/monthly/solution", base), deps(() => marked(1), { now: () => JAN_2 }).d);
    const body = (await res.json()) as { solution: string; milestones: { criterion: string }[] };
    expect(body.solution).toBe("THE OFFICIAL SOLUTION");
    expect(body.milestones[0]!.criterion).toBe("SECRET-CRITERION one");
  });
});
