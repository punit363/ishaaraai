import { describe, expect, it } from "vitest";
import { compileISLPlan, playableVocabulary } from "./plan";
import { decisions, targets } from "./catalog";
import { signedCaptions } from "./translate";
import { ISLPlanSchema, planFormat, type ISLPlan } from "./plan-schema";

function plan(
  text: string,
  ids: string[],
  cue: ISLPlan["clauses"][number]["cue"] = "plain",
): ISLPlan {
  return {
    clauses: [
      { text, cue, units: ids.map((gloss) => ({ gloss, text: null })) },
    ],
  };
}
const ids = (result: ReturnType<typeof compileISLPlan>) =>
  result.gloss.map((token) => token.gloss.slice(4));

describe("validated ISL sentence plans", () => {
  it("rejects the mixed lexical/spelling payload returned for the Hinglish car question at the schema boundary", () => {
    const observed = {
      clauses: [
        {
          text: "kya aapke pas car h?",
          cue: "wh",
          units: [
            { gloss: "YOU", text: null },
            { gloss: "HAVE", text: null },
            { gloss: "CAR", text: "car" },
            { gloss: "WHAT", text: null },
          ],
        },
      ],
    };
    expect(ISLPlanSchema.safeParse(observed).success).toBe(false);
    const valid = plan("kya aapke pas car h?", ["YOU", "CAR", "HAVE"], "polar");
    expect(ISLPlanSchema.safeParse(valid).success).toBe(true);
    expect(
      compileISLPlan("kya aapke pas car h?", valid).gloss.every(
        (token) => token.cue === "polar",
      ),
    ).toBe(true);
  });
  it("compiles meaning order rather than input word order with locally owned timing", () => {
    const result = compileISLPlan(
      "I want water",
      plan("I want water", ["SELF", "WATER", "WANT"]),
    );
    expect(ids(result)).toEqual(["SELF", "WATER", "WANT"]);
    expect(result.source).toBe("openai");
    expect(signedCaptions(result)).toBe("I · Water · Want");
    expect(result.gloss[0]?.start).toBe(0);
    for (let i = 1; i < result.gloss.length; i++) {
      const previous = result.gloss[i - 1]!;
      expect(result.gloss[i]!.start).toBeGreaterThanOrEqual(
        previous.start + previous.duration,
      );
    }
  });

  it("retains semantic cues through Hindi negation and English questions", () => {
    const negative = compileISLPlan(
      "मुझे पानी नहीं चाहिए",
      plan("मुझे पानी नहीं चाहिए", ["SELF", "WATER", "WANT", "NEG"], "negative"),
    );
    expect(negative.gloss.every((token) => token.cue === "negative")).toBe(
      true,
    );
    const question = compileISLPlan(
      "Who are you?",
      plan("Who are you?", ["YOU", "WHO"], "wh"),
    );
    expect(ids(question)).toEqual(["YOU", "WHO"]);
    expect(question.gloss.every((token) => token.cue === "wh")).toBe(true);
    const mixed = compileISLPlan(
      "Do you not want water?",
      plan("Do you not want water?", ["YOU", "WATER", "WANT", "NEG"], "polar"),
    );
    expect(mixed.gloss.at(-1)?.cue).toBe("negative");
    expect(mixed.gloss[0]?.cue).toBe("polar");
  });

  it("rejects invalid, legacy, draft and stale IDs before any playback", () => {
    for (const id of [
      "ASL:HELLO",
      "HELLO",
      "ISL:WATER",
      "LETTER-A",
      "phrase/hello",
      "__proto__",
      "INVENTED",
    ]) {
      expect(() =>
        compileISLPlan("Hello", plan("Hello", ["GREET", id])),
      ).toThrow();
    }
    expect(() =>
      compileISLPlan("Hello", plan("Hello", ["GREET"]), {}, {}),
    ).toThrow();
    for (const change of [
      { revision: "stale" },
      { status: "needs changes" as const },
    ]) {
      expect(() =>
        compileISLPlan(
          "water",
          plan("water", ["WATER"]),
          {},
          { ...decisions, WATER: { ...decisions.WATER!, ...change } },
        ),
      ).toThrow();
    }
    expect(() =>
      compileISLPlan("Hello", {
        ...plan("Hello", ["GREET"]),
        captions: ["extra"],
      }),
    ).toThrow();
  });

  it("does not allow the model to omit clauses or supply ungrounded names", () => {
    expect(() =>
      compileISLPlan("Hello. I want water", plan("Hello", ["GREET"])),
    ).toThrow();
    expect(() =>
      compileISLPlan("I want water", plan("want water", ["WATER", "WANT"])),
    ).toThrow();
    const fabricated = plan("My name is Sara", []);
    fabricated.clauses[0]!.units = [{ gloss: "$NAME", text: "Alex" }];
    expect(() => compileISLPlan("My name is Sara", fabricated)).toThrow();
    const nonNullLexical = {
      clauses: [
        { ...fabricated.clauses[0], units: [{ gloss: "NAME", text: "Sara" }] },
      ],
    };
    expect(() => compileISLPlan("My name is Sara", nonNullLexical)).toThrow();
    const reordered = {
      clauses: [
        plan("Water", ["WATER"]).clauses[0]!,
        plan("Hello", ["GREET"]).clauses[0]!,
      ],
    };
    expect(() => compileISLPlan("Hello. Water", reordered)).toThrow();
  });

  it("rejects dropped negation and question markers", () => {
    for (const text of ["मत जाइए", "मुझे मत बताइए", "I don’t want water"]) {
      expect(() => compileISLPlan(text, plan(text, ["WATER"]))).toThrow();
    }
    expect(() =>
      compileISLPlan(
        "I don't want water",
        plan("I don't want water", ["SELF", "WATER", "WANT"]),
      ),
    ).toThrow();
    expect(() =>
      compileISLPlan("Who are you?", plan("Who are you?", ["YOU", "WHO"])),
    ).toThrow();
    expect(() =>
      compileISLPlan("Who are you?", plan("Who are you?", ["YOU"], "wh")),
    ).toThrow();
  });

  it("retains AI ordering and cues when name romanization is corrected locally", () => {
    const text = "मेरा नाम सारा है";
    const value = plan(text, ["SELF", "NAME"]);
    value.clauses[0]!.units.push({ gloss: "$NAME", text: "सारा" });
    const result = compileISLPlan(text, value);
    const name = result.spellings![0]!;
    expect(name.kind).toBe("name");
    const corrected = compileISLPlan(text, result.plan, {
      [name.index]: "SARAA ALI",
    });
    expect(signedCaptions(corrected)).toBe("I · Name · S-A-R-A-A / A-L-I");
    expect(corrected.plan).toEqual(result.plan);
    expect(corrected.source).toBe("openai");
    expect(corrected.transcript).toBe(text);
    const blocked = {
      ...decisions,
      "LETTER-A": {
        ...decisions["LETTER-A"]!,
        status: "needs changes" as const,
      },
    };
    expect(
      compileISLPlan(text, value, { [name.index]: "SARA" }, blocked)
        .unsupportedText,
    ).toEqual(["सारा"]);
  });

  it("makes unsupported terms explicit and inserts opted-in spelling at its planned position", () => {
    const text = "I want Oslo water";
    const value = plan(text, ["SELF"]);
    value.clauses[0]!.units.push(
      { gloss: "$UNKNOWN", text: "Oslo" },
      { gloss: "WATER", text: null },
      { gloss: "WANT", text: null },
    );
    const result = compileISLPlan(text, value);
    expect(result.unsupportedText).toEqual(["Oslo"]);
    expect(ids(result)).toEqual(["SELF", "WATER", "WANT"]);
    const fixed = compileISLPlan(text, result.plan, { 1: "OSLO" });
    expect(signedCaptions(fixed)).toBe("I · O-S-L-O · Water · Want");
    expect(fixed.unsupportedText).toEqual([]);
    expect(
      compileISLPlan(text, value, { 1: "<script>" }).unsupportedText,
    ).toEqual(["Oslo"]);
    const withheld = plan("I do not want durian", []);
    withheld.clauses[0]!.units.push({
      gloss: "$UNKNOWN",
      text: "I do not want durian",
    });
    expect(compileISLPlan("I do not want durian", withheld).gloss).toEqual([]);
  });

  it("advertises only currently playable lexical IDs in the strict provider schema", () => {
    const vocab = playableVocabulary();
    expect(vocab.length).toBe(331);
    expect(
      vocab.every(
        ({ id }) => !id.startsWith("LETTER-") && !id.startsWith("phrase/"),
      ),
    ).toBe(true);
    const records = { WATER: decisions.WATER! };
    expect(playableVocabulary(records)).toEqual([
      { id: "WATER", meaning: targets.WATER!.label },
    ]);
    const format = planFormat(vocab.map(({ id }) => id));
    expect(format.strict).toBe(true);
    const branches =
      format.schema.properties.clauses.items.properties.units.items.anyOf;
    const allowed = branches[0]!.properties.gloss.enum;
    expect(allowed).toContain("WATER");
    expect(allowed).not.toContain("$NAME");
    expect(allowed).not.toContain("LETTER-A");
    expect(branches[0]!.properties.text).toEqual({ type: "null" });
    expect(branches[1]!.properties.gloss.enum).toEqual(["$NAME", "$UNKNOWN"]);
    expect(branches[1]!.properties.text.type).toBe("string");
  });
});
