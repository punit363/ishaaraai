import { describe, expect, it } from "vitest";
import { decisions, targets } from "./catalog";
import { healthcareSigns } from "./healthcare";
import { healthcareExpressions } from "./healthcare-expressions";
import { playableVocabulary, compileISLPlan } from "./plan";
import { translateISL, signedCaptions } from "./translate";

const idsFor = (text: string) =>
  translateISL(text).gloss.map((token) => token.gloss.slice(4));

describe("healthcare vocabulary and proposed compositions", () => {
  it("exposes every healthcare sign to the same AI allowlist and local compiler", () => {
    const ids = new Set(playableVocabulary().map(({ id }) => id));
    expect(Object.keys(healthcareSigns)).toHaveLength(119);
    for (const [id, entry] of Object.entries(healthcareSigns)) {
      expect(ids.has(id), id).toBe(true);
      expect(decisions[id]?.source).toBe(entry.reference);
      expect(decisions[id]?.revision).toBe(targets[id]?.revision);
      expect(decisions[id]?.status).toBe("user verified sign");
      expect(decisions[id]?.note).toContain("Owner reported");
      expect(decisions[id]?.note).toContain("not independent professional");
    }
  });

  it("compiles every constructed expression from individually eligible components", () => {
    for (const expression of healthcareExpressions) {
      for (const alias of expression.aliases) {
        expect(idsFor(alias), `${expression.caption}: ${alias}`).toEqual(
          expression.signs,
        );
        expect(translateISL(alias).unsupportedText).toEqual([]);
      }
      // A stale or rejected component withholds the whole expression, not a
      // misleading remainder such as CHECK with the body part missing.
      const id = expression.signs[0]!;
      const records = {
        ...decisions,
        [id]: { ...decisions[id]!, revision: "stale" },
      };
      const result = translateISL(expression.aliases[0]!, {}, records);
      expect(result.gloss).toEqual([]);
      expect(result.unsupportedText).toEqual([expression.aliases[0]]);
      expect(targets[`phrase/${expression.caption}`]).toBeUndefined();
    }
  });

  it.each([
    ["I have cough and fever", ["SELF", "HAVE", "COUGH", "FEVER"]],
    ["मुझे खांसी और बुखार है", ["SELF", "COUGH", "FEVER"]],
    ["mujhe khansi aur bukhar hai", ["SELF", "COUGH", "FEVER"]],
    ["I am allergic to medicine", ["SELF", "ALLERGY", "MEDICINE"]],
    ["मुझे दवा से एलर्जी है", ["SELF", "MEDICINE", "ALLERGY"]],
    ["mujhe dawa se allergy hai", ["SELF", "MEDICINE", "ALLERGY"]],
    ["Where is the laboratory?", ["WHERE", "LAB"]],
    ["लैब कहाँ है", ["LAB", "WHERE"]],
    ["lab kahan hai", ["LAB", "WHERE"]],
    ["Please wait in the queue", ["PLEASE", "WAIT", "INSIDE", "QUEUE"]],
    ["doctor ki appointment kal", ["DOCTOR", "APPOINTMENT"]],
    ["I want a wheelchair", ["SELF", "WANT", "WHEELCHAIR"]],
    ["मुझे व्हीलचेयर चाहिए", ["SELF", "WHEELCHAIR", "WANT"]],
    ["mujhe wheelchair chahiye", ["SELF", "WHEELCHAIR", "WANT"]],
    ["chhati mein dard", ["CHEST", "PAIN"]],
    ["सीने में दर्द", ["CHEST", "PAIN"]],
    ["मुझे चक्कर और उल्टी", ["SELF", "DIZZY", "VOMIT"]],
    ["mujhe chakkar aur ulti", ["SELF", "DIZZY", "VOMIT"]],
    ["Please check blood pressure", ["PLEASE", "CHECK", "BLOOD-PRESSURE"]],
    ["खाने के बाद दवा लीजिए", ["FOOD", "AFTER", "MEDICINE", "TAKE"]],
    ["khane ke baad dawa lijiye", ["FOOD", "AFTER", "MEDICINE", "TAKE"]],
    [
      "Do not take medicine before food",
      ["NEG", "MEDICINE", "TAKE", "FOOD", "BEFORE"],
    ],
    ["खाने से पहले दवा नहीं", ["FOOD", "BEFORE", "MEDICINE", "NEG"]],
    ["khane se pehle dawa nahi", ["FOOD", "BEFORE", "MEDICINE", "NEG"]],
    ["Please wash your hands", ["PLEASE", "WASH-HANDS"]],
    ["कृपया हाथ धोइए", ["PLEASE", "WASH-HANDS"]],
    ["kripya haath dhoiye", ["PLEASE", "WASH-HANDS"]],
    ["Emergency ambulance first aid", ["EMERGENCY", "AMBULANCE", "FIRST-AID"]],
    ["खून की जांच और पेशाब का नमूना", ["BLOOD", "CHECK", "URINE", "SAMPLE"]],
    ["रिपोर्ट और दवा का पर्चा", ["REPORT", "PRESCRIPTION"]],
    ["report aur dawa ka parcha", ["REPORT", "PRESCRIPTION"]],
    ["I have diabetes and asthma", ["SELF", "HAVE", "DIABETES", "ASTHMA"]],
  ] as [string, string[]][])(
    "retains supported healthcare concepts in %s",
    (text, ids) => {
      expect(idsFor(text)).toEqual(ids);
    },
  );

  it("keeps selected senses distinct and does not invent missing medical signs", () => {
    expect(idsFor("cold common cold sardi blood sugar diabetes")).toEqual([
      "COLD",
      "COMMON-COLD",
      "COMMON-COLD",
      "BLOOD",
      "SUGAR",
      "DIABETES",
    ]);
    expect(healthcareSigns.TABLET?.category).toBe("Healthcare / Medicines");
    expect(healthcareSigns.DATE?.variant).toContain("Date (when)");
    for (const word of ["oxygen", "surgery", "capsule", "dosage", "mg", "ml"]) {
      const result = translateISL(word);
      expect(result.gloss, word).toEqual([]);
      expect(result.unsupportedText, word).toEqual([word]);
    }
    // A numeral is not evidence of support for a dose or dosing frequency.
    expect(translateISL("2.5 mg").gloss).toEqual([]);
    expect(translateISL("2.5 mg").unsupportedText).toEqual(["2.5", "mg"]);
    expect(translateISL("twice daily").unsupportedText).toEqual(["twice"]);
    expect(idsFor("blood, test")).toEqual(["BLOOD"]);
  });

  it("preserves editable names beside medical vocabulary", () => {
    const input = "My name is Sara. I have asthma";
    const result = translateISL(input);
    const name = result.spellings?.find((spelling) => spelling.kind === "name");
    expect(name?.original).toBe("Sara");
    expect(signedCaptions(result)).toContain("S-A-R-A");
    expect(
      signedCaptions(translateISL(input, { [name!.index]: "ISHAARA" })),
    ).toContain("I-S-H-A-A-R-A");
  });

  it("compiles AI healthcare compositions, questions and negation through original motions", () => {
    for (const [text, cue, ids] of [
      ["क्या आपको दवा से एलर्जी है?", "polar", ["YOU", "MEDICINE", "ALLERGY"]],
      ["खाने से पहले दवा नहीं", "negative", ["FOOD", "BEFORE", "MEDICINE", "NEG"]],
      ["Where is the laboratory?", "wh", ["LAB", "WHERE"]],
    ] as [string, string, string[]][]) {
      const result = compileISLPlan(text, {
        clauses: [
          { text, cue, units: ids.map((gloss) => ({ gloss, text: null })) },
        ],
      });
      expect(result.source).toBe("openai");
      expect(result.gloss.map((t) => t.gloss.slice(4))).toEqual(ids);
      expect(result.unsupportedText).toEqual([]);
      expect(result.gloss.every((t) => t.duration > 0)).toBe(true);
    }
  });
});
