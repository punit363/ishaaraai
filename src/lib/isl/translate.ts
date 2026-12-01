import {
  eligibleForPlayback,
  demoTrack,
  decisions,
  phrases,
  trackFor,
  withLetters,
  type Decisions,
} from "./catalog";
import { demoVocabulary, findReceptionDemo } from "./demo";
import { conversationSigns } from "./conversation";
import { healthcareExpressions } from "./healthcare-expressions";
import { romanize } from "../translation/hindi";
import type { TranslationResult } from "../translation/schema";

const normalize = (text: string) =>
  text.normalize("NFC").toLowerCase().replace(/[’‘]/g, "'");

// Reuse the dictionary aliases for standalone nouns, greetings and responses.
const vocabulary = new Map<string, string | string[]>();
for (const [id, sign] of Object.entries(conversationSigns)) {
  for (const alias of sign.aliases) vocabulary.set(normalize(alias), id);
}
for (const phrase of phrases.filter(
  (p) => p.signs.length === 1 && !p.signs.includes("$SPELL"),
)) {
  for (const alias of phrase.aliases) {
    const word = normalize(alias).replace(/^an? /, "");
    vocabulary.set(word, phrase.signs[0]!);
  }
}
for (const [sign, words] of Object.entries({
  ...demoVocabulary,
  SELF: [
    "i",
    "me",
    "my",
    "main",
    "mujhe",
    "mera",
    "meri",
    "mere",
    "मैं",
    "मुझे",
    "मेरा",
    "मेरी",
    "मेरे",
  ],
  YOU: [
    "you",
    "your",
    "aap",
    "ap",
    "aapka",
    "aapko",
    "aapki",
    "tum",
    "tumhara",
    "आप",
    "आपका",
    "आपको",
    "आपकी",
    "आपके",
    "तुम",
    "तुम्हारा",
  ],
  NAME: ["name", "naam", "नाम"],
  WHAT: ["what", "kya", "क्या"],
  WANT: ["want", "wants", "chahiye", "chahie", "चाहिए", "चाहिये"],
  NEG: ["not", "don't", "dont", "nahin", "nahi", "mat", "नहीं", "नही", "मत"],
  YES: ["han", "haan", "हाँ", "हां"],
  THANKS: [
    "thank you",
    "dhanyavad",
    "dhanyavaad",
    "shukriya",
    "धन्यवाद",
    "शुक्रिया",
  ],
})) {
  for (const word of words) vocabulary.set(word, sign);
}

for (const expression of healthcareExpressions) {
  for (const alias of expression.aliases)
    vocabulary.set(normalize(alias), expression.signs);
}

interface Word {
  text: string;
  sign?: string;
  name?: boolean;
  digits?: string[];
  sequence?: string[];
}
const maxAliasWords = Math.max(
  ...Array.from(vocabulary.keys(), (alias) => alias.split(" ").length),
);
const digitSigns = [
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
];
function wordsIn(transcript: string): Word[] {
  const words: Word[] = [];
  for (const sentence of transcript.split(
    /(?<!\p{N})\.|\.(?!\p{N})|[!?।;\n]/gu,
  )) {
    // Preserve the explicit introduction forms so names retain editable spelling.
    const name =
      /\bmy name is ([\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+){0,3})\s*$/iu.exec(
        sentence,
      )?.[1] ??
      /(?:मेरा नाम|\bmera (?:naam|name)) ([\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+){0,3}) (?:है|hai)\s*$/iu.exec(
        sentence,
      )?.[1];
    const validName =
      name &&
      !/\b(?:not|never|and|but|if|nahi|nahin|mat)\b|नहीं|नही|मत|और/iu.test(name);
    const nameStart = validName ? sentence.lastIndexOf(name) : -1;
    const tokens = [
      ...sentence.matchAll(
        /[+-]?[\p{N}]+(?:[.,:/-][\p{N}]+)+|[+-][\p{N}]+|[\p{L}\p{M}\p{N}]+(?:['’‘-][\p{L}\p{M}\p{N}]+)*/gu,
      ),
    ];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]!;
      if (token.index === nameStart) {
        words.push({ text: name!, name: true });
        while (tokens[i + 1] && tokens[i + 1]!.index < nameStart + name!.length)
          i++;
        continue;
      }
      // English auxiliary “do” is not the Hindi numeral दो.
      if (
        normalize(token[0]) === "do" &&
        /^(?:i|you|we|they|not)$/i.test(tokens[i + 1]?.[0] ?? "")
      ) {
        words.push({ text: token[0] });
        continue;
      }
      // Longest known expression first, without joining across punctuation or names.
      let matched = false;
      for (
        let size = Math.min(maxAliasWords, tokens.length - i);
        size > 0;
        size--
      ) {
        const last = tokens[i + size - 1]!;
        if (nameStart > token.index && last.index >= nameStart) continue;
        const text = sentence.slice(token.index, last.index + last[0].length);
        const sign = vocabulary.get(normalize(text).replace(/\s+/g, " "));
        if (!sign) continue;
        words.push(
          Array.isArray(sign) ? { text, sequence: sign } : { text, sign },
        );
        i += size - 1;
        matched = true;
        break;
      }
      if (matched) continue;
      // Longer numbers are explicitly rendered digit by digit, preserving zeroes.
      const numeric = token[0].replace(/[०-९]/g, (d) =>
        String(d.charCodeAt(0) - 0x0966),
      );
      words.push({
        text: token[0],
        digits: /^[0-9]{1,15}$/.test(numeric)
          ? Array.from(numeric, (digit) => digitSigns[Number(digit)]!)
          : undefined,
      });
    }
  }
  return words;
}

