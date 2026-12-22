"use strict";

    // ---------------------------------------------------------------------------
    // EDITABLE GAME SETTINGS
    // All gameplay tuning values are collected here. Distances are CSS pixels,
    // speeds are pixels per second, times are seconds or milliseconds as labeled.
    // ---------------------------------------------------------------------------
    const CONFIG = {
      storageKey: "marathi-letter-arcade-profiles-v1" + (GROUP[0][1] === "cha" ? "" : "-" + GROUP[0][1]), // Browser-local profile storage key; change only to deliberately start a separate saved-data set.
      audioDirectory: "audio/", // Folder beside each group HTML file containing optional MP3 word recordings.
      audioReplayIntervalMs: 15000, // Automatically replay the current word every 15 seconds; edit to change the reminder interval.

      wordSpeed: 325, // Maximum starting speed in pixels per second on wide screens.
      minSpeed: 105, // Minimum starting speed on narrow phones.
      crossSeconds: 1.85, // Time for one pass, before applying speed limits.
      wordFontSizeDesktop: 38, // Word font in CSS pixels.
      wordFontSizeMobile: 26, // Word font for phones in portrait.
      shortFont: 20, // Short landscape screens.
      mobileSpeedFactor: 1.10, // 10% faster on phones, including landscape.
      starPeriod: 7, // Seconds per full sideways cycle.
      starTravel: 0.26, // Fraction of field width travelled to either side of centre.
      starBob: 0.045, // Vertical movement as a fraction of field height.
      targetY: 100, // Maximum target distance from the top of the field.
      smallRadius: 16, // Ball radius in compact landscape mode.
      projectileRadius: 24, // Travelling ball radius in CSS pixels.
      projectileFontSize: 26, // Travelling letter size. Edit .choice-char for the four stationary options.
      dragThreshold: 5, // Ignore tiny finger movements on taps.
      thumbTravel: 205, // Pixels of upward finger travel to cover the field.
      touchGain: 1.45, // Horizontal ball distance per pixel dragged.
      pointerAccelerationGain: 105, // Spring strength per pixel of distance.
      damping: 17, // Velocity decay per second. Increase for softer stops.
      projectileMaxSpeed: 840, // Maximum ball speed in pixels per second.
      keySpeed: 455, // Keyboard steering speed in pixels per second.
      projectileTrailLength: 10, // Trail sample count.
      speedIncreasePerLevel: 0.14, // Fraction added to word speed with every new series.
      maxSpeedMultiplier: 2.4, // Upper cap for the word-speed multiplier so later series remain playable.
      answerCharacters: GROUP.map(pair => pair[0]), // Four letters from the active group.
      maxFrameDelta: 0.04, // Frame-time clamp in seconds to keep movement stable after a browser pause.
      basePoints: 5, // Base points for a correct word hit in the first series; keeps series scores in the low hundreds.
      basePointsIncreasePerLevel: 1, // Extra base points per completed series.
      maximumSpeedBonus: 5, // Maximum time bonus per word; also used when calculating certificate percentages.
      nextRoundDelayMs: 1050, // Delay after a successful hit before the next word begins, in milliseconds.
      wrongHitDelayMs: 850, // Delay before restarting the same word after a wrong-character hit, in milliseconds.
      timerRefreshMs: 100, // Timer display refresh interval, in milliseconds.
      messageClearMs: 1800, // Duration of feedback messages, in milliseconds.
      starPoints: 2, // Extra points for collecting the star before a correct hit.
      returnDelay: 1.35, // Seconds before an unattended shot near the top drifts back.
      starRadius: 22, // Collectible size in pixels.
      scoreScaleVersion: 2, // Internal score-format version used to convert saved scores from the older 0–200-per-word scale.
      legacyScoreConversion: 0.05, // Multiplier to convert older saved score totals to the new 0–10-per-word scale.
      choiceSfxHz: 520, // Frequency in Hertz for the ball-selection sound.
      hitSfxHz: 720, // First frequency in Hertz for the correct-hit sound.
      hitSfxSecondHz: 960, // Second frequency in Hertz for the correct-hit sound.
      wrongSfxHz: 190, // Frequency in Hertz for the gentle wrong-answer reminder.
      speedBonusTiers: [ // Fast-hit score scale; change both the time limit and points to adjust a tier.
        { maxSeconds: 4, points: 5 }, // Correct hit within 4 seconds: full speed bonus.
        { maxSeconds: 7, points: 4 }, // Correct hit within 7 seconds.
        { maxSeconds: 10, points: 3 }, // Correct hit within 10 seconds.
        { maxSeconds: 14, points: 2 }, // Correct hit within 14 seconds.
        { maxSeconds: 20, points: 1 }, // Correct hit within 20 seconds.
        { maxSeconds: 30, points: 1 }, // Correct hit within 30 seconds.
        { maxSeconds: Infinity, points: 1 } // Longer attempts still earn one point.
      ],
      gradeThresholds: { // Certificate grades are based on earned points divided by the maximum possible points.
        master: 90, // Percent needed for अक्षरसम्राट.
        excellent: 80, // Percent needed for उत्कृष्ट.
        veryGood: 70, // Percent needed for खूप छान.
        goodEffort: 55 // Percent needed for छान प्रयत्न.
      }
    };

    // ---------------------------------------------------------------------------

    // Infer the expected letter and preserve existing IDs from the audio filenames.
    for (const word of WORDS) {
      word.char = Array.from(word.text)[0];
      word.id = word.audio.replace(/\.mp3$/i, "");
    }
    const groupLabel = CONFIG.answerCharacters.slice(0,-1).join(", ") + " आणि " + CONFIG.answerCharacters.at(-1);
    const example = WORDS.filter(w=>w.char===CONFIG.answerCharacters[0]).at(-1) || WORDS[0];
    const initial = getFirstGrapheme(example.text);
    const changed = CONFIG.answerCharacters.filter(c=>c!==example.char).at(-1);
    document.querySelector(".example em").textContent = changed + initial.slice(example.char.length);
    document.querySelector(".example span").textContent = example.text.slice(initial.length);
    document.querySelector(".example b:last-child").textContent = example.text;

    const DEVANAGARI_DIGITS = "०१२३४५६७८९";
    const mrNumber = (value) => String(Math.max(0, Math.floor(value))).replace(/[0-9]/g, digit => DEVANAGARI_DIGITS[Number(digit)]);
    const byId = (id) => document.getElementById(id);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"; // Avoid restoring an old mobile profile-list scroll position after view changes.

    let profiles = loadProfiles();
    let activeProfile = null;
    let currentWord = null; // Original word data; its audio and correct answer remain based on this spelling.
    let currentDisplayWord = null; // On-screen spelling with a random first-consonant replacement.
    let selectedCharacter = null;
    let activeRoundStart = 0;
    let timerInterval = null;
    let audioReplayInterval = null; // Replays the current word audio every CONFIG.audioReplayIntervalMs.
    let messageTimeout = null;
    let roundLocked = false;
    let gameInstance = null;
    let arcadeScene = null;

    let currentAudio = null;
    let audioContext = null;
    let latestCertificateForModal = null;

    function loadProfiles() {
      try {
        const raw = localStorage.getItem(CONFIG.storageKey);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (error) {
        return [];
      }
    }

    function makeEmptyProgress() {
      return {
        level: 1,
        order: shuffle(WORDS.map(word => word.id)),
        index: 0,
        currentScore: 0,
        maxPossible: 0,
        wordScores: [], // One {id, text, points, seconds, attempts} record per correctly answered word in this series.
        wordAttempts: {}, // Number of target contacts for each word in this series, including wrong attempts.
        alteredFirstChars: {}, // Random replacement consonant saved per word so a resumed round keeps the same display.
        scoreScaleVersion: CONFIG.scoreScaleVersion, // Marks this profile as using the current low-score scale.
        seriesScore: 0, // Points earned in the current word series; resets when a new series begins.
        seriesMaxPossible: 0, // Maximum possible points in the current series; used for its certificate grade.
        completedLevels: 0,
        totalWordsCompleted: 0,
        lastCertificate: null
      };
    }

    function normalizeProfile(profile) {
      if (!profile.progress || typeof profile.progress !== "object") profile.progress = makeEmptyProgress();
      const p = profile.progress;
      if (!Number.isFinite(p.level) || p.level < 1) p.level = 1;
      if (!Array.isArray(p.order) || p.order.length !== WORDS.length || p.order.some(id => !WORDS.some(word => word.id === id))) {
        p.order = shuffle(WORDS.map(word => word.id));
        p.index = 0;
      }
      if (!Number.isFinite(p.index) || p.index < 0 || p.index > WORDS.length) p.index = 0;
      if (p.scoreScaleVersion !== CONFIG.scoreScaleVersion) {
        // Profiles saved by the previous build used up to 200 points per word; convert those totals to the new 10-point maximum.
        const factor = CONFIG.legacyScoreConversion;
        p.currentScore = Math.round((Number(p.currentScore) || 0) * factor);
        p.maxPossible = Math.round((Number(p.maxPossible) || 0) * factor);
        profile.bestScore = Math.round((Number(profile.bestScore) || 0) * factor);
        if (Number.isFinite(p.seriesScore)) p.seriesScore = Math.round(p.seriesScore * factor);
        if (Number.isFinite(p.seriesMaxPossible)) p.seriesMaxPossible = Math.round(p.seriesMaxPossible * factor);
        if (p.lastCertificate) {
          p.lastCertificate.score = Math.round((Number(p.lastCertificate.score) || 0) * factor);
          p.lastCertificate.maxScore = Math.round((Number(p.lastCertificate.maxScore) || 0) * factor);
          if (Number.isFinite(p.lastCertificate.totalScore)) p.lastCertificate.totalScore = Math.round(p.lastCertificate.totalScore * factor);
        }
        p.scoreScaleVersion = CONFIG.scoreScaleVersion;
      }
      if (!Number.isFinite(p.currentScore) || p.currentScore < 0) p.currentScore = 0;
      if (!Number.isFinite(p.maxPossible) || p.maxPossible < 0) p.maxPossible = 0;
      // Older profiles only stored a per-series score. Seed the new series fields from that value once.
      if (!Number.isFinite(p.seriesScore) || p.seriesScore < 0) p.seriesScore = p.currentScore;
      if (!Number.isFinite(p.seriesMaxPossible) || p.seriesMaxPossible < 0) p.seriesMaxPossible = p.maxPossible;
      if (!Array.isArray(p.wordScores)) p.wordScores = []; // Older saved profiles gain an empty per-word score list.
      if (!p.wordAttempts || typeof p.wordAttempts !== "object" || Array.isArray(p.wordAttempts)) p.wordAttempts = {}; // Migrate old profiles to per-word attempt counts.
      if (!p.alteredFirstChars || typeof p.alteredFirstChars !== "object" || Array.isArray(p.alteredFirstChars)) p.alteredFirstChars = {}; // Migrate old profiles to stable randomized initial-letter replacements.
      if (!Number.isFinite(p.completedLevels) || p.completedLevels < 0) p.completedLevels = 0;
      if (!Number.isFinite(p.totalWordsCompleted) || p.totalWordsCompleted < 0) p.totalWordsCompleted = 0;
      if (!Number.isFinite(profile.bestScore) || profile.bestScore < 0) profile.bestScore = 0;
      return profile;
    }

    function saveActiveProfile() {
      if (!activeProfile) return;
      activeProfile.updatedAt = new Date().toISOString();
      const index = profiles.findIndex(profile => profile.id === activeProfile.id);
      if (index >= 0) profiles[index] = activeProfile;
      else profiles.push(activeProfile);
      try {
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(profiles));
      } catch (error) {
        showMessage("या ब्राउझरमध्ये जागा उपलब्ध नसल्यामुळे माहिती जतन झाली नाही.", true);
      }
      renderProfileList();
      updateHud();
    }

    function shuffle(items) {
      const result = items.slice();
      for (let index = result.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
      }
      return result;
    }

    function getFirstGrapheme(word) {
      // A Devanagari consonant may be followed by a vowel sign/mark; keep that entire first grapheme together.
      const match = String(word).match(/^.\p{M}*/u);
      return match ? match[0] : Array.from(String(word))[0] || "";
    }

    function getAlteredWord(word, progress) {
      // Pick one of the other three consonant families once per word per series; keep it stable on wrong retries/reloads.
      if (!progress.alteredFirstChars || typeof progress.alteredFirstChars !== "object") progress.alteredFirstChars = {};
      let replacement = progress.alteredFirstChars[word.id];
      if (!CONFIG.answerCharacters.includes(replacement) || replacement === word.char) {
        const allowed = CONFIG.answerCharacters.filter(character => character !== word.char);
        replacement = allowed[Math.floor(Math.random() * allowed.length)];
        progress.alteredFirstChars[word.id] = replacement;
      }
      // Replacing only the base consonant preserves the original चौदाखडी vowel sign (ा, ि, ी, ु, ू, े, ै, ो, ौ, etc.).
      const displayText = replacement + word.text.slice(word.char.length);
      return { text: displayText, initial: getFirstGrapheme(displayText), replacement };
    }

    function renderProfileList() {
      byId("saved").hidden=!profiles.length;
      const list = byId("profile-list");
      list.textContent = "";
      if (!profiles.length) {
        const empty = document.createElement("p");
        empty.className = "empty-note";
        empty.textContent = "अजून विद्यार्थी जतन केलेले नाहीत. नवीन नाव तयार करून सुरुवात करा.";
        list.appendChild(empty);
        return;
      }
      const sorted = profiles.slice().sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
      sorted.forEach(rawProfile => {
        const profile = normalizeProfile(rawProfile);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "profile-option";
        const info = document.createElement("span");
        const name = document.createElement("strong");
        name.textContent = profile.name;
        const detail = document.createElement("small");
        detail.textContent = `मालिका ${mrNumber(profile.progress.level)} · सर्वोच्च गुण ${mrNumber(profile.bestScore)}`;
        info.append(name, detail);
        const arrow = document.createElement("span");
        arrow.className = "profile-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "›";
        button.append(info, arrow);
        button.addEventListener("click", () => enterProfile(profile));
        list.appendChild(button);
      });
    }

    function createProfile(name) {
      const cleanName = name.trim().replace(/\s+/g, " ");
      if (!cleanName) return;
      const existing = profiles.find(profile => profile.name.toLocaleLowerCase() === cleanName.toLocaleLowerCase());
      if (existing) {
        enterProfile(normalizeProfile(existing));
        return;
      }
      const profile = {
        id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `student-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
        name: cleanName,
        bestScore: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        progress: makeEmptyProgress()
      };
      profiles.push(profile);
      activeProfile = profile;
      saveActiveProfile();
      enterProfile(profile);
    }

    // Phaser drives the simulation and draws the trail and sparks. DOM text keeps
    // Marathi marks crisp during resizing and while the web font is loading.
    const star=byId("star");
    const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
    document.querySelectorAll(".reward").forEach(el=>el.textContent=mrNumber(CONFIG.starPoints));
    const field = byId("field"), tile = byId("target"), ball = byId("orb"), menu = byId("menu");
    const clamp = (x,lo,hi) => Math.max(lo,Math.min(x,hi));
    let pausedAt=null, muted=false, contact=null, pending=null, sparks=[], keys=new Set();
    function enterProfile(profile) {
      document.activeElement.blur();
      activeProfile=normalizeProfile(profile);
      byId("profile-view").classList.add("hidden");
      byId("game-view").classList.remove("hidden");
      document.body.classList.add("playing");
      window.scrollTo(0,0);
      byId("player-name").textContent=profile.name;
      byId("who").textContent=profile.name;
      ensureAudioContext();
      if(!gameInstance){
        gameInstance=new Phaser.Game({type:Phaser.CANVAS, transparent:true,
          parent:"game-canvas",width:field.clientWidth,height:field.clientHeight,
          scale:{mode:Phaser.Scale.NONE},input:{mouse:false,touch:false,keyboard:false},
          scene:[LetterArcadeScene],banner:false,audio:{noAudio:true}});
      }
      if(profile.progress.index>=WORDS.length) finishSeries();
      else startCurrentRound(true);
    }
    function switchPlayer(){
      stopTimer();stopAudioReplayLoop();currentAudio?.pause();
      activeProfile=null;pausedAt=null;pending=null;contact=null;keys.clear();
      menu.close();
      document.body.classList.remove("playing");
      byId("game-view").classList.add("hidden");
      byId("profile-view").classList.remove("hidden");
      renderProfileList();
    }
    function pauseGame(){
      if(!activeProfile || pausedAt!==null || !byId("series-modal").classList.contains("hidden"))return;
      pausedAt=performance.now();contact=null;keys.clear();currentAudio?.pause();
      menu.showModal();
    }
    menu.onclose=()=>{
      if(menu.open || pausedAt===null || !byId("certificate-overlay").classList.contains("hidden"))return;
      activeRoundStart+=performance.now()-pausedAt;
      pausedAt=null;
    };
    byId("pause").onclick=pauseGame;
    byId("resume").onclick=()=>menu.close();
    byId("sound").onclick=()=>{
      muted=!muted;
      if(muted)currentAudio?.pause();
      byId("sound").textContent=muted?"आवाज सुरू करा":"आवाज बंद करा";
    };
    document.addEventListener("visibilitychange",()=>{if(document.hidden)pauseGame()});
    const canPlay=()=>activeProfile && arcadeScene && !roundLocked && pausedAt===null && byId("series-modal").classList.contains("hidden");
    const place=(node,x,y)=>node.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';
    const hint=()=>byId("hint").textContent=arcadeScene?.collected?"★ +"+mrNumber(CONFIG.starPoints)+" · आता शब्दाला लावा!":selectedCharacter?"गोळा शब्दाकडे न्या ↑":"योग्य अक्षर शब्दाकडे ओढा ↑";
    function select(button){
      if(!canPlay())return;
      const ch=button?.dataset.char;
      selectedCharacter=ch===selectedCharacter?null:ch;
      updateChoiceButtons(selectedCharacter);hint();
      ball.hidden=!selectedCharacter;
      if(!selectedCharacter)return;
      playChoiceSound();
      ball.textContent=ch;
      ball.style.background=getComputedStyle(button).backgroundColor;
      const b=button.getBoundingClientRect();
      arcadeScene.spawn(b.left+b.width/2-field.getBoundingClientRect().left);
    }
    const surface=byId("game-view");
    surface.addEventListener("pointerdown",e=>{
      if(!canPlay()||!e.isPrimary||e.button!==0||e.target.closest("header"))return;
      const button=e.target.closest(".choice-card");
      const same=button && selectedCharacter===button.dataset.char;
      if(button&&!same)select(button);
      if(!selectedCharacter)return;
      surface.setPointerCapture(e.pointerId);
      contact={id:e.pointerId,x:e.clientX,y:e.clientY,bx:arcadeScene.x,by:arcadeScene.y,same,moved:false};
    });
    surface.addEventListener("pointermove",e=>{
      if(!canPlay()||!selectedCharacter||!e.isPrimary)return;
      const s=arcadeScene;
      if(contact && contact.id===e.pointerId){
        const dx=e.clientX-contact.x,dy=e.clientY-contact.y;
        if(!contact.moved && Math.hypot(dx,dy)<CONFIG.dragThreshold)return;
        contact.moved=true;arcadeScene.armed=true;
        if(e.pointerType!=="mouse"){
          // Relative touch steering. Re-grip anywhere without teleporting the ball.
          s.aim(contact.bx+dx*CONFIG.touchGain,contact.by+dy*Math.max(1,s.h/CONFIG.thumbTravel));
          return;
        }
      }else if(e.pointerType!=="mouse"||!field.contains(e.target))return;
      const rect=field.getBoundingClientRect();
      s.armed=true;s.aim(e.clientX-rect.left,e.clientY-rect.top);
    });
    surface.onpointerup=e=>{
      if(contact?.id!==e.pointerId)return;
      if(!contact.moved&&contact.same)select(null);
      contact=null;
    };
    surface.onpointercancel=()=>contact=null;
    document.querySelectorAll(".choice-card").forEach(b=>b.onclick=e=>{if(!e.detail)select(b)});
    window.addEventListener("keydown",e=>{
      if(e.key==="Escape"&&!byId("certificate-overlay").classList.contains("hidden")){e.preventDefault();closeCertificate();return}
      if(!canPlay())return;
      if(e.key==="Escape"){e.preventDefault();pauseGame()}
      if(/^[1-4]$/.test(e.key)&&!e.repeat)select(document.querySelectorAll(".choice-card")[Number(e.key)-1]);
      if(e.key.startsWith("Arrow")){keys.add(e.key);e.preventDefault()}
    });
    window.onkeyup=e=>keys.delete(e.key);
    window.addEventListener("blur",()=>keys.clear());

    if(!window.Phaser){
      const warning=document.createElement("p");
      warning.textContent="खेळ लोड झाला नाही. इंटरनेट तपासून पान पुन्हा उघडा.";
      byId("new-profile-form").replaceWith(warning);
      throw new Error("Could not load Phaser from jsDelivr");
    }
    class LetterArcadeScene extends Phaser.Scene{
      create(){
        arcadeScene=this;this.g=this.add.graphics();
        if(activeProfile&&currentDisplayWord)this.setWord(currentDisplayWord.text,activeProfile.progress.level,currentDisplayWord.initial);
      }
      setWord(text,level,initial){
        tile.classList.remove("win");
        tile.firstElementChild.textContent=initial;
        tile.lastElementChild.textContent=text.slice(initial.length);
        this.collected=false;this.phase=Math.random()*2*Math.PI;
        star.style.visibility="visible";
        this.level=level;this.dir=Math.random()<.5?-1:1;
        this.resize();this.tx=this.w/2;place(tile,this.tx,this.ty);
        ball.hidden=true;contact=null;this.trail=[];this.g.clear();sparks=[];hint();
      }
      resize(){
        const oldW=this.w,oldH=this.h;
        this.w=field.clientWidth;this.h=field.clientHeight;
        if(!this.w||!this.h)return;
        this.scale.resize(this.w,this.h);
        const mobile=this.w<600 || (matchMedia("(pointer:coarse)").matches && innerHeight<550);
        const short=this.h<230;
        this.r=short?CONFIG.smallRadius:CONFIG.projectileRadius;
        tile.style.fontSize=(short?CONFIG.shortFont:mobile?CONFIG.wordFontSizeMobile:CONFIG.wordFontSizeDesktop)+"px";
        ball.style.cssText+=';width:'+2*this.r+'px;height:'+2*this.r+'px;line-height:'+(2*this.r-4)+'px;font-size:'+(short?CONFIG.smallRadius:CONFIG.projectileFontSize)+'px';
        this.ty=Math.max(tile.offsetHeight/2+3,Math.min(CONFIG.targetY,this.h*.16));
        this.floor=this.h-this.r-6;
        this.travel=Math.max(1,this.w-tile.offsetWidth-12);

        this.sr=Math.min(CONFIG.starRadius,this.h*.09);
        star.style.width=this.sr*2+"px";this.moveStar(0);
        this.speed=(mobile?CONFIG.mobileSpeedFactor:1)*clamp(this.travel/CONFIG.crossSeconds,CONFIG.minSpeed,CONFIG.wordSpeed)*Math.min(CONFIG.maxSpeedMultiplier,1+(this.level-1)*CONFIG.speedIncreasePerLevel);
        if(selectedCharacter&&oldW&&oldH){
          this.x*=this.w/oldW;this.y*=this.h/oldH;
          this.aim(this.ax*this.w/oldW,this.ay*this.h/oldH);
          this.trail=[];
        }
      }
      moveStar(dt){
        if(this.collected)return;
        this.phase+=dt*2*Math.PI/CONFIG.starPeriod;
        // The visible centre is also the collision centre, even after resizing.
        const motion=reducedMotion.matches ? 0.3 : 1;
        this.sx=this.w*(.5+motion*CONFIG.starTravel*Math.sin(this.phase));
        this.sy=this.h*(.54+motion*CONFIG.starBob*Math.sin(2*this.phase));
        place(star,this.sx,this.sy);
      }
      spawn(x){
        this.armed=false;this.idle=0;this.x=x;this.y=this.floor;this.vx=this.vy=0;this.ax=x;this.ay=this.y;this.trail=[];
        place(ball,x,this.y);
      }
      aim(x,y){
        this.idle=0;this.ax=clamp(x,this.r,this.w-this.r);this.ay=clamp(y,this.ty,this.floor);
      }
      update(time,delta){
        if(!activeProfile||pausedAt!==null)return;
        const dt=Math.min(delta/1000,CONFIG.maxFrameDelta);
        if(this.w!==field.clientWidth||this.h!==field.clientHeight)this.resize();
        this.g.clear();
        for(const p of sparks){
          p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=550*dt;
          this.g.fillStyle(p.color,Math.min(1,p.t*3)).fillCircle(p.x,p.y,4);
        }
        sparks=sparks.filter(p=>p.t>0);
        if(pending){
          pending.ms-=dt*1000;
          if(pending.ms<=0){pending=null;if(activeProfile.progress.index>=WORDS.length)finishSeries();else startCurrentRound(true)}
          return;
        }
        if(!canPlay())return;
        this.moveStar(dt);
        const half=tile.offsetWidth/2, edge=half+6;
        this.tx+=this.dir*this.speed*dt;
        if(this.tx<=edge||this.tx>=this.w-edge){
          this.dir=this.tx<=edge?1:-1;this.tx=clamp(this.tx,edge,this.w-edge);
        }
        place(tile,this.tx,this.ty);
        if(!selectedCharacter)return;
        const key=d=>Number(keys.has("Arrow"+d));
        if(keys.size)this.armed=true;
        if(!this.armed)return;
        if(keys.size)this.aim(this.ax+(key("Right")-key("Left"))*dt*CONFIG.keySpeed,this.ay+(key("Down")-key("Up"))*dt*CONFIG.keySpeed);
        this.idle=contact?0:this.idle+dt;
        if(this.idle>CONFIG.returnDelay && this.ay<this.ty+tile.offsetHeight/2+this.r)this.ay=this.floor;
        // Damped spring with bounded velocity. Only pointer or arrow movement changes the destination.
        const gain=CONFIG.pointerAccelerationGain,drag=Math.exp(-CONFIG.damping*dt);
        this.vx=(this.vx+(this.ax-this.x)*gain*dt)*drag;
        this.vy=(this.vy+(this.ay-this.y)*gain*dt)*drag;
        const limit=Math.max(1,Math.hypot(this.vx,this.vy)/CONFIG.projectileMaxSpeed);
        this.vx/=limit;this.vy/=limit;
        this.x=clamp(this.x+this.vx*dt,this.r,this.w-this.r);
        this.y=clamp(this.y+this.vy*dt,this.r,this.floor);
        this.trail.push([this.x,this.y]);
        if(this.trail.length>CONFIG.projectileTrailLength)this.trail.shift();
        this.trail.forEach(([x,y],i)=>this.g.fillStyle(0xffffff,.5).fillCircle(x,y,2+i));
        place(ball,this.x,this.y);
        if(!this.collected && Math.hypot(this.x-this.sx,this.y-this.sy)<=this.r+this.sr){
          this.collected=true;star.style.visibility="hidden";
          playTone(1080,.12,0,.06);
          byId("hint").textContent="★ +"+mrNumber(CONFIG.starPoints)+" · आता शब्दाला लावा!";
        }
        const dx=Math.max(0,Math.abs(this.x-this.tx)-half);
        const dy=Math.max(0,Math.abs(this.y-this.ty)-tile.offsetHeight/2);
        if(Math.hypot(dx,dy)>this.r)return;
        const attempts=activeProfile.progress.wordAttempts;
        attempts[currentWord.id]=(attempts[currentWord.id]||0)+1;
        ball.hidden=true;contact=null;
        if(selectedCharacter===currentWord.char){
          tile.classList.add("win");tile.firstElementChild.textContent="";tile.lastElementChild.textContent=currentWord.text;
          if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
            for(let i=0;i<32;i++)sparks.push({x:this.tx,y:this.ty,vx:Math.random()*480-240,vy:Math.random()*450-260,t:.85,color:[0xff793c,0xffcb29,0x098976,0xffffff][i%4]});
        }
        handleWordHit(selectedCharacter,currentWord.text);
      }
    }
    function startCurrentRound(playAudio) {
      if (!activeProfile) return;
      const progress = activeProfile.progress;
      currentWord = WORDS.find(word => word.id === progress.order[progress.index]) || WORDS[0];
      currentDisplayWord = getAlteredWord(currentWord, progress);
      saveActiveProfile(); // Persist the random replacement so a resumed round shows the same changed first grapheme.
      selectedCharacter = null;
      roundLocked = false;
      activeRoundStart = performance.now();
      updateChoiceButtons(null);
      updateHud();
      showMessage("");
      if (arcadeScene) arcadeScene.setWord(currentDisplayWord.text, progress.level, currentDisplayWord.initial);
      startTimer();
      stopAudioReplayLoop();
      if (playAudio) playWordAudio();
      // Sound is replayed every configured interval; unavailable files remain silent.
      audioReplayInterval = window.setInterval(playWordAudio, CONFIG.audioReplayIntervalMs);
    }

    function startTimer() {
      stopTimer();
      updateTimer();
      timerInterval = window.setInterval(updateTimer, CONFIG.timerRefreshMs);
    }

    function stopTimer() {
      if (timerInterval !== null) {
        window.clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function stopAudioReplayLoop() {
      if (audioReplayInterval !== null) {
        window.clearInterval(audioReplayInterval);
        audioReplayInterval = null;
      }
    }

    function updateTimer() {
      if (pausedAt!==null || !activeRoundStart || !activeProfile || !currentWord) return;
      const elapsed = Math.max(0, (performance.now() - activeRoundStart) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = Math.floor(elapsed % 60);
      byId("timer-value").textContent = `${mrNumber(minutes).padStart(2, "०")}:${mrNumber(seconds).padStart(2, "०")}`;
    }

    function elapsedRoundSeconds() {
      return activeRoundStart ? Math.max(0, (performance.now() - activeRoundStart) / 1000) : 0;
    }

    function playWordAudio() {
      if (!currentWord || pausedAt!==null || muted || !activeProfile) return;
      try {
        if (!currentAudio) currentAudio = new Audio();
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio.src = CONFIG.audioDirectory + currentWord.audio;
        currentAudio.load();
        const playPromise = currentAudio.play();
        if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {});
      } catch (error) {
        // Missing or blocked word audio is intentionally silent; reading the word is enough.
      }
    }

    function ensureAudioContext() {
      if (!audioContext) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        try { audioContext = new AudioContextClass(); } catch (error) { return null; }
      }
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      return audioContext;
    }

    function playTone(frequency, duration, delaySeconds, volume) {
      if(muted)return;
      const context = ensureAudioContext();
      if (!context) return;
      try {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const start = context.currentTime + delaySeconds;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + 0.02);
      } catch (error) {
        // Sound effects are optional and should never interrupt a round.
      }
    }

    function playChoiceSound() {
      playTone(CONFIG.choiceSfxHz, 0.095, 0, 0.075);
    }

    function playHitSound() {
      playTone(CONFIG.hitSfxHz, 0.12, 0, 0.09);
      playTone(CONFIG.hitSfxSecondHz, 0.18, 0.1, 0.075);
      if (navigator.vibrate) navigator.vibrate(35);
    }

    function playWrongSound() {
      playTone(CONFIG.wrongSfxHz, 0.19, 0, 0.06);
    }

    function showMessage(message, isError = false) {
      // Shared feedback line for selections, correct hits, wrong hits, and local-save warnings.
      const line = byId("message-line");
      if (!line) return;
      if (messageTimeout !== null) {
        window.clearTimeout(messageTimeout);
        messageTimeout = null;
      }
      line.textContent = message || "";
      line.classList.toggle("bad", Boolean(isError));
      if (message && !isError) {
        messageTimeout = window.setTimeout(() => {
          line.textContent = "";
          line.classList.remove("bad");
          messageTimeout = null;
        }, CONFIG.messageClearMs);
      }
    }

    function updateChoiceButtons(activeChar) {
      document.querySelectorAll(".choice-card").forEach(button => {
        const selected = button.dataset.char === activeChar;
        button.setAttribute("aria-pressed", selected ? "true" : "false");
      });
    }

    function scoreBonusForTime(seconds) {
      // Return the first matching speed bonus; every correct hit earns at least one bonus point.
      const tier = CONFIG.speedBonusTiers.find(item => seconds <= item.maxSeconds);
      return tier ? tier.points : 1;
    }

    function handleWordHit(hitCharacter, hitWord) {
      if (roundLocked || !activeProfile || !currentWord) return;
      roundLocked = true;
      stopTimer();
      stopAudioReplayLoop();
      if (hitCharacter !== currentWord.char) {
        saveActiveProfile(); // Preserve the wrong attempt before the same word restarts its timer.
        playWrongSound();
        showMessage(`पुन्हा प्रयत्न करा!`, true);
        pending={ms:CONFIG.wrongHitDelayMs};
        return;
      }

      const progress = activeProfile.progress;
      const seconds = elapsedRoundSeconds();
      const base = CONFIG.basePoints + ((progress.level - 1) * CONFIG.basePointsIncreasePerLevel);
      const bonus = scoreBonusForTime(seconds);
      const points = base + bonus + (arcadeScene.collected ? CONFIG.starPoints : 0);
      // Keep session totals cumulative across completed series. Separate per-series totals
      // drive the grade and the word-by-word certificate for this particular series.
      progress.currentScore += points;
      progress.maxPossible += base + CONFIG.maximumSpeedBonus + CONFIG.starPoints;
      progress.seriesScore = (Number(progress.seriesScore) || 0) + points;
      progress.seriesMaxPossible = (Number(progress.seriesMaxPossible) || 0) + base + CONFIG.maximumSpeedBonus + CONFIG.starPoints;
      if (!Array.isArray(progress.wordScores)) progress.wordScores = [];
      const attempts = Number(progress.wordAttempts && progress.wordAttempts[currentWord.id]) || 1;
      progress.wordScores.push({ id: currentWord.id, text: currentWord.text, points, seconds: Math.round(seconds * 10) / 10, attempts });
      progress.index += 1;
      activeProfile.bestScore = Math.max(activeProfile.bestScore, progress.currentScore);
      saveActiveProfile();
      playHitSound();
      showMessage(`छान! +${mrNumber(points)} गुण`);

      pending={ms:CONFIG.nextRoundDelayMs};
    }

    function getGrade(score, maximum) {
      const percentage = maximum > 0 ? Math.min(100,(score / maximum) * 100) : 0;
      if (percentage >= CONFIG.gradeThresholds.master) return { title: "अक्षरसम्राट", medal: "सुवर्ण गौरव", percentage };
      if (percentage >= CONFIG.gradeThresholds.excellent) return { title: "उत्कृष्ट", medal: "रौप्य गौरव", percentage };
      if (percentage >= CONFIG.gradeThresholds.veryGood) return { title: "खूप छान", medal: "कांस्य गौरव", percentage };
      if (percentage >= CONFIG.gradeThresholds.goodEffort) return { title: "छान प्रयत्न", medal: "प्रगती गौरव", percentage };
      return { title: "सराव सुरू ठेवा", medal: "प्रयत्नशील", percentage };
    }

    function finishSeries() {
      stopTimer();
      stopAudioReplayLoop();
      const progress = activeProfile.progress;
      const completedLevel = progress.level;
      const certificate = buildCertificateSnapshot(progress, true);
      const grade = getGrade(certificate.score, certificate.maxScore);
      progress.completedLevels += 1;
      progress.totalWordsCompleted += WORDS.length;
      progress.lastCertificate = certificate;
      progress.level += 1;
      progress.order = shuffle(WORDS.map(word => word.id));
      progress.index = 0;
      // Do not clear currentScore / maxPossible: these are the learner's cumulative session totals.
      progress.seriesScore = 0;
      progress.seriesMaxPossible = 0;
      progress.wordScores = [];
      progress.wordAttempts = {};
      progress.alteredFirstChars = {};
      progress.scoreScaleVersion = CONFIG.scoreScaleVersion;
      saveActiveProfile();
      latestCertificateForModal = certificate;
      byId("series-modal-copy").textContent = `${activeProfile.name}, तुम्ही मालिका ${mrNumber(completedLevel)} मधील सर्व ${mrNumber(WORDS.length)} शब्द पूर्ण केले! या मालिकेचे गुण प्रमाणपत्रात आणि तुमचे एकूण गुण पुढील मालिकेतही कायम राहतील. पुढील मालिकेत शब्द थोडे जलद हलतील आणि प्रत्येक फेरीत जास्त गुण मिळतील.`;
      byId("series-modal-grade").textContent = `${grade.title} · ${mrNumber(certificate.percentage)}%`;
      byId("series-modal").classList.remove("hidden");
      updateHud();
    }

    function updateHud() {
      if (!activeProfile) return;
      const progress = activeProfile.progress;
      byId("current-score").textContent = mrNumber(progress.currentScore);
      byId("best-score").textContent = mrNumber(activeProfile.bestScore);
      byId("level-label").textContent = `मालिका ${mrNumber(progress.level)}`;
      const displayIndex = Math.min(progress.index + 1, WORDS.length);
      byId("round-label").textContent = `शब्द ${mrNumber(displayIndex)} / ${mrNumber(WORDS.length)}`;
      const completed = Math.min(progress.index, WORDS.length);
      const percentage = (completed / WORDS.length) * 100;
      byId("round-progress-fill").style.width = `${percentage}%`;
      byId("round-progress").setAttribute("aria-valuenow", String(completed));
      byId("round-progress").setAttribute("aria-valuemax", String(WORDS.length));
      // The certificate button stays available throughout the series, including before the first answer.
    }

    function buildCertificateSnapshot(progress, isComplete = false) {
      const recorded = new Map((Array.isArray(progress.wordScores) ? progress.wordScores : []).map(item => [item.id, item]));
      const wordScores = WORDS.map(word => {
        const result = recorded.get(word.id);
        const attempts = result && Number.isFinite(result.attempts)
          ? result.attempts
          : Number(progress.wordAttempts && progress.wordAttempts[word.id]) || 0;
        return { id: word.id, text: word.text, points: result ? result.points : 0, attempts, completed: Boolean(result), seconds: result && Number.isFinite(result.seconds) ? result.seconds : null };
      });
      const seriesScore = Number.isFinite(progress.seriesScore) ? progress.seriesScore : progress.currentScore;
      const seriesMaxPossible = Number.isFinite(progress.seriesMaxPossible) ? progress.seriesMaxPossible : progress.maxPossible;
      const grade = getGrade(seriesScore, seriesMaxPossible);
      return {
        level: progress.level,
        score: seriesScore,
        maxScore: seriesMaxPossible,
        totalScore: progress.currentScore,
        percentage: Math.round(grade.percentage),
        grade: grade.title,
        medal: grade.medal,
        completedWords: isComplete ? WORDS.length : Math.min(progress.index, WORDS.length),
        totalWords: WORDS.length,
        wordScores,
        isComplete,
        completedAt: new Date().toISOString()
      };
    }

    function openCertificate(certificate) {
      if (!activeProfile) return;
      const details = certificate || buildCertificateSnapshot(activeProfile.progress, false);
      latestCertificateForModal = details;
      const completed = Math.min(details.completedWords || 0, WORDS.length);
      const total = details.totalWords || WORDS.length;
      byId("certificate-student-name").textContent = activeProfile.name;
      byId("certificate-description").textContent = details.isComplete
        ? `यांनी मालिका ${mrNumber(details.level)} मधील ${groupLabel} या अक्षरांनी सुरू होणारे सर्व ${mrNumber(total)} शब्द ओळखले.`
        : `यांनी मालिका ${mrNumber(details.level)} मध्ये आतापर्यंत ${mrNumber(completed)} / ${mrNumber(total)} शब्द पूर्ण केले आहेत. न केलेल्या शब्दांसाठी ० गुण दाखवले आहेत.`;
      byId("certificate-grade").textContent = details.grade || "सराव सुरू ठेवा";
      byId("certificate-level").textContent = mrNumber(details.level);
      byId("certificate-score").textContent = mrNumber(details.score);
      byId("certificate-total-score").textContent = mrNumber(Number.isFinite(details.totalScore) ? details.totalScore : details.score);
      byId("certificate-completed").textContent = `${mrNumber(completed)} / ${mrNumber(total)}`;
      byId("certificate-percent").textContent = `${mrNumber(details.percentage)}%`;
      const rows = Array.isArray(details.wordScores) ? details.wordScores : WORDS.map(word => ({ id: word.id, text: word.text, points: 0, completed: false }));
      const list = byId("certificate-word-list");
      list.textContent = "";
      rows.forEach(item => {
        const row = document.createElement("div");
        row.className = "certificate-word-row";
        const word = document.createElement("span");
        word.textContent = (item.completed ? "✓ " : "") + (item.text || (WORDS.find(entry => entry.id === item.id) || {}).text || item.id);
        const metrics = document.createElement("strong");
        metrics.className = "certificate-word-meta";
        metrics.textContent = `${mrNumber(item.points || 0)} गुण · ${mrNumber(item.attempts || 0)} प्रयत्न`;
        row.append(word, metrics);
        list.appendChild(row);
      });
      const date = new Date(details.completedAt || Date.now());
      byId("certificate-date").textContent = `तारीख: ${new Intl.DateTimeFormat("mr-IN", { dateStyle: "long" }).format(date)}`;
      if(menu.open)menu.close();
      byId("certificate-overlay").classList.remove("hidden");
      byId("certificate-overlay").scrollTop=0;
      byId("game-view").inert=true;
      byId("series-modal").inert=true;
      byId("close-certificate").focus({preventScroll:true});
    }

    function closeCertificate() {
      byId("game-view").inert=false;
      byId("series-modal").inert=false;
      if(pausedAt!==null&&!menu.open)menu.showModal();
      byId("certificate-overlay").classList.add("hidden");
    }

    function restartCurrentSeries() {
      if (!activeProfile) return;
      const confirmed = window.confirm("चालू मालिकेची प्रगती आणि मालिकेतील गुण शून्य करून नवीन क्रमाने पुन्हा सुरू करायचे का? आतापर्यंतचे एकूण गुण आणि सर्वोच्च गुण कायम राहतील.");
      if (!confirmed) return;
      pending=null;pausedAt=null;menu.close();
      const previous = activeProfile.progress;
      activeProfile.progress = {
        ...previous,
        order: shuffle(WORDS.map(word => word.id)),
        index: 0,
        // Preserve the cumulative session score; only the current-series totals are restarted.
        seriesScore: 0,
        seriesMaxPossible: 0,
        wordScores: [],
        wordAttempts: {},
        alteredFirstChars: {},
        scoreScaleVersion: CONFIG.scoreScaleVersion
      };
      saveActiveProfile();
      byId("series-modal").classList.add("hidden");
      startCurrentRound(true);
    }

    byId("new-profile-form").addEventListener("submit", event => {
      event.preventDefault();
      createProfile(byId("new-name").value);
      byId("new-name").value = "";
    });
    byId("replay-audio").addEventListener("click", playWordAudio);
    byId("switch-player").addEventListener("click", switchPlayer);
    byId("restart-series").addEventListener("click", restartCurrentSeries);
    byId("certificate-open").addEventListener("click", () => openCertificate());
    byId("series-certificate").addEventListener("click", () => openCertificate(latestCertificateForModal));
    byId("close-certificate").addEventListener("click", closeCertificate);
    byId("print-certificate").addEventListener("click", () => window.print());
    byId("continue-series").addEventListener("click", () => {
      byId("series-modal").classList.add("hidden");
      startCurrentRound(true);
    });
    byId("certificate-overlay").addEventListener("click", event => {
      if (event.target === byId("certificate-overlay")) closeCertificate();
    });

    renderProfileList();
