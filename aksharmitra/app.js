'use strict';

const LETTERS = [
  // स्वर — this lesson set includes the commonly taught Marathi additions ॲ and ऑ.
  { ch: 'अ', roman: 'a', word: 'अननस', group: 'swar' },
  { ch: 'आ', roman: 'aa', word: 'आंबा', group: 'swar' },
  { ch: 'इ', roman: 'i', word: 'इमारत', group: 'swar' },
  { ch: 'ई', roman: 'ee', word: 'ईडलिंबू', group: 'swar' },
  { ch: 'उ', roman: 'u', word: 'उंदीर', group: 'swar' },
  { ch: 'ऊ', roman: 'oo', word: 'ऊस', group: 'swar' },
  { ch: 'ऋ', roman: 'ru', word: 'ऋषी', group: 'swar' },
  { ch: 'ए', roman: 'e', word: 'एक', group: 'swar' },
  { ch: 'ऐ', roman: 'ai', word: 'ऐनक', group: 'swar' },
  { ch: 'ओ', roman: 'o', word: 'ओढा', group: 'swar' },
  { ch: 'औ', roman: 'au', word: 'औषध', group: 'swar' },
  { ch: 'अं', roman: 'am', word: 'अंगठी', group: 'swar' },
  { ch: 'अः', roman: 'aha', word: 'प्रातः', group: 'swar' },
  { ch: 'ॲ', roman: 'ae', word: 'बॅट', group: 'swar' },
  { ch: 'ऑ', roman: 'aw', word: 'ऑटो', group: 'swar' },

  // व्यंजने
  { ch: 'क', roman: 'ka', word: 'कमळ', group: 'vyanjan' },
  { ch: 'ख', roman: 'kha', word: 'खडू', group: 'vyanjan' },
  { ch: 'ग', roman: 'ga', word: 'गवत', group: 'vyanjan' },
  { ch: 'घ', roman: 'gha', word: 'घर', group: 'vyanjan' },
  { ch: 'ङ', roman: 'nga', word: 'ङकार', group: 'vyanjan' },
  { ch: 'च', roman: 'cha', word: 'चमचा', group: 'vyanjan' },
  { ch: 'छ', roman: 'chha', word: 'छत्री', group: 'vyanjan' },
  { ch: 'ज', roman: 'ja', word: 'जहाज', group: 'vyanjan' },
  { ch: 'झ', roman: 'jha', word: 'झाड', group: 'vyanjan' },
  { ch: 'ञ', roman: 'nya', word: 'ञकार', group: 'vyanjan' },
  { ch: 'ट', roman: 'Ta', word: 'टरबूज', group: 'vyanjan' },
  { ch: 'ठ', roman: 'Tha', word: 'ठसा', group: 'vyanjan' },
  { ch: 'ड', roman: 'Da', word: 'डमरू', group: 'vyanjan' },
  { ch: 'ढ', roman: 'Dha', word: 'ढोल', group: 'vyanjan' },
  { ch: 'ण', roman: 'Na', word: 'बाण', group: 'vyanjan' },
  { ch: 'त', roman: 'ta', word: 'तबला', group: 'vyanjan' },
  { ch: 'थ', roman: 'tha', word: 'थवा', group: 'vyanjan' },
  { ch: 'द', roman: 'da', word: 'दगड', group: 'vyanjan' },
  { ch: 'ध', roman: 'dha', word: 'धनुष्य', group: 'vyanjan' },
  { ch: 'न', roman: 'na', word: 'नळ', group: 'vyanjan' },
  { ch: 'प', roman: 'pa', word: 'पतंग', group: 'vyanjan' },
  { ch: 'फ', roman: 'pha', word: 'फळ', group: 'vyanjan' },
  { ch: 'ब', roman: 'ba', word: 'बगळा', group: 'vyanjan' },
  { ch: 'भ', roman: 'bha', word: 'भोपळा', group: 'vyanjan' },
  { ch: 'म', roman: 'ma', word: 'मासा', group: 'vyanjan' },
  { ch: 'य', roman: 'ya', word: 'यज्ञ', group: 'vyanjan' },
  { ch: 'र', roman: 'ra', word: 'रथ', group: 'vyanjan' },
  { ch: 'ल', roman: 'la', word: 'लाडू', group: 'vyanjan' },
  { ch: 'व', roman: 'va', word: 'वाघ', group: 'vyanjan' },
  { ch: 'श', roman: 'sha', word: 'शाळा', group: 'vyanjan' },
  { ch: 'ष', roman: 'Sha', word: 'षटकोन', group: 'vyanjan' },
  { ch: 'स', roman: 'sa', word: 'ससा', group: 'vyanjan' },
  { ch: 'ह', roman: 'ha', word: 'हत्ती', group: 'vyanjan' },
  { ch: 'ळ', roman: 'La', word: 'गळा', group: 'vyanjan' },

  // सामान्य जोडाक्षरे
  { ch: 'क्ष', roman: 'ksha', word: 'क्षत्रिय', group: 'jodakshar' },
  { ch: 'ज्ञ', roman: 'dnya', word: 'ज्ञान', group: 'jodakshar' }
];


const GROUP_LABELS = { swar: 'स्वर', vyanjan: 'व्यंजने', jodakshar: 'जोडाक्षरे' };
const DEV_FONT = '600 430px "Noto Sans Devanagari", "Nirmala UI", "Mangal", sans-serif';
const W = 900;
const H = 560;
const CHILDREN_INDEX_KEY = 'akshar-mitra:children:v3';
const PROFILE_PREFIX = 'akshar-mitra:profile:v3:';
const TIMER_BONUS_WINDOW_MS = 90_000; // Full 3 points at the start; decreases to zero over 90 seconds.
const GLYPH_VERTICAL_SHIFT = 2 * 36; // Move the guide down by two 36px grid units.

