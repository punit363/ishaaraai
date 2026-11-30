import { PLAYBACK_TAIL } from "../avatar/timing";

import type { GlossToken } from "./schema";

export function playbackAt(track: GlossToken[], elapsed: number) {
  const end = track.reduce(
    (last, token) => Math.max(last, token.start + token.duration),
    0,
  );
  const duration = end > 0 ? end + PLAYBACK_TAIL : 0;
  const token = track.find(
    (entry) => elapsed >= entry.start && elapsed < entry.start + entry.duration,
  );
  return {
    progress: duration ? Math.min(1, Math.max(0, elapsed / duration)) : 1,
    caption: token ? (token.caption ?? token.gloss) : "",
    finished: elapsed >= duration,
  };
}

export const playbackSpeeds = ["0.5", "0.75", "1", "1.25", "1.5", "2"].map(
  (value) => ({ value, label: value + "×" }),
);
export function advanceClock(
  time: number,
  deltaSeconds: number,
  paused: boolean,
  speed: number,
) {
  return paused ? time : time + Math.max(0, deltaSeconds) * speed;
}
