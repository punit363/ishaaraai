import { GLOSS, LEXM, SIGNS, compile, signOf } from "./rig";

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
