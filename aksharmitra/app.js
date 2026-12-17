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
// Modern Marathi चौदाखडी: 14 vowel forms, applied to each consonant and common conjunct.
const CHAUD_FORMS = [
  { id: 'a', vowel: 'अ', mark: '', roman: 'a', name: 'अकार' },
  { id: 'aa', vowel: 'आ', mark: 'ा', roman: 'aa', name: 'काना' },
  { id: 'i', vowel: 'इ', mark: 'ि', roman: 'i', name: 'ऱ्हस्व वेलांटी' },
  { id: 'ii', vowel: 'ई', mark: 'ी', roman: 'ee', name: 'दीर्घ वेलांटी' },
  { id: 'u', vowel: 'उ', mark: 'ु', roman: 'u', name: 'ऱ्हस्व उकार' },
  { id: 'uu', vowel: 'ऊ', mark: 'ू', roman: 'oo', name: 'दीर्घ उकार' },
  { id: 'e', vowel: 'ए', mark: 'े', roman: 'e', name: 'एक मात्रा' },
  { id: 'ae', vowel: 'ॲ', mark: 'ॅ', roman: 'ae', name: 'अर्धचंद्र' },
  { id: 'ai', vowel: 'ऐ', mark: 'ै', roman: 'ai', name: 'दोन मात्रा' },
  { id: 'o', vowel: 'ओ', mark: 'ो', roman: 'o', name: 'काना आणि एक मात्रा' },
  { id: 'ao', vowel: 'ऑ', mark: 'ॉ', roman: 'aw', name: 'काना आणि अर्धचंद्र' },
  { id: 'au', vowel: 'औ', mark: 'ौ', roman: 'au', name: 'काना आणि दोन मात्रा' },
  { id: 'am', vowel: 'अं', mark: 'ं', roman: 'am', name: 'अनुस्वार' },
  { id: 'ah', vowel: 'अः', mark: 'ः', roman: 'aha', name: 'विसर्ग' }
];
const PICKER_ROWS = [
  { label: 'स्वर', chars: LETTERS.filter((letter) => letter.group === 'swar').map((letter) => letter.ch), vowels: true },
  { label: 'क-वर्ग', chars: ['क', 'ख', 'ग', 'घ', 'ङ'] },
  { label: 'च-वर्ग', chars: ['च', 'छ', 'ज', 'झ', 'ञ'] },
  { label: 'ट-वर्ग', chars: ['ट', 'ठ', 'ड', 'ढ', 'ण'] },
  { label: 'त-वर्ग', chars: ['त', 'थ', 'द', 'ध', 'न'] },
  { label: 'प-वर्ग', chars: ['प', 'फ', 'ब', 'भ', 'म'] },
  { label: 'अंतःस्थ', chars: ['य', 'र', 'ल', 'व'] },
  { label: 'ऊष्म', chars: ['श', 'ष', 'स', 'ह', 'ळ'] },
  { label: 'जोडाक्षरे', chars: ['क्ष', 'ज्ञ'] }
];
function formsFor(letter) {
  if (letter.group === 'swar') return [{ id: 'base', glyph: letter.ch, vowel: letter.ch, roman: letter.roman, name: letter.word }];
  return CHAUD_FORMS.map((form) => ({ ...form, glyph: letter.ch + form.mark }));
}
const TOTAL_LESSONS = LETTERS.reduce((sum, letter) => sum + formsFor(letter).length, 0);
const ALL_LESSONS = LETTERS.flatMap((letter, letterIndex) => formsFor(letter).map((form, formIndex) => ({ letterIndex, formIndex, formId: form.id })));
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
let currentFormIndex = 0;
let manualSequenceActive = false;
let manualSequenceBaseIndex = -1;
let automaticCursorPosition = -1;
// After the first pass, cycle through every individual form from lowest average score upward.
let weakestReviewOrder = [];
let weakestReviewIndex = -1;
let weakestReviewActive = false;
let letterPickerExpanded = false;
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

function emptyStats() {
  return { attempts: 0, totalScore: 0, averageScore: 0, bestScore: 0, lastScore: 0, lastAttemptAt: null, positiveAttempts: 0 };
}

