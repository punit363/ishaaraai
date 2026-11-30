# ISL milestone and review

Start the app with `pnpm dev` and open [local reference review](http://127.0.0.1:3000/dev/isl-review). Open a reference in another tab. Sara’s preview, speed selector, scrubber and previous/next frame controls work with the keyboard. Production builds and non-loopback hosts cannot use the review page or decision endpoint.

## First five phrases

These are proposed sequences for comparison. Dictionary glosses identify a candidate meaning. Word order and nonmanual scope need a separate phrase-level decision.

| Meaning | Candidate sequence | Compare |
| --- | --- | --- |
| Hello / नमस्ते | Greeting with palms joining | [Initiating conversation in ISL, NCERT](https://www.youtube.com/watch?v=-WRtM-BgNag) |
| My name is … / मेरा नाम … है | Self, name, full spelling | [Name, sign 1](https://www.youtube.com/watch?v=ZlECIvK4NRU) and [ISLRTC alphabet chart](https://cdnbbsr.s3waas.gov.in/s3f7e2b2b75b04175610e5a00c1e221ebb/uploads/2025/06/202506021220778202.pdf) |
| What is your name? / आपका नाम क्या है? | You, name, what, with a question expression | [ISLRTC complete phrase](https://www.youtube.com/watch?v=04qLwQo-2MM) |
| I want water / मुझे पानी चाहिए | Self, water, want | [Water](https://www.youtube.com/watch?v=SlORjr0kUM4) and [Want, desire, wish for](https://www.youtube.com/watch?v=Zux-Hazhhqo) |
| I do not want water / मुझे पानी नहीं चाहिए | Self, water, want, negation, with head movement | Compare the water request above, the [No, not demonstration](https://www.youtube.com/watch?v=BEEOC2ZXhsg), and negation in context in the [ISLRTC teaching modules](https://islrtc.nic.in/online-basic-isl-course-in-self-learning-mode/). Confirm the negative construction before enabling it. |

The initial inventory contains 32 everyday phrase patterns and three constructions with an optional spelled object. It includes six everyday objects in requests, refusals, offers and standalone mentions, with greetings, introductions, yes, no, stop and thanks. All 26 alphabet letters have original pose studies. The review menu identifies signs and whole phrases separately. Each lexical sign opens its chosen ISLRTC performance. The course links are starting points for checking the proposed combinations. Record the specific demonstration or timestamp you used before marking a draft checked.

The project owner confirmed the initial 17 signs and 26 letters together and requested skipping individual review entries. The initial 35 phrase revisions were enabled with a separate “phrase review skipped” decision wherever a phrase-level check was absent. New or changed revisions still require a playback decision.

## Verified everyday objects

The next 12 phrase patterns use three new signs. Each object has a standalone mention, a request (“I want a spoon”), a refusal (“I do not want a spoon”) and an offer (“Do you want a spoon?”). All four accept English, Hindi and Hinglish. For example, “क्या आपको छाता चाहिए?” and “kya aapko umbrella chahiye?” select the same offer.

| Sign | Dictionary performance | Compare on Sara |
| --- | --- | --- |
| Key · चाबी | [ISLRTC, Key](https://www.youtube.com/watch?v=LeroNx_sYRU) | Check the grip and wrist rotation for a physical key. |
| Umbrella · छाता | [ISLRTC, Umbrella, sign 1](https://www.youtube.com/watch?v=1xTATM3v8k4) | Compare the rising hand, the supporting hand and their separation at the end. |
| Spoon · चम्मच | [ISLRTC, Spoon, sign 1](https://www.youtube.com/watch?v=xNjvVLsrfbc) | Follow the hand from chest height toward the mouth and check the grip. |

The project owner verified these three signs and their 12 phrase patterns together. The studio enables the confirmed revisions. The linked dictionary clips demonstrate the individual nouns.

## Reception demo interpretations

The local fallback retains dedicated, exact interpretations of the six requested lines in `src/lib/isl/demo.ts`. Other fallback input uses word-by-word playback. Configured OpenAI planning proposes a new sequence from the playable lexical vocabulary. Case, punctuation, room number “three” and listed Hindi/Hinglish transcription variants are recognized. The pharmacy line accepts both milne/milane and baad/bad in that specific sentence. The fasting demo also accepts the owner-provided capture “kripya cal subah khali pet I hai”. That correction applies only to this complete demo input. Each complete demo requires its own decision and current decisions for every sign and letter. If a dependency is missing, the demo produces no sequence.

Open the local review screen and select each full sentence from the animation menu. Its original Sara animation is playable at slow speed and can be stepped frame by frame.

| Input | Proposed sequence | Specific review |
| --- | --- | --- |
| Hello! Good morning. What is your name? | Namaste · Good · Morning · You · Name · What | Check the morning component against the complete greeting source. Check the transition from greeting to a name question. |
| क्या आपको बुखार या दर्द है? | You · Fever · O-R · Pain, question expression | Confirm that spelling O-R makes the alternative clear. It is a spelled English connector. |
| Aapko kab se fever ho raha hai? | You · Fever · Since · When, question expression | Compare the temporal construction. The linked When entry is for days. Confirm its suitability for asking symptom onset. |
| Okay. Please visit Room Number 3. | Okay · Please · Room · Number · 3 · Go | Check direction, room number and the chosen regional numeral. |
| Doctor se milne ke baad pharmacy se medicine le lijiye. | Doctor · Meet · After · Medicine · Shop · Medicine · Take | Pharmacy is proposed as Medicine + Shop. Confirm the medicine variant, TAKE in this context and the doctor-before-pharmacy order. |
| कृपया कल सुबह खाली पेट आइए। | Please · Tomorrow · Morning · Empty · Stomach · Come | Confirm the instruction means return tomorrow morning on an empty stomach. Standalone कल stays unsupported because it can also mean yesterday. |

The owner approved all 22 new signs and six complete demo interpretations together in chat on 2026-11-30. Decisions record that owner approval for the current revisions. Each batch confirmation applies to its recorded revisions. New lexical sources are listed below, with the publisher's variant labels retained in the catalog. Regional origin is unspecified where absent in the source. Footage reuse permission remains unresolved, and only outbound reference links accompany the original motions.

- [Good](https://www.youtube.com/watch?v=aQEJlg8RhXQ)
- [Morning](https://www.youtube.com/watch?v=L37McuHckSI)
- [Fever](https://www.youtube.com/watch?v=xQIXN-eQZ7I)
- [Pain](https://www.youtube.com/watch?v=BaXoF_r5D4w)
- [Since](https://www.youtube.com/watch?v=SG-B3o7bMAc)
- [When](https://www.youtube.com/watch?v=mPZ37Qlg4B8)
- [Okay](https://www.youtube.com/watch?v=mdghSfzgn_w)
- [Please](https://www.youtube.com/watch?v=vMbLDoCayk8)
- [Go](https://www.youtube.com/watch?v=CMmQ1rh-5hQ)
- [Room](https://www.youtube.com/watch?v=i11LzPy5OPQ)
- [Number](https://www.youtube.com/watch?v=oa1h4fdd6wk)
- [Three](https://www.youtube.com/watch?v=Sh3P9rHIKOM)
- [Doctor](https://www.youtube.com/watch?v=Igfn-ktdtoY)
- [Meet](https://www.youtube.com/watch?v=G7v5KIJAMYY)
- [After](https://www.youtube.com/watch?v=fQcXVe8_ZLw)
- [Medicine](https://www.youtube.com/watch?v=lFyE0xYWW7I)
- [Shop](https://www.youtube.com/watch?v=iwNBFzTrAjk)
- [Take](https://www.youtube.com/watch?v=WTZ8fCnM90g)
- [Tomorrow](https://www.youtube.com/watch?v=0DYb-qL1t0A)
- [Empty](https://www.youtube.com/watch?v=dNZ0oK9jvZs)
- [Stomach](https://www.youtube.com/watch?v=XhiIueAytF4)
- [Come](https://www.youtube.com/watch?v=zobbHZq0U4w)

## Landing greeting question

The two landing examples, “Hello, how are you?” and “नमस्ते, आप कैसे हैं?”, share a new interpretation. The initial implementation played only Namaste and You because HOW was absent. The candidate now has separate Namaste and You + How segments, with a question expression scoped to the question.

HOW and phrase/demo-how-are-you are now enabled without review under the owner’s December 1 authorization. This records permission to play, not a claim that either was reference checked. The reference is the [ISLRTC How meaning explanation](https://www.youtube.com/watch?v=AXe4E38O_ck). It explains the concept, so compare the candidate's isolated articulation and the complete social greeting carefully. Check both palms, wrist turns, placement, movement, and question expression. Mark needs changes if the source does not establish this articulation or if the construction differs.

The English/Hindi landing buttons are playable with the current recorded decisions and eligible component signs. The HOW motion uses new original keyframes. Earlier owner approvals apply to their recorded revisions.

## Review checklist

1. Establish the meaning, source entry and variant. Record the region if the source identifies one. Keep an explicit “unspecified” when it does not.
2. Compare each sign at 0.5×, then step through both hands. Check dominant hand, shape, orientation, location, movement, contact and release. For spelling, compare the [official manual alphabet lesson](https://www.youtube.com/watch?v=0emXzSDO61U), including transitions and repeated letters.
3. Compare the whole phrase at 1×. Check signer perspective, eye and brow behavior, head and torso, word order and emphasis. Contrast both water sentences. Confirm that a viewer can distinguish the question from a statement and a refusal from a request.
4. Enter the actual source, variant and an observation. Save **needs changes** when uncertain. Save **reference checked** only for a revision you personally compared. The review describes your own observation.
5. Review every component and the phrase. Name playback additionally requires all letters in the actual spelling. Try the same meaning in English, Hindi and Hinglish in the studio. Try a mixed-coverage input such as “Hello. I want water.” and confirm the exact output, automatic playback and replay behavior.
6. Inspect the diff of `src/lib/isl/decisions.json` and version your decisions with the animations. **Export decisions** downloads the same JSON. Changed keyframes, sequences, sources or timings invalidate the corresponding revision. Bump the catalog revision seed for shared rig or expression changes.

## Coverage and media

`src/lib/isl/motions.ts` and `conversation-motions.ts` contain authored coordinates and joint rotations. `catalog.ts` associates each motion with its lookup reference and target variant. `translate.ts` compiles covered meanings and checks each dependency. Studio word playback checks each individual sign revision. A missing, stale or negative sign decision omits that word from playback. Phrase sequences remain available as reference studies in the review screen. Cloud services transcribe audio. When configured, OpenAI proposes a sentence plan using eligible lexical IDs; the local vocabulary maps recognized words in input order as fallback. See [OpenAI planning](openai-isl.md).

Reference footage remains on the publisher’s site. Reuse permission for the footage is unresolved. Only original motion data and outbound links ship with the project. [ISLRTC copyright policy](https://islrtc.nic.in/copyright-policy/)


## Conversation expansion (2026-12-01)

The owner requested broad basic-conversation vocabulary and explicitly waived waiting for approval. The 168 new lexical entries and the existing HOW/greeting candidates carry **enabled without review** decisions. Earlier owner confirmations remain unchanged. This status is separate from **reference checked** and **user verified sign**; a current revision is still mandatory and **needs changes** still blocks playback.

See the [categorized inventory, references and sample conversations](isl-vocabulary.md). The selected sources include ISLRTC, RKMVERI and one WinVinaya entry. Each entry identifies its chosen performance; regional origin remains unspecified. Original simplified motion studies approximate the references and need articulation/meaning checks if used beyond experimentation. Dictionary meaning explanations are explicitly identified in the variant field; an explanation alone does not establish the accuracy of the avatar animation. Linked clips are not redistributed and reuse permissions remain unresolved.

Review remains available without becoming a prerequisite for this authorized batch. To improve an entry, select its gloss in the local review screen, compare both hands, finger shape, orientation, contact, movement, timing and nonmanuals using slow playback and frame stepping, then record your actual observation. Use **needs changes** for a questionable motion and **reference checked** only after a personal comparison. Recheck complete constructions separately. This is a reference comparison, not professional validation.
