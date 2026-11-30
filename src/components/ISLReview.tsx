"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createAvatarPlayer, type AvatarPlayer } from "@/lib/avatar/player";
import { PLAYBACK_TAIL } from "@/lib/avatar/timing";
import {
  targets,
  eligibleForPlayback,
  decisions,
  firstMilestone,
  teaching,
  alphabetVideo,
  type Decision,
  type Decisions,
  type Target,
} from "@/lib/isl/catalog";
import { playbackAt, playbackSpeeds } from "@/lib/translation/playback";
import { ThemedSelect } from "./ThemedSelect";
import "@/styles/isl-review.css";

const ordered = [
  ...firstMilestone.map((id) => "phrase/" + id),
  ...Object.keys(targets).filter(
    (id) => !firstMilestone.some((x) => id === "phrase/" + x),
  ),
];
function Preview({ target }: { target: Target }) {
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<AvatarPlayer | null>(null);
  const [time, seek] = useState(0),
    [playing, play] = useState(false),
    [speed, setSpeed] = useState("0.5");
  const clock = useRef(0);
  const last = target.track.at(-1)!;
  const end = last.start + last.duration + PLAYBACK_TAIL;
  useEffect(() => {
    const p = createAvatarPlayer(container.current!, { reviewDrafts: true });
    player.current = p;
    p.load(target.track);
    p.pause();
    p.tick(0);
    return () => {
      p.destroy();
      player.current = null;
    };
  }, [target]);
  function position(t: number) {
    clock.current = Math.max(0, Math.min(end, t));
    player.current?.tick(clock.current);
    seek(clock.current);
  }
  useEffect(() => {
    if (!playing) return;
    let prev = performance.now(),
      raf = 0;
    function frame(now: number) {
      const t = Math.min(
        end,
        clock.current + ((now - prev) * Number(speed)) / 1000,
      );
      prev = now;
      clock.current = t;
      player.current?.tick(t);
      seek(t);
      if (t < end) raf = requestAnimationFrame(frame);
      else play(false);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, end]);
  return (
    <section aria-label="Draft animation">
      <div
        className="review-stage"
        ref={container}
        role="img"
        aria-label={"Sara demonstrating " + target.label}
      />
      <p>
        {playbackAt(target.track, time).caption || "Rest"} · {time.toFixed(2)} s
      </p>
      <input
        type="range"
        aria-label="Animation time"
        min="0"
        max={end}
        step={1 / 30}
        value={time}
        onChange={(e) => {
          play(false);
          position(+e.target.value);
        }}
      />
      <div className="review-controls">
        <button
          onClick={() => {
            if (time >= end) position(0);
            play(!playing);
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>
        {[-1, 1].map((n) => (
          <button
            key={n}
            onClick={() => {
              play(false);
              position(time + n / 30);
            }}
          >
            {n < 0 ? "Previous" : "Next"} frame
          </button>
        ))}
        <ThemedSelect
          label="Review speed"
          value={speed}
          onChange={setSpeed}
          options={playbackSpeeds}
        />
      </div>
    </section>
  );
}
function ReviewEntry({
  target,
  records,
  onSave,
}: {
  target: Target;
  records: Decisions;
  onSave: (r: Decisions) => void;
}) {
  const current = records[target.id];
  const [source, setSource] = useState(current?.source ?? target.source),
    [variant, setVariant] = useState(current?.variant ?? target.variant),
    [note, setNote] = useState(current?.note ?? "");
  const [message, setMessage] = useState(""),
    [saving, setSaving] = useState(false);
  const save = async (status: Decision["status"]) => {
    setSaving(true);
    try {
      const res = await fetch("/api/dev/isl-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: target.id,
          previous: current ?? null,
          decision: {
            revision: target.revision,
            status,
            source,
            variant,
            note,
          },
        }),
      });
      if (!res.ok)
        throw new Error(
          res.status === 409
            ? "Record changed. Reload before saving."
            : "Enter an HTTPS reference, variant and observation, then retry.",
        );
      onSave((await res.json()) as Decisions);
      setMessage("Saved to the repository decision file.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="review-columns">
      <Preview target={target} />
      <section>
        <h2>{target.label}</h2>
        <p>
          {current?.revision === target.revision
            ? current.status
            : "Awaiting reference check"}
        </p>
        <p>{target.track.map((t) => t.gloss.slice(4)).join(" · ")}</p>
        <p>
          <a href={target.source} target="_blank" rel="noreferrer">
            Open reference for {target.label}
          </a>{" "}
          ·{" "}
          <a
            href={target.id.startsWith("LETTER-") ? alphabetVideo : teaching}
            target="_blank"
            rel="noreferrer"
          >
            Teaching reference
          </a>
        </p>
        {target.id.startsWith("phrase/") && (
          <ul>
            {[...new Set(target.track.map((t) => t.gloss.slice(4)))].map(
              (id) => (
                <li key={id}>
                  <a
                    href={targets[id]!.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {targets[id]!.label} reference
                  </a>
                </li>
              ),
            )}
          </ul>
        )}
        <h3>Compare with the signer</h3>
        <ol>
          <li>Identify the dictionary entry, variant and dominant hand.</li>
          <li>
            Step through handshape, palm orientation, contact, location and
            movement of both hands.
          </li>
          <li>
            Check brows, gaze, head and torso through questions and negation.
          </li>
          <li>
            Watch at 1×. Check meaning, order, transitions and repeated letters
            in context.
          </li>
        </ol>
        <label>
          Reference URL or timestamped clip
          <input
            type="url"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
        </label>
        <label>
          Variant and region if known
          <input value={variant} onChange={(e) => setVariant(e.target.value)} />
        </label>
        <label>
          What did you observe?
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <p>
          Original animation · Reference footage reuse permission unresolved.
          Links only.
        </p>
        <div className="review-controls">
          {(["needs changes", "reference checked"] as const).map((s) => (
            <button
              disabled={
                saving ||
                !note.trim() ||
                !variant.trim() ||
                !source.startsWith("https://")
              }
              key={s}
              onClick={() => void save(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <p role="status">{message}</p>
      </section>
    </div>
  );
}
export function ISLReview() {
  const [id, select] = useState(() => {
    for (const phrase of firstMilestone) {
      const key = "phrase/" + phrase;
      if (!eligibleForPlayback(key)) return key;
      const missing = targets[key]!.track.find((t) => !eligibleForPlayback(t.gloss.slice(4)));
      if (missing) return missing.gloss.slice(4);
    }
    return ordered.find((key) => !eligibleForPlayback(key)) ?? ordered[0]!;
  }),
    [records, setRecords] = useState<Decisions>(decisions);
  function download() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(records, null, 2) + "\n"], {
        type: "application/json",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "decisions.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <main className="isl-review">
      <Link href="/studio">Back to studio</Link>
      <h1>ISL reference review</h1>
      <p>
        Compare Sara’s draft with the reference. Saved decisions apply to the selected animation revision.
      </p>
      <div className="review-controls">
        <ThemedSelect
          label="Animation to review"
          value={id}
          onChange={select}
          options={ordered.map((value) => ({
            value,
            label:
              targets[value]!.label +
              " · " +
              (value.startsWith("phrase/") ? "phrase" : "sign"),
          }))}
        />
        <button onClick={download}>Export decisions</button>
      </div>
      <ReviewEntry
        key={id}
        target={targets[id]!}
        records={records}
        onSave={setRecords}
      />
    </main>
  );
}
