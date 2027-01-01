const mini=document.getElementById('sequence')?.getContext('2d');
const teal='#005b55',navy='#43291e',accentInk='#aa3300';
let previewFrame=0,shown=-1,playing=false;
function silhouette(c,model,color){
 c.save();c.translate(model.ox,model.oy);c.scale(model.scale,model.scale);
 c.fillStyle=color;
 for(const [id,x,y] of model.parts){
   c.save();c.translate(x,150+y);c.scale(.25,-.25);
   c.fill(new Path2D(outlines[id]));c.restore();
 }
 // The schoolbook क joins the left curve to the stem across Noto's small gap.
 if(/^क(?!्)/.test(model.glyph)){
   c.restore();
   pathInk(c,model.lines[0].slice(0,17),color,18*model.scale);
   return;
 }
 c.restore();
}
function dot(c,p,r,color){
 c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
}
function pathInk(c,line,color,width,dash=[]){
 if(line.length===1){dot(c,line[0],width*1.6,color);return}
 c.beginPath();c.lineCap='round';c.lineJoin='round';c.lineWidth=width;c.strokeStyle=color;
 c.setLineDash(dash);c.moveTo(line[0].x,line[0].y);
 for(let i=1;i<line.length;i++)c.lineTo(line[i].x,line[i].y);
 c.stroke();c.setLineDash([]);
}
function direction(c,line,color,size,ratio=.61){
 if(line.length<6)return;
 const i=Math.floor(line.length*ratio),a=line[i-2],b=line[Math.min(i+2,line.length-1)];
 c.save();c.translate(line[i].x,line[i].y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));
 pathInk(c,[{x:-size*.55,y:-size*.68},{x:size*.38,y:0},{x:-size*.55,y:size*.68}],color,size*.36);
 c.restore();
}
function numbered(c,lines,active){
 const placed=[];
 lines.forEach((line,i)=>{
   const p=line[0],color=i===active?accentInk:navy;
   let best=p,cost=Infinity;
   for(let r=0;r<=108;r+=12)for(let k=0;k<16;k++){
     const x=p.x+r*Math.cos(k*Math.PI/8),y=p.y+r*Math.sin(k*Math.PI/8),q={x,y};
     if(y<34||y>526||x<125||x>775||placed.some(v=>dist(v,q)<66))continue;
     let penalty=r;
     for(const l of lines){
       if(l!==line && dist(l[0],q)<59)penalty+=130;
       if(l.length>=6&&dist(l[Math.floor(l.length*.61)],q)<45)penalty+=95;
     }
     if(penalty<cost){best=q;cost=penalty}
   }
   placed.push(best);
   if(dist(best,p)>31){pathInk(c,[p,best],color,4);dot(c,p,6,color)}
   dot(c,best,32,'#fff');dot(c,best,28,color);
   c.textAlign='center';c.textBaseline='middle';c.font='bold 38px sans-serif';c.fillStyle='white';c.fillText(String(i+1),best.x,best.y+2);
 });
}
function displayStep(index){
 const lines=template.lines;
 mini.clearRect(0,0,900,560);
 silhouette(mini,template,'#f6cfaa');
 guideCtx.clearRect(0,0,W,H);
 silhouette(guideCtx,template,'#ffe3c8');
 lines.forEach((line,i)=>{
   const selected=index===i;
   const color=selected?accentInk:navy;
   pathInk(mini,line,color,selected?10:5,selected?[]:[7,12]);
   const loop=i===0 && /^[रस]/.test(template.glyph);
   direction(mini,line,color,21,loop ? .25 : .61);
   if(loop)direction(mini,line,color,21,.82);
   pathInk(guideCtx,line,selected?accentInk:'#885e44',selected?5:3,[2,11]);
   if(selected && i===2 && /^क(?!्)/.test(template.glyph))direction(guideCtx,line,accentInk,14,.14);
   if(selected){dot(guideCtx,line[0],10,accentInk);direction(guideCtx,line,accentInk,14,loop ? .25 : .61)}
   if(selected && loop)direction(guideCtx,line,accentInk,14,.82);
 });
 numbered(mini,lines,index);

 const n=toDevanagariNumber;
 $('stage').textContent=index===lines.length?'पूर्ण ✓':n(index+1)+' / '+n(lines.length);
 $('board-instruction').textContent=index===lines.length?'सगळ्या रेघा झाल्या':index>=template.head?'शिरोरेषा डावीकडून उजवीकडे काढा':lines[index].length===1?'ठिपका द्या':'केशरी ठिपक्यापासून बाणाच्या दिशेने गिरवा';
 shown=index;
}
const autoplaySpeed=2.25; // Lesson starts always use this speed, independent of the slider.
const replaySpeed=document.getElementById('replay-speed');
replaySpeed?.addEventListener('input',()=>{
 $('speed-label').textContent=toDevanagariNumber(Number(replaySpeed.value))+'×';
});
function setPreviewState(active){
 playing=active;
 drawCanvas.setAttribute('aria-disabled',String(active));
 drawCanvas.style.cursor=active?'wait':'';
 for(const id of ['play','clear-button','undo-button'])$(id).disabled=active;
 $('play').textContent=active?'क्रम पाहा…':'▶ क्रम पाहा';
}
function stopPreview(){
 cancelAnimationFrame(previewFrame);
 setPreviewState(false);
}
function renderGuide(){
 stopPreview();
 const form=currentForm();
 template=makeLesson(LETTERS[currentIndex].ch,form.glyph,form.mark);
 displayStep(0);
}
function replay(automatic=false){
 if(playing||isDrawing)return;
 shown=-1;
 setPreviewState(true);
 updateLiveScore();
 let i=0,last=performance.now(),elapsed=0;
 function frame(now){
   // Accumulate time at the current rate so dragging the slider never rewinds a stroke.
   const rate=automatic?autoplaySpeed:Number(replaySpeed.value);
   elapsed+=Math.max(0,now-last)*rate;
   last=now;
   const line=template.lines[i],f=elapsed/(530+line.length*6);
   if(shown!==i||f<.04)displayStep(i);
   const prefix=line.slice(0,Math.max(1,Math.ceil(f*line.length)));
   pathInk(guideCtx,prefix,teal,10);
   dot(guideCtx,prefix.at(-1),7,teal);
   if(f>1.28){i++;elapsed=0}
   if(i<template.lines.length)previewFrame=requestAnimationFrame(frame);
   else {stopPreview();displayStep(latestMetrics.progress||0);updateLiveScore()}
 }
 previewFrame=requestAnimationFrame(frame);
}
document.getElementById('play')?.addEventListener('click',()=>replay());
