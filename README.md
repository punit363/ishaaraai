# Ishaara AI

Ishaara is an experimental Indian Sign Language studio for spoken or typed English, Hindi and Hinglish. The project owner confirmed the current signs and letters for playback. The decision file distinguishes sign verification from whole-phrase review. New installations with an empty decision file have zero playable signs. Draft motion is available immediately in the local review screen.

## Local setup

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

Optional cloud configuration in `.env.local`:

```dotenv
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
```

With either key configured, microphone input defaults to cloud audio with automatic
language detection. English, Hindi, and Hinglish are the initial target input
languages; other languages depend on the provider. You can select browser speech
instead, with an English/Hindi language selector. Without keys, use browser speech,
text, or OS dictation and the local ISL vocabulary mapper. Browser speech
availability and network requirements depend on the browser.

## Playback

Wispr Flow can dictate into the focused Transcript field. Pasted or bulk-inserted text automatically enters the queue after 500 ms without further input. Normal typing uses Enter or the send button. Keyboard editing, IME composition, deletion, Clear, starting microphone capture and leaving the page cancel pending automatic submission. The browser provides generic insertion events, so this also applies to ordinary pasted text.

The studio keeps FIFO submission order and newest-first history. Replay uses the existing row. Pause, Resume, Skip and six speeds from 0.5× to 2× share the avatar clock with captions and progress. The default is 1×. History and audio remain in memory until cleared or refreshed.

The current prototype signs recognized words in input order. English, Hindi and Hinglish aliases share the same ISL vocabulary. It plays supported words and displays the exact signing sequence. Unsupported terms remain available in Spelling options. For example, “Who are you?” plays You. This mode demonstrates individual signs and does not construct ISL sentence grammar.

Names in explicit introductions retain automatic fingerspelling and editable Romanization. Open **Spelling options** to correct a name or explicitly opt into spelling any unsupported word. Each sign and letter requires a current playback decision. Phrase-level decisions apply to the reference catalog, while word playback checks individual signs. Names and partial translations start automatically, including replay.

The six receptionist demo lines have dedicated interpretations with scoped question expressions and recorded owner approval. Other input uses word lookup. Their inventory, exact input variants and reference checklist are in [ISL review](docs/isl-review.md#reception-demo-interpretations). The owner approved the 22 new signs and six interpretations on 2026-11-30. The studio enables those recorded revisions.

## Implementation and reference review

The voice API retains Groq Whisper and Gemini audio transcription with automatic language detection and provider failover. Word lookup runs locally after transcription and for typed input. Browser speech, OS dictation and typed input require no provider key.

The ISL catalog contains original procedural hand motion, nonmanual cues, phrase patterns and source metadata. The normal renderer accepts only review-eligible ISL motions. Existing ASL study code is outside the studio translation path. The local reviewer can sample draft poses directly at 30 frame steps per second.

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
