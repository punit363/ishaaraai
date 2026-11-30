# OpenAI sentence-to-ISL planning

## Configuration

Add these server variables to the ignored root `.env` or `.env.local`:

```dotenv
OPENAI_API_KEY=your_key_here
OPENAI_GLOSS_MODEL=gpt-5.4-mini
```

Restart the server after changing environment variables. Keep real credentials out of source files, browser code and Git. `OPENAI_GLOSS_MODEL` is optional; use a model that supports strict structured output through the Responses API. The default selects a small model for interactive planning. The [model reference](https://developers.openai.com/api/docs/models/gpt-5.4-mini) documents its capabilities. No new package dependency is needed; the provider uses the repository's existing server-side fetch pattern.

The existing Groq/Gemini microphone setup is independent. An OpenAI key enables gloss planning for typed text, browser speech, OS dictation and the text returned by cloud transcription. It does not enable cloud audio transcription on its own. Without an OpenAI key, the application continues using its local word mapper and curated demos.

## Request and compilation

1. `/api/voice-turn` obtains the transcript through the existing capture flow.
2. `src/lib/translation/openai.ts` builds a compact vocabulary from current playback decisions. It excludes draft, stale, rejected, alphabet and phrase targets. The current library supplies 211 lexical IDs.
3. The Responses request sends the transcript as user data and planner instructions as a developer message. Strict JSON Schema enumerates the allowed lexical IDs and two reserved spelling/omission markers. See the [Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs).
4. `src/lib/isl/plan.ts` validates the complete plan before compiling any motion. Only completed, non-refusal provider responses with one structured text result are accepted. The compiler checks clause coverage/order, name/unknown excerpts against the source, current lexical revisions, basic negation and question invariants, and output bounds.
5. Local catalog functions build `ISL:` tracks, captions and timing. The model supplies no poses, animation durations, arbitrary alphabet sequences or captions.

The plan groups consecutive source clauses and selects an expression cue for each. It can reorder concepts, remove grammatical function words, and compose covered meanings: “pharmacy” can use MEDICINE + SHOP. An unsupported meaningful term stays visible in Spelling options through `$UNKNOWN`. A true person's name uses `$NAME` and local Romanization/fingerspelling. The prompts prohibit substituting unknown concepts with unrelated signs or treating every unsupported word as a name.

## Playback and edits

AI results display **AI gloss** with the exact signing sequence. The existing FIFO scheduler, newest-first history, progress, Pause/Resume, Skip and playback speeds consume the same local track format. Replay uses the existing row and saved track, with no model request.

The result retains its validated plan in memory. Name corrections and explicit unsupported-term spelling recompile that plan locally, maintaining its semantic order and clause cues. They do not re-run word lookup or call OpenAI. Letters still require current playback decisions.

## Failure handling and cost

Each new submission makes one model request, with a 20-second deadline, 4096-token output cap and no automatic retries. The existing 6000-character transcript cap applies after audio transcription too. There is no conversation history chaining or persistent transcript cache. Replaying and editing spelling incur no model request.

Invalid plans, HTTP errors, refusals and incomplete responses produce no model-generated playback. The route uses the existing local translator instead and sets a fallback marker. Studio rows display **Word by word · AI unavailable**. The user can keep using the app; partial translations and names do not require approval. Clearing/leaving aborts pending provider work; a client-aborted request does not start local fallback playback.

Model calls incur OpenAI API usage charges. Token limits bound each request, but this prototype has no per-user billing quota or authentication layer. Deployment needs usage limits appropriate to its audience before exposing a paid key publicly.

## Privacy and accuracy

Transcript text is sent to OpenAI when the key is configured. Cloud microphone audio continues going only to the selected existing transcription provider. The app keeps queue/history in memory and makes no application-level transcript log. Requests set `store: false` to disable stored Responses history; that does not promise zero retention across all provider systems. The key and provider error payloads are never included in API results or client bundles.

These are experimental model-generated ISL plans over a limited motion library. ID validation establishes playability, not grammatical correctness or fidelity of meaning. Clause text coverage does not prove that every concept was translated. Pronouns, polarity scope, complex questions, regional variation, idioms, spatial agreement and animation accuracy still need linguistic evaluation. The original new motion studies remain **enabled without review**; using AI does not change their review status.

## Verification

`plan.test.ts` covers concept ordering, cues, rejected IDs/revisions, source grounding, clause coverage, name edits and explicit spelling in plan order. The voice-turn route tests cover the complete provider request/response boundary, independent capability flags, transcription followed by planning, HTTP failures, malformed/refused/truncated output, timeout, cancellation and keyless fallback. They use mocked network responses and incur no API charges.

Separate live smoke checks on 2026-12-01 exercised English/Hindi negation, a Hinglish name question, a spelled name and the doctor/pharmacy instruction. Those checks confirm API compatibility and playable output; they are not a linguistic approval or a comprehensive model evaluation. No automated browser end-to-end test was added.
