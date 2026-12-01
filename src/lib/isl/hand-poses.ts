// Shared signer-space hand primitives for original ISL motions.
import { L_LOW, sp } from "../avatar/rig";

type Vec = [number, number, number];
type Shape =
  | "c"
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
  | "u"
  | "shaka"
  | "thumb-two"
  | "six"
  | "seven"
  | "nine"
  | "ten";
const straight = [0, 3, 3, 2],
  bent = [0, 70, 80, 45],
  curved = [0, 30, 35, 22];
const extended: Record<Shape, number[][]> = {
  c: Array.from({ length: 4 }, () => [0, 35, 50, 25]),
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
  shaka: [bent, bent, bent, straight],
  "thumb-two": [straight, straight, bent, bent],
  six: [curved, bent, bent, bent],
  seven: [[0, 20, 70, 35], bent, bent, bent],
  nine: [straight, bent, bent, straight],
  ten: [straight, bent, bent, bent],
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
  const t = [
    "angle",
    "c",
    "thumb",
    "u",
    "spread",
    "shaka",
    "thumb-two",
    "six",
    "seven",
    "nine",
  ].includes(shape)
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

export { h, pose, palms, up, front, inward, down, right, left };
export type { Hand, Shape, Vec };
