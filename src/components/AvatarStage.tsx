"use client";

import { useEffect, useRef, useState } from "react";
import { ThemedSelect } from "./ThemedSelect";
import { SkipForward } from "lucide-react";
import {
  AVATARS,
  createAvatarPlayer,
  DEFAULT_AVATAR,
  type AvatarPlayer,
} from "@/lib/avatar/player";
import {
  playbackAt,
  advanceClock,
  playbackSpeeds,
} from "@/lib/translation/playback";
import type { QueueItem } from "@/lib/translation/queue";

interface AvatarStageProps {
  item?: QueueItem;
  onProgress: (id: string, progress: number, paused: boolean) => void;
  onFinished: (id: string) => void;
  onSkip: () => void;
}

export function AvatarStage({
  item,
  onProgress,
  onFinished,
  onSkip,
}: AvatarStageProps) {
  const [avatar, setAvatar] = useState<number>(DEFAULT_AVATAR);
  const [renderMode, setRenderMode] = useState<"auto" | "2d">("auto");
  const [caption, setCaption] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<AvatarPlayer | null>(null);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState("1");
  const controls = useRef({ paused: false, speed: 1 });
  controls.current = { paused, speed: Number(speed) };
  const elapsedRef = useRef(0);
  const itemRef = useRef(item);
  itemRef.current = item;

  useEffect(() => {
    if (!containerRef.current) return;
    const player = createAvatarPlayer(containerRef.current, {
      avatar,
      renderMode,
    });
    playerRef.current = player;
    player.load(itemRef.current?.result?.gloss ?? []);
    player.tick(elapsedRef.current);
    if (itemRef.current) player.play();
    else player.pause();
    return () => {
      player.destroy();
      playerRef.current = null;
    };
  }, [avatar, renderMode]);

  useEffect(() => {
    const track = item?.result?.gloss ?? [];
    elapsedRef.current = 0;
    controls.current.paused = false;
    setPaused(false);
    setCaption("");
    playerRef.current?.load(track);
    playerRef.current?.tick(0);
    if (!item?.result) {
      playerRef.current?.pause();
      return;
    }
    playerRef.current?.play();
    const id = item.id;
    let previous = performance.now();
    let raf = 0;
    let lastReport = -Infinity;
    const frame = (now: number) => {
      const delta = (now - previous) / 1000;
      previous = now;
      const elapsed = advanceClock(
        elapsedRef.current,
        delta,
        controls.current.paused,
        controls.current.speed,
      );
      elapsedRef.current = elapsed;
      playerRef.current?.tick(elapsed);
      const state = playbackAt(track, elapsed);
      if (now - lastReport >= 80 || state.finished) {
        setCaption(state.caption);
        onProgress(id, state.progress, controls.current.paused);
        lastReport = now;
      }
      if (state.finished) {
        playerRef.current?.pause();
        onFinished(id);
      } else raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [item?.id, item?.result, onProgress, onFinished]);

  return (
    <section className="avatar-panel" aria-label="ISL signing avatar">
      <div
        className="avatar-canvas"
        ref={containerRef}
        role="img"
        aria-label="Animated ISL signing avatar"
      />
      <div className="sign-caption" aria-live="off">
        <div className="current-caption">
          <span className="field-label">Current sign</span>
          <p>{caption || (item ? (paused ? "Paused" : "…") : "—")}</p>
        </div>
        <div className="stage-transport">
          <button
            type="button"
            className="quiet-button"
            disabled={!item}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            className="quiet-button skip-button"
            onClick={onSkip}
            disabled={!item}
          >
            <SkipForward size={16} aria-hidden="true" /> Skip
          </button>
        </div>
      </div>
      <div className="avatar-controls">
        <label>
          <span className="field-label">Avatar</span>
          <ThemedSelect
            label="Avatar"
            value={String(avatar)}
            options={AVATARS.map(({ id, name }) => ({
              value: String(id),
              label: name,
            }))}
            onChange={(value) => setAvatar(Number(value))}
          />
        </label>
        <fieldset className="renderer-switch">
          <legend className="field-label">Display</legend>
          <div className="segmented-control">
            <button
              type="button"
              aria-pressed={renderMode === "auto"}
              onClick={() => setRenderMode("auto")}
            >
              3D
            </button>
            <button
              type="button"
              aria-pressed={renderMode === "2d"}
              onClick={() => setRenderMode("2d")}
            >
              2D
            </button>
          </div>
        </fieldset>
        <label>
          <span className="field-label">Speed</span>
          <ThemedSelect
            label="Playback speed"
            value={speed}
            onChange={setSpeed}
            options={playbackSpeeds}
          />
        </label>
      </div>
    </section>
  );
}
