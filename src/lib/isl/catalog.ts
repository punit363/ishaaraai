import { z } from "zod";
import { conversationSigns } from "./conversation";
import { motionDuration, motionFrames } from "./motions";
import saved from "./decisions.json";
import { receptionDemo, type ReceptionDemo } from "./demo";
import type { GlossToken } from "../translation/schema";

export const alphabetSource =
  "https://cdnbbsr.s3waas.gov.in/s3f7e2b2b75b04175610e5a00c1e221ebb/uploads/2025/06/202506021220778202.pdf";
export const teaching =
  "https://islrtc.nic.in/online-basic-isl-course-in-self-learning-mode/";
const intro = "https://www.youtube.com/watch?v=mc_NxVJlhi8";
const nameQuestion = "https://www.youtube.com/watch?v=04qLwQo-2MM";
export const alphabetVideo = "https://www.youtube.com/watch?v=0emXzSDO61U";
// The clip ID identifies the chosen dictionary variant even when the publisher gives no region.
const sources: Record<string, [caption: string, video: string, title: string]> =
  {
    GREET: ["Namaste", "oK0JcoPqnuY", "namaste"],
    SELF: ["I", "1f6OchgCQrE", "I, me"],
    YOU: ["You", "QE4UkDB3MyE", "you"],
    NAME: ["Name", "ZlECIvK4NRU", "name (sign 1)"],
    WHAT: ["What", "Zk_8W3_6jo4", "what"],
    HOW: [
      "How",
      "AXe4E38O_ck",
      "how (meaning), proposed isolated articulation",
    ],
    WATER: ["Water", "SlORjr0kUM4", "water"],
    WANT: ["Want", "Zux-Hazhhqo", "want, desire, wish for"],
    NEG: ["No / not", "BEEOC2ZXhsg", "no, not"],
    TEA: ["Tea", "l7GQ-fR-DsA", "tea"],
    FOOD: ["Food", "IVY4EYIVHMI", "food"],
    MILK: ["Milk", "guKx7gevhGo", "milk"],
    BOOK: ["Book", "iCZL3lk119A", "book"],
    PEN: ["Pen", "yk1x10hOd1M", "pen (sign 1)"],
    KEY: ["Key", "LeroNx_sYRU", "key (physical key)"],
    UMBRELLA: ["Umbrella", "1xTATM3v8k4", "umbrella (sign 1)"],
    SPOON: ["Spoon", "xNjvVLsrfbc", "spoon (sign 1)"],
    THANKS: ["Thank you", "Yz4vZ5ALDfw", "thank you (sign 1)"],
    YES: ["Yes", "LAT-u9Ww5ZU", "yes (sign 1)"],
    STOP: ["Stop", "FHwjyQeLNuY", "stop (sign 1)"],
    BYE: ["Goodbye", "O6YJgD20e2g", "bye, goodbye"],
    GOOD: ["Good", "aQEJlg8RhXQ", "good (sign 1)"],
    MORNING: [
      "Morning",
      "L37McuHckSI",
      "good morning, proposed morning component",
    ],
    FEVER: ["Fever", "xQIXN-eQZ7I", "fever"],
    PAIN: ["Pain", "BaXoF_r5D4w", "pain (sign 1)"],
    SINCE: ["Since", "SG-B3o7bMAc", "since"],
    WHEN: [
      "When",
      "mPZ37Qlg4B8",
      "when (for days), proposed onset question use",
    ],
    OKAY: ["Okay", "mdghSfzgn_w", "okay (sign 1)"],
    PLEASE: ["Please", "vMbLDoCayk8", "please (sign 1)"],
    GO: ["Go", "CMmQ1rh-5hQ", "go"],
    ROOM: ["Room", "i11LzPy5OPQ", "room"],
    NUMBER: ["Number", "oa1h4fdd6wk", "number"],
    THREE: ["3", "Sh3P9rHIKOM", "3, three"],
    DOCTOR: ["Doctor", "Igfn-ktdtoY", "doctor"],
    MEET: ["Meet", "G7v5KIJAMYY", "meet"],
    AFTER: ["After", "fQcXVe8_ZLw", "after"],
    MEDICINE: [
      "Medicine",
      "lFyE0xYWW7I",
      "drug (sign 1), proposed medicinal use",
    ],
    SHOP: ["Shop", "iwNBFzTrAjk", "shop"],
    TAKE: ["Take", "WTZ8fCnM90g", "take"],
    TOMORROW: ["Tomorrow", "0DYb-qL1t0A", "tomorrow"],
    EMPTY: ["Empty", "dNZ0oK9jvZs", "none, nothing, empty"],
    STOMACH: ["Stomach", "XhiIueAytF4", "stomach"],
    COME: ["Come", "zobbHZq0U4w", "come (sign 1)"],
  };
