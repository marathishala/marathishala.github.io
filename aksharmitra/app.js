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
const W = 900;
const H = 560;
const CHILDREN_INDEX_KEY = 'akshar-mitra:children:v3';
const PROFILE_PREFIX = 'akshar-mitra:profile:v3:';
const TIMER_BONUS_WINDOW_MS = 90_000; // Full 3 points at the start; decreases to zero over 90 seconds.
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
    $('score-hint').hidden=false; $('score-hint').textContent = 'या ब्राउझरमध्ये साठवण उपलब्ध नाही; गुण जतन होऊ शकले नाहीत.';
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
  const pct = Math.floor((count / TOTAL_LESSONS) * 100);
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
  timerStartedAt = 0;
  updateLiveScore();
}

const pronunciation = new Audio();
const recordedGroups = { क: 'ka', ख: 'kha', ग: 'ga', घ: 'gha', छ: 'chha', झ: 'za' };
function playLetter() {
  pronunciation.pause();
  const group = recordedGroups[LETTERS[currentIndex].ch];
  if (!group) return;
  const form = currentForm();
  const ending = { ao: 'oa', ah: 'ah' }[form.id] || form.roman;
  pronunciation.src = '../audio/chaudakhadi/' + group + '/' + group.slice(0, -1) + ending + '.mp3';
  pronunciation.play().catch(() => {});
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
  playLetter();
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
  $('completion-pill').textContent = done ? `पूर्ण ✓ • सरासरी ${formatOne(stats.averageScore)}` : (stats.attempts ? 'पुन्हा गिरवा' : 'नवीन रूप');
  $('completion-pill').classList.toggle('done', done);
  $('prev-button').disabled = lessonPosition(currentIndex, currentFormIndex) === 0;
  renderGrid();
  renderGuide();
  updateProgress();
  updateLiveScore();
}

function clearDrawing(){
  stopPreview();
  strokes=[];currentStroke=null;isDrawing=false;
  drawCtx.clearRect(0,0,W,H);
  latestMetrics=emptyMetrics();metricsDirty=false;
  displayStep(0);startLessonTimer();
}
function measureTrace(){return compareInk(template,strokes)}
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

function currentScoreParts(){
  const possibleMatchPoints = 7 * latestMetrics.quality / 100;
  const speedPoints = timerPoints();
  const smartScore = latestMetrics.accepted ? possibleMatchPoints + speedPoints : 0;
  return {possibleMatchPoints,speedPoints,smartScore};
}

function updateLiveScore(){
  const {possibleMatchPoints, speedPoints, smartScore}=currentScoreParts();
  const m=latestMetrics;
  $('timer-display').textContent=formatClock(elapsedMilliseconds());
  $('live-score').textContent=formatOne(smartScore);
  $('match-score').textContent=formatOne(possibleMatchPoints)+' / ७';
  $('time-score').textContent=formatOne(speedPoints)+' / ३';
  $('match-fill').style.width=m.quality+'%';
  const n=m.progress||0;
  if(!playing&&template.lines&&shown!==n)displayStep(n);
  const msg=m.accepted?'शाब्बास! गुण जतन करण्यासाठी पुढील रूप दाबा.'
   :m.excess?'खूप रेघा झाल्या. पुसून पुन्हा प्रयत्न करा.'
   :!m.hasTrace?'पहिली रेघ काढल्यावर वेळ सुरू होईल.'
   :!m.orderOk?'क्रम किंवा दिशा तपासा. शेवटची रेघ मागे घ्या.'
   :n===template.lines.length?'रेघा ठिपक्यांजवळ काढून पुन्हा प्रयत्न करा.'
   :n>=template.head?'आता शेवटी शिरोरेषा काढा.'
   :'रेघ '+toDevanagariNumber(n+1)+' पूर्ण करा.';
  if($('feedback-message').textContent!==msg)$('feedback-message').textContent=msg;
  $('feedback-message').classList.toggle('success',m.accepted);
  $('next-button').classList.toggle('ready',m.accepted);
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
    const count = ALL_LESSONS.filter((lesson) => Number(profile.characters[LETTERS[lesson.letterIndex].ch]?.forms?.[lesson.formId]?.totalScore || 0) > 0).length;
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
  $('app-shell').inert=false;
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
  if (!activeProfile || isDrawing) return;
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
  $('app-shell').inert=true;
  $('certificate-sheet').scrollTop=0;
  $('close-certificate-button').focus?.();
}

