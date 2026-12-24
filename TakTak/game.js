"use strict";
const $ = (id) => document.getElementById(id),
  app = $("app"),
  modal = $("modal"),
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  btn = (a, t, c = "", attrs = "") => `<button data-a="${esc(a)}" class="${c}" ${attrs}>${t}</button>`,
  pick = (a) => a[Math.floor(Math.random() * a.length)],
  shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  metric = (v, t) => `<div><b>${esc(v)}</b><small>${t}</small></div>`,
  track = (n) => `<div class="track"><div style="width:${n}%"></div></div>`,
  opts = (a) => a.map((v, i) => `<option value="${i}">${esc(v)}</option>`).join(""),
  bands = ["Easy · सोपे", "Intermediate · मध्यम", "Advanced · अवघड"],
  banks = { Words: words, Sentences: sentences, Poems: poems, Passages: passages },
  storeKey = "taktak-tanklekhan-v1",
  date = () => new Date().toLocaleDateString("sv-SE");
let db = { players: [], sound: true, motion: !matchMedia("(prefers-reduced-motion: reduce)").matches },
  p = null,
  r = null,
  units = [],
  last = 0,
  mode = "",
  stem = null,
  layout = false,
  audio,
  category = "Words",
  level = 0,
  entry = 0;
function warn() {
  $("warning").textContent = "Browser storage unavailable or full. Download your progress before leaving.";
}
try {
  let data = localStorage.getItem(storeKey);
  if (data) db = JSON.parse(data);
} catch {
  warn();
}
function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(db));
  } catch {
    warn();
  }
}
function profile(name) {
  return {
    name,
    created: date(),
    history: [],
    mistakes: {},
    draft: null,
    keys: 0,
    errors: 0,
    backspaces: 0,
    time: 0,
  };
}
function totals(q) {
  let h = q.history,
    score = 0,
    stars = Array(45).fill(0),
    best = 0;
  for (let a of h) {
    score += a.points;
    best = Math.max(best, a.wpm);
    if (a.lesson >= 0) stars[a.lesson] = Math.max(stars[a.lesson], a.stars);
  }
  let next = stars.indexOf(0);
  return {
    score,
    stars,
    next: next < 0 ? 45 : next,
    best,
    count: stars.reduce((a, b) => a + b, 0),
    days: new Set(h.map((x) => x.date)).size,
  };
}
function settings() {
  for (let k of ["sound", "motion"]) {
    $(k).textContent = (k === "sound" ? "Sound" : "Motion") + (db[k] ? " on" : " off");
    $(k).setAttribute("aria-pressed", db[k]);
  }
  document.body.classList.toggle("still", !db.motion);
}
function tone(hz = 420, d = 0.045) {
  if (!db.sound) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    let a = audio.createOscillator(),
      g = audio.createGain();
    a.type = "sine";
    a.frequency.value = hz;
    g.gain.value = 0.055;
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + d);
    a.connect(g).connect(audio.destination);
    a.start();
    a.stop(audio.currentTime + d);
  } catch {}
}
function screen(name, html) {
  mode = name;
  app.innerHTML = html;
  window.scrollTo(0, 0);
  for (let id of ["stats", "cert", "switcher"]) $(id).hidden = !p;
  if (p) $("switcher").textContent = p.name + " ⇄";
}
function leave() {
  if (r) {
    pause();
    r = null;
  }
  if (modal.open) modal.close();
}
function welcome() {
  leave();
  p = null;
  screen(
    "welcome",
    `<section class="hero"><span class="tag">Marathi Typing Game</span><h1 lang="mr">टकटक<br>टंकलेखन</h1><p>Learn to type Marathi, one letter at a time.</p>${btn("new", "Enter your name &nbsp; →", "primary")}<img src="fox.svg" alt="A fox in a teal scarf typing"></section>
 <div class="row between"><h2>Saved players <span class="muted"> · ${db.players.length}</span></h2>${btn("import", "↑ &nbsp; Load progress")}</div>
 ${
   db.players.length
     ? `<div class="grid">${db.players
         .map((q, i) => {
           let t = totals(q);
           return btn(
             "player:" + i,
             `<strong>${esc(q.name)}</strong><small>${t.next}/45 lessons · ${t.score} points ${q.draft ? "· In progress" : ""}</small>${track((t.next / 45) * 100)}Continue →`,
             "tile",
           );
         })
         .join("")}</div>`
     : `<div class="panel row"><span class="avatar">अ</span><div><b>Your adventure starts here</b><small>Enter a name to save progress in this browser. You can use Marathi or English.</small></div></div>`
 }
 <small>Anyone using this browser profile can see saved names and scores. Download a backup before moving the game.</small>`,
  );
}
function showName() {
  layout = false;
  stem = null;
  modal.innerHTML = `<div class="row"><h2 class="grow">What’s your name?</h2>${btn("close", "Close")}</div><div class="row">${btn("lang", "मराठी keyboard", "", 'id="lang"')}<input id="name" maxlength="60" placeholder="Type your name" aria-label="Player name" autocomplete="off" spellcheck="false"><strong class="mr" id="preview"></strong>${btn("create", "Start →", "primary")}</div><small id="namehelp">Use your usual keyboard or switch to Marathi.</small><div id="error" role="alert"></div><div id="kbd"></div>`;
  modal.showModal();
  $("name").focus();
}
function namePreview() {
  let s = $("name").value.trim();
  $("preview").textContent = layout ? (decode(s) ?? "…") : "";
  $("error").textContent = "";
}
function create() {
  let name = $("name").value.trim();
  if (layout) name = decode(name);
  if (!name || name.length > 40 || !/[\p{L}\p{N}]/u.test(name)) {
    $("error").textContent = "Enter a complete name up to 40 characters. Try Aar--yaa for आर्या.";
    return;
  }
  let same = db.players.find((q) => q.name.toLowerCase() === name.toLowerCase());
  if (same) {
    $("error").textContent = "Name already saved. Select it on the welcome screen or choose another.";
    return;
  }
  p = profile(name);
  db.players.push(p);
  save();
  dashboard();
}
function dashboard() {
  leave();
  let t = totals(p),
    n = t.next;
  screen(
    "dash",
    `<div class="row between"><h1>नमस्कार, ${esc(p.name)}!</h1><div class="metrics">${metric(t.score, "Points")}${metric(t.count + " / 135", "Stars")}${metric(t.best, "Best WPM")}</div></div>
 <div class="panel row" style="background:#ffecd1"><img src="fox.svg" width="100" alt=""><div class="grow"><small>${p.draft ? "Unfinished round" : n === 45 ? "Journey complete!" : "Your next lesson · " + (n + 1) + " of 45"}</small><h2>${esc(p.draft?.title ?? stages[Math.floor(n / 5)] ?? "शाबास!")}</h2>${track((n / 45) * 100)}</div>${p.draft ? btn("resume", "Resume →", "primary") : btn("lesson:" + (n % 45), n === 45 ? "Play again" : "Start lesson →", "primary")}${btn("practice", "Free practice")}</div>
 <div class="row between"><h2>Your journey</h2><small>Earn 80% accuracy to advance · 5 rounds per stage</small></div>
 <div class="grid">${stages
   .map(
     (s, i) =>
       `<div class="tile ${n >= i * 5 + 5 ? "done" : Math.floor(n / 5) === i ? "current" : ""}"><small>Stage ${i + 1} &nbsp; · &nbsp; ${words[i].slice(0, 3).join(" · ")}</small><strong>${s}</strong><div class="row" style="gap:6px">${t.stars
         .slice(i * 5, i * 5 + 5)
         .map((a, j) =>
           btn(
             "lesson:" + (i * 5 + j),
             a ? "★" + a : j + 1,
             "plain",
             (i * 5 + j > n ? "disabled " : "") +
               'aria-label="Stage ' +
               (i + 1) +
               " round " +
               (j + 1) +
               " stars " +
               a +
               '"',
           ),
         )
         .join("")}</div></div>`,
   )
   .join("")}</div>
 <div class="row between">${btn("download", "↓ Download progress")}${btn("delete", "Delete player", "plain")}</div>`,
  );
}
function practice() {
  leave();
  let bank = banks[category],
    list = bank?.[level],
    isWord = category === "Words",
    isText = category === "Custom",
    weak = weakest();
  screen(
    "practice",
    `<div class="row between"><h1>Free practice</h1>${btn("dash", "← Journey")}</div><div class="panel"><div class="row">${[...Object.keys(banks), "Weak spots", "Custom", "Notebook"].map((c) => btn("cat:" + c, c, c === category ? "selected" : "")).join("")}</div>
 <div class="row between" style="justify-content:start">${bank ? `<label>Difficulty<select id="level">${opts(isWord ? stages : bands)}</select></label>` : ""}
 ${isWord ? `<label>Challenge<select id="length"><option value="10">10 words</option><option value="25">25 words</option><option value="-30">30 seconds</option><option value="-60">60 seconds</option><option value="-120">2 minutes</option></select></label>` : list ? `<label>Choose a text<select id="entry">${opts(list.map((x) => x.title || x))}</select></label>${btn("random", "Shuffle")}` : ""}</div>
 ${isText ? '<textarea id="custom" rows="5" maxlength="3000" placeholder="Paste or type Marathi text here" aria-label="Custom Marathi text"></textarea>' : `<p class="mr" style="font-size:22px;white-space:pre-line">${isWord ? list.slice(0, 10).join(" · ") : list ? esc(list[entry].body || list[entry]) : category === "Weak spots" ? weak.map((x) => esc(x[0])).join(" · ") || "Finish a round with a mistake to unlock a review." : "Type anything in Marathi. Copy your writing when you finish."}</p>`}
 <div id="error" role="alert"></div>${btn("go", "Start practice →", "primary", category === "Weak spots" && !weak.length ? "disabled" : "")}</div><small>All levels are available here. Practice earns points and keeps your lesson position.</small>`,
  );
  if (bank) $("level").value = level;
  if ($("entry")) $("entry").value = entry;
}
function weakest() {
  return Object.entries(p.mistakes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);
}
function exercise() {
  let list = banks[category]?.[level],
    item = list?.[entry],
    s = item?.body || item || "",
    limit = 0;
  if (category === "Words") {
    let n = +$("length").value;
    limit = Math.max(0, -n);
    s = (limit ? Array.from({ length: 400 }, () => pick(list)) : shuffle(list).slice(0, n)).join(" ");
  }
  if (category === "Weak spots") s = shuffle(weakest().map((x) => x[0])).join(" ");
  if (category === "Custom") {
    s = tidy($("custom").value.trim().replaceAll("\t", " "));
    if (!s) return ($("error").textContent = "Add Marathi text first.");
  }
  try {
    start({
      title: item?.title || category,
      text: s,
      lesson: -1,
      limit,
      id: item?.id || "",
      note: category === "Notebook",
    });
  } catch (e) {
    $("error").textContent = e.message;
  }
}
function lesson(n) {
  if (n > totals(p).next || n >= 45) return;
  let i = Math.floor(n / 5),
    j = n % 5,
    bank = words[i],
    offset = [0, 5, 11, 18, 26][j];
  start({
    lesson: n,
    title: i + 1 + "." + (j + 1) + " · " + stages[i],
    text: bank.slice(offset, offset + 5 + j).join(" "),
    limit: 0,
    id: "",
    note: false,
  });
}
function start(config) {
  if (p.draft && !confirm("Replace your unfinished round? Your completed scores will stay saved.")) return;
  p.draft = {
    ...config,
    pos: 0,
    ms: 0,
    keys: 0,
    miss: 0,
    backs: 0,
    streak: 0,
    longest: 0,
    mistakes: {},
    raw: "",
    hints: true,
    keyboard: true,
  };
  resume();
}
function resume() {
  r = p.draft;
  last = 0;
  stem = null;
  // A saved round keeps its original keystrokes and cursor position.
  units = encode(r.text, !r.goal || r.goal === spell(r.text));
  r.paused = false;
  let at = 0;
  for (let u of units) {
    u.at = at;
    at += u.k.length;
  }
  r.goal = units.map((u) => u.k).join("");
  save();
  play();
}
const keycap = (a, g, k, active = false) =>
  btn(a, esc(g) + "<small>" + esc(k) + "</small>", active ? "active" : "");
