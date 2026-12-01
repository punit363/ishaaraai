# Experimental ISL healthcare vocabulary

The December 1 expansion adds **119 lexical entries** and **27 proposed combinations**, bringing the complete library to **331 lexical entries plus 26 letters**. Earlier signs such as Doctor, Fever, Pain, Medicine, Hospital, Stomach, Before and After remain available. English, Hindi and Hinglish aliases support local lookup; the AI planner uses the same currently playable IDs.

The owner reported “i have verified these” on 2026-12-01 for this healthcare batch. All 119 new lexical entries now have **user verified sign** decisions tied to their exact animation revisions. The same confirmation covers the 27 listed combinations; it is recorded here because combinations have no standalone catalog target. This records the owner’s reported verification, not independent professional, linguistic or clinical validation. Original key poses were informed by reference stills. Reference footage reuse permissions remain unresolved.

## Sources and implementation

- [ISLRTC dictionary](https://islrtc.nic.in/isl-dictionary/) and [official searchable dictionary](https://divyangjan.depwd.gov.in/islrtc/) provide the primary reference collection; RKMVERI references fill selected gaps. Individual performances are linked below. Medical meanings and homonyms must be checked in their full context.
- Metadata, aliases and selected variants: [healthcare.ts](../src/lib/isl/healthcare.ts).
- Original procedural animation studies: [healthcare-motions.ts](../src/lib/isl/healthcare-motions.ts), using the existing Sara renderer and hand primitives.
- Constructed expressions: [healthcare-expressions.ts](../src/lib/isl/healthcare-expressions.ts). A construction has no separate dictionary-sign or approval record: each component keeps its own source and playback decision.
- Revision, source, variant, review status and outstanding work: [decisions.json](../src/lib/isl/decisions.json). Earlier 292 target revisions were preserved.
- Only reference links ship. Reference footage/thumbnail redistribution permissions remain unresolved; no footage or thumbnails are included in the repository.

## Conversation examples

These are test inputs and suggested concept sequences, not professionally validated clinical interpretations. The AI may order concepts differently. Local fallback keeps recognized words/combinations in input order and leaves grammatical/unsupported words in Spelling options.

| English | Hindi / Hinglish | Concepts to inspect |
| --- | --- | --- |
| I have cough and fever | मुझे खांसी और बुखार है / mujhe khansi aur bukhar hai | Self, cough, fever |
| I am allergic to medicine | मुझे दवा से एलर्जी है / mujhe dawa se allergy hai | Self, medicine, allergy |
| Do you have diabetes? | क्या आपको डायबिटीज है? | You, diabetes, polar question |
| Where is the laboratory? | लैब कहाँ है? / lab kahan hai | Lab, where |
| I want a wheelchair | मुझे व्हीलचेयर चाहिए / mujhe wheelchair chahiye | Self, wheelchair, want |
| Chest pain | सीने में दर्द / seene mein dard | Chest, pain |
| I feel dizzy and vomit | मुझे चक्कर और उल्टी / mujhe chakkar aur ulti | Self, dizzy, vomit |
| Please check blood pressure | कृपया ब्लड प्रेशर जांचें | Please, blood pressure, check |
| Blood test and urine sample | खून की जांच और पेशाब का नमूना | Blood, check, urine, sample |
| Prescription and report | रिपोर्ट और दवा का पर्चा / report aur dawa ka parcha | Report, prescription |
| Wash your hands | हाथ धोइए / haath dhoiye | Wash hands |
| After food, take medicine | खाने के बाद दवा लीजिए / khane ke baad dawa lijiye | Food, after, medicine, take |
| Do not take medicine before food | खाने से पहले दवा नहीं / khane se pehle dawa nahi | Food, before, medicine, negation |

## Coverage boundaries

- No source-supported entry was established for generic oxygen, capsules, dose units, admission/discharge or surgery in this batch. Do not fabricate a sign or borrow a banking/mathematics meaning. Scan, operation, specialist, tongue and crutches candidates were excluded because the available stills/meaning or rig support were insufficiently clear.
- Temperature COLD remains distinct from COMMON-COLD (illness); medicine TABLET is not a device; DATE is a calendar concept. A local word mapper cannot reliably disambiguate standalone homonyms such as English cold, tablet or Hindi sir. Use explicit terms/context and inspect the signed sequence.
- Compositions such as SICK + PERSON for patient and EAR + CHECK for hearing test are provisional approximations. They are not evidence of dictionary or community acceptance, and may not retain the intended clinical meaning.
- Numerical doses, dosing frequency, routes, units, test values, diagnosis and instructions remain incomplete. Positive integer digits are supported, but that does not make an instruction such as “2 tablets twice daily” supported. Decimal, signed and date/time expressions are not converted into altered integers.
- The AI prompt requests withholding an affected instruction when a missing dose/frequency/route changes meaning. Runtime validation verifies structure, eligible vocabulary and limited question/negation safeguards; it cannot prove medical semantic equivalence. The owner's automatic local word fallback remains enabled and can play misleading fragments. Inspect actual captions and source transcript; this prototype is unsuitable as a substitute for clinical interpretation.
- Sara's current upper-body rig and simplified finger geometry limit contact, anatomy location, fluidity and nonmanual detail. New motion studies require full-motion comparison, not merely checking that an animation moves.

## Review checklist

The owner has reported verification of this batch. Keep this checklist for future changes; a changed animation revision requires a new decision. The agent has not independently certified the signs or combinations.

Use the local-only [reference review screen](http://127.0.0.1:3000/dev/isl-review). Select a healthcare entry, open its linked full performance, and compare at 0.5× and frame by frame. Check:

1. Intended medical sense and selected regional/performance variant.
2. Dominant hand and mirrored viewing convention; all fingers and thumb positions.
3. Palm orientation, body location, contact, two-hand relationship, movement path and repetition.
4. Timing, transitions, facial expression and body movement against the full clip.
5. Sentence meaning, negation, question scope, allergies and food timing in all three input languages; assess combinations separately.
6. Mark needs changes where uncertain. Use reference checked only after an actual comparison; export/save decisions for the exact animation revision. This is the owner's reference check, not professional validation.

## Verification (2026-12-01)

- 203 unit/route tests passed, including all lexical aliases, all 27 expression alias sets, stale-component withholding, preserved name edits, numeric boundaries, AI allowlisting and original finite avatar geometry. Typecheck, lint and production build passed.
- All 292 pre-expansion target revisions remained unchanged.
- Live OpenAI smoke checks recognized cough/fever, medicine allergy, laboratory location, after-food instructions, medicine negation and blood tests; an unsupported “Take 2.5 mg twice daily” instruction was withheld. Follow-up English/Hindi/Hinglish symptom checks all retained SELF, COUGH and FEVER; the English response additionally used HAVE. These are sampled results, not deterministic linguistic guarantees.
- Manual rendered checks at desktop 1280×720 and mobile 390×844 showed new healthcare captions, moving Sara, advancing progress and unchanged theme. No browser console errors were captured. No automated end-to-end tests were added.
- Automated and rendered checks do not establish sign correctness. Owner verification is recorded separately above and in the per-sign decisions; professional linguistic and clinical validation are not claimed.

## Proposed compositions

Each component below links to its own selected performance. The owner reported verification of these combinations on 2026-12-01. They remain constructed sequences, not separately sourced dictionary entries or professionally validated interpretations.

| Expression | Component signs and references | Input aliases |
| --- | --- | --- |
| Patient | [SICK](https://www.youtube.com/watch?v=z_WykkCqulk) + [PERSON](https://www.youtube.com/watch?v=5blOEOqlkZ0) | patient · patients · मरीज · मरीज़ · रोगी · mareez · mariz · rogi |
| Blood test | [BLOOD](https://www.youtube.com/watch?v=_z-Ry3er2_k) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | blood test · blood tests · खून की जांच · खून की जाँच · रक्त जांच · khoon ki jaanch · blood ki janch |
| Urine test | [URINE](https://www.youtube.com/watch?v=muZYTR0Snk4) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | urine test · urine tests · पेशाब की जांच · पेशाब की जाँच · peshab ki jaanch |
| Pregnancy test | [PREGNANCY](https://www.youtube.com/watch?v=DHn3yAr0DqI) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | pregnancy test · गर्भावस्था की जांच · pregnancy ki janch |
| Blood sample | [BLOOD](https://www.youtube.com/watch?v=_z-Ry3er2_k) + [SAMPLE](https://www.youtube.com/watch?v=v_Tlxkgwzug) | blood sample · blood samples · खून का नमूना · khoon ka namuna |
| Urine sample | [URINE](https://www.youtube.com/watch?v=muZYTR0Snk4) + [SAMPLE](https://www.youtube.com/watch?v=v_Tlxkgwzug) | urine sample · पेशाब का नमूना · peshab ka namuna |
| Blood sugar | [BLOOD](https://www.youtube.com/watch?v=_z-Ry3er2_k) + [SUGAR](https://www.youtube.com/watch?v=knDXwoLESEc) | blood sugar · ब्लड शुगर · खून में शुगर · khoon mein sugar |
| Dental check | [TOOTH](https://www.youtube.com/watch?v=BJPt1ZgaZ9g) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | dental check · dental checkup · दांतों की जांच · दांतों की जाँच · danton ki janch |
| Eye check | [EYE](https://www.youtube.com/watch?v=w0Z2yfGcCW8) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | eye test · eye check · आंखों की जांच · आँखों की जाँच · aankhon ki jaanch |
| Hearing check | [EAR](https://www.youtube.com/watch?v=3jg1TpRzkGs) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | hearing test · ear check · कान की जांच · kaan ki janch |
| Chest pain | [CHEST](https://www.youtube.com/watch?v=ddanfdSlKGA) + [PAIN](https://www.youtube.com/watch?v=BaXoF_r5D4w) | chest pain · छाती में दर्द · सीने में दर्द · seene mein dard · chhati mein dard |
| Sore throat | [THROAT](https://www.youtube.com/watch?v=Bc5uO2zRNJA) + [PAIN](https://www.youtube.com/watch?v=BaXoF_r5D4w) | sore throat · throat pain · गले में दर्द · gale mein dard |
| Earache | [EAR](https://www.youtube.com/watch?v=3jg1TpRzkGs) + [PAIN](https://www.youtube.com/watch?v=BaXoF_r5D4w) | earache · ear pain · कान में दर्द · kaan mein dard |
| Toothache | [TOOTH](https://www.youtube.com/watch?v=BJPt1ZgaZ9g) + [PAIN](https://www.youtube.com/watch?v=BaXoF_r5D4w) | toothache · tooth pain · दांत में दर्द · दाँत में दर्द · daant mein dard |
| Stomachache | [STOMACH](https://www.youtube.com/watch?v=XhiIueAytF4) + [PAIN](https://www.youtube.com/watch?v=BaXoF_r5D4w) | stomachache · stomach ache · stomach pain · पेट में दर्द · pet mein dard |
| Arm pain | [ARM](https://www.youtube.com/watch?v=c6-NB5Yrrdo) + [PAIN](https://www.youtube.com/watch?v=BaXoF_r5D4w) | arm pain · बांह में दर्द · baanh mein dard |
| Emergency room | [EMERGENCY](https://www.youtube.com/watch?v=hnwJMWsU8tg) + [ROOM](https://www.youtube.com/watch?v=i11LzPy5OPQ) | emergency room · आपातकालीन कक्ष · इमरजेंसी रूम |
| Hospital room | [HOSPITAL](https://www.youtube.com/watch?v=QPwNEJn87pI) + [ROOM](https://www.youtube.com/watch?v=i11LzPy5OPQ) | hospital room · अस्पताल का कमरा · aspatal ka kamra |
| Dental clinic | [TOOTH](https://www.youtube.com/watch?v=BJPt1ZgaZ9g) + [CLINIC](https://www.youtube.com/watch?v=D20jrJs_BNQ) | dental clinic · दांतों का क्लिनिक · danton ka clinic |
| Health insurance | [HEALTH](https://www.youtube.com/watch?v=L4hUGjBoHhM) + [INSURANCE](https://www.youtube.com/watch?v=wFVLswbyZOc) | health insurance · medical insurance · स्वास्थ्य बीमा · swasthya bima |
| Doctor appointment | [DOCTOR](https://www.youtube.com/watch?v=Igfn-ktdtoY) + [APPOINTMENT](https://www.youtube.com/watch?v=c4HojUA2FGE) | doctor appointment · doctor's appointment · डॉक्टर की अपॉइंटमेंट · doctor ki appointment |
| Follow-up check | [AGAIN](https://www.youtube.com/watch?v=aO1B2sAfigI) + [CHECK](https://www.youtube.com/watch?v=eOo4wgUNWXg) | follow up · follow-up · followup · दोबारा जांच · दोबारा जाँच · dobara jaanch |
| Lab report | [LAB](https://www.youtube.com/watch?v=2HZkAQx4QXg) + [REPORT](https://www.youtube.com/watch?v=CasOkkSNwmA) | lab report · laboratory report · लैब रिपोर्ट |
| After food | [FOOD](https://www.youtube.com/watch?v=IVY4EYIVHMI) + [AFTER](https://www.youtube.com/watch?v=fQcXVe8_ZLw) | after food · after meals · after eating · खाने के बाद · khane ke baad · khaane ke baad |
| Before food | [FOOD](https://www.youtube.com/watch?v=IVY4EYIVHMI) + [BEFORE](https://www.youtube.com/watch?v=pwmFabvAS3k) | before food · before meals · before eating · खाने से पहले · khane se pehle · khaane se pehle |
| Empty stomach | [EMPTY](https://www.youtube.com/watch?v=dNZ0oK9jvZs) + [STOMACH](https://www.youtube.com/watch?v=XhiIueAytF4) | empty stomach · खाली पेट · khali pet · khaali pet |
| Take medicine | [MEDICINE](https://www.youtube.com/watch?v=lFyE0xYWW7I) + [TAKE](https://www.youtube.com/watch?v=WTZ8fCnM90g) | take medicine · take your medicine · दवा लीजिए · दवाई लीजिए · दवा लें · dawa lijiye · dawai lijiye |

## Healthcare / Body

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `ARM` — Arm | arm · arms · बांह · बाँह · baah · baanh | [ISLRTC](https://www.youtube.com/watch?v=c6-NB5Yrrdo) · ISLRTC “Arm”, selected performance. Regional origin unspecified. |
| `BLOOD` — Blood | blood · खून · रक्त · khoon · khun · rakt | [ISLRTC](https://www.youtube.com/watch?v=_z-Ry3er2_k) · ISLRTC “Blood”, selected performance. Regional origin unspecified. |
| `BONE` — Bone | bone · bones · हड्डी · हड्डियाँ · haddi · haddiyan | [ISLRTC](https://www.youtube.com/watch?v=jLr6GA-anhg) · ISLRTC “Bone”, selected performance. Regional origin unspecified. |
| `BRAIN` — Brain | brain · दिमाग · मस्तिष्क · dimag · dimaag | [ISLRTC](https://www.youtube.com/watch?v=G7LqVtoayeo) · ISLRTC “Brain”, selected performance. Regional origin unspecified. |
| `CHEST` — Chest | chest · छाती · सीना · chhati · chati · seena | [RKMVERI](https://www.youtube.com/watch?v=ddanfdSlKGA) · RKMVERI “Chest”, selected performance. Regional origin unspecified. |
| `EAR` — Ear | ear · ears · कान · kaan · kan | [ISLRTC](https://www.youtube.com/watch?v=3jg1TpRzkGs) · ISLRTC “Ear”, selected performance. Regional origin unspecified. |
| `ELBOW` — Elbow | elbow · कोहनी · kohni | [RKMVERI](https://www.youtube.com/watch?v=1pTz3GSNi6w) · RKMVERI “Elbow”, selected performance. Regional origin unspecified. |
| `EYE` — Eye | eye · eyes · आंख · आँख · आंखें · आँखें · aankh · ankh · aankhen | [ISLRTC](https://www.youtube.com/watch?v=w0Z2yfGcCW8) · ISLRTC “Eye”, selected performance. Regional origin unspecified. |
| `HAND` — Hand | hand · hands · हाथ · haath · hath | [RKMVERI](https://www.youtube.com/watch?v=GhYMzZZMMJw) · RKMVERI “Hand”, selected performance. Regional origin unspecified. |
| `HEAD` — Head | head · सिर · sir | [ISLRTC](https://www.youtube.com/watch?v=nD1AtvfpjBo) · ISLRTC “Head”, selected performance. Regional origin unspecified. |
| `HEART` — Heart | heart · दिल · हृदय · dil · hriday | [ISLRTC](https://www.youtube.com/watch?v=BlLdXC8n5Ao) · ISLRTC “Heart”, selected performance. Regional origin unspecified. |
| `KIDNEY` — Kidney | kidney · kidneys · किडनी · गुर्दा · gurda | [ISLRTC](https://www.youtube.com/watch?v=AFI9CRiFC5s) · ISLRTC “Kidney”, selected performance. Regional origin unspecified. |
| `LIVER` — Liver | liver · जिगर · लिवर · jigar | [ISLRTC](https://www.youtube.com/watch?v=ExfVE2XfMis) · ISLRTC “Liver”, selected performance. Regional origin unspecified. |
| `LUNG` — Lung | lung · lungs · फेफड़ा · फेफड़े · फेफड़ों · phephde · fefde | [ISLRTC](https://www.youtube.com/watch?v=-E4GWSv9Wt0) · ISLRTC “Lung”, selected performance. Regional origin unspecified. |
| `MOUTH` — Mouth | mouth · मुंह · मुँह · munh · mooh · muh | [ISLRTC](https://www.youtube.com/watch?v=oYwBPKBX2kE) · ISLRTC “Mouth”, selected performance. Regional origin unspecified. |
| `NECK` — Neck | neck · गर्दन · gardan | [ISLRTC](https://www.youtube.com/watch?v=EQwPLL2v2bU) · ISLRTC “Neck (sign 1)”, selected performance. Regional origin unspecified. |
| `NOSE` — Nose | nose · नाक · naak · nak | [ISLRTC](https://www.youtube.com/watch?v=dnZlTBG5Taw) · ISLRTC “Nose”, selected performance. Regional origin unspecified. |
| `SHOULDER` — Shoulder | shoulder · shoulders · कंधा · कंधे · kandha · kandhe | [ISLRTC](https://www.youtube.com/watch?v=9s0V6jNblj8) · ISLRTC “Shoulder”, selected performance. Regional origin unspecified. |
| `SKIN` — Skin | skin · त्वचा · tvacha · twacha | [ISLRTC](https://www.youtube.com/watch?v=V2dauMpeZ1c) · ISLRTC “Skin”, selected performance. Regional origin unspecified. |
| `THROAT` — Throat | throat · गला · gala | [ISLRTC](https://www.youtube.com/watch?v=Bc5uO2zRNJA) · ISLRTC “Throat”, selected performance. Regional origin unspecified. |
| `TOOTH` — Tooth | tooth · teeth · दांत · दाँत · daant · dant | [ISLRTC](https://www.youtube.com/watch?v=BJPt1ZgaZ9g) · ISLRTC “Tooth”, selected performance. Regional origin unspecified. |
| `URINE` — Urine | urine · pee · पेशाब · peshab · peshaab | [ISLRTC](https://www.youtube.com/watch?v=muZYTR0Snk4) · ISLRTC “Urine”, selected performance. Regional origin unspecified. |

## Healthcare / Care

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `BED-REST` — Bed rest | bed rest · बिस्तर पर आराम · bistar par aaram | [ISLRTC](https://www.youtube.com/watch?v=rw8hYbppJmg) · ISLRTC “Bed rest”, selected performance. Regional origin unspecified. |
| `CHANGE` — Change | change · बदलना · बदलिए · badalna · badaliye | [ISLRTC](https://www.youtube.com/watch?v=NGfUhD-kG1M) · ISLRTC “Change”, selected performance. Regional origin unspecified. |
| `CHEW` — Chew | chew · chewing · चबाना · चबाइए · chabana · chabaiye | [ISLRTC](https://www.youtube.com/watch?v=ogf_2vM171U) · ISLRTC “Chew”, selected performance. Regional origin unspecified. |
| `CONTINUE` — Continue | continue · जारी रखें · jaari rakhein · jari rakho | [ISLRTC](https://www.youtube.com/watch?v=tnQmQCzJKfI) · ISLRTC “Continue, carry on”, selected performance. Regional origin unspecified. |
| `DAILY` — Daily | daily · everyday · every day · रोज · रोज़ · प्रतिदिन · roz · roj · pratidin | [ISLRTC](https://www.youtube.com/watch?v=4onhprzwUMw) · ISLRTC “Daily, everyday”, selected performance. Regional origin unspecified. |
| `DIET` — Diet | diet · आहार · aahar · ahar | [ISLRTC](https://www.youtube.com/watch?v=aF7X0ClwZVg) · ISLRTC “Diet (sign 1)”, selected performance. Regional origin unspecified. |
| `EXERCISE` — Exercise | exercise · exercises · व्यायाम · कसरत · vyayam · kasrat | [ISLRTC](https://www.youtube.com/watch?v=Mqa0sDOMArQ) · ISLRTC “Exercise”, selected performance. Regional origin unspecified. |
| `GLOVES` — Gloves | gloves · दस्ताने · dastane | [ISLRTC](https://www.youtube.com/watch?v=E4hL5jUFwCk) · ISLRTC “Gloves (sign 1)”, selected performance. Regional origin unspecified. |
| `HEALTH` — Health | health · सेहत · स्वास्थ्य · sehat · swasthya | [ISLRTC](https://www.youtube.com/watch?v=L4hUGjBoHhM) · ISLRTC “Health”, selected performance. Regional origin unspecified. |
| `HYGIENE` — Hygiene | hygiene · स्वच्छता · swachhta | [ISLRTC](https://www.youtube.com/watch?v=1T-rlcPbebo) · ISLRTC “Hygiene sign 1”, selected performance. Regional origin unspecified. |
| `IMPROVE` — Improve | improve · improving · सुधार · sudhar | [ISLRTC](https://www.youtube.com/watch?v=QgYKWHx9Pis) · ISLRTC “Improve”, selected performance. Regional origin unspecified. |
| `MASK` — Mask | mask · masks · मास्क | [ISLRTC](https://www.youtube.com/watch?v=EOuHmH463jw) · ISLRTC “Mask”, selected performance. Regional origin unspecified. |
| `REST` — Rest | rest · आराम · aaram · aram | [ISLRTC](https://www.youtube.com/watch?v=toUWm42fWKk) · ISLRTC “Rest”, selected performance. Regional origin unspecified. |
| `RETURN` — Return | return · वापस · वापिस · wapas · vaapas | [ISLRTC](https://www.youtube.com/watch?v=eqziG6VXoEg) · ISLRTC “Return”, selected performance. Regional origin unspecified. |
| `SOAP` — Soap | soap · साबुन · sabun · saboon | [ISLRTC](https://www.youtube.com/watch?v=hurQiZ-f8WI) · ISLRTC “Soap”, selected performance. Regional origin unspecified. |
| `SWALLOW-FOOD` — Swallow food | swallow · swallow food · निगलना · निगलिए · nigalna · nigaliye | [ISLRTC](https://www.youtube.com/watch?v=30OIyeGhcQM) · ISLRTC “Swallow (food)”, selected performance. Regional origin unspecified. |
| `SWALLOW-LIQUID` — Swallow liquid | swallow liquid · swallow liquids · तरल निगलना | [ISLRTC](https://www.youtube.com/watch?v=xEp-ufgrq-g) · ISLRTC “Swallow (liquids)”, selected performance. Regional origin unspecified. |
| `WASH-HANDS` — Wash hands | wash hands · wash your hands · hand washing · हाथ धोएं · हाथ धोइए · haath dhoiye · hath dhona | [ISLRTC](https://www.youtube.com/watch?v=Ygj0IRouWKg) · ISLRTC “Wash (hands)”, selected performance. Regional origin unspecified. |
| `WEAR` — Wear | wear · पहनना · पहनिए · pehenna · pahniye | [ISLRTC](https://www.youtube.com/watch?v=qoU45G2WmsE) · ISLRTC “Wear”, selected performance. Regional origin unspecified. |

## Healthcare / Conditions

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `ASTHMA` — Asthma | asthma · दमा · अस्थमा · dama | [ISLRTC](https://www.youtube.com/watch?v=wKzWwmm8bgE) · ISLRTC “Asthma”, selected performance. Regional origin unspecified. |
| `BURN` — Burn | burn · burns · burned · burnt · जलना · जला · jalna · jala | [ISLRTC](https://www.youtube.com/watch?v=KoMeOserJ2M) · ISLRTC “Burn”, selected performance. Regional origin unspecified. |
| `CANCER` — Cancer | cancer · कैंसर | [ISLRTC](https://www.youtube.com/watch?v=FhLhoQ5l9iY) · ISLRTC “Cancer”, selected performance. Regional origin unspecified. |
| `CHRONIC-ILLNESS` — Chronic illness | chronic illness · long term illness · पुरानी बीमारी · purani bimari | [ISLRTC](https://www.youtube.com/watch?v=uHMNUWk8UAM) · ISLRTC “Chronic illness”, selected performance. Regional origin unspecified. |
| `DENGUE` — Dengue | dengue · डेंगू | [ISLRTC](https://www.youtube.com/watch?v=oH5IJ53C4Nk) · ISLRTC “Dengue”, selected performance. Regional origin unspecified. |
| `DIABETES` — Diabetes | diabetes · diabetic · मधुमेह · डायबिटीज · madhumeh | [ISLRTC](https://www.youtube.com/watch?v=hfmljrmlZ6k) · ISLRTC “Diabetes (sign 1)”, selected performance. Regional origin unspecified. |
| `FLU` — Influenza / flu | influenza · flu · फ्लू | [ISLRTC](https://www.youtube.com/watch?v=_P4bfLS4TnU) · ISLRTC “Influenza flu”, selected performance. Regional origin unspecified. |
| `INFECTION` — Infection | infection · संक्रमण · sankraman | [ISLRTC](https://www.youtube.com/watch?v=50Age2AKB6g) · ISLRTC “Infection”, selected performance. Regional origin unspecified. |
| `JAUNDICE` — Jaundice | jaundice · पीलिया · peeliya · piliya | [ISLRTC](https://www.youtube.com/watch?v=SJxqZH9B3zw) · ISLRTC “Jaundice”, selected performance. Regional origin unspecified. |
| `MENSTRUATION` — Menstruation | menstruation · menstrual cycle · menses · periods · माहवारी · मासिक धर्म · mahwari · mahavari | [ISLRTC](https://www.youtube.com/watch?v=4ILXbXTUUp4) · ISLRTC “Menstruation, menses, menstrual cycle, periods”, selected performance. Regional origin unspecified. |
| `PREGNANCY` — Pregnancy | pregnancy · pregnant · गर्भावस्था · गर्भवती · garbhavati · garbhwati | [ISLRTC](https://www.youtube.com/watch?v=DHn3yAr0DqI) · ISLRTC “Pregnancy”, selected performance. Regional origin unspecified. |
| `TUBERCULOSIS` — Tuberculosis | tuberculosis · tb · टीबी · तपेदिक · tapedik | [ISLRTC](https://www.youtube.com/watch?v=mt-YaWX0jVs) · ISLRTC “Tuberculosis”, selected performance. Regional origin unspecified. |
| `WOUND` — Wound | wound · घाव · ghaav · ghav | [ISLRTC](https://www.youtube.com/watch?v=bZtx6IdpY40) · ISLRTC “Wound”, selected performance. Regional origin unspecified. |

## Healthcare / Emergency

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `ACCIDENT` — Accident | accident · दुर्घटना · हादसा · durghatna · hadsa | [ISLRTC](https://www.youtube.com/watch?v=Ykv_2L4-7RY) · ISLRTC “Accident”, selected performance. Regional origin unspecified. |
| `AMBULANCE` — Ambulance | ambulance · एम्बुलेंस · एंबुलेंस | [RKMVERI](https://www.youtube.com/watch?v=RQEHiQQ25bY) · RKMVERI “Ambulance”, selected performance. Regional origin unspecified. |
| `DANGER` — Danger | danger · dangerous · खतरा · khatra | [ISLRTC](https://www.youtube.com/watch?v=YFrtVUeFoe4) · ISLRTC “Danger, hazard, peril”, selected performance. Regional origin unspecified. |
| `EMERGENCY` — Emergency | emergency · urgent · आपातकाल · इमरजेंसी · aapatkal | [ISLRTC](https://www.youtube.com/watch?v=hnwJMWsU8tg) · ISLRTC “Emergency”, selected performance. Regional origin unspecified. |
| `FIRST-AID` — First aid | first aid · प्राथमिक उपचार · prathmik upchar | [ISLRTC](https://www.youtube.com/watch?v=U3il9YoBvyw) · ISLRTC “First aid”, selected performance. Regional origin unspecified. |
| `INJURY` — Injury | injury · injured · चोट · chot | [ISLRTC](https://www.youtube.com/watch?v=xSAoWBeLvfo) · ISLRTC “Injury”, selected performance. Regional origin unspecified. |
| `STRETCHER` — Stretcher | stretcher · स्ट्रेचर | [ISLRTC](https://www.youtube.com/watch?v=SSPeZdeWDg0) · ISLRTC “Stretcher”, selected performance. Regional origin unspecified. |

## Healthcare / Examination

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `BLOOD-PRESSURE` — Blood pressure | blood pressure · bp · ब्लड प्रेशर · रक्तचाप · raktchap | [ISLRTC](https://www.youtube.com/watch?v=Gulb5Hhq5Qg) · ISLRTC “Blood pressure”, selected performance. Regional origin unspecified. |
| `CHECK` — Check / examine | check · examine · checkup · check up · check-up · जांच · जाँच · jaanch · janch | [ISLRTC](https://www.youtube.com/watch?v=eOo4wgUNWXg) · ISLRTC “Check, look at, scrutinize”, selected performance. Regional origin unspecified. |
| `HEIGHT` — Height | height · ऊंचाई · ऊँचाई · lambai · लंबाई | [ISLRTC](https://www.youtube.com/watch?v=M2-VL8wZK6M) · ISLRTC “Height sign 1”, selected performance. Regional origin unspecified. |
| `PULSE` — Pulse | pulse · नाड़ी · नब्ज · nadi · nabz | [ISLRTC](https://www.youtube.com/watch?v=l_ua5q91-gw) · ISLRTC “Pulse”, selected performance. Regional origin unspecified. |
| `SAMPLE` — Sample | sample · samples · नमूना · नमूने · namuna · namoona | [ISLRTC](https://www.youtube.com/watch?v=v_Tlxkgwzug) · ISLRTC “Sample”, selected performance. Regional origin unspecified. |
| `STETHOSCOPE` — Stethoscope | stethoscope · स्टेथोस्कोप | [ISLRTC](https://www.youtube.com/watch?v=W2QntLcj2K0) · ISLRTC “Stethoscope”, selected performance. Regional origin unspecified. |
| `TEMPERATURE` — Temperature | temperature · तापमान · taapmaan · tapman | [ISLRTC](https://www.youtube.com/watch?v=TJeHXGVDCms) · ISLRTC “Temperature”, selected performance. Regional origin unspecified. |
| `THERMOMETER` — Thermometer | thermometer · थर्मामीटर | [ISLRTC](https://www.youtube.com/watch?v=uuzch67c-xE) · ISLRTC “Thermometer (sign 1)”, selected performance. Regional origin unspecified. |
| `WEIGHT` — Body weight | weight · वजन · वज़न · vajan · wajan | [RKMVERI](https://www.youtube.com/watch?v=yILMZMP70c0) · RKMVERI “Weight”, selected performance. Regional origin unspecified. |
| `X-RAY` — X-ray | x ray · x-ray · xray · एक्स रे · एक्स-रे | [RKMVERI](https://www.youtube.com/watch?v=MIal50cVwM0) · RKMVERI “X-ray”, selected performance. Regional origin unspecified. |

## Healthcare / Feelings

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `AFRAID` — Afraid | afraid · scared · डर · डरा · dar · dara | [ISLRTC](https://www.youtube.com/watch?v=1wTikbR4vsE) · ISLRTC “Afraid, scared”, selected performance. Regional origin unspecified. |
| `ANXIOUS` — Anxious | anxious · anxiety · घबराहट · चिंता · ghabrahat · chinta | [ISLRTC](https://www.youtube.com/watch?v=VBM4ss11k-k) · ISLRTC “Anxious”, selected performance. Regional origin unspecified. |

## Healthcare / Hospital visit

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `ADDRESS` — Address | address · पता · pata | [ISLRTC](https://www.youtube.com/watch?v=fFrKd1qI9ZM) · ISLRTC “Address (sign 1)”, selected performance. Regional origin unspecified. |
| `APPOINTMENT` — Appointment | appointment · appointments · अपॉइंटमेंट · अपाइंटमेंट | [ISLRTC](https://www.youtube.com/watch?v=c4HojUA2FGE) · ISLRTC “Appointment (sign 1)”, selected performance. Regional origin unspecified. |
| `BILL` — Bill | bill · bills · बिल | [ISLRTC](https://www.youtube.com/watch?v=TPdAyuJYQtE) · ISLRTC “Bill (sign 1)”, selected performance. Regional origin unspecified. |
| `CLINIC` — Clinic | clinic · क्लिनिक | [RKMVERI](https://www.youtube.com/watch?v=D20jrJs_BNQ) · RKMVERI “Clinic”, selected performance. Regional origin unspecified. |
| `CONSENT` — Consent / agree | consent · agree · agreement · सहमति · sahmati | [ISLRTC](https://www.youtube.com/watch?v=QtR5-M2w3RQ) · ISLRTC “Agree, concur, consent”, selected performance. Regional origin unspecified. |
| `DATE` — Date (calendar) | date · तारीख · तारीख़ · tarikh · tareekh | [ISLRTC](https://www.youtube.com/watch?v=sSvBHFI6AOk) · ISLRTC “Date (when)”, selected performance. Regional origin unspecified. |
| `DOCUMENT` — Document | document · documents · दस्तावेज · दस्तावेज़ · dastavez | [ISLRTC](https://www.youtube.com/watch?v=pNiWeRZM59o) · ISLRTC “Document”, selected performance. Regional origin unspecified. |
| `INSURANCE` — Insurance | insurance · बीमा · bima · beema | [ISLRTC](https://www.youtube.com/watch?v=wFVLswbyZOc) · ISLRTC “Insurance”, selected performance. Regional origin unspecified. |
| `LAB` — Laboratory | lab · laboratory · laboratary · लैब · प्रयोगशाला | [RKMVERI](https://www.youtube.com/watch?v=2HZkAQx4QXg) · RKMVERI “Laboratary”, selected performance. Regional origin unspecified. |
| `PRESCRIPTION` — Prescription | prescription · prescriptions · दवा का पर्चा · dawa ka parcha | [ISLRTC](https://www.youtube.com/watch?v=nT_QwhsDXR0) · ISLRTC “Prescription (sign 1)”, selected performance. Regional origin unspecified. |
| `QUEUE` — Queue | queue · कतार · katar · line mein | [ISLRTC](https://www.youtube.com/watch?v=4mzBkoNvj34) · ISLRTC “Queue”, selected performance. Regional origin unspecified. |
| `RECEIPT` — Receipt | receipt · receipts · रसीद · rasid · raseed | [ISLRTC](https://www.youtube.com/watch?v=0PwKF0pTwpg) · ISLRTC “Receipt”, selected performance. Regional origin unspecified. |
| `REPORT` — Report | report · reports · रिपोर्ट | [ISLRTC](https://www.youtube.com/watch?v=CasOkkSNwmA) · ISLRTC “Report”, selected performance. Regional origin unspecified. |
| `SIGNATURE` — Signature | signature · sign here · हस्ताक्षर · दस्तखत · hastakshar · dastkhat | [ISLRTC](https://www.youtube.com/watch?v=1NqEYBhtmZE) · ISLRTC “Signature, sign”, selected performance. Regional origin unspecified. |
| `WARD` — Ward | ward · वार्ड | [ISLRTC](https://www.youtube.com/watch?v=3KqRPRIn4Ww) · ISLRTC “Ward”, selected performance. Regional origin unspecified. |
| `WHEELCHAIR` — Wheelchair | wheelchair · wheel chair · व्हीलचेयर | [ISLRTC](https://www.youtube.com/watch?v=xzdhAz1xO1g) · ISLRTC “Wheel chair”, selected performance. Regional origin unspecified. |

## Healthcare / Medicines

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `ANTISEPTIC` — Antiseptic | antiseptic · एंटीसेप्टिक | [ISLRTC](https://www.youtube.com/watch?v=nZeBIGxgMGs) · ISLRTC “Antiseptic”, selected performance. Regional origin unspecified. |
| `BANDAGE` — Bandage | bandage · bandages · पट्टी · patti | [ISLRTC](https://www.youtube.com/watch?v=VVWDCpJzgWw) · ISLRTC “Bandage”, selected performance. Regional origin unspecified. |
| `DRESSING` — Wound dressing | wound dressing · dressing · ड्रेसिंग | [ISLRTC](https://www.youtube.com/watch?v=_r_z0G_jOmc) · ISLRTC “Dressing”, selected performance. Regional origin unspecified. |
| `INJECTION` — Injection | injection · इंजेक्शन | [ISLRTC](https://www.youtube.com/watch?v=kVdAvzdWoO8) · ISLRTC “Injection”, selected performance. Regional origin unspecified. |
| `SYRUP` — Medicine syrup | syrup · सिरप | [ISLRTC](https://www.youtube.com/watch?v=Kb7-MXZSVX0) · ISLRTC “Syrup”, selected performance. Regional origin unspecified. |
| `TABLET` — Medicine tablet | tablet · tablets · pill · pills · गोली · गोलियाँ · goli · goliyan | [ISLRTC](https://www.youtube.com/watch?v=kJc7lHoG_kk) · ISLRTC “Tablet”, selected performance. Regional origin unspecified. |
| `VACCINATION` — Vaccination | vaccination · टीकाकरण · tikakaran | [ISLRTC](https://www.youtube.com/watch?v=av2EdOGH_JA) · ISLRTC “Vaccination”, selected performance. Regional origin unspecified. |
| `VACCINE` — Vaccine | vaccine · vaccines · टीका · tika · teeka | [ISLRTC](https://www.youtube.com/watch?v=hwZ8qJXN0bs) · ISLRTC “Vaccine”, selected performance. Regional origin unspecified. |

## Healthcare / Staff

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `DENTIST` — Dentist | dentist · दंत चिकित्सक · दांतों के डॉक्टर · dant ke doctor | [ISLRTC](https://www.youtube.com/watch?v=f3G5CkpxwU0) · ISLRTC “Dentist”, selected performance. Regional origin unspecified. |
| `INTERPRETER` — Interpreter | interpreter · interpret · दुभाषिया · dubhashiya | [ISLRTC](https://www.youtube.com/watch?v=IctKxBrrjJI) · ISLRTC “Interpret, interpreter”, selected performance. Regional origin unspecified. |
| `NURSE` — Nurse | nurse · nurses · nursing · नर्स | [ISLRTC](https://www.youtube.com/watch?v=IBYqJ-C2FsA) · ISLRTC “Nurse (sign 1)”, selected performance. Regional origin unspecified. |
| `PHARMACIST` — Pharmacist | pharmacist · फार्मासिस्ट | [ISLRTC](https://www.youtube.com/watch?v=k-WaxvAgxrU) · ISLRTC “Pharmacist”, selected performance. Regional origin unspecified. |
| `SURGEON` — Surgeon | surgeon · सर्जन | [ISLRTC](https://www.youtube.com/watch?v=IijA65GKXKc) · ISLRTC “Surgeon (sign 2)”, selected performance. Regional origin unspecified. |
| `THERAPIST` — Therapist | therapist · थेरेपिस्ट | [ISLRTC](https://www.youtube.com/watch?v=hE7vldqpDGk) · ISLRTC “Therapist”, selected performance. Regional origin unspecified. |

## Healthcare / Symptoms

| ID / caption | Input aliases | Reference and selected variant |
| --- | --- | --- |
| `ALLERGY` — Allergy | allergy · allergies · allergic · एलर्जी · allergi | [ISLRTC](https://www.youtube.com/watch?v=q_HxcWofEZU) · ISLRTC “Allergy”, selected performance. Regional origin unspecified. |
| `BREATHE` — Breathe | breathe · breathing · breath · सांस · साँस · saans · sans | [RKMVERI](https://www.youtube.com/watch?v=2praG1zS_-c) · RKMVERI “Breathe”, selected performance. Regional origin unspecified. |
| `COMMON-COLD` — Cold (illness) | common cold · runny nose · cold illness · सर्दी · जुकाम · ज़ुकाम · sardi · zukam · zukaam | [RKMVERI](https://www.youtube.com/watch?v=UoONuBxuPLg) · RKMVERI “Cold”, selected performance. Regional origin unspecified. |
| `CONSTIPATION` — Constipation | constipation · constipated · कब्ज · कब्ज़ · kabz · kabj | [ISLRTC](https://www.youtube.com/watch?v=5xu0SuMmNYs) · ISLRTC “Constipation”, selected performance. Regional origin unspecified. |
| `COUGH` — Cough | cough · coughing · खांसी · खाँसी · khansi · khaansi · khasi | [ISLRTC](https://www.youtube.com/watch?v=w163zAc0RYM) · ISLRTC “Cough”, selected performance. Regional origin unspecified. |
| `DEHYDRATION` — Dehydration | dehydration · dehydrated · निर्जलीकरण · पानी की कमी · pani ki kami | [ISLRTC](https://www.youtube.com/watch?v=Ph_mrqzaFY0) · ISLRTC “Dehydration”, selected performance. Regional origin unspecified. |
| `DIARRHEA` — Diarrhea | diarrhea · diarrhoea · loose motions · loose motion · दस्त · dast | [ISLRTC](https://www.youtube.com/watch?v=XWwz6oS8uz8) · ISLRTC “Diarrhea”, selected performance. Regional origin unspecified. |
| `DIZZY` — Dizzy | dizzy · dizziness · चक्कर · chakkar · chakar | [ISLRTC](https://www.youtube.com/watch?v=Mr30rM7vf4Q) · ISLRTC “Dizzy”, selected performance. Regional origin unspecified. |
| `FAINT` — Faint | faint · fainted · fainting · pass out · unconscious · बेहोश · behosh · behoshi | [ISLRTC](https://www.youtube.com/watch?v=eHn7-E8j3II) · ISLRTC “Faint, pass out, lose consciousness”, selected performance. Regional origin unspecified. |
| `HEADACHE` — Headache | headache · headaches · सिरदर्द · सिर दर्द · sir dard · sirdard | [ISLRTC](https://www.youtube.com/watch?v=u3ob1cSy0fk) · ISLRTC “Headache”, selected performance. Regional origin unspecified. |
| `SNEEZE` — Sneeze | sneeze · sneezing · छींक · छींकना · chheenk · cheenk | [ISLRTC](https://www.youtube.com/watch?v=ATKh95NOBbY) · ISLRTC “Sneeze”, selected performance. Regional origin unspecified. |
| `SWEAT` — Sweat | sweat · sweating · पसीना · pasina · paseena | [ISLRTC](https://www.youtube.com/watch?v=YYMy75KpmJk) · ISLRTC “Sweat”, selected performance. Regional origin unspecified. |
| `SWELLING` — Swelling | swelling · swollen · सूजन · sujan · soojan | [ISLRTC](https://www.youtube.com/watch?v=GEhDb55rdFc) · ISLRTC “Swelling”, selected performance. Regional origin unspecified. |
| `SYMPTOM` — Symptom | symptom · symptoms · लक्षण · lakshan | [ISLRTC](https://www.youtube.com/watch?v=X7ztn5I1EIc) · ISLRTC “Symptom”, selected performance. Regional origin unspecified. |
| `VOMIT` — Vomit | vomit · vomiting · उल्टी · उल्टियाँ · ulti · ultee · ultiyan | [RKMVERI](https://www.youtube.com/watch?v=NMnARovUYLw) · RKMVERI “Vomit”, selected performance. Regional origin unspecified. |
| `WEAK` — Weak | weak · weakness · कमजोर · कमज़ोर · कमजोरी · kamzor · kamzori | [ISLRTC](https://www.youtube.com/watch?v=KtYQWbd8c2c) · ISLRTC “Weak (sign 1)”, selected performance. Regional origin unspecified. |