function createEmptyProfile(name) {
  const characters = {};
  for (const letter of LETTERS) {
    const forms = {};
    for (const form of formsFor(letter)) forms[form.id] = emptyStats();
    characters[letter.ch] = { ...emptyStats(), forms };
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
    const forms = old.forms && typeof old.forms === 'object' ? old.forms : {};
    const validForms = {};
    const descriptors = formsFor(letter);
    for (const [formIndex, form] of descriptors.entries()) {
      const saved = forms[form.id];
      // Migrate old V6 character-level results into the base form without losing history.
      const legacyBase = !saved && formIndex === 0 && attempts > 0;
      const source = saved || (legacyBase ? old : {});
      const formAttempts = Math.max(0, Number(source.attempts) || 0);
      const formTotal = Math.max(0, Number(source.totalScore) || 0);
      validForms[form.id] = {
        attempts: formAttempts,
        totalScore: formTotal,
        averageScore: formAttempts ? formTotal / formAttempts : 0,
        bestScore: Math.max(0, Number(source.bestScore) || 0),
        lastScore: Math.max(0, Number(source.lastScore) || 0),
        lastAttemptAt: source.lastAttemptAt || null,
        positiveAttempts: Math.max(0, Number(source.positiveAttempts) || 0)
      };
    }
    // Each अक्षररूप is the source of truth. Rebuild the base-character totals
    // from its individual forms so क, का, कि, की ... can never overwrite one another.
    const formRecords = Object.values(validForms);
    const combinedAttempts = formRecords.reduce((sum, stats) => sum + stats.attempts, 0);
    const combinedTotal = Math.round(formRecords.reduce((sum, stats) => sum + stats.totalScore, 0) * 10) / 10;
    const latestForm = formRecords.filter((stats) => stats.lastAttemptAt).sort((a, b) => String(b.lastAttemptAt).localeCompare(String(a.lastAttemptAt)))[0];
    profile.characters[letter.ch] = {
      attempts: combinedAttempts,
      totalScore: combinedTotal,
      averageScore: combinedAttempts ? combinedTotal / combinedAttempts : 0,
      bestScore: Math.max(0, ...formRecords.map((stats) => stats.bestScore)),
      lastScore: latestForm ? latestForm.lastScore : Math.max(0, Number(old.lastScore) || 0),
      lastAttemptAt: latestForm ? latestForm.lastAttemptAt : (old.lastAttemptAt || null),
      positiveAttempts: formRecords.reduce((sum, stats) => sum + stats.positiveAttempts, 0),
      forms: validForms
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
  return activeProfile.characters[ch] || (activeProfile.characters[ch] = { ...emptyStats(), forms: {} });
}

function formStatsFor(letterOrIndex, formOrIndex) {
  const letter = typeof letterOrIndex === 'number' ? LETTERS[letterOrIndex] : letterOrIndex;
  const form = typeof formOrIndex === 'number' ? formsFor(letter)[formOrIndex] : formOrIndex;
  const aggregate = statsFor(letter);
  if (!aggregate.forms) aggregate.forms = {};
  if (!aggregate.forms[form.id]) aggregate.forms[form.id] = emptyStats();
  return aggregate.forms[form.id];
}

function currentForm() { return formsFor(LETTERS[currentIndex])[currentFormIndex]; }
function currentFormStats() { return formStatsFor(currentIndex, currentFormIndex); }
function completedCount() {
  if (!activeProfile) return 0;
  return ALL_LESSONS.filter((lesson) => formStatsFor(lesson.letterIndex, lesson.formIndex).totalScore > 0).length;
}

function letterCompleted(letter) {
  const index = LETTERS.findIndex((entry) => entry.ch === letter.ch);
  return formsFor(letter).every((form, formIndex) => formStatsFor(index, formIndex).totalScore > 0);
}

function lessonPosition(letterIndex, formIndex) {
  return ALL_LESSONS.findIndex((lesson) => lesson.letterIndex === letterIndex && lesson.formIndex === formIndex);
}

function totalPointsEarned() {
  if (!activeProfile) return 0;
  return LETTERS.reduce((sum, letter) => sum + statsFor(letter).totalScore, 0);
}

function updateProgress() {
  const count = completedCount();
  const pct = Math.round((count / TOTAL_LESSONS) * 100);
  $('progress-label').textContent = `${toDevanagariNumber(count)} / ${toDevanagariNumber(TOTAL_LESSONS)} रूपे पूर्ण`;
  $('progress-percent').textContent = `${toDevanagariNumber(pct)}%`;
  $('progress-fill').style.width = `${pct}%`;
  $('total-points-earned').textContent = formatOne(totalPointsEarned());
}

function renderGrid() {
  grid.innerHTML = '';
  for (const row of PICKER_ROWS) {
    const section = document.createElement('section');
    section.className = `letter-row${row.vowels ? ' vowel-row' : ''}`;
    const heading = document.createElement('h3');
    heading.className = 'letter-row-heading';
    heading.textContent = row.label;
    const cells = document.createElement('div');
    cells.className = 'letter-row-cells';
    for (const ch of row.chars) {
      const index = LETTERS.findIndex((letter) => letter.ch === ch);
      if (index < 0) continue;
      const letter = LETTERS[index];
      const stats = statsFor(letter);
      const done = letterCompleted(letter);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'letter-card';
      if (index === currentIndex) button.classList.add('selected');
      if (done) button.classList.add('completed');
      button.setAttribute('aria-label', `${letter.ch}, ${done ? 'चौदाखडी पूर्ण' : 'सराव बाकी'}; सरासरी ${formatOne(stats.averageScore)}`);
      const formCount = formsFor(letter).length;
      const completeForms = formsFor(letter).filter((form, formIndex) => formStatsFor(index, formIndex).totalScore > 0).length;
      button.innerHTML = `<span class="glyph" lang="mr">${letter.ch}</span><span class="letter-average">${toDevanagariNumber(completeForms)}/${toDevanagariNumber(formCount)}</span>`;
      button.addEventListener('click', () => selectLetter(index));
      cells.appendChild(button);
    }
    section.append(heading, cells);
    grid.appendChild(section);
  }
}

function setLetterPicker(expanded) {
  letterPickerExpanded = Boolean(expanded);
  $('letter-picker').hidden = !letterPickerExpanded;
  $('letter-picker-toggle').setAttribute('aria-expanded', String(letterPickerExpanded));
  $('letter-picker-toggle').classList.toggle('expanded', letterPickerExpanded);
  $('letter-picker-toggle-label').textContent = letterPickerExpanded ? 'अक्षर निवड बंद करा' : 'मुळाक्षरे निवडा';
}

function startLessonTimer() {
  timerPausedAt = 0;
  certificatePausedTimer = false;
  timerStartedAt = performance.now();
  updateLiveScore();
}

function loadLesson(index, formIndex = 0) {
  currentIndex = Math.max(0, Math.min(LETTERS.length - 1, index));
  const forms = formsFor(LETTERS[currentIndex]);
  currentFormIndex = Math.max(0, Math.min(forms.length - 1, formIndex));
  strokes = [];
  currentStroke = null;
  isDrawing = false;
  drawCtx.clearRect(0, 0, W, H);
  latestMetrics = emptyMetrics();
  metricsDirty = true;
  renderLesson();
  startLessonTimer();
}

function selectLetter(index) {
  manualSequenceActive = true;
  manualSequenceBaseIndex = index;
  setLetterPicker(false);
  loadLesson(index, 0);
}

function selectAutomaticLesson(position) {
  manualSequenceActive = false;
  manualSequenceBaseIndex = -1;
  automaticCursorPosition = Math.max(0, Math.min(ALL_LESSONS.length - 1, position));
  if (weakestReviewActive && weakestReviewOrder.length) {
    const queueIndex = weakestReviewOrder.indexOf(automaticCursorPosition);
    if (queueIndex >= 0) weakestReviewIndex = queueIndex;
  }
  const lesson = ALL_LESSONS[automaticCursorPosition];
  loadLesson(lesson.letterIndex, lesson.formIndex);
}

function selectPreviousLesson() {
  const currentPosition = lessonPosition(currentIndex, currentFormIndex);
  if (currentPosition > 0) selectAutomaticLesson(currentPosition - 1);
}

function renderLesson() {
  const letter = LETTERS[currentIndex];
  const forms = formsFor(letter);
  const form = currentForm();
  const aggregate = statsFor(letter);
  const stats = currentFormStats();
  const done = stats.totalScore > 0;
  const sequenceLabel = letter.group === 'swar'
    ? `${toDevanagariNumber(currentFormIndex + 1)} / ${toDevanagariNumber(forms.length)}`
    : `${toDevanagariNumber(currentFormIndex + 1)} / १४ चौदाखडी`;
  const reviewLabel = weakestReviewActive && !manualSequenceActive ? 'कमकुवत रूपे प्रथम • ' : '';
  $('lesson-category').textContent = `${reviewLabel}${GROUP_LABELS[letter.group]} • ${sequenceLabel}`;
  $('lesson-title').textContent = form.glyph;
  $('lesson-pronunciation').textContent = letter.group === 'swar'
    ? `${letter.roman} · ${letter.word}`
    : `${letter.ch} + ${form.vowel} = ${form.glyph} · ${form.name}`;
  $('completion-pill').textContent = done ? `पूर्ण ✓ • सरासरी ${formatOne(stats.averageScore)}` : 'गुण मिळवायचे आहेत';
  $('completion-pill').classList.toggle('done', done);
  $('board-instruction').textContent = `अक्षराच्या ठिपक्यांवरून ${form.glyph} गिरवा.`;
  $('canvas-note').textContent = 'मुख्य आकृतीपासून सुरुवात करा';
  $('feedback-message').className = 'feedback-message';
  $('feedback-message').innerHTML = '<span class="feedback-icon">🌱</span><span>हळूवार लिहा. प्रत्येक वळण नीट गिरवा!</span>';
  $('feedback-score').textContent = stats.attempts ? `या रूपाचे प्रयत्न: ${toDevanagariNumber(stats.attempts)} • सरासरी: ${formatOne(stats.averageScore)}` : '';
  $('prev-button').disabled = lessonPosition(currentIndex, currentFormIndex) === 0;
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
  const glyph = currentForm().glyph;
  const temp = document.createElement('canvas');
  temp.width = W;
  temp.height = H;
  const ctx = temp.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, W, H);
  ctx.font = DEV_FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000000';
  ctx.fillText(glyph, W / 2, H / 2 + 5 + GLYPH_VERTICAL_SHIFT);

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
    guideCtx.fillText(glyph, W / 2, H / 2 + 5 + GLYPH_VERTICAL_SHIFT);
    guideCtx.setLineDash([5, 8]);
    guideCtx.lineWidth = 2;
    guideCtx.strokeStyle = 'rgba(116, 139, 162, .46)';
    guideCtx.strokeText(glyph, W / 2, H / 2 + 5 + GLYPH_VERTICAL_SHIFT);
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
  // Recognition gates are unchanged. Once accepted, give a generous 6-point base;
  // the final matching point rises quadratically, rewarding unusually close traces.
  const q = Math.max(0, Math.min(1, latestMetrics.quality / 100));
  const possibleMatchPoints = latestMetrics.accepted
    ? 6 + Math.pow(Math.max(0, Math.min(1, (q - 0.74) / 0.26)), 2)
    : 6 * Math.min(1, latestMetrics.quality / 74);
  const speedPoints = timerPoints();
  const smartScore = latestMetrics.accepted ? possibleMatchPoints + speedPoints : 0;
  return { possibleMatchPoints: Math.min(7, possibleMatchPoints), speedPoints, smartScore: Math.max(0, Math.min(10, smartScore)) };
}

function updateLiveScore() {
  const { possibleMatchPoints, speedPoints, smartScore } = currentScoreParts();
  $('timer-display').textContent = formatClock(elapsedMilliseconds());
  $('live-score').textContent = formatOne(smartScore);
  $('match-score').textContent = `${formatOne(possibleMatchPoints)} / ७`;
  $('time-score').textContent = `${formatOne(speedPoints)} / ३`;
  $('match-fill').style.width = `${Math.max(0, Math.min(100, latestMetrics.quality))}%`;
  if (latestMetrics.accepted) {
    $('score-hint').textContent = timerPausedAt ? 'छान! आकार जुळला आहे — वेळ थांबली. पुन्हा गिरवल्यास वेळ पुन्हा सुरू होईल.' : 'छान! आकार-जुळणी योग्य आहे. पुढील रूप दाबल्यावर हे गुण जतन होतील.';
    $('feedback-message').className = 'feedback-message success';
    $('feedback-message').innerHTML = '<span class="feedback-icon">🎉</span><span>वा! अक्षराचा आकार जुळला. आता पुढील रूप दाबा.</span>';
    $('feedback-score').textContent = `${formatOne(smartScore)} / १० स्मार्ट गुण`;
  } else {
    const detail = latestMetrics.hasTrace
      ? `सध्या आकार-जुळणी ${toDevanagariNumber(Math.round(latestMetrics.quality))}%. सर्व भाग योग्य जुळल्यावर गुण मिळतील.`
      : 'आकार जुळल्यावर आकार-जुळणीचे किमान ६ गुण; अधिक अचूक आकारासाठी आणखी १ गुण मिळू शकतो.';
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
    const count = ALL_LESSONS.filter((lesson) => Number(profile.characters[LETTERS[lesson.letterIndex].ch]?.forms?.[lesson.formId]?.totalScore || 0) > 0 || (lesson.formIndex === 0 && Number(profile.characters[LETTERS[lesson.letterIndex].ch]?.totalScore || 0) > 0)).length;
    const attempts = LETTERS.reduce((sum, letter) => sum + Number(profile.characters[letter.ch]?.attempts || 0), 0);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'child-choice';
    const title = document.createElement('strong');
    title.textContent = name;
    const meta = document.createElement('span');
    meta.textContent = `${toDevanagariNumber(count)} / ${toDevanagariNumber(TOTAL_LESSONS)} रूपे पूर्ण • ${toDevanagariNumber(attempts)} प्रयत्न`;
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
  setLetterPicker(false);
  weakestReviewOrder = [];
  weakestReviewIndex = -1;
  weakestReviewActive = completedCount() >= TOTAL_LESSONS;
  if (weakestReviewActive) {
    weakestReviewOrder = buildWeakestReviewOrder();
    weakestReviewIndex = 0;
  }
  const firstIncomplete = findNextIncompleteLessonPosition(-1);
  const startPosition = weakestReviewActive
    ? weakestReviewOrder[0]
    : firstIncomplete;
  selectAutomaticLesson(startPosition < 0 ? 0 : startPosition);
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

function findNextIncompleteLessonPosition(afterPosition) {
  for (let step = 1; step <= ALL_LESSONS.length; step++) {
    const position = (afterPosition + step + ALL_LESSONS.length) % ALL_LESSONS.length;
    const lesson = ALL_LESSONS[position];
    if (formStatsFor(lesson.letterIndex, lesson.formIndex).totalScore <= 0) return position;
  }
  return -1;
}

function buildWeakestReviewOrder() {
  return ALL_LESSONS.map((lesson, position) => ({
    position,
    stats: formStatsFor(lesson.letterIndex, lesson.formIndex)
  })).sort((a, b) =>
    a.stats.averageScore - b.stats.averageScore ||
    a.stats.bestScore - b.stats.bestScore ||
    b.stats.attempts - a.stats.attempts ||
    a.position - b.position
  ).map((entry) => entry.position);
}

function weakestLessonPosition() {
  return buildWeakestReviewOrder()[0] ?? 0;
}

function nextAutomaticLessonPosition(afterCurrent = true) {
  if (completedCount() >= TOTAL_LESSONS) {
    // Build a weakest-to-strongest order once per 519-form review cycle, then
    // visit every form exactly once before recalculating the ranking.
    if (!weakestReviewActive || !weakestReviewOrder.length) {
      weakestReviewActive = true;
      weakestReviewOrder = buildWeakestReviewOrder();
      weakestReviewIndex = -1;
    }
    if (afterCurrent || weakestReviewIndex < 0) {
      const nextIndex = weakestReviewIndex + 1;
      if (nextIndex >= weakestReviewOrder.length) {
        // Scores may have changed during the review cycle; rank all forms again.
        weakestReviewOrder = buildWeakestReviewOrder();
        weakestReviewIndex = 0;
      } else {
        weakestReviewIndex = nextIndex;
      }
    }
    return weakestReviewOrder[weakestReviewIndex] ?? 0;
  }

  weakestReviewActive = false;
  weakestReviewOrder = [];
  weakestReviewIndex = -1;
  // Automatic practice keeps its own cursor. Manually opening a character does not
  // disturb the fixed first-pass order; after a manual चौदाखडी, resume where it paused.
  const searchFrom = afterCurrent ? automaticCursorPosition : automaticCursorPosition - 1;
  const next = findNextIncompleteLessonPosition(searchFrom);
  return next >= 0 ? next : findNextIncompleteLessonPosition(-1);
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
  const formStats = currentFormStats();
  const { smartScore } = currentScoreParts();
  const earnedScore = latestMetrics.accepted ? Math.round(smartScore * 10) / 10 : 0;
  const attemptedAt = new Date().toISOString();
  formStats.attempts += 1;
  formStats.totalScore = Math.round((formStats.totalScore + earnedScore) * 10) / 10;
  formStats.averageScore = formStats.totalScore / formStats.attempts;
  formStats.bestScore = Math.max(formStats.bestScore, earnedScore);
  formStats.lastScore = earnedScore;
  formStats.lastAttemptAt = attemptedAt;
  if (earnedScore > 0) formStats.positiveAttempts += 1;

  // Keep the base-character summary as a derived total; individual form records
  // remain independent and are what completion and weakest-first use.
  const aggregate = statsFor(letter);
  const allFormStats = formsFor(letter).map((form) => formStatsFor(letter, form));
  aggregate.attempts = allFormStats.reduce((sum, stats) => sum + stats.attempts, 0);
  aggregate.totalScore = Math.round(allFormStats.reduce((sum, stats) => sum + stats.totalScore, 0) * 10) / 10;
  aggregate.averageScore = aggregate.attempts ? aggregate.totalScore / aggregate.attempts : 0;
  aggregate.bestScore = Math.max(0, ...allFormStats.map((stats) => stats.bestScore));
  aggregate.positiveAttempts = allFormStats.reduce((sum, stats) => sum + stats.positiveAttempts, 0);
  const latestForm = allFormStats.filter((stats) => stats.lastAttemptAt).sort((a, b) => String(b.lastAttemptAt).localeCompare(String(a.lastAttemptAt)))[0];
  aggregate.lastScore = latestForm ? latestForm.lastScore : 0;
  aggregate.lastAttemptAt = latestForm ? latestForm.lastAttemptAt : null;
  saveActiveProfile();
  updateProgress();
  renderGrid();

  const accepted = latestMetrics.accepted;
  if (accepted) {
    $('feedback-message').className = 'feedback-message success';
    $('feedback-message').innerHTML = '<span class="feedback-icon">🏅</span><span>गुण जतन झाले! पुढचे अक्षररूप पाहूया.</span>';
    $('feedback-score').textContent = `${formatOne(earnedScore)} / १०`;
  } else {
    $('feedback-message').className = 'feedback-message retry';
    $('feedback-message').innerHTML = '<span class="feedback-icon">💪</span><span>हा प्रयत्न जतन झाला; आकार पूर्ण जुळला नसल्याने ० गुण मिळाले. पुन्हा सराव करता येईल.</span>';
    $('feedback-score').textContent = '० / १०';
  }

  if (manualSequenceActive && currentIndex === manualSequenceBaseIndex) {
    const nextFormIndex = currentFormIndex + 1;
    if (nextFormIndex < formsFor(letter).length) {
      loadLesson(currentIndex, nextFormIndex);
      return;
    }
    manualSequenceActive = false;
    manualSequenceBaseIndex = -1;
    const resumePosition = nextAutomaticLessonPosition(false);
    selectAutomaticLesson(resumePosition < 0 ? 0 : resumePosition);
    return;
  }
  const nextPosition = nextAutomaticLessonPosition(true);
  selectAutomaticLesson(nextPosition < 0 ? 0 : nextPosition);
}

function openCertificate() {
  if (!activeProfile) return;
  certificatePausedTimer = Boolean(timerStartedAt && !timerPausedAt);
  if (certificatePausedTimer) timerPausedAt = performance.now();
  const rows = $('certificate-rows');
  rows.innerHTML = '';
  let totalAttempts = 0;
  let grandTotal = 0;
  for (const lesson of ALL_LESSONS) {
    const letter = LETTERS[lesson.letterIndex];
    const form = formsFor(letter)[lesson.formIndex];
    const stats = formStatsFor(lesson.letterIndex, lesson.formIndex);
    totalAttempts += stats.attempts;
    grandTotal += stats.totalScore;
    const tr = document.createElement('tr');
    const values = [
      letter.ch,
      form.glyph,
      stats.attempts ? toDevanagariNumber(stats.attempts) : '०',
      stats.attempts ? formatOne(stats.totalScore) : '०.०',
      stats.attempts ? formatOne(stats.averageScore) : '—',
      stats.attempts ? formatOne(stats.bestScore) : '—'
    ];
    values.forEach((value, index) => {
      const td = document.createElement('td');
      td.textContent = value;
      if (!stats.attempts) td.classList.add('not-attempted');
      if (index < 2) td.lang = 'mr';
      if (index === 1) td.classList.add('form-glyph-cell');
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
    [toDevanagariNumber(completedCount()) + ' / ' + toDevanagariNumber(TOTAL_LESSONS), 'गुण मिळालेली रूपे'],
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

$('letter-picker-toggle').addEventListener('click', () => setLetterPicker(!letterPickerExpanded));
$('letter-picker').addEventListener('click', (event) => { if (event.target === $('letter-picker')) setLetterPicker(false); });
$('undo-button').addEventListener('click', undoLastStroke);
$('clear-button').addEventListener('click', () => clearDrawing(true));
$('prev-button').addEventListener('click', selectPreviousLesson);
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
