export interface TextInsertion {
  inputType?: string;
  isComposing?: boolean;
}

// Flow commonly pastes a whole dictation. Accessibility insertion can instead
// appear as insertText, so also detect a batch of newly inserted characters.
function isBulkInsertion(previous: string, next: string, event: TextInsertion) {
  if (
    event.inputType === "insertFromPaste" ||
    event.inputType === "insertFromDictation"
  )
    return true;
  if (event.inputType && event.inputType !== "insertText") return false;
  let start = 0;
  while (start < previous.length && previous[start] === next[start]) start++;
  let oldEnd = previous.length;
  let newEnd = next.length;
  while (
    oldEnd > start &&
    newEnd > start &&
    previous[oldEnd - 1] === next[newEnd - 1]
  ) {
    oldEnd--;
    newEnd--;
  }
  return [...next.slice(start, newEnd)].length > 1;
}

export function createDictationSubmitter(
  readDraft: () => string,
  submit: () => void,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  function cancel() {
    clearTimeout(timer);
    timer = undefined;
  }
  return {
    cancel,
    update(previous: string, next: string, event: TextInsertion) {
      const pending = timer !== undefined;
      cancel();
      if (
        !next.trim() ||
        event.isComposing ||
        event.inputType?.includes("Composition") ||
        event.inputType?.startsWith("delete")
      )
        return;
      if (!pending && !isBulkInsertion(previous, next, event)) return;
      timer = setTimeout(() => {
        timer = undefined;
        if (readDraft() === next) submit();
      }, 500);
    },
  };
}
