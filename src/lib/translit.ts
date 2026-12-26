// Lightweight phonetic (roman -> Indic) transliteration for Hindi & Kannada.
// Type "namaste" -> नमस्ते, "namaskara" -> ನಮಸ್ಕಾರ.

type Map = Record<string, string>;

const HI = {
  virama: "\u094D",
  cons: {
    kh: "ख", gh: "घ", chh: "छ", ch: "च", jh: "झ", Th: "ठ", Dh: "ढ", th: "थ", dh: "ध",
    ph: "फ", bh: "भ", sh: "श", Sh: "ष", ny: "ञ", ng: "ङ", gy: "ज्ञ", ksh: "क्ष", tr: "त्र",
    k: "क", g: "ग", c: "च", j: "ज", T: "ट", D: "ड", N: "ण", t: "त", d: "द", n: "न",
    p: "प", b: "ब", m: "म", y: "य", r: "र", l: "ल", v: "व", w: "व", s: "स", h: "ह", L: "ळ",
  } as Map,
  vow: { aa: "आ", ii: "ई", ee: "ई", uu: "ऊ", oo: "ऊ", ai: "ऐ", au: "औ", ri: "ऋ", a: "अ", i: "इ", u: "उ", e: "ए", o: "ओ" } as Map,
  mat: { aa: "ा", ii: "ी", ee: "ी", uu: "ू", oo: "ू", ai: "ै", au: "ौ", ri: "ृ", a: "", i: "ि", u: "ु", e: "े", o: "ो" } as Map,
  extra: { M: "ं", H: "ः" } as Map,
};

const KN = {
  virama: "\u0CCD",
  cons: {
    kh: "ಖ", gh: "ಘ", chh: "ಛ", ch: "ಚ", jh: "ಝ", Th: "ಠ", Dh: "ಢ", th: "ಥ", dh: "ಧ",
    ph: "ಫ", bh: "ಭ", sh: "ಶ", Sh: "ಷ", ny: "ಞ", ng: "ಙ", ksh: "ಕ್ಷ", tr: "ತ್ರ",
    k: "ಕ", g: "ಗ", c: "ಚ", j: "ಜ", T: "ಟ", D: "ಡ", N: "ಣ", t: "ತ", d: "ದ", n: "ನ",
    p: "ಪ", b: "ಬ", m: "ಮ", y: "ಯ", r: "ರ", l: "ಲ", v: "ವ", w: "ವ", s: "ಸ", h: "ಹ", L: "ಳ",
  } as Map,
  vow: { aa: "ಆ", ii: "ಈ", ee: "ಈ", uu: "ಊ", oo: "ಊ", ai: "ಐ", au: "ಔ", ri: "ಋ", a: "ಅ", i: "ಇ", u: "ಉ", e: "ಎ", o: "ಒ" } as Map,
  mat: { aa: "ಾ", ii: "ೀ", ee: "ೀ", uu: "ೂ", oo: "ೂ", ai: "ೈ", au: "ೌ", ri: "ೃ", a: "", i: "ಿ", u: "ು", e: "ೆ", o: "ೊ" } as Map,
  extra: { M: "ಂ", H: "ಃ" } as Map,
};

const SCRIPTS = { hi: HI, kn: KN };

const longestMatch = (map: Map, s: string, i: number) => {
  for (let len = 3; len >= 1; len--) {
    const chunk = s.slice(i, i + len);
    if (chunk.length === len && map[chunk] !== undefined) return chunk;
  }
  return null;
};

export function transliterate(word: string, lang: "hi" | "kn"): string {
  const S = SCRIPTS[lang];
  let out = "";
  let i = 0;
  while (i < word.length) {
    const c = longestMatch(S.cons, word, i);
    if (c) {
      i += c.length;
      out += S.cons[c] ?? "";
      const v = longestMatch(S.vow, word, i);
      if (v) {
        i += v.length;
        out += S.mat[v] ?? "";
      } else {
        out += S.virama;
      }
      continue;
    }
    const v = longestMatch(S.vow, word, i);
    if (v) {
      i += v.length;
      out += S.vow[v] ?? "";
      continue;
    }
    const e = S.extra[word[i] ?? ""];
    if (e) {
      out += e;
      i += 1;
      continue;
    }
    out += word[i];
    i += 1;
  }
  return out;
}
