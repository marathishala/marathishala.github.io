'use strict';
const byId = id => document.getElementById(id);
const student = byId('student'), source = byId('source'), assignment = byId('assignment');
const num = n => n.toLocaleString('mr-IN');
const normalize = name => name.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('mr-IN');
const profiles = byId('profiles'), manualLines = byId('manual-lines');
let customLines=false;
const gamesKey = 'msa.games.profiles.v1';
const childrenKey = 'akshar-mitra:children:v3';
const modelFont = '600 120px "Noto Sans Devanagari", sans-serif';
const measure = document.createElement('canvas').getContext('2d');
const chars = new Intl.Segmenter('mr',{granularity:'grapheme'});
let draft, db, activePen = null, version = 0, custom = '';
const memory = new Map();

function openDatabase() {
  return new Promise((resolve,reject) => {
    const req = indexedDB.open('akshar-mitra:writing',1);
    req.onupgradeneeded = () => {
      const store = req.result.createObjectStore('practice',{keyPath:'id'});
      store.createIndex('student','student');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function transaction(mode, action) {
  return new Promise((resolve,reject) => {
    const tx = db.transaction('practice',mode);
    const req = action(tx.objectStore('practice'));
    tx.oncomplete = () => resolve(req.result);
    tx.onabort = tx.onerror = () => reject(tx.error);
  });
}
function status(text, warning=false) {
  byId('status').textContent = text;
  byId('status').classList.toggle('warn',warning);
}
async function save(invalidate=true) {
  if (!draft) return;
  clearTimeout(scrollSave);
  rememberPosition();
  const current = ++version;
  const preview=byId('preview');
  if (invalidate && !preview.hidden) {
    URL.revokeObjectURL(preview.href);
    preview.hidden=true;
    preview.removeAttribute('href');
  }
  draft.updated = Date.now();
  memory.set(draft.id,draft);
  try {
    await transaction('readwrite',store => store.put(draft));
    if (version===current) status('✓ सराव जतन झाला');
  } catch {
    if (version===current) status('सराव जतन झाला नाही. पान बंद करण्यापूर्वी PDF डाउनलोड करा.',true);
  }
}
// Use the existing game and Aksharmitra name lists. Keep drawings in IndexedDB.
function readList(key) {
  const values = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(values)) throw Error('Invalid profile list');
  return values;
}
function remember(name) {
  for (const key of [gamesKey,childrenKey]) {
    try {
      const list=readList(key);
      if (list.some(p=>normalize(key===gamesKey?p.name:p)===normalize(name))) continue;
      list.push(key===gamesKey?{name,best:{}}:name);
      localStorage.setItem(key,JSON.stringify(list));
    } catch { /* Handwriting can still be saved independently. */ }
  }
}
function refreshNames() {
  const values = new Map();
  try { for (const p of readList(gamesKey)) values.set(normalize(p.name),p.name); } catch {}
  try { for (const n of readList(childrenKey)) values.set(normalize(n),n); } catch {}
  for (const item of memory.values()) values.set(item.student,item.name);
  profiles.replaceChildren(new Option('नवीन खेळाडू',''));
  for (const name of values.values()) profiles.add(new Option(name,name));
  profiles.value=values.get(normalize(student.value)) || '';
  byId('picker').hidden=!values.size;
}
function resetText() {
  const preset=homework.findIndex(item=>item.preselected);
  custom='';
  customLines=false;
  manualLines.checked=Boolean(homework[preset]?.manualLines);
  assignment.value=preset<0?'':String(preset);
  source.readOnly=preset>=0;
  source.value=preset<0?'':homework[preset].text;
}
profiles.onchange = () => {
  student.value=profiles.value;
  resetText();
  savedWork();
  if (!profiles.value) student.focus();
};
async function savedWork() {
  const key = normalize(student.value);
  const saved = byId('saved');
  saved.replaceChildren();
  if (!key) return;
  let records = [];
  if (db) {
    try { records = await transaction('readonly',s=>s.index('student').getAll(key)); }
    catch { saved.textContent = 'जतन केलेला सराव उघडता आला नाही.'; }
  }
  if (key !== normalize(student.value)) return;
  const items = new Map(records.map(r=>[r.id,r]));
  for (const item of memory.values()) if (item.student===key) items.set(item.id,item);
  saved.replaceChildren();
  for (const item of [...items.values()].sort((a,b)=>b.updated-a.updated)) {
    const row = document.createElement('div'), open = document.createElement('button'), remove = document.createElement('button');
    open.type = remove.type = 'button';
    row.className = 'actions';
    open.textContent = 'पुढे सुरू ठेवा · '+(item.label || item.text.slice(0,30))+' · '+lineProgress(item);
    open.onclick = () => start(item);
    remove.textContent = 'हटवा';
    remove.onclick = async () => {
      if (!confirm('हा जतन केलेला सराव कायमचा हटवायचा का?')) return;
      try {
        if (db) await transaction('readwrite',s=>s.delete(item.id));
        memory.delete(item.id);
        row.remove();
      } catch { alert('सराव हटवता आला नाही.'); }
    };
    row.append(open,remove);
    saved.append(row);
  }
  return items;
}

function splitText(text,width,manual=false) {
  if (manual) {
    // Preserve punctuation and long lines. Empty rows separate practice sections.
    const sections=[];
    let rows=[];
    for (const line of text.split(/\r\n?|\n/)) {
      if (line.trim()) rows.push({line,strokes:[]});
      else if (rows.length) {sections.push(rows);rows=[];}
    }
    if (rows.length) sections.push(rows);
    return sections;
  }
  measure.font = modelFont;
  const sentences = [];
  for (const part of text.match(/[^।॥.!?…\n]+[।॥.!?…]*[”’"]*/gu) || []) {
    if (!part.trim()) continue;
    const rows = [];
    let line = '';
    function flush() {
      if (line) rows.push({line,strokes:[]});
      line = '';
    }
    for (const word of part.trim().split(/\s+/)) {
      if (line && (line.split(' ').length>=5 || measure.measureText(line+' '+word).width>width-80)) flush();
      if (line) line += ' ';
      for (const {segment} of chars.segment(word)) {
        if (measure.measureText(line+segment).width>width-80 && /[\p{L}\p{N}]/u.test(segment)) flush();
        line += segment;
      }
    }
    flush();
    sentences.push(rows);
  }
  return sentences;
}

function lineProgress(item) {
  const rows=item.sentences.flat();
  return 'ओळी '+num(rows.filter(r=>r.strokes.length).length)+' / '+num(rows.length);
}
function progress() {
  byId('progress').textContent=draft.name+' · '+lineProgress(draft);
}

// Keep native scrolling on the margin and model rows. The separate thumb
// stays visible even on tablets that hide the system scrollbar.
const paper=byId('paper'), rail=byId('rail'), thumb=byId('thumb');
let scrollSave, drag=null;
function scrollRange() {return Math.max(0,paper.scrollHeight-paper.clientHeight);}
function updateBar(){
  const range=scrollRange(), height=rail.clientHeight;
  const size=Math.min(height,Math.max(48,height*paper.clientHeight/(paper.scrollHeight||1)));
  const fraction=range?Math.min(1,Math.max(0,paper.scrollTop/range)):0;
  thumb.style.height=size+'px';
  thumb.style.transform='translateY('+((height-size)*fraction)+'px)';
  rail.setAttribute('aria-valuenow',Math.round(100*fraction));
  rail.setAttribute('aria-disabled',String(!range));
}
function rememberPosition(){
  // Store the visible row and relative offset, independent of the screen width.
  const rows=byId('sheets').children;
  if(!rows.length || !paper.clientHeight)return;
  const top=paper.getBoundingClientRect().top;
  let i=0;
  while(i+1<rows.length && rows[i+1].getBoundingClientRect().top<=top)i++;
  const rect=rows[i].getBoundingClientRect();
  draft.position={row:i,offset:(top-rect.top)/(rect.height||1)};
}
paper.addEventListener('scroll',()=>{
  updateBar();
  if(!draft)return;
  clearTimeout(scrollSave);
  scrollSave=setTimeout(()=>save(false),400);
},{passive:true});
if(window.ResizeObserver){
  const observer=new ResizeObserver(updateBar);
  observer.observe(paper);
  observer.observe(byId('sheets'));
}else window.addEventListener('resize',updateBar);
function moveThumb(e){
  if(drag?.id!==e.pointerId)return;
  const travel=rail.clientHeight-thumb.offsetHeight;
  if(travel>0)paper.scrollTop=scrollRange()*(e.clientY-rail.getBoundingClientRect().top-drag.offset)/travel;
}
rail.onpointerdown=e=>{
  if(drag||e.button!==0||activePen!==null||!scrollRange())return;
  rail.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,offset:e.target===thumb?e.clientY-thumb.getBoundingClientRect().top:thumb.offsetHeight/2};
  moveThumb(e);
};
rail.onpointermove=moveThumb;
rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=e=>{
  if(drag?.id===e.pointerId)drag=null;
};
rail.onkeydown=e=>{
  const delta={ArrowDown:60,ArrowUp:-60,PageDown:paper.clientHeight*.85,PageUp:-paper.clientHeight*.85,
    Home:-scrollRange(),End:scrollRange()}[e.key];
  if(typeof delta==='number'){e.preventDefault();paper.scrollTop=Math.max(0,Math.min(scrollRange(),paper.scrollTop+delta));}
};
function addLine(row,i,sectionStart) {
  const sheet = document.createElement('div');
  sheet.className = sectionStart?'sheet section-start':'sheet';
  sheet.innerHTML = '<canvas class="model"></canvas><canvas class="ink grid"></canvas>'+
    '<div class="tools"><span></span><button>↶ मागे</button><button>ओळ पुसा</button></div>';
  const [model,ink] = sheet.querySelectorAll('canvas');
  const [undo,clear] = sheet.querySelectorAll('button');
  sheet.style.setProperty('--step', (8000/draft.width)+'cqw');
  const h = 240;
  model.width = ink.width = draft.width;
  model.height = ink.height = h;
  model.setAttribute('aria-label',row.line);
  ink.setAttribute('aria-label','ओळ '+num(i+1)+' लिहा');
  const ctx = model.getContext('2d'), pen = ink.getContext('2d');
  ctx.font = modelFont;
  ctx.fillStyle = navy;
  if (draft.manualLines) {
    // Scale uniformly instead of squeezing long Marathi words horizontally.
    const width=ctx.measureText(row.line).width;
    if (width>draft.width-80) ctx.font=modelFont.replace('120px',(120*(draft.width-80)/width)+'px');
  }
  const m = ctx.measureText(row.line);
  const baseline = (h + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  ctx.fillText(row.line,38,baseline,draft.width-76);
  function paint() {
    pen.clearRect(0,0,ink.width,h);
    for (const stroke of row.strokes) pathInk(pen,stroke,teal,6);
    undo.disabled = clear.disabled = !row.strokes.length;
    sheet.querySelector('span').textContent = (row.strokes.length?'✓ ':'')+'ओळ '+num(i+1);
  }
  function change(clearAll) {
    if (activePen!==null) return;
    if (clearAll) row.strokes=[]; else row.strokes.pop();
    paint();
    progress();
    save();
  }
  undo.onclick = () => change(false);
  clear.onclick = () => change(true);
  function point(e) {
    const r = ink.getBoundingClientRect();
    return {x:Math.round((e.clientX-r.left)*ink.width/r.width),y:Math.round((e.clientY-r.top)*h/r.height)};
  }
  ink.onpointerdown = e => {
    if (activePen!==null || e.button!==0) return;
    activePen=e.pointerId;
    ink.setPointerCapture(activePen);
    row.strokes.push([point(e)]);
    dot(pen,row.strokes.at(-1)[0],3,teal);
  };
  ink.onpointermove = e => {
    if (e.pointerId!==activePen || !ink.hasPointerCapture(activePen)) return;
    const samples=e.getCoalescedEvents?.(), stroke=row.strokes.at(-1);
    for (const sample of samples?.length?samples:[e]) {
      const p=point(sample), last=stroke.at(-1);
      if (last.x===p.x && last.y===p.y) continue;
      pathInk(pen,[last,p],teal,6);
      stroke.push(p);
    }
  };
  ink.onpointerup = ink.onpointercancel = ink.onlostpointercapture = e => {
    if (activePen!==e.pointerId) return;
    if (e.type==='pointerup') ink.onpointermove(e);
    activePen=null;
    paint();
    progress();
    save();
  };
  byId('sheets').append(sheet);
  paint();
}
function render() {
  byId('sheets').replaceChildren();
  document.body.classList.add('writing');
  let i=0, legacyRow=0;
  for(const [section,rows] of draft.sentences.entries()){
    if(section===draft.index)legacyRow=i;
    rows.forEach((row,j)=>addLine(row,i++,draft.manualLines&&section>0&&j===0));
  }
  progress();
  paper.scrollTop=0;
  const position=draft.position||{row:legacyRow,offset:0};
  const sheet=byId('sheets').children[position.row];
  if(sheet && (position.row||position.offset)){
    const rect=sheet.getBoundingClientRect();
    paper.scrollTop=rect.top-paper.getBoundingClientRect().top+rect.height*position.offset;
  }
  updateBar();
  window.scrollTo(0,0);
  save();
}
function start(item) {
  remember(item.name);
  draft=item;
  byId('setup').hidden=true;
  byId('work').hidden=false;
  render();
}
for (const [i,item] of homework.entries()) assignment.add(new Option(item.label,String(i)));
resetText();
assignment.onchange = () => {
  if (!source.readOnly) {custom=source.value;customLines=manualLines.checked;}
  source.readOnly = assignment.value!=='';
  source.value = source.readOnly ? homework[assignment.value].text : custom;
  manualLines.checked=source.readOnly ? Boolean(homework[assignment.value].manualLines) : customLines;
};
student.oninput = () => {
  if (profiles.value) resetText();
  profiles.value='';
  savedWork();
};
const ready = openDatabase().then(connection=>{db=connection;}).catch(()=>{});
ready.then(()=>{refreshNames();savedWork();});
byId('setup').onsubmit = async e => {
  e.preventDefault();
  const name=student.value.trim(), text=source.value.trim(), manual=manualLines.checked;
  if (!name) return student.focus();
  if (!/[\p{L}\p{N}]/u.test(text)) return alert('सरावासाठी मजकूर लिहा.');
  await ready;
  await document.fonts.load(modelFont,'मराठी').catch(()=>{});
  const label=homework[assignment.value]?.label || '';
  const items=await savedWork();
  if (!items) return;
  const existing=[...items.values()].find(r=>r.text===text && r.label===label && Boolean(r.manualLines)===manual);
  if (existing) return start(existing);
  const width=innerWidth<670 ? 960 : 1600;
  start({id:crypto.randomUUID?.() || Date.now().toString(36),student:normalize(name),name,text,label,width,index:0,manualLines:manual,sentences:splitText(text,width,manual)});
};
byId('home').onclick = async () => {
  if (activePen!==null) return;
  await save();
  draft=null;
  resetText();
  document.body.classList.remove('writing');
  byId('work').hidden=true;
  byId('sheets').replaceChildren();
  byId('setup').hidden=false;
  refreshNames();
  savedWork();
  window.scrollTo(0,0);
};
byId('pdf').onclick = async () => {
  if (activePen!==null) return;
  byId('pdf').disabled=true;
  try {
    const preview=byId('preview');
    if (!preview.hidden) URL.revokeObjectURL(preview.href);
    preview.href=await writingPDF(draft);
    preview.hidden=false;
    preview.scrollIntoView({block:'nearest'});
  }
  catch { alert('PDF तयार झाला नाही. कृपया पुन्हा प्रयत्न करा.'); }
  finally { byId('pdf').disabled=false; }
};
setInterval(()=>{if (activePen!==null) save();},1000);
window.addEventListener('pagehide',()=>save(false));
document.addEventListener('visibilitychange',()=>{if (document.hidden) save(false);});