function closeCertificate() {
  $('certificate-overlay').hidden = true;
  $('app-shell').inert=!$('welcome-screen').hidden;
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

let penId=null;
function startDraw(event){
  if(isDrawing||event.button!==0||!activeProfile||!$('certificate-overlay').hidden||!$('welcome-screen').hidden)return;
  event.preventDefault();
  document.activeElement?.blur?.();
  if(playing){stopPreview();displayStep(latestMetrics.progress||0)}
  if(!timerStartedAt)timerStartedAt=performance.now();
  resumeTimerForCorrection();
  penId=event.pointerId;
  try{drawCanvas.setPointerCapture(penId)}catch{}
  isDrawing=true;
  const p=canvasPoint(event);
  currentStroke=[p];strokes.push(currentStroke);
  dot(drawCtx,p,5,teal);metricsDirty=true;
}
function moveDraw(event){
  if(!isDrawing||event.pointerId!==penId)return;
  event.preventDefault();
  const samples=event.getCoalescedEvents?.();
  for(const sample of samples?.length?samples:[event]){
    const p=canvasPoint(sample),last=currentStroke.at(-1);
    if(dist(last,p)<.65)continue;
    pathInk(drawCtx,[last,p],teal,10);
    currentStroke.push(p);metricsDirty=true;
  }
}
function endDraw(event){
  if(!isDrawing||event.pointerId!==penId)return;
  if(event.type==='pointerup')moveDraw(event);
  if(event.type==='pointercancel'){strokes.pop();redrawStrokes()}
  isDrawing=false;currentStroke=null;penId=null;
  refresh();
}
function redrawStrokes(){
  drawCtx.clearRect(0,0,W,H);
  for(const line of strokes){
    if(line.length===1)dot(drawCtx,line[0],5,teal);
    else pathInk(drawCtx,line,teal,10);
  }
  metricsDirty=true;
}
function undoLastStroke(){
  if(!strokes.length||isDrawing)return;
  stopPreview();resumeTimerForCorrection();
  strokes.pop();redrawStrokes();refresh();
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
  pronunciation.pause();
  stopPreview();setLetterPicker(false);
  closeCertificate();
  $('child-name-input').value = '';
  $('welcome-error').textContent = '';
  renderChildPicker();
  $('welcome-screen').hidden = false;
  $('app-shell').inert=true;
}

// Press Enter anywhere in the active lesson (except editable fields or another control) to save and advance.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.repeat || event.isComposing) return;
  if (letterPickerExpanded || !activeProfile || isDrawing || !$('welcome-screen').hidden || !$('certificate-overlay').hidden) return;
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

$('dismiss-picker').addEventListener('click',()=>setLetterPicker(false));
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


function refresh(){
  if(!activeProfile||!$('welcome-screen').hidden||!$('certificate-overlay').hidden)return;
  if(metricsDirty){
    const wasAccepted = latestMetrics.accepted;
    latestMetrics=measureTrace();metricsDirty=false;
    if (!wasAccepted && latestMetrics.accepted) playLetter();
  }
  if(timerStartedAt&&!timerPausedAt&&latestMetrics.accepted&&!isDrawing)timerPausedAt=performance.now();
  updateLiveScore();
}
window.setInterval(()=>{if(metricsDirty||(timerStartedAt&&!timerPausedAt))refresh()},145);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){setLetterPicker(false);closeCertificate()}
});
resizeCanvasBacking();
renderChildPicker();
renderGuide();
updateProgress();
