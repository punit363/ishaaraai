import { describe, expect, it } from "vitest";
import { AVATARS, DEFAULT_AVATAR, avatarIndex } from "./avatars";

describe("available avatars", () => {
  it("keeps Sara and Sasha mapped to their original portraits", () => {
    expect(AVATARS).toEqual([
      { id: 0, name: "Sara" },
      { id: 2, name: "Sasha" },
    ]);
    expect(avatarIndex(0)).toBe(0);
    expect(avatarIndex(2)).toBe(2);
  });

  it("uses the default for removed and invalid selections", () => {
    expect(DEFAULT_AVATAR).toBe(0);
    for (const value of [1, undefined, null, -1, 3, 0.5, "2", NaN]) {
      expect(avatarIndex(value)).toBe(DEFAULT_AVATAR);
    }
  });
});
