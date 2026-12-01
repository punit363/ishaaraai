// Original, provisional motion studies for the linked healthcare dictionary variants.
// Reference stills informed these key poses. The owner reported verification on
// 2026-12-01; exact revisions are recorded in decisions.json. This is not
// independent professional, linguistic or clinical validation.
import { h, pose, up, front, inward, down, left, right } from "./hand-poses";

export const healthcareMotions: Record<string, number[][]> = {
  NURSE: [
    pose(h("flat", -3, 8, 7, right, down)),
    pose(h("pinch", -2, -15, 16, down, front), h("flat", 5, -20, 15, left, up)),
    pose(h("index", -7, -8, 16, up, front)),
  ],
  SURGEON: [
    pose(h("two", -9, -8, 12, up, inward)),
    pose(h("two", -3, -17, 17, down, front), h("flat", 5, -22, 16, left, down)),
    pose(h("two", 3, -17, 17, down, front), h("flat", 5, -22, 16, left, down)),
  ],
  DENTIST: [
    pose(h("index", -3, -5, 9, up, inward)),
    pose(h("index", -1, -5, 9, up, inward)),
    pose(h("index", -8, -10, 15, up, front)),
  ],
  PHARMACIST: [
    pose(
      h("pinch", -3, -13, 17, right, down),
      h("pinch", 3, -13, 17, left, down),
    ),
    pose(
      h("pinch", -6, -16, 17, right, down),
      h("pinch", 6, -16, 17, left, down),
    ),
    pose(
      h("flat", -9, -20, 15, down, right),
      h("flat", 9, -20, 15, down, left),
    ),
  ],
  INTERPRETER: [
    pose(
      h("three", -3, -13, 18, right, front),
      h("three", 3, -13, 18, left, front),
    ),
    pose(
      h("three", -3, -13, 18, right, inward),
      h("three", 3, -13, 18, left, inward),
    ),
    pose(
      h("three", -3, -13, 18, right, front),
      h("three", 3, -13, 18, left, front),
    ),
  ],
  THERAPIST: [
    pose(h("cup", -2, -17, 17, down, inward), h("fist", 5, -19, 15, up, front)),
    pose(h("c", -2, -12, 18, up, front), h("c", 5, -16, 17, up, inward)),
    pose(
      h("flat", -9, -20, 15, down, right),
      h("flat", 9, -20, 15, down, left),
    ),
  ],
  APPOINTMENT: [
    pose(h("index", -6, -9, 17, up, inward), h("flat", 5, -13, 18, up, inward)),
    pose(
      h("index", 2, -9, 18, right, inward),
      h("flat", 5, -13, 18, up, inward),
    ),
  ],
  PRESCRIPTION: [
    pose(
      h("pinch", -3, -10, 18, down, front),
      h("flat", 4, -16, 17, up, inward),
    ),
    pose(
      h("pinch", 1, -13, 18, down, front),
      h("flat", 4, -16, 17, up, inward),
    ),
    pose(
      h("pinch", -2, -16, 18, down, front),
      h("flat", 4, -16, 17, up, inward),
    ),
  ],
  QUEUE: [
    pose(
      h("spread", -1, -14, 18, up, front),
      h("spread", 4, -14, 14, up, front),
    ),
    pose(
      h("spread", -6, -14, 20, up, front),
      h("spread", 9, -14, 12, up, front),
    ),
  ],
  BILL: [
    pose(
      h("pinch", -5, -14, 17, right, front),
      h("pinch", 5, -14, 17, left, front),
    ),
    pose(
      h("pinch", -8, -20, 17, right, front),
      h("pinch", 8, -20, 17, left, front),
    ),
  ],
  RECEIPT: [
    pose(h("pinch", -1, -17, 18, right, up), h("flat", 5, -19, 16, left, up)),
    pose(h("pinch", -10, -17, 18, right, up), h("flat", 5, -19, 16, left, up)),
  ],
  REPORT: [
    pose(h("pinch", -1, -14, 18, down, front), h("flat", 4, -19, 16, left, up)),
    pose(h("index", -2, -8, 13, up, inward), h("flat", 4, -19, 16, left, up)),
    pose(h("spread", -4, -10, 22, front, up), h("flat", 4, -19, 16, left, up)),
  ],
  DOCUMENT: [
    pose(h("flat", -3, -13, 18, right, down), h("flat", 5, -18, 16, left, up)),
    pose(h("flat", 1, -17, 18, right, down), h("flat", 5, -18, 16, left, up)),
    pose(h("flat", -3, -20, 18, right, down), h("flat", 5, -18, 16, left, up)),
  ],
  INSURANCE: [
    pose(h("flat", -5, -10, 16, up, right), h("flat", 5, -10, 16, up, left)),
    pose(h("cup", -2, -15, 17, up, right), h("cup", 2, -15, 17, up, left)),
  ],
  WARD: [
    pose(h("flat", 8, -10, 9, right, inward)),
    pose(
      h("index", -8, -8, 16, up, front),
      h("flat", 5, -17, 11, left, inward),
    ),
    pose(h("flat", -10, -16, 18, front, up)),
  ],
  CLINIC: [
    pose(h("two", -2, -13, 17, right, down), h("two", 2, -13, 17, left, down)),
    pose(
      h("flat", -12, -19, 17, down, right),
      h("flat", 12, -19, 17, down, left),
    ),
  ],
  LAB: [
    pose(
      h("pinch", -6, -12, 18, down, front),
      h("pinch", 5, -19, 17, up, front),
    ),
    pose(
      h("pinch", -2, -16, 18, down, front),
      h("pinch", 5, -19, 17, up, front),
    ),
    pose(h("pinch", -1, -7, 13, up, inward), h("pinch", 2, -7, 13, up, inward)),
  ],
  AMBULANCE: [
    pose(h("fist", -9, -12, 19, up, inward), h("fist", 9, -12, 19, up, inward)),
    pose(
      h("fist", -10, -17, 20, front, down),
      h("fist", 8, -17, 18, front, down),
    ),
    pose(h("flat", -9, -22, 16, front, up), h("flat", 9, -22, 16, front, up)),
  ],
  EMERGENCY: [
    pose(
      h("spread", -8, -5, 17, up, front),
      h("flat", -4, -14, 17, left, down),
    ),
    pose(h("ring", -6, -8, 17, up, front), h("ring", 6, -16, 17, up, front)),
    pose(h("ring", -6, -16, 17, up, front), h("ring", 6, -8, 17, up, front)),
  ],
  ACCIDENT: [
    pose(h("fist", -9, -17, 17, right, up), h("fist", 9, -17, 17, left, up)),
    pose(h("fist", -1, -17, 17, right, up), h("fist", 2, -17, 17, left, up)),
    pose(
      h("fist", -3, -20, 17, right, down),
      h("fist", 4, -14, 17, left, down),
    ),
  ],
  COUGH: [
    pose(h("index", -4, -5, 12, up, inward)),
    pose(h("hook", -4, -6, 15, up, inward)),
    pose(h("index", -4, -5, 12, up, inward)),
  ],
  "COMMON-COLD": [
    pose(h("pinch", -1, -1, 12, up, inward)),
    pose(h("pinch", -2, -5, 16, down, inward)),
    pose(h("pinch", -1, -1, 12, up, inward)),
  ],
  HEADACHE: [
    pose(h("two", -5, 3, 8, up, inward)),
    pose(h("index", -7, 3, 8, up, inward), h("index", 7, 3, 8, up, inward)),
    pose(h("hook", -7, 3, 8, up, inward), h("hook", 7, 3, 8, up, inward)),
  ],
  VOMIT: [
    pose(h("spread", -2, -18, 10, right, inward)),
    pose(h("spread", -1, -8, 12, up, inward)),
    pose(h("spread", -1, -8, 23, front, down)),
  ],
  DIZZY: [
    pose(h("index", -5, 3, 11, up, inward)),
    pose(h("index", -9, 5, 14, up, front)),
    pose(h("index", -7, 0, 14, up, front)),
    pose(h("index", -5, 3, 11, up, inward)),
  ],
  FAINT: [
    pose(h("flat", -1, -13, 15, right, down), h("cup", 3, -22, 15, left, up)),
    pose(h("flat", -1, -22, 15, right, down), h("cup", 3, -22, 15, left, up)),
  ],
  SWELLING: [
    pose(
      h("index", -2, -15, 18, down, front),
      h("index", 2, -15, 18, down, front),
    ),
    pose(h("c", -6, -14, 18, right, front), h("c", 6, -14, 18, left, front)),
  ],
  ALLERGY: [
    pose(h("hook", 4, -17, 16, down, front), h("flat", 6, -21, 15, left, down)),
    pose(
      h("hook", -2, -19, 16, down, front),
      h("flat", 6, -21, 15, left, down),
    ),
    pose(
      h("spread", -2, -12, 17, up, front),
      h("flat", 6, -21, 15, left, down),
    ),
  ],
  WEAK: [
    pose(
      h("spread", -1, -14, 18, down, front),
      h("flat", 3, -20, 17, left, up),
    ),
    pose(h("cup", -1, -18, 18, down, front), h("flat", 3, -20, 17, left, up)),
  ],
  DIARRHEA: [
    pose(
      h("fist", -3, -20, 14, down, front),
      h("flat", 4, -26, 10, left, inward),
    ),
    pose(
      h("spread", -5, -29, 16, down, front),
      h("flat", 4, -26, 10, left, inward),
    ),
    pose(
      h("fist", -3, -20, 14, down, front),
      h("flat", 4, -26, 10, left, inward),
    ),
  ],
  CONSTIPATION: [
    pose(
      h("fist", -2, -19, 17, right, down),
      h("fist", 3, -19, 17, left, down),
    ),
    pose(h("fist", -1, -17, 17, down, front), h("fist", 3, -21, 17, up, front)),
    pose(h("index", -3, -10, 18, up, front)),
  ],
  SNEEZE: [
    pose(h("spread", -2, -1, 13, up, inward)),
    pose(h("cup", -2, -6, 20, front, up)),
  ],
  SWEAT: [
    pose(h("index", -5, 5, 9, right, inward)),
    pose(h("index", -9, 5, 10, right, inward)),
    pose(h("index", -12, 1, 13, down, front)),
  ],
  SYMPTOM: [
    pose(h("two", -1, -15, 18, right, down), h("flat", 4, -13, 17, up, inward)),
    pose(h("index", -4, -8, 14, up, inward)),
    pose(h("index", -7, -5, 18, up, front)),
  ],
  INJURY: [
    pose(h("index", -4, -16, 18, right, down), h("flat", 4, -20, 16, left, up)),
    pose(h("index", 1, -16, 18, down, front), h("flat", 4, -20, 16, left, up)),
    pose(h("index", -6, -12, 17, up, front)),
  ],
  DEHYDRATION: [
    pose(
      h("spread", -10, -9, 11, down, inward),
      h("spread", 10, -9, 11, down, inward),
    ),
    pose(
      h("spread", -10, -18, 12, down, inward),
      h("spread", 10, -18, 12, down, inward),
    ),
    pose(
      h("flat", -9, -22, 17, front, up),
      h("flat", 8, -17, 13, left, inward),
    ),
  ],
  BREATHE: [
    pose(h("flat", -2, -13, 10, right, up)),
    pose(h("flat", -2, -9, 15, right, up)),
    pose(h("flat", -2, -13, 10, right, up)),
  ],
  CHEST: [
    pose(h("flat", -3, -15, 13, right, inward)),
    pose(h("flat", -3, -15, 9, right, inward)),
  ],
  HEART: [
    pose(h("two", -3, -8, 15, up, inward)),
    pose(h("two", 5, -15, 10, up, inward)),
  ],
  HEAD: [
    pose(h("flat", -9, 13, 8, up, right)),
    pose(h("flat", -2, 10, 7, right, down)),
  ],
  EYE: [
    pose(h("index", -8, 1, 13, up, inward)),
    pose(h("index", -4, 1, 11, up, inward)),
  ],
  EAR: [
    pose(h("index", -11, -1, 10, up, inward)),
    pose(h("index", -8, -1, 6, up, inward)),
  ],
  NOSE: [
    pose(h("index", -3, 0, 16, up, inward)),
    pose(h("index", -1, -1, 12, up, inward)),
  ],
  MOUTH: [
    pose(h("index", -3, -7, 16, up, inward)),
    pose(h("index", -1, -5, 12, up, inward)),
    pose(h("index", 2, -5, 12, up, inward)),
  ],
  TOOTH: [
    pose(h("index", -2, -5, 12, up, inward)),
    pose(h("index", 1, -5, 12, up, inward)),
    pose(
      h("index", -2, -13, 18, right, front),
      h("index", 3, -13, 18, left, front),
    ),
  ],
  THROAT: [
    pose(h("index", -1, -13, 11, up, inward)),
    pose(h("index", -1, -8, 10, up, inward)),
  ],
  NECK: [
    pose(h("flat", -4, -10, 12, right, inward)),
    pose(h("flat", -1, -10, 9, right, inward)),
  ],
  SHOULDER: [
    pose(h("flat", -13, -8, 12, right, down)),
    pose(h("flat", -13, -8, 6, right, down)),
  ],
  ARM: [
    pose(
      h("flat", 10, -10, 11, right, inward),
      h("flat", 13, -22, 15, down, front),
    ),
    pose(
      h("flat", 12, -19, 15, right, inward),
      h("flat", 13, -22, 15, down, front),
    ),
  ],
  ELBOW: [
    pose(h("flat", 6, -18, 14, right, up), h("fist", 10, -9, 17, up, inward)),
    pose(h("flat", 8, -21, 14, right, up), h("fist", 10, -9, 17, up, inward)),
  ],
  HAND: [
    pose(h("flat", -1, -21, 17, right, up), h("flat", 6, -13, 18, up, front)),
    pose(h("flat", 3, -18, 17, right, up), h("flat", 6, -13, 18, up, front)),
  ],
  SKIN: [
    pose(
      h("pinch", -2, -10, 16, right, inward),
      h("pinch", 3, -10, 16, left, inward),
    ),
    pose(
      h("pinch", 3, -18, 17, down, front),
      h("flat", 6, -21, 16, left, down),
    ),
    pose(
      h("pinch", -1, -18, 20, down, front),
      h("flat", 6, -21, 16, left, down),
    ),
  ],
  BONE: [
    pose(h("index", -1, -5, 12, up, inward)),
    pose(
      h("index", 2, -17, 17, down, front),
      h("fist", 7, -20, 15, left, down),
    ),
    pose(
      h("index", 6, -17, 17, down, front),
      h("fist", 7, -20, 15, left, down),
    ),
  ],
  BLOOD: [
    pose(
      h("spread", -2, -15, 17, right, down),
      h("flat", 5, -20, 16, left, up),
    ),
    pose(
      h("spread", -2, -21, 17, down, front),
      h("flat", 5, -20, 16, left, up),
    ),
  ],
  URINE: [
    pose(h("ring", -6, -15, 17, front, up)),
    pose(h("ring", -6, -21, 19, front, up)),
  ],
  KIDNEY: [
    pose(
      h("index", -11, -25, 8, down, inward),
      h("index", 11, -25, 8, down, inward),
    ),
    pose(
      h("index", -11, -25, 11, down, inward),
      h("index", 11, -25, 11, down, inward),
    ),
    pose(
      h("index", -1, -13, 17, right, front),
      h("index", 3, -13, 17, left, front),
    ),
  ],
  LIVER: [
    pose(h("index", -1, -5, 13, up, inward)),
    pose(h("index", -7, -23, 9, down, inward)),
    pose(h("index", -3, -23, 9, down, inward)),
  ],
  LUNG: [
    pose(h("index", -2, -16, 10, down, inward)),
    pose(
      h("spread", -7, -13, 13, up, inward),
      h("spread", 7, -13, 13, up, inward),
    ),
    pose(
      h("spread", -9, -17, 15, up, inward),
      h("spread", 9, -17, 15, up, inward),
    ),
  ],
  BRAIN: [
    pose(h("spread", -4, 10, 7, right, down)),
    pose(h("c", -4, -8, 18, up, front), h("c", 4, -8, 18, up, front)),
    pose(h("index", -5, -12, 18, up, front)),
  ],
  DIABETES: [
    pose(h("ring", -4, -13, 17, up, front), h("ring", 4, -13, 17, up, front)),
    pose(
      h("ring", -4, -16, 17, down, front),
      h("ring", 4, -16, 17, down, front),
    ),
  ],
  ASTHMA: [
    pose(
      h("spread", -4, -14, 10, up, inward),
      h("spread", 4, -14, 10, up, inward),
    ),
    pose(
      h("spread", -5, -17, 12, down, inward),
      h("spread", 5, -17, 12, down, inward),
    ),
    pose(
      h("spread", -4, -14, 10, up, inward),
      h("spread", 4, -14, 10, up, inward),
    ),
  ],
  CANCER: [
    pose(h("index", -5, -8, 16, up, front)),
    pose(h("hook", -5, -8, 16, up, front)),
    pose(h("index", -5, -8, 16, up, front)),
  ],
  INFECTION: [
    pose(
      h("spread", -1, -14, 18, down, front),
      h("flat", 4, -19, 16, left, down),
    ),
    pose(h("hook", 1, -17, 18, down, front), h("flat", 4, -19, 16, left, down)),
    pose(
      h("spread", 2, -18, 18, down, front),
      h("flat", 4, -19, 16, left, down),
    ),
  ],
  WOUND: [
    pose(
      h("two", -2, -13, 17, right, front),
      h("two", 2, -13, 17, left, front),
    ),
    pose(
      h("index", 8, -10, 12, down, inward),
      h("flat", 12, -23, 14, down, front),
    ),
    pose(h("c", 2, -18, 17, right, front), h("c", 6, -18, 17, left, front)),
  ],
  BURN: [
    pose(h("spread", -5, -15, 18, up, front), h("flat", 5, -21, 16, left, up)),
    pose(h("cup", -4, -18, 18, up, front), h("flat", 5, -21, 16, left, up)),
    pose(h("spread", -5, -13, 19, up, front), h("flat", 5, -21, 16, left, up)),
  ],
  PREGNANCY: [
    pose(h("two", -7, -14, 18, up, front)),
    pose(
      h("cup", -3, -24, 15, right, inward),
      h("cup", 3, -24, 15, left, inward),
    ),
    pose(
      h("cup", -3, -26, 18, right, inward),
      h("cup", 3, -26, 18, left, inward),
    ),
  ],
  MENSTRUATION: [
    pose(h("two", -1, -14, 18, right, down), h("index", 4, -18, 17, up, front)),
    pose(h("c", -5, -12, 18, right, front), h("c", 5, -19, 17, left, front)),
  ],
  DENGUE: [
    pose(h("pinch", -3, -8, 16, up, front)),
    pose(
      h("pinch", 2, -16, 17, down, front),
      h("flat", 6, -20, 15, left, down),
    ),
    pose(
      h("spread", 2, -16, 17, down, front),
      h("flat", 6, -20, 15, left, down),
    ),
  ],
  TUBERCULOSIS: [
    pose(h("index", -2, -5, 14, up, inward)),
    pose(h("hook", -3, -7, 17, up, inward)),
    pose(
      h("spread", -4, 4, 11, up, inward),
      h("spread", 4, -15, 10, up, inward),
    ),
  ],
  JAUNDICE: [
    pose(
      h("spread", -4, -17, 10, down, inward),
      h("spread", 4, -17, 10, down, inward),
    ),
    pose(
      h("spread", -7, -24, 11, down, inward),
      h("spread", 7, -24, 11, down, inward),
    ),
  ],
  FLU: [
    pose(
      h("spread", -4, 4, 11, up, inward),
      h("spread", 4, -18, 10, up, inward),
    ),
    pose(
      h("flat", 9, -10, 11, right, inward),
      h("flat", 12, -23, 13, down, front),
    ),
    pose(h("flat", -1, -2, 14, right, inward)),
  ],
  "CHRONIC-ILLNESS": [
    pose(
      h("flat", -2, -13, 18, right, down),
      h("flat", 4, -16, 17, left, down),
    ),
    pose(
      h("flat", -11, -13, 18, right, down),
      h("flat", 4, -16, 17, left, down),
    ),
    pose(
      h("spread", -4, 4, 11, up, inward),
      h("spread", 4, -15, 10, up, inward),
    ),
  ],
  INJECTION: [
    pose(
      h("pinch", 6, -12, 15, right, inward),
      h("flat", 11, -24, 13, down, front),
    ),
    pose(
      h("pinch", 9, -12, 11, right, inward),
      h("flat", 11, -24, 13, down, front),
    ),
    pose(
      h("thumb", 8, -12, 11, right, inward),
      h("flat", 11, -24, 13, down, front),
    ),
  ],
  TABLET: [
    pose(h("pinch", -5, -7, 17, up, front)),
    pose(h("pinch", -2, -5, 13, up, inward)),
  ],
  SYRUP: [
    pose(h("c", -4, -12, 18, down, front), h("cup", 4, -20, 16, left, up)),
    pose(h("c", -1, -15, 18, right, down), h("cup", 4, -20, 16, left, up)),
    pose(h("pinch", -2, -6, 13, up, inward)),
  ],
  BANDAGE: [
    pose(
      h("flat", 3, -13, 18, down, front),
      h("flat", 6, -18, 17, left, inward),
    ),
    pose(
      h("flat", 3, -19, 18, down, front),
      h("flat", 6, -18, 17, left, inward),
    ),
    pose(h("index", -8, -11, 18, up, front), h("index", 8, -11, 18, up, front)),
  ],
  DRESSING: [
    pose(
      h("flat", -2, -12, 18, right, down),
      h("flat", 5, -20, 16, left, down),
    ),
    pose(h("flat", 2, -16, 18, right, down), h("flat", 5, -20, 16, left, down)),
    pose(
      h("flat", -2, -20, 18, right, down),
      h("flat", 5, -20, 16, left, down),
    ),
  ],
  ANTISEPTIC: [
    pose(
      h("pinch", -2, -14, 18, down, front),
      h("flat", 5, -20, 16, left, down),
    ),
    pose(
      h("pinch", 3, -15, 18, down, front),
      h("flat", 5, -20, 16, left, down),
    ),
    pose(
      h("flat", -1, -18, 18, right, down),
      h("flat", 5, -20, 16, left, down),
    ),
  ],
  VACCINE: [
    pose(h("pinch", 8, -11, 11, right, inward)),
    pose(h("spread", -2, -13, 19, right, down), h("c", 5, -20, 17, up, front)),
    pose(h("index", -7, -9, 18, up, front)),
  ],
  VACCINATION: [
    pose(h("flat", -1, -14, 18, right, down), h("flat", 2, -18, 17, left, up)),
    pose(h("flat", 2, -18, 18, right, down), h("flat", 2, -18, 17, left, up)),
    pose(h("index", -3, -9, 17, up, front), h("index", 3, -9, 17, up, front)),
  ],
  THERMOMETER: [
    pose(h("index", -4, -4, 16, right, inward)),
    pose(h("index", -1, -4, 12, right, inward)),
  ],
  TEMPERATURE: [
    pose(
      h("index", -10, -13, 18, up, front),
      h("index", 10, -13, 18, up, front),
    ),
    pose(
      h("index", -1, -15, 19, down, front),
      h("index", 4, -18, 17, up, front),
    ),
    pose(h("index", -1, -8, 19, up, front), h("index", 4, -18, 17, up, front)),
  ],
  "BLOOD-PRESSURE": [
    pose(
      h("pinch", -3, -9, 17, right, front),
      h("index", 3, -13, 17, up, front),
    ),
    pose(
      h("pinch", -1, -14, 17, down, front),
      h("index", 3, -13, 17, up, front),
    ),
    pose(h("cup", 2, -19, 17, down, front), h("fist", 6, -21, 16, left, down)),
  ],
  MASK: [
    pose(h("spread", -8, -5, 16, up, front), h("spread", 8, -5, 16, up, front)),
    pose(
      h("spread", -5, -5, 12, up, inward),
      h("spread", 5, -5, 12, up, inward),
    ),
    pose(h("pinch", -8, -2, 9, up, inward), h("pinch", 8, -2, 9, up, inward)),
  ],
  STETHOSCOPE: [
    pose(h("pinch", -8, -1, 8, up, inward), h("pinch", 8, -1, 8, up, inward)),
    pose(
      h("pinch", -2, -15, 11, right, inward),
      h("pinch", 8, -1, 8, up, inward),
    ),
  ],
  SAMPLE: [
    pose(
      h("pinch", -3, -13, 19, right, down),
      h("flat", 4, -17, 16, left, down),
    ),
    pose(h("pinch", -8, -15, 21, front, up), h("flat", 4, -17, 16, left, down)),
    pose(
      h("spread", -6, -13, 20, up, front),
      h("spread", 6, -13, 20, up, front),
    ),
  ],
  PULSE: [
    pose(h("two", 1, -16, 18, down, front), h("fist", 7, -20, 17, left, up)),
    pose(h("two", 2, -18, 18, down, front), h("fist", 7, -20, 17, left, up)),
    pose(h("two", 1, -16, 18, down, front), h("fist", 7, -20, 17, left, up)),
  ],
  "X-RAY": [
    pose(h("index", -8, -13, 16, right, front)),
    pose(h("index", 2, -13, 16, right, front)),
    pose(h("index", -8, -20, 16, right, front)),
  ],
  "WASH-HANDS": [
    pose(h("flat", -1, -14, 18, right, down), h("flat", 2, -18, 17, left, up)),
    pose(h("flat", 2, -18, 18, right, down), h("flat", -1, -14, 17, left, up)),
    pose(h("flat", -1, -14, 18, right, down), h("flat", 2, -18, 17, left, up)),
  ],
  SOAP: [
    pose(h("fist", -1, -15, 18, right, down), h("fist", 3, -19, 17, left, up)),
    pose(h("fist", 2, -18, 18, right, down), h("fist", 0, -15, 17, left, up)),
  ],
  REST: [
    pose(h("fist", -7, -8, 13, up, inward), h("fist", 7, -8, 13, up, inward)),
    pose(
      h("spread", -9, -20, 12, down, inward),
      h("spread", 9, -20, 12, down, inward),
    ),
  ],
  EXERCISE: [
    pose(h("fist", -9, -8, 15, up, inward), h("fist", 9, -8, 15, up, inward)),
    pose(h("fist", -9, -18, 15, up, inward), h("fist", 9, -18, 15, up, inward)),
    pose(h("fist", -9, -8, 15, up, inward), h("fist", 9, -8, 15, up, inward)),
  ],
  "SWALLOW-FOOD": [
    pose(h("pinch", -1, -5, 13, up, inward)),
    pose(h("flat", -1, -12, 11, down, inward)),
    pose(h("flat", -1, -20, 10, down, inward)),
  ],
  "SWALLOW-LIQUID": [
    pose(h("flat", -1, -8, 11, right, inward)),
    pose(h("flat", -1, -12, 10, right, inward)),
    pose(h("flat", -1, -17, 10, right, inward)),
  ],
  CHEW: [
    pose(h("pinch", -1, -5, 12, up, inward)),
    pose(h("cup", -1, -6, 13, up, inward)),
    pose(h("pinch", -1, -5, 12, up, inward)),
  ],
  CONTINUE: [
    pose(h("flat", -1, -12, 18, right, down), h("flat", 4, -18, 17, left, up)),
    pose(h("flat", -1, -12, 25, right, down), h("flat", 4, -18, 17, left, up)),
  ],
  DANGER: [
    pose(h("two", -4, -11, 19, up, front), h("two", 4, -11, 19, up, front)),
    pose(h("two", 1, -11, 19, up, front), h("two", -1, -11, 19, up, front)),
    pose(h("two", -4, -11, 19, up, front), h("two", 4, -11, 19, up, front)),
  ],
  GLOVES: [
    pose(h("pinch", 3, -20, 18, right, up), h("spread", 6, -11, 19, up, front)),
    pose(h("pinch", 3, -16, 18, right, up), h("spread", 6, -11, 19, up, front)),
    pose(
      h("spread", -6, -11, 19, up, front),
      h("pinch", -3, -20, 18, left, up),
    ),
  ],
  WEAR: [
    pose(
      h("pinch", -11, -24, 11, up, inward),
      h("pinch", 11, -24, 11, up, inward),
    ),
    pose(
      h("pinch", -11, -14, 11, up, inward),
      h("pinch", 11, -14, 11, up, inward),
    ),
  ],
  CHECK: [
    pose(h("two", -4, -13, 18, up, inward), h("two", 4, -13, 18, up, inward)),
    pose(h("two", -4, -18, 21, front, up), h("two", 4, -18, 21, front, up)),
  ],
  CONSENT: [
    pose(h("index", -5, 3, 10, up, inward), h("index", 5, -15, 18, up, front)),
    pose(
      h("index", -1, -12, 19, right, front),
      h("index", 3, -12, 19, left, front),
    ),
  ],
  CHANGE: [
    pose(h("fist", -2, -14, 19, right, down), h("fist", 2, -18, 19, left, up)),
    pose(h("fist", -2, -18, 19, right, up), h("fist", 2, -14, 19, left, down)),
  ],
  RETURN: [
    pose(h("index", -8, -12, 23, front, down)),
    pose(h("index", -5, -15, 15, inward, down)),
  ],
  DAILY: [
    pose(h("index", -6, -9, 14, up, inward)),
    pose(h("index", -10, -13, 16, up, front)),
    pose(h("index", -6, -9, 14, up, inward)),
  ],
  ADDRESS: [
    pose(h("flat", -1, -14, 19, up, right), h("flat", 3, -17, 18, up, left)),
    pose(h("flat", -1, -18, 19, up, right), h("flat", 3, -13, 18, up, left)),
  ],
  DATE: [
    pose(h("three", -5, -5, 16, up, inward)),
    pose(h("three", -5, -10, 19, up, front)),
  ],
  SIGNATURE: [
    pose(h("pinch", -2, -14, 19, down, front), h("flat", 5, -19, 17, left, up)),
    pose(h("pinch", 1, -15, 19, down, front), h("flat", 5, -19, 17, left, up)),
    pose(h("pinch", -1, -17, 19, down, front), h("flat", 5, -19, 17, left, up)),
  ],
  HEALTH: [
    pose(h("flat", -8, -28, 10, up, inward), h("flat", 8, -28, 10, up, inward)),
    pose(h("flat", -6, -18, 11, up, inward), h("flat", 6, -18, 11, up, inward)),
  ],
  DIET: [
    pose(h("flat", -9, -12, 18, up, right), h("flat", 9, -12, 18, up, left)),
    pose(h("pinch", -1, -5, 13, up, inward)),
    pose(h("flat", -7, -14, 18, up, right), h("flat", 7, -14, 18, up, left)),
  ],
  HYGIENE: [
    pose(h("ring", -8, -13, 18, up, front), h("ring", 8, -13, 18, up, front)),
    pose(h("ring", -12, -17, 18, up, front), h("ring", 12, -17, 18, up, front)),
  ],
  WHEELCHAIR: [
    pose(
      h("fist", -14, -19, 14, front, down),
      h("fist", 14, -19, 14, front, down),
    ),
    pose(
      h("fist", -14, -23, 18, front, down),
      h("fist", 14, -23, 18, front, down),
    ),
    pose(
      h("fist", -14, -19, 14, front, down),
      h("fist", 14, -19, 14, front, down),
    ),
  ],
  STRETCHER: [
    pose(h("two", -2, -8, 16, up, front)),
    pose(h("two", -2, -17, 18, down, front), h("cup", 4, -23, 17, left, up)),
    pose(h("flat", -10, -22, 19, front, up), h("flat", 10, -22, 19, front, up)),
  ],
  "FIRST-AID": [
    pose(h("flat", -1, -14, 18, right, down), h("flat", 2, -20, 17, left, up)),
    pose(h("flat", 2, -18, 18, right, down), h("flat", -1, -15, 17, left, up)),
    pose(h("index", -3, -10, 19, up, front), h("index", 3, -10, 19, up, front)),
  ],
  AFRAID: [
    pose(h("spread", -2, -14, 12, up, inward)),
    pose(h("cup", -2, -16, 12, up, inward)),
    pose(h("spread", -2, -14, 12, up, inward)),
  ],
  ANXIOUS: [
    pose(
      h("spread", -3, 0, 13, up, inward),
      h("spread", 3, -23, 11, down, inward),
    ),
    pose(
      h("spread", -3, -5, 13, down, inward),
      h("spread", 3, -18, 11, up, inward),
    ),
  ],
  IMPROVE: [
    pose(h("two", -1, -17, 18, up, front), h("flat", 4, -13, 17, up, inward)),
    pose(h("two", -1, -9, 18, up, front), h("flat", 4, -13, 17, up, inward)),
  ],
  WEIGHT: [
    pose(h("flat", -9, -18, 18, front, up), h("flat", 9, -18, 18, front, up)),
    pose(h("flat", -9, -15, 18, front, up), h("flat", 9, -21, 18, front, up)),
    pose(h("flat", -9, -21, 18, front, up), h("flat", 9, -15, 18, front, up)),
  ],
  HEIGHT: [
    pose(h("ring", -6, -11, 18, up, front), h("flat", 4, -23, 16, left, up)),
    pose(h("ring", -6, 4, 18, up, front), h("flat", 4, -23, 16, left, up)),
  ],
  "BED-REST": [
    pose(h("spread", -3, 4, 11, up, inward), h("flat", 5, -18, 15, left, down)),
    pose(h("two", -3, -13, 18, front, up), h("flat", 5, -23, 15, left, up)),
    pose(h("two", -3, -18, 18, front, up), h("flat", 5, -23, 15, left, up)),
  ],
};