const $ = (id) => document.getElementById(id);
const grid = $('letter-grid');
const guideCanvas = $('guide-canvas');
const drawCanvas = $('draw-canvas');
const guideCtx = guideCanvas.getContext('2d', { willReadFrequently: true });
const drawCtx = drawCanvas.getContext('2d');

let currentIndex = 0;
let activeCategory = 'swar';
let strokes = [];
let currentStroke = null;
let isDrawing = false;
let template = { points: [], bounds: null, headline: null };
let activeProfile = null;
let activeProfileStorageKey = null;
let timerStartedAt = 0;
let timerPausedAt = 0;
let certificatePausedTimer = false;
let latestMetrics = emptyMetrics();
let metricsDirty = true;

function emptyMetrics() {
  return { hasTrace: false, accepted: false, quality: 0, coverage: 0, precision: 0, tileCoverage: 0, boundsFit: false, orderOk: true };
}

function toDevanagariNumber(value) {
  return String(value).replace(/[0-9]/g, (digit) => '०१२३४५६७८९'[Number(digit)]);
}

function formatOne(value) {
  const safe = Number.isFinite(Number(value)) ? Number(value) : 0;
  return toDevanagariNumber(safe.toFixed(1));
}

function normalizeName(name) {
  return name.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('mr-IN');
}

function storageKeyForName(name) {
  return PROFILE_PREFIX + encodeURIComponent(normalizeName(name));
}

function createEmptyProfile(name) {
  const characters = {};
  for (const letter of LETTERS) {
    characters[letter.ch] = {
      attempts: 0, totalScore: 0, averageScore: 0, bestScore: 0,
      lastScore: 0, lastAttemptAt: null, positiveAttempts: 0
    };
  }
  const now = new Date().toISOString();
  return { name, createdAt: now, updatedAt: now, characters };
}

