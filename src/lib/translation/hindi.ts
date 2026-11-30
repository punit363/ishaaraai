/** Bounded Hindi vocabulary for the local ASL mapper, not full sentence translation. */
const WORDS: Record<string, string> = {
  नमस्ते: "HELLO",
  नमस्कार: "HELLO",
  धन्यवाद: "THANK YOU",
  शुक्रिया: "THANK YOU",
  स्वागत: "WELCOME",
  अलविदा: "BYE",
  कृपया: "PLEASE",
  माफ़: "SORRY",
  माफ: "SORRY",
  मैं: "I",
  मुझे: "ME",
  मेरा: "MY",
  मेरी: "MY",
  मेरे: "MY",
  हम: "WE",
  हमारा: "OUR",
  आप: "YOU",
  तुम: "YOU",
  तुम्हारा: "YOUR",
  आपका: "YOUR",
  आपकी: "YOUR",
  आपके: "YOUR",
  वह: "HE",
  वो: "HE",
  वे: "THEY",
  यह: "THIS",
  ये: "THIS",
  यहाँ: "HERE",
  यहां: "HERE",
  वहाँ: "THERE",
  वहां: "THERE",
  नाम: "NAME",
  क्या: "WHAT",
  कैसे: "HOW",
  कैसी: "HOW",
  कैसा: "HOW",
  कहाँ: "WHERE",
  कहां: "WHERE",
  कब: "WHEN",
  कौन: "WHO",
  क्यों: "WHY",
  कितना: "HOW MUCH",
  कितने: "HOW MANY",
  हाँ: "YES",
  हां: "YES",
  नहीं: "NO",
  नही: "NO",
  मत: "NOT",
  ना: "NO",
  अच्छा: "GOOD",
  अच्छी: "GOOD",
  ठीक: "GOOD",
  बुरा: "BAD",
  खुश: "HAPPY",
  दुखी: "SAD",
  प्यार: "LOVE",
  पसंद: "LIKE",
  दोस्त: "FRIEND",
  मित्र: "FRIEND",
  परिवार: "FAMILY",
  माँ: "MOTHER",
  मां: "MOTHER",
  माता: "MOTHER",
  पिता: "FATHER",
  पापा: "FATHER",
  भाई: "BROTHER",
  बहन: "SISTER",
  बच्चा: "CHILD",
  बच्चे: "CHILDREN",
  पानी: "WATER",
  खाना: "FOOD",
  भोजन: "FOOD",
  खाओ: "EAT",
  खाएं: "EAT",
  पीना: "DRINK",
  पियो: "DRINK",
  चाय: "TEA",
  कॉफी: "COFFEE",
  दूध: "MILK",
  रोटी: "BREAD",
  चावल: "RICE",
  घर: "HOME",
  स्कूल: "SCHOOL",
  काम: "WORK",
  पढ़ना: "READ",
  पढ़ाई: "STUDY",
  सीखना: "LEARN",
  मदद: "HELP",
  चाहिए: "WANT",
  चाहिये: "WANT",
  चाहता: "WANT",
  चाहती: "WANT",
  जरूरत: "NEED",
  ज़रूरत: "NEED",
  समझ: "UNDERSTAND",
  समझा: "UNDERSTAND",
  समझना: "UNDERSTAND",
  जानता: "KNOW",
  जानती: "KNOW",
  बोलो: "SPEAK",
  बोलना: "SPEAK",
  सुनो: "LISTEN",
  सुनना: "LISTEN",
  देखो: "LOOK",
  देखना: "LOOK",
  आओ: "COME",
  आना: "COME",
  आइए: "COME",
  जाओ: "GO",
  जाना: "GO",
  जाऊंगा: "GO",
  जाऊँगा: "GO",
  रुको: "WAIT",
  इंतजार: "WAIT",
  रुकिए: "STOP",
  बैठो: "SIT",
  बैठिए: "SIT",
  चलो: "WALK",
  सोना: "SLEEP",
  आज: "TODAY",
  कल: "TOMORROW",
  अभी: "NOW",
  सुबह: "MORNING",
  दोपहर: "AFTERNOON",
  रात: "NIGHT",
  शाम: "EVENING",
  समय: "TIME",
  दिन: "DAY",
  सप्ताह: "WEEK",
  महीना: "MONTH",
  साल: "YEAR",
  बाद: "AFTER",
  पहले: "BEFORE",
  एक: "ONE",
  दो: "TWO",
  तीन: "THREE",
  चार: "FOUR",
  पांच: "FIVE",
  पाँच: "FIVE",
  छह: "SIX",
  सात: "SEVEN",
  आठ: "EIGHT",
  नौ: "NINE",
  दस: "TEN",
  बड़ा: "BIG",
  छोटी: "SMALL",
  छोटा: "SMALL",
  बहुत: "MANY",
  नया: "NEW",
  पुराना: "OLD",
  दर्द: "PAIN",
  बुखार: "FEVER",
  दवाई: "MEDICINE",
  दवा: "MEDICINE",
  डॉक्टर: "DOCTOR",
  अस्पताल: "HOSPITAL",
  सिर: "HEAD",
  पेट: "STOMACH",
  हाथ: "HAND",
  आँख: "EYE",
  कान: "EAR",
  बीमार: "SICK",
  खाली: "EMPTY",
  और: "AND",
  लेकिन: "BUT",
  या: "OR",
  साथ: "WITH",
  फिर: "AGAIN",
  है: "",
  हैं: "",
  हूं: "",
  हूँ: "",
  हो: "",
  था: "",
  थी: "",
  थे: "",
  का: "",
  की: "",
  के: "",
  को: "",
  जी: "",
};

