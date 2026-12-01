# Ishaara AI — Design system

This document describes the current product design and the rules for extending it.
Use the running application and the source files listed below when implementation
and older design notes disagree.

## Product and audience

Ishaara makes spoken or typed words visible through a signing avatar, captions,
and fingerspelling. It is intended for everyday communication by any user; the
interface is not specific to hospitals or another industry.

The main journey is landing page → signing studio → speak or type → watch the
avatar sign → follow the transcript and progress → replay or continue.

Use **experimental ISL prototype** in the studio. Explain coverage at the point of use. A human reference check applies to the recorded variant and animation revision. Keep unauthorised draft motion in the local review workspace. The owner-authorized conversation expansion uses a separate “enabled without review” decision; that status permits playback without claiming a human check. Show an explicit empty result when a phrase has no playable components.

## Visual direction

Warm, expressive, approachable, and light mode only. Rounded chocolate lettering,
peach surfaces, and an illustrated signing character carry the identity. The
landing mosaic is the main visual device; the studio shares its colors and type
while prioritizing readable inputs and playback controls.

Keep real product behavior visible. Use the working signing demo rather than
invented testimonials, usage figures, or accuracy claims.

## Color palette

| Role              | Value     | Use                                                     |
| ----------------- | --------- | ------------------------------------------------------- |
| Chocolate         | `#482419` | Main text, icons, primary actions                       |
| Muted chocolate   | `#795142` | Supporting text and labels                              |
| Cream             | `#fff5e9` | Landing background, light panels, primary button labels |
| White             | `#ffffff` | Studio page background                                  |
| Tile surface      | `#ffebdc` | Mosaic cells, studio header and composer                |
| Peach             | `#ffc3a5` | Interactive tiles, progress fill, selected menu options |
| Input surface     | `#fffaf5` | Text fields and select triggers                         |
| Control border    | `#c8a48e` | Form controls                                           |
| Soft border       | `#eed6c6` | Transcript separators                                   |
| Violet            | `#7133a5` | Visible focus treatment                                 |
| Error / recording | `#972f40` | Errors and active microphone state                      |
| Sara backdrop     | `#ffebd1` | Bright apricot behind Sara                              |

Gold, violet, and rose also appear in Sara's artwork. These illustration colors
are not a reason to add gradients to ordinary UI text or controls. Her 3D backdrop
uses apricot with a yellow halo; the 2D fallback uses a matching palette.

The landing wrapper and board backing are transparent. Gaps show the cream page
background; transparent does not mean visually colorless. Do not add a white
rectangle behind the board or white borders around its cells.

## Typography and identity

- **Nunito:** rounded display face; headings and wordmarks, generally weights
  800–900. Loaded weights are 600, 700, 800, and 900.
- **DM Sans:** body copy, captions, form controls, and supporting labels.
- Shared font definitions live in `src/app/fonts.ts` through `next/font/google`.
- Landing wordmark: waveform icon, lowercase **ishaara**, small raised **ai**.
- Studio wordmark: waveform icon, **Ishaara**, raised **ai**, then **Studio**.
- Preserve accessible home-link labels when changing visual wordmarks.

Hero type scales with the square tile size rather than a single fixed desktop
font size. Supporting copy must remain readable without clipping at narrow widths.

## Landing page

### Header and mosaic

The header contains the wordmark, The idea, How it works, and Open signing studio.
On narrow screens the navigation can wrap. Do not add a microphone bar below the
mosaic.

The header and board share a `100svh` frame. `fitHeroBoard` selects rows, columns,
and tile size to use the available space while keeping every cell square.

- Grid gap: **2px**.
- Maximum tile size: **160px** on desktop, **125px** on phone.
- Phone layout threshold: **600px**.
- Minimum grid: six columns / five rows on desktop; three columns / six rows on
  phone. Extra cells adapt the composition to the viewport.
- Board frame padding: 16px on desktop, with a 20px bottom inset; phone uses 12px
  top, 10px sides, and 18px bottom.
- Typical tile corners: 18px desktop, 14px phone.
- The board surface uses one alpha-aware `drop-shadow`, rather than a rectangular
  backing shadow or individual tile shadows.

The headline **A voice / you can / see.** spans multiple tiles. Headline and
caption share a mask aligned to the first two columns and three rows, so seams
and rounded cutouts remain visible through the lettering. Do not return each
headline line to an isolated small text card.

Sara uses the native studio renderer, clipped through an SVG mask matching the
board cells. Exclude cells occupied by text, letters, portraits, and controls from
that mask. Do not replace her with a generated pose sheet or crossfading images.

