/**
 * Build a long-lived store outside whatever component or `$derived` happens to be running.
 *
 * A `$derived` class field belongs to the reaction that was running when the class was constructed. Stores
 * are made on first use, often inside a component's `$derived(profileFor(...))`; when that derived re-ran (the
 * session reported the same user again) or its component unmounted, Svelte destroyed the store's derived
 * fields with it. They stopped notifying readers, so the header's Lemma count and level froze while the
 * pages mounted later read fresh values. Built here, a store's deriveds belong to their own root, which is
 * never torn down; nothing the construction reads becomes a dependency of the caller.
 */
import { untrack } from "svelte";

export function detached<T>(make: () => T): T {
  let made = false;
  let value!: T;
  $effect.root(() => {
    value = untrack(make);
    made = true;
  });
  // Server code (and Vitest) compiles `$effect.root` away; there's no reactivity to protect.
  return made ? value : make();
}
