"use client";

import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import {
  ArrowUp,
  AudioLines,
  Mic,
  RotateCcw,
  Square,
  Trash2,
} from "lucide-react";
import { ThemedSelect } from "./ThemedSelect";
import { SpellingEditor } from "./SpellingEditor";
import { eligibleForPlayback, targets } from "@/lib/isl/catalog";
import { signedCaptions } from "@/lib/isl/translate";
import { AvatarStage } from "./AvatarStage";
import {
  currentItem,
  queueReducer,
  type QueueItem,
} from "@/lib/translation/queue";
import {
  TranslationResultSchema,
  type TranslationInput,
} from "@/lib/translation/schema";
import { useVoiceInput } from "@/lib/voice/useVoiceInput";

const hasPlayableSign = Object.keys(targets).some(
  (id) =>
    !id.startsWith("phrase/") &&
    !id.startsWith("LETTER-") &&
    eligibleForPlayback(id),
);

const SOURCE_LABELS = {
  groq: "Cloud",
  gemini: "Cloud",
  "local-fallback": "Word by word",
  openai: "AI gloss",
};

export function SigningWorkspace() {
  const [items, dispatch] = useReducer(queueReducer, []);
  const [replayId, setReplayId] = useState<string | null>(null);
  const [progress, setProgress] = useState<{
    id: string;
    value: number;
    paused: boolean;
  } | null>(null);
  const [cloudAvailable, setCloudAvailable] = useState<boolean | null>(null);
  const [glossPlanning, setGlossPlanning] = useState(false);
  const [cloudAudio, setCloudAudio] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const nextId = useRef(0);
  const requests = useRef(new Map<string, AbortController>());
  const active = replayId
    ? items.find((item) => item.id === replayId)
    : currentItem(items);
  const pending = items.filter(
    (item) => item.status === "processing" || item.status === "ready",
  ).length;

  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/voice-turn", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unavailable");
        const data = (await response.json()) as {
          cloudAudioAvailable?: boolean;
          glossPlanningAvailable?: boolean;
        };
        if (!controller.signal.aborted) {
          const available = data.cloudAudioAvailable === true;
          setCloudAvailable(available);
          setGlossPlanning(data.glossPlanningAvailable === true);
          setCloudAudio(available);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setCloudAvailable(false);
      });
    const inflight = requests.current;
    return () => {
      controller.abort();
      inflight.forEach((request) => request.abort());
      inflight.clear();
    };
  }, []);

  const submit = useCallback(
    async (input: TranslationInput, retryId?: string) => {
      const id = retryId ?? String(++nextId.current);
      const controller = new AbortController();
      requests.current.set(id, controller);
      if (retryId) dispatch({ type: "retry", id });
      else
        dispatch({
          type: "enqueue",
          item: {
            id,
            input,
            transcript: input.transcript ?? "",
            status: "processing",
          },
        });
      try {
        const response = await fetch("/api/voice-turn", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(50_000),
          ]),
        });
        const json = (await response.json()) as unknown;
        if (!response.ok) {
          const error = json as { error?: string };
          throw new Error(error.error ?? "Translation failed. Please retry.");
        }
        const result = TranslationResultSchema.parse(json);
        if (!controller.signal.aborted)
          dispatch({ type: "resolve", id, result });
      } catch (error) {
        if (!controller.signal.aborted)
          dispatch({
            type: "fail",
            id,
            error:
              error instanceof Error && error.name !== "ZodError"
                ? error.message
                : "Could not process this translation. Please retry.",
          });
      } finally {
        requests.current.delete(id);
      }
    },
    [],
  );

  const onTranscript = useCallback(
    (transcript: string) => {
      void submit({ transcript });
    },
    [submit],
  );
  const onAudioCaptured = useCallback(
    (audioBase64: string, mimeType: string) => {
      void submit({ audioBase64, mimeType });
    },
    [submit],
  );
  const voice = useVoiceInput({
    onTranscript,
    onAudioCaptured: cloudAudio ? onAudioCaptured : undefined,
    language,
  });
  const finish = useCallback(
    (id: string) => {
      if (id === replayId) {
        dispatch({ type: "replayed", id });
        setReplayId(null);
      } else dispatch({ type: "finish", id });
    },
    [replayId],
  );
  const updateProgress = useCallback(
    (id: string, value: number, paused: boolean) =>
      setProgress({ id, value, paused }),
    [],
  );

  const clear = () => {
    voice.cancel();
    requests.current.forEach((request) => request.abort());
    requests.current.clear();
    dispatch({ type: "clear" });
    setReplayId(null);
    setProgress(null);
  };

  const replay = (item: QueueItem) => {
    if (!item.result?.gloss.length || active || pending) return;
    setProgress({ id: item.id, value: 0, paused: false });
    setReplayId(item.id);
  };

  return (
    <div className="studio-shell" data-ui="app">
      <header className="studio-header">
        <Link className="wordmark" href="/" aria-label="Ishaara AI Studio home">
          <AudioLines size={22} aria-hidden="true" />
          <span className="wordmark-brand">
            Ishaara<sup>ai</sup> Studio
          </span>
        </Link>
        <span className="header-context">Experimental ISL</span>
        <button className="quiet-button clear-button" onClick={clear}>
          <Trash2 size={15} aria-hidden="true" /> Clear session
        </button>
      </header>

      <main className="studio-sheet">
        <h1 className="sr-only">Ishaara AI Studio</h1>
        <div className="studio-grid">
          <AvatarStage
            item={active}
            onProgress={updateProgress}
            onFinished={finish}
            onSkip={() => {
              if (replayId) setReplayId(null);
              else if (active) dispatch({ type: "skip", id: active.id });
            }}
          />

          <div className="conversation-panel">
            <section className="composer" aria-labelledby="composer-title">
              <div className="panel-heading">
                <div>
                  <h2 id="composer-title">Speak or type</h2>
                  <p>
                    {glossPlanning
                      ? "Experimental ISL · AI sentence-to-gloss planning."
                      : "Experimental ISL · Signs recognized words in input order."}
                  </p>
                </div>
              </div>
              <div className="capture-settings">
                <label>
                  <span className="field-label">Speech recognition</span>
                  <ThemedSelect
                    label="Speech recognition"
                    value={cloudAudio ? "cloud" : "browser"}
                    disabled={voice.isListening || cloudAvailable === null}
                    onChange={(value) => setCloudAudio(value === "cloud")}
                    options={[
                      ...(cloudAvailable
                        ? [
                            {
                              value: "cloud",
                              label: "Automatic language · cloud",
                            },
                          ]
                        : []),
                      { value: "browser", label: "Browser speech" },
                    ]}
                  />
                </label>
                {!cloudAudio && (
                  <label>
                    <span className="field-label">Spoken language</span>
                    <ThemedSelect
                      label="Spoken language"
                      value={language}
                      disabled={voice.isListening}
                      onChange={setLanguage}
                      options={[
                        { value: "en-IN", label: "English / Hinglish" },
                        { value: "hi-IN", label: "Hindi / Hinglish" },
                      ]}
                    />
                  </label>
                )}
              </div>
              <button
                type="button"
                className={`microphone-button ${voice.isListening ? "is-listening" : ""}`}
                disabled={cloudAvailable === null}
                aria-pressed={voice.isListening}
                onClick={() =>
                  voice.isListening
                    ? voice.stopListening()
                    : voice.startListening()
                }
              >
                {voice.isListening ? (
                  <Square size={18} aria-hidden="true" />
                ) : (
                  <Mic size={20} aria-hidden="true" />
                )}
                {voice.isListening ? "Finish recording" : "Start speaking"}
              </button>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  voice.submitText();
                }}
                className="transcript-form"
              >
                <label className="field-label" htmlFor="transcript">
                  Transcript
                </label>
                <div className="transcript-input">
                  <input
                    id="transcript"
                    ref={voice.inputRef}
                    value={voice.draftText}
                    onChange={(event) =>
                      voice.onTextInput(
                        event.currentTarget.value,
                        event.nativeEvent as InputEvent,
                      )
                    }
                    onKeyDown={voice.cancelAutoSubmit}
                    onCompositionStart={voice.cancelAutoSubmit}
                    maxLength={6000}
                    autoComplete="off"
                    placeholder="Type, speak, or dictate with Wispr Flow…"
                  />
                  <button
                    type="submit"
                    className="send-button"
                    disabled={!voice.draftText.trim()}
                    aria-label="Add transcript to queue"
                  >
                    <ArrowUp size={18} aria-hidden="true" />
                  </button>
                </div>
              </form>
              <p className="input-hint">
                Dictated or pasted text starts signing automatically.
              </p>
              {voice.error && (
                <p className="inline-error" role="alert">
                  {voice.error}
                </p>
              )}
              {!cloudAudio && !voice.error && (
                <p className="input-hint">
                  {voice.supportsSpeechApi
                    ? "Or hold Space outside the text field to speak."
                    : "Type or use your device’s dictation to add a transcript."}
                </p>
              )}
            </section>

            <section
              className="transcript-history"
              aria-labelledby="history-title"
            >
              <div className="panel-heading">
                <h2 id="history-title">Transcripts</h2>
                <span className="queue-count" role="status">
                  {pending ? `${pending} in queue` : "Queue clear"}
                </span>
              </div>
              {items.length === 0 ? (
                <div className="history-empty">
                  <p>Your conversation starts here.</p>
                  <span>
                    {hasPlayableSign
                      ? "Each transcript plays in order. Keep speaking while the avatar signs."
                      : "The ISL signs are awaiting a reference check. You can still transcribe speech and inspect spellings."}
                  </span>
                </div>
              ) : (
                <ol
                  className="transcript-list"
                  tabIndex={0}
                  aria-label="Transcript history"
                >
                  {[...items].reverse().map((item) => {
                    const isActive = active?.id === item.id;
                    const fill =
                      isActive && progress?.id === item.id ? progress.value : 0;
                    const status = isActive
                      ? progress?.id === item.id && progress.paused
                        ? "Paused"
                        : "Signing"
                      : item.status === "processing"
                        ? "Processing"
                        : item.status === "ready"
                          ? "Queued"
                          : item.status === "completed"
                            ? item.result?.gloss.length
                              ? item.result.unsupportedText.length
                                ? "Partly signed"
                                : "Signed"
                              : "Not signed"
                            : item.status === "edited"
                              ? "Spelling updated"
                              : item.status === "failed"
                                ? "Failed"
                                : "Skipped";
                    const settled = ["completed", "edited", "skipped"].includes(
                      item.status,
                    );
                    const retryable =
                      item.status === "failed" ||
                      (settled && Boolean(item.result?.plannerFallback));
                    const replayable =
                      settled && Boolean(item.result?.gloss.length);
                    return (
                      <li
                        key={item.id}
                        className={`transcript-row ${isActive ? "is-active" : ""}`}
                        aria-current={isActive ? "step" : undefined}
                      >
                        {isActive && (
                          <div
                            className="transcript-fill"
                            style={{ width: `${fill * 100}%` }}
                            aria-hidden="true"
                          />
                        )}
                        <div className="transcript-content">
                          <div className="transcript-meta">
                            <span>
                              {status}
                              {item.result
                                ? ` · ${SOURCE_LABELS[item.result.source]}`
                                : ""}
                              {item.result?.plannerFallback
                                ? item.result.plannerFallback ===
                                  "invalid-output"
                                  ? " · AI response rejected"
                                  : " · AI unavailable"
                                : ""}
                            </span>
                            {isActive && <span>{Math.round(fill * 100)}%</span>}
                          </div>
                          <p className="transcript-text" dir="auto">
                            {item.transcript ||
                              (item.status === "failed"
                                ? "Audio recording"
                                : "Transcribing audio…")}
                          </p>
                          {item.result && (
                            <>
                              <p className="unsigned-text">
                                {item.result.gloss.length
                                  ? "Signing sequence · " +
                                    signedCaptions(item.result)
                                  : "No supported sequence available."}
                              </p>
                              <SpellingEditor
                                result={item.result}
                                onApply={(result) =>
                                  dispatch({
                                    type: "revise",
                                    id: item.id,
                                    result,
                                  })
                                }
                              />
                            </>
                          )}
                          {item.error && (
                            <p className="inline-error" role="alert">
                              {item.error}
                            </p>
                          )}
                          {(retryable || replayable) && (
                            <div className="row-actions">
                              {retryable && (
                                <button
                                  className="row-action"
                                  disabled={Boolean(active) || pending > 0}
                                  onClick={() => {
                                    void submit(
                                      item.transcript
                                        ? { transcript: item.transcript }
                                        : item.input,
                                      item.id,
                                    );
                                  }}
                                >
                                  <RotateCcw size={14} aria-hidden="true" />{" "}
                                  {item.result?.plannerFallback
                                    ? "Retry AI"
                                    : "Retry"}
                                </button>
                              )}
                              {replayable && (
                                <button
                                  className="row-action"
                                  onClick={() => replay(item)}
                                  disabled={Boolean(active) || pending > 0}
                                  title={
                                    active || pending
                                      ? "Available when playback finishes"
                                      : undefined
                                  }
                                >
                                  <RotateCcw size={14} aria-hidden="true" />{" "}
                                  {item.status === "edited" ? "Play" : "Replay"}
                                </button>
                              )}
                            </div>
                          )}
                          {isActive && (
                            <div
                              role="progressbar"
                              aria-label="Signing progress"
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-valuenow={Math.round(fill * 100)}
                              className="sr-only"
                            />
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