Current interactive cells:

- Language tile at the upper right; cycles English → Hindi → Hinglish with a
  corner arrow and a full tile flip, including visible side edges.
- **S-A-R-A** reads vertically beneath the language tile, one letter per cell.
- Friend tile uses a people icon and triggers the “Hello friend” example.
- Hello tile occupies the bottom row, one column left of the language column.
- Heart tile triggers “I love you”; waveform tile triggers an example phrase.
- Sara's small portrait links to the studio. Sasha's portrait is not shown in the
  landing mosaic; Sasha remains available in the studio avatar selector.

On phones, Sara's portrait and the friend tile move into the left column below
the copy so they do not cover the vertical name. Preserve these relationships
when adding cells or adjusting breakpoints.

### Page continuation

After the mosaic, the page introduces the communication idea, provides a working
phrase demo, explains the flow, offers English/Hindi/Hinglish examples, demonstrates
fingerspelling, answers FAQs, and ends with the studio call to action and footer.

Use **ISHARAA** for the landing fingerspelling example, with hyphenated captions.
The final call to action has no colored backing panel. FAQs use native `details`
and `summary` behavior. Maintain one-time scroll reveals with reduced-motion
fallbacks; content must remain accessible without animation.

## Signing studio

The studio uses a white page, a peach header, cream panels, and chocolate controls.
It has no separate visible “Signing studio / Your words, in motion.” introduction;
a screen-reader heading still identifies the page.

Desktop layout pairs the signing stage with the input and transcript column.
The shell is capped at 1480px, with 24px panel gaps and generally 20px panel corners.
At 760px and below, the layout becomes one column. The avatar canvas is capped at
480px high on desktop and 320px on mobile.

The studio stays within `100dvh` without page scrolling. Transcript rows scroll
inside their panel while its heading stays visible. On small screens, the input
panel can also scroll internally so its controls remain reachable.

The input panel contains speech provider and language selectors, a microphone
button, transcript entry, and submission control. Cloud audio can detect languages
when configured; browser speech exposes English/Hinglish and Hindi/Hinglish
choices. Text and OS dictation remain usable input paths. Bulk dictation and paste insertions submit automatically after 500 ms of settled text. Normal keystrokes keep manual submission. Keyboard edits, composition, deletion, Clear, new microphone capture and unmount cancel pending automatic submission. Enter cancels the timer before submitting, preventing duplicate queue entries. The composer explains the automatic dictation/paste behavior.

The stage contains the rendered avatar, current sign caption, skip control,
avatar selector, Pause/Resume, playback speed, and 3D/2D switch. Sara is the default renderer (`0`); Sasha uses
stable renderer ID `2`. Switching avatars must not reinterpret IDs or reset the
current playback position.

### Transcript behavior

- New submissions play sequentially in submission order, even if processing
  finishes out of order. The queue never automatically skips a transcript.
- History is displayed newest-first; visual ordering does not change FIFO playback.
- The active transcript shows a fill indicating playback progress.
- Skip stops the active transcript and advances; an empty queue stops playback.
- Replay plays the existing transcript without adding another queue/history row.
  It is unavailable while another item is active or pending.
- Place Replay at the right end of its row to keep transcript height compact.
- Keep the original transcript visible. Show the exact signing sequence below each transcript. Play supported words automatically, including replay. Offer unsupported terms through Spelling options.
- Offer editable Roman spelling for names, with hyphenated captions. Other unsupported words require explicit fingerspelling. Omit a complete name or spelled word when one of its letters is unavailable. Continue with other playable words.
- Keep speeds and pause on the same media clock as the face, hands, captions and progress. The studio starts at 1×. The review screen opens paused at 0.5× and offers 1/30-second steps.
- Clear session stops capture/playback and clears the in-memory session.

## Controls and accessibility

Use the shared `ThemedSelect` component for dropdowns. It provides cream menus,
peach highlights, chocolate labels, selected checkmarks, and violet focus rings.
Menus are portaled and positioned against viewport bounds. Preserve arrow-key,
Home/End, typeahead, Enter, Escape, Tab, and outside-click behavior.

Primary actions use chocolate fills and cream labels; destructive session clearing
uses a quiet outlined control. Keep recording and disabled states distinct.
Target at least 44px for primary controls and select options. The compact 3D/2D
segmented control currently uses 36px buttons; retain visible labels and avoid
shrinking it further.

