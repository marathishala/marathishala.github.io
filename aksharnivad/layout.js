// Shared markup for all groups. Inserted before the game starts.
document.body.insertAdjacentHTML("afterbegin", String.raw`
<div id="sky" aria-hidden="true">
<svg width="0" height="0" style="position:absolute"><defs>
<g id="cloud"><path fill="#fffdf3" d="M5 70Q-5 40 33 41C30 2 94-16 108 31Q144 15 152 51Q181 49 180 70Z"/></g>
<g id="air">
<path d="M32 95L40 120H60L68 95" stroke="#794238" fill="none" stroke-width="3"/>
<path d="M36 116H64L61 132Q50 136 39 132Z" fill="#aa552b"/><rect x="34" y="115" width="32" height="6" rx="3" fill="#ffb848"/>
<path fill="currentColor" d="M50 2C-14 2 -10 69 36 105H64C110 69 114 2 50 2"/>
<path fill="#fff4cc" d="M50 2C10 2 12 70 41 105H59C88 70 90 2 50 2"/>
<path fill="currentColor" d="M50 2C33 2 35 65 47 105H53C65 65 67 2 50 2"/>
<path d="M7 56Q50 81 93 56L88 69Q50 90 12 69Z" fill="#ffb129"/>
<path d="M50 2C122 10 105 82 64 105H36Q82 91 78 39Q75 10 50 2" fill="#753052" opacity=".12"/>
<path d="M16 33Q20 21 29 16" stroke="white" opacity=".7" stroke-width="6" fill="none" stroke-linecap="round"/>
</g>
<g id="tree"><path d="M0 0V-38" stroke="#786139" stroke-width="7"/><path d="M0-15C-40-15-14-87 0-87S40-15 0-15" fill="#288c72"/><path d="M0-15Q17-33 0-87C-14-87-40-15 0-15" fill="#58b76b"/></g>
<g id="home"><path fill="#ffefbf" d="M0 0V-41L37-72L74-41V0"/><path d="M-6-40L37-76L80-40" stroke="#e35a36" fill="none" stroke-width="12" stroke-linejoin="round"/><path fill="#945037" d="M28 0V-23Q37-35 46-23V0"/><circle cx="37" cy="-44" r="6" fill="#438e94"/></g>
<g id="sun"><circle r="49" fill="#ffb52e" stroke="#ff9b23" stroke-width="3"/><circle cy="-4" r="45" fill="#ffdc50"/>
<path d="M-33-19Q-26-33-11-35" stroke="#fff9b4" stroke-width="6" fill="none" stroke-linecap="round"/>
<g fill="#4a3030"><ellipse cx="-17" rx="4" ry="6"/><ellipse cx="17" rx="4" ry="6"/><path d="M-11 10Q0 14 11 10C9 29-9 29-11 10"/></g><path fill="#ed6045" d="M-7 20Q0 14 7 20Q0 28-7 20"/><g fill="#ff9160"><ellipse cx="-28" cy="11" rx="8" ry="5"/><ellipse cx="28" cy="11" rx="8" ry="5"/></g></g>
</defs></svg>
<svg class="clouds" viewBox="0 0 1000 550" preserveAspectRatio="none">
<g opacity=".8"><use href="#cloud" x="-35" y="60"/><use href="#cloud" x="897" y="147"/><use href="#cloud" transform="translate(705 46) scale(.5)"/><use href="#cloud" transform="translate(118 286) scale(.65)"/><use href="#cloud" transform="translate(752 310) scale(.83)"/></g>
<path d="M223 110q10-2 16 6q5-10 15-10M268 87q7-1 12 5q4-8 12-8M879 276q10-2 16 6q5-10 15-10" fill="none" stroke="#5498aa" stroke-width="4" stroke-linecap="round"/></svg>
<svg class="balloon left" viewBox="0 0 100 140"><use href="#air"/></svg>
<svg class="balloon right" viewBox="0 0 100 140"><use href="#air"/></svg>
<svg class="land" viewBox="0 0 1200 300" preserveAspectRatio="none">
<path fill="#96d7b3" d="M0 34Q155 35 386 163T830 118Q1000 0 1200 50V300H0"/>
<path fill="#b9df71" d="M0 133Q245 10 570 182Q950 48 1200 129V300H0"/>
<path fill="#93cc61" d="M0 180Q352 93 715 230Q1010 128 1200 155V300H0"/>
<path fill="#ffe292" d="M760 185Q554 210 663 232Q780 260 555 300H721Q827 255 701 229Q610 210 760 185"/>
<path fill="#55b875" d="M0 139Q316 152 530 300H0M1200 124Q862 163 760 300H1200"/>
<path fill="#309c72" d="M0 171Q77 170 115 236Q185 180 265 271Q360 250 402 300H0M1200 195Q1110 157 1050 238Q970 208 926 267Q874 248 831 300H1200"/>
</svg>
<svg class="village" viewBox="0 0 250 130"><use href="#tree" x="32" y="96"/><use href="#tree" transform="translate(70 104) scale(.7)"/><use href="#home" x="90" y="110"/><use href="#tree" x="184" y="115"/></svg>
<svg class="grove" viewBox="0 0 150 130"><use href="#tree" x="30" y="116"/><use href="#tree" transform="translate(77 105) scale(1.2)"/><use href="#tree" transform="translate(116 105) scale(.67)"/></svg>
</div>
<main>
<section id="profile-view">
<img class="school-logo" src="../msalogo-400.jpg" alt="मराठी शाळा ऑस्ट्रिया" onerror="this.hidden=true;this.style.display='none'">
<svg class="mascot" viewBox="-110 -77 220 141" aria-hidden="true">
<path d="M0-57v-12M-29-49l-6-10M29-49l6-10M-49-29l-10-6M49-29l10-6M-57 0h-12M57 0h12" stroke="#ffab22" stroke-width="8" stroke-linecap="round"/>
<use href="#sun"/><use href="#cloud" transform="translate(-105 7) scale(.65)"/><use href="#cloud" transform="translate(18 14) scale(.48)"/></svg>
<h1>आवाज ऐका, <em>पहिले अक्षर ओळखा</em></h1>
<div class="sheet">
<form id="new-profile-form" class="new-profile">
<label for="new-name">तुमचं नाव काय?</label>
<input id="new-name" maxlength="32" autocomplete="name" placeholder="इथे नाव लिहा" required pattern=".*\S.*">
<button class="primary-btn">खेळ सुरू करा <svg viewBox="0 0 24 24" width="21" aria-hidden="true"><path d="M4 12H20M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
</form>
<div id="saved"><b>किंवा नाव ओळखा</b><div id="profile-list"></div></div>
<div class="rules"><strong>कसं खेळायचं?</strong>
<div class="example"><b><em></em><span></span></b> → <b></b></div>
पहिलं अक्षर बदललंय! योग्य अक्षराचा गोळा वर ओढून हलत्या शब्दाला लावा. लवकर उत्तर द्या. वाटेत तारा घेतल्यास आणखी <b class="reward"></b> गुण!</div>
</div>
<a class="policy" href="../privacy.html" target="_blank" rel="noopener">गोपनीयता धोरण</a>
<div class="credits">Design by <a href="https://sagark4.github.io/">Sagar Kale</a> · Implementation by ChatGPT (OpenAI, 2026)<br>© 2026 Marathi Shala Austria</div>
</section>
<section id="game-view" class="hidden">
<header>
<button id="pause" aria-label="खेळ थांबवा आणि मेनू उघडा"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="5" stroke="currentColor" stroke-linecap="round"/></svg></button>
<div class="stats"><span>वेळ</span><strong id="timer-value">००:००</strong></div>
<button id="replay-audio" aria-label="शब्द पुन्हा ऐका"><svg viewBox="0 0 24 24"><path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
<div class="stats"><span>गुण</span><strong id="current-score">०</strong></div>
<div class="stats"><span>सर्वोच्च</span><strong id="best-score">०</strong></div>
<strong id="player-name"></strong>
</header>
<div id="meter"><b id="level-label"></b><div id="round-progress" role="progressbar" aria-label="प्रगती" aria-valuemin="0"><div id="round-progress-fill"></div></div><b id="round-label"></b></div>
<div id="field">
<div id="game-canvas"></div>
<div id="target"><em></em><span></span></div>
<svg id="star" viewBox="0 0 56 56" aria-label="बोनस तारा">
<path d="M28 4L36 19L53 22L41 34L43 51L28 43L13 51L15 34L3 22L20 19Z" fill="#ffdd42" stroke="#f08c16" stroke-linejoin="round" stroke-width="4"/>
<path d="M23 20L28 11" stroke="#ffffd5" stroke-width="4" stroke-linecap="round"/>
<path d="M22 28v3m12-3v3" stroke="#6b3b0d" stroke-width="3" stroke-linecap="round"/>
</svg>
<div id="orb" hidden></div>
<div id="message-line" aria-live="polite"></div>
</div>
<div class="dock">
<div id="hint">योग्य अक्षर शब्दाकडे ओढा ↑</div>
<div class="choice-row">

</div></div>
</section>
</main>
<dialog id="menu">
<h2>आवाज ऐका, पहिले अक्षर ओळखा</h2>
<p id="who"></p>
<p>योग्य गोळा वर ओढा. बोट थोडं हलवलं तरी गोळा पुढे जाईल. माऊस वापरताना गोळा ओळखा आणि माऊस हलवा. कीबोर्डवर १ ते ४ ने गोळा ओळखा आणि बाणांच्या कळांनी हलवा. तारा घेऊन योग्य उत्तर दिल्यास आणखी <b class="reward"></b> गुण मिळतील.</p>
<button class="primary-btn" id="resume">पुढे खेळा</button>
<button class="quiet-btn" id="certificate-open">प्रमाणपत्र</button>
<button class="quiet-btn" id="sound">आवाज बंद करा</button>
<button class="quiet-btn" id="switch-player">खेळाडू बदला</button>
<button class="quiet-btn" id="restart-series">मालिका पुन्हा सुरू करा</button>
</dialog>
  <div class="modal hidden" id="series-modal" role="dialog" aria-modal="true" aria-labelledby="series-modal-title">
    <div class="modal-card">
      <div class="medal" aria-hidden="true">🏅</div>
      <h2 id="series-modal-title">मालिका पूर्ण!</h2>
      <p id="series-modal-copy"></p>
      <div class="modal-grade" id="series-modal-grade"></div>
      <div class="modal-actions">
        <button class="secondary-btn" id="continue-series" type="button">पुढील मालिका सुरू करा</button>
        <button class="quiet-btn" id="series-certificate" type="button">प्रमाणपत्र पहा</button>
      </div>
    </div>
  </div>

  <div class="certificate-overlay hidden" id="certificate-overlay" role="dialog" aria-modal="true" aria-label="विद्यार्थ्याचे प्रमाणपत्र">
    <div class="certificate-wrap">
      <div id="certificate-print">
        <div class="certificate-kicker">मराठी अक्षर ओळख • शिकण्याचा गौरव</div>
        <h2 class="certificate-title">प्रमाणपत्र</h2>
        <img class="school-logo" src="../msalogo-400.jpg" alt="मराठी शाळा ऑस्ट्रिया" onerror="this.hidden=true;this.style.display='none'">
        <p class="certificate-subtitle">आवाज ऐका, पहिले अक्षर ओळखा</p>
        <p>हे प्रमाणपत्र सन्मानपूर्वक प्रदान करण्यात येत आहे</p>
        <div class="certificate-name" id="certificate-student-name">विद्यार्थी</div>
        <p class="certificate-body" id="certificate-description">यांनी मराठी अक्षर ओळखीची मालिका यशस्वीरीत्या पूर्ण केली आहे.</p>
        <div class="certificate-grade" id="certificate-grade">उत्कृष्ट</div>
        <div class="certificate-stats">
          <div class="certificate-stat"><span>मालिका</span><strong id="certificate-level">१</strong></div>
          <div class="certificate-stat"><span>मालिकेतील गुण</span><strong id="certificate-score">०</strong></div>
          <div class="certificate-stat"><span>एकूण गुण</span><strong id="certificate-total-score">०</strong></div>
          <div class="certificate-stat"><span>पूर्ण शब्द</span><strong id="certificate-completed">०</strong></div>
          <div class="certificate-stat"><span>कामगिरी</span><strong id="certificate-percent">०%</strong></div>
        </div>
        <h3 class="certificate-words-title">शब्दनिहाय गुण आणि प्रयत्न (✓ म्हणजे योग्य उत्तर)</h3>
        <div class="certificate-word-list" id="certificate-word-list" aria-label="प्रत्येक शब्दाचे गुण"></div>
        <div class="certificate-date" id="certificate-date"></div>
        <div class="certificate-signature"><span>शिक्षक / मार्गदर्शक</span><span>विद्यार्थ्याची सही</span></div>
      </div>
      <div class="certificate-actions">
        <button class="primary-btn" id="print-certificate" type="button">PDF जतन करा / प्रमाणपत्र छापा</button>
        <button class="quiet-btn" id="close-certificate" type="button">बंद करा</button>
      </div>
    </div>
  </div>
`);
const row = document.querySelector(".choice-row");
for (const [letter, latin] of GROUP) {
  const item = document.createElement("div");
  item.className = "choice-option";
  item.innerHTML = '<button class="choice-card" type="button" aria-pressed="false"><span class="choice-char"></span></button><span class="choice-latin"></span>';
  const button = item.querySelector("button");
  button.dataset.char = letter;
  button.setAttribute("aria-label", letter + ", " + latin + " ओळखा");
  item.querySelector(".choice-char").textContent = letter;
  item.querySelector(".choice-latin").textContent = latin;
  row.append(item);
}
