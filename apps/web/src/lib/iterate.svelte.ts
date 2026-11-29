/**
 * Iterate Mode (docs/proposal-iterate-mode.md): unlimited attempts, no Give up, gentler θ, set per course.
 */
import type { AnswerMode } from "@intellectify/engine";
import type { ProfileStore } from "./profile.svelte";

/**
 * Courses the student is enrolled in, for the per-course switch. Enrollment isn't built yet: Specialist is
 * the only course, so everyone is in it.
 */
export const ENROLLED_COURSES: readonly { id: string; name: string }[] = [{ id: "specialist", name: "Specialist" }];

/** The rules a new question in this course is served under, from the student's setting. */
export const answerModeFor = (profile: ProfileStore | null | undefined, course: string): AnswerMode => (profile?.iterateOn(course) ? "iterate" : "normal");

/** Settings description, as data (SPEC §16 copy rule). */
export const ITERATE_FACTS = "Unlimited attempts · no Give up · θ moves at half speed";

/**
 * The stuck prompt shown on the current question (§7): "tutorial" highlights the Tutorial button (Tier ≤ 3),
 * "share" the Share button (Tier ≥ 4). Cleared when a new question is served.
 */
export const stuck = $state<{ current: "tutorial" | "share" | null }>({ current: null });

/** Which prompt a tier gets. */
export const stuckPromptFor = (tier: number): "tutorial" | "share" => (tier <= 3 ? "tutorial" : "share");
export const STUCK_COPY = { tutorial: "Stuck? Read the tutorial", share: "Stuck? Ask a friend! Maths isn't done alone." } as const;
