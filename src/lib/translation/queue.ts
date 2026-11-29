import type { TranslationInput, TranslationResult } from "./schema";

export interface QueueItem {
  id: string;
  status: "processing" | "ready" | "completed" | "skipped" | "failed";
  input: TranslationInput;
  transcript: string;
  result?: TranslationResult;
  error?: string;
}

type QueueEvent =
  | { type: "enqueue"; item: QueueItem }
  | { type: "resolve"; id: string; result: TranslationResult }
  | { type: "fail"; id: string; error: string }
  | { type: "finish" | "skip"; id: string }
  | { type: "clear" };

export function currentItem(items: QueueItem[]): QueueItem | undefined {
  // A pending request reserves its place even when later requests finish first.
  const first = items.find(
    (item) => item.status === "processing" || item.status === "ready",
  );
  return first?.status === "ready" ? first : undefined;
}

export function queueReducer(
  items: QueueItem[],
  event: QueueEvent,
): QueueItem[] {
  if (event.type === "clear") return [];
  if (event.type === "enqueue") return [...items, event.item];
  if (event.type === "finish" || event.type === "skip") {
    if (currentItem(items)?.id !== event.id) return items;
    return items.map((item) =>
      item.id === event.id
        ? { ...item, status: event.type === "finish" ? "completed" : "skipped" }
        : item,
    );
  }
  return items.map((item) => {
    if (item.id !== event.id || item.status !== "processing") return item;
    if (event.type === "fail")
      return { ...item, status: "failed", error: event.error };
    if (event.type === "resolve")
      return {
        ...item,
        result: event.result,
        transcript: event.result.transcript,
        status: event.result.gloss.length ? "ready" : "completed",
      };
    return item;
  });
}