Use semantic buttons, links, headings, labeled inputs, accessible playback progress,
and visible keyboard focus. Decorative icons are hidden from assistive technology;
icon-only actions have descriptive accessible names. Preserve skip-to-content
navigation and the studio's screen-reader heading.

## Motion and avatar rendering

UI motion should clarify state: whole-tile language flips, subtle hover/press
feedback, menu chevron rotation, and progress fills. Respect
`prefers-reduced-motion`; the language face changes without animated travel.

The avatar uses procedural hand geometry and pose timelines, rendered with WebGL2
and a Canvas 2D fallback. Preserve the shortened palms, smaller hand scale, and
shaped wrist transitions when extending gestures.

Playback completion retains the final sign for 0.3 seconds, blends toward rest
for 0.45 seconds with up to 0.12 seconds of turn adjustment, then allows 0.45 seconds
for spring settling. New tracks preserve spring continuity instead of snapping.
Keep these values centralized in `src/lib/avatar/timing.ts`.

## Implementation map

| Concern                               | Source                                                     |
| ------------------------------------- | ---------------------------------------------------------- |
| Landing composition and letters       | `src/components/LandingHero.tsx`                           |
| Responsive square-grid calculation    | `src/lib/hero-board.ts`                                    |
| Mosaic layout, masks, and typography  | `src/styles/landing-hero.css`                              |
| Landing sections and examples         | `src/components/LandingPage.tsx`                           |
| Landing section styles                | `src/styles/landing.css`                                   |
| Language tile interaction             | `src/components/LanguageTile.tsx`                          |
| Native hero avatar                    | `src/components/SaraHeroAvatar.tsx`                        |
| Studio queue, capture, and history UI | `src/components/SigningWorkspace.tsx`                      |
| Stage and avatar controls             | `src/components/AvatarStage.tsx`                           |
| Studio styling                        | `src/styles/studio.css`, `src/styles/globals.css`          |
| Dropdown behavior and appearance      | `src/components/ThemedSelect.tsx`, `src/styles/select.css` |
| Avatar geometry, art, and animation   | `src/lib/avatar/`                                          |
| Glosses, queue, and captions          | `src/lib/translation/`                                     |

## Verification for design changes

Inspect the rendered page at desktop, tablet, and phone widths, including 1440px,
733px, and 390px. Include a short landscape viewport when changing the mosaic.
Check square cells, visible seams, complete vertical lettering, uncut headline
edges, one-screen board fit, and absence of horizontal overflow.

For studio changes, inspect narrow header wrapping, keyboard focus, dropdown
placement, transcript row actions, and readable captions. Exercise relevant user
flows manually; automated end-to-end tests require the user's permission under
this repository's working principles.

Run `pnpm check` for code changes and `pnpm test` when behavior changes. Use
`pnpm build` when route, asset, or bundling changes warrant production verification.
Do not claim these checks passed unless their results were observed.

Translations start automatically, including names, partial translations and replay. Transcript history displays the exact signing sequence during playback. Pause and Resume remain available, and history shows Paused when the user pauses playback.

The local fallback translation mode plays recognized English, Hindi and Hinglish words in input order. Unsupported words can be explicitly fingerspelled through Spelling options. The catalog's reviewed phrase studies remain in the local review screen. Studio playback checks each individual sign revision. The product identifies this as experimental vocabulary playback because it does not construct ISL sentence grammar.

The six requested receptionist demo lines use dedicated interpretation tracks. Their input variants are explicit in the demo inventory. These tracks preserve the room numeral, symptom alternative, temporal question, doctor/pharmacy order and empty-stomach instruction. Each full interpretation and its component signs require current decisions before studio playback. All other input uses word playback.


## Expanded ISL vocabulary (2026-12-01)

The catalog now exposes 331 lexical gloss IDs plus 26 alphabet letters. The new conversation entries live in `src/lib/isl/conversation.ts`, with original motion studies in `conversation-motions.ts` and shared hand primitives in `hand-poses.ts`. Each entry retains its reference publisher, selected performance, unspecified regional origin, caption and multilingual aliases. The reference inventory is in [ISL vocabulary](docs/isl-vocabulary.md).

The owner explicitly authorized enabling the new batch without waiting for approval. Its decisions use **enabled without review**, with revision checks and a note distinguishing authorization from reference checking. Existing decisions and motions retain their revisions. Missing, stale and needs-changes decisions continue to prevent playback. The HOW motion and its landing greeting interpretation are included in this authorization. Review tools remain available in local development.

