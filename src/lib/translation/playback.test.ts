import { describe, expect, it } from "vitest";
import { buildTimeline } from "../avatar/timeline";
import { HN } from "../avatar/rig";
import { PLAYBACK_TAIL } from "../avatar/timing";
import { playbackAt, advanceClock, playbackSpeeds } from "./playback";

describe("playback captions and progress", () => {
  const track = [
    { gloss: "ISL:GREET", caption: "HELLO", start: 0.2, duration: 0.8 },
    { gloss: "ISL:LETTER-R", caption: "R-A-M-E-S-H", start: 1.2, duration: 2 },
  ];
  it("reports the current caption and measured timeline fill", () => {
    expect(playbackAt(track, 0).progress).toBe(0);
    expect(playbackAt(track, 0.5).caption).toBe("HELLO");
    expect(playbackAt(track, 2).caption).toBe("R-A-M-E-S-H");
    expect(playbackAt(track, 2).progress).toBeCloseTo(
      2 / (3.2 + PLAYBACK_TAIL),
    );
    expect(playbackAt(track, 99)).toMatchObject({
      progress: 1,
      finished: true,
    });
  });
  it("finishes only after the return to rest and spring settling", () => {
    const signs = [
      { gloss: "ISL:GREET", caption: "HELLO", start: 0, duration: 1 },
    ];
    const timeline = buildTimeline(signs);
    expect(playbackAt(signs, timeline.end + 0.2).finished).toBe(false);
    let elapsed = 1;
    while (!playbackAt(signs, elapsed).finished) elapsed += 0.01;
    const pose = timeline.poseAt(elapsed, new Array<number>(HN * 2));
    const rest = buildTimeline([]).poseAt(0, new Array<number>(HN * 2));
    pose.forEach((value, index) => expect(value).toBeCloseTo(rest[index]!, 6));
    expect(elapsed - timeline.end).toBeGreaterThanOrEqual(0.4);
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

it("keeps pause and all six speeds on the caption and motion clock", () => {
  for (const { value } of playbackSpeeds) {
    const elapsed = advanceClock(0, 0.3, false, Number(value));
    expect(elapsed).toBeCloseTo(0.3 * Number(value));
    expect(advanceClock(elapsed, 10, true, Number(value))).toBe(elapsed);
    expect(advanceClock(elapsed, 0.2, false, Number(value))).toBeCloseTo(
      0.5 * Number(value),
    );
  }
});
