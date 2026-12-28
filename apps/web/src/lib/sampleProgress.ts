import { newSkillState, RANK_FLOOR, type RankLevel } from "@intellectify/engine";
import { emptyProgress, type CourseProgress } from "./backend";
import type { CourseBundle } from "./content";

/** Made-up progress with every rank side by side, for previews (/dev/themes). Never saved. */
export function sampleProgress(course: CourseBundle): CourseProgress {
  const out = emptyProgress();
  course.units.flatMap((u) => u.sections.flatMap((s) => s.skills)).forEach((k, i) => {
    const rank = ((i * 5 + 1) % 6) as RankLevel;
    if (rank === 0) return;
    // Partway to the next rank, so progress rings show too.
    out.skills[k.id] = { ...newSkillState(), theta: RANK_FLOOR[rank] + 20 * (1 + (i % 4)), rank, best: rank, resolved: 10, seen: [], updatedAt: 0 };
  });
  return out;
}
