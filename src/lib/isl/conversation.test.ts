import { describe, expect, it } from "vitest";
import { conversationSigns } from "./conversation";
import { healthcareSigns } from "./healthcare";
import { conversationMotions } from "./conversation-motions";
import { decisions, eligibleForPlayback, targets } from "./catalog";
import { signedCaptions, translateISL } from "./translate";
import { buildTimeline } from "../avatar/timeline";
import { buildHand, HN } from "../avatar/rig";

const idsFor = (text: string) =>
  translateISL(text).gloss.map((token) => token.gloss.slice(4));

describe("expanded conversational ISL library", () => {
  it("makes every multilingual alias playable through the production compiler", () => {
    for (const [id, entry] of Object.entries(conversationSigns)) {
      for (const alias of entry.aliases) {
        expect(idsFor(alias), `${id}: ${alias}`).toEqual([id]);
      }
      expect(new URL(entry.reference).protocol).toBe("https:");
      expect(entry.publisher).toMatch(/^(ISLRTC|RKMVERI|WinVinaya)$/);
      expect(entry.variant).toContain("Regional origin unspecified");
      if (Object.hasOwn(healthcareSigns, id)) {
        expect(decisions[id]?.status).toBe("user verified sign");
        expect(decisions[id]?.note).toContain("Owner reported");
      } else {
        expect(decisions[id]?.status).toBe("enabled without review");
        expect(decisions[id]?.note).toContain("no human reference-check");
      }
    }
  });

  it("keeps every enabled motion dependency current and preserves earlier decisions", () => {
    expect(Object.keys(conversationSigns).sort()).toEqual(
      Object.keys(conversationMotions).sort(),
    );
    for (const id of Object.keys(decisions)) {
      expect(eligibleForPlayback(id), id).toBe(true);
      expect(decisions[id]?.revision, id).toBe(targets[id]?.revision);
    }
    const id = "HELP";
    expect(eligibleForPlayback(id, {})).toBe(false);
    for (const change of [
      { revision: "stale" },
      { status: "needs changes" as const },
    ]) {
      expect(
        eligibleForPlayback(id, { [id]: { ...decisions[id]!, ...change } }),
      ).toBe(false);
    }
    expect(eligibleForPlayback("HOW")).toBe(true);
    expect(eligibleForPlayback("phrase/demo-how-are-you")).toBe(true);
  });

  it("renders finite articulated geometry throughout every new motion", () => {
    for (const id of Object.keys(conversationSigns)) {
      const track = targets[id]!.track;
      const timeline = buildTimeline(track);
      const frames = conversationMotions[id]!;
      expect(
        new Set(frames.map((frame) => JSON.stringify(frame))).size,
        id,
      ).toBeGreaterThan(1);
      for (let t = 0; t <= timeline.end + 1; t += 0.1) {
        const pose = timeline.poseAt(t, []);
        expect(pose, id).toHaveLength(HN * 2);
        expect(pose.every(Number.isFinite), id).toBe(true);
        for (const [offset, mirror] of [
          [0, 1],
          [HN, -1],
        ]) {
          const geometry = buildHand(pose.slice(offset, offset! + HN), mirror!);
          const coordinates = JSON.stringify(geometry);
          expect(coordinates, `${id} at ${t}`).not.toMatch(/null|NaN|Infinity/);
        }
      }
    }
  });

  it.each([
    [
      "konsi company mein kaam krte ho?",
      ["WHICH", "COMPANY", "INSIDE", "WORK"],
    ],
    ["Please help me", ["PLEASE", "HELP", "SELF"]],
    ["मुझे मदद चाहिए", ["SELF", "HELP", "WANT"]],
    ["aap meri madad kijiye", ["YOU", "SELF", "HELP"]],
    ["Where is the toilet?", ["WHERE", "TOILET"]],
    ["शौचालय कहाँ है?", ["TOILET", "WHERE"]],
    ["Who is your teacher?", ["WHO", "YOU", "TEACHER"]],
    ["aapka dost kaun hai", ["YOU", "FRIEND", "WHO"]],
    ["I can help you", ["SELF", "CAN", "HELP", "YOU"]],
    ["I do not understand", ["SELF", "NEG", "UNDERSTAND"]],
    ["mujhe samajh nahi aaya", ["SELF", "UNDERSTAND", "NEG"]],
    ["Please speak slowly again", ["PLEASE", "SPEAK", "SLOW", "AGAIN"]],
    ["कृपया धीरे बोलिए", ["PLEASE", "SLOW", "SPEAK"]],
    ["My mother is at home", ["SELF", "MOTHER", "HOME"]],
    ["mera bhai school mein", ["SELF", "BROTHER", "SCHOOL", "INSIDE"]],
    ["I work in an office", ["SELF", "WORK", "INSIDE", "OFFICE"]],
    ["I want rice and vegetables", ["SELF", "WANT", "RICE", "VEGETABLE"]],
    ["chai mein cheeni nahi", ["TEA", "INSIDE", "SUGAR", "NEG"]],
    ["मुझे भूख लगी है", ["SELF", "HUNGRY"]],
    ["Do you have a phone?", ["YOU", "HAVE", "PHONE"]],
    ["phone ki keemat kitna", ["PHONE", "PRICE", "HOW-MUCH"]],
    [
      "Where can I buy a bus ticket?",
      ["WHERE", "CAN", "SELF", "BUY", "BUS", "TICKET"],
    ],
    ["kal nahi aaj aaiye", ["NEG", "TODAY", "COME"]],
    ["Please wait five minutes", ["PLEASE", "WAIT", "FIVE", "MINUTE"]],
    ["अब दरवाजा बंद", ["NOW", "DOOR", "CLOSE"]],
    ["I am happy today", ["SELF", "HAPPY", "TODAY"]],
    ["हम सब दोस्त", ["WE", "ALL", "FRIEND"]],
    ["Thank you. See you tomorrow", ["THANKS", "SEE", "YOU", "TOMORROW"]],
    ["Meet my family", ["MEET", "SELF", "FAMILY"]],
  ] as [string, string[]][])(
    "compiles conversational concepts in %s",
    (text, ids) => {
      expect(idsFor(text)).toEqual(ids);
    },
  );

  it("prefers complete expressions and respects punctuation and name boundaries", () => {
    expect(idsFor("how many how much raat ka khana दोपहर का खाना")).toEqual([
      "HOW-MANY",
      "HOW-MUCH",
      "DINNER",
      "LUNCH",
    ]);
    expect(idsFor("how, many")).toEqual(["HOW"]);
    expect(idsFor("wake. up")).toEqual(["WAKE", "UP"]);
    expect(signedCaptions(translateISL("My name is Happy"))).toContain(
      "H-A-P-P-Y",
    );
    expect(idsFor("baad mein")).toEqual(["LATER"]);
    expect(signedCaptions(translateISL("My name is Do You"))).toContain(
      "D-O / Y-O-U",
    );
    expect(idsFor("खाना खाना")).toEqual(["EAT"]);
  });

  it("preserves the selected senses and leaves ambiguous words for the future planner", () => {
    expect(idsFor("can right correct door far he she")).toEqual([
      "CAN",
      "RIGHT",
      "CORRECT",
      "DOOR",
      "FAR",
      "HE",
      "SHE",
    ]);
    expect(conversationSigns.CAN?.variant).toContain("Able, can");
    expect(translateISL("कल").unsupportedText).toEqual(["कल"]);
  });

  it("plays whole known numerals and spells longer digit sequences without losing zeroes", () => {
    expect(idsFor("10 दस १०")).toEqual(["TEN", "TEN", "TEN"]);
    expect(idsFor("room 0042")).toEqual([
      "ROOM",
      "ZERO",
      "ZERO",
      "FOUR",
      "TWO",
    ]);
    expect(idsFor("नंबर ०१२३४५६७८९")).toEqual([
      "NUMBER",
      "ZERO",
      "ONE",
      "TWO",
      "THREE",
      "FOUR",
      "FIVE",
      "SIX",
      "SEVEN",
      "EIGHT",
      "NINE",
    ]);
    const unhandled = [
      "-42",
      "+42",
      "3.5",
      "2,000",
      "12/01",
      "12:30",
      "1-2",
      "1234567890123456",
    ];
    for (const value of unhandled) {
      expect(idsFor(value), value).toEqual([]);
      expect(translateISL(value).unsupportedText, value).toEqual([value]);
    }
    const missingDigit = { ...decisions };
    delete missingDigit.TWO;
    expect(translateISL("42", {}, missingDigit).gloss).toEqual([]);
    expect(translateISL("42", {}, missingDigit).unsupportedText).toEqual([
      "42",
    ]);
  });
});
