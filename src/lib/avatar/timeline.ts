import { motionFrames } from "../isl/motions";
import type { GlossToken } from "../translation/schema";
import { REST_HOLD, REST_BLEND, MAX_TURN_EXTENSION } from "./timing";
import { HN, NEUTRAL, qFrom, qRot, slerp } from "./rig";

/** Both hands' parameters: right hand then left, HN each (see rig.ts). */
export type Pose = number[];
type Quat = number[];

interface Key {
  /** Media time (s) the blend into `pose` starts. */
  t: number;
  pose: Pose;
  ease: number;
  blend: number;
  q: [Quat, Quat];
}

interface Span {
  t0: number;
  t1: number;
  gloss: string;
  joy: boolean;
  cue?: GlossToken["cue"];
}

export interface Timeline {
  /** Fills `out` (length 2*HN) with the eased target pose at media time `t`. Pure: same t -> same pose. */
  poseAt(t: number, out: Pose): Pose;
  /** The track's sign at `t`, if any. */
  glossAt(t: number): string | undefined;
  /** 0-1 smile weight at `t` (friendly signs make the avatar smile). */
  joyAt(t: number): number;
  expressionAt(t: number): { brow: number; shift: number; lean: number };
  /** Media time when the final pose blend has completed (before spring settling). */
  end: number;
}

const REST_GAP = 1.2;

const smooth = (x: number) => x * x * (3 - 2 * x);
const quats = (pose: Pose): [Quat, Quat] =>
  [0, HN].map((o) =>
    qFrom(pose.slice(o + 3, o + 6), pose.slice(o + 6, o + 9)),
  ) as [Quat, Quat];

/**
 * Keyframes on absolute media time from a GlossToken list. Each sign's keys are fitted inside its own slot
 * [start, start + duration): compressed when the slot is shorter than the natural pace, never stretched
 * (the hand holds the last pose instead). Fingerspelled letters share their sign's slot.
 */
export function buildTimeline(signs: GlossToken[]): Timeline {
  const supported = signs.every(
    (t) =>
      t.gloss.startsWith("ISL:") &&
      Object.hasOwn(motionFrames, t.gloss.slice(4)),
  );
  const ordered = (supported ? [...signs] : []).sort(
    (a, b) => a.start - b.start,
  );
  const keys: Omit<Key, "blend" | "q">[] = [
    { t: -1e9, pose: NEUTRAL as Pose, ease: 0.22 },
  ];
  const spans: Span[] = [];
  let lastEnd = -Infinity;

  for (const s of ordered) {
    const frames = motionFrames[s.gloss.slice(4)]!;
    const raw = frames.map((pose) => ({ pose, ease: 0.23, hold: 0.42 }));
    if (!raw.length) continue;
    if (s.start - lastEnd > REST_GAP && lastEnd > -Infinity) {
      keys.push({ t: lastEnd + 0.3, pose: NEUTRAL as Pose, ease: 0.3 });
    }
    const natural = raw.reduce((a, k) => a + k.hold, 0);
    const f = Math.min(1, s.duration / natural);
    let t = Math.max(s.start, keys.at(-1)!.t + 0.04);
    for (const k of raw) {
      keys.push({
        t,
        pose: k.pose,
        ease: Math.min(k.ease, Math.max(0.06, k.hold * f)),
      });
      t += k.hold * f;
    }
    spans.push({
      t0: s.start,
      t1: s.start + s.duration,
      gloss: s.gloss,
      cue: s.cue,
      joy: s.cue === "greet",
    });
    lastEnd = s.start + s.duration;
  }
  if (lastEnd > -Infinity)
    keys.push({
      t: lastEnd + REST_HOLD,
      pose: NEUTRAL as Pose,
      ease: REST_BLEND,
    });

  // Blend length: the key's ease, longer for big wrist turns, never past the next key.
  const full: Key[] = keys.map((k) => ({ ...k, blend: 0, q: quats(k.pose) }));
  full.forEach((e, i) => {
    const p = full[i - 1] ?? e;
    const turn = Math.max(
      ...[0, 1].map((h) => {
        const d = Math.abs(p.q[h]!.reduce((s, x, k) => s + x * e.q[h]![k]!, 0));
        return (2 * Math.acos(Math.min(1, d))) / Math.PI;
      }),
    );
    e.blend = Math.max(
      0.01,
      Math.min(
        e.ease + MAX_TURN_EXTENSION * turn,
        (full[i + 1]?.t ?? Infinity) - e.t,
      ),
    );
  });

  const expressions: Array<{ t0: number; t1: number; cue: Span["cue"] }> = [];
  for (const span of spans) {
    const previous = expressions.at(-1);
    if (
      previous &&
      previous.cue === span.cue &&
      Math.abs(span.t0 - previous.t1) < 0.001
    )
      previous.t1 = span.t1;
    else expressions.push({ t0: span.t0, t1: span.t1, cue: span.cue });
  }

  const keyAt = (t: number) => {
    let lo = 0;
    let hi = full.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (full[mid]!.t <= t) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };

  return {
    end: lastEnd > -Infinity ? full.at(-1)!.t + full.at(-1)!.blend : 0,
    poseAt(t, out) {
      const k = keyAt(t);
      const e = full[k]!;
      const pe = full[k - 1] ?? e;
      const u = smooth(Math.min(1, Math.max(0, (t - e.t) / e.blend)));
      for (let i = 0; i < 2 * HN; i++)
        out[i] = pe.pose[i]! + (e.pose[i]! - pe.pose[i]!) * u;
      // Finger direction and palm normal turn together as one rotation, so the hand can't flip mid-blend.
      for (const h of [0, 1]) {
        const q = slerp(pe.q[h]!, e.q[h]!, u) as Quat;
        const f = qRot(q, [0, 1, 0]) as number[];
        const n = qRot(q, [0, 0, 1]) as number[];
        const o = h * HN;
        for (let j = 0; j < 3; j++) {
          out[o + 3 + j] = f[j]!;
          out[o + 6 + j] = -n[j]!;
        }
      }
      return out;
    },
    glossAt(t) {
      for (const s of spans) if (t >= s.t0 && t < s.t1) return s.gloss;
      return undefined;
    },
    expressionAt(t) {
      const span = expressions.find((s) => s.t0 <= t && t < s.t1);
      if (!span) return { brow: 0, shift: 0, lean: 0 };
      const w = smooth(
        Math.max(0, Math.min(1, (t - span.t0) / 0.16, (span.t1 - t) / 0.16)),
      );
      const question = span.cue === "wh" || span.cue === "polar";
      return {
        brow: span.cue === "wh" ? -w : span.cue === "polar" ? w : 0,
        shift: span.cue === "negative" ? w * Math.sin(t * 10) * 1.2 : 0,
        lean: question ? w * 0.9 : span.cue === "greet" ? -w * 0.6 : 0,
      };
    },
    joyAt(t) {
      let joy = 0;
      for (const s of spans) {
        if (!s.joy) continue;
        const w =
          Math.min(1, Math.max(0, (t - s.t0 + 0.15) / 0.4)) *
          Math.min(1, Math.max(0, (s.t1 + 0.5 - t) / 0.4));
        joy = Math.max(joy, w);
      }
      return joy;
    },
  };
}
