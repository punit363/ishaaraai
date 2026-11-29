import { describe, expect, it } from "vitest";
import { currentItem, queueReducer, type QueueItem } from "./queue";

const item = (
  id: string,
  status: QueueItem["status"] = "processing",
): QueueItem => ({
  id,
  status,
  input: { transcript: id },
  transcript: id,
  result:
    status === "ready"
      ? {
          transcript: id,
          gloss: [{ gloss: "HELLO", start: 0.2, duration: 1 }],
          unsupportedText: [],
          source: "local-fallback",
        }
      : undefined,
});

describe("translation playback queue", () => {
  it("holds later ready results behind earlier processing submissions", () => {
    let state = queueReducer([], { type: "enqueue", item: item("first") });
    state = queueReducer(state, {
      type: "enqueue",
      item: item("second", "ready"),
    });
    expect(currentItem(state)).toBeUndefined();
    state = queueReducer(state, {
      type: "resolve",
      id: "first",
      result: item("first", "ready").result!,
    });
    expect(currentItem(state)?.id).toBe("first");
    state = queueReducer(state, { type: "finish", id: "first" });
    expect(currentItem(state)?.id).toBe("second");
  });

  it("failed items remain in history without blocking playback", () => {
    let state = [item("first"), item("second", "ready")];
    state = queueReducer(state, {
      type: "fail",
      id: "first",
      error: "Try again",
    });
    expect(state[0]?.error).toBe("Try again");
    expect(currentItem(state)?.id).toBe("second");
  });

  it("skips only the current item and stops when empty", () => {
    let state = [item("first", "ready"), item("second", "ready")];
    expect(queueReducer(state, { type: "skip", id: "second" })).toEqual(state);
    state = queueReducer(state, { type: "skip", id: "first" });
    expect(state[0]?.status).toBe("skipped");
    state = queueReducer(state, { type: "finish", id: "second" });
    expect(currentItem(state)).toBeUndefined();
  });

  it("ignores stale results and completion after clear or skip", () => {
    let state = [item("first")];
    state = queueReducer(state, { type: "clear" });
    state = queueReducer(state, {
      type: "resolve",
      id: "first",
      result: item("first", "ready").result!,
    });
    expect(state).toEqual([]);
    state = [item("next", "ready")];
    expect(queueReducer(state, { type: "finish", id: "first" })).toEqual(state);
  });

  it("replays and retries append as new items without interrupting", () => {
    let state = [item("first", "ready"), item("failed", "failed")];
    state = queueReducer(state, { type: "enqueue", item: item("retry") });
    state = queueReducer(state, {
      type: "enqueue",
      item: item("replay", "ready"),
    });
    expect(state.map((entry) => entry.id)).toEqual([
      "first",
      "failed",
      "retry",
      "replay",
    ]);
    expect(currentItem(state)?.id).toBe("first");
  });

  it("empty sign tracks do not stall later items", () => {
    let state = [item("first"), item("second", "ready")];
    state = queueReducer(state, {
      type: "resolve",
      id: "first",
      result: {
        transcript: "नमस्ते",
        gloss: [],
        unsupportedText: ["नमस्ते"],
        source: "local-fallback",
      },
    });
    expect(state[0]?.status).toBe("completed");
    expect(currentItem(state)?.id).toBe("second");
  });
});