export type SpellingEdits = Record<number, string>;
export function suggestedSpelling(text: string) {
  const parts = text
    .split(/[ -]+/)
    .map((word) => (/^[a-z]+$/i.test(word) ? word : romanize(word)));
  return parts.every(Boolean) ? parts.join(" ").toUpperCase() : "";
}
export function translateISL(
  transcript: string,
  edits: SpellingEdits = {},
  approvals: Decisions = decisions,
): TranslationResult {
  const result: TranslationResult = {
    transcript,
    source: "local-fallback",
    gloss: [],
    unsupportedText: [],
    spellings: [],
  };
  const demo = findReceptionDemo(transcript);
  if (demo) {
    const track = demoTrack(demo);
    if (
      !eligibleForPlayback("phrase/demo-" + demo.id, approvals) ||
      track.some(
        (token) => !eligibleForPlayback(token.gloss.slice(4), approvals),
      )
    ) {
      result.unsupportedText.push(transcript);
      return result;
    }
    result.gloss = track;
    return result;
  }
  let cursor = 0;
  wordsIn(transcript).forEach(
    ({ text, sign, name, digits, sequence }, index) => {
      const latin = edits[index] ?? suggestedSpelling(text);
      const spelling = (!sign && !digits && !sequence) || name;
      if (spelling) {
        result.spellings!.push({
          index,
          original: text,
          latin,
          kind: name ? "name" : "term",
        });
      }
      const ids = spelling
        ? withLetters(["$SPELL"], latin)
        : (digits ?? sequence ?? [sign!]);
      const allowedSpelling = !!name || Object.hasOwn(edits, index);
      if (
        !ids.length ||
        (spelling &&
          (!allowedSpelling ||
            latin.length > 64 ||
            !/^[A-Z]+(?: [A-Z]+)*$/.test(latin))) ||
        ids.some((id) => !eligibleForPlayback(id, approvals))
      ) {
        result.unsupportedText.push(text);
        return;
      }
      const cue =
        sign === "NEG"
          ? "negative"
          : [
                "WHO",
                "WHAT",
                "WHERE",
                "WHY",
                "WHEN",
                "WHICH",
                "HOW",
                "HOW-MANY",
                "HOW-MUCH",
              ].includes(sign ?? "")
            ? "wh"
            : ["GREET", "THANKS", "BYE", "WELCOME"].includes(sign ?? "")
              ? "greet"
              : "plain";
      const track = trackFor(ids, cue, spelling ? latin : "");
      result.gloss.push(
        ...track.map((t) => ({ ...t, start: t.start + cursor })),
      );
      cursor += track.reduce((sum, t) => sum + t.duration, 0) + 0.18;
    },
  );
  return result;
}
export function signedCaptions(result: TranslationResult) {
  return result.gloss
    .filter(
      (t, i, all) =>
        !t.gloss.startsWith("ISL:LETTER-") ||
        i === 0 ||
        !all[i - 1]!.gloss.startsWith("ISL:LETTER-") ||
        t.start - all[i - 1]!.start - all[i - 1]!.duration > 0.1,
    )
    .map((t) => t.caption ?? t.gloss)
    .join(" · ");
}
