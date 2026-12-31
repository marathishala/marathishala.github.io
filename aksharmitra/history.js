// Drawings have their own append-only store. No changes to v3 localStorage profiles.
// The generated ID is the submission order even when scores repeat or the clock changes.
const drawingHistory = (() => {
  let connection, pending = Promise.resolve(), generation = 0;
  function database() {
    if (!connection) {
      connection = new Promise((resolve, reject) => {
        const open = indexedDB.open('akshar-mitra:drawings', 1);
        open.onupgradeneeded = () => {
          const store = open.result.createObjectStore('attempts', { keyPath: 'id', autoIncrement: true });
          store.createIndex('student', 'student');
        };
        open.onerror = () => reject(open.error);
        open.onblocked = () => reject(new Error('Storage unavailable'));
        open.onsuccess = () => {
          const db = open.result;
          db.onversionchange = () => { db.close(); connection = null; };
          resolve(db);
        };
      }).catch(error => { connection = null; throw error; });
    }
    return connection;
  }

  async function transact(mode, action) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('attempts', mode);
      const request = action(tx.objectStore('attempts'));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  }

  // Compact a stroke to integer canvas coordinates. Keep the end and single taps.
  function pack(line) {
    const xy = [];
    let last;
    for (const p of line) {
      if (last && p !== line.at(-1) && Math.hypot(p.x-last.x,p.y-last.y)<3) continue;
      xy.push(Math.round(p.x), Math.round(p.y));
      last = p;
    }
    return new Int16Array(xy);
  }

  function save(student, glyph, number, date, score, strokes, star) {
    if (!strokes.some(s => s.length)) return; // A blank skip remains just a score.
    const entry = {student, glyph, number, date, score, star, ink: strokes.filter(s => s.length).map(pack)};
    pending = pending.then(() => transact('readwrite', store => store.add(entry))).catch(() => {
      $('drawing-warning').hidden = false;
    });
  }

  function element(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  }

  function thumbnail(entry) {
    const card = element('figure','');
    if(entry.star)card.className='starred';
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 900 560');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',entry.glyph+' · प्रयत्न '+toDevanagariNumber(entry.number));
    const path = document.createElementNS(ns,'path');
    path.setAttribute('d',entry.ink.map(xy => {
      const start = 'M'+xy[0]+' '+xy[1];
      return start+(xy.length===2 ? 'l0 0' : 'L'+xy.subarray(2).join(' '));
    }).join(' '));
    svg.append(path);
    const caption = element('figcaption','');
    const dt = new Date(entry.date);
    const when = element('time',dt.toLocaleDateString('mr-IN',{day:'numeric',month:'short',year:'numeric'}));
    when.dateTime = entry.date;
    caption.append(element('strong','प्रयत्न '+toDevanagariNumber(entry.number)+' · '+formatOne(entry.score)+'/१०'+(entry.star?' ★':'')),when);
    card.append(svg, caption);
    return card;
  }

  // Filter available handwriting, never the independent lifetime statistics.
  let portfolio=[], groups=new Map(), unavailable=false;
  function filter(){
    const limit=Number($('sample-filter').value);
    const fragment=document.createDocumentFragment();
    let count=0;
    for(const {glyph,stats} of portfolio){
      const samples=groups.get(glyph)||[];
      if(!stats.attempts&&!samples.length)continue;
      count++;
      const section=element('section','');
      const heading=element('h4','');
      const stars=stats.ratedAttempts?toDevanagariNumber(stats.stars):'—';
      const average=stats.attempts?formatOne(stats.averageScore):'—';
      heading.append(element('strong',glyph),
        element('span','प्रयत्न '+toDevanagariNumber(stats.attempts)),
        element('span','सरासरी '+average),
        element('span','★ '+stars));
      section.append(heading);
      const missing=stats.attempts-samples.length;
      if(!unavailable&&missing>0){
        section.append(element('p',toDevanagariNumber(missing)+' प्रयत्नांसाठी नमुने उपलब्ध नाहीत.'));
      }
      if(samples.length){
        const grid=element('div','');
        // Number the positive samples before filtering so the latest keeps its number.
        const first=limit?Math.max(0,samples.length-limit):0;
        for(let i=first;i<samples.length;i++){
          grid.append(thumbnail({...samples[i],number:Math.max(0,missing)+i+1}));
        }
        section.append(grid);
      }
      fragment.append(section);
    }
    const target=$('drawing-list');
    target.replaceChildren();
    target.append(fragment);
    const selection=limit===1?'शेवटचा नमुना':limit===3?'शेवटचे ३ नमुने':'सर्व नमुने';
    $('drawing-status').textContent=!count?'अजून कोणत्याही प्रयत्नाला गुण मिळालेले नाहीत.':unavailable?
      'नमुने उघडता आले नाहीत. जतन केलेले गुण खाली दिले आहेत.':
      'प्रत्येक रूपाचे हस्ताक्षर • '+selection+' · फक्त गुण मिळालेले प्रयत्न मोजले आहेत.';
    $('legacy-note').hidden=!portfolio.some(({stats})=>stats.ratedAttempts<stats.attempts);
  }

  async function show(student,forms) {
    const token=++generation;
    portfolio=forms;
    groups=new Map();
    unavailable=false;
    $('sample-filter').value='0';
    $('sample-filter').disabled=true;
    $('drawing-list').replaceChildren();
    $('drawing-status').textContent='हस्ताक्षराचे नमुने उघडत आहोत…';
    $('print-certificate-button').disabled=true;
    try {
      await pending;
      const records=await transact('readonly',store=>store.index('student').getAll(student));
      if(token!==generation)return;
      for(const entry of records){
        if(!(entry.score>0))continue;
        if(!groups.has(entry.glyph))groups.set(entry.glyph,[]);
        groups.get(entry.glyph).push(entry);
      }
    } catch {
      if(token!==generation)return;
      unavailable=true;
    }
    filter();
    $('sample-filter').disabled=!groups.size;
    $('print-certificate-button').disabled=false;
  }

  function close(){
    generation++;
    groups.clear();
    portfolio=[];
    $('drawing-list').replaceChildren();
    $('print-certificate-button').disabled=false;
  }
  return {save,show,filter,close};
})();
