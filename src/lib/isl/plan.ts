import {
  decisions,
  eligibleForPlayback,
  targets,
  trackFor,
  withLetters,
  type Decisions,
} from "./catalog";
import { ISLPlanSchema } from "./plan-schema";
import { suggestedSpelling, type SpellingEdits } from "./translate";
import type { TranslationResult } from "../translation/schema";

const whSigns = new Set([
  "WHO",
  "WHAT",
  "WHERE",
  "WHY",
  "WHEN",
  "WHICH",
  "HOW",
  "HOW-MANY",
  "HOW-MUCH",
]);
const hasNegation = (text: string) =>
  /\b(?:not|no|never|cannot|can't|don't|doesn't|didn't|won't|isn't|aren't|dont|nahi|nahin|mat)\b|नहीं|नही|(?:^|[^\p{L}\p{M}])मत(?=$|[^\p{L}\p{M}])/iu.test(
    text.replace(/[’‘]/g, "'"),
  );

export function playableVocabulary(approvals: Decisions = decisions) {
  return Object.values(targets)
    .filter(
      (target) =>
        !target.id.startsWith("phrase/") &&
        !target.id.startsWith("LETTER-") &&
        eligibleForPlayback(target.id, approvals),
    )
    .map(({ id, label }) => ({ id, meaning: label }));
}

/** Validate the entire plan before compiling any part of it to local motion. */
export function compileISLPlan(
  transcript: string,
  raw: unknown,
  edits: SpellingEdits = {},
  approvals: Decisions = decisions,
): TranslationResult {
  const plan = ISLPlanSchema.parse(raw);
  const source = transcript.normalize("NFC");
  let end = 0,
    count = 0;
  for (const clause of plan.clauses) {
    const text = clause.text.normalize("NFC");
    const start = source.indexOf(text, end);
    if (start < 0 || /[^\s.,!?।;:]/u.test(source.slice(end, start)))
      throw new Error("Plan does not cover the transcript");
    end = start + text.length;
    count += clause.units.length;
    if (count > 256) throw new Error("Plan too long");
    for (const unit of clause.units) {
      if (unit.gloss === "$NAME" || unit.gloss === "$UNKNOWN") {
        if (!unit.text || !text.includes(unit.text.normalize("NFC")))
          throw new Error("Ungrounded spelling or omission");
        if (
          unit.gloss === "$NAME" &&
          !/^[\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+){0,3}$/u.test(unit.text)
        )
          throw new Error("Invalid name");
      } else if (
        unit.text !== null ||
        !Object.hasOwn(targets, unit.gloss) ||
        unit.gloss.startsWith("phrase/") ||
        unit.gloss.startsWith("LETTER-") ||
        !eligibleForPlayback(unit.gloss, approvals)
      ) {
        throw new Error("Unplayable gloss in plan");
      }
    }
    // Reject a dropped polarity or explicit question before any track is built.
    const signs = clause.units.map((unit) => unit.gloss);
    const withheld = signs.every((id) => id === "$UNKNOWN");
    if (
      !withheld &&
      (hasNegation(text) || clause.cue === "negative") &&
      !signs.includes("NEG")
    )
      throw new Error("Plan lost negation");
    if (
      !withheld &&
      text.includes("?") &&
      !["wh", "polar"].includes(clause.cue)
    )
      throw new Error("Plan lost question cue");
    if (
      !withheld &&
      clause.cue === "wh" &&
      !signs.some((id) => whSigns.has(id))
    )
      throw new Error("Plan lost question gloss");
  }
  if (/[^\s.,!?।;:]/u.test(source.slice(end)))
    throw new Error("Plan omitted a clause");

  const result: TranslationResult = {
    transcript,
    source: "openai",
    plan,
    gloss: [],
    spellings: [],
    unsupportedText: [],
  };
  let cursor = 0,
    index = 0;
  for (const clause of plan.clauses) {
    for (const unit of clause.units) {
      const slot = index++;
      const spelling = unit.gloss === "$NAME" || unit.gloss === "$UNKNOWN";
      const latin = spelling
        ? (edits[slot] ?? suggestedSpelling(unit.text!))
        : "";
      if (spelling)
        result.spellings!.push({
          index: slot,
          original: unit.text!,
          latin,
          kind: unit.gloss === "$NAME" ? "name" : "term",
        });
      const ids = spelling ? withLetters(["$SPELL"], latin) : [unit.gloss];
      if (
        spelling &&
        ((unit.gloss === "$UNKNOWN" && !Object.hasOwn(edits, slot)) ||
          latin.length > 64 ||
          !/^[A-Z]+(?: [A-Z]+)*$/.test(latin) ||
          !ids.length ||
          ids.some((id) => !eligibleForPlayback(id, approvals)))
      ) {
        result.unsupportedText.push(unit.text!);
        continue;
      }
      const cue = unit.gloss === "NEG" ? "negative" : clause.cue;
      const track = trackFor(ids, cue, spelling ? latin : "");
      result.gloss.push(
        ...track.map((token) => ({ ...token, start: token.start + cursor })),
      );
      cursor +=
        track.reduce((total, token) => total + token.duration, 0) + 0.18;
      if (result.gloss.length > 1024)
        throw new Error("Expanded track too long");
    }
  }
  return result;
}