function keyboard() {
  let el = $("kbd");
  if (!el) return;
  if ((modal.open && !layout) || (!modal.open && !r?.keyboard)) {
    el.innerHTML = "";
    return;
  }
  let special = [
    ["Space", " "],
    ["⌫", "Backspace"],
    ["Enter", "\n"],
    ["ं", "M"],
    ["ः", "H"],
    ["ँ", "~"],
    ["र्", "r--"],
    ["ऱ्", "r-"],
    ["।", "|"],
    [".", "."],
    [",", ","],
    ["?", "?"],
    ["!", "!"],
    ["ʼ", "'"],
  ];
  let extra = [...dict].filter(([k, g]) => !special.some((x) => x[1] === k) && !/[a-zA-Z]/.test(k));
  el.innerHTML = `<section class="kb"><div class="tag">स्वर · Vowels</div><div class="keys">${vowels.map((g, i) => keycap("type:" + caps[i], g, caps[i])).join("")}</div>
 <div style="font-size:14px;line-height:1.4;font-weight:700;color:#753509">① व्यंजन निवडा · Choose a consonant</div>
 <div class="keys cons">${letters.map((g, i) => keycap("stem:" + i, g, stems[i] + "a", i === stem)).join("")}</div>
 <div id="formHint" role="status" aria-live="polite" style="font-size:14px;line-height:1.4;font-weight:700;color:#753509"></div>
 <div id="formKeys" class="keys forms" role="group" aria-labelledby="formHint"></div>
 <div class="special">${special.map(([g, k]) => btn(k === " " ? "space" : k === "\n" ? "enter" : k === "Backspace" ? "back" : "type:" + k, esc(g) + (g !== k && g.length < 3 && k !== "Backspace" ? "<small>" + esc(k) + "</small>" : ""))).join("")}${btn("more", "123 +")}</div><div id="more" hidden><div class="special" style="margin-top:8px">${extra.map(([k, g]) => keycap("type:" + k, g, k)).join("")}</div></div></section>`;
  updateForms();
}

