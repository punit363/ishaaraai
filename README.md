# Ishaara AI

Ishaara is an experimental Indian Sign Language studio for spoken or typed English, Hindi and Hinglish. The playable catalog has 331 lexical signs and 26 alphabet letters. Earlier owner-verified revisions remain intact; the December 1 conversation expansion is explicitly enabled without human review at the owner’s request. The healthcare batch has owner-reported verification recorded against its current revisions. The decision file records these distinct statuses. New installations with an empty decision file have zero playable signs. Draft motion is available immediately in the local review screen.

## Local setup

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

Optional server configuration in the ignored root `.env` or `.env.local`:

```dotenv
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
OPENAI_GLOSS_MODEL=gpt-5.4-mini
```

With either Groq or Gemini configured, microphone input defaults to cloud audio with automatic
language detection. English, Hindi, and Hinglish are the initial target input
languages; other languages depend on the provider. You can select browser speech
instead, with an English/Hindi language selector. Without keys, use browser speech,
text, or OS dictation and the local ISL vocabulary mapper. Browser speech
availability and network requirements depend on the browser.

## Playback

Wispr Flow can dictate into the focused Transcript field. Pasted or bulk-inserted text automatically enters the queue after 500 ms without further input. Normal typing uses Enter or the send button. Keyboard editing, IME composition, deletion, Clear, starting microphone capture and leaving the page cancel pending automatic submission. The browser provides generic insertion events, so this also applies to ordinary pasted text.

The studio keeps FIFO submission order and newest-first history. Replay uses the existing row. Incomplete tracks display Partly signed. Fallback rows offer Retry AI, which requests a new plan in the same row without duplicating the queue. Pause, Resume, Skip and six speeds from 0.5× to 2× share the avatar clock with captions and progress. The default is 1×. History and audio remain in memory until cleared or refreshed.

With `OPENAI_API_KEY` configured, new submissions use AI sentence-to-gloss planning for English, Hindi and Hinglish. For example, “I want water” can become I · Water · Want, and “Who are you?” can become You · Who with question cues. The model receives only the currently playable lexical vocabulary. The server validates its structured plan, then builds captions, timings and motions locally. The studio labels these rows **AI gloss**.

Without the OpenAI key, submissions use the existing local word mapper and curated demo interpretations. If the provider fails, times out or returns an invalid plan, the app uses local lookup and labels the row **Word by word · AI unavailable** for request failures or **Word by word · AI response rejected** for unusable plans. Unsupported meaningful terms remain available in Spelling options, without a confirmation step. AI planning is experimental and does not establish linguistically validated ISL translation.

Names in explicit introductions retain automatic fingerspelling and editable Romanization. Open **Spelling options** to correct a name or explicitly opt into spelling any unsupported word. Each sign and letter requires a current playback decision. Phrase-level decisions apply to the reference catalog, while word playback checks individual signs. Names and partial translations start automatically, including replay. Correcting spelling on an AI result recompiles its saved plan locally, preserving semantic order and cues. Replay uses the saved track and makes no new model request.

The local fallback retains six dedicated receptionist demo interpretations with scoped question expressions and recorded owner approval. AI planning uses its vocabulary and prompt examples for general input, so the resulting sequence can differ from these curated interpretations. Their inventory, exact input variants and reference checklist are in [ISL review](docs/isl-review.md#reception-demo-interpretations). The owner approved the 22 new signs and six interpretations on 2026-11-30. The studio enables those recorded revisions.

## Conversation library

The original expansion added 168 original motion studies across questions, people, actions, communication, education, feelings, places, directions, time, money, travel, objects, food and numerals. [Vocabulary inventory](docs/isl-vocabulary.md) lists every new gloss, aliases, source and variant. Source clips remain remote; footage reuse permission is unresolved. These experimental motions have not received a human reference check or linguistic validation. Company subsequently brought the catalog to 212; the healthcare batch adds 119 more, for 331 lexical signs. See the [healthcare vocabulary and reference inventory](docs/isl-healthcare.md).

Lookup prefers the longest known expression (for example, “how many”, “baad mein” and “raat ka khana”) without joining across punctuation. Numerals 0–10 have individual entries. Longer positive integers of up to 15 digits play digit by digit, including leading zeroes and Devanagari digits; the captions show the individual digits. Signed/decimal values, formatted dates, times and ranges remain unsupported.

The OpenAI planner builds on the stable `ISL:<ID>` vocabulary and current playback decisions. It requests context-sensitive meaning order, appropriate question/negation cues and known sign combinations. Automated checks verify vocabulary and plan structure, not complete linguistic correctness. Vocabulary and original motion studies still limit what the avatar can convey. See [OpenAI ISL planning](docs/openai-isl.md) for configuration, validation, privacy, cost and limitations.

## Implementation and reference review

The voice API retains Groq Whisper and Gemini audio transcription with automatic language detection and provider failover. Transcribed and typed text use OpenAI planning when configured, with local lookup otherwise. Browser speech, OS dictation and typed input still work without a provider key. OpenAI is used for gloss planning only; it does not change speech recognition setup.

The ISL catalog contains original procedural hand motion, nonmanual cues, phrase patterns and source metadata. The normal renderer accepts only ISL motions with a current playback decision, including the explicitly authorized experimental batch. Existing ASL study code is outside the studio translation path. The local reviewer can sample draft poses directly at 30 frame steps per second.

With the dev server running, open [ISL reference review](http://127.0.0.1:3000/dev/isl-review). Decisions are written to `src/lib/isl/decisions.json` for version control and can also be exported as JSON. Deployment reads the decision file present at build time. See the [milestone inventory and review checklist](docs/isl-review.md).

## Checks

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

Unit and route tests cover queue ordering and cancellation, glosses and captions,
provider fallbacks, speech capture, and avatar timelines/rendering fallback.
