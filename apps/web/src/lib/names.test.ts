/** Display names (SPEC §12.3): the limits, and errors written as one phrase with no full stop (§16.1). */
import { describe, expect, it } from "vitest";
import { cleanName, NAME_MAX, nameError } from "./names";

describe("display names", () => {
  it("accepts 2 to 30 characters, ignoring extra spaces", () => {
    expect(nameError("  Al ", [])).toBeNull();
    expect(nameError("a".repeat(NAME_MAX), [])).toBeNull();
    expect(cleanName("  Ada   Lovelace ")).toBe("Ada Lovelace");
  });
  it("says what's wrong in one phrase with no full stop", () => {
    const errors = [nameError(" a ", []), nameError("a".repeat(NAME_MAX + 1), []), nameError("badword", ["badword"])];
    for (const e of errors) expect(e).toMatch(/^[^.]+$/);
  });
});
