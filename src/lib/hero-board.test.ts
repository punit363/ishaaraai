import { expect, it } from "vitest";
import { fitHeroBoard } from "./hero-board";

it.each([
  [1408, 780, false],
  [701, 700, false],
  [370, 720, true],
  [300, 440, true],
  [812, 250, false],
] as const)("fits square tiles inside %i by %i", (width, height, phone) => {
  const board = fitHeroBoard(width, height, phone)!;
  expect(board.width).toBeLessThanOrEqual(width + 0.001);
  expect(board.height).toBeLessThanOrEqual(height + 0.001);
  expect((board.width * board.height) / (width * height)).toBeGreaterThan(0.9);
  expect(board.tile).toBeLessThanOrEqual(phone ? 125 : 160);
  expect((board.width - (board.columns - 1) * 2) / board.columns).toBeCloseTo(
    (board.height - (board.rows - 1) * 2) / board.rows,
  );
});
