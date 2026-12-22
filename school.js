'use strict';
const School = (() => {
  const byId = id => document.getElementById(id);
  const root = document.body.dataset.root || '';
  const title = document.body.dataset.game;
  // Keep the original filename as the score key when a game moves folders.
  const game = location.pathname.split('/').pop();
  const key = 'msa.games.profiles.v1';
  const digits = n => n.toLocaleString('mr-IN', {useGrouping:false});
  const instructions = {
    swar: 'स्वर ऐका आणि योग्य पर्याय निवडा. तिन्ही टप्पे पूर्ण करा!',
    letters: 'आवाज ऐका आणि योग्य अक्षर निवडा.',
    color: 'रंगाचं नाव ऐका आणि तो रंग निवडा.',
    avayav: 'बाण कुठे दाखवतोय? नाव ऐका आणि योग्य अवयव निवडा.',
    words: 'एकाच गटातले चार शब्द निवडा आणि गट जुळवा.'
  };
  byId('startScreen').innerHTML = `
    <a class="back" href="${root}index.html">← सर्व खेळ</a>
    <form class="panel" autocomplete="off">
      <img id="logo" src="${root}msalogo-400.jpg" alt="मराठी शाळा ऑस्ट्रिया" width="400" height="267">
      <h1>${title}</h1>
      <p>${instructions[document.body.className]}</p>
      <div id="saved" hidden>
        <label for="profiles">जतन केलेली नावे</label>
        <div class="row"><select id="profiles"></select>
        <button id="remove" type="button" disabled>हटवा</button></div>
      </div>
      <label for="playerName">तुमचं नाव</label>
      <input id="playerName" type="text" maxlength="64" required placeholder="इथे नाव लिहा" dir="auto">
      <div id="nameError" role="alert" hidden>कृपया तुमचं नाव लिहा!</div>
      <p id="storageNote">तुमचं नाव आणि सर्वोच्च गुण या ब्राउझरमध्ये आपोआप जतन होतात.</p>
      <div id="warning" role="alert"></div>
      <button class="primary">खेळ सुरू करा →</button>
      <a class="privacy" href="${root}privacy.html" target="_blank" rel="noopener">गोपनीयता धोरण</a>
    </form>`;
  const wrapper = document.querySelector('.page-wrapper');
  wrapper.insertAdjacentHTML('afterbegin',`<nav><a href="${root}index.html">← सर्व खेळ</a><bdi id="student"></bdi><a href="">खेळाडू बदला</a></nav>`);
  const input = byId('playerName'), select = byId('profiles');
  let name, storageAvailable = true;
  function unavailable() {
    storageAvailable = false;
    byId('storageNote').hidden = true;
    byId('warning').textContent = 'या ब्राउझरमध्ये माहिती जतन करता येत नाही. तुम्ही खेळू शकता.';
    if (name) byId('student').textContent = name + ' · गुण जतन झाले नाहीत';
  }
  function read() {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(data)) throw Error('Invalid profiles');
    return data;
  }
  function refresh() {
    try {
      const profiles = read();
      select.replaceChildren(new Option('नवीन खेळाडू', ''));
      for (const p of profiles) select.add(new Option(p.name + ' · सर्वोच्च ' + digits(p.best[game] || 0), p.name));
      byId('saved').hidden = !profiles.length;
      byId('remove').disabled = true;
    } catch { unavailable(); }
  }
  refresh();
  select.onchange = () => {
    input.value = select.value;
    byId('nameError').hidden = true;
    byId('remove').disabled = !select.value;
  };
  input.oninput = () => {
    select.value = '';
    byId('remove').disabled = true;
    byId('nameError').hidden = true;
  };
  byId('remove').onclick = () => {
    if (!confirm(select.value + ' हे नाव आणि सर्व खेळांतील सर्वोच्च गुण हटवायचे का?')) return;
    try {
      localStorage.setItem(key,JSON.stringify(read().filter(p => p.name !== select.value)));
      refresh();
      select.onchange();
    } catch { unavailable(); }
  };
  byId('startScreen').querySelector('form').onsubmit = e => {
    e.preventDefault();
    if (!input.value.trim()) {
      byId('nameError').hidden = false;
      input.focus();
      return;
    }
    startGame(begin(input.value.trim()));
    window.scrollTo(0,0);
  };
  function begin(value) {
    name = value;
    byId('student').textContent = name;
    if (!storageAvailable) { unavailable(); return 0; }
    try {
      const profiles = read();
      const p = profiles.find(p => p.name === name);
      if (p) return p.best[game] || 0;
      profiles.push({name,best:{}});
      localStorage.setItem(key,JSON.stringify(profiles));
    } catch { unavailable(); }
    return 0;
  }
  function record(score) {
    if (!storageAvailable || !score) return;
    try {
      const profiles = read();
      const p = profiles.find(p => p.name === name);
      if (!p || (p.best[game] || 0) >= score) return;
      p.best[game] = score;
      localStorage.setItem(key,JSON.stringify(profiles));
    } catch { unavailable(); }
  }
  function award(score, round='') {
    const date = new Date().toLocaleString('mr-IN',{dateStyle:'long',timeStyle:'short'});
    const caption = [title,round,digits(score)+' गुण'].filter(Boolean).join('  ।  ');
    const button = byId('pdf');
    button.onclick = async () => {
      button.disabled = true;
      try {
        await document.fonts.ready;
        await byId('logo').decode().catch(()=>{});
        const link = document.createElement('a');
        link.download = 'MSA-' + game.replace('.html','') + '.pdf';
        link.href = URL.createObjectURL(certificate(name, caption, date, byId('logo')));
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      } catch {
        alert('प्रमाणपत्र तयार झालं नाही. कृपया पुन्हा प्रयत्न करा.');
      } finally { button.disabled = false; }
    };
  }
  function finish(score) {
    award(score);
    wrapper.style.display = 'none';
    byId('result').textContent = name + ' · ' + title + ' · ' + digits(score) + ' गुण';
    byId('certificateScreen').style.display = 'grid';
    byId('pdf').focus();
    window.scrollTo(0,0);
  }
  return {record, finish, award};
})();

