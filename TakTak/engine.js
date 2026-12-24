"use strict";
const stems =
    "k kh g gh ng ch chh j jh ny T Th D Dh N t th d dh n p ph b bh m y r l v sh Sh s h L ksh dny R".split(
      " ",
    ),
  letters = [..."कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ", "क्ष", "ज्ञ", "ऱ"],
  vowels = [..."अआइईउऊएऐओऔ", "अं", "अः", "ॲ", "ऑ", "ऋ"],
  caps = "A Aa I Ee U Oo E Ai O Au AM AH AA AO RR".split(" "),
  forms = ["", ..."ािीुूेैोौंःॅॉृ"],
  endings = "a aa i ee u oo e ai o au aM aH A O ru".split(" "),
  marks = {
    "ं": "M",
    "ः": "H",
    "ँ": "~",
    "।": "|",
    "॥": "||",
    ऽ: "^",
    "-": "_",
    "…": "...",
    "“": "[",
    "”": "]",
    "‘": "{",
    "’": "}",
    "\n": "\n",
  },
  dict = new Map(),
  codes = new Map();
function pair(g, k) {
  if (dict.has(k)) throw Error(k);
  dict.set(k, g);
  codes.set(g, k);
}
letters.forEach((g, i) => {
  forms.forEach((f, j) => pair(g + f, stems[i] + endings[j]));
  if (g !== "ऱ") pair(g + "्", stems[i] + (g === "र" ? "--" : "-"));
});
pair("ऱ्", "r-");
vowels.forEach((v, i) => pair(v, caps[i]));
Object.entries(marks).forEach(([g, k]) => pair(g, k));
[..."०१२३४५६७८९"].forEach((n, i) => pair(n, String(i)));
for (let c of ' .,!?;:()"/%+=') pair(c, c);
const tidy = (s) =>
  s
    .normalize("NFC")
    .replace(/र\u200d्|र्\u200d/g, "ऱ्")
    .replace(/अॅ/g, "ॲ")
    .replace(/आॅ/g, "ऑ")
    .replace(/\r/g, "");
function decode(raw) {
  return raw
    .replace(/(^|\s)aa/g, "$1Aa")
    .split("'")
    .map((s) => {
      let dp = Array(s.length + 1);
      dp[s.length] = "";
      for (let i = s.length - 1; i >= 0; i--)
        for (let j = Math.min(s.length, i + 7); j > i; j--) {
          let v = dict.get(s.slice(i, j));
          // A bare stem is complete only at a word boundary.
          if (!v && (j === s.length || /[^a-zA-Z~-]/.test(s[j]))) {
            const index = stems.indexOf(s.slice(i, j));
            if (index >= 0) v = letters[index];
          }
          if (v && dp[j] != null) {
            dp[i] = v + dp[j];
            break;
          }
        }
      return dp[0] ?? null;
    })
    .reduce((a, b) => (a == null || b == null ? null : a + b), "");
}
function encode(input, shorten = true) {
  let s = tidy(input),
    units = [],
    word = "",
    raw = "";
  for (let i = 0; i < s.length; ) {
    let g;
    for (let j = Math.min(i + 5, s.length); j > i; j--)
      if (codes.has(s.slice(i, j))) {
        g = s.slice(i, j);
        break;
      }
    if (!g) throw Error("Unsupported character “" + s[i] + "” in " + s.slice(Math.max(0, i - 8), i + 8));
    let k = codes.get(g);
    // Keep chart forms for isolated letters and preserve ambiguous spellings.
    if (shorten && /[\p{L}\p{M}]/u.test(s[i - 1] || "") && letters.includes(g) &&
        !/[\p{L}\p{M}]/u.test(s[i + g.length] || "") &&
        decode(raw + k.slice(0, -1)) === word + g) k = k.slice(0, -1);
    if (decode(raw + k) !== word + g) {
      k = "'" + k;
      word = "";
      raw = "";
    }
    word += g;
    raw += k.replace("'", "");
    if (/\s/.test(g)) {
      word = raw = "";
    }
    let prev = units.at(-1);
    if (prev && (prev.g.endsWith("्") || "ंःँ".includes(g))) {
      prev.k += k;
      prev.g += g;
    } else units.push({ g, k });
    i += g.length;
  }
  return units;
}
const spell = (s) =>
  encode(s)
    .map((x) => x.k)
    .join("");
