'use strict';
const byId = id => document.getElementById(id);
const paper = byId('paper'), ink = byId('ink');
const bg = paper.getContext('2d', {willReadFrequently:true}), pen = ink.getContext('2d');
const segmenter = new Intl.Segmenter('mr', {granularity:'grapheme'});
const chars = text => Array.from(segmenter.segment(text), item => item.segment);
const num = n => n.toLocaleString('mr-IN');
const font = '700 124px "Noto Sans Devanagari", sans-serif';
const width = text => bg.measureText(text).width;
let lines, index, history, strokes, pointer, targets, mask, points, frame;

function wrap(text, limit) {
  const rows = [];
  const sentences = text.match(/[^।॥.!?…\n]+[।॥.!?…]*/gu) || [];
  for (const sentence of sentences) {
    if (!sentence.trim()) continue;
    const words = sentence.trim().split(/\s+/);
    let line = '';
    function flush() {
      if (line) rows.push({line, sentence:sentence.trim()});
      line = '';
    }
    for (const word of words) {
      if (line && (line.split(' ').length >= 3 || width(line+' '+word) > limit)) flush();
      if (line) line += ' ';
      for (const ch of chars(word)) {
        if (width(line+ch) > limit && /[\p{L}\p{N}]/u.test(ch)) flush();
        line += ch;
      }
    }
    flush();
  }
  return rows;
}

// Thin the shaped text mask to its centre lines (Zhang-Suen).
// Shaping a whole line preserves conjuncts, matras and the shared headline.
function centreLines(bitmap, w) {
  const pixels = bitmap.slice(), offsets = [-w,1-w,1,1+w,w,w-1,-1,-1-w];
  let active = [];
  for (let i=0; i<pixels.length; i++) if (pixels[i]) active.push(i);
  let changed;
  do {
    changed = false;
    for (const phase of [0,1]) {
      const remove = [];
      for (const i of active) {
        let count = 0, starts = 0, last = pixels[i-w-1];
        for (const offset of offsets) {
          const bit = pixels[i+offset];
          count += bit;
          if (!last && bit) starts++;
          last = bit;
        }
        if (count < 2 || count > 6 || starts !== 1) continue;
        const n=pixels[i-w], e=pixels[i+1], s=pixels[i+w], l=pixels[i-1];
        if (phase ? n*l*(e+s) : e*s*(n+l)) continue;
        remove.push(i);
      }
      if (remove.length) {
        changed = true;
        for (const i of remove) pixels[i] = 0;
        active = active.filter(i => pixels[i]);
      }
    }
  } while (changed);
  return active;
}

function showLine() {
  const {line,sentence} = lines[index];
  byId('prompt').textContent = sentence;
  byId('progress').textContent = 'ओळ ' + num(index+1) + ' / ' + num(lines.length);
  byId('next').textContent = index+1 === lines.length ? 'पूर्ण करा' : 'पुढील ओळ →';
  bg.font = font;
  const m = bg.measureText(line);
  const w = Math.ceil(Math.max(m.width,m.actualBoundingBoxRight)+Math.max(0,m.actualBoundingBoxLeft)+60);
  const h = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + 70);
  paper.width = ink.width = w;
  paper.height = ink.height = h;
  byId('pad').style.maxWidth = w+'px';
  bg.font = font;
  const x = 30 + Math.max(0,m.actualBoundingBoxLeft), y = 35+m.actualBoundingBoxAscent;
  bg.fillText(line,x,y);
  const rgba = bg.getImageData(0,0,w,h).data;
  mask = Uint8Array.from({length:w*h}, (_,i) => Number(rgba[i*4+3] >= 128));
  bg.clearRect(0,0,w,h);
  bg.lineJoin = 'round';
  bg.strokeStyle = '#b57648';
  bg.lineWidth = 3;
  bg.strokeText(line,x,y);
  bg.fillStyle = '#fffaf3';
  bg.fillText(line,x,y);

  // Approximate character boundaries by shaped advances, never by code units.
  targets = [];
  let prefix = '';
  byId('points').replaceChildren();
  for (const ch of chars(line)) {
    prefix += ch;
    if (!/[\p{L}\p{N}]/u.test(ch)) continue;
    const label = document.createElement('span');
    byId('points').append(label);
    targets.push({ch, end:x+width(prefix), dots:[], label});
  }
  const spacing = new Uint8Array(w*h);
  for (const i of centreLines(mask,w)) {
    if (spacing[i]) continue;
    const px=i%w, py=Math.floor(i/w);
    const group = targets.find(t => px < t.end) || targets.at(-1);
    // Punctuation remains visible but carries no points.
    if (!group || px > group.end+3) continue;
    group.dots.push({x:px,y:py});
    dot(bg,{x:px,y:py},1.7,'#96572c');
    for (let dy=-7; dy<=7; dy++) {
      const dx=Math.floor(Math.sqrt(49-dy*dy));
      spacing.fill(1,i+dy*w-dx,i+dy*w+dx+1);
    }
  }
  pointer = null;
  strokes = [];
  redraw();
}

