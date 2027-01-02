/** The build's deploy context: "production", "deploy-preview" (Workers Builds of any branch but main), or "dev" locally (vite.config.ts). */
export const deployContext = typeof __DEPLOY_CONTEXT__ !== "undefined" ? __DEPLOY_CONTEXT__ : "dev";

/** The owner's Firebase account; firestore.rules `admin()` names the same IDs. */
export const OWNER_UIDS: readonly string[] = ["35SYdSB2iNafu4EPkaobQ03qFJe2"];

/**
 * Anonymous accounts may answer this many questions before they must sign up or log in (SPEC §2.1a).
 * Deploy previews are for testing, so they have no limit.
 */
export const ANON_QUESTION_LIMIT = deployContext === "deploy-preview" ? Infinity : 5;

/**
 * Whether tutorials, topics, and past papers are rendered at build time (SPEC §16.5b). Branch previews leave them to
 * the browser, to build faster. The home page and practice questions are always prerendered: their data is read at
 * build time only, so they can't load any other way.
 */
export const PRERENDER_REFERENCE = deployContext !== "deploy-preview";
