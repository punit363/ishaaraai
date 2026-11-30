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
import { romanize } from "../translation/hindi";
import type { TranslationResult } from "../translation/schema";

const normalize = (text: string) =>
  text.normalize("NFC").toLowerCase().replace(/[’‘]/g, "'");

// Reuse the dictionary aliases for standalone nouns, greetings and responses.
const vocabulary = new Map<string, string>();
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
    "mein",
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

interface Word {
  text: string;
  sign?: string;
  name?: boolean;
}
function wordsIn(transcript: string): Word[] {
  const words: Word[] = [];
  for (const sentence of transcript.match(/[^.!?।;\n]+/gu) ?? []) {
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
      ...sentence.matchAll(/[\p{L}\p{M}\p{N}]+(?:['’‘-][\p{L}\p{M}\p{N}]+)*/gu),
    ];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]!;
      if (token.index === nameStart) {
        words.push({ text: name!, name: true });
        while (tokens[i + 1] && tokens[i + 1]!.index < nameStart + name!.length)
          i++;
        continue;
      }
      const next = tokens[i + 1];
      const pair =
        next && sentence.slice(token.index, next.index + next[0].length);
      const pairSign =
        pair && vocabulary.get(normalize(pair).replace(/\s+/g, " "));
      if (pairSign) {
        words.push({ text: pair, sign: pairSign });
        i++;
      } else {
        words.push({
          text: token[0],
          sign: vocabulary.get(normalize(token[0])),
        });
      }
    }
  }
  return words;
}

export type SpellingEdits = Record<number, string>;
function suggested(text: string) {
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
  wordsIn(transcript).forEach(({ text, sign, name }, index) => {
    const latin = edits[index] ?? suggested(text);
    const spelling = !sign || name;
    if (spelling) {
      result.spellings!.push({
        index,
        original: text,
        latin,
        kind: name ? "name" : "term",
      });
    }
    const ids = spelling ? withLetters(["$SPELL"], latin) : [sign];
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
        : ["GREET", "THANKS", "BYE"].includes(sign ?? "")
          ? "greet"
          : "plain";
    const track = trackFor(ids, cue, spelling ? latin : "");
    result.gloss.push(...track.map((t) => ({ ...t, start: t.start + cursor })));
    cursor += track.reduce((sum, t) => sum + t.duration, 0) + 0.18;
  });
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