// Keep the form row in place so the keys below it never jump on selection.
function updateForms(chosen = false) {
  const hint = $("formHint"),
    row = $("formKeys");
  document.querySelectorAll("#kbd .cons button").forEach((button, i) => {
    button.classList.toggle("active", i === stem);
    button.setAttribute("aria-pressed", String(i === stem));
  });
  if (stem === null) {
    hint.textContent = "② चौदाखडी · Choose a consonant above to see its forms here.";
    row.innerHTML =
      '<button disabled style="grid-column:1/-1;border-style:dashed;opacity:1;color:#745039;cursor:default">↑ आधी व्यंजन निवडा<small>Step 1</small></button>';
    return;
  }
  const root = letters[stem],
    half = root === "र" ? "ऱ्" : root + "्";
  hint.textContent = `② ↓ चौदाखडीतून रूप निवडा · Click a form below to type it (${root}, ${root}ा, ${root}ि …)`;
  row.innerHTML = [...forms.map((f) => root + f), half]
    .map((g) => keycap("type:" + codes.get(g), g, codes.get(g)))
    .join("");
  if (!chosen) return;
  if (usingTab) row.firstElementChild.focus({ preventScroll: true });
  else if (modal.open) $("name").focus({ preventScroll: true });
  row.scrollIntoView({ block: "nearest", inline: "nearest" });
  if (db.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    row.style.position = "relative";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.style.cssText = "position:absolute;right:calc(100% + 4px);top:50%;width:24px;height:24px;" +
      "transform:translateY(-50%);pointer-events:none;background:#b53d09;" +
      "clip-path:polygon(0 35%,45% 35%,45% 0,100% 50%,45% 100%,45% 65%,0 65%)";
    row.append(arrow);
    arrow.animate([{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], 1200)
      .onfinish = () => arrow.remove();
    row.animate(
      [
        { boxShadow: "0 0 0 0 transparent" },
        { boxShadow: "0 0 0 4px #c34a0b, 0 0 14px 5px #ff9a32", offset: 0.28 },
        { boxShadow: "0 0 0 0 transparent" },
      ],
      { duration: 600, iterations: 2 },
    );
  }
}
function play() {
  screen(
    "play",
    `<div class="metrics"><div class="grow"><small>${r.lesson < 0 ? "Free practice" : "Lesson " + (r.lesson + 1) + " / 45"}</small><b class="mr">${esc(r.title)}</b></div><div id="live" class="metrics"></div>${btn("pause", "Ⅱ Pause")}${btn("dash", "Exit")}</div>
 <section class="panel round"><div class="track"><div id="fill"></div></div>
 ${r.note ? '<textarea id="raw" rows="2" readonly aria-label="Roman input"></textarea><div id="target" class="mr" style="white-space:pre-wrap"></div>' : `<div id="target" lang="mr" class="mr" tabindex="0" aria-label="Typing target"><span class="word">${units.map((u, i) => `<span class="unit" id="u${i}">${u.g === " " ? "·" : u.g === "\n" ? "↵" : esc(u.g)}<small>${esc(label(u.k))}</small></span>${/\s/.test(u.g) ? "</span>" + (u.g === "\n" ? "<br>" : "") + '<span class="word">' : ""}`).join("")}</span></div>`}
 <div class="row"><div id="feedback" class="grow"></div>${r.note ? btn("copy", "Copy Marathi") + btn("finish", "Finish", "primary") : btn("hints", "Hints", "plain")}${btn("keyboard", "Keyboard", "plain")}${btn("restart", "Restart", "plain")}</div></section><div id="kbd"></div><small>Use an English keyboard · Shift for capitals · Esc to pause · Backspace to undo</small>`,
  );
  keyboard();
  paint(true);
}
const label = (k) => (k === " " ? "Space" : k === "\n" ? "Enter" : k);
const accuracy = (q) => (q.keys ? Math.floor(((q.keys - q.miss) * 1000) / q.keys) / 10 : 100);
const speed = (q) => Math.round((q.pos * 12000) / Math.max(1000, q.ms));
function clock() {
  if (!r || r.paused) return;
  if (last) {
    let now = performance.now();
    r.ms += now - last;
    last = now;
  }
  if (r.limit && r.ms >= r.limit * 1000) {
    r.ms = r.limit * 1000;
    finish();
    return;
  }
  let sec = r.limit ? Math.ceil(r.limit - r.ms / 1000) : Math.floor(r.ms / 1000);
  $("live").innerHTML =
    metric(Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"), r.limit ? "Time left" : "Time") +
    metric(speed(r), "WPM") +
    (r.note ? "" : metric(accuracy(r) + "%", "Accuracy") + metric(r.streak, "Streak"));
  $("fill").style.width =
    (r.limit ? r.ms / (10 * r.limit) : r.goal ? (100 * r.pos) / r.goal.length : 0) + "%";
}
setInterval(() => {
  if (last && r) clock();
}, 250);
let cursor = 0;
function boxStyle() {
  $("target").classList.toggle("compact", !r.hints);
}
function paint(all = false, wrong = false) {
  clock();
  if (!r) return;
  if (r.note) {
    $("raw").value = r.raw + "│";
    $("raw").scrollTop = $("raw").scrollHeight;
    $("target").textContent = decode(r.raw) ?? "…";
    $("target").scrollTop = $("target").scrollHeight;
    $("feedback").textContent =
      decode(r.raw) == null ? "Complete the spelling to preview." : "Type freely · " + r.pos + " keys";
    return;
  }
  boxStyle();
  let old = cursor;
  cursor = units.findIndex((u) => u.at + u.k.length > r.pos);
  if (cursor === -1) return finish();
  for (let i = all ? 0 : Math.min(old, cursor); i <= (all ? units.length - 1 : Math.max(old, cursor)); i++) {
    let el = $("u" + i);
    if (!el) continue;
    el.className = "unit " + (i < cursor ? "typed" : i === cursor ? "now" + (wrong ? " wrong" : "") : "");
    el.firstElementChild.hidden = !r.hints;
  }
  let u = units[cursor],
    el = $("u" + cursor),
    box = $("target"),
    a = el.getBoundingClientRect(),
    b = box.getBoundingClientRect();
  if (a.bottom > b.bottom || a.top < b.top) box.scrollTop += a.top - b.top - 8;
  let fb = $("feedback");
  fb.className = (wrong ? "bad " : "") + "grow";
  fb.textContent =
    (wrong ? "Try again · " : "") +
    (r.hints || wrong ? "Next  " + label(r.goal[r.pos]) + "   ·   " : "") +
    (r.pos - u.at ? "Typed " + u.k.slice(0, r.pos - u.at) + "   ·   " : "") +
    r.pos +
    " keys";
}
function type(k) {
  if (!r || r.paused) return;
  if (!k || (k.length !== 1 && k !== "Backspace")) return;
  clock();
  if (!r) return;
  if (!last) last = performance.now();
  let wrong = false;
  if (k === "Backspace") {
    if (r.pos) {
      r.pos--;
      r.backs++;
      r.streak = 0;
      if (r.note) r.raw = r.raw.slice(0, -1);
    }
  } else {
    if (!r.note && r.goal.slice(r.pos, r.pos + 2) === "Aa" && k === "a") k = "A";
    if (r.note && !([...dict.keys()].some((code) => code.includes(k)) || k === "'")) {
      tone(140);
      return;
    }
    r.keys++;
    if (!r.note && r.goal[r.pos] !== k) {
      wrong = true;
      r.miss++;
      r.streak = 0;
      let g = units[cursor].g;
      if (!/\s/.test(g)) r.mistakes[g] = (r.mistakes[g] || 0) + 1;
      tone(140, 0.12);
    } else {
      if (r.note) r.raw += k;
      r.pos++;
      r.streak++;
      r.longest = Math.max(r.longest, r.streak);
      tone(460 + (r.streak % 6) * 28);
    }
  }
  paint(false, wrong);
  save();
}
function inject(k) {
  if (modal.open) {
    let el = $("name");
    if (!layout) return;
    let a = el.selectionStart,
      b = el.selectionEnd;
    if (k === "Backspace") {
      if (a === b) a = Math.max(0, a - 1);
      k = "";
    }
    if (k !== "\n" && el.value.length - (b - a) + k.length <= 60) el.setRangeText(k, a, b, "end");
    namePreview();
    el.focus();
    return;
  }
  if (r && !r.note && k === units[cursor]?.k + "a" && stems.includes(units[cursor].k))
    k = units[cursor].k;
  for (let key of k === "Backspace" ? [k] : [...k]) {
    if (!r) break;
    type(key);
  }
}
function pause() {
  if (!r || r.paused) return;
  clock();
  if (!r) return;
  last = 0;
  r.paused = true;
  save();
  screen(
    "paused",
    `<div class="panel result"><img src="fox.svg" alt=""><h1>Paused</h1><p>${esc(r.title)} · ${r.pos} keys</p><div class="row">${btn("resume", "Continue →", "primary")}${btn("dash", "Save & exit")}${btn("download", "Download progress")}</div></div>`,
  );
}
function finish() {
  if (!r) return;
  let q = r;
  if (q.note && !decode(q.raw)?.trim()) {
    $("feedback").textContent = "Complete your text first.";
    return;
  }
  last = 0;
  r = null;
  p.draft = null;
  let rate = accuracy(q),
    stars = q.note
      ? 0
      : !q.pos
        ? 0
        : q.miss === 0
          ? 3
          : q.miss <= 0.08 * q.keys
            ? 2
            : q.miss <= 0.2 * q.keys
              ? 1
              : 0;
  let points = q.note ? 0 : Math.round(q.pos * (1 - q.miss / Math.max(1, q.keys))) + stars * 10;
  let h = {
    title: q.title,
    date: date(),
    lesson: q.lesson,
    keys: q.keys,
    miss: q.miss,
    backs: q.backs,
    pos: q.pos,
    ms: Math.round(q.ms),
    longest: q.longest,
    mistakes: q.mistakes,
    limit: q.limit,
    wpm: speed(q),
    accuracy: rate,
    stars,
    points,
    note: q.note,
  };
  p.history.push(h);
  p.keys += q.keys;
  p.errors += q.miss;
  p.backspaces += q.backs;
  p.time += h.ms;
  for (let [g, n] of Object.entries(q.mistakes)) p.mistakes[g] = (p.mistakes[g] || 0) + n;
  save();
  tone(660, 0.22);
  setTimeout(() => tone(880, 0.3), 145);
  let next = stars && q.lesson >= 0 && q.lesson < 44;
  screen(
    "result",
    `<section class="panel result"><img src="fox.svg" alt="Your fox coach"><div class="tag">${q.note ? "Notebook" : esc(q.title) + " · " + (stars ? "★".repeat(stars) : "Practice complete")}</div><h2>${esc(pick(coach[q.note || stars === 2 ? "good" : stars === 3 ? "perfect" : "steady"]))}</h2>
 <div class="metrics">${metric(h.wpm, "WPM")}${q.note ? "" : metric(rate + "%", "Accuracy") + metric("+" + points, "Points") + metric(h.longest, "Best streak") + metric(h.miss, "Errors")}${metric((h.ms / 1000).toFixed(1) + "s", "Time")}</div>
 ${q.note ? "<textarea readonly>" + esc(decode(q.raw)) + "</textarea>" : q.lesson >= 0 && !stars ? "Reach 80% to unlock the next lesson." : q.lesson === 44 && stars ? "All 45 lessons completed!" : ""}
 ${
   Object.keys(q.mistakes).length
     ? "<p>Review · " +
       Object.keys(q.mistakes)
         .slice(0, 8)
         .map((g) => esc(g) + " <code>" + esc(spell(g)) + "</code>")
         .join(" &nbsp; ") +
       "</p>"
     : ""
 }
 <div id="record"></div><div class="row">${next ? btn("lesson:" + (q.lesson + 1), "Next lesson →", "primary") : ""}${btn("again", "Replay", next ? "" : "primary")}${btn(q.lesson < 0 ? "practice" : "dash", q.lesson < 0 ? "Free practice" : "Journey")}</div></section>`,
  );
  replay = { lesson: q.lesson, text: q.text, title: q.title, limit: q.limit, id: q.id, note: q.note };
  if (q.id) {
    let el = document.createElement("audio"),
      box = $("record");
    el.controls = true;
    el.preload = "metadata";
    el.onloadedmetadata = () => box.append(el);
    el.onerror = () => el.remove();
    el.src = "../audio/TakTak/" + encodeURIComponent(q.id) + ".mp3";
  }
}
let replay;
function summary() {
  let t = totals(p),
    h = p.history,
    graded = h.filter((x) => !x.note),
    keys = graded.reduce((a, x) => a + x.keys, 0),
    pos = graded.reduce((a, x) => a + x.pos, 0),
    ms = graded.reduce((a, x) => a + Math.max(1000, x.ms), 0);
  return `<div class="metrics">${metric(t.next + "/45", "Lessons")}${metric(t.count + "/135", "Stars")}${metric(t.score, "Points")}${metric(h.length, "Rounds")}${metric(t.days, "Days played")}${metric((p.time / 60000).toFixed(1), "Minutes")}</div>
 <div class="metrics">${metric(keys ? Math.round((1 - p.errors / keys) * 1000) / 10 + "%" : "—", "Accuracy")}${metric(ms ? Math.round((pos * 12000) / ms) : 0, "Avg WPM")}${metric(t.best, "Best WPM")}${metric(p.keys, "Keys")}${metric(p.errors, "Errors")}${metric(p.backspaces, "Undos")}${metric(
   h.reduce((a, x) => Math.max(a, x.longest), 0),
   "Best streak",
 )}</div>`;
}
function stats() {
  leave();
  let weak = weakest();
  screen(
    "stats",
    `<div class="row between"><h1>${esc(p.name)} · Progress</h1>${btn("dash", "Journey")}${btn("download", "↓ Download progress", "primary")}</div>
 <div class="panel">${summary()}<small>Completed rounds · Accuracy and average WPM exclude the free notebook.</small></div>
 ${weak.length ? `<div class="panel"><h2>Most missed</h2><p>${weak.map(([g, n]) => esc(g) + " × " + n).join("　")}</p>${btn("cat:Weak spots", "Practise these")}</div>` : ""}
 <h2>Round history</h2><div style="overflow:auto"><table><thead><tr><th>Date</th><th>Round</th><th>Seconds</th><th>WPM</th><th>Accuracy</th><th>Errors</th><th>Points</th></tr></thead><tbody>${p.history
   .slice()
   .reverse()
   .map(
     (h) =>
       `<tr><td>${esc(h.date)}</td><td>${esc(h.title)}</td><td>${(h.ms / 1000).toFixed(1)}</td><td>${h.wpm}</td><td>${h.note ? "—" : h.accuracy + "%"}</td><td>${h.miss}</td><td>${h.points}</td></tr>`,
   )
   .join("")}</tbody></table></div>`,
  );
}
function certificate() {
  pause();
  $("paper").innerHTML =
    `<article><img src="fox.svg" alt=""><div class="tag">टकटक टंकलेखन &nbsp; · &nbsp; Marathi Typing Game</div><h1>Certificate of ${totals(p).next === 45 ? "Completion" : "Progress"}</h1><p>मराठी टंकलेखन &nbsp; · &nbsp; Presented to</p><h2>${esc(p.name)}</h2>${summary()}<p>First played ${esc(p.created)} &nbsp; · &nbsp; Issued ${date()}</p><small>Completed rounds only · Accuracy and average speed exclude the notebook · Personal practice record</small><p class="tag" style="margin-top:16px">Marathi Shala Austria</p></article>`;
  document.title = "TakTak-Certificate-" + date();
  window.print();
  document.title = "टकटक टंकलेखन · Marathi Typing Game";
}
function download() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ version: 1, player: p }, null, 2)], { type: "application/json" }),
  );
  a.download = "TakTak-" + date() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function validate(q) {
  function check(v) {
    if (!v) throw Error("Invalid backup");
  }
  function nums(o, keys) {
    for (let k of keys.split(" ")) check(Number.isFinite(o[k]) && o[k] >= 0 && o[k] < 1e13);
  }
  function mistakes(m) {
    check(m && typeof m === "object" && !Array.isArray(m));
    for (let [g, n] of Object.entries(m)) {
      check(g.length > 0 && g.length < 50 && Number.isSafeInteger(n) && n > 0);
      encode(g);
    }
  }
  function round(x) {
    check(
      Number.isInteger(x.lesson) &&
        x.lesson >= -1 &&
        x.lesson < 45 &&
        typeof x.title === "string" &&
        x.title.length < 200 &&
        typeof x.note === "boolean",
    );
    nums(x, "keys miss pos ms backs longest");
    check(x.miss <= x.keys && x.pos <= x.keys);
  }
  check(
    q &&
      typeof q.name === "string" &&
      q.name.trim() &&
      q.name.length <= 40 &&
      typeof q.created === "string" &&
      Array.isArray(q.history),
  );
  nums(q, "keys errors backspaces time");
  mistakes(q.mistakes);
  q.history.forEach((h) => {
    round(h);
    nums(h, "stars points accuracy wpm");
    check(h.stars <= 3 && Number.isInteger(h.stars) && typeof h.date === "string");
  });
  let d = q.draft;
  if (d !== null) {
    round(d);
    mistakes(d.mistakes);
    nums(d, "streak limit");
    check(
      typeof d.text === "string" &&
        d.text.length <= 30000 &&
        typeof d.raw === "string" &&
        /^[a-z0-9-]*$/.test(d.id) &&
        typeof d.id === "string" &&
        Number.isInteger(d.pos),
    );
    check(typeof d.hints === "boolean" && typeof d.keyboard === "boolean");
    let goal = spell(d.text);
    if (d.goal && d.goal !== goal) goal = encode(d.text, false).map(u => u.k).join("");
    check(d.note ? d.raw.length === d.pos : d.pos < goal.length);
    check(!d.id || passages.flat().some((a) => a.id === d.id));
  }
  return q;
}
$("file").onchange = async (e) => {
  let f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    if (f.size > 10000000) throw Error();
    let data = JSON.parse(await f.text());
    if (data.version !== 1) throw Error();
    let q = validate(data.player),
      i = db.players.findIndex((x) => x.name.toLowerCase() === q.name.toLowerCase());
    if (i >= 0) {
      if (!confirm("Replace saved progress for " + q.name + " with this backup?")) return;
      db.players[i] = q;
    } else db.players.push(q);
    save();
    welcome();
  } catch {
    alert("Could not load this file. Choose a valid TakTak JSON backup up to 10 MB.");
  }
};
$("home").onclick = () => (p ? dashboard() : welcome());
$("switcher").onclick = welcome;
$("stats").onclick = stats;
$("cert").onclick = certificate;
for (let k of ["sound", "motion"])
  $(k).onclick = () => {
    db[k] = !db[k];
    settings();
    save();
    if (k === "sound") tone();
  };
