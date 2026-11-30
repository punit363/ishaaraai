// Original signer-space keyframes. Coordinates are centimetres relative to Sara's face.
// x increases toward the signer's left, y upward and z toward the viewer.
import { buildHand, HN, L_LOW, sp } from "../avatar/rig";

type Vec = [number, number, number];
type Shape =
  | "flat"
  | "spread"
  | "index"
  | "two"
  | "three"
  | "cup"
  | "ring"
  | "fist"
  | "thumb"
  | "angle"
  | "hook"
  | "pinch"
  | "u";
const straight = [0, 3, 3, 2],
  bent = [0, 70, 80, 45],
  curved = [0, 30, 35, 22];
const extended: Record<Shape, number[][]> = {
  flat: [straight, straight, straight, straight],
  spread: [
    [-13, 2, 2, 2],
    [-3, 2, 2, 2],
    [6, 2, 2, 2],
    [14, 2, 2, 2],
  ],
  index: [straight, bent, bent, bent],
  two: [[-8, 2, 2, 2], [8, 2, 2, 2], bent, bent],
  three: [straight, straight, straight, bent],
  cup: [curved, curved, curved, curved],
  ring: [[0, 55, 60, 30], curved, curved, curved],
  fist: [bent, bent, bent, bent],
  thumb: [bent, bent, bent, bent],
  angle: [straight, bent, bent, bent],
  hook: [[0, 20, 75, 42], bent, bent, bent],
  pinch: [
    [0, 56, 44, 20],
    [0, 58, 46, 20],
    [0, 61, 48, 20],
    [0, 64, 50, 20],
  ],
  u: [straight, bent, bent, bent],
};
const up: Vec = [0, 1, 0],
  front: Vec = [0, 0, 1],
  inward: Vec = [0, 0, -1],
  down: Vec = [0, -1, 0];
const right: Vec = [1, 0, 0],
  left: Vec = [-1, 0, 0];
type Hand = [Shape, Vec, Vec?, Vec?];
function handPose(
  side: number,
  [shape, pos, dir = up, palm = front]: Hand,
): number[] {
  const [i, m, r, k] = extended[shape];
  const t = ["angle", "thumb", "u", "spread"].includes(shape)
    ? [68, 5, 0, 2, 2]
    : ["ring", "pinch", "cup"].includes(shape)
      ? [38, 50, 25, 20, 15]
      : [20, 22, 15, 10, 8];
  return sp(side, pos, dir, palm, { i, m, r, k, t }, undefined) as number[];
}
function pose(r: Hand, l?: Hand) {
  return [...handPose(0, r), ...(l ? handPose(1, l) : (L_LOW as number[]))];
}
const h = (
  shape: Shape,
  x: number,
  y: number,
  z: number,
  dir: Vec = up,
  palm: Vec = front,
): Hand => [shape, [x, y, z], dir, palm];
const palms = (y: number, gap: number) =>
  pose(h("flat", -gap, y, 12, up, right), h("flat", gap, y, 12, up, left));
