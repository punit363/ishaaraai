export function fitHeroBoard(width: number, height: number, phone: boolean) {
  let best:
    | {
        columns: number;
        rows: number;
        tile: number;
        width: number;
        height: number;
        score: number;
      }
    | undefined;
  for (let columns = phone ? 3 : 6; columns <= 28; columns++) {
    for (let rows = phone ? 6 : 5; rows <= 28; rows++) {
      const tile = Math.min(
        (width - (columns - 1) * 2) / columns,
        (height - (rows - 1) * 2) / rows,
      );
      if (tile <= 0 || tile > (phone ? 125 : 160)) continue;
      const boardWidth = columns * tile + (columns - 1) * 2;
      const boardHeight = rows * tile + (rows - 1) * 2;
      const coverage = (boardWidth * boardHeight) / (width * height);
      // Prefer near-full coverage, then the largest crisp portrait cells.
      const score = coverage >= 0.95 ? 2 + tile / 1000 : coverage;
      if (!best || score > best.score)
        best = {
          columns,
          rows,
          tile,
          width: boardWidth,
          height: boardHeight,
          score,
        };
    }
  }
  return best;
}
