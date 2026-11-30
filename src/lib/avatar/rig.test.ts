import { describe, expect, it } from "vitest";
import { buildHand as buildUntypedHand, HN } from "./rig";
import { buildTimeline } from "./timeline";

type Point = [number, number, number];
interface HandGeometry {
  pos: Point;
  palm: Point;
  arm: [Point, number, Point, number];
  segs: [Point, Point, number, number][];
}
const buildHand = (pose: number[], mirror: number) =>
  buildUntypedHand(pose, mirror) as unknown as HandGeometry;

const openHand = [
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  -1,
  ...Array.from({ length: 4 }, () => [0, 0, 0, 0]).flat(),
  38,
  30,
  0,
  0,
  0,
  0,
  -1,
  0,
];
const distance = (a: number[], b: number[]) =>
  Math.hypot(...a.map((v, i) => v - b[i]!));

describe("hand proportions", () => {
  it("keeps the palm shorter than the middle finger", () => {
    const hand = buildHand(openHand, 1);
    const middle = hand.segs.slice(6, 9) as [
      number[],
      number[],
      number,
      number,
    ][];
    const fingerLength = middle.reduce(
      (sum, [a, b]) => sum + distance(a, b),
      0,
    );
    const palmLength = distance(hand.arm[0], middle[0]![0]);
    expect(fingerLength).toBeCloseTo(7.872);
    expect(distance(hand.arm[0], middle[2]![1])).toBeLessThan(15);
    expect(palmLength / fingerLength).toBeLessThan(0.85);
    expect(palmLength / fingerLength).toBeGreaterThan(0.65);
  });

  it("preserves the palm contact anchor and mirrored finger lengths", () => {
    const right = buildHand(openHand, 1);
    const left = buildHand(openHand, -1);
    expect(right.palm).toEqual([0, 4.6, 0]);
    right.segs.forEach(([a, b], i) => {
      expect(distance(a, b)).toBeCloseTo(
        distance(left.segs[i]![0], left.segs[i]![1]),
      );
    });
  });

  it("keeps bent and rotated sign geometry finite", () => {
    const timeline = buildTimeline(
      ["ISL:GREET", "ISL:THANKS", "ISL:YES", "ISL:LETTER-B", "ISL:NAME"].map(
        (gloss, i) => ({
          gloss,
          start: i * 2,
          duration: 1.8,
        }),
      ),
    );
    for (let t = 0; t < 10; t += 0.1) {
      const pose = timeline.poseAt(t, Array<number>(HN * 2).fill(0));
      for (const [offset, mirror] of [
        [0, 1],
        [HN, -1],
      ] as const) {
        const hand = buildHand(pose.slice(offset, offset + HN), mirror);
        expect(
          [
            ...hand.pos,
            ...hand.arm[0],
            ...hand.arm[2],
            ...hand.segs.flat(2),
          ].every(Number.isFinite),
        ).toBe(true);
      }
    }
  });
});
