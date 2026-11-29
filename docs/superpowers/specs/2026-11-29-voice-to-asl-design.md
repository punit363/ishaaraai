# Voice to ASL

Approved in chat on 2026-11-29 after the grilling interview.

## Goal and scope

Ishaara AI becomes a general-purpose voice/text-to-ASL signing studio. Remove
clinic records, pharmacy/registration modes, patient replies, camera recognition,
spoken confirmations, and their dependencies. Keep the procedural avatar and
browser/cloud voice capture. ISL is future work.

## Behavior

- Cloud audio is preferred when a server key is configured; provider transcription
  detects language automatically. Browser fallback has English/Hindi selection.
  English, Hindi, and Hinglish are the initial test languages. Other languages
  remain provider-dependent. The follow-up Hindi-audio bug report supersedes the original deferral: add bounded everyday Hindi word mappings and approximate Romanized fingerspelling for unknown Hindi names/words. Full sentence translation remains cloud-dependent.
- Keep editable text input and OS dictation compatibility.
- Generate ASL glosses via Groq, then Gemini, then the existing local phrase rules.
  Retain useful signs as vocabulary rather than hospital workflows.
- Unknown Latin words fingerspell. Show their captions as R-A-M-E-S-H.
  Preserve original transcripts and show unsupported text during testing.
- Queue submissions in submission order, including unfinished requests. Play one
  at a time. Show progress as a fill across the active transcript row.
- Skip stops the active item and advances. When empty, playback stops.
- Failed requests remain visible and do not block subsequent playback. Retry and
  replay append to the queue. Clear session stops recording/playback, aborts
  outstanding requests, and removes all in-memory history and audio.
- Keep avatar selection and 2D/3D mode. Changing either preserves playback time.
- No persistence, accounts, camera, forms, or hospital-specific UI.

## Approach

Reuse the existing Next.js/React app, capture controller, and avatar renderer.
Replace the clinic reducer with a small pure queue reducer. Keep /api/voice-turn
but reduce its contract to transcript/audio input and generic sign output. A
rewrite or extra animation/queue dependency would add cost without benefit.

## UI direction

One signing studio: large avatar beside an input composer and chronological
transcript list. Use the existing Geist type and teal identity, flat neutral
surfaces, compact controls, and the teal progress fill as the main data accent.
The live question is "What is being signed, and what comes next?" Empty history
contains no sample submissions. Stack panels on narrow screens.

## Verification

Unit/route tests cover FIFO ordering, failed items, stale completion after clear,
replay/retry, provider fallback, multilingual text preservation, fingerspelling,
capture cancellation and language selection. Run TypeScript, lint, and build.
Inspect the rendered UI when the local browser is available. End-to-end tests
require separate user permission under the supplied AGENTS instructions.