export type Cue = "greet" | "wh" | "negative" | "polar" | "plain";
export interface Phrase {
  id: string;
  label: string;
  signs: string[];
  cue: Cue;
  aliases: string[];
  source: string;
}
const phrase = (
  id: string,
  label: string,
  signs: string[],
  cue: Cue,
  aliases: string[],
  source = teaching,
): Phrase => ({ id, label, signs, cue, aliases: [label, ...aliases], source });
export const phrases: Phrase[] = [
  phrase(
    "hello",
    "Hello",
    ["GREET"],
    "greet",
    ["hi", "namaste", "namaskar", "नमस्ते", "नमस्कार", "हेलो", "हैलो"],
    "https://www.youtube.com/watch?v=5vHmvYA8Z6Q",
  ),
  phrase(
    "my-name",
    "My name is …",
    ["SELF", "NAME", "$SPELL"],
    "plain",
    [],
    intro,
  ),
  phrase(
    "your-name",
    "What is your name?",
    ["YOU", "NAME", "WHAT"],
    "wh",
    [
      "what’s your name",
      "what is your name",
      "aapka naam kya hai",
      "tumhara naam kya hai",
      "आपका नाम क्या है",
      "तुम्हारा नाम क्या है",
      "aapka name kya hai",
    ],
    nameQuestion,
  ),
];
for (const [en, hi, roman] of [
  ["water", "पानी", "paani"],
  ["tea", "चाय", "chai"],
  ["food", "खाना", "khana"],
  ["milk", "दूध", "doodh"],
  ["a book", "किताब", "kitab"],
  ["a pen", "पेन", "pen"],
  ["a key", "चाबी", "chaabi"],
  ["an umbrella", "छाता", "chhaata"],
  ["a spoon", "चम्मच", "chammach"],
] as const) {
  const noun = en.replace(/^an? /, "");
  const obj = noun.toUpperCase();
  const mixedObjects = [
    ...new Set([roman, roman.replace("aa", "a"), hi, noun, en]),
  ];
  phrases.push(
    phrase("want-" + obj, "I want " + en, ["SELF", obj, "WANT"], "plain", [
      "I would like " + en,
      "मुझे " + hi + " चाहिए",
      ...mixedObjects.map((word) => "mujhe " + word + " chahiye"),
    ]),
    phrase(
      "decline-" + obj,
      "I do not want " + en,
      ["SELF", obj, "WANT", "NEG"],
      "negative",
      [
        "I don't want " + en,
        "मुझे " + hi + " नहीं चाहिए",
        ...mixedObjects.map((word) => "mujhe " + word + " nahi chahiye"),
      ],
    ),
    phrase(
      "offer-" + obj,
      "Do you want " + en + "?",
      ["YOU", obj, "WANT"],
      "polar",
      [
        "क्या आपको " + hi + " चाहिए",
        ...mixedObjects.map((word) => "kya aapko " + word + " chahiye"),
      ],
    ),
    phrase("mention-" + obj, en, [obj], "plain", mixedObjects),
  );
}
phrases.push(
  phrase("thank-you", "Thank you", ["THANKS"], "greet", [
    "thanks",
    "धन्यवाद",
    "शुक्रिया",
    "shukriya",
    "dhanyavaad",
  ]),
  phrase("yes", "Yes", ["YES"], "plain", ["हाँ", "हां", "haan"]),
  phrase("no", "No", ["NEG"], "negative", ["नहीं", "nahi", "nahin"]),
  phrase("stop", "Stop", ["STOP"], "plain", ["रुको", "ruko"]),
  phrase("bye", "Goodbye", ["BYE"], "greet", ["bye", "अलविदा", "alvida"]),
);
phrases.push(
  phrase(
    "want-term",
    "I want [spelled term]",
    ["SELF", "$SPELL", "WANT"],
    "plain",
    [],
  ),
  phrase(
    "decline-term",
    "I do not want [spelled term]",
    ["SELF", "$SPELL", "WANT", "NEG"],
    "negative",
    [],
  ),
  phrase(
    "offer-term",
    "Do you want [spelled term]?",
    ["YOU", "$SPELL", "WANT"],
    "polar",
    [],
  ),
);
export function withLetters(ids: string[], spelling: string) {
  return ids.flatMap((id) =>
    id === "$SPELL"
      ? Array.from(spelling.replaceAll(" ", ""), (c) => "LETTER-" + c)
      : [id],
  );
}
export const firstMilestone = [
  "hello",
  "my-name",
  "your-name",
  "want-WATER",
  "decline-WATER",
];
export const spellingCaption = (latin: string) =>
  latin
    .split(" ")
    .map((word) => Array.from(word).join("-"))
    .join(" / ");
