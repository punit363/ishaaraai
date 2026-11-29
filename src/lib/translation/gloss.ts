import { prepareHindi } from "./hindi";
import { GLOSS, signOf } from "../avatar/rig";
import { registerSignLexicon } from "../avatar/lexicon";
import { knownSigns, naturalDuration } from "../avatar/timeline";
import type { GlossToken, TranslationResult } from "./schema";

registerSignLexicon();
const lookupSign = signOf as (word: string) => string | undefined;
const phrases = [...knownSigns(), ...Object.keys(GLOSS)]
  .filter((word) => word.includes(" "))
  .sort((a, b) => b.length - a.length);

const HINGLISH_PHRASE_MAP: [RegExp, string[]][] = [
  [/\bkhali\s+pet\b/gi, ["EMPTY-STOMACH"]],
  [/\bempty\s+stomach\b/gi, ["EMPTY-STOMACH"]],
  [/\bkhane\s+ke\s+baad\b/gi, ["AFTER-FOOD"]],
  [/\bafter\s+food\b/gi, ["AFTER-FOOD"]],
  [/\bkal\s+subah\b/gi, ["TOMORROW", "MORNING"]],
  [/\bsubah\b/gi, ["MORNING"]],
  [/\braat\b/gi, ["NIGHT"]],
  [/\bdopahar\b/gi, ["AFTERNOON"]],
  [/\bkal\b/gi, ["TOMORROW"]],
  [/\baaj\b/gi, ["TODAY"]],
  [/\baapka\s+naam\s+kya\s+hai\b/gi, ["YOUR", "NAME", "WHAT"]],
  [/\bkya\s+takleef\s+hai\b/gi, ["PAIN", "SICK", "WHAT"]],
  [/\bpet\s+dard\b/gi, ["STOMACH", "PAIN"]],
  [/\bsir\s+dard\b/gi, ["HEAD", "PAIN"]],
  [/\bbukhar\b/gi, ["FEVER"]],
  [/\bdard\b/gi, ["PAIN"]],
  [/\bdawai\b|\bgoli\b/gi, ["MEDICINE"]],
  [/\bpaani\b/gi, ["WATER"]],
  [/\baana\b|\baaiye\b/gi, ["COME"]],
  [/\bjao\b|\bjaaiye\b/gi, ["GO"]],
  [/\bruko\b|\bintezar\b/gi, ["WAIT"]],
  [/\bhaan\b|\bsahi\b/gi, ["YES"]],
  [/\bnahi\b|\bgalat\b/gi, ["NO"]],
  [/\bnaam\b/gi, ["NAME"]],
  [/\bkya\b/gi, ["WHAT"]],
  [/\bkaun\b/gi, ["WHAT"]],
  [/\bkahan\b/gi, ["WHERE"]],
  [/\bkab\b/gi, ["WHEN"]],
  [/\baapka\b/gi, ["YOUR"]],
];

const STOP_WORDS = new Set([
  "THE",
  "A",
  "AN",
  "IS",
  "ARE",
  "AM",
  "TO",
  "IN",
  "AT",
  "ON",
  "FOR",
  "OF",
  "AND",
  "OR",
  "MEIN",
  "SE",
  "KO",
  "KA",
  "KE",
  "KI",
  "HAI",
  "HO",
  "EK",
  "DO",
  "AUR",
  "JI",
]);

/** Retain script the local mapper still cannot represent for the testing diagnostic. */
export function unsupportedWords(text: string): string[] {
  return [
    ...new Set(
      (text.match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).filter((word) =>
        /[^a-z0-9]/i.test(word),
      ),
    ),
  ];
}

export function captionForGloss(gloss: string): string {
  return gloss.startsWith("FS:") ? [...gloss.slice(3)].join("-") : gloss;
}

export function glossWordsToTrack(words: string[]): GlossToken[] {
  let cursor = 0.2;
  return words.flatMap((word) => {
    const normalized = word.trim().toUpperCase();
    if (!normalized || /[^A-Z0-9 :'-]/.test(normalized)) return [];
    const explicitSpell = normalized.startsWith("FS:");
    const content = explicitSpell
      ? normalized.slice(3).replace(/[^A-Z0-9]/g, "")
      : normalized;
    if (!/[A-Z0-9]/.test(content)) return [];
    const gloss = explicitSpell
      ? `FS:${content}`
      : (lookupSign(content) ?? `FS:${content.replace(/[^A-Z0-9]/g, "")}`);
    const duration = Math.max(0.75, naturalDuration(gloss));
    const token = { gloss, start: Number(cursor.toFixed(3)), duration };
    cursor += duration + 0.12;
    return [token];
  });
}

export function translateLocally(transcript: string): TranslationResult {
  let normalized = transcript.trim();
  for (const [pattern, replacements] of HINGLISH_PHRASE_MAP) {
    normalized = normalized.replace(pattern, ` ${replacements.join(" ")} `);
  }
  const prepared = prepareHindi(normalized);
  const tokens = prepared
    .toUpperCase()
    .replace(/[^A-Z0-9:\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const words: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const multi = phrases.find((phrase) => {
      const parts = phrase.split(" ");
      return parts.every((part, j) => tokens[i + j] === part);
    });
    if (multi) {
      words.push(multi);
      i += multi.split(" ").length - 1;
    } else if (!STOP_WORDS.has(tokens[i]!)) {
      const token = tokens[i]!;
      if (/^\d+$/.test(token)) words.push(...token);
      else words.push(token);
    }
  }
  return {
    transcript: transcript.trim(),
    gloss: glossWordsToTrack(words),
    unsupportedText: unsupportedWords(prepared),
    source: "local-fallback",
  };
}
