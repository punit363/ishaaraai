import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createDictationSubmitter, type TextInsertion } from "./dictation";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

function harness() {
  let draft = "";
  const submitted: string[] = [];
  const submit = () => {
    submitted.push(draft.trim());
    draft = "";
  };
  const controller = createDictationSubmitter(() => draft, submit);
  return {
    controller,
    submitted,
    submit,
    input(value: string, event: TextInsertion = {}) {
      const previous = draft;
      draft = value;
      controller.update(previous, value, event);
    },
    replaceDraft(value: string) {
      draft = value;
    },
  };
}

it.each(["insertFromPaste", "insertFromDictation", "insertText", undefined])(
  "submits a dictation batch after it settles with input type %s",
  (inputType) => {
    const h = harness();
    h.input("मुझे पानी चाहिए", { inputType });
    vi.advanceTimersByTime(499);
    expect(h.submitted).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(h.submitted).toEqual(["मुझे पानी चाहिए"]);
    vi.runAllTimers();
    expect(h.submitted).toHaveLength(1);
  },
);

it("waits for successive insertion and punctuation events to settle", () => {
  const h = harness();
  h.input("Hello", { inputType: "insertFromPaste" });
  vi.advanceTimersByTime(300);
  h.input("Hello friend", { inputType: "insertText" });
  vi.advanceTimersByTime(300);
  h.input("Hello friend.", { inputType: "insertText" });
  vi.advanceTimersByTime(500);
  expect(h.submitted).toEqual(["Hello friend."]);
});

it("leaves normal keystrokes and standalone spelling replacements for manual submission", () => {
  const h = harness();
  for (const value of ["H", "He", "Hel", "Hell", "Hello"])
    h.input(value, { inputType: "insertText" });
  h.input("Hallo", { inputType: "insertReplacementText" });
  vi.runAllTimers();
  expect(h.submitted).toEqual([]);
});

it("cancels automatic submission when the user starts editing with the keyboard", () => {
  const h = harness();
  h.input("Hello", { inputType: "insertFromPaste" });
  h.controller.cancel();
  h.input("Hello!", { inputType: "insertText" });
  vi.runAllTimers();
  expect(h.submitted).toEqual([]);
});

it("cancels pending submission on Clear, unmount and manual submit", () => {
  for (const action of ["clear", "unmount", "enter"]) {
    const h = harness();
    h.input("Hello", { inputType: "insertFromPaste" });
    h.controller.cancel();
    if (action === "clear") h.replaceDraft("");
    if (action === "enter") h.submit();
    vi.runAllTimers();
    expect(h.submitted).toEqual(action === "enter" ? ["Hello"] : []);
  }
});

it("ignores composition, deletions, blank batches and stale drafts", () => {
  const h = harness();
  h.input("नम", { inputType: "insertCompositionText", isComposing: true });
  h.input("नमस्ते", { inputType: "insertFromComposition" });
  vi.runAllTimers();
  expect(h.submitted).toEqual([]);
  h.input("Hello", { inputType: "insertFromPaste" });
  h.input("Hell", { inputType: "deleteContentBackward" });
  vi.runAllTimers();
  expect(h.submitted).toEqual([]);
  h.input(" ", { inputType: "insertFromPaste" });
  vi.runAllTimers();
  expect(h.submitted).toEqual([]);
  h.input("Hello", { inputType: "insertFromPaste" });
  h.replaceDraft("changed");
  vi.runAllTimers();
  expect(h.submitted).toEqual([]);
});

it("allows consecutive identical dictations as separate submissions", () => {
  const h = harness();
  h.input("Hello", { inputType: "insertFromPaste" });
  vi.advanceTimersByTime(500);
  h.input("Hello", { inputType: "insertFromPaste" });
  vi.advanceTimersByTime(500);
  expect(h.submitted).toEqual(["Hello", "Hello"]);
});