const CONSONANTS: Record<string, string> = {
  क: "k",
  ख: "kh",
  ग: "g",
  घ: "gh",
  ङ: "ng",
  च: "ch",
  छ: "chh",
  ज: "j",
  झ: "jh",
  ञ: "ny",
  ट: "t",
  ठ: "th",
  ड: "d",
  ढ: "dh",
  ण: "n",
  त: "t",
  थ: "th",
  द: "d",
  ध: "dh",
  न: "n",
  प: "p",
  फ: "ph",
  ब: "b",
  भ: "bh",
  म: "m",
  य: "y",
  र: "r",
  ल: "l",
  व: "v",
  श: "sh",
  ष: "sh",
  स: "s",
  ह: "h",
  ळ: "l",
};
const NUKTA: Record<string, string> = {
  क: "q",
  ख: "kh",
  ग: "gh",
  ज: "z",
  ड: "r",
  ढ: "rh",
  फ: "f",
  य: "y",
  न: "n",
  र: "r",
  ळ: "l",
};
const VOWELS: Record<string, string> = {
  अ: "a",
  आ: "a",
  इ: "i",
  ई: "i",
  उ: "u",
  ऊ: "u",
  ऋ: "ri",
  ॠ: "ri",
  ए: "e",
  ऐ: "ai",
  ओ: "o",
  औ: "au",
  ऑ: "o",
  ऍ: "e",
};
const MATRAS: Record<string, string> = {
  "ा": "a",
  "ि": "i",
  "ी": "i",
  "ु": "u",
  "ू": "u",
  "ृ": "ri",
  "ॄ": "ri",
  "े": "e",
  "ै": "ai",
  "ो": "o",
  "ौ": "au",
  "ॉ": "o",
  "ॅ": "e",
};

/** Approximate ASCII spelling for unknown Hindi names/words; this is not English translation. */
export function romanize(word: string): string | undefined {
  const chars = [...word.normalize("NFC")];
  let result = "";
  let finalImplicitVowel = false;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]!;
    if (ch === "\u200c" || ch === "\u200d") continue;
    const consonant = CONSONANTS[ch];
    if (consonant) {
      let sound = consonant;
      if (chars[i + 1] === "़") {
        sound = NUKTA[ch] ?? sound;
        i++;
      }
      result += sound;
      const next = chars[i + 1] ?? "";
      if (next === "्") {
        i++;
        finalImplicitVowel = false;
      } else if (MATRAS[next]) {
        result += MATRAS[next];
        i++;
        finalImplicitVowel = false;
      } else {
        result += "a";
        finalImplicitVowel = true;
      }
    } else if (VOWELS[ch]) {
      result += VOWELS[ch];
      finalImplicitVowel = false;
    } else if (ch >= "०" && ch <= "९") {
      result += String(ch.charCodeAt(0) - "०".charCodeAt(0));
      finalImplicitVowel = false;
    } else if (ch === "ं" || ch === "ँ") {
      result += /[पफबभम]/u.test(chars[i + 1] ?? "") ? "m" : "n";
      finalImplicitVowel = false;
    } else if (ch === "ः") {
      result += "h";
      finalImplicitVowel = false;
    } else {
      return undefined;
    }
  }
  if (finalImplicitVowel && result.endsWith("a")) result = result.slice(0, -1);
  return result || undefined;
}

export function prepareHindi(text: string): string {
  return text
    .normalize("NFC")
    .replace(/[\p{L}\p{M}\p{N}\u200c\u200d]+/gu, (word) => {
      if (!/^[\u0900-\u097f\u200c\u200d]+$/u.test(word)) return word;
      if (Object.hasOwn(WORDS, word)) return WORDS[word]!;
      const latin = romanize(word);
      if (!latin) return word; // Keep unsupported text visible in the diagnostic.
      return /^\d+$/.test(latin) ? latin : `FS:${latin}`;
    });
}
