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
  it("retries a failed or fallback translation in its existing history row", () => {
    const fallback = {
      ...item("first", "ready"),
      status: "completed" as const,
    };
    const state = queueReducer([fallback], { type: "retry", id: "first" });
    expect(state).toHaveLength(1);
    expect(state[0]).toMatchObject({ id: "first", status: "processing" });
    expect(state[0]?.result).toBeUndefined();
    expect(state[0]?.error).toBeUndefined();
    const resolved = queueReducer(state, {
      type: "resolve",
      id: "first",
      result: fallback.result!,
    });
    expect(resolved).toHaveLength(1);
    expect(currentItem(resolved)?.id).toBe("first");
  });

  it("does not retry completed rows while another submission is pending or playing", () => {
    const done = { ...item("first", "ready"), status: "completed" as const };
    for (const status of ["processing", "ready"] as const) {
      const state = [done, item("second", status)];
      expect(queueReducer(state, { type: "retry", id: "first" })).toEqual(
        state,
      );
    }
  });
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

  it("updates the replayed row in place while preserving FIFO order", () => {
    const original = item("first", "ready");
    let state = queueReducer([original], { type: "finish", id: "first" });
    state = queueReducer(state, {
      type: "revise",
      id: "first",
      result: original.result!,
    });
    expect(state[0]?.status).toBe("edited");
    expect(currentItem(state)).toBeUndefined();
    state = queueReducer(state, {
      type: "enqueue",
      item: item("second", "ready"),
    });
    state = queueReducer(state, { type: "replayed", id: "first" });
    expect(state.map((i) => i.id)).toEqual(["first", "second"]);
    expect(state[0]?.status).toBe("completed");
    expect(currentItem(state)?.id).toBe("second");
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
