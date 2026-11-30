import { describe, expect, it } from "vitest";
import { knownSigns, naturalDuration, unitsFor } from "./lexicon";
import { buildTimeline } from "./timeline";
import { HN } from "./rig";
import { resolveSign } from "./lexicon";

describe("ASL avatar timeline and vocabulary", () => {
  it("resolves core vocabulary without fingerspelling", () => {
    const core = [
      "PAIN",
      "FEVER",
      "ALLERGY",
      "MEDICINE",
      "YES",
      "NO",
      "HELP",
      "WATER",
      "ROOM",
      "MORNING",
      "EMPTY-STOMACH",
      "AFTER-FOOD",
      "STOMACH",
      "TABLET",
      "DEPARTMENT",
      "NIGHT",
    ];
    for (const word of core) {
      const units = unitsFor(word);
      expect(units[0]).toHaveProperty("sign");
      expect(naturalDuration(word)).toBeGreaterThan(0);
    }
    expect(knownSigns().length).toBeGreaterThan(50);
  });

  it("retains existing Hinglish aliases", () => {
    expect(resolveSign("BUKHAR")).toBe("FEVER");
    expect(resolveSign("DARD")).toBe("PAIN");
    expect(resolveSign("DAWAI")).toBe("MEDICINE");
    expect(resolveSign("GOLI")).toBe("TABLET");
    expect(resolveSign("PAANI")).toBe("WATER");
    expect(resolveSign("SUBAH")).toBe("MORNING");
    expect(resolveSign("RAAT")).toBe("NIGHT");
  });

  it("rejects legacy and mixed tracks completely and holds neutral", () => {
    const tl = buildTimeline([
      { gloss: "FS:RAMESH", start: 0.2, duration: 1.4 },
      { gloss: "FEVER", start: 1.7, duration: 0.8 },
    ]);
    const out = new Array<number>(HN * 2).fill(0);
    tl.poseAt(0.5, out);
    expect(out.every(Number.isFinite)).toBe(true);
    expect(tl.glossAt(1.8)).toBeUndefined();
    expect(tl.glossAt(0.5)).toBeUndefined();
    expect(tl.glossAt(5.0)).toBeUndefined();
    expect(tl.end).toBe(0);
    expect(
      buildTimeline([
        { gloss: "ISL:GREET", start: 0, duration: 1 },
        { gloss: "ASL:HELLO", start: 1, duration: 1 },
      ]).end,
    ).toBe(0);
  });

  it("handles empty timeline and digits cleanly", () => {
    const empty = buildTimeline([]);
    const out = new Array<number>(HN * 2).fill(0);
    empty.poseAt(0, out);
    expect(out.every(Number.isFinite)).toBe(true);
    expect(empty.end).toBe(0);
    expect(empty.glossAt(0)).toBeUndefined();

    expect(unitsFor("4")).toEqual([{ sign: "FOUR" }]);
    expect(unitsFor("0")).toEqual([{ spell: "ZERO" }]);
  });

  it("resolves general vocabulary to compiled signs", () => {
    for (const word of [
      "HELLO",
      "FRIEND",
      "THANK YOU",
      "LEARN",
      "WORK",
      "HAPPY",
      "FAMILY",
    ]) {
      expect(unitsFor(word).every((unit) => "sign" in unit)).toBe(true);
    }
  });
});
