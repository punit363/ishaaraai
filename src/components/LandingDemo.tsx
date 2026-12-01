"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import Link from "next/link";
import { AvatarStage } from "./AvatarStage";
import { signedCaptions } from "@/lib/isl/translate";
import type { QueueItem } from "@/lib/translation/queue";
import {
  TranslationResultSchema,
  type TranslationResult,
} from "@/lib/translation/schema";

const EXAMPLES = [
  { label: "English", phrase: "Hello. I want water." },
  { label: "हिन्दी", phrase: "मेरा नाम इशारा है" },
  { label: "Hinglish", phrase: "Aapka naam kya hai?" },
];

export function LandingDemo({
  request,
}: {
  request: { phrase: string; key: number };
}) {
  const [draft, setDraft] = useState("Hello. I want water.");
  const [item, setItem] = useState<QueueItem>();
  const [result, setResult] = useState<TranslationResult>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const controllerRef = useRef<AbortController | null>(null);
  const sequence = useRef(0);

  const play = useCallback(async (text: string) => {
    if (!text.trim()) return;
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const id = String(++sequence.current);
    setLoading(true);
    setError("");
    setItem(undefined);
    setResult(undefined);
    setProgress(0);
    try {
      const response = await fetch("/api/voice-turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text.trim() }),
        signal: AbortSignal.any([
          controller.signal,
          AbortSignal.timeout(50_000),
        ]),
      });
      if (!response.ok)
        throw new Error("That translation couldn’t load. Please try again.");
      const data = TranslationResultSchema.parse(await response.json());
      if (controller.signal.aborted) return;
      setResult(data);
      if (data.gloss.length)
        setItem({
          id,
          input: { transcript: text },
          transcript: data.transcript,
          result: data,
          status: "ready",
        });
      else setError("No supported ISL sequence is available for this input.");
    } catch (cause) {
      if (!controller.signal.aborted)
        setError(
          cause instanceof Error ? cause.message : "Please try another phrase.",
        );
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (request.key) {
      setDraft(request.phrase);
      void play(request.phrase);
    }
  }, [request, play]);
  useEffect(() => () => controllerRef.current?.abort(), []);

  const updateProgress = useCallback(
    (_id: string, value: number) => setProgress(value),
    [],
  );
  const finish = useCallback(() => {
    setItem(undefined);
    setProgress(1);
  }, []);

  return (
    <div className="landing-demo">
      <div className="demo-composer">
        <span className="lp-kicker">A little hello goes a long way</span>
        <h2>
          See what your
          <br />
          words can do.
        </h2>
        <p>
          Pick a phrase or write your own. Meet the signing avatar, one word at
          a time.
        </p>
        <div className="demo-examples" aria-label="Example phrases">
          {EXAMPLES.map((example) => (
            <button
              key={example.label}
              type="button"
              aria-pressed={draft === example.phrase}
              onClick={() => {
                setDraft(example.phrase);
                void play(example.phrase);
              }}
            >
              {example.label}
            </button>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void play(draft);
          }}
        >
          <label htmlFor="landing-phrase">Your words</label>
          <textarea
            id="landing-phrase"
            rows={3}
            maxLength={500}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button
            className="lp-button lp-button-dark"
            type="submit"
            disabled={loading || !draft.trim()}
          >
            {loading ? (
              "Finding the signs…"
            ) : (
              <>
                <Play size={16} fill="currentColor" aria-hidden="true" /> Make
                it move
              </>
            )}
          </button>
        </form>
        {error && (
          <p className="demo-error" role="alert">
            {error}
          </p>
        )}
        <p className="demo-footnote">
          Want to use your voice?{" "}
          <Link href="/studio">Open the full studio</Link>
        </p>
      </div>
      <div className="demo-output" data-ui="app">
        <AvatarStage
          item={item}
          onProgress={updateProgress}
          onFinished={finish}
          onSkip={() => {
            setItem(undefined);
            setProgress(0);
          }}
        />
        <div className="demo-result">
          <div className="demo-result-label">
            <span>
              {item
                ? "Words in motion"
                : result
                  ? "Your signing phrase"
                  : "Your first sign is a click away"}
            </span>
            {result && (
              <button
                type="button"
                onClick={() => {
                  setProgress(0);
                  setItem({
                    id: String(++sequence.current),
                    input: { transcript: result.transcript },
                    transcript: result.transcript,
                    result,
                    status: "ready",
                  });
                }}
                aria-label="Replay this phrase"
              >
                <RotateCcw size={15} />
              </button>
            )}
          </div>
          <div
            className="demo-progress"
            role="progressbar"
            aria-label="Phrase playback"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          >
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
          <p>
            {result?.plannerFallback
              ? result.plannerFallback === "invalid-output"
                ? "AI response rejected · Word lookup · "
                : "AI unavailable · Word lookup · "
              : ""}
            {result
              ? signedCaptions(result)
              : "Experimental ISL · Reference-linked motions"}
          </p>
        </div>
      </div>
    </div>
  );
}
