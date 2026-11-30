import { PLAYBACK_TAIL } from "../avatar/timing";
import { captionForGloss } from "./gloss";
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
    caption: token ? captionForGloss(token.gloss) : "",
    finished: elapsed >= duration,
  };
}
