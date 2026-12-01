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
2. `src/lib/translation/openai.ts` builds a compact vocabulary from current playback decisions. It excludes draft, stale, rejected, alphabet and phrase targets. The current library supplies 331 lexical IDs.
3. The Responses request sends the transcript as user data and planner instructions as a developer message. Strict JSON Schema enumerates the allowed lexical IDs and two reserved spelling/omission markers. See the [Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs).
4. `src/lib/isl/plan.ts` validates the complete plan before compiling any motion. Only completed, non-refusal provider responses with one structured text result are accepted. The compiler checks clause coverage/order, name/unknown excerpts against the source, current lexical revisions, basic negation and question invariants, and output bounds.
5. Local catalog functions build `ISL:` tracks, captions and timing. The model supplies no poses, animation durations, arbitrary alphabet sequences or captions.

The plan groups consecutive source clauses and selects an expression cue for each. It can reorder concepts, remove grammatical function words, and compose covered meanings: “pharmacy” can use MEDICINE + SHOP. An unsupported meaningful term stays visible in Spelling options through `$UNKNOWN`. A true person's name uses `$NAME` and local Romanization/fingerspelling. The prompts prohibit substituting unknown concepts with unrelated signs or treating every unsupported word as a name.

## Playback and edits

AI results display **AI gloss** with the exact signing sequence. The existing FIFO scheduler, newest-first history, progress, Pause/Resume, Skip and playback speeds consume the same local track format. Replay uses the existing row and saved track, with no model request.

The result retains its validated plan in memory. Name corrections and explicit unsupported-term spelling recompile that plan locally, maintaining its semantic order and clause cues. They do not re-run word lookup or call OpenAI. Letters still require current playback decisions.

## Failure handling and cost

Each new submission makes one model request, with a 20-second deadline, 4096-token output cap and no automatic retries. The existing 6000-character transcript cap applies after audio transcription too. There is no conversation history chaining or persistent transcript cache. Replaying and editing spelling incur no model request.

Invalid plans, HTTP errors, refusals and incomplete responses produce no model-generated playback. The route uses the existing local translator instead and sets a fallback marker. Studio rows display **Word by word · AI unavailable** for provider failures, or **Word by word · AI response rejected** when a returned plan cannot be used. The user can keep using the app; partial translations and names do not require approval. Clearing/leaving aborts pending provider work; a client-aborted request does not start local fallback playback.

Model calls incur OpenAI API usage charges. Token limits bound each request, but this prototype has no per-user billing quota or authentication layer. Deployment needs usage limits appropriate to its audience before exposing a paid key publicly.

## Privacy and accuracy

Transcript text is sent to OpenAI when the key is configured. Cloud microphone audio continues going only to the selected existing transcription provider. The app keeps queue/history in memory and makes no application-level transcript log. Requests set `store: false` to disable stored Responses history; that does not promise zero retention across all provider systems. The key and provider error payloads are never included in API results or client bundles.

These are experimental model-generated ISL plans over a limited motion library. ID validation establishes playability, not grammatical correctness or fidelity of meaning. Clause text coverage does not prove that every concept was translated. Pronouns, polarity scope, complex questions, regional variation, idioms, spatial agreement and animation accuracy still need linguistic evaluation. The original new motion studies remain **enabled without review**; using AI does not change their review status.

The [healthcare expansion](isl-healthcare.md) adds 119 experimental lexical motions and 27 proposed component combinations. The owner reported verification of the healthcare batch on 2026-12-01; per-sign decisions record **user verified sign** for the current revisions. This is distinct from professional linguistic or clinical validation. The planner receives the healthcare IDs through the existing decision-filtered vocabulary, with combinations filtered by component eligibility. Instructions distinguish common cold/temperature, medicine tablet/device, calendar date/fruit and Hindi sir/head/respectful address. They prohibit adding clinical advice or inventing doses/results, and request preserving food timing, allergies and negation. Unsupported dose, route or frequency that would change an instruction should withhold the affected instruction via `$UNKNOWN`. These are model instructions, not deterministic semantic guarantees. The owner's automatic word fallback remains active and can still play incomplete medical fragments; never rely on it for clinical decisions or medication administration.

## Verification

`plan.test.ts` covers concept ordering, cues, rejected IDs/revisions, source grounding, clause coverage, name edits and explicit spelling in plan order. The voice-turn route tests cover the complete provider request/response boundary, independent capability flags, transcription followed by planning, HTTP failures, malformed/refused/truncated output, timeout, cancellation and keyless fallback. They use mocked network responses and incur no API charges.

