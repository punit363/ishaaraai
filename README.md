# Ishaara AI

A voice and text signing studio with an Indian Sign Language (ISL) interface. Speak, type, or
use OS dictation such as Wispr Flow. Transcripts play sequentially through a
procedural avatar with live sign captions and progress across the active row.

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
text, or OS dictation and the built-in rule-based gloss mapper. Browser speech
availability and network requirements depend on the browser.

## Playback

- Translations play in submission order, including when cloud results arrive out of order.
- Skip stops the current transcript and advances. An empty queue stops playback.
- Replay appends a completed or skipped transcript; Retry appends a failed request.
- Unknown Latin words fingerspell; captions show `R-A-M-E-S-H`.
- Original transcripts remain visible. During testing, unsupported text is marked
  `Not signed` rather than silently discarded.
- Clear session stops recording/playback and clears requests, queue, and history.
- Avatar selection and 2D/3D controls preserve the current playback position.
- History and recordings stay in memory and disappear on refresh or Clear session.

## How it works

`useVoiceInput` uses browser SpeechRecognition or records audio with MediaRecorder.
`/api/voice-turn` tries Groq (Whisper transcription and Llama ASL gloss translation),
then Gemini, then local phrase rules when a transcript is available. Cloud requests
send audio or transcript text to the configured providers.

`src/lib/translation` contains the generic schemas, gloss mapping, FIFO queue,
and playback captions. `src/lib/avatar` resolves sign labels and fingerspelling
into hand poses, interpolates a timeline, and renders via WebGL2 or Canvas 2D.

The local mapper handles a bounded vocabulary of everyday Hindi in Devanagari,
existing Romanized Hinglish phrases, and English signs. Unknown Hindi words and
names use approximate Romanized fingerspelling; this represents their spelling,
not an English translation. Hindi numerals are converted to numeric signs.
The local mapper does not provide full sentence translation or ASL grammar. The avatar uses a finite,
procedural vocabulary and simplified poses; linguistic accuracy requires validation.
The interface wording is ISL. This is a presentation-only change: the existing ASL-based provider prompts, hand shapes, vocabulary and fingerspelling remain unchanged. Actual ISL signing still requires adaptation and linguistic validation.

## Checks

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

Unit and route tests cover queue ordering and cancellation, glosses and captions,
provider fallbacks, speech capture, and avatar timelines/rendering fallback.
