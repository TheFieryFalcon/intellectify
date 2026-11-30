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

/** What Iterate Mode means for the student, in Settings and onboarding (SPEC §16.1: plain and short, no dot separators). */
export const ITERATE_FACTS = "Take your time. Unlimited attempts, but you must get every part right.";

/**
 * The stuck prompt shown on the current question (§7): "tutorial" highlights the Tutorial button (Tier ≤ 3),
 * "share" the Share button (Tier ≥ 4). Cleared when a new question is served.
 */
export const stuck = $state<{ current: "tutorial" | "share" | null }>({ current: null });

/** Which prompt a tier gets. */
export const stuckPromptFor = (tier: number): "tutorial" | "share" => (tier <= 3 ? "tutorial" : "share");
export const STUCK_COPY = { tutorial: "Stuck? Read the tutorial", share: "Stuck? Ask a friend! Maths isn't done alone." } as const;
