import { describe, it, expect } from "vitest";
import { translateISL, signedCaptions } from "./translate";
import {
  decisions,
  targets,
  eligibleForPlayback,
  type Decisions,
} from "./catalog";
import { buildTimeline } from "../avatar/timeline";
import { receptionDemo } from "./demo";

const all: Decisions = Object.fromEntries(
  Object.entries(targets).map(([id, target]) => [
    id,
    {
      revision: target.revision,
      source: target.source,
      variant: "unit test",
      status: "reference checked",
      note: "test fixture",
    },
  ]),
);
const signs = (text: string, approvals = all) =>
  translateISL(text, {}, approvals).gloss.map((t) => t.gloss);

describe("word by word ISL playback", () => {
  it.each(["Hello, how are you?", "नमस्ते आप कैसे हैं", "नमस्ते, आप कैसे हैं?"])(
    "compiles the complete landing greeting question for %s after reference approval",
    (text) => {
      const result = translateISL(text, {}, all);
      expect(result.gloss.map((token) => token.gloss)).toEqual([
        "ISL:GREET",
        "ISL:YOU",
        "ISL:HOW",
      ]);
      expect(result.unsupportedText).toEqual([]);
      expect(result.gloss.map((token) => token.cue)).toEqual([
        "greet",
        "wh",
        "wh",
      ]);
      const pending = { ...all };
      delete pending.HOW;
      expect(translateISL(text, {}, pending).gloss).toEqual([]);
    },
  );
  it("recognizes the captured fasting-demo wording without signing its stray I token", () => {
    const text = "kripya cal Subah Khali pet I hai";
    const result = translateISL(text, {}, all);
    expect(result.unsupportedText).toEqual([]);
    expect(result.gloss.map((token) => token.gloss)).toEqual([
      "ISL:PLEASE",
      "ISL:TOMORROW",
      "ISL:MORNING",
      "ISL:EMPTY",
      "ISL:STOMACH",
      "ISL:COME",
    ]);
  });
  it("recognizes the captured Hinglish pharmacy line despite Roman spelling variants", () => {
    const text = "doctor se milane ke bad pharmacy se medicine le Lijiye";
    const result = translateISL(text, {}, all);
    expect(result.transcript).toBe(text);
    expect(result.unsupportedText).toEqual([]);
    expect(result.gloss.map((token) => token.gloss)).toEqual([
      "ISL:DOCTOR",
      "ISL:MEET",
      "ISL:AFTER",
      "ISL:MEDICINE",
      "ISL:SHOP",
      "ISL:MEDICINE",
      "ISL:TAKE",
    ]);
  });
  it.each(receptionDemo)(
    "compiles the complete $id demo and its speech aliases",
    (demo) => {
      for (const text of [demo.label, ...(demo.aliases ?? [])]) {
        const result = translateISL(text, {}, all);
        expect(result.unsupportedText).toEqual([]);
        expect(result.gloss.map((t) => t.gloss)).toEqual(
          demo.segments.flatMap((s) => s.signs.map((id) => "ISL:" + id)),
        );
        expect(result.transcript).toBe(text);
      }
    },
  );

  it("preserves the choice, destination number, chronology and fasting concepts", () => {
    const symptoms = translateISL(receptionDemo[1]!.label, {}, all);
    expect(signedCaptions(symptoms)).toContain("Fever · O-R · Pain");
    expect(symptoms.gloss.every((token) => token.cue === "polar")).toBe(true);
    expect(signs(receptionDemo[3]!.label)).toEqual([
      "ISL:OKAY",
      "ISL:PLEASE",
      "ISL:ROOM",
      "ISL:NUMBER",
      "ISL:THREE",
      "ISL:GO",
    ]);
    expect(signs(receptionDemo[4]!.label)).toEqual([
      "ISL:DOCTOR",
      "ISL:MEET",
      "ISL:AFTER",
      "ISL:MEDICINE",
      "ISL:SHOP",
      "ISL:MEDICINE",
      "ISL:TAKE",
    ]);
    expect(signs(receptionDemo[5]!.label)).toEqual([
      "ISL:PLEASE",
      "ISL:TOMORROW",
      "ISL:MORNING",
      "ISL:EMPTY",
      "ISL:STOMACH",
      "ISL:COME",
    ]);
    expect(translateISL("कल", {}, all).unsupportedText).toEqual(["कल"]);
  });

  it("withholds an exact demo while any required sign or the interpretation awaits review", () => {
    for (const id of ["FEVER", "LETTER-R", "phrase/demo-symptoms"]) {
      const pending = { ...all };
      delete pending[id];
      const result = translateISL(receptionDemo[1]!.label, {}, pending);
      expect(result.gloss).toEqual([]);
      expect(result.unsupportedText).toEqual([receptionDemo[1]!.label]);
    }
  });

  it("continues to use word playback outside the exact demo lines", () => {
    expect(signs("doctor fever medicine three")).toEqual([
      "ISL:DOCTOR",
      "ISL:FEVER",
      "ISL:MEDICINE",
      "ISL:THREE",
    ]);
    expect(
      translateISL(
        "Doctor se milne ke baad pharmacy se medicine mat lijiye.",
        {},
        all,
      ).gloss.some((t) => t.gloss === "ISL:NEG"),
    ).toBe(true);
  });
  it.each([
    ["I want water", ["SELF", "WANT", "WATER"]],
    ["मुझे पानी चाहिए", ["SELF", "WATER", "WANT"]],
    ["mujhe water chahiye", ["SELF", "WATER", "WANT"]],
    ["Hello! water, tea; water.", ["GREET", "WATER", "TEA", "WATER"]],
    ["Tea, spoon and umbrella please", ["TEA", "SPOON", "UMBRELLA", "PLEASE"]],
  ])("signs recognized words in input order for %s", (text, expected) => {
    expect(signs(text)).toEqual(expected.map((id) => "ISL:" + id));
  });

  it("signs Who and You with a question cue while identifying the unmapped copula", () => {
    const result = translateISL("Who are you?", {}, all);
    expect(result.gloss.map((t) => t.gloss)).toEqual(["ISL:WHO", "ISL:YOU"]);
    expect(result.gloss[0]?.cue).toBe("wh");
    expect(result.unsupportedText).toEqual(["are"]);
    expect(result.spellings?.map((s) => s.original)).toEqual(["are"]);
    expect(result.transcript).toBe("Who are you?");
  });

  it("uses known multiword dictionary entries without swallowing nearby unknowns", () => {
    expect(signs("Thank you Sara")).toEqual(["ISL:THANKS"]);
    expect(translateISL("Thank you Sara", {}, all).unsupportedText).toEqual([
      "Sara",
    ]);
    expect(signs("thank, you")).toEqual(["ISL:YOU"]);
    expect(translateISL("こんにちは 123", {}, all).unsupportedText).toEqual([
      "こんにちは",
    ]);
    expect(signs("こんにちは 123")).toEqual([
      "ISL:ONE",
      "ISL:TWO",
      "ISL:THREE",
    ]);
  });

  it("keeps negation in input order and applies its motion cue to that sign", () => {
    for (const text of [
      "I don't want water",
      "I do not want water",
      "मुझे पानी नहीं चाहिए",
      "mujhe paani nahin chahiye",
    ]) {
      const result = translateISL(text, {}, all);
      expect(
        result.gloss.some((t) => t.gloss === "ISL:NEG" && t.cue === "negative"),
      ).toBe(true);
      expect(
        result.gloss.every(
          (t) => t.gloss === "ISL:NEG" || t.cue !== "negative",
        ),
      ).toBe(true);
    }
    expect(signs("I don't want water")).toEqual([
      "ISL:SELF",
      "ISL:NEG",
      "ISL:WANT",
      "ISL:WATER",
    ]);
  });

  it("requires current sign decisions without requiring a whole phrase decision", () => {
    const records: Decisions = { GREET: all.GREET!, WATER: all.WATER! };
    expect(signs("Hello water", records)).toEqual(["ISL:GREET", "ISL:WATER"]);
    const result = translateISL(
      "Hello water",
      {},
      { ...records, WATER: { ...all.WATER!, revision: "stale" } },
    );
    expect(result.unsupportedText).toEqual(["water"]);
    expect(result.gloss.map((t) => t.gloss)).toEqual(["ISL:GREET"]);
    expect(
      signs("Hello", {
        GREET: { ...all.GREET!, status: "phrase review skipped" },
      }),
    ).toEqual([]);
    expect(signs("No", {})).toEqual([]);
    expect(translateISL("Hello")).toEqual(translateISL("Hello", {}, decisions));
    expect(
      eligibleForPlayback("phrase/hello", {
        "phrase/hello": {
          ...all["phrase/hello"]!,
          status: "user verified phrase",
        },
      }),
    ).toBe(true);
  });

  it("preserves editable full names in English and Hindi introductions", () => {
    for (const text of [
      "My name is Sara Ali",
      "मेरा नाम सारा है",
      "Hello, mera naam Sara hai",
    ]) {
      const result = translateISL(text, {}, all);
      const spelling = result.spellings!.find((s) => s.kind === "name")!;
      expect(spelling).toBeDefined();
      const corrected = translateISL(text, { [spelling.index]: "SARAA" }, all);
      expect(corrected.transcript).toBe(text);
      expect(signedCaptions(corrected)).toContain("S-A-R-A-A");
    }
    expect(
      signedCaptions(translateISL("My name is Sara Ali", {}, all)),
    ).toContain("S-A-R-A / A-L-I");
    expect(
      translateISL("My name is not Sara", {}, all).spellings?.some(
        (s) => s.kind === "name",
      ),
    ).toBe(false);
  });

  it("fingerspells unsupported words only after an explicit choice and validates all letters", () => {
    const result = translateISL("water Oslo tea", {}, all);
    const term = result.spellings![0]!;
    expect(result.unsupportedText).toEqual(["Oslo"]);
    const edited = translateISL(
      result.transcript,
      { [term.index]: "OSLO" },
      all,
    );
    expect(signedCaptions(edited)).toBe("Water · O-S-L-O · Tea");
    expect(edited.unsupportedText).toEqual([]);
    for (const latin of ["", "O<script>", "A".repeat(65)]) {
      expect(
        translateISL(result.transcript, { [term.index]: latin }, all)
          .unsupportedText,
      ).toEqual(["Oslo"]);
    }
    const blocked = {
      ...all,
      "LETTER-S": { ...all["LETTER-S"]!, status: "needs changes" as const },
    };
    expect(
      translateISL(result.transcript, { [term.index]: "OSLO" }, blocked)
        .unsupportedText,
    ).toEqual(["Oslo"]);
  });

  it("builds continuous, finite tracks across omissions and repeated words", () => {
    const result = translateISL("Water unknown water. Thank you", {}, all);
    let end = 0;
    for (const token of result.gloss) {
      expect(token.start).toBeGreaterThanOrEqual(end);
      expect(token.duration).toBeGreaterThan(0);
      end = token.start + token.duration;
    }
    for (const target of Object.values(targets)) {
      const timeline = buildTimeline(target.track);
      expect(timeline.end).toBeGreaterThan(0);
      for (const token of target.track)
        expect(
          timeline
            .poseAt(token.start + token.duration / 2, [])
            .every(Number.isFinite),
        ).toBe(true);
    }
    expect(translateISL("   ").gloss).toEqual([]);
  });
});
