import { describe, expect, it } from "vitest";
import { playbackAt } from "./playback";

describe("playback captions and progress", () => {
  const track = [
    { gloss: "HELLO", start: 0.2, duration: 0.8 },
    { gloss: "FS:RAMESH", start: 1.2, duration: 2 },
  ];
  it("reports the current caption and measured timeline fill", () => {
    expect(playbackAt(track, 0).progress).toBe(0);
    expect(playbackAt(track, 0.5).caption).toBe("HELLO");
    expect(playbackAt(track, 2).caption).toBe("R-A-M-E-S-H");
    expect(playbackAt(track, 2).progress).toBeGreaterThan(0.5);
    expect(playbackAt(track, 99)).toMatchObject({
      progress: 1,
      finished: true,
    });
  });
  it("does not invent a sign in the gap or loop after finishing", () => {
    expect(playbackAt(track, 1.1).caption).toBe("");
    expect(playbackAt([], 0)).toMatchObject({
      progress: 1,
      finished: true,
      caption: "",
    });
  });
});