export function trackFor(
  ids: string[],
  cue: Cue = "plain",
  spelling = "",
): GlossToken[] {
  let time = 0;
  return ids.map((id) => {
    const duration = motionDuration(id);
    const token = {
      gloss: "ISL:" + id,
      start: time,
      duration,
      cue,
      caption: id.startsWith("LETTER-")
        ? spellingCaption(spelling) || id.slice(7)
        : (conversationSigns[id]?.caption ?? sources[id]?.[0] ?? id),
    };
    time += duration;
    return token;
  });
}
export function demoTrack(demo: ReceptionDemo): GlossToken[] {
  let cursor = 0;
  return demo.segments.flatMap((segment) => {
    const track = trackFor(segment.signs, segment.cue, segment.spelling);
    const shifted = track.map((token) => ({
      ...token,
      start: token.start + cursor,
    }));
    cursor += track.reduce((sum, token) => sum + token.duration, 0) + 0.18;
    return shifted;
  });
}
export interface Target {
  id: string;
  label: string;
  source: string;
  variant: string;
  revision: string;
  track: GlossToken[];
}
function target(
  id: string,
  label: string,
  source: string,
  variant: string,
  track: GlossToken[],
): Target {
  // Invalidate decisions when the source, sequence, articulation or timing changes.
  const serialized = JSON.stringify([
    2,
    source,
    variant,
    track,
    track.map((t) => motionFrames[t.gloss.slice(4)]),
  ]);
  let hash = 2166136261;
  for (let i = 0; i < serialized.length; i++)
    hash = Math.imul(hash ^ serialized.charCodeAt(i), 16777619);
  return {
    id,
    label,
    source,
    variant,
    track,
    revision: (hash >>> 0).toString(16),
  };
}
export const targets: Record<string, Target> = Object.fromEntries(
  [
    ...Object.keys(motionFrames).map((id) => {
      const letter = id.startsWith("LETTER-");
      const entry = sources[id];
      const expanded = conversationSigns[id];
      if (!letter && !entry && !expanded)
        throw new Error("Missing ISL reference for " + id);
      return target(
        id,
        letter ? "Letter " + id.slice(7) : (expanded?.caption ?? entry![0]),
        expanded?.reference ??
          (letter
            ? alphabetSource
            : "https://www.youtube.com/watch?v=" + entry![1]),
        expanded?.variant ??
          (letter
            ? "ISLRTC English alphabet chart"
            : "ISLRTC “" +
              entry![2] +
              "”, linked performance. Region unspecified."),
        trackFor([id]),
      );
    }),
    ...receptionDemo.map((demo) =>
      target(
        "phrase/demo-" + demo.id,
        demo.label,
        teaching,
        "Proposed demo interpretation using linked ISLRTC variants. Requires sequence review.",
        demoTrack(demo),
      ),
    ),
    ...phrases.map((p) =>
      target(
        "phrase/" + p.id,
        p.label,
        p.source,
        "Proposed sequence using the listed ISLRTC variants",
        trackFor(
          withLetters(p.signs, p.id === "my-name" ? "SARA" : "SALT"),
          p.cue,
          p.id === "my-name" ? "SARA" : "SALT",
        ),
      ),
    ),
  ].map((t) => [t.id, t]),
);
export const decisionSchema = z
  .object({
    revision: z.string(),
    status: z.enum([
      "reference checked",
      "needs changes",
      "user verified sign",
      "user verified phrase",
      "phrase review skipped",
      "enabled without review",
    ]),
    source: z.string().url().startsWith("https://").max(1500),
    variant: z.string().trim().min(1).max(250),
    note: z.string().trim().min(1).max(2000),
  })
  .strict();
export type Decision = z.infer<typeof decisionSchema>;
export type Decisions = Record<string, Decision>;
export const decisions = z.record(decisionSchema).parse(saved);
export function eligibleForPlayback(
  id: string,
  records: Decisions = decisions,
) {
  const d = records[id],
    t = targets[id];
  return (
    !!t &&
    !!d &&
    (d.status === "enabled without review" ||
      d.status === "reference checked" ||
      (id.startsWith("phrase/")
        ? d.status === "phrase review skipped" ||
          d.status === "user verified phrase"
        : d.status === "user verified sign")) &&
    d.revision === t.revision &&
    !!d.variant?.trim() &&
    d.source.startsWith("https://")
  );
}
