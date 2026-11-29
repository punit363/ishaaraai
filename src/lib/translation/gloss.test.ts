import { describe, expect, it } from "vitest";
import { captionForGloss, glossWordsToTrack, translateLocally } from "./gloss";

describe("general ASL gloss translation", () => {
  it("uses the general avatar vocabulary instead of fingerspelling known words", () => {
    const result = translateLocally("Hello friend, thank you");
    expect(result.gloss.map((token) => token.gloss)).toEqual([
      "HELLO",
      "FRIEND",
      "THANK YOU",
    ]);
    expect(result).not.toHaveProperty("formUpdates");
  });

  it("retains existing Hinglish mapping and unsupported-script diagnostics", () => {
    expect(
      translateLocally("kal subah paani").gloss.map((token) => token.gloss),
    ).toEqual(["TOMORROW", "MORNING", "WATER"]);
    const result = translateLocally("Hello こんにちは");
    expect(result.transcript).toBe("Hello こんにちは");
    expect(result.unsupportedText).toEqual(["こんにちは"]);
    expect(result.gloss.map((token) => token.gloss)).toEqual(["HELLO"]);
  });

  it("preserves unknown words and explicit fingerspelling with hyphenated captions", () => {
    const track = glossWordsToTrack(["HELLO", "FS:RAMESH", "UNKNOWNWORD"]);
    expect(track.map((token) => token.gloss)).toEqual([
      "HELLO",
      "FS:RAMESH",
      "FS:UNKNOWNWORD",
    ]);
    expect(captionForGloss("FS:RAMESH")).toBe("R-A-M-E-S-H");
    expect(captionForGloss("THANK YOU")).toBe("THANK YOU");
    expect(track[2]!.start).toBeGreaterThan(
      track[1]!.start + track[1]!.duration,
    );
    expect(track[2]!.duration).toBeGreaterThan(2.2);
  });

  it("does not silently turn non-Latin provider glosses into empty fingerspelling", () => {
    const track = glossWordsToTrack(["HELLO", "नमस्ते"]);
    expect(track.map((token) => token.gloss)).toEqual(["HELLO"]);
  });
  it("keeps unsupported numeral scripts visible in testing captions", () => {
    const result = translateLocally("hello ١٢٣");
    expect(result.unsupportedText).toEqual(["١٢٣"]);
    expect(result.gloss.map((token) => token.gloss)).toEqual(["HELLO"]);
  });

  it("rejects punctuation-only glosses rather than scheduling invisible movement", () => {
    expect(glossWordsToTrack(["---", ":", "FS:"])).toEqual([]);
  });
});
