import { ASL, L_LOW, RREST, GLOSS, LEXM, SIGNS, compile, signOf } from "./rig";

const ADDITIONAL_SIGNS: Record<string, string> = {
  FEVER: "FLAT FH:th U.B T1",
  ALLERGY: "FIVE NS:th F.M >FIVE Out",
  STOMACH: "FLAT ST:th U.M C",
  "EMPTY-STOMACH": "BENT ST:th F.D Dn",
  "AFTER-FOOD": "FO MO:th U.M T2 | b:FLAT:FM.U",
  TABLET: "NO1 MO:th U.M In",
  ROOM: "FLAT N U.M Out | 2",
  DEPARTMENT: "D N F.M Out | 2",
  MORNING: "FLAT WR U.F Up | b:FLAT:U.B",
  NIGHT: "BENT N F.D Dn | b:FLAT:M.D",
};

const HINGLISH_ALIASES: Record<string, string> = {
  BUKHAR: "FEVER",
  DARD: "PAIN",
  DAWAI: "MEDICINE",
  GOLI: "TABLET",
  PAANI: "WATER",
  SUBAH: "MORNING",
  RAAT: "NIGHT",
  "EMPTY STOMACH": "EMPTY-STOMACH",
  "AFTER FOOD": "AFTER-FOOD",
};

let registered = false;

/** Registers additional vocabulary and existing Hinglish aliases into the sign lexicon. */
export function registerSignLexicon(): void {
  if (registered) return;
  registered = true;
  Object.assign(LEXM, ADDITIONAL_SIGNS);
  Object.assign(GLOSS, HINGLISH_ALIASES);
  const signsMap = SIGNS as unknown as Record<string, unknown>;
  for (const [key, spec] of Object.entries(ADDITIONAL_SIGNS)) {
    signsMap[key] = compile(spec);
  }
}

const lookupSign = signOf as (word: string) => string | undefined;

/** Resolves a gloss or Hinglish alias to its compiled sign key, if available. */
export function resolveSign(gloss: string): string | undefined {
  registerSignLexicon();
  return lookupSign(gloss);
}

// Historical ASL vocabulary utilities, isolated from ISL playback.
type Pose = number[];
/** A unit the engine can play: a lexicon sign, or letters to fingerspell. */
export type Unit = { sign: string } | { spell: string };

/** Letters with motion (J, Z) use several keys; every other letter is one pose held ~0.28 s (~3.5 letters/s). */
const MOVES: Record<string, [string, number][]> = {
  J: [
    ["J", 0.14],
    ["J2", 0.2],
  ],
  Z: [
    ["Z1", 0.09],
    ["Z2", 0.09],
    ["Z3", 0.09],
    ["Z4", 0.16],
  ],
};
const DIGIT_NAMES: Record<string, string> = {
  "0": "ZERO",
  "1": "ONE",
  "2": "TWO",
  "3": "THREE",
  "4": "FOUR",
  "5": "FIVE",
  "6": "SIX",
  "7": "SEVEN",
  "8": "EIGHT",
  "9": "NINE",
};

function spellUnits(text: string): Unit[] {
  return (text.toUpperCase().match(/[A-Z]+|[0-9]/g) ?? []).map((part) => {
    const name = DIGIT_NAMES[part];
    if (!name) return { spell: part };
    const sign = lookupSign(name);
    // Zero has no native pose: explicitly spell ZERO rather than dropping it.
    return sign ? { sign } : { spell: name };
  });
}

/**
 * Gloss -> what to play. "FEVER" -> sign; "EMPTY-STOMACH" -> compound sign if registered, else each part;
 * "FS:RAMESH" or anything unknown -> fingerspelling (never an error). Digits resolve one at a time.
 */
export function unitsFor(gloss: string): Unit[] {
  registerSignLexicon();
  const g = gloss.trim().toUpperCase();
  if (g.startsWith("FS:")) return spellUnits(g.slice(3));
  const whole = lookupSign(g) ?? lookupSign(g.replace(/-/g, " "));
  if (whole) return [{ sign: whole }];
  const parts = g.split(/[-\s]+/).filter(Boolean);
  if (parts.length > 1) return parts.flatMap(unitsFor);
  return spellUnits(g);
}

interface RawKey {
  pose: Pose;
  ease: number;
  hold: number;
}

function rawKeys(unit: Unit): RawKey[] {
  if ("sign" in unit) {
    const ks = (
      SIGNS as unknown as Record<string, [Pose | 0, Pose | 0, number][]>
    )[unit.sign]!;
    return ks.map(([R, L, hold], j) => ({
      pose: [...(R || (RREST as Pose)), ...(L || (L_LOW as Pose))],
      ease: 0.2,
      hold: hold + (j === ks.length - 1 ? 0.12 : 0),
    }));
  }
  return [...unit.spell].flatMap((ch) =>
    (MOVES[ch] ?? [[ch, 0.28]]).map(([key, hold]) => ({
      pose: (ASL as Record<string, Pose>)[key]!,
      ease: 0.17,
      hold,
    })),
  );
}

/** How long a gloss takes at the engine's natural pace (used for previews). */
export function naturalDuration(gloss: string): number {
  return unitsFor(gloss)
    .flatMap(rawKeys)
    .reduce((s, k) => s + k.hold, 0);
}

/** Every word the avatar signs with a real sign, A-Z (anything else is fingerspelled). */
export function knownSigns(): string[] {
  registerSignLexicon();
  return [...new Set([...Object.keys(SIGNS), ...Object.keys(LEXM)])].sort();
}