Separate live smoke checks on 2026-12-01 exercised English/Hindi negation, a Hinglish name question, a spelled name and the doctor/pharmacy instruction. Those checks confirm API compatibility and playable output; they are not a linguistic approval or a comprehensive model evaluation. No automated browser end-to-end test was added.

### Self-introduction equivalence regression

A live comparison caught a model classification failure: `i am ishaara` returned SELF + `$NAME`, but `mai ishaara hu` returned SELF + `$UNKNOWN` and omitted the name from playback. A second form, `main ishaara hoon`, also incorrectly treated the copula as unsupported. The compiler was correctly applying those differing plans; this was a prompt/context failure.

Planner instructions now describe informal first-person/copula variants, lowercase self-introductions, and Ishaara as a supplied proper name in that context. They distinguish names from states and professions without changing the source transcript or automatically spelling arbitrary unknown terms. No local whole-phrase substitution or model-output repair was added.

Repeat these manual live checks when changing the model or planner prompt. Model classification quality requires a real model call; a mocked correct response cannot reproduce this bug. These checks incur normal API usage and are separate from the offline unit suite.

| Input | Expected concepts | Spelling behavior |
| --- | --- | --- |
| `i am ishaara` | SELF, letters of ISHAARA | Automatic name spelling |
| `mai ishaara hu` | Same as English | No unsupported `hu` |
| `main ishaara hoon` | Same as English | No unsupported `hoon` |
| `mein ishaara hun` | Same as English | Context identifies first-person mein |
| `मैं ishaara हूँ` | Same as English | Exact supplied Latin name retained |
| `mai khush hu` | SELF, HAPPY | No name spelling |
| `mai doctor hu` | SELF, DOCTOR | No name spelling |
| `mai confused hu` | SELF; unsupported confused | Explicit term spelling option only |

All eight cases passed a live provider comparison after the prompt update. This improves the observed equivalence; it does not guarantee deterministic or linguistically correct model output for every introduction.


### Hinglish possession-question regression

For `kya aapke pas car h?`, a live model response incorrectly attached source text to the CAR lexical unit (`text: "car"`) and classified the question as WH. Runtime validation rejected the mixed unit, but the old UI called every fallback “AI unavailable”, obscuring that OpenAI had responded successfully.

The strict provider schema now separates lexical units (playable gloss ID and null text) from name/unknown units (reserved marker and required source text), using nested anyOf branches. The runtime schema enforces the same distinction. A regression fixture contains the exact observed malformed response. The planner also distinguishes initial kya yes/no possession questions from a sentence-final kya asking what is possessed. Live checks return YOU CAR HAVE with a polar cue for the owner’s sentence and its English equivalent, and YOU HAVE WHAT with a WH cue for `aapke pas kya hai?`.

Invalid plans remain blocked and fall back to local lookup. Their rows now say **AI response rejected**, while actual request failures retain **AI unavailable**. Old history rows keep their originally computed results; replay reuses that track. After updating the app, submit the sentence again to request a new plan.


### Company question, coverage and retry

The screenshot `konsi company mein kaam krte ho?` showed a local fallback signing only Inside and Work. A fresh provider trace understood the WH question but lacked COMPANY and added a literal INSIDE for the grammatical postposition mein. The historical provider failure itself cannot be reconstructed from that screenshot. The catalog now includes an original, experimental Company study linked to the ISLRTC Company entry, enabled without review under the owner’s library-expansion authorization. This is not a human-verified animation.

The planner distinguishes employment affiliation from physical containment and infers the addressed person from informal verb forms. Live checks of the Hinglish question, its English equivalent and the Hindi-script form returned YOU COMPANY WORK WHICH, with WH cues and no omissions. This fixes the observed coverage gap and mapping; it does not establish broad translation accuracy.

The owner chose to retain automatic word-by-word playback on AI failure. Incomplete results now display **Partly signed**, while Spelling options retain omitted terms. After fallback playback, **Retry AI** requests a new interpretation in the same history row. It uses the retained transcript when available, avoids retranscribing audio unnecessarily, and is disabled while the queue is busy. Replay continues to reuse the stored track without a provider call. Reducer tests cover retry replacement and FIFO/busy-state preservation.