function scoreLine() {
  frame = 0;
  // Compare both coverage and precision, without imposing stroke order.
  const trace = strokes.flatMap(stroke => resample(stroke,3));
  let inside = 0;
  for (const p of trace) {
    if (p.x>=0 && p.x<ink.width && p.y>=0 && p.y<ink.height &&
        mask[Math.floor(p.y)*ink.width+Math.floor(p.x)]) inside++;
  }
  const precision = inside / Math.max(1,trace.length);
  points = 0;
  for (const t of targets) {
    const hits = t.dots.filter(d => trace.some(p => (p.x-d.x)**2+(p.y-d.y)**2 <= 100)).length;
    const value = Math.round(10*Math.min(1,hits/Math.max(1,t.dots.length)/.9)*Math.sqrt(precision));
    t.label.textContent = t.ch+' · '+num(value);
    t.label.classList.toggle('good',value>=7);
    points += value;
  }
  byId('score').textContent = 'गुण '+num(points)+' / '+num(targets.length*10);
  byId('next').disabled = !trace.length;
  byId('finish').disabled = !trace.length && !history.length;
  byId('undo').disabled = byId('clear').disabled = !trace.length;
}
function redraw() {
  cancelAnimationFrame(frame);
  pen.clearRect(0,0,ink.width,ink.height);
  for (const stroke of strokes) pathInk(pen,stroke,teal,5);
  scoreLine();
}
function point(e) {
  const r = ink.getBoundingClientRect();
  return {x:(e.clientX-r.left)*ink.width/r.width, y:(e.clientY-r.top)*ink.height/r.height};
}
ink.onpointerdown = e => {
  if (pointer !== null || e.button !== 0) return;
  pointer = e.pointerId;
  ink.setPointerCapture(pointer);
  strokes.push([point(e)]);
  dot(pen,strokes.at(-1)[0],2.5,teal);
};
ink.onpointermove = e => {
  if (pointer !== e.pointerId) return;
  const stroke = strokes.at(-1);
  const samples = e.getCoalescedEvents?.();
  for (const event of samples?.length ? samples : [e]) {
    const p = point(event), last = stroke.at(-1);
    if (dist(last,p)<.7) continue;
    pathInk(pen,[last,p],teal,5);
    stroke.push(p);
  }
  if (!frame) frame = requestAnimationFrame(scoreLine);
};
ink.onpointerup = ink.onpointercancel = ink.onlostpointercapture = e => {
  if (pointer !== e.pointerId) return;
  if (e.type==='pointerup') ink.onpointermove(e);
  if (e.type==='pointercancel') strokes.pop();
  pointer = null;
  redraw();
};
byId('undo').onclick = () => { if (pointer===null) { strokes.pop(); redraw(); } };
byId('clear').onclick = () => { if (pointer===null) { strokes=[]; redraw(); } };

function display(id) {
  for (const view of ['setup','work','result']) byId(view).hidden = view !== id;
  window.scrollTo(0,0);
}
function snapshot() {
  return {text:lines[index].line, image:ink.toDataURL(), points, max:10*targets.length};
}
function certificate() {
  if (pointer!==null) return;
  const records = strokes.length ? [...history,snapshot()] : history;
  const examples = byId('examples');
  examples.replaceChildren();
  let total=0, maximum=0;
  for (const item of records) {
    total += item.points;
    maximum += item.max;
    const figure = document.createElement('figure'), caption = document.createElement('figcaption');
    caption.textContent = item.text+'  ·  '+num(item.points)+' / '+num(item.max);
    const sample = new Image();
    sample.src = item.image;
    sample.alt = 'हस्ताक्षर';
    figure.append(caption,sample);
    examples.append(figure);
  }
  byId('who').textContent = byId('student').value.trim();
  byId('date').textContent = new Date().toLocaleString('mr-IN',{dateStyle:'long',timeStyle:'short'});
  byId('total').textContent = 'गुण '+num(total)+' / '+num(maximum)+' · सराव केलेल्या ओळी '+num(records.length)+' / '+num(lines.length);
  display('result');
}
byId('finish').onclick = certificate;
byId('next').onclick = () => {
  if (pointer!==null) return;
  if (index+1===lines.length) return certificate();
  history.push(snapshot());
  index++;
  showLine();
};
byId('back').onclick = () => display('work');
byId('print').onclick = () => window.print();
byId('restart').onclick = () => display('setup');
byId('edit').onclick = () => {
  if ((!history.length && !strokes.length) || confirm('आताचा सराव पुसून मजकूर बदलायचा का?')) display('setup');
};
byId('setup').onsubmit = async e => {
  e.preventDefault();
  const text = byId('source').value.trim();
  if (!byId('student').value.trim()) return byId('student').focus();
  if (!/[\p{L}\p{N}]/u.test(text)) return alert('सरावासाठी मजकूर लिहा.');
  await document.fonts.load(font,'मराठी').catch(()=>{});
  bg.font = font;
  lines = wrap(text,Math.min(1040,Math.max(360,innerWidth*1.35))).filter(row=>/[\p{L}\p{N}]/u.test(row.line));
  index=0;
  history=[];
  display('work');
  showLine();
};
