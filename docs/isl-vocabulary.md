# ISL conversation vocabulary

The playable catalog contains 331 lexical entries and 26 letters. The original batch added 168 lexical entries; a later Company entry adds one more. The healthcare expansion adds another 119 entries, documented separately in [Healthcare vocabulary](isl-healthcare.md), plus 27 proposed compositions of existing signs. The owner reported verification of the healthcare batch on 2026-12-01; those 119 lexical decisions are recorded as **user verified sign**, separately from the conversation-table entries below. HOW and its greeting interpretation are also enabled. All entries in the tables below have **enabled without review** decisions, authorized by the project owner on 2026-12-01. This is an experimental vocabulary expansion with original simplified avatar motion studies. It has not received a human reference check or linguistic validation. Earlier decisions are preserved.

## Source and motion records

- Source metadata and multilingual aliases: [conversation.ts](../src/lib/isl/conversation.ts).
- Original animation keyframes: [conversation-motions.ts](../src/lib/isl/conversation-motions.ts). Each table ID keys its own frames; shared hand geometry is in [hand-poses.ts](../src/lib/isl/hand-poses.ts).
- Playback decision, source, variant, note and animation revision: [decisions.json](../src/lib/isl/decisions.json), checked against [catalog.ts](../src/lib/isl/catalog.ts).
- Earlier signs, alphabet references and interpretations: [ISL review](isl-review.md).

Conversation-table reference distribution (excluding healthcare): ISLRTC 154, RKMVERI 14, WinVinaya 1. The exact dictionary title is retained as the chosen performance/variant. Regional origin is unspecified for this batch. Sources include meaning explanations, explicitly labelled in the variant; those require particular care when assessing articulation. Reference footage stays on the publisher’s site, with reuse permissions unresolved for every new entry. Only reference links and original motion data ship.

## Try these inputs

These examples exercise the expanded word mapper across subjects rather than adding exact-match demo scripts. The studio displays the actual sequence and lists unhandled words in Spelling options.

| English | Hindi / Hinglish | Key vocabulary |
| --- | --- | --- |
| Please help me | मुझे मदद चाहिए | Please, help, self, want |
| Where is the toilet? | शौचालय कहाँ है? | Where, toilet |
| Who is your teacher? | aapka teacher kaun hai | Who, you, teacher |
| Please speak slowly again | कृपया धीरे बोलिए | Please, speak, slow, again |
| I can help you | main aapki madad kar sakta hoon | Self, can, help, you |
| My mother is at home | meri maa ghar mein | Self, mother, home, inside |
| I want rice and vegetables | mujhe chawal sabzi chahiye | Self, want, rice, vegetable |
| I am hungry | मुझे भूख लगी है | Self, hungry |
| How much is the ticket? | ticket kitna hai | How much, ticket |
| Where can I buy a bus ticket? | bus ticket kahan kharidna | Where, can, buy, bus, ticket |
| Please wait five minutes | कृपया पाँच मिनट रुकिए | Please, wait, five, minute |
| Close the door now | अब दरवाजा बंद | Close, door, now |
| I am happy today | main aaj khush hoon | Self, happy, today |
| Meet my family | mere parivar se milne | Meet, self, family |
| Room number 0042 | कमरा नंबर ००४२ | Room, number, 0, 0, 4, 2 |

## Current limits and the AI boundary

Word lookup preserves input order outside the curated demo interpretations. This is not a general-purpose ISL sentence translator: function words, tense, gender, classifier constructions, spatial agreement, polysemy and appropriate nonmanual scope remain unresolved. The rig supports simplified handshapes, so the new motions need further articulation checks. There is no claim that 331 entries cover most natural conversations. The [OpenAI planner](openai-isl.md) now proposes meaning-based sequences using only current, playable gloss IDs. Its structural and limited semantic checks do not establish linguistic correctness. The local word mapper remains available as fallback.

Multiword aliases use the longest match without crossing punctuation/name boundaries. The English auxiliary “do” before a pronoun or “not” does not become TWO; Hindi दो / standalone “do” still maps to TWO. “mein” / में maps to INSIDE; “main” / मैं maps to SELF. Standalone कल remains ambiguous and unsupported. RIGHT denotes direction, CORRECT denotes correctness, and CAN uses the “Able, can” source instead of the container entry. The configured AI planner is instructed to resolve these senses from context; the listed word-lookup rules describe the local fallback.

Numerals 0–10 have individual entries, including the earlier THREE. Longer unsigned integers (up to 15 digits) play digit by digit and preserve leading zeroes. Captions show each digit in order. Signed/decimal numbers, formatted dates, times and ranges remain unsupported rather than dropping their notation.

