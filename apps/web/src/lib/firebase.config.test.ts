import { describe, expect, it } from "vitest";
import { firebaseConfig } from "./firebase.config";

describe("Firebase config", () => {
  it("signs in through intellectify.net, whose Worker passes /__/auth to firebaseapp.com (worker/lib/auth-proxy.ts)", () => {
    expect(firebaseConfig.authDomain).toBe("intellectify.net");
  });
});
