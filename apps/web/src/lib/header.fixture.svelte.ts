/**
 * Test fixture for profile.test.ts: reads the profile store the way +layout.svelte's header does, through a
 * `$derived(profileFor(...))`, and records what an effect last saw.
 */
import type { Backend, User } from "./backend";
import { profileFor } from "./profile.svelte";

export function headerReader(backend: Backend, first: User) {
  const s = $state({ user: first });
  const seen = $state({ level: 0, balance: 0 });
  $effect.root(() => {
    const profile = $derived(profileFor(backend, s.user));
    $effect(() => {
      seen.level = profile?.progress.level ?? 0;
      seen.balance = profile?.economy.balance ?? 0;
    });
  });
  return {
    seen,
    setUser(u: User) {
      s.user = u;
    },
  };
}