export const motionFrames: Record<string, number[][]> = {
  GREET: [palms(-18, 5), palms(-14, 1.2), palms(-13, 1.2)],
  SELF: [
    pose(h("index", -7, -17, 16, [0.5, 0, -1], down)),
    pose(h("index", -4, -18, 10, [0.5, 0, -1], down)),
  ],
  YOU: [
    pose(h("index", -5, -14, 12, front, down)),
    pose(h("index", -4, -12, 18, front, down)),
  ],
  NAME: [
    pose(
      h("flat", -3, -16, 16, [0.72, -0.55, 0], down),
      h("flat", 13, -20, 13, [0.9, -0.25, 0.1], down),
    ),
    pose(
      h("flat", 1, -18, 14, [0.72, -0.55, 0], down),
      h("flat", 13, -20, 13, [0.9, -0.25, 0.1], down),
    ),
    pose(
      h("flat", -2, -16, 16, [0.72, -0.55, 0], down),
      h("flat", 13, -20, 13, [0.9, -0.25, 0.1], down),
    ),
  ],
  WHAT: [
    pose(h("spread", -4, -16, 13, front, up)),
    pose(h("spread", -9, -14, 14, front, up)),
  ],
  // Candidate HOW from the linked ISLRTC meaning explanation, pending reference comparison.
  HOW: [
    pose(
      h("spread", -7, -17, 15, front, up),
      h("spread", 7, -17, 15, front, up),
    ),
    pose(
      h("cup", -5, -16, 16, [0.5, 0.15, 0.85], up),
      h("cup", 5, -16, 16, [-0.5, 0.15, 0.85], up),
    ),
    pose(
      h("spread", -9, -15, 16, [-0.3, 0.15, 0.9], up),
      h("spread", 9, -15, 16, [0.3, 0.15, 0.9], up),
    ),
  ],
  WATER: [
    pose(h("cup", -9, -15, 14, up, right)),
    pose(h("cup", -5, -6, 12, [0.55, 0.78, -0.2], right)),
    pose(h("cup", -4, -3, 10, [0.64, 0.34, -0.68], [0.68, 0, 0.72])),
  ],
  WANT: [
    pose(
      h("spread", -7, -17, 19, front, up),
      h("spread", 7, -17, 19, front, up),
    ),
    pose(h("cup", -6, -16, 11, front, up), h("cup", 6, -16, 11, front, up)),
  ],
  NEG: [
    pose(h("flat", -5, -13, 14)),
    pose(h("flat", -12, -13, 14, [-0.3, 0.95, 0])),
    pose(h("flat", -5, -13, 14)),
  ],
  TEA: [
    pose(h("pinch", -8, -14, 13, [0.65, 0.6, 0], down)),
    pose(h("pinch", -4, -6, 11, [0.8, 0.35, 0], down)),
  ],
  FOOD: [
    pose(h("pinch", -7, -15, 15, [0.5, 0.7, -0.3], up)),
    pose(h("pinch", -3, -5, 10, [0.6, 0.7, -0.4], up)),
  ],
  MILK: [
    pose(h("cup", -6, -13, 14, up, right), h("fist", 5, -19, 14, up, left)),
    pose(h("fist", -6, -19, 14, up, right), h("cup", 5, -13, 14, up, left)),
    pose(h("cup", -6, -13, 14, up, right), h("fist", 5, -19, 14, up, left)),
  ],
  BOOK: [
    palms(-17, 1.3),
    pose(h("flat", -4, -18, 12, left, up), h("flat", 4, -18, 12, right, up)),
  ],
  PEN: [
    pose(h("thumb", -8, -14, 13, up, right)),
    pose(h("fist", -8, -12, 13, up, right)),
    pose(h("thumb", -8, -14, 13, up, right)),
  ],
  KEY: [
    pose(h("pinch", -8, -17, 13, [0.8, 0, 0.5], down)),
    pose(h("pinch", -6, -16, 18, [0.8, 0, 0.5], down)),
    pose(h("pinch", -6, -16, 18, [0.65, 0.45, 0.5], [0.7, -0.4, -0.4])),
    pose(h("pinch", -6, -16, 18, [0.8, 0, 0.5], down)),
  ],
  UMBRELLA: [
    pose(h("fist", -3, -13, 14, up, right), h("fist", 1, -20, 13, up, left)),
    pose(h("fist", -3, -6, 15, up, right), h("fist", 1, -20, 13, up, left)),
    pose(h("cup", -3, 4, 16, up, right), h("fist", 1, -20, 13, up, left)),
  ],
  SPOON: [
    pose(h("pinch", -10, -18, 16, [0.8, -0.3, 0.3], down)),
    pose(h("pinch", -8, -16, 18, [0.9, 0, 0.3], down)),
    pose(h("pinch", -4, -6, 12, [0.75, 0.45, -0.3], inward)),
    pose(h("pinch", -8, -16, 16, [0.9, 0, 0.3], down)),
  ],
  THANKS: [
    pose(h("flat", -3, -6, 9, up, inward)),
    pose(h("flat", -4, -12, 18, front, up)),
  ],
  YES: [
    pose(h("fist", -6, -12, 14)),
    pose(h("fist", -6, -15, 15, front, down)),
    pose(h("fist", -6, -12, 14)),
  ],
  STOP: [pose(h("flat", -7, -18, 12)), pose(h("flat", -7, -12, 16))],
  BYE: [
    pose(h("spread", -12, -6, 12)),
    pose(h("spread", -16, -6, 12, [-0.5, 0.9, 0])),
    pose(h("spread", -12, -6, 12)),
  ],
};
// Draft demo vocabulary. The catalog links the chosen dictionary performances.
// Contact, segmentation and contextual use still require the owner's reference check.
Object.assign(motionFrames, {
  GOOD: [
    pose(h("three", -7, -5, 12, up, right)),
    pose(h("three", -5, -4, 13, up, right)),
    pose(h("flat", -7, -13, 16, front, up)),
  ],
  MORNING: [
    pose(h("cup", -6, -17, 15, up, front)),
    pose(h("spread", -8, 2, 14, up, front)),
    pose(h("spread", -9, 5, 14, up, front)),
  ],
  FEVER: [
    pose(h("angle", -8, -7, 13, up, right)),
    pose(h("angle", -6, -2, 10, up, right)),
    pose(h("angle", -6, 1, 10, up, right)),
  ],
  PAIN: [
    pose(h("hook", -9, -17, 17, up, front)),
    pose(h("hook", -8, -11, 15, [0.5, 0.7, 0], inward)),
    pose(h("hook", -9, -17, 17, up, front)),
    pose(h("hook", -8, -11, 15, [0.5, 0.7, 0], inward)),
  ],
  SINCE: [
    pose(h("flat", -12, -5, 12, up, front)),
    pose(h("flat", -12, -2, 13, up, front)),
    pose(h("flat", -10, -7, 15, [0.3, 0.9, 0], front)),
  ],
  WHEN: [
    pose(h("spread", -7, -7, 14, up, inward)),
    pose(h("spread", -6, -6, 13, up, right)),
    pose(h("spread", -7, -7, 14, up, inward)),
  ],
  OKAY: [
    pose(h("index", -7, -15, 14, front, down)),
    pose(h("index", -6, -12, 18, front, down)),
  ],
  PLEASE: [
    pose(h("flat", -4, -16, 14, up, inward)),
    pose(h("flat", -4, -6, 12, up, inward)),
    pose(h("flat", -4, -16, 14, up, inward)),
  ],
  GO: [
    pose(h("flat", -9, -12, 12, up, front)),
    pose(h("flat", -10, -5, 22, [0, 0.6, 0.8], front)),
  ],
  ROOM: [
    pose(h("angle", -3, -11, 14, up, front), h("angle", 3, -11, 14, up, front)),
    pose(
      h("angle", -10, -11, 14, up, front),
      h("angle", 10, -11, 14, up, front),
    ),
    pose(
      h("angle", -10, -18, 14, up, front),
      h("angle", 10, -18, 14, up, front),
    ),
  ],
  NUMBER: [
    pose(h("spread", -7, -15, 15, up, inward)),
    pose(h("spread", -6, -12, 15, up, front)),
    pose(h("spread", -7, -15, 15, up, inward)),
  ],
  THREE: [pose(h("three", -8, -15, 15)), pose(h("three", -8, -12, 16))],
  DOCTOR: [
    pose(h("cup", -5, -16, 11, front, inward)),
    pose(h("cup", -4, -16, 9, front, inward)),
    pose(h("cup", -5, -17, 11, front, inward)),
  ],
  MEET: [
    pose(
      h("index", -12, -18, 16, up, right),
      h("index", 12, -18, 16, up, left),
    ),
    pose(h("index", -2, -18, 16, up, right), h("index", 2, -18, 16, up, left)),
    pose(h("index", -2, -17, 16, up, right), h("index", 2, -17, 16, up, left)),
  ],
  AFTER: [
    pose(h("flat", -4, -18, 12, front, down)),
    pose(h("flat", -5, -11, 14, front, down)),
    pose(h("flat", -6, -16, 18, front, down)),
  ],
  MEDICINE: [
    pose(h("pinch", -4, -13, 14, right, down), h("flat", 6, -17, 14, left, up)),
    pose(h("pinch", 0, -15, 14, right, down), h("flat", 6, -17, 14, left, up)),
    pose(h("pinch", -4, -13, 14, right, down), h("flat", 6, -17, 14, left, up)),
    pose(h("pinch", 0, -15, 14, right, down), h("flat", 6, -17, 14, left, up)),
  ],
  SHOP: [
    pose(
      h("flat", -9, -19, 14, front, down),
      h("flat", 9, -19, 14, front, down),
    ),
    pose(
      h("flat", -9, -16, 14, front, down),
      h("flat", 9, -19, 14, front, down),
    ),
    pose(
      h("flat", -9, -19, 14, front, down),
      h("flat", 9, -16, 14, front, down),
    ),
  ],
  TAKE: [
    pose(h("cup", -8, -20, 17, front, up)),
    pose(h("pinch", -5, -12, 12, up, right)),
    pose(h("pinch", -3, -6, 10, up, right)),
  ],
  TOMORROW: [
    pose(h("angle", -9, -16, 15, front, down)),
    pose(h("angle", -5, -16, 18, front, down)),
  ],
  EMPTY: [
    pose(h("cup", -5, -19, 14, front, up), h("cup", 5, -19, 14, front, up)),
    pose(
      h("spread", -8, -14, 16, front, down),
      h("spread", 8, -14, 16, front, down),
    ),
  ],
  STOMACH: [
    pose(h("flat", -5, -26, 10, right, inward)),
    pose(h("flat", 1, -26, 10, right, inward)),
  ],
  COME: [
    pose(h("flat", -9, -17, 22, front, down)),
    pose(h("cup", -6, -13, 14, front, down)),
  ],
});
// Two-hand contact studies from the ISLRTC English alphabet chart, read from the viewer's side.
// The chart gives the target configuration. Arrival, release and contact all need motion review.
const a = (s: Shape, x: number, y: number, d: Vec = up, n: Vec = front) =>
  h(s, x, y, 14, d, n);