The healthcare extension adds 119 lexical entries in `healthcare.ts` and original provisional keyframes in `healthcare-motions.ts`, merged into the same conversation registry. It covers staff, symptoms, anatomy, conditions, examinations, medicine, care and hospital visits. Reference stills informed key poses. On 2026-12-01 the owner reported verification of this healthcare batch; its 119 lexical decisions now use **user verified sign** for their current revisions. The confirmation also covers the 27 listed combinations, as recorded in the healthcare inventory. This is owner-reported verification, not independent professional or clinical validation. The existing 292 target revisions remain intact.

`healthcare-expressions.ts` defines 27 proposed compositions such as Blood + Check and Chest + Pain. These are separately documented constructions, not invented dictionary entries. The local mapper chooses the longest complete expression without crossing punctuation or name boundaries. Every component must have a current playback decision; a missing or stale component withholds the whole expression. Name correction and explicit optional fingerspelling remain available. The AI planner receives the same expanded allowlist and only compositions whose components are currently playable. See [healthcare inventory and limitations](docs/isl-healthcare.md).

Medical meaning guidance distinguishes illness from temperature, pills from devices and calendar dates from fruit, and preserves food timing, allergies and negation. The planner is instructed to withhold an affected instruction if unsupported dosage or frequency would change its meaning. This is prompt guidance, not a guarantee: automatic local word fallback still plays recognized fragments at the owner's request, including fragments of medication instructions. It must not be treated as reliable clinical interpretation.

Word lookup chooses the longest registered expression and never joins across punctuation or a detected name. WH signs carry the existing question-expression cue. Positive digit strings use the numeral library, preserve leading zeroes and expose each digit in the signing sequence. Unsupported signed values, decimals, numeric formatting and strings over 15 digits stay in Spelling options. Captions and the existing media clock continue to own progress, pause, speed and replay.

OpenAI sentence-to-gloss planning now builds on these IDs as described below. The local fallback retains input word order outside curated demos; its ambiguity and grammar are unresolved. For example, standalone kal remains unsupported, mein maps to the Hindi locative, and English auxiliary do before a pronoun/not is excluded from numeral lookup. These limited rules do not constitute sentence understanding. No change to the visual theme, viewport, queue or transcription setup accompanies this library expansion.


## OpenAI sentence planning (2026-12-01)

With the server-only OPENAI_API_KEY configured, `/api/voice-turn` sends transcript text and a compact playable vocabulary to the Responses API. The default model is gpt-5.4-mini, overridable with OPENAI_GLOSS_MODEL. The existing microphone and transcription settings stay independent. The composer announces AI sentence-to-gloss planning after capability detection; transcript rows display **AI gloss**. The visual theme and fixed viewport remain unchanged.

The model emits source-grounded clauses, ordered gloss units and existing expression cues. It cannot supply animation parameters, timing, captions, arbitrary letters or unknown sign IDs. The compiler validates every clause and lexical dependency before producing local tracks. Missing/stale/needs-changes motions remain unavailable. Known negation expressions require NEG, explicit questions require a question cue and WH clauses require a WH sign. These checks catch some semantic failures; they cannot certify grammar or faithfulness.

Names use a reserved plan unit, local Romanization and the existing editable hyphenated captions. Unknown terms use a separate unit and require an explicit fingerspelling option. Corrections recompile the saved plan and preserve its sign order and clause expressions. Replay preserves its row and reuses the saved track. The existing FIFO scheduler and single playback clock still own progress, skip, pause/resume and all speeds.

Each new submission makes at most one planning request, with a 20-second provider deadline and 4096-token output cap. Abort cancels work and does not produce fallback playback. Missing configuration selects local lookup; provider errors or invalid plans select local lookup and label the result **Word by word · AI unavailable** for provider failures or **Word by word · AI response rejected** for unusable plans. There is no approval dialog or partial-translation warning.

The key stays on the server, with `.env` and `.env.local` ignored by Git. Transcript text goes to OpenAI when planning is configured. Requests use store:false and no conversation chaining; this disables stored Responses history, not all provider retention. The app keeps its queue/history in memory. See [OpenAI implementation notes](docs/openai-isl.md).


## Coverage labels and AI retry

Automatic word fallback remains enabled by owner choice. Completed tracks with omitted terms display **Partly signed**. This describes coverage without adding a warning dialog or confirmation. Fallback history rows offer **Retry AI** as well as Replay, grouped at the right edge. Retry replaces the result in its existing row and is disabled during pending or active playback; it does not add a duplicate queue entry. Replay continues using the saved track. Company is now a source-linked experimental library entry, bringing the lexical catalog at that stage to 212; its motion has not been human reference checked.
