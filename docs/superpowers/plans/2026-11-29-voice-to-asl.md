# Voice to ASL Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Reduce Ishaara AI to the approved voice/text-to-ASL studio.

**Architecture:** Retain speech capture and the procedural avatar. Generic
translation schemas replace clinic contracts; a pure FIFO reducer orders async
translations and an avatar component reports playback progress and completion.

**Tech Stack:** Next.js, React, TypeScript, Zod, WebGL2/Canvas, Vitest.

**Spec:** docs/superpowers/specs/2026-11-29-voice-to-asl-design.md

## Global Constraints

- ASL now; ISL later. The follow-up Hindi-audio bug fix adds bounded local Hindi vocabulary and Romanized fingerspelling.
- Preserve submission order, temporary unsupported-text diagnostics, and in-memory history.
- No E2E tests without user permission; no generated files edited manually.
- Work on codex/voice-to-asl; leave changes reviewable without auto-committing.

## Review Focus

- Clear/skip while network or capture is pending must not resurrect content.
- Later provider results must not overtake earlier requests.
- Script unsupported by local rules must remain visible.
- Renderer/avatar switches must preserve current playback position.
- Empty/failed translations must not stall subsequent playback.

### Task 1: Translation contract and queue

**Files:** src/lib/translation/{schema,gloss,queue}.ts and their tests;
src/lib/avatar/{lexicon,timeline}.ts.

**Interfaces:** TranslationResult contains transcript, gloss, unsupportedText,
source. Queue reducer consumes enqueue/resolve/fail/finish/skip/clear events;
currentItem returns the first ready item only if no earlier processing item exists.

- [x] Write failing tests for ordering, clear, failure, skip, replay append,
  generic vocabulary, fingerspelling captions, and unsupported Hindi preservation.
- [x] Run `pnpm test -- src/lib/translation`; expect failures before implementation.
- [x] Implement generic contracts, preserved local phrase mapping, and queue reducer.
- [x] Run targeted translation and avatar tests; expect all passing.

### Task 2: Generic voice API and capture

**Files:** src/app/api/voice-turn/{route,route.test}.ts;
src/lib/voice/useVoiceInput.ts and tests.

**Interfaces:** GET returns cloudAudioAvailable; POST accepts transcript or audio,
returns TranslationResult. Capture accepts dynamic browser language and cancel().

- [x] Write failing route/capture tests for generic prompts, Groq/Gemini audio,
  fallback/validation, availability, language selection and cancellation.
- [x] Run targeted tests and confirm failures.
- [x] Replace clinic prompt/extraction, retain provider calls and timeouts;
  remove confirmation auto-listening and add explicit recording cancellation.
- [x] Run targeted API and voice tests; expect all passing.

### Task 3: Signing studio and cleanup

**Files:** src/components/{SigningWorkspace,AvatarStage}.tsx; app page/layout;
globals.css, README, package.json/lockfile. Remove clinic/vision/TTS and obsolete UI/docs.

**Interfaces:** AvatarStage receives active queue id/result and emits progress/finish;
workspace owns capture, abort controllers, reducer, replay/retry/clear.

- [x] Wire the FIFO queue to avatar playback and progress captions; keep timing
  stable on avatar/renderer change. Add composer, cloud/browser controls and history.
- [x] Remove unrelated modules, tests, MediaPipe dependency and obsolete specifications.
- [x] Run all unit tests, typecheck, lint and build; inspect actual rendered UI.
- [x] Review the whole diff against the approved requirements and report limitations.