// Browser text shaping keeps Marathi conjuncts and vowel signs together in the PDF.
function certificate(name, caption, date, logo) {
  const canvas = document.createElement('canvas');
  canvas.width = 2526;
  canvas.height = 1785;
  const ctx = canvas.getContext('2d');
  ctx.scale(3,3);
  const rust = '#a73b06', ink = '#432614', gold = '#de851b';
  ctx.fillStyle = '#fffaed';
  ctx.fillRect(0,0,842,595);
  for (const [inset,width,color] of [[15,5,rust],[24,1,gold],[31,1,gold]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.strokeRect(inset,inset,842-2*inset,595-2*inset);
  }
  function star(x,y,r) {
    ctx.fillStyle=gold;
    ctx.beginPath();
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5, d=i%2?r*.48:r;
      ctx.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d);
    }
    ctx.fill();
  }
  for(const x of [44,798]) for(const y of [44,551]) star(x,y,16);
  function line(text,y,size,color=ink,weight=700) {
    ctx.fillStyle=color;
    ctx.textAlign='center';
    ctx.font=weight+' '+size+'px "Noto Sans Devanagari", sans-serif';
    const width=ctx.measureText(text).width;
    if(width>698) ctx.font=weight+' '+size*698/width+'px "Noto Sans Devanagari", sans-serif';
    ctx.fillText(text,421,y,700);
  }
  if(logo.naturalWidth) ctx.drawImage(logo,328,47,186,124);
  else line('मराठी शाळा ऑस्ट्रिया',125,28);
  line('गुणवत्ता प्रमाणपत्र',235,42,rust);
  line('हे प्रमाणपत्र प्रदान करण्यात येत आहे',279,17,ink,400);
  line(name,352,48);
  ctx.fillStyle=gold;
  ctx.fillRect(177,371,488,1);
  line(caption,417,24,rust);
  line('खूप छान खेळलात!',456,20);
  star(382,491,12); star(421,488,19); star(460,491,12);
  line(date,539,15,ink,400);
  try {
    return pdfFromCanvas(canvas);
  } catch (error) {
    // Some browsers treat sibling file:// images as cross-origin.
    if (error.name === 'SecurityError' && logo.naturalWidth) {
      return certificate(name, caption, date, {});
    }
    throw error;
  }
}

// Single landscape A4 page with a JPEG stream. Offsets count bytes, including the image.
function pdfFromCanvas(canvas) {
  const image = Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]), c=>c.charCodeAt(0));
  const parts=[], offsets=[0];
  let length=0;
  function write(data) { parts.push(data); length+=data.length; }
  function object(content) {
    offsets.push(length);
    write((offsets.length-1)+' 0 obj\n'+content+'\nendobj\n');
  }
  write('%PDF-1.4\n');
  object('<< /Type /Catalog /Pages 2 0 R >>');
  object('<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
  object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im 5 0 R >> >> /Contents 4 0 R >>');
  const paint='q 842 0 0 595 0 0 cm /Im Do Q';
  object('<< /Length '+paint.length+' >>\nstream\n'+paint+'\nendstream');
  offsets.push(length);
  write(`5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n`);
  write(image);
  write('\nendstream\nendobj\n');
  const start=length;
  write('xref\n0 6\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1)) write(String(offset).padStart(10,'0')+' 00000 n \n');
  write('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}