## Questions

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `WHO` | Who · who · whom · kaun · koun · कौन · किसने | [ISLRTC](https://www.youtube.com/watch?v=O8jMsqDMiRE) · ISLRTC “Who, whom”, selected performance. Regional origin unspecified. |
| `WHERE` | Where · where · kahan · kahaan · kidhar · कहाँ · कहां · किधर | [ISLRTC](https://www.youtube.com/watch?v=8wgrPnyzpMw) · ISLRTC “Where”, selected performance. Regional origin unspecified. |
| `WHY` | Why · why · kyun · kyon · क्यों | [ISLRTC](https://www.youtube.com/watch?v=m4fQZijBvjo) · ISLRTC “Why (sign 1)”, selected performance. Regional origin unspecified. |
| `WHICH` | Which · which · kaunsa · kaunsi · konsi · konsa · konse · kaunse · कौन सा · कौन सी | [ISLRTC](https://www.youtube.com/watch?v=H0G_jCcuCWU) · ISLRTC “Which”, selected performance. Regional origin unspecified. |
| `HOW-MANY` | How many · how many · kitne · कितने · कितनी | [ISLRTC](https://www.youtube.com/watch?v=kjbYH9I5O4U) · ISLRTC “How many”, selected performance. Regional origin unspecified. |
| `HOW-MUCH` | How much · how much · kitna · कितना | [ISLRTC](https://www.youtube.com/watch?v=3fh4S64bvM4) · ISLRTC “How much meaning”, selected performance. Regional origin unspecified. |

## People

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `WE` | We · we · us · our · hum · ham · hamara · हम · हमारा · हमारे | [ISLRTC](https://www.youtube.com/watch?v=hNkBC1bIFz8) · ISLRTC “We”, selected performance. Regional origin unspecified. |
| `THEY` | They · they · them · their · ve · वे · उनका | [ISLRTC](https://www.youtube.com/watch?v=7qLPwuH3tVw) · ISLRTC “They”, selected performance. Regional origin unspecified. |
| `FRIEND` | Friend · friend · friends · dost · दोस्त · मित्र · mitra | [ISLRTC](https://www.youtube.com/watch?v=z2B7VrBSA5c) · ISLRTC “Friend”, selected performance. Regional origin unspecified. |
| `FAMILY` | Family · family · parivar · pariwar · परिवार | [ISLRTC](https://www.youtube.com/watch?v=koQGuKWogME) · ISLRTC “Family (sign 1)”, selected performance. Regional origin unspecified. |
| `MOTHER` | Mother · mother · mom · mum · maa · ma · माँ · मां · माता | [ISLRTC](https://www.youtube.com/watch?v=Kxj8mG2kNCc) · ISLRTC “Mother”, selected performance. Regional origin unspecified. |
| `FATHER` | Father · father · dad · papa · pita · पिता · पापा | [RKMVERI](https://www.youtube.com/watch?v=Gm2HCSz7Jqg) · RKMVERI “Father”, selected performance. Regional origin unspecified. |
| `BROTHER` | Brother · brother · bhai · भाई | [RKMVERI](https://www.youtube.com/watch?v=rOcFkQzLhLQ) · RKMVERI “Brother”, selected performance. Regional origin unspecified. |
| `SISTER` | Sister · sister · behen · bahan · बहन | [ISLRTC](https://www.youtube.com/watch?v=SxnoRhqRU6M) · ISLRTC “Sister”, selected performance. Regional origin unspecified. |
| `CHILD` | Child · child · children · kid · bachcha · baccha · बच्चा · बच्चे | [ISLRTC](https://www.youtube.com/watch?v=vLbvf0zEj5M) · ISLRTC “Child”, selected performance. Regional origin unspecified. |
| `MAN` | Man · man · male · aadmi · admi · आदमी · पुरुष | [ISLRTC](https://www.youtube.com/watch?v=KTnQ_qP1iP4) · ISLRTC “Man”, selected performance. Regional origin unspecified. |
| `WOMAN` | Woman · woman · female · aurat · mahila · औरत · महिला | [ISLRTC](https://www.youtube.com/watch?v=zJmlqjm_b5g) · ISLRTC “Woman, female”, selected performance. Regional origin unspecified. |
| `PERSON` | Person · person · people · vyakti · लोग · व्यक्ति · log | [ISLRTC](https://www.youtube.com/watch?v=5blOEOqlkZ0) · ISLRTC “Person”, selected performance. Regional origin unspecified. |
| `HE` | He · he · him · his · वह · wo · vo · वो | [ISLRTC](https://www.youtube.com/watch?v=DrNfHyG38aw) · ISLRTC “He”, selected performance. Regional origin unspecified. |
| `SHE` | She · she · her · वह महिला | [ISLRTC](https://www.youtube.com/watch?v=GGc4VrmWcBg) · ISLRTC “She”, selected performance. Regional origin unspecified. |

## Location

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `HERE` | Here · here · yahan · yahaan · यहाँ · यहां | [ISLRTC](https://www.youtube.com/watch?v=qpUbTS4pCWU) · ISLRTC “Here”, selected performance. Regional origin unspecified. |
| `THERE` | There · there · wahan · vahaan · वहाँ · वहां | [ISLRTC](https://www.youtube.com/watch?v=ZIKWlQUff9c) · ISLRTC “There”, selected performance. Regional origin unspecified. |
| `THIS` | This · this · yeh · yah · यह | [ISLRTC](https://www.youtube.com/watch?v=hnIlCRz665c) · ISLRTC “This”, selected performance. Regional origin unspecified. |
| `THAT` | That · that · वह चीज | [ISLRTC](https://www.youtube.com/watch?v=AEfFAtmkt6o) · ISLRTC “That”, selected performance. Regional origin unspecified. |
| `LEFT` | Left · left · left side · baaye · baayen · बाएँ · बाएं | [RKMVERI](https://www.youtube.com/watch?v=v9-8p5C-CRU) · RKMVERI “Left”, selected performance. Regional origin unspecified. |
| `RIGHT` | Right · right · right side · daaye · daayen · दाएँ · दाएं | [ISLRTC](https://www.youtube.com/watch?v=VC_lTWT1HXU) · ISLRTC “Right”, selected performance. Regional origin unspecified. |
| `NEAR` | Near · near · nearby · nazdeek · नज़दीक · नजदीक | [ISLRTC](https://www.youtube.com/watch?v=vgtE5_6_VD4) · ISLRTC “Near, nearby, close by”, selected performance. Regional origin unspecified. |
| `FAR` | Far · far · dur · duur · दूर | [ISLRTC](https://www.youtube.com/watch?v=1NJDbR20l4Q) · ISLRTC “Far”, selected performance. Regional origin unspecified. |
| `INSIDE` | Inside · inside · in · mein · में · andar · अंदर · अन्दर | [ISLRTC](https://www.youtube.com/watch?v=2IGopEPe4kM) · ISLRTC “In”, selected performance. Regional origin unspecified. |
| `OUTSIDE` | Outside · outside · out · bahar · बाहर | [ISLRTC](https://www.youtube.com/watch?v=KNZbdGWxDfw) · ISLRTC “Out, outside”, selected performance. Regional origin unspecified. |
| `UP` | Up · up · above · upar · ऊपर | [ISLRTC](https://www.youtube.com/watch?v=IV8-GgMjOzM) · ISLRTC “Up”, selected performance. Regional origin unspecified. |
| `DOWN` | Down · down · below · neeche · niche · नीचे | [RKMVERI](https://www.youtube.com/watch?v=3BJDzOlCGcc) · RKMVERI “Down”, selected performance. Regional origin unspecified. |

## Actions

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `HAVE` | Have · have · has · having · पास · paas | [ISLRTC](https://www.youtube.com/watch?v=hDsmZPfUGzc) · ISLRTC “Have”, selected performance. Regional origin unspecified. |
| `CAN` | Able / can · can · able · sakta · sakti · sakte · सकता · सकती · सकते | [ISLRTC](https://www.youtube.com/watch?v=_a81r3Cftzk) · ISLRTC “Able, can”, selected performance. Regional origin unspecified. |
| `KNOW` | Know · know · knows · jaanta · jaanti · जानता · जानती · जानते | [ISLRTC](https://www.youtube.com/watch?v=GTsvj01_GEk) · ISLRTC “Know”, selected performance. Regional origin unspecified. |
| `UNDERSTAND` | Understand · understand · understands · samajh · samajhna · समझ · समझना · समझते | [ISLRTC](https://www.youtube.com/watch?v=dPSB-HxRET4) · ISLRTC “Understand, comprehend, grasp (sign 1)”, selected performance. Regional origin unspecified. |
| `REMEMBER` | Remember · remember · yaad · याद | [ISLRTC](https://www.youtube.com/watch?v=Q25uAMfX5Fc) · ISLRTC “Remember”, selected performance. Regional origin unspecified. |
| `FORGET` | Forget · forget · forgot · bhool · भूल · भूलना | [ISLRTC](https://www.youtube.com/watch?v=DpoUiyIlk2k) · ISLRTC “Forget”, selected performance. Regional origin unspecified. |
| `NEED` | Need · need · needs · zaroorat · zarurat · जरूरत · ज़रूरत | [RKMVERI](https://www.youtube.com/watch?v=Z1rwaj311WE) · RKMVERI “Need-1”, selected performance. Regional origin unspecified. |
| `GIVE` | Give · give · gives · dijiye · दीजिए · देना · दे | [ISLRTC](https://www.youtube.com/watch?v=t5PpODp9ey0) · ISLRTC “Give”, selected performance. Regional origin unspecified. |
| `GET` | Receive · get · receive · received · paana · पाना · प्राप्त | [ISLRTC](https://www.youtube.com/watch?v=Xu7Bjpz-ZRs) · ISLRTC “Receive”, selected performance. Regional origin unspecified. |
| `READ` | Read · read · reads · padh · padhna · पढ़ · पढ़ना · पढ़ता | [ISLRTC](https://www.youtube.com/watch?v=wB_IFLoc1yE) · ISLRTC “Read”, selected performance. Regional origin unspecified. |
| `WRITE` | Write · write · writes · likh · likhna · लिख · लिखना · लिखिए | [ISLRTC](https://www.youtube.com/watch?v=UFePdoNR_KM) · ISLRTC “Write”, selected performance. Regional origin unspecified. |
| `WORK` | Work · work · working · job · kaam · काम · नौकरी · naukri | [ISLRTC](https://www.youtube.com/watch?v=huwLYnZ6dMA) · ISLRTC “Work sign 1”, selected performance. Regional origin unspecified. |
| `PLAY` | Play · play · playing · khel · khelna · खेल · खेलना | [ISLRTC](https://www.youtube.com/watch?v=gldUPLf591Y) · ISLRTC “Play”, selected performance. Regional origin unspecified. |
| `LIVE` | Live · live · lives · living · rehna · rehta · रहना · रहता · रहती | [ISLRTC](https://www.youtube.com/watch?v=rVt3yJrZDaM) · ISLRTC “Live”, selected performance. Regional origin unspecified. |
| `SLEEP` | Sleep · sleep · sleeping · sona · so · सोना · सो · नींद · neend | [ISLRTC](https://www.youtube.com/watch?v=nIBj-sIAi3s) · ISLRTC “Sleep”, selected performance. Regional origin unspecified. |
| `WAKE` | Wake up · wake up · get up · wake · utho · उठो · जागना · jaagna | [ISLRTC](https://www.youtube.com/watch?v=2GS4eJRYIi8) · ISLRTC “Get up, wake up”, selected performance. Regional origin unspecified. |
| `SIT` | Sit · sit · seated · baith · baitho · baithiye · बैठ · बैठो · बैठिए | [ISLRTC](https://www.youtube.com/watch?v=CEHCaHC8hK0) · ISLRTC “Sit (sign 1)”, selected performance. Regional origin unspecified. |
| `STAND` | Stand · stand · standing · khade · खड़े · खड़ा · खड़ा | [ISLRTC](https://www.youtube.com/watch?v=7vcIlpGP_D0) · ISLRTC “Stand”, selected performance. Regional origin unspecified. |
| `WALK` | Walk · walk · walking · chalna · chalo · चलना · चलो | [ISLRTC](https://www.youtube.com/watch?v=Q1FtAjA_raE) · ISLRTC “Walk”, selected performance. Regional origin unspecified. |
| `RUN` | Run · run · running · daud · daudo · दौड़ · दौड़ो | [ISLRTC](https://www.youtube.com/watch?v=UWzrvtCcWDA) · ISLRTC “Run”, selected performance. Regional origin unspecified. |
| `WAIT` | Wait · wait · waiting · रुकिए · rukiye · इंतजार · intezaar | [ISLRTC](https://www.youtube.com/watch?v=I3haAOluERo) · ISLRTC “Wait”, selected performance. Regional origin unspecified. |
| `HELP` | Help · help · madad · मदद · सहायता · sahayata | [ISLRTC](https://www.youtube.com/watch?v=0iE1wBnQ7JY) · ISLRTC “Help”, selected performance. Regional origin unspecified. |
| `START` | Start · start · begin · shuru · शुरू · शुरुआत | [ISLRTC](https://www.youtube.com/watch?v=f0EqkYZvyIQ) · ISLRTC “Start, begin (sign 1)”, selected performance. Regional origin unspecified. |
| `FINISH` | Finish · finish · finished · complete · done · khatam · खत्म · समाप्त | [ISLRTC](https://www.youtube.com/watch?v=kYwtY_FCM1c) · ISLRTC “Complete, finish”, selected performance. Regional origin unspecified. |
| `OPEN` | Open · open · khol · kholo · खोल · खोलो · खोलिए | [ISLRTC](https://www.youtube.com/watch?v=uGjEbNgtauE) · ISLRTC “Open (sign 1)”, selected performance. Regional origin unspecified. |
| `CLOSE` | Close · close · shut · band · बंद · बन्द | [ISLRTC](https://www.youtube.com/watch?v=WEnejEf0veY) · ISLRTC “Close”, selected performance. Regional origin unspecified. |

## Feelings

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `LIKE` | Like · like · likes · pasand · पसंद · पसन्द | [ISLRTC](https://www.youtube.com/watch?v=T9eBnmIRtqg) · ISLRTC “Like”, selected performance. Regional origin unspecified. |
| `LOVE` | Love · love · loves · pyaar · pyar · प्यार · प्रेम | [ISLRTC](https://www.youtube.com/watch?v=BppcZzS6-Jg) · ISLRTC “Love”, selected performance. Regional origin unspecified. |
| `HAPPY` | Happy · happy · khush · खुश · ख़ुश | [ISLRTC](https://www.youtube.com/watch?v=p9SdpeHMkZ0) · ISLRTC “Happy”, selected performance. Regional origin unspecified. |
| `SAD` | Sad · sad · udas · udaas · उदास | [ISLRTC](https://www.youtube.com/watch?v=vzzmwuU-sMg) · ISLRTC “Sad”, selected performance. Regional origin unspecified. |
| `ANGRY` | Angry · angry · gussa · गुस्सा · नाराज़ · naraz | [ISLRTC](https://www.youtube.com/watch?v=x5VIvDZhXNg) · ISLRTC “Angry”, selected performance. Regional origin unspecified. |
| `TIRED` | Tired · tired · exhausted · thaka · thaki · थका · थकी · थकान | [ISLRTC](https://www.youtube.com/watch?v=r9DiSHym81k) · ISLRTC “Tired, exhausted, fatigued”, selected performance. Regional origin unspecified. |
| `HUNGRY` | Hungry · hungry · bhookh · bhukh · भूख · भूखा · bhookha | [ISLRTC](https://www.youtube.com/watch?v=Hx_qIWAYD-g) · ISLRTC “Hungry sign 1”, selected performance. Regional origin unspecified. |
| `THIRSTY` | Thirsty · thirsty · thirst · pyaas · pyas · प्यास · प्यासा | [RKMVERI](https://www.youtube.com/watch?v=eELQUxt6rUE) · RKMVERI “Thirsty”, selected performance. Regional origin unspecified. |
| `SICK` | Sick · sick · ill · unwell · bimar · beemar · बीमार · तबीयत | [ISLRTC](https://www.youtube.com/watch?v=z_WykkCqulk) · ISLRTC “Sick (sign 1)”, selected performance. Regional origin unspecified. |

## Communication

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `ASK` | Ask · ask · asks · pooch · poochna · puchna · पूछ · पूछना | [ISLRTC](https://www.youtube.com/watch?v=Owp1cwVnCok) · ISLRTC “Ask, question”, selected performance. Regional origin unspecified. |
| `TELL` | Tell · tell · tells · batao · bataye · bataiye · बताओ · बताइए · बताना | [RKMVERI](https://www.youtube.com/watch?v=whmbYHrlP-A) · RKMVERI “Tell”, selected performance. Regional origin unspecified. |
| `SPEAK` | Speak · speak · speech · talk · say · bol · bolo · boliye · बोल · बोलो · बोलिए · बात | [ISLRTC](https://www.youtube.com/watch?v=gNuAOCWJkZc) · ISLRTC “Speak, speech (sign 1)”, selected performance. Regional origin unspecified. |
| `LISTEN` | Listen · listen · hear · suno · suniye · सुनो · सुनिए · सुनना | [ISLRTC](https://www.youtube.com/watch?v=0uvuluJqqAM) · ISLRTC “Hear, listen (sign 1)”, selected performance. Regional origin unspecified. |
| `SEE` | See · see · sees · देखना · देखता · dekhta | [ISLRTC](https://www.youtube.com/watch?v=7ZzerQxIzp4) · ISLRTC “See”, selected performance. Regional origin unspecified. |
| `LOOK` | Look · look · gaze · dekho · dekhiye · देखो · देखिए | [ISLRTC](https://www.youtube.com/watch?v=WlhFpHM7lYY) · ISLRTC “Look, gaze, see”, selected performance. Regional origin unspecified. |
| `SORRY` | Sorry · sorry · maaf · माफ · माफ़ · क्षमा · kshama | [ISLRTC](https://www.youtube.com/watch?v=TiPPYhh323E) · ISLRTC “Sorry (sign 1)”, selected performance. Regional origin unspecified. |
| `WELCOME` | Welcome · welcome · invite · swagat · स्वागत | [ISLRTC](https://www.youtube.com/watch?v=P8c9TRiU7HI) · ISLRTC “Invite, welcome”, selected performance. Regional origin unspecified. |

## Education

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `LEARN` | Learn · learn · learning · seekh · seekhna · सीख · सीखना | [ISLRTC](https://www.youtube.com/watch?v=MAZVS8doD6E) · ISLRTC “Learn (sign 1)”, selected performance. Regional origin unspecified. |
| `TEACH` | Teach · teach · teaching · sikhao · sikhana · सिखाओ · सिखाना | [ISLRTC](https://www.youtube.com/watch?v=ClqG0IIVDBA) · ISLRTC “Teach”, selected performance. Regional origin unspecified. |
| `TEACHER` | Teacher · teacher · teachers · adhyapak · शिक्षक · अध्यापक · shikshak | [ISLRTC](https://www.youtube.com/watch?v=HhgJ2Je_cSs) · ISLRTC “Teacher”, selected performance. Regional origin unspecified. |
| `STUDENT` | Student · student · students · vidyarthi · विद्यार्थी · छात्र | [ISLRTC](https://www.youtube.com/watch?v=EfEk1WUTZbw) · ISLRTC “Student”, selected performance. Regional origin unspecified. |
| `SCHOOL` | School · school · स्कूल · विद्यालय · vidyalaya | [ISLRTC](https://www.youtube.com/watch?v=_UQrz5J8Ook) · ISLRTC “School”, selected performance. Regional origin unspecified. |
| `COLLEGE` | College · college · कॉलेज · महाविद्यालय | [ISLRTC](https://www.youtube.com/watch?v=CNnZQINfB8E) · ISLRTC “College”, selected performance. Regional origin unspecified. |

## Quantity

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `AGAIN` | Again · again · repeat · dobara · phir · दोबारा · फिर · दुबारा | [ISLRTC](https://www.youtube.com/watch?v=aO1B2sAfigI) · ISLRTC “Again, repeat (sign 1)”, selected performance. Regional origin unspecified. |
| `MORE` | More · more · zyada · jyada · ज़्यादा · ज्यादा · अधिक · adhik | [ISLRTC](https://www.youtube.com/watch?v=xiG01KYGOiw) · ISLRTC “More (sign 1)”, selected performance. Regional origin unspecified. |
| `LESS` | Less · less · few · kam · कम | [ISLRTC](https://www.youtube.com/watch?v=F9JOa0fXPI4) · ISLRTC “Less, few”, selected performance. Regional origin unspecified. |
| `ALL` | All · all · everyone · sab · sabhi · सब · सभी | [ISLRTC](https://www.youtube.com/watch?v=NNAmDtu46B0) · ISLRTC “All (sign 1)”, selected performance. Regional origin unspecified. |
| `SOME` | Some · some · kuch · कुछ | [ISLRTC](https://www.youtube.com/watch?v=DdLcNUoMf1c) · ISLRTC “Some”, selected performance. Regional origin unspecified. |

## Descriptions

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `SAME` | Same · same · samaan · समान · एक जैसा | [ISLRTC](https://www.youtube.com/watch?v=JJamPbb5o_A) · ISLRTC “Same (sign 1)”, selected performance. Regional origin unspecified. |
| `DIFFERENT` | Different · different · alag · अलग | [ISLRTC](https://www.youtube.com/watch?v=cBtN1DlLXAs) · ISLRTC “Different”, selected performance. Regional origin unspecified. |
| `CORRECT` | Correct · correct · sahi · सही | [ISLRTC](https://www.youtube.com/watch?v=fypgOaSbEjY) · ISLRTC “Correct, right”, selected performance. Regional origin unspecified. |
| `WRONG` | Wrong · wrong · incorrect · galat · गलत | [ISLRTC](https://www.youtube.com/watch?v=n0NXSLz7Skk) · ISLRTC “Wrong, incorrect”, selected performance. Regional origin unspecified. |
| `BIG` | Big · big · large · bada · badi · बड़ा · बड़ी | [ISLRTC](https://www.youtube.com/watch?v=BFYTOi2N1w8) · ISLRTC “Big”, selected performance. Regional origin unspecified. |
| `SMALL` | Small · small · little · chhota · chota · छोटा · छोटी | [ISLRTC](https://www.youtube.com/watch?v=k0pUR0HlaNw) · ISLRTC “Small”, selected performance. Regional origin unspecified. |
| `FAST` | Fast · fast · quick · quickly · jaldi · tez · जल्दी · तेज़ · तेज | [ISLRTC](https://www.youtube.com/watch?v=vR-4fr66eOE) · ISLRTC “Fast (sign 1)”, selected performance. Regional origin unspecified. |
| `SLOW` | Slow · slow · slowly · dheere · dhire · धीरे | [ISLRTC](https://www.youtube.com/watch?v=_sL5FydI-Is) · ISLRTC “Slow”, selected performance. Regional origin unspecified. |
| `HOT` | Hot · hot · garam · garm · गरम · गर्म | [ISLRTC](https://www.youtube.com/watch?v=ke8JRiFHx3g) · ISLRTC “Hot”, selected performance. Regional origin unspecified. |
| `COLD` | Cold · cold · thanda · thandi · ठंडा · ठंडी · ठंड · thand | [ISLRTC](https://www.youtube.com/watch?v=EdGBkBi0xQ4) · ISLRTC “Cold”, selected performance. Regional origin unspecified. |
| `CLEAN` | Clean · clean · tidy · saaf · saf · साफ · साफ़ | [ISLRTC](https://www.youtube.com/watch?v=WiOoeG7LL6I) · ISLRTC “Clean, tidy”, selected performance. Regional origin unspecified. |

## Places

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `COMPANY` | Company · company · companies · compani · kampani · kampni · कंपनी · कम्पनी | [ISLRTC](https://www.youtube.com/watch?v=eI4NQgjp5l0) · ISLRTC “Company”, selected performance. Regional origin unspecified. |
| `HOME` | Home · home · house · ghar · घर | [ISLRTC](https://www.youtube.com/watch?v=U--0FZU2bDg) · ISLRTC “House, home”, selected performance. Regional origin unspecified. |
| `OFFICE` | Office · office · daftar · दफ्तर · ऑफिस | [ISLRTC](https://www.youtube.com/watch?v=8gAE5cho4ck) · ISLRTC “Office”, selected performance. Regional origin unspecified. |
| `HOSPITAL` | Hospital · hospital · aspatal · asptal · अस्पताल | [ISLRTC](https://www.youtube.com/watch?v=QPwNEJn87pI) · ISLRTC “Hospital”, selected performance. Regional origin unspecified. |
| `TOILET` | Toilet · toilet · restroom · washroom · bathroom · शौचालय · टॉयलेट · shauchalay | [RKMVERI](https://www.youtube.com/watch?v=p8-zJttOAKc) · RKMVERI “Toilet-1”, selected performance. Regional origin unspecified. |
| `MARKET` | Market · market · bazaar · bazar · बाज़ार · बाजार | [ISLRTC](https://www.youtube.com/watch?v=YW3Kif98Oow) · ISLRTC “Market”, selected performance. Regional origin unspecified. |
| `BANK` | Bank · bank · बैंक | [ISLRTC](https://www.youtube.com/watch?v=JTTju6PK-KQ) · ISLRTC “Bank (sign 1)”, selected performance. Regional origin unspecified. |
| `RESTAURANT` | Restaurant · restaurant · रेस्तरां · रेस्टोरेंट | [ISLRTC](https://www.youtube.com/watch?v=ioqbhTiIwL0) · ISLRTC “Restaurant”, selected performance. Regional origin unspecified. |
| `STATION` | Station · station · स्टेशन | [ISLRTC](https://www.youtube.com/watch?v=kV72VpKt6Is) · ISLRTC “Station”, selected performance. Regional origin unspecified. |
| `CITY` | City · city · town · shehar · shahar · शहर | [ISLRTC](https://www.youtube.com/watch?v=URA2L-D-MAQ) · ISLRTC “City sign 1”, selected performance. Regional origin unspecified. |
| `VILLAGE` | Village · village · gaon · गाँव · गांव | [ISLRTC](https://www.youtube.com/watch?v=sTrWqNmE5HA) · ISLRTC “Village (sign 1)”, selected performance. Regional origin unspecified. |
| `COUNTRY` | Country · country · desh · देश | [ISLRTC](https://www.youtube.com/watch?v=Qb3nTAfOz2Q) · ISLRTC “Country”, selected performance. Regional origin unspecified. |
| `INDIA` | India · india · bharat · भारत · हिंदुस्तान · hindustan | [ISLRTC](https://www.youtube.com/watch?v=hjbpSOoOBmw) · ISLRTC “India sign 1”, selected performance. Regional origin unspecified. |

## Time

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `TIME` | Time · time · samay · waqt · समय · वक्त | [ISLRTC](https://www.youtube.com/watch?v=vE_hLelUl-4) · ISLRTC “Time”, selected performance. Regional origin unspecified. |
| `TODAY` | Today · today · aaj · आज | [ISLRTC](https://www.youtube.com/watch?v=Iji2l3tYxHc) · ISLRTC “Today”, selected performance. Regional origin unspecified. |
| `YESTERDAY` | Yesterday · yesterday · beeta kal · बीता कल · बीते कल | [ISLRTC](https://www.youtube.com/watch?v=3fKtgE9aQso) · ISLRTC “Yesterday”, selected performance. Regional origin unspecified. |
| `NOW` | Now · now · ab · abhi · अभी · अब | [ISLRTC](https://www.youtube.com/watch?v=I4ZsuU5C6aw) · ISLRTC “Now, right now”, selected performance. Regional origin unspecified. |
| `LATER` | Later · later · baad mein · बाद में | [WinVinaya](https://www.youtube.com/watch?v=99zpbEIHbbY) · WinVinaya “Later”, selected performance. Regional origin unspecified. |
| `BEFORE` | Before · before · pehle · pahle · पहले | [ISLRTC](https://www.youtube.com/watch?v=pwmFabvAS3k) · ISLRTC “Before (sign 1)”, selected performance. Regional origin unspecified. |
| `DAY` | Day · day · din · दिन | [ISLRTC](https://www.youtube.com/watch?v=v_HmgeH-ABo) · ISLRTC “Day (sign 1)”, selected performance. Regional origin unspecified. |
| `NIGHT` | Night · night · raat · rat · रात | [ISLRTC](https://www.youtube.com/watch?v=rayOhAZhd2k) · ISLRTC “Night”, selected performance. Regional origin unspecified. |
| `EVENING` | Evening · evening · shaam · sham · शाम | [ISLRTC](https://www.youtube.com/watch?v=vB72KncjZis) · ISLRTC “Evening”, selected performance. Regional origin unspecified. |
| `WEEK` | Week · week · weeks · hafta · हफ्ता · सप्ताह · saptah | [ISLRTC](https://www.youtube.com/watch?v=EFuaKRVN4Yw) · ISLRTC “Week, one week (sign 1)”, selected performance. Regional origin unspecified. |
| `MONTH` | Month · month · months · mahina · महीना · महीने | [ISLRTC](https://www.youtube.com/watch?v=Mbd9TS2cITU) · ISLRTC “Month (sign 1)”, selected performance. Regional origin unspecified. |
| `YEAR` | Year · year · years · saal · sal · साल · वर्ष · varsh | [ISLRTC](https://www.youtube.com/watch?v=oMptigXjs8w) · ISLRTC “Year”, selected performance. Regional origin unspecified. |
| `MINUTE` | Minute · minute · minutes · minat · मिनट | [RKMVERI](https://www.youtube.com/watch?v=EDW7RoRvZOg) · RKMVERI “Minute”, selected performance. Regional origin unspecified. |
| `HOUR` | Hour · hour · hours · ghanta · घंटा · घंटे | [ISLRTC](https://www.youtube.com/watch?v=fNAwhyttX0Y) · ISLRTC “Hour”, selected performance. Regional origin unspecified. |
| `BIRTHDAY` | Birthday · birthday · janamdin · janmadin · जन्मदिन | [ISLRTC](https://www.youtube.com/watch?v=T41OsrviQCY) · ISLRTC “Birthday”, selected performance. Regional origin unspecified. |

## Money

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `MONEY` | Money · money · rupee · rupees · paise · paisa · पैसे · पैसा · रुपये · rupaye | [RKMVERI](https://www.youtube.com/watch?v=NZwNyVXvpTo) · RKMVERI “Money”, selected performance. Regional origin unspecified. |
| `PRICE` | Price · price · cost · keemat · kimat · कीमत | [ISLRTC](https://www.youtube.com/watch?v=s5cimY-et2g) · ISLRTC “Price”, selected performance. Regional origin unspecified. |
| `BUY` | Buy · buy · purchase · khareed · kharid · खरीद · खरीदना | [RKMVERI](https://www.youtube.com/watch?v=wyu_qsxDouM) · RKMVERI “Buy”, selected performance. Regional origin unspecified. |
| `SELL` | Sell · sell · bech · bechna · बेच · बेचना | [ISLRTC](https://www.youtube.com/watch?v=w8RSWGCRPDg) · ISLRTC “Sell”, selected performance. Regional origin unspecified. |
| `PAY` | Pay · pay · payment · bhugtan · भुगतान | [ISLRTC](https://www.youtube.com/watch?v=jypsSrTTBTM) · ISLRTC “Pay”, selected performance. Regional origin unspecified. |

## Travel

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `TICKET` | Ticket · ticket · tickets · tikat · टिकट | [ISLRTC](https://www.youtube.com/watch?v=rmgyo8yyqfo) · ISLRTC “Ticket”, selected performance. Regional origin unspecified. |
| `BUS` | Bus · bus · buses · बस | [ISLRTC](https://www.youtube.com/watch?v=HufgJPpb1kQ) · ISLRTC “Bus (sign 1)”, selected performance. Regional origin unspecified. |
| `TRAIN` | Train · train · rail · ट्रेन · रेल · रेलगाड़ी · railgadi | [ISLRTC](https://www.youtube.com/watch?v=X6ZfXYmVdZY) · ISLRTC “Train (sign 1)”, selected performance. Regional origin unspecified. |
| `CAR` | Car · car · cars · gaadi · gadi · कार · गाड़ी | [ISLRTC](https://www.youtube.com/watch?v=SUGgjeP54CQ) · ISLRTC “Car”, selected performance. Regional origin unspecified. |
| `BICYCLE` | Bicycle · bicycle · cycle · साइकिल | [ISLRTC](https://www.youtube.com/watch?v=N4NevefkpsQ) · ISLRTC “Cycle”, selected performance. Regional origin unspecified. |
| `ROAD` | Road · road · street · sadak · सड़क · रास्ता · rasta | [ISLRTC](https://www.youtube.com/watch?v=ebmhe4dOwOw) · ISLRTC “Road”, selected performance. Regional origin unspecified. |

## Objects

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `DOOR` | Door · door · darwaza · darwaja · दरवाजा · दरवाज़ा | [ISLRTC](https://www.youtube.com/watch?v=EXJmDDFi-5g) · ISLRTC “Door”, selected performance. Regional origin unspecified. |
| `WINDOW` | Window · window · khidki · खिड़की | [ISLRTC](https://www.youtube.com/watch?v=IGLajxnXGIU) · ISLRTC “Window”, selected performance. Regional origin unspecified. |
| `CHAIR` | Chair · chair · kursi · कुर्सी | [ISLRTC](https://www.youtube.com/watch?v=4fU0DaBpOMU) · ISLRTC “Chair”, selected performance. Regional origin unspecified. |
| `TABLE` | Table · table · desk · mez · मेज · मेज़ | [ISLRTC](https://www.youtube.com/watch?v=YQflbkaOx2g) · ISLRTC “Table, desk”, selected performance. Regional origin unspecified. |
| `BED` | Bed · bed · bistar · बिस्तर · पलंग · palang | [RKMVERI](https://www.youtube.com/watch?v=PWuJv2FHsvA) · RKMVERI “Bed”, selected performance. Regional origin unspecified. |
| `PHONE` | Phone · phone · mobile · mobile phone · telephone · फोन · फ़ोन · मोबाइल | [ISLRTC](https://www.youtube.com/watch?v=1IVmX0dfoUY) · ISLRTC “Phone”, selected performance. Regional origin unspecified. |
| `COMPUTER` | Computer · computer · laptop · कंप्यूटर · कम्प्यूटर · लैपटॉप | [ISLRTC](https://www.youtube.com/watch?v=4epyVRUXIWA) · ISLRTC “Computer”, selected performance. Regional origin unspecified. |
| `INTERNET` | Internet · internet · इंटरनेट | [ISLRTC](https://www.youtube.com/watch?v=Zj_vIX40c4U) · ISLRTC “Internet”, selected performance. Regional origin unspecified. |

## Food

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `EAT` | Eat · eat · eating · khao · khaiye · खाओ · खाइए · खाना खाना | [ISLRTC](https://www.youtube.com/watch?v=Cgs1MibMXJ0) · ISLRTC “Eat”, selected performance. Regional origin unspecified. |
| `DRINK` | Drink · drink · drinking · piyo · pijiye · पीना · पियो · पीजिए | [ISLRTC](https://www.youtube.com/watch?v=0HcbAAaV73Y) · ISLRTC “Drink”, selected performance. Regional origin unspecified. |
| `BREAD` | Bread · bread · ब्रेड | [ISLRTC](https://www.youtube.com/watch?v=MNCeezFR_YI) · ISLRTC “Bread”, selected performance. Regional origin unspecified. |
| `RICE` | Rice · rice · chawal · चावल | [ISLRTC](https://www.youtube.com/watch?v=ds5lPKnltQc) · ISLRTC “Rice”, selected performance. Regional origin unspecified. |
| `FRUIT` | Fruit · fruit · fruits · phal · fal · फल | [ISLRTC](https://www.youtube.com/watch?v=oeH2BtfiHVI) · ISLRTC “Fruits”, selected performance. Regional origin unspecified. |
| `VEGETABLE` | Vegetable · vegetable · vegetables · sabzi · sabji · सब्जी · सब्ज़ी | [ISLRTC](https://www.youtube.com/watch?v=cJ4I6c7G3Z8) · ISLRTC “Vegetables”, selected performance. Regional origin unspecified. |
| `APPLE` | Apple · apple · apples · seb · सेब | [ISLRTC](https://www.youtube.com/watch?v=nuYcIMq8e5U) · ISLRTC “Apple”, selected performance. Regional origin unspecified. |
| `BANANA` | Banana · banana · bananas · kela · केला | [ISLRTC](https://www.youtube.com/watch?v=GYVZ3VpzJRI) · ISLRTC “Banana”, selected performance. Regional origin unspecified. |
| `SUGAR` | Sugar · sugar · cheeni · chini · चीनी · शक्कर · shakkar | [ISLRTC](https://www.youtube.com/watch?v=knDXwoLESEc) · ISLRTC “Sugar”, selected performance. Regional origin unspecified. |
| `SALT` | Salt · salt · namak · नमक | [ISLRTC](https://www.youtube.com/watch?v=7EWF3Rsjn6Y) · ISLRTC “Salt”, selected performance. Regional origin unspecified. |
| `COFFEE` | Coffee · coffee · कॉफी · कॉफ़ी | [RKMVERI](https://www.youtube.com/watch?v=JmsjCb19HB4) · RKMVERI “Coffee”, selected performance. Regional origin unspecified. |
| `JUICE` | Juice · juice · ras · रस · जूस | [ISLRTC](https://www.youtube.com/watch?v=dSF64aB7oIs) · ISLRTC “Juice”, selected performance. Regional origin unspecified. |
| `BREAKFAST` | Breakfast · breakfast · nashta · naashta · नाश्ता | [RKMVERI](https://www.youtube.com/watch?v=JeJLv2tM3nY) · RKMVERI “Breakfast”, selected performance. Regional origin unspecified. |
| `LUNCH` | Lunch · lunch · दोपहर का खाना · dopahar ka khana | [ISLRTC](https://www.youtube.com/watch?v=1vpIZUFKZpQ) · ISLRTC “Lunch”, selected performance. Regional origin unspecified. |
| `DINNER` | Dinner · dinner · रात का खाना · raat ka khana | [ISLRTC](https://www.youtube.com/watch?v=-a0-goHN-rQ) · ISLRTC “Dinner”, selected performance. Regional origin unspecified. |

## Numbers

| Gloss ID | Caption and aliases | Chosen reference / variant |
| --- | --- | --- |
| `ZERO` | 0 · zero · 0 · ० · shunya · शून्य | [ISLRTC](https://www.youtube.com/watch?v=pwGHjBM_o0A) · ISLRTC “0 zero”, selected performance. Regional origin unspecified. |
| `ONE` | 1 · one · 1 · १ · ek · एक | [ISLRTC](https://www.youtube.com/watch?v=lH6pT7nQb9A) · ISLRTC “1 one”, selected performance. Regional origin unspecified. |
| `TWO` | 2 · two · 2 · २ · do · दो | [ISLRTC](https://www.youtube.com/watch?v=MhHOduyqKv4) · ISLRTC “2 two”, selected performance. Regional origin unspecified. |
| `FOUR` | 4 · four · 4 · ४ · chaar · char · चार | [ISLRTC](https://www.youtube.com/watch?v=ouQmvo795rE) · ISLRTC “4 four”, selected performance. Regional origin unspecified. |
| `FIVE` | 5 · five · 5 · ५ · paanch · panch · पाँच · पांच | [ISLRTC](https://www.youtube.com/watch?v=BYnUpQfk3Ts) · ISLRTC “5 five”, selected performance. Regional origin unspecified. |
| `SIX` | 6 · six · 6 · ६ · chhe · छह | [ISLRTC](https://www.youtube.com/watch?v=T6vd9Criu48) · ISLRTC “6 six”, selected performance. Regional origin unspecified. |
| `SEVEN` | 7 · seven · 7 · ७ · saat · सात | [ISLRTC](https://www.youtube.com/watch?v=MZZ52lsCfSw) · ISLRTC “7 seven”, selected performance. Regional origin unspecified. |
| `EIGHT` | 8 · eight · 8 · ८ · aath · आठ | [ISLRTC](https://www.youtube.com/watch?v=l_QL6DBEeFk) · ISLRTC “8 eight”, selected performance. Regional origin unspecified. |
| `NINE` | 9 · nine · 9 · ९ · nau · नौ | [ISLRTC](https://www.youtube.com/watch?v=-NQKa7Pmhx4) · ISLRTC “9 nine”, selected performance. Regional origin unspecified. |
| `TEN` | 10 · ten · 10 · १० · das · दस | [ISLRTC](https://www.youtube.com/watch?v=eSFyfkFVTIU) · ISLRTC “10 ten”, selected performance. Regional origin unspecified. |
