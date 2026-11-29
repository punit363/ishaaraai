import { describe, expect, it } from "vitest";
import { translateLocally } from "./gloss";
import { buildTimeline } from "../avatar/timeline";
import { HN } from "../avatar/rig";

const words = (text: string) =>
  translateLocally(text).gloss.map((token) => token.gloss);

describe("Hindi transcripts to playable ASL", () => {
  it("produces an actual sign for a Hindi speech transcript instead of an empty track", () => {
    expect(words("नमस्ते")).toEqual(["HELLO"]);
    expect(translateLocally("नमस्ते").unsupportedText).toEqual([]);
  });

  it("translates everyday Hindi and fingerspells an unfamiliar name", () => {
    expect(words("मेरा नाम रमेश है")).toEqual(["MY", "NAME", "FS:RAMESH"]);
    expect(words("मुझे पानी चाहिए")).toEqual(["ME", "WATER", "WANT"]);
    expect(words("आप कैसे हैं?")).toEqual(["YOU", "HOW"]);
    expect(words("धन्यवाद")).toEqual(["THANK YOU"]);
  });

  it("keeps English and Hinglish words alongside Devanagari input", () => {
    expect(words("नमस्ते friend, mujhe पानी चाहिए")).toEqual([
      "HELLO",
      "FRIEND",
      "FS:MUJHE",
      "WATER",
      "WANT",
    ]);
    const result = translateLocally("नमस्ते friend");
    expect(result.transcript).toBe("नमस्ते friend");
    expect(result.unsupportedText).toEqual([]);
  });

  it("turns Hindi numbers and unfamiliar names into finite avatar poses", () => {
    const result = translateLocally("ज़ोया श्रेया १२३");
    expect(result.gloss.map((token) => token.gloss)).toEqual([
      "FS:ZOYA",
      "FS:SHREYA",
      "FS:1",
      "FS:2",
      "FS:3",
    ]);
    const timeline = buildTimeline(result.gloss);
    const out = new Array<number>(HN * 2).fill(0);
    for (const token of result.gloss) {
      timeline.poseAt(token.start + token.duration / 2, out);
      expect(out.every(Number.isFinite)).toBe(true);
    }
    expect(timeline.end).toBeGreaterThan(0);
  });
});