function readChildNames() {
  try {
    const stored = JSON.parse(localStorage.getItem(CHILDREN_INDEX_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter((name) => typeof name === 'string' && name.trim()) : [];
  } catch (_) { return []; }
}

function writeChildNames(names) {
  try { localStorage.setItem(CHILDREN_INDEX_KEY, JSON.stringify([...new Set(names)])); return true; }
  catch (_) { return false; }
}

function saveActiveProfile() {
  if (!activeProfile || !activeProfileStorageKey) return false;
  activeProfile.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(activeProfileStorageKey, JSON.stringify(activeProfile));
    const names = readChildNames();
    if (!names.some((name) => normalizeName(name) === normalizeName(activeProfile.name))) {
      names.push(activeProfile.name);
      writeChildNames(names);
    }
    return true;
  } catch (_) {
    $('score-hint').textContent = 'या ब्राउझरमध्ये साठवण उपलब्ध नाही; गुण जतन होऊ शकले नाहीत.';
    return false;
  }
}

function loadOrCreateProfile(name) {
  const key = storageKeyForName(name);
  let profile = null;
  try { profile = JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { profile = null; }
  if (!profile || typeof profile !== 'object') profile = createEmptyProfile(name.trim());
  if (!profile.characters || typeof profile.characters !== 'object') profile.characters = {};
  for (const letter of LETTERS) {
    const old = profile.characters[letter.ch] || {};
    const attempts = Math.max(0, Number(old.attempts) || 0);
    const totalScore = Math.max(0, Number(old.totalScore) || 0);
    profile.characters[letter.ch] = {
      attempts,
      totalScore,
      averageScore: attempts ? totalScore / attempts : 0,
      bestScore: Math.max(0, Number(old.bestScore) || 0),
      lastScore: Math.max(0, Number(old.lastScore) || 0),
      lastAttemptAt: old.lastAttemptAt || null,
      positiveAttempts: Math.max(0, Number(old.positiveAttempts) || 0)
    };
  }
  profile.name = profile.name || name.trim();
  profile.createdAt = profile.createdAt || new Date().toISOString();
  profile.updatedAt = profile.updatedAt || profile.createdAt;
  return { profile, key };
}

function statsFor(letterOrChar) {
  const ch = typeof letterOrChar === 'string' ? letterOrChar : letterOrChar.ch;
  if (!activeProfile) return { attempts: 0, totalScore: 0, averageScore: 0, bestScore: 0, lastScore: 0, lastAttemptAt: null, positiveAttempts: 0 };
  return activeProfile.characters[ch] || (activeProfile.characters[ch] = {
    attempts: 0, totalScore: 0, averageScore: 0, bestScore: 0,
    lastScore: 0, lastAttemptAt: null, positiveAttempts: 0
  });
}

function completedCount() {
  if (!activeProfile) return 0;
  return LETTERS.filter((letter) => statsFor(letter).totalScore > 0).length;
}

function categoryLetters(category) {
  return LETTERS.map((letter, index) => ({ ...letter, index })).filter((letter) => letter.group === category);
}

function totalPointsEarned() {
  if (!activeProfile) return 0;
  return LETTERS.reduce((sum, letter) => sum + statsFor(letter).totalScore, 0);
}

function updateProgress() {
  const count = completedCount();
  const pct = Math.round((count / LETTERS.length) * 100);
  $('progress-label').textContent = `${toDevanagariNumber(count)} / ${toDevanagariNumber(LETTERS.length)} अक्षरे पूर्ण`;
  $('progress-percent').textContent = `${toDevanagariNumber(pct)}%`;
  $('progress-fill').style.width = `${pct}%`;
  $('total-points-earned').textContent = formatOne(totalPointsEarned());
}

function renderGrid() {
  const list = categoryLetters(activeCategory);
  grid.innerHTML = '';
  for (const letter of list) {
    const stats = statsFor(letter);
    const done = stats.totalScore > 0;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'letter-card';
    if (letter.index === currentIndex) button.classList.add('selected');
    if (done) button.classList.add('completed');
    button.setAttribute('aria-label', `${letter.ch}, ${letter.roman}, ${done ? 'सरासरी ' + formatOne(stats.averageScore) : 'सराव बाकी'}`);
    button.innerHTML = `<span class="glyph" lang="mr">${letter.ch}</span><span class="roman">${letter.roman}</span><span class="letter-average">${done ? formatOne(stats.averageScore) + ' गुण' : 'बाकी'}</span>`;
    button.addEventListener('click', () => selectLetter(letter.index));
    grid.appendChild(button);
  }
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.category-tab').forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderGrid();
}

function startLessonTimer() {
  timerPausedAt = 0;
  certificatePausedTimer = false;
  timerStartedAt = performance.now();
  updateLiveScore();
}

function selectLetter(index) {
  currentIndex = Math.max(0, Math.min(LETTERS.length - 1, index));
  activeCategory = LETTERS[currentIndex].group;
  document.querySelectorAll('.category-tab').forEach((tab) => {
    const active = tab.dataset.category === activeCategory;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  strokes = [];
  currentStroke = null;
  isDrawing = false;
  drawCtx.clearRect(0, 0, W, H);
  latestMetrics = emptyMetrics();
  metricsDirty = true;
  renderLesson();
  startLessonTimer();
}

function renderLesson() {
  const letter = LETTERS[currentIndex];
  const groupList = categoryLetters(letter.group);
  const localIndex = groupList.findIndex((entry) => entry.index === currentIndex) + 1;
  const stats = statsFor(letter);
  const done = stats.totalScore > 0;
  $('lesson-category').textContent = `${GROUP_LABELS[letter.group]} • धडा ${toDevanagariNumber(localIndex)} / ${toDevanagariNumber(groupList.length)}`;
  $('lesson-title').textContent = letter.ch;
  $('lesson-pronunciation').textContent = `${letter.roman} · ${letter.word}`;
  $('completion-pill').textContent = done ? `पूर्ण ✓ • सरासरी ${formatOne(stats.averageScore)}` : 'गुण मिळवायचे आहेत';
  $('completion-pill').classList.toggle('done', done);
  $('board-instruction').textContent = `अक्षराच्या ठिपक्यांवरून ${letter.ch} गिरवा.`;
  $('canvas-note').textContent = 'मुख्य आकृतीपासून सुरुवात करा';
  $('feedback-message').className = 'feedback-message';
  $('feedback-message').innerHTML = '<span class="feedback-icon">🌱</span><span>हळूवार लिहा. प्रत्येक वळण नीट गिरवा!</span>';
  $('feedback-score').textContent = stats.attempts ? `या अक्षराचे प्रयत्न: ${toDevanagariNumber(stats.attempts)} • सरासरी: ${formatOne(stats.averageScore)}` : '';
  $('prev-button').disabled = currentIndex === 0;
  renderGrid();
  renderGuide();
  updateProgress();
  updateLiveScore();
}

function clearDrawing(showMessage = true) {
  strokes = [];
  currentStroke = null;
  isDrawing = false;
  drawCtx.clearRect(0, 0, W, H);
  latestMetrics = emptyMetrics();
  metricsDirty = true;
  startLessonTimer();
  if (showMessage) {
    $('feedback-message').className = 'feedback-message';
    $('feedback-message').innerHTML = '<span class="feedback-icon">🧼</span><span>फलक पुसला. वेळ पुन्हा सुरू झाली — नव्याने गिरवा!</span>';
    $('feedback-score').textContent = '';
  }
}

function renderGuide() {
  guideCtx.clearRect(0, 0, W, H);
  const letter = LETTERS[currentIndex];
  const temp = document.createElement('canvas');
  temp.width = W;
  temp.height = H;
  const ctx = temp.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, W, H);
  ctx.font = DEV_FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000000';
  ctx.fillText(letter.ch, W / 2, H / 2 + 5 + GLYPH_VERTICAL_SHIFT);

  const image = ctx.getImageData(0, 0, W, H);
  const alpha = image.data;
  const mask = new Uint8Array(W * H);
  let minX = W, minY = H, maxX = 0, maxY = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const a = alpha[(y * W + x) * 4 + 3];
      if (a > 75) {
        mask[y * W + x] = 1;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) {
    template = { points: [], bounds: null, headline: null };
    return;
  }

  const skeleton = thinMask(mask, W, H, { minX, minY, maxX, maxY });
  const points = [];
  // Sample the centreline at a useful density; a lower count keeps checking fast on tablets.
  let tick = 0;
  for (let y = 0; y < skeleton.height; y++) {
    for (let x = 0; x < skeleton.width; x++) {
      if (skeleton.data[y * skeleton.width + x]) {
        tick++;
        if (tick % 2 === 0) points.push({ x: x + skeleton.offsetX, y: y + skeleton.offsetY });
      }
    }
  }
  const headline = detectHeadline(mask, W, H, { minX, minY, maxX, maxY });
  template = { points, bounds: { minX, minY, maxX, maxY }, headline };

  // A soft Devanagari glyph silhouette stays visible underneath the dotted centreline.
  {
    guideCtx.save();
    guideCtx.font = DEV_FONT;
    guideCtx.textAlign = 'center';
    guideCtx.textBaseline = 'middle';
    guideCtx.fillStyle = 'rgba(95, 119, 145, .10)';
    guideCtx.fillText(letter.ch, W / 2, H / 2 + 5 + GLYPH_VERTICAL_SHIFT);
    guideCtx.setLineDash([5, 8]);
    guideCtx.lineWidth = 2;
    guideCtx.strokeStyle = 'rgba(116, 139, 162, .46)';
    guideCtx.strokeText(letter.ch, W / 2, H / 2 + 5 + GLYPH_VERTICAL_SHIFT);
    guideCtx.setLineDash([]);
    guideCtx.fillStyle = 'rgba(111, 132, 153, .52)';
    for (let i = 0; i < points.length; i += 3) {
      guideCtx.beginPath();
      guideCtx.arc(points[i].x, points[i].y, 2.1, 0, Math.PI * 2);
      guideCtx.fill();
    }
    if (headline) drawHeadlineArrow(guideCtx, headline);
    guideCtx.restore();
  }
}


function thinMask(source, width, height, bounds) {
  // Zhang-Suen thinning on the glyph's cropped bounding box keeps this responsive on tablets.
  const offsetX = Math.max(1, bounds.minX - 3);
  const offsetY = Math.max(1, bounds.minY - 3);
  const endX = Math.min(width - 2, bounds.maxX + 3);
  const endY = Math.min(height - 2, bounds.maxY + 3);
  const cropWidth = endX - offsetX + 1;
  const cropHeight = endY - offsetY + 1;
  const data = new Uint8Array(cropWidth * cropHeight);
  for (let y = 0; y < cropHeight; y++) {
    const sourceStart = (offsetY + y) * width + offsetX;
    data.set(source.subarray(sourceStart, sourceStart + cropWidth), y * cropWidth);
  }
  let changed = true;
  let iterations = 0;
  while (changed && iterations < 32) {
    changed = false;
    iterations++;
    for (let phase = 0; phase < 2; phase++) {
      const remove = [];
      for (let y = 1; y < cropHeight - 1; y++) {
        for (let x = 1; x < cropWidth - 1; x++) {
          const idx = y * cropWidth + x;
          if (!data[idx]) continue;
          const p2 = data[(y - 1) * cropWidth + x];
          const p3 = data[(y - 1) * cropWidth + x + 1];
          const p4 = data[y * cropWidth + x + 1];
          const p5 = data[(y + 1) * cropWidth + x + 1];
          const p6 = data[(y + 1) * cropWidth + x];
          const p7 = data[(y + 1) * cropWidth + x - 1];
          const p8 = data[y * cropWidth + x - 1];
          const p9 = data[(y - 1) * cropWidth + x - 1];
          const neighbours = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (neighbours < 2 || neighbours > 6) continue;
          const seq = [p2, p3, p4, p5, p6, p7, p8, p9, p2];
          let transitions = 0;
          for (let k = 0; k < 8; k++) if (seq[k] === 0 && seq[k + 1] === 1) transitions++;
          if (transitions !== 1) continue;
          const c1 = phase === 0 ? p2 * p4 * p6 : p2 * p4 * p8;
          const c2 = phase === 0 ? p4 * p6 * p8 : p2 * p6 * p8;
          if (c1 === 0 && c2 === 0) remove.push(idx);
        }
      }
      if (remove.length) {
        for (const idx of remove) data[idx] = 0;
        changed = true;
      }
    }
  }
  return { data, width: cropWidth, height: cropHeight, offsetX, offsetY };
}

function detectHeadline(mask, width, height, bounds) {
  const { minX, minY, maxX, maxY } = bounds;
  const span = maxX - minX + 1;
  const topLimit = minY + Math.floor((maxY - minY) * 0.40);
  let best = null;
  for (let y = minY; y <= topLimit; y++) {
    let runStart = -1;
    let longestStart = -1;
    let longestEnd = -1;
    for (let x = minX; x <= maxX + 1; x++) {
      const occupied = x <= maxX && mask[y * width + x] === 1;
      if (occupied && runStart < 0) runStart = x;
      if ((!occupied || x === maxX + 1) && runStart >= 0) {
        if (x - runStart > longestEnd - longestStart) { longestStart = runStart; longestEnd = x - 1; }
        runStart = -1;
      }
    }
    const run = longestEnd - longestStart + 1;
    if (run >= span * 0.28 && (!best || run > best.length)) {
      best = { x1: longestStart, x2: longestEnd, y, length: run };
    }
  }
  if (!best) return null;
  // Use a modest band around the long horizontal headline, not the entire upper diacritic region.
  return { x1: best.x1, x2: best.x2, y: best.y, tolerance: 13 };
}

function drawHeadlineArrow(ctx, line) {
  const x1 = line.x1 + 8;
  const x2 = line.x2 - 8;
  const y = Math.max(28, line.y - 20);
  if (x2 - x1 < 24) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(221, 139, 70, .8)';
  ctx.fillStyle = 'rgba(221, 139, 70, .9)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2 - 9, y - 6); ctx.lineTo(x2, y); ctx.lineTo(x2 - 9, y + 6); ctx.stroke();
  ctx.font = '700 17px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('३', (x1 + x2) / 2, y - 12);
  ctx.restore();
}

function interpolateStrokes() {
  const output = [];
  for (const stroke of strokes) {
    if (!stroke.length) continue;
    if (stroke.length === 1) { output.push({ x: stroke[0].x, y: stroke[0].y }); continue; }
    for (let i = 1; i < stroke.length; i++) {
      const a = stroke[i - 1];
      const b = stroke[i];
      const distance = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.ceil(distance / 5));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        output.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    }
    const last = stroke[stroke.length - 1];
    output.push({ x: last.x, y: last.y });
  }
  return output;
}

function makeGrid(points, cellSize) {
  const gridMap = new Map();
  for (const point of points) {
    const gx = Math.floor(point.x / cellSize);
    const gy = Math.floor(point.y / cellSize);
    const key = `${gx},${gy}`;
    if (!gridMap.has(key)) gridMap.set(key, []);
    gridMap.get(key).push(point);
  }
  return gridMap;
}

function nearGridPoint(point, gridMap, cellSize, radius) {
  const gx = Math.floor(point.x / cellSize);
  const gy = Math.floor(point.y / cellSize);
  const radiusSq = radius * radius;
  const reach = Math.ceil(radius / cellSize);
  for (let dx = -reach; dx <= reach; dx++) {
    for (let dy = -reach; dy <= reach; dy++) {
      const cell = gridMap.get(`${gx + dx},${gy + dy}`);
      if (!cell) continue;
      for (const other of cell) {
        const x = point.x - other.x;
        const y = point.y - other.y;
        if (x * x + y * y <= radiusSq) return true;
      }
    }
  }
  return false;
}

function pointBounds(points) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const point of points) {
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

// A trace must cover the whole glyph in different parts of its bounding box.
// This prevents a long scribble through one part of a letter from passing.
function measureTileCoverage(targetPoints, traceGrid, cellSize, radius) {
  const bounds = pointBounds(targetPoints);
  const columns = 4;
  const rows = 4;
  const bins = Array.from({ length: columns * rows }, () => ({ total: 0, hit: 0 }));
  for (const point of targetPoints) {
    const col = Math.min(columns - 1, Math.max(0, Math.floor(((point.x - bounds.minX) / Math.max(1, bounds.width)) * columns)));
    const row = Math.min(rows - 1, Math.max(0, Math.floor(((point.y - bounds.minY) / Math.max(1, bounds.height)) * rows)));
    const bin = bins[row * columns + col];
    bin.total++;
    if (nearGridPoint(point, traceGrid, cellSize, radius)) bin.hit++;
  }
  const minPointsPerTile = Math.max(3, Math.floor(targetPoints.length * 0.012));
  const active = bins.filter((bin) => bin.total >= minPointsPerTile);
  if (!active.length) return 0;
  const passing = active.filter((bin) => bin.hit / bin.total >= 0.55).length;
  return passing / active.length;
}

function checkShapeBounds(targetPoints, tracePoints) {
  const target = pointBounds(targetPoints);
  const trace = pointBounds(tracePoints);
  const widthRatio = trace.width / Math.max(1, target.width);
  const heightRatio = trace.height / Math.max(1, target.height);
  const targetCx = (target.minX + target.maxX) / 2;
  const targetCy = (target.minY + target.maxY) / 2;
  const traceCx = (trace.minX + trace.maxX) / 2;
  const traceCy = (trace.minY + trace.maxY) / 2;
  const diagonal = Math.hypot(target.width, target.height);
  const centreOffset = Math.hypot(traceCx - targetCx, traceCy - targetCy);
  const fits = widthRatio >= 0.68 && widthRatio <= 1.42 &&
    heightRatio >= 0.68 && heightRatio <= 1.42 &&
    centreOffset <= Math.max(24, diagonal * 0.14);
  return { fits, widthRatio, heightRatio, centreOffset };
}

function checkHeadlineOrder() {
  if (!template.headline || strokes.length === 0) return { ok: true, checked: false };
  const line = template.headline;
  const lineWidth = line.x2 - line.x1;
  const candidates = [];
  strokes.forEach((stroke, index) => {
    if (stroke.length < 2) return;
    const band = stroke.filter((p) => Math.abs(p.y - line.y) <= line.tolerance + 5 && p.x >= line.x1 - 15 && p.x <= line.x2 + 15);
    const xs = band.map((p) => p.x);
    const xSpan = xs.length ? Math.max(...xs) - Math.min(...xs) : 0;
    if (band.length >= 3 && xSpan >= lineWidth * 0.24) {
      const firstX = band[0].x;
      const lastX = band[band.length - 1].x;
      candidates.push({ index, leftToRight: lastX >= firstX });
    }
  });
  if (!candidates.length) return { ok: true, checked: false };
  const last = candidates[candidates.length - 1];
  return { ok: last.index === strokes.length - 1 && last.leftToRight, checked: true };
}


function measureTrace() {
  if (!template.points.length || !strokes.length) return emptyMetrics();
  const tracePoints = interpolateStrokes();
  if (tracePoints.length < 24) return { ...emptyMetrics(), hasTrace: true };

  // Keep the original geometric checker and its exact acceptance thresholds.
  const targetPoints = template.points;
  const radius = 16;
  const cellSize = 22;
  const targetGrid = makeGrid(targetPoints, cellSize);
  const traceGrid = makeGrid(tracePoints, cellSize);
  let covered = 0;
  for (const point of targetPoints) if (nearGridPoint(point, traceGrid, cellSize, radius)) covered++;
  let onGuide = 0;
  for (const point of tracePoints) if (nearGridPoint(point, targetGrid, cellSize, radius)) onGuide++;
  const coverage = covered / Math.max(1, targetPoints.length);
  const precision = onGuide / Math.max(1, tracePoints.length);
  const tileCoverage = measureTileCoverage(targetPoints, traceGrid, cellSize, radius);
  const shapeBounds = checkShapeBounds(targetPoints, tracePoints);
  const order = checkHeadlineOrder();
  const quality = (coverage * .35 + precision * .35 + tileCoverage * .18 + (shapeBounds.fits ? .12 : 0)) * 100;
  const accepted = coverage >= .76 && precision >= .70 && tileCoverage >= .62 && shapeBounds.fits && order.ok;
  return {
    hasTrace: true, accepted, quality, coverage, precision, tileCoverage,
    boundsFit: shapeBounds.fits, orderOk: order.ok
  };
}

function elapsedMilliseconds() {
  const now = timerPausedAt || performance.now();
  return timerStartedAt ? Math.max(0, now - timerStartedAt) : 0;
}

function resumeTimerForCorrection() {
  if (!timerPausedAt || !timerStartedAt) return;
  timerStartedAt += performance.now() - timerPausedAt;
  timerPausedAt = 0;
  updateLiveScore();
}

function timerPoints() {
  return 3 * Math.max(0, 1 - elapsedMilliseconds() / TIMER_BONUS_WINDOW_MS);
}

function formatClock(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return toDevanagariNumber(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
}

function currentScoreParts() {
  const possibleMatchPoints = Math.max(0, Math.min(7, latestMetrics.quality / 100 * 7));
  const speedPoints = timerPoints();
  const smartScore = latestMetrics.accepted ? possibleMatchPoints + speedPoints : 0;
  return { possibleMatchPoints, speedPoints, smartScore: Math.max(0, Math.min(10, smartScore)) };
}

function updateLiveScore() {
  const { possibleMatchPoints, speedPoints, smartScore } = currentScoreParts();
  $('timer-display').textContent = formatClock(elapsedMilliseconds());
  $('live-score').textContent = formatOne(smartScore);
  $('match-score').textContent = `${formatOne(possibleMatchPoints)} / ७`;
  $('time-score').textContent = `${formatOne(speedPoints)} / ३`;
  $('match-fill').style.width = `${Math.max(0, Math.min(100, latestMetrics.quality))}%`;
  if (latestMetrics.accepted) {
    $('score-hint').textContent = timerPausedAt ? 'छान! आकार जुळला आहे — वेळ थांबली. पुन्हा गिरवल्यास वेळ पुन्हा सुरू होईल.' : 'छान! आकार-जुळणी योग्य आहे. पुढील अक्षर दाबल्यावर हे गुण जतन होतील.';
    $('feedback-message').className = 'feedback-message success';
    $('feedback-message').innerHTML = '<span class="feedback-icon">🎉</span><span>वा! अक्षराचा आकार जुळला. आता पुढील अक्षर दाबा.</span>';
    $('feedback-score').textContent = `${formatOne(smartScore)} / १० स्मार्ट गुण`;
  } else {
    const detail = latestMetrics.hasTrace
      ? `सध्या आकार-जुळणी ${toDevanagariNumber(Math.round(latestMetrics.quality))}%. सर्व भाग योग्य जुळल्यावर गुण मिळतील.`
      : 'संपूर्ण अक्षर योग्य आकारात गिरवल्यावर गुण मिळतील.';
    $('score-hint').textContent = `${detail} आकार जुळल्यावर वेळेचे गुण एकूणात जोडले जातील; ९० सेकंदांत बोनस हळूहळू कमी होतो.`;
    if (latestMetrics.hasTrace) {
      $('feedback-message').className = 'feedback-message retry';
      $('feedback-message').innerHTML = '<span class="feedback-icon">✍️</span><span>आकार अजून पूर्ण जुळलेला नाही. वळणे आणि राहिलेले भाग नीट गिरवा.</span>';
      $('feedback-score').textContent = `आकार-जुळणी ${toDevanagariNumber(Math.round(latestMetrics.quality))}%`;
    }
  }
}

function renderChildPicker() {
  const container = $('saved-children');
  const names = readChildNames();
  container.innerHTML = '';
  if (!names.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-children';
    empty.textContent = 'अजून कोणतेही नाव जतन केलेले नाही. नवीन नाव लिहून सुरुवात करा.';
    container.appendChild(empty);
    return;
  }
  names.sort((a, b) => a.localeCompare(b, 'mr'));
  for (const name of names) {
    const { profile } = loadOrCreateProfile(name);
    const count = LETTERS.filter((letter) => Number(profile.characters[letter.ch]?.totalScore || 0) > 0).length;
    const attempts = LETTERS.reduce((sum, letter) => sum + Number(profile.characters[letter.ch]?.attempts || 0), 0);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'child-choice';
    const title = document.createElement('strong');
    title.textContent = name;
    const meta = document.createElement('span');
    meta.textContent = `${toDevanagariNumber(count)} / ${toDevanagariNumber(LETTERS.length)} पूर्ण • ${toDevanagariNumber(attempts)} प्रयत्न`;
    button.append(title, meta);
    button.addEventListener('click', () => activateChild(name));
    container.appendChild(button);
  }
}

function activateChild(name) {
  const loaded = loadOrCreateProfile(name);
  activeProfile = loaded.profile;
  activeProfileStorageKey = loaded.key;
  activeProfile.updatedAt = new Date().toISOString();
  saveActiveProfile();
  $('student-chip').textContent = `विद्यार्थी: ${activeProfile.name}`;
  $('welcome-screen').hidden = true;
  const firstIncomplete = findNextIncompleteIndex(-1);
  const startIndex = completedCount() === LETTERS.length ? weakestCharacterIndex() : firstIncomplete;
  selectLetter(startIndex < 0 ? 0 : startIndex);
  renderGrid();
}

function createChildFromInput() {
  const rawName = $('child-name-input').value.trim().normalize('NFC');
  if (!rawName) {
    $('welcome-error').textContent = 'कृपया विद्यार्थ्याचे नाव लिहा.';
    $('child-name-input').focus();
    return;
  }
  const existing = readChildNames().find((name) => normalizeName(name) === normalizeName(rawName));
  $('welcome-error').textContent = '';
  activateChild(existing || rawName);
}

function findNextIncompleteIndex(afterIndex) {
  for (let step = 1; step <= LETTERS.length; step++) {
    const index = (afterIndex + step + LETTERS.length) % LETTERS.length;
    if (statsFor(LETTERS[index]).totalScore <= 0) return index;
  }
  return -1;
}

function weakestCharacterIndex() {
  const ordered = LETTERS.map((letter, index) => ({ letter, index, stats: statsFor(letter) }))
    .sort((a, b) => a.stats.averageScore - b.stats.averageScore || a.stats.bestScore - b.stats.bestScore || b.stats.attempts - a.stats.attempts);
  return ordered.length ? ordered[0].index : 0;
}

function nextAutomaticIndex() {
  return completedCount() < LETTERS.length
    ? (findNextIncompleteIndex(currentIndex) >= 0 ? findNextIncompleteIndex(currentIndex) : findNextIncompleteIndex(-1))
    : weakestCharacterIndex();
}

function recordCurrentAttempt() {
  if (!activeProfile) return;
  if (metricsDirty) {
    latestMetrics = measureTrace();
    metricsDirty = false;
  }
  if (latestMetrics.accepted && !isDrawing && timerStartedAt && !timerPausedAt) {
    timerPausedAt = performance.now();
  }
  const letter = LETTERS[currentIndex];
  const stats = statsFor(letter);
  const { smartScore } = currentScoreParts();
  const earnedScore = latestMetrics.accepted ? Math.round(smartScore * 10) / 10 : 0;
  stats.attempts += 1;
  stats.totalScore = Math.round((stats.totalScore + earnedScore) * 10) / 10;
  stats.averageScore = stats.totalScore / stats.attempts;
  stats.bestScore = Math.max(stats.bestScore, earnedScore);
  stats.lastScore = earnedScore;
  stats.lastAttemptAt = new Date().toISOString();
  if (earnedScore > 0) stats.positiveAttempts += 1;
  saveActiveProfile();
  updateProgress();
  renderGrid();

  const accepted = latestMetrics.accepted;
  if (accepted) {
    $('feedback-message').className = 'feedback-message success';
    $('feedback-message').innerHTML = '<span class="feedback-icon">🏅</span><span>गुण जतन झाले! पुढचे अक्षर पाहूया.</span>';
    $('feedback-score').textContent = `${formatOne(earnedScore)} / १०`;
  } else {
    $('feedback-message').className = 'feedback-message retry';
    $('feedback-message').innerHTML = '<span class="feedback-icon">💪</span><span>हा प्रयत्न जतन झाला; आकार पूर्ण जुळला नसल्याने ० गुण मिळाले. पुन्हा सराव करता येईल.</span>';
    $('feedback-score').textContent = '० / १०';
  }
  const nextIndex = nextAutomaticIndex();
  selectLetter(nextIndex);
}

function openCertificate() {
  if (!activeProfile) return;
  certificatePausedTimer = Boolean(timerStartedAt && !timerPausedAt);
  if (certificatePausedTimer) timerPausedAt = performance.now();
  const rows = $('certificate-rows');
  rows.innerHTML = '';
  let totalAttempts = 0;
  let grandTotal = 0;
  for (const letter of LETTERS) {
    const stats = statsFor(letter);
    totalAttempts += stats.attempts;
    grandTotal += stats.totalScore;
    const tr = document.createElement('tr');
    const values = [
      letter.ch,
      stats.attempts ? toDevanagariNumber(stats.attempts) : '०',
      stats.attempts ? formatOne(stats.totalScore) : '०.०',
      stats.attempts ? formatOne(stats.averageScore) : '—',
      stats.attempts ? formatOne(stats.bestScore) : '—'
    ];
    values.forEach((value, index) => {
      const td = document.createElement('td');
      td.textContent = value;
      if (!stats.attempts) td.classList.add('not-attempted');
      if (index === 0) td.lang = 'mr';
      tr.appendChild(td);
    });
    rows.appendChild(tr);
  }
  const avg = totalAttempts ? grandTotal / totalAttempts : 0;
  $('certificate-student-name').textContent = activeProfile.name;
  const date = new Date(activeProfile.updatedAt || Date.now());
  $('certificate-date').textContent = `अद्ययावत दिनांक: ${date.toLocaleDateString('mr-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const summary = $('certificate-summary');
  summary.innerHTML = '';
  const tiles = [
    [toDevanagariNumber(completedCount()) + ' / ' + toDevanagariNumber(LETTERS.length), 'गुण मिळालेली अक्षरे'],
    [toDevanagariNumber(totalAttempts), 'एकूण प्रयत्न'],
    [formatOne(grandTotal), 'एकूण गुण'],
    [formatOne(avg), 'प्रति प्रयत्न सरासरी']
  ];
  for (const [value, label] of tiles) {
    const tile = document.createElement('div');
    tile.className = 'summary-tile';
    const strong = document.createElement('strong'); strong.textContent = value;
    const span = document.createElement('span'); span.textContent = label;
    tile.append(strong, span); summary.appendChild(tile);
  }
  $('certificate-overlay').hidden = false;
}

function closeCertificate() {
  $('certificate-overlay').hidden = true;
  if (certificatePausedTimer && timerPausedAt) {
    timerStartedAt += performance.now() - timerPausedAt;
    timerPausedAt = 0;
    updateLiveScore();
  }
  certificatePausedTimer = false;
}

// Pointer events cover a stylus, mouse, and finger without separate code paths.
function canvasPoint(event) {
  const rect = drawCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
    pressure: event.pressure || 0.5
  };
}

function startDraw(event) {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  if (!activeProfile || $('certificate-overlay').hidden === false) return;
  event.preventDefault();
  resumeTimerForCorrection();
  try { drawCanvas.setPointerCapture(event.pointerId); } catch (_) { /* pointer capture is optional */ }
  isDrawing = true;
  currentStroke = [];
  const point = canvasPoint(event);
  currentStroke.push(point);
  strokes.push(currentStroke);
  drawCtx.beginPath();
  drawCtx.moveTo(point.x, point.y);
  drawCtx.lineCap = 'round';
  drawCtx.lineJoin = 'round';
  drawCtx.strokeStyle = '#315f91';
  drawCtx.fillStyle = '#315f91';
  drawCtx.lineWidth = event.pointerType === 'pen' && event.pressure ? 7 + event.pressure * 4 : 9;
  drawCtx.arc(point.x, point.y, drawCtx.lineWidth / 2, 0, Math.PI * 2);
  drawCtx.fill();
  metricsDirty = true;
}

function moveDraw(event) {
  if (!isDrawing || !currentStroke) return;
  event.preventDefault();
  const point = canvasPoint(event);
  const previous = currentStroke[currentStroke.length - 1];
  const midX = (previous.x + point.x) / 2;
  const midY = (previous.y + point.y) / 2;
  currentStroke.push(point);
  drawCtx.beginPath();
  drawCtx.moveTo(previous.x, previous.y);
  drawCtx.quadraticCurveTo(previous.x, previous.y, midX, midY);
  drawCtx.lineCap = 'round';
  drawCtx.lineJoin = 'round';
  drawCtx.strokeStyle = '#315f91';
  drawCtx.lineWidth = event.pointerType === 'pen' && event.pressure ? 7 + event.pressure * 4 : 9;
  drawCtx.stroke();
  metricsDirty = true;
}

function endDraw(event) {
  if (!isDrawing) return;
  isDrawing = false;
  currentStroke = null;
  try { drawCanvas.releasePointerCapture(event.pointerId); } catch (_) { /* ignore */ }
  metricsDirty = true;
}

function redrawStrokes() {
  drawCtx.clearRect(0, 0, W, H);
  for (const stroke of strokes) {
    if (!stroke.length) continue;
    drawCtx.beginPath();
    drawCtx.moveTo(stroke[0].x, stroke[0].y);
    for (let i = 1; i < stroke.length; i++) drawCtx.lineTo(stroke[i].x, stroke[i].y);
    drawCtx.strokeStyle = '#315f91';
    drawCtx.lineWidth = 9;
    drawCtx.lineCap = 'round';
    drawCtx.lineJoin = 'round';
    drawCtx.stroke();
  }
  metricsDirty = true;
}

function undoLastStroke() {
  if (!strokes.length) return;
  resumeTimerForCorrection();
  strokes.pop();
  redrawStrokes();
  $('feedback-message').className = 'feedback-message';
  $('feedback-message').innerHTML = '<span class="feedback-icon">↶</span><span>शेवटची रेघ मागे घेतली.</span>';
}

function resizeCanvasBacking() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  for (const canvas of [guideCanvas, drawCanvas]) {
    canvas.width = Math.round(W * ratio);
    canvas.height = Math.round(H * ratio);
    const context = canvas.getContext('2d', { willReadFrequently: canvas === guideCanvas });
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
}

function showWelcome() {
  closeCertificate();
  $('child-name-input').value = '';
  $('welcome-error').textContent = '';
  renderChildPicker();
  $('welcome-screen').hidden = false;
}

// Press Enter anywhere in the active lesson (except editable fields or another control) to save and advance.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.repeat || event.isComposing) return;
  if (!activeProfile || isDrawing || !$('welcome-screen').hidden || !$('certificate-overlay').hidden) return;
  if (event.target.closest?.('input, textarea, select, button, a, [contenteditable="true"]')) return;
  event.preventDefault();
  recordCurrentAttempt();
});

// Events

drawCanvas.addEventListener('pointerdown', startDraw);
drawCanvas.addEventListener('pointermove', moveDraw);
drawCanvas.addEventListener('pointerup', endDraw);
drawCanvas.addEventListener('pointercancel', endDraw);
drawCanvas.addEventListener('lostpointercapture', endDraw);

document.querySelectorAll('.category-tab').forEach((tab) => tab.addEventListener('click', () => setCategory(tab.dataset.category)));
$('undo-button').addEventListener('click', undoLastStroke);
$('clear-button').addEventListener('click', () => clearDrawing(true));
$('prev-button').addEventListener('click', () => { if (currentIndex > 0) selectLetter(currentIndex - 1); });
$('next-button').addEventListener('click', recordCurrentAttempt);
$('certificate-button').addEventListener('click', openCertificate);
$('close-certificate-button').addEventListener('click', closeCertificate);
$('print-certificate-button').addEventListener('click', () => window.print());
$('switch-student-button').addEventListener('click', showWelcome);
$('create-child-button').addEventListener('click', createChildFromInput);
$('child-name-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') createChildFromInput(); });
$('certificate-overlay').addEventListener('click', (event) => { if (event.target === $('certificate-overlay')) closeCertificate(); });

window.addEventListener('resize', () => {
  const nextRatio = Math.min(window.devicePixelRatio || 1, 2);
  if (Math.round(W * nextRatio) !== drawCanvas.width) {
    resizeCanvasBacking();
    renderGuide();
    redrawStrokes();
  }
});

// Recompute the shape at a steady cadence while drawing, and refresh timer points continuously.
window.setInterval(() => {
  if (metricsDirty && activeProfile) {
    latestMetrics = measureTrace();
    metricsDirty = false;
  }
  // Freeze the speed bonus as soon as a finished stroke set passes the unchanged matcher.
  // A new stroke or Undo resumes the timer, allowing the child to make corrections.
  if (timerStartedAt && !timerPausedAt && latestMetrics.accepted && !isDrawing) {
    timerPausedAt = performance.now();
  }
  if (activeProfile && $('welcome-screen').hidden) updateLiveScore();
}, 220);

async function initialiseApp() {
  try {
    await Promise.race([
      document.fonts.load('600 430px "Noto Sans Devanagari"'),
      new Promise((resolve) => window.setTimeout(resolve, 3500))
    ]);
  } catch (_) { /* system Devanagari font fallback remains available */ }
  await Promise.race([document.fonts.ready, new Promise((resolve) => window.setTimeout(resolve, 1200))]);
  resizeCanvasBacking();
  renderChildPicker();
  renderGuide();
  updateProgress();
}

initialiseApp();
