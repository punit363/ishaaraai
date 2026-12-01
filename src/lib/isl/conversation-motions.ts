// Original motion studies of the dictionary variants recorded in conversation.ts.
// Playback eligibility and owner verification are recorded per revision in decisions.json.
import { h, pose, up, front, inward, down, left, right } from "./hand-poses";
import { healthcareMotions } from "./healthcare-motions";

export const conversationMotions: Record<string, number[][]> = {
  ...healthcareMotions,
  COMPANY: [
    pose(h("c", -8, -16, 16, up, right), h("c", 10, 2, 16, up, left)),
    pose(h("c", -10, -2, 16, up, right), h("c", 8, -15, 16, up, left)),
    pose(h("c", -8, -16, 16, up, right), h("c", 10, 2, 16, up, left)),
  ],
  WHO: [
    pose(h("cup", -7, -17, 15, front, up)),
    pose(h("spread", -6, -13, 17, front, up)),
  ],
  WHERE: [
    pose(h("index", -8, -5, 11, up, inward)),
    pose(h("spread", -7, -15, 17, front, up)),
    pose(h("spread", -12, -15, 17, front, up)),
  ],
  WHY: [
    pose(h("cup", -8, -15, 14, front, up)),
    pose(h("spread", -6, -12, 17, front, up)),
  ],
  WHICH: [
    pose(h("index", -5, -12, 15, up, front)),
    pose(h("index", -8, -12, 15, up, right)),
    pose(h("index", -4, -12, 15, up, left)),
  ],
  "HOW-MANY": [
    pose(h("pinch", -5, -11, 15, up, inward)),
    pose(h("spread", -5, -9, 16, up, front)),
  ],
  "HOW-MUCH": [
    pose(h("pinch", -7, -16, 16, front, up), h("cup", 7, -18, 14, front, up)),
    pose(h("spread", -10, -14, 16, front, up), h("cup", 7, -18, 14, front, up)),
  ],
  WE: [
    pose(
      h("index", -7, -17, 10, front, down),
      h("index", 7, -17, 10, front, down),
    ),
    pose(
      h("index", -1, -15, 12, up, inward),
      h("index", 1, -15, 12, up, inward),
    ),
  ],
  THEY: [
    pose(h("index", -3, -14, 15, [0.7, 0, 0.7], down)),
    pose(h("index", 10, -13, 18, [0.8, 0, 0.6], down)),
  ],
  HE: [
    pose(h("thumb", -7, -5, 10, up, inward)),
    pose(h("index", -11, -12, 17, left, down)),
  ],
  SHE: [
    pose(h("index", -8, -9, 13, [-0.7, 0.5, 0.2], down)),
    pose(h("index", -12, -8, 17, [-0.7, 0.5, 0.2], down)),
  ],
  HERE: [
    pose(
      h("flat", -8, -21, 15, down, right),
      h("flat", 8, -21, 15, down, left),
    ),
    pose(
      h("flat", -8, -24, 15, down, right),
      h("flat", 8, -24, 15, down, left),
    ),
  ],
  THERE: [
    pose(h("index", -8, -13, 15, front, down)),
    pose(h("index", -16, -4, 21, [-0.6, 0.4, 0.7], down)),
  ],
  THIS: [
    pose(h("index", -6, -17, 15, down, front)),
    pose(h("index", -6, -20, 16, down, front)),
  ],
  THAT: [
    pose(h("index", -7, -13, 14, front, down)),
    pose(h("index", -7, -14, 23, front, down)),
  ],
  HAVE: [
    pose(h("spread", -8, -15, 14), h("spread", 8, -15, 14)),
    pose(
      h("spread", -8, -21, 13, front, up),
      h("spread", 8, -21, 13, front, up),
    ),
  ],
  CAN: [
    pose(
      h("fist", -8, -14, 15, front, down),
      h("fist", 8, -14, 15, front, down),
    ),
    pose(
      h("fist", -8, -20, 15, front, down),
      h("fist", 8, -20, 15, front, down),
    ),
  ],
  KNOW: [
    pose(h("flat", -8, 1, 12, up, inward)),
    pose(h("flat", -7, 1, 9, up, inward)),
  ],
  UNDERSTAND: [pose(h("index", -9, -5, 12)), pose(h("index", -8, 1, 11))],
  REMEMBER: [
    pose(h("cup", -8, 1, 11, up, inward)),
    pose(h("pinch", -7, 1, 10, up, inward)),
  ],
  FORGET: [
    pose(h("flat", -6, 2, 9, right, inward)),
    pose(h("spread", -16, 2, 15, left, front)),
  ],
  LIKE: [
    pose(h("ring", -5, -18, 11, up, inward)),
    pose(h("ring", -4, -16, 14, up, front)),
  ],
  LOVE: [
    pose(
      h("flat", -3, -18, 10, right, inward),
      h("flat", 3, -22, 10, left, inward),
    ),
    pose(
      h("flat", 5, -19, 8, right, inward),
      h("flat", -5, -20, 9, left, inward),
    ),
  ],
  NEED: [
    pose(
      h("index", -7, -16, 16, front, down),
      h("index", 7, -16, 16, front, down),
    ),
    pose(
      h("hook", -7, -20, 16, down, inward),
      h("hook", 7, -20, 16, down, inward),
    ),
  ],
  GIVE: [
    pose(h("pinch", -6, -18, 12, front, up)),
    pose(h("pinch", -6, -15, 23, front, up)),
  ],
  GET: [
    pose(
      h("spread", -8, -18, 22, front, up),
      h("spread", 8, -18, 22, front, up),
    ),
    pose(h("cup", -3, -17, 12, front, up), h("cup", 3, -17, 12, front, up)),
  ],
  ASK: [
    pose(h("index", -4, -5, 10, up, inward)),
    pose(h("index", -4, -10, 20, front, down)),
  ],
  TELL: [
    pose(h("index", -3, -5, 10, up, inward)),
    pose(h("index", -8, -10, 21, front, up)),
  ],
  SPEAK: [
    pose(h("index", -3, -5, 10, up, inward)),
    pose(h("index", -5, -6, 14, up, inward)),
    pose(h("index", -3, -5, 10, up, inward)),
  ],
  LISTEN: [
    pose(h("cup", -12, 0, 10, up, inward)),
    pose(h("cup", -12, 0, 13, up, inward)),
  ],
  SEE: [pose(h("two", -7, -12, 15)), pose(h("two", -7, -10, 17))],
  LOOK: [
    pose(h("two", -5, -2, 11, up, inward)),
    pose(h("two", -5, -9, 22, front, down)),
  ],
  READ: [
    pose(h("two", -7, -16, 17, front, down), h("flat", 6, -19, 15, up, inward)),
    pose(h("two", -2, -18, 17, front, down), h("flat", 6, -19, 15, up, inward)),
    pose(h("two", -7, -20, 17, front, down), h("flat", 6, -19, 15, up, inward)),
  ],
  WRITE: [
    pose(h("pinch", -4, -17, 16, right, down), h("flat", 7, -20, 15, left, up)),
    pose(h("pinch", 1, -17, 16, right, down), h("flat", 7, -20, 15, left, up)),
    pose(h("pinch", -3, -20, 16, right, down), h("flat", 7, -20, 15, left, up)),
  ],
  LEARN: [
    pose(h("pinch", -8, -2, 11, up, inward)),
    pose(h("pinch", -7, 1, 10, up, inward)),
  ],
  TEACH: [
    pose(h("flat", -6, -16, 16, right, up), h("flat", 6, -22, 14, left, up)),
    pose(h("flat", -6, -22, 14, right, up), h("flat", 6, -16, 16, left, up)),
  ],
  WORK: [
    pose(h("index", -7, -17, 15)),
    pose(h("hook", -7, -19, 15)),
    pose(h("index", -7, -17, 15)),
  ],
  PLAY: [
    pose(
      h("spread", -8, -16, 14, up, inward),
      h("spread", 8, -16, 14, up, inward),
    ),
    pose(
      h("spread", -12, -16, 17, up, front),
      h("spread", 12, -16, 17, up, front),
    ),
  ],
  LIVE: [
    pose(
      h("angle", -8, -23, 10, up, inward),
      h("angle", 8, -23, 10, up, inward),
    ),
    pose(
      h("angle", -5, -17, 10, down, inward),
      h("angle", 5, -17, 10, down, inward),
    ),
  ],
  SLEEP: [
    pose(
      h("flat", -5, -6, 13, [0.4, 0.8, 0], inward),
      h("flat", -2, -7, 13, [0.4, 0.8, 0], inward),
    ),
    pose(
      h("flat", -7, -7, 10, [0.4, 0.8, 0], inward),
      h("flat", -4, -8, 10, [0.4, 0.8, 0], inward),
    ),
  ],
  WAKE: [
    pose(h("fist", -6, -2, 11, up, inward), h("fist", 6, -2, 11, up, inward)),
    pose(h("fist", -15, 6, 14), h("fist", 15, 6, 14)),
  ],
  SIT: [
    pose(h("fist", -10, -8, 12), h("fist", 10, -8, 12)),
    pose(h("fist", -10, -13, 12), h("fist", 10, -13, 12)),
  ],
  STAND: [
    pose(h("two", -3, -16, 16, down, front), h("flat", 5, -22, 14, left, up)),
    pose(h("two", -3, -19, 16, down, front), h("flat", 5, -22, 14, left, up)),
  ],
  WALK: [
    pose(h("two", -5, -17, 17, down, front), h("flat", 6, -22, 14, left, up)),
    pose(h("two", -1, -19, 17, down, front), h("flat", 6, -22, 14, left, up)),
    pose(h("two", 3, -17, 17, down, front), h("flat", 6, -22, 14, left, up)),
  ],
  RUN: [
    pose(h("fist", -9, -16, 16), h("fist", 9, -24, 13)),
    pose(h("fist", -9, -24, 13), h("fist", 9, -16, 16)),
    pose(h("fist", -9, -16, 16), h("fist", 9, -24, 13)),
  ],
  WAIT: [pose(h("flat", -7, -17, 15)), pose(h("flat", -7, -13, 18))],
  HELP: [
    pose(h("flat", -3, -18, 15, up, right), h("flat", 4, -19, 14, up, left)),
    pose(h("flat", -3, -13, 18, up, right), h("flat", 4, -14, 17, up, left)),
  ],
  START: [
    pose(h("flat", -7, -18, 15, front, up), h("flat", 7, -18, 15, front, up)),
    pose(h("flat", -7, -14, 17, front, up), h("flat", 7, -14, 17, front, up)),
  ],
  FINISH: [
    pose(h("flat", -3, -18, 15, right, down), h("flat", 5, -21, 14, left, up)),
    pose(h("flat", 2, -20, 15, right, down), h("flat", 5, -21, 14, left, up)),
  ],
  AGAIN: [
    pose(h("two", -7, -11, 16)),
    pose(h("two", -7, -17, 17, front, down)),
    pose(h("two", -7, -11, 16)),
  ],
  MORE: [
    pose(h("cup", -8, -17, 15, up, right)),
    pose(h("cup", -8, -10, 15, up, right)),
  ],
  LESS: [
    pose(h("cup", -8, -11, 15, up, right)),
    pose(h("pinch", -8, -16, 15, up, right)),
  ],
  ALL: [
    pose(h("index", -14, -15, 17, front, down)),
    pose(h("index", 0, -15, 19, front, down)),
    pose(h("index", 12, -15, 17, right, down)),
  ],
  SOME: [
    pose(h("pinch", -7, -16, 15, up, inward)),
    pose(h("pinch", -5, -13, 17, up, inward)),
  ],
  SAME: [
    pose(h("index", -8, -16, 14, right, down)),
    pose(h("index", 3, -16, 14, right, down)),
  ],
  DIFFERENT: [
    pose(h("index", -2, -17, 16, up, front), h("index", 2, -17, 16, up, front)),
    pose(
      h("index", -11, -15, 16, up, front),
      h("index", 11, -15, 16, up, front),
    ),
  ],
  CORRECT: [
    pose(h("index", -6, -14, 16)),
    pose(h("index", -6, -17, 16, front, down)),
  ],
  WRONG: [
    pose(h("index", -4, -7, 11, up, inward)),
    pose(h("index", -3, -6, 9, up, inward)),
  ],
  BIG: [
    pose(h("cup", -6, -8, 13), h("cup", 6, -8, 13)),
    pose(h("spread", -18, -6, 15), h("spread", 18, -6, 15)),
  ],
  SMALL: [
    pose(h("flat", -7, -18, 15, up, right), h("flat", 7, -18, 15, up, left)),
    pose(h("flat", -2, -18, 15, up, right), h("flat", 2, -18, 15, up, left)),
  ],
  FAST: [
    pose(h("two", -8, -17, 14, up, right)),
    pose(h("hook", -8, -12, 18, up, right)),
    pose(h("two", -8, -17, 14, up, right)),
  ],
  SLOW: [
    pose(h("flat", -5, -17, 16, right, down), h("flat", 5, -20, 14, left, up)),
    pose(h("flat", 2, -18, 16, right, down), h("flat", 5, -20, 14, left, up)),
    pose(h("flat", 6, -18, 16, right, down), h("flat", 5, -20, 14, left, up)),
  ],
  HOT: [
    pose(h("ring", -5, -7, 11, up, inward)),
    pose(h("spread", -8, -14, 18, up, front)),
  ],
  COLD: [
    pose(h("fist", -7, -14, 11, up, inward), h("fist", 7, -14, 11, up, inward)),
    pose(h("fist", -7, -16, 11, up, inward), h("fist", 7, -16, 11, up, inward)),
    pose(h("fist", -7, -14, 11, up, inward), h("fist", 7, -14, 11, up, inward)),
  ],
  CLEAN: [
    pose(h("flat", -6, -17, 16, right, down), h("flat", 6, -20, 14, left, up)),
    pose(h("flat", 5, -17, 16, right, down), h("flat", 6, -20, 14, left, up)),
  ],
  HAPPY: [
    pose(
      h("spread", -6, -8, 12, up, inward),
      h("spread", 6, -8, 12, up, inward),
    ),
    pose(
      h("spread", -11, -5, 15, up, front),
      h("spread", 11, -5, 15, up, front),
    ),
  ],
  SAD: [
    pose(h("index", -6, -7, 11, up, inward)),
    pose(h("index", -6, -15, 12, down, inward)),
  ],
  ANGRY: [
    pose(h("cup", -8, -1, 11, up, inward)),
    pose(h("spread", -8, 2, 14, up, inward)),
  ],
  TIRED: [
    pose(
      h("spread", -6, -20, 11, front, inward),
      h("spread", 6, -20, 11, front, inward),
    ),
    pose(
      h("spread", -7, -26, 12, down, inward),
      h("spread", 7, -26, 12, down, inward),
    ),
  ],
  HUNGRY: [
    pose(h("cup", -5, -22, 11, right, inward)),
    pose(h("cup", -3, -26, 10, right, inward)),
  ],
  THIRSTY: [
    pose(h("flat", -3, -7, 10, up, inward)),
    pose(h("flat", -3, -14, 10, down, inward)),
  ],
  SICK: [
    pose(h("pinch", -4, -4, 10, up, inward)),
    pose(h("pinch", -4, -5, 9, up, inward)),
  ],
  SORRY: [
    pose(h("flat", -2, -14, 13, up, right), h("flat", 2, -14, 13, up, left)),
    pose(h("index", -10, 0, 11, up, inward), h("index", 10, 0, 11, up, inward)),
  ],
  WELCOME: [
    pose(h("flat", -8, -15, 22, front, up)),
    pose(h("flat", -5, -18, 12, front, up)),
  ],
  FRIEND: [
    pose(h("flat", -4, -17, 16, up, right), h("flat", 4, -17, 16, up, left)),
    pose(
      h("cup", -1, -16, 16, right, inward),
      h("cup", 1, -17, 16, left, inward),
    ),
    pose(
      h("cup", -1, -17, 16, right, inward),
      h("cup", 1, -16, 16, left, inward),
    ),
  ],
  FAMILY: [
    pose(h("two", -2, -18, 15, down, front), h("two", 2, -18, 15, down, front)),
    pose(
      h("two", -12, -19, 15, down, front),
      h("two", 12, -19, 15, down, front),
    ),
    pose(h("two", -5, -22, 15, down, front), h("two", 5, -22, 15, down, front)),
  ],
  MOTHER: [
    pose(h("index", -7, -7, 10, up, inward)),
    pose(h("index", -7, -3, 10, up, inward)),
  ],
  FATHER: [
    pose(h("hook", -7, -6, 10, up, inward)),
    pose(h("hook", -7, -3, 10, up, inward)),
  ],
  BROTHER: [
    pose(h("index", -10, -11, 13, up, inward)),
    pose(h("hook", -7, -5, 10, up, inward)),
    pose(h("index", -10, -11, 13, up, front)),
  ],
  SISTER: [
    pose(h("index", -7, -6, 10, up, inward)),
    pose(h("index", -12, -12, 15, left, down)),
  ],
  CHILD: [
    pose(h("index", -5, -8, 11, up, inward), h("flat", 5, -24, 13, left, down)),
    pose(
      h("flat", -5, -21, 15, right, down),
      h("flat", 5, -24, 13, left, down),
    ),
  ],
  MAN: [
    pose(h("hook", -7, -6, 10, up, inward)),
    pose(h("hook", -9, -5, 10, up, inward)),
  ],
  WOMAN: [
    pose(h("index", -6, -5, 10, up, inward)),
    pose(h("index", -6, -9, 10, up, inward)),
  ],
  PERSON: [
    pose(h("index", -7, -14, 15, up, front)),
    pose(h("index", -7, -25, 15, down, front)),
  ],
  TEACHER: [
    pose(h("index", -5, -13, 14, up, front), h("flat", 5, -21, 14, left, up)),
    pose(h("flat", -4, -17, 15, right, down), h("flat", 5, -21, 14, left, up)),
  ],
  STUDENT: [
    pose(h("pinch", -6, -4, 10, up, inward)),
    pose(h("flat", -5, -18, 15, down, front)),
  ],
  HOME: [
    pose(
      h("flat", -3, -8, 13, [0.5, 0.8, 0], inward),
      h("flat", 3, -8, 13, [-0.5, 0.8, 0], inward),
    ),
    pose(h("flat", -7, -15, 13, up, right), h("flat", 7, -15, 13, up, left)),
  ],
  SCHOOL: [
    pose(h("flat", -5, -14, 14, up, inward), h("flat", 5, -14, 14, up, inward)),
    pose(h("flat", -5, -19, 14, up, inward), h("flat", 5, -19, 14, up, inward)),
    pose(h("flat", -5, -14, 14, up, inward), h("flat", 5, -14, 14, up, inward)),
  ],
  COLLEGE: [
    pose(h("spread", -5, -18, 11, up, inward)),
    pose(h("spread", -5, -14, 12, up, inward)),
  ],
  OFFICE: [pose(h("ring", -8, -10, 15)), pose(h("ring", -8, -14, 15))],
  HOSPITAL: [
    pose(h("pinch", 5, -17, 13, right, down), h("flat", 7, -22, 12, left, up)),
    pose(h("pinch", 8, -17, 13, right, down), h("flat", 7, -22, 12, left, up)),
  ],
  TOILET: [
    pose(h("two", -7, -25, 13, down, inward)),
    pose(h("two", -7, -28, 13, down, inward)),
  ],
  MARKET: [
    pose(h("cup", -8, -18, 15, front, up), h("cup", 8, -18, 15, front, up)),
    pose(h("cup", -8, -21, 15, front, up), h("cup", 8, -15, 15, front, up)),
    pose(h("cup", -8, -15, 15, front, up), h("cup", 8, -21, 15, front, up)),
  ],
  BANK: [
    pose(h("flat", -4, -16, 16, right, down), h("flat", 5, -21, 14, left, up)),
    pose(h("flat", 2, -16, 16, right, down), h("flat", 5, -21, 14, left, up)),
    pose(
      h("fist", -4, -21, 15, down, front),
      h("fist", 5, -21, 15, down, front),
    ),
  ],
  RESTAURANT: [
    pose(h("ring", -7, 2, 11, right, inward)),
    pose(h("ring", -4, 3, 11, right, inward)),
  ],
  STATION: [
    pose(h("index", -6, -17, 15, front, down), h("flat", 5, -21, 14, left, up)),
    pose(h("index", -9, 1, 13, up, front), h("flat", 5, -21, 14, left, up)),
  ],
  CITY: [
    pose(h("flat", -7, -18, 14, front, up), h("flat", 7, -18, 14, front, up)),
    pose(h("flat", -11, -17, 17, front, up), h("flat", 11, -17, 17, front, up)),
  ],
  VILLAGE: [
    pose(h("index", -3, -17, 15, right, down), h("flat", 5, -20, 13, left, up)),
    pose(h("index", 2, -17, 15, right, down), h("flat", 5, -20, 13, left, up)),
  ],
  COUNTRY: [
    pose(h("cup", -7, -17, 14, up, front), h("cup", 7, -17, 14, up, front)),
    pose(h("cup", -12, -9, 15, up, front), h("cup", 12, -9, 15, up, front)),
    pose(h("cup", -6, 1, 15, up, front), h("cup", 6, -18, 15, up, front)),
  ],
  INDIA: [
    pose(h("index", -8, 1, 11, up, inward)),
    pose(h("flat", -3, -17, 14, up, right), h("flat", 3, -17, 14, up, left)),
  ],
  TIME: [
    pose(h("index", 3, -17, 15, down, front), h("fist", 7, -21, 13, left, up)),
    pose(h("index", 6, -18, 15, down, front), h("fist", 7, -21, 13, left, up)),
  ],
  TODAY: [
    pose(h("two", -5, -13, 14, up, inward)),
    pose(h("two", -5, -19, 15, down, front)),
  ],
  YESTERDAY: [
    pose(h("two", -8, -3, 12, up, inward)),
    pose(h("two", -12, -2, 6, up, inward)),
  ],
  NOW: [
    pose(h("index", -5, -14, 15, down, front)),
    pose(h("index", -5, -20, 15, down, front)),
  ],
  LATER: [
    pose(
      h("index", -3, -17, 15, right, down),
      h("index", 3, -17, 15, left, down),
    ),
    pose(
      h("index", -3, -20, 19, right, down),
      h("index", 3, -17, 15, left, down),
    ),
  ],
  BEFORE: [
    pose(h("flat", -4, -17, 14, up, right), h("flat", 4, -17, 14, up, left)),
    pose(h("flat", -6, -17, 9, up, right), h("flat", 4, -17, 14, up, left)),
  ],
  DAY: [
    pose(h("index", -4, -21, 16, up, front), h("flat", 5, -23, 13, left, down)),
    pose(h("index", -9, -4, 16, up, front), h("flat", 5, -23, 13, left, down)),
  ],
  NIGHT: [
    pose(h("flat", -7, -2, 12, up, inward)),
    pose(h("flat", -7, -12, 12, up, inward)),
  ],
  EVENING: [
    pose(h("two", -7, -4, 13, up, inward)),
    pose(h("two", -7, -12, 13, up, inward)),
  ],
  WEEK: [
    pose(h("index", -3, -5, 12, up, inward)),
    pose(h("index", -3, -9, 14, up, inward)),
  ],
  MONTH: [
    pose(h("three", -7, -6, 12, up, inward)),
    pose(h("three", -7, -10, 14, up, front)),
  ],
  YEAR: [
    pose(h("index", -5, -17, 15, up, front), h("index", 5, -17, 15, up, front)),
    pose(h("index", -1, -13, 16, up, front), h("index", 1, -20, 15, up, front)),
    pose(h("index", -5, -17, 15, up, front), h("index", 5, -17, 15, up, front)),
  ],
  MINUTE: [
    pose(h("index", 4, -18, 15, down, front), h("fist", 7, -22, 13, left, up)),
    pose(h("index", 2, -20, 15, down, front), h("fist", 7, -22, 13, left, up)),
  ],
  HOUR: [
    pose(h("index", 5, -18, 15, down, front), h("fist", 7, -22, 13, left, up)),
    pose(h("index", 3, -15, 16, up, front), h("fist", 7, -22, 13, left, up)),
    pose(h("index", 5, -18, 15, down, front), h("fist", 7, -22, 13, left, up)),
  ],
  BIRTHDAY: [
    pose(h("index", -3, -14, 15, up, front), h("flat", 5, -20, 13, left, up)),
    pose(h("index", -3, -18, 16, down, front), h("flat", 5, -20, 13, left, up)),
  ],
  MONEY: [
    pose(h("pinch", -5, -12, 15, up, inward)),
    pose(h("ring", -5, -12, 15, up, inward)),
    pose(h("pinch", -5, -12, 15, up, inward)),
  ],
  PRICE: [
    pose(h("two", -5, -11, 15, right, down)),
    pose(h("two", -5, -15, 15, right, down)),
  ],
  BUY: [
    pose(h("pinch", -8, -16, 18, up, inward), h("cup", 8, -16, 18, up, inward)),
    pose(h("fist", -4, -18, 12, up, inward), h("fist", 4, -18, 12, up, inward)),
  ],
  SELL: [
    pose(h("cup", -7, -16, 12, front, down), h("cup", 7, -16, 12, front, down)),
    pose(
      h("spread", -7, -16, 21, front, down),
      h("spread", 7, -16, 21, front, down),
    ),
  ],
  PAY: [
    pose(h("pinch", -6, -14, 12, front, up)),
    pose(h("pinch", -6, -14, 22, front, up)),
  ],
  TICKET: [
    pose(h("two", -5, -12, 15, up, inward)),
    pose(h("two", -5, -15, 16, up, inward)),
  ],
  BUS: [
    pose(h("cup", -8, -14, 16, up, inward), h("cup", 8, -14, 16, up, inward)),
    pose(h("cup", -12, -14, 16, up, inward), h("cup", 12, -14, 16, up, inward)),
  ],
  TRAIN: [
    pose(h("two", -4, -11, 14, up, inward), h("two", 4, -11, 14, up, inward)),
    pose(h("two", -4, -19, 15, front, down), h("two", 4, -19, 15, front, down)),
  ],
  CAR: [
    pose(h("cup", -6, -14, 17, up, inward), h("cup", 6, -14, 17, up, inward)),
    pose(h("cup", -8, -16, 17, up, inward), h("cup", 8, -12, 17, up, inward)),
    pose(h("cup", -8, -12, 17, up, inward), h("cup", 8, -16, 17, up, inward)),
  ],
  BICYCLE: [
    pose(
      h("fist", -8, -16, 17, front, down),
      h("fist", 8, -22, 17, front, down),
    ),
    pose(
      h("fist", -8, -22, 17, front, down),
      h("fist", 8, -16, 17, front, down),
    ),
    pose(
      h("fist", -8, -16, 17, front, down),
      h("fist", 8, -22, 17, front, down),
    ),
  ],
  ROAD: [
    pose(
      h("flat", -6, -20, 13, front, down),
      h("flat", 6, -20, 13, front, down),
    ),
    pose(
      h("flat", -6, -20, 24, front, down),
      h("flat", 6, -20, 24, front, down),
    ),
  ],
  LEFT: [
    pose(h("flat", 8, -16, 14, up, front)),
    pose(h("flat", 18, -16, 14, up, front)),
  ],
  RIGHT: [
    pose(h("flat", -8, -16, 14, up, front)),
    pose(h("flat", -18, -16, 14, up, front)),
  ],
  NEAR: [
    pose(
      h("flat", -11, -17, 15, front, down),
      h("flat", 11, -17, 15, front, down),
    ),
    pose(
      h("flat", -4, -17, 15, front, down),
      h("flat", 4, -17, 15, front, down),
    ),
  ],
  FAR: [
    pose(
      h("flat", -4, -17, 12, front, down),
      h("flat", 4, -17, 12, front, down),
    ),
    pose(
      h("flat", -12, -12, 24, front, down),
      h("flat", 4, -17, 12, front, down),
    ),
  ],
  INSIDE: [
    pose(h("flat", -7, -11, 13, front, down), h("cup", 5, -19, 15, up, inward)),
    pose(h("flat", 0, -17, 15, front, down), h("cup", 5, -19, 15, up, inward)),
  ],
  OUTSIDE: [
    pose(h("pinch", -3, -19, 13, front, down)),
    pose(h("pinch", -8, -9, 21, up, front)),
  ],
  UP: [pose(h("index", -7, -16, 14)), pose(h("index", -7, -7, 17))],
  DOWN: [
    pose(h("index", -7, -18, 14, down, front)),
    pose(h("index", -7, -26, 14, down, front)),
  ],
  OPEN: [
    pose(h("flat", -2, -17, 15, up, front), h("flat", 2, -17, 15, up, front)),
    pose(
      h("flat", -10, -17, 15, left, front),
      h("flat", 10, -17, 15, right, front),
    ),
  ],
  CLOSE: [
    pose(
      h("flat", -10, -17, 15, left, front),
      h("flat", 10, -17, 15, right, front),
    ),
    pose(h("flat", -2, -17, 15, up, front), h("flat", 2, -17, 15, up, front)),
  ],
  DOOR: [
    pose(h("flat", -5, -18, 14, up, front), h("flat", 5, -18, 14, up, front)),
    pose(h("flat", -8, -18, 18, up, right), h("flat", 5, -18, 14, up, front)),
  ],
  WINDOW: [
    pose(h("angle", -5, -11, 15, up, front), h("angle", 5, -11, 15, up, front)),
    pose(
      h("angle", -10, -11, 15, up, front),
      h("angle", 10, -11, 15, up, front),
    ),
    pose(
      h("angle", -10, -20, 15, up, front),
      h("angle", 10, -20, 15, up, front),
    ),
  ],
  CHAIR: [
    pose(
      h("fist", -9, -19, 14, front, down),
      h("fist", 9, -19, 14, front, down),
    ),
    pose(
      h("fist", -9, -24, 14, front, down),
      h("fist", 9, -24, 14, front, down),
    ),
  ],
  TABLE: [
    pose(
      h("flat", -3, -17, 15, right, down),
      h("flat", 3, -17, 15, left, down),
    ),
    pose(
      h("flat", -12, -17, 15, right, down),
      h("flat", 12, -17, 15, left, down),
    ),
  ],
  BED: [
    pose(h("flat", -7, -5, 11, [0.6, 0.7, 0], inward)),
    pose(h("flat", -7, -7, 10, [0.6, 0.7, 0], inward)),
    pose(
      h("flat", -9, -20, 16, front, down),
      h("flat", 9, -20, 16, front, down),
    ),
  ],
  PHONE: [
    pose(h("shaka", -11, -4, 11, up, inward)),
    pose(h("shaka", -11, -2, 10, up, inward)),
  ],
  COMPUTER: [
    pose(
      h("spread", -6, -18, 15, front, down),
      h("spread", 6, -18, 15, front, down),
    ),
    pose(h("cup", -6, -20, 15, front, down), h("cup", 6, -18, 15, front, down)),
    pose(
      h("spread", -6, -18, 15, front, down),
      h("cup", 6, -20, 15, front, down),
    ),
  ],
  INTERNET: [
    pose(h("two", -3, -17, 15, up, front), h("two", 3, -17, 15, up, front)),
    pose(h("two", -10, -17, 18, up, front), h("two", 10, -17, 18, up, front)),
  ],
  EAT: [
    pose(h("pinch", -6, -14, 14, [0.5, 0.8, 0], inward)),
    pose(h("pinch", -3, -5, 10, [0.5, 0.8, 0], inward)),
    pose(h("pinch", -6, -14, 14, [0.5, 0.8, 0], inward)),
  ],
  DRINK: [
    pose(h("cup", -7, -14, 14, up, right)),
    pose(h("cup", -4, -4, 11, [0.65, 0.4, -0.65], right)),
  ],
  BREAD: [
    pose(h("flat", -7, -13, 14, right, down), h("flat", 5, -19, 14, left, up)),
    pose(h("flat", -3, -8, 11, right, inward), h("flat", 5, -19, 14, left, up)),
  ],
  RICE: [
    pose(h("pinch", -4, -17, 16, down, front), h("flat", 5, -22, 14, left, up)),
    pose(h("pinch", -1, -19, 16, down, front), h("flat", 5, -22, 14, left, up)),
  ],
  FRUIT: [
    pose(h("pinch", -4, -6, 11, up, inward)),
    pose(h("cup", -7, -18, 16, front, up), h("cup", 7, -18, 16, front, up)),
  ],
  VEGETABLE: [
    pose(h("two", -5, -15, 16, right, down), h("flat", 6, -21, 14, left, up)),
    pose(h("two", 0, -18, 16, right, down), h("flat", 6, -21, 14, left, up)),
    pose(h("two", -5, -15, 16, right, down), h("flat", 6, -21, 14, left, up)),
  ],
  APPLE: [
    pose(h("cup", -5, -8, 13, up, inward)),
    pose(h("cup", -4, -5, 11, up, inward)),
  ],
  BANANA: [
    pose(
      h("pinch", -2, -14, 17, down, front),
      h("index", 4, -20, 15, up, front),
    ),
    pose(
      h("pinch", -5, -21, 17, down, front),
      h("index", 4, -20, 15, up, front),
    ),
    pose(
      h("pinch", 0, -14, 17, down, front),
      h("index", 4, -20, 15, up, front),
    ),
  ],
  SUGAR: [
    pose(h("two", -4, -8, 11, up, inward)),
    pose(h("two", -4, -5, 10, up, inward)),
  ],
  SALT: [
    pose(h("pinch", -4, -7, 11, up, inward)),
    pose(h("pinch", -5, -16, 17, down, front)),
    pose(h("pinch", -4, -7, 11, up, inward)),
  ],
  COFFEE: [
    pose(h("cup", -4, -10, 14, up, right), h("flat", 4, -20, 14, left, up)),
    pose(
      h("cup", -3, -5, 11, [0.6, 0.5, -0.6], right),
      h("flat", 4, -20, 14, left, up),
    ),
  ],
  JUICE: [
    pose(h("cup", -5, -17, 15, down, right), h("cup", 5, -21, 14, up, left)),
    pose(h("fist", -5, -20, 15, down, right), h("cup", 5, -21, 14, up, left)),
    pose(h("cup", -4, -7, 12, up, right)),
  ],
  BREAKFAST: [
    pose(h("pinch", -3, -5, 10, up, inward)),
    pose(h("spread", -7, 4, 14, up, front)),
  ],
  LUNCH: [
    pose(h("cup", -8, 4, 12, up, front)),
    pose(h("pinch", -3, -5, 10, up, inward)),
  ],
  DINNER: [
    pose(h("pinch", -3, -5, 10, up, inward)),
    pose(h("flat", -7, -4, 12, up, inward)),
    pose(h("flat", -7, -13, 12, up, inward)),
  ],
  ZERO: [
    pose(h("ring", -8, -6, 15, up, front)),
    pose(h("ring", -8, -4, 16, up, front)),
  ],
  ONE: [pose(h("index", -7, -14, 15)), pose(h("index", -7, -11, 16))],
  TWO: [pose(h("two", -7, -14, 15)), pose(h("two", -7, -11, 16))],
  FOUR: [pose(h("flat", -7, -14, 15)), pose(h("flat", -7, -11, 16))],
  FIVE: [pose(h("spread", -7, -14, 15)), pose(h("spread", -7, -11, 16))],
  SIX: [
    pose(h("six", -7, -14, 15, front, down)),
    pose(h("six", -7, -11, 16, front, down)),
  ],
  SEVEN: [pose(h("seven", -7, -14, 15)), pose(h("seven", -7, -11, 16))],
  EIGHT: [pose(h("thumb-two", -7, -14, 15)), pose(h("thumb-two", -7, -11, 16))],
  NINE: [
    pose(h("nine", -7, -14, 15, left, inward)),
    pose(h("nine", -7, -11, 16, left, inward)),
  ],
  TEN: [
    pose(h("ten", -7, -14, 15, up, inward)),
    pose(h("ten", -7, -11, 16, up, inward)),
  ],
};