document.addEventListener("input", (e) => {
  if (e.target.id === "name") namePreview();
});
document.addEventListener("change", (e) => {
  if (e.target.id === "level") {
    level = +e.target.value;
    entry = 0;
    practice();
  }
  if (e.target.id === "entry") {
    entry = +e.target.value;
    practice();
  }
});
document.addEventListener("click", (e) => {
  let b = e.target.closest("[data-a]");
  if (!b) return;
  let [a, ...rest] = b.dataset.a.split(":"),
    v = rest.join(":");
  switch (a) {
    case "new":
      showName();
      break;
    case "lang":
      layout = !layout;
      stem = null;
      $("lang").textContent = layout ? "English keyboard" : "मराठी keyboard";
      $("namehelp").textContent = layout
        ? "Use Roman keys or choose a consonant and then its form. Try saEe → सई, or Aar--yaa → आर्या."
        : "Use your usual keyboard or switch to Marathi.";
      $("name").value = "";
      namePreview();
      keyboard();
      $("name").focus();
      break;
    case "close":
      modal.close();
      break;
    case "create":
      create();
      break;
    case "player":
      p = db.players[+v];
      dashboard();
      break;
    case "delete":
      if (confirm("Delete " + p.name + " and all their progress from this browser?")) {
        db.players.splice(db.players.indexOf(p), 1);
        save();
        welcome();
      }
      break;
    case "import":
      $("file").click();
      break;
    case "download":
      download();
      break;
    case "practice":
      practice();
      break;
    case "cat":
      category = v;
      level = entry = 0;
      practice();
      break;
    case "random":
      entry = Math.floor(Math.random() * banks[category][level].length);
      practice();
      break;
    case "go":
      exercise();
      break;
    case "lesson":
      lesson(+v);
      break;
    case "again":
      start(replay);
      break;
    case "dash":
      dashboard();
      break;
    case "pause":
      pause();
      break;
    case "resume":
      resume();
      break;
    case "restart":
      if (confirm("Restart this round?")) {
        let { text, title, lesson, limit, id, note } = r;
        p.draft = null;
        start({ text, title, lesson, limit, id, note });
      }
      break;
    case "stem":
      stem = +v;
      updateForms(true);
      break;
    case "type":
      inject(v);
      break;
    case "back":
      inject("Backspace");
      break;
    case "space":
      inject(" ");
      break;
    case "enter":
      inject("\n");
      break;
    case "more":
      $("more").hidden = !$("more").hidden;
      break;
    case "hints":
      r.hints = !r.hints;
      paint(true);
      save();
      break;
    case "keyboard":
      r.keyboard = !r.keyboard;
      keyboard();
      save();
      break;
    case "finish":
      finish();
      break;
    case "copy": {
      let s = decode(r.raw);
      if (s) {
        $("feedback").textContent = "Select the Marathi text and press Ctrl+C.";
        navigator.clipboard
          ?.writeText(s)
          .then(() => {
            if ($("feedback")) $("feedback").textContent = "Copied";
          })
          .catch(() => {});
      }
      break;
    }
  }
});
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return;
  if (modal.open) {
    if (e.key === "Enter" && e.target.id === "name") {
      e.preventDefault();
      create();
    }
    return;
  }
  if (e.key === "Escape") {
    if (mode === "paused") resume();
    else if (r) pause();
    return;
  }
  if (!r || r.paused) return;
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.tagName === "BUTTON" &&
    e.target.matches(":focus-visible") &&
    usingTab
  )
    return;
  if (e.key.length === 1 || e.key === "Enter" || e.key === "Backspace") {
    e.preventDefault();
    type(e.key === "Enter" ? "\n" : e.key);
  }
});
let usingTab = false;
document.addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Tab") usingTab = true;
    else if (e.key !== "Enter" && e.key !== " ") usingTab = false;
  },
  true,
);
document.addEventListener("pointerdown", () => (usingTab = false));
window.addEventListener("blur", () => {
  if (mode === "play") pause();
});
window.addEventListener("pagehide", () => {
  if (mode === "play") pause();
});
settings();
welcome();