const chart: Record<string, [Hand, Hand?]> = {
  A: [a("thumb", -4, -15), a("thumb", 4, -15)],
  B: [a("ring", -3, -15, right), a("ring", 3, -15, left)],
  C: [a("cup", -5, -14, [0.5, 0.8, 0])],
  D: [a("index", -2, -16), a("ring", 3, -11, left)],
  E: [a("index", -3, -16, [0.5, 0.9, 0]), a("index", 4, -12, [-0.8, 0.5, 0])],
  F: [a("two", -3, -13, right, down), a("two", 3, -15, [-0.7, 0.7, 0], down)],
  G: [a("fist", -2, -17, right), a("fist", 1, -12, left)],
  H: [a("spread", -2, -15), a("flat", 3, -14, [-0.75, 0.65, 0], inward)],
  I: [h("index", -6, -5, 9, [0.9, 0.3, 0], inward)],
  J: [a("angle", -3, -14, right), a("index", 4, -17, [-0.6, 0.8, 0])],
  K: [a("index", -2, -16), a("hook", 3, -11, [-0.8, -0.3, 0])],
  L: [a("angle", -4, -15)],
  M: [a("spread", -3, -14), a("three", 3, -16, [-0.8, 0.55, 0], inward)],
  N: [a("spread", -3, -14), a("two", 3, -16, [-0.8, 0.55, 0], inward)],
  O: [a("ring", -4, -14)],
  P: [a("index", -2, -16), a("ring", 2, -11)],
  Q: [a("cup", -3, -13, right), a("index", 2, -18)],
  R: [a("spread", -3, -14), a("hook", 3, -18, left)],
  S: [a("fist", -2, -17), a("fist", 1, -12, left, down)],
  T: [a("index", -2, -17), a("index", 3, -11, left, down)],
  U: [a("u", -4, -14)],
  V: [a("two", -4, -14)],
  W: [
    a("spread", -3, -15, [0.65, 0.7, 0]),
    a("spread", 3, -15, [-0.65, 0.7, 0]),
  ],
  X: [
    a("index", -3, -15, [0.75, 0.65, 0]),
    a("index", 3, -15, [-0.75, 0.65, 0]),
  ],
  Y: [a("index", -3, -14, [-0.6, 0.8, 0]), a("two", 3, -16, [-0.55, 0.85, 0])],
  Z: [a("flat", -2, -14, up, right), a("flat", 4, -14, left, down)],
};
// Align specified fingertips in world space instead of guessing the contact from palm centres.
const tipContacts: Record<string, [number, number]> = {
  A: [0, 0],
  E: [1, 1],
  F: [2, 2],
  T: [1, 1],
  X: [1, 1],
};
function tip(hand: number[], mirror: number, digit: number): number[] {
  const geometry = buildHand(hand, mirror) as unknown as {
    segs: [number[], number[], number, number][];
  };
  return geometry.segs[digit * 3 + 2]![1];
}
for (const [letter, [r, l]] of Object.entries(chart)) {
  const formed = pose(r, l);
  const contact = tipContacts[letter];
  if (l && contact) {
    const first = tip(formed.slice(0, HN), 1, contact[0]);
    const second = tip(formed.slice(HN), -1, contact[1]);
    for (let axis = 0; axis < 3; axis++) {
      const offset = (second[axis]! - first[axis]!) / 2;
      formed[axis]! += offset;
      formed[HN + axis]! -= offset;
    }
  }
  // Rearticulate consecutive identical letters, keeping each occurrence visible.
  const arrival = [...formed];
  arrival[0]! -= 1.2;
  arrival[1]! -= 1.1;
  if (l) arrival[HN]! += 1.2;
  motionFrames["LETTER-" + letter] = [arrival, formed];
}
export function motionDuration(id: string) {
  return id.startsWith("LETTER-")
    ? 0.72
    : (motionFrames[id]?.length ?? 0) * 0.42;
}
