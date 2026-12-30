// Edit these defaults and reload. Only future attempts use the new values.
// Fractions are 0–1. Lower minimums make earning a star easier. The score is separate.
const TRACING = {
  radius: 40,          // Minimum distance tolerance in 900 × 560 canvas units. Larger is easier.
  coverage: .60,       // Portion of the whole guide touched by the pen.
  precision: .58,      // Portion of ink near the guide. Too low lets scribbles through.
  body: .38,           // Minimum coverage of EACH base stroke.
  strokeSupport: .16,  // For partial strokes, fraction needing ink closest to this stroke (avoids crossings).
  mark: .50,           // Minimum coverage of EACH added sign. Dots still require a hit.
  headline: .65,       // Minimum coverage of each शिरोरेषा, written last, left to right.
  minLength: .55,      // Ink length relative to the reference, estimated from samples.
  maxLength: 1.85,     // Reject excessive tracing even if it covers the guide.
  startFraction: .22,  // Follow this much of a stroke to establish its start. Taps alone don't count.
  beforeHeadline: .60, // Minimum fraction of each non-dot stroke drawn before the headline.
  strictOrder: true,   // false allows body order errors. Headline rules always apply.
  techniquePoints: 2,  // A star earns this bonus. Keep this plus timePoints below 10.
  scoringRadius: 28,   // Keep the coverage part of the grade tighter than the pass test.
  distanceScale: 105,  // Squared distance for half credit. Higher gives more accuracy points.
  freeLength: 1.15,    // Allow 15% extra ink before the length penalty starts.
  lengthCost: 1.7,     // Higher penalizes repeated tracing more heavily.
  timePoints: 3,       // Independent of shape and star. Accuracy gets the remaining points out of 10.
  perfectSecondsPerStroke: 1, // Full bonus through this many seconds per guide stroke.
  maxSecondsPerStroke: 4,     // Bonus reaches zero here. Must exceed the full-bonus time.
  timeExponent: 1.3           // 1 = linear decay. Higher values reduce points faster.
};

function speedBonus(seconds, strokes) {
 const {timePoints,perfectSecondsPerStroke:full,maxSecondsPerStroke:end,timeExponent}=TRACING;
 const remaining=(end-seconds/strokes)/(end-full);
 return timePoints*Math.pow(Math.min(1,Math.max(0,remaining)),timeExponent);
}

// All distances are in the same 900 x 560 coordinate system as the pad.
function compareInk(model, ink) {
 const cfg=TRACING;
 const step=1.8*model.scale, target=model.points;
 const trace=[],starts=new Set();
 for(const raw of ink){
   if(!raw.length)continue;
   const part=resample(raw,step);
   starts.add(trace.length);trace.push(...part);
   if(trace.length>target.length*Math.max(2.35,cfg.maxLength))return {...emptyMetrics(),hasTrace:true,excess:true};
 }
 if(!trace.length)return emptyMetrics();
 const r=Math.max(cfg.radius,model.scale*10), r2=r*r;
 const near=new Float32Array(trace.length).fill(Infinity);
 let count=0,accurateHits=0,accuracy=0,progress=0,previous=-1,orderOk=true,orderErrors=0,miss=-1;
 const fractions=[];
 const first=strokeStarts(model,trace,starts,r,step);
 const cutoff=first[model.head]?.at ?? trace.length;
 let ready=true;
 // A crossing can cover most of a short stroke. For partial strokes, require
 // some actual pen samples closer to that stroke than to its neighbours.
 const owner=new Int16Array(trace.length).fill(-1);
 for(const [index,line] of model.lines.entries()){

   let hits=0,early=0;
   for(const p of line){
     let best=Infinity,before=Infinity;
     for(let i=0;i<trace.length;i++){
       const dx=p.x-trace[i].x,dy=p.y-trace[i].y,d=dx*dx+dy*dy;
       if(d<near[i]){near[i]=d;owner[i]=index}
       if(d<best)best=d;
       if(i<cutoff && d<before)before=d;
     }
     accuracy+=1/(1+best/cfg.distanceScale);
     if(best<=r2)hits++;
     if(best<=cfg.scoringRadius**2)accurateHits++;
     if(before<=r2)early++;
   }
   count+=hits;
   const fraction=hits/line.length;
   fractions.push(fraction);
   const headline=index>=model.head;
   const minFraction=headline ? cfg.headline : index>=model.markStart ? cfg.mark : cfg.body;
   let present=fraction>=minFraction;
   // क retraces its stem three times. Its shared vertical alone must not
   // satisfy the right curve. Judge that curve beyond the common stem.
   const ka=/^क(?!्)/.test(model.glyph);
   if(ka && index===2){
     const arc=line.filter(p=>p.x>line[0].x+r);
     if(arc.length)present=present && arc.filter(p=>trace.some(q=>dist(p,q)<=r)).length>=arc.length*cfg.body;
   }
   if(!present&&miss<0)miss=index;
   const start=first[index];
   if(present){
     const wrong=!start || start.reverse || start.at<=previous;
     if(headline){
       if(wrong || !ready)orderOk=false;
     }else{
       if(wrong){
         orderErrors++;
         if(cfg.strictOrder)orderOk=false;
       }
       if(early<line.length*cfg.beforeHeadline || !start || start.at>=cutoff)ready=false;
     }
     if(start)previous=Math.max(previous,start.at);
     if(index===progress && orderOk)progress++;
   }
 }
 const support=new Uint32Array(model.lines.length);
 near.forEach((d,i)=>{if(d<=r2 && owner[i]>=0)support[owner[i]]++});
 for(let i=0;i<model.head;i++){
   const n=model.lines[i].length;
   if(!support[i] || (fractions[i]<.95 && support[i]<Math.ceil(n*cfg.strokeSupport))){
     if(miss<0)miss=i;
     progress=Math.min(progress,i);
   }
 }
 const coverage=count/target.length;
 const precision=near.reduce((n,d)=>n+(d<=r2),0)/trace.length;
 const closeness=near.reduce((n,d)=>n+1/(1+d/cfg.distanceScale),0)/trace.length;
 const length=trace.length/target.length;
 const economy=Math.exp(-cfg.lengthCost*Math.max(0,length-cfg.freeLength));
 const accepted=coverage>=cfg.coverage&&precision>=cfg.precision&&length>=cfg.minLength&&length<=cfg.maxLength&&miss<0&&orderOk;
 // Both directions matter. Coverage alone rewards scribbling over the shape.
 const quality=100*(.48*accuracy/target.length+.42*closeness+.10*accurateHits/target.length)*economy;
 if(accepted)progress=model.lines.length;
 // Explain only clear conflicts. A missing or partially drawn stroke alone
 // is not evidence that the child started in the wrong order.
 let warning='';
 if(!accepted){
   let last=-1;
   for(let j=0;j<first.length;j++){
     const start=first[j];
     if(!start || !start.confident || fractions[j]<.55)continue;
     if(start.reverse){warning='direction';break}
     const skipped=j<model.head && fractions[j]>.85 && fractions.slice(0,j).some((fraction,i)=>
       fraction<.15 && !first[i]?.confident);
     if(start.at<last || skipped){warning=j>=model.head?'headline':'order';break}
     last=start.at;
   }
   if(first[model.head]?.confident && fractions[model.head]>=cfg.headline &&
      !first[model.head].reverse && (!ready || first.slice(0,model.head).some((a,j)=>!a||fractions[j]<cfg.beforeHeadline))){
     warning='headline';
   }
 }
 return {hasTrace:true,warning,accepted,quality,coverage,precision,orderOk,orderErrors,progress,miss,fractions,length};
}

// Match a moving prefix, not a pen-down number. Pen lifts can divide one
// stroke, and going back to complete an earlier line needn't change its start.
function strokeStarts(model, trace, starts, r, step){
 // Remove a small whole-character shift for sequence recognition only.
 // All quality and pass distances above still use the original coordinates.
 function center(points){
   let l=Infinity,t=Infinity,h=-Infinity,b=-Infinity;
   for(const p of points){
     l=Math.min(l,p.x);h=Math.max(h,p.x);t=Math.min(t,p.y);b=Math.max(b,p.y);
   }
   return {x:(l+h)/2,y:(t+b)/2};
 }
 const a=center(trace),b=center(model.points);
 const align=p=>({x:p.x-a.x+b.x,y:p.y-a.y+b.y});
 if(dist(a,b)<=r && dist(align(trace[0]),model.points[0])<dist(trace[0],model.points[0])){
   trace=trace.map(align);
 }
 // Adjacent pen lifts may split a line. Never bridge distant taps as movement.
 const runs=new Uint32Array(trace.length);
 for(let i=1;i<trace.length;i++){
   runs[i]=runs[i-1]+(starts.has(i)&&dist(trace[i],trace[i-1])>r?1:0);
 }
 return model.lines.map((line,index)=>{
   const dot=line.length===1;
   // A short final matra may overlap the headline. Require sustained motion there.
   const fraction=index>=model.head ? Math.max(.55,TRACING.startFraction) : TRACING.startFraction;
   const span=dot?0:Math.min(line.length-1,Math.max(4,Math.ceil((line.length-1)*fraction)));
   let best=Infinity,match;
   for(let i=0;i+span<trace.length;i++){
     if(runs[i]!==runs[i+span] || (dot&&!starts.has(i)))continue;
     const p=trace[i],end=trace[i+span];
     for(let dir=0;dir<=(dot?0:1);dir++){
       const start=dir?line.length-1:0,sign=dir?-1:1;
       const q=line[start],last=line[start+span*sign];
       if((p.x-q.x)**2+(p.y-q.y)**2>r*r*2.25)continue;
       // Require movement in the intended direction, even on a short connector.
       const dx=last.x-q.x,dy=last.y-q.y;
       if((end.x-p.x)*dx+(end.y-p.y)*dy < .28*(dx*dx+dy*dy))continue;
       let cost=0,n=0;
       const stride=Math.max(1,Math.floor(span/8));
       for(let j=0;j<=span;j+=stride){
         const u=trace[i+j],v=line[start+j*sign];
         cost+=(u.x-v.x)**2+(u.y-v.y)**2;
         n++;
       }
       // Prefer an earlier, pen-down start when later touch-ups fit nearly as well.
       let error=Math.sqrt(cost/n)+(starts.has(i)?0:step*2)+(dir?step*2:0);
       // Distinguish shared starts (ज्ञ) and retraced stems (क) by looking
       // farther along the path when available. A lift can end the prefix.
       const later=Math.floor((line.length-1)*.6);
       if(later>span && i+later<trace.length && runs[i]===runs[i+later]){
         const gap=dist(trace[i+later],line[start+sign*later]);
         if(gap>r)error+=step*3;
       }
       if(error<=r && error+step<best){
         best=error;match={at:i,reverse:!!dir,confident:error<=r*.75};
       }
     }
   }
   return match;
 });
}

// "accepted" is the technique star only. Any ink can earn shape and time
// points, even when it misses the star. Always grade the current drawing.
function scoreParts(metrics,seconds,strokeCount){
 const {techniquePoints,timePoints}=TRACING;
 const possibleMatchPoints=(10-techniquePoints-timePoints)*metrics.quality/100;
 const speedPoints=metrics.hasTrace?speedBonus(seconds,strokeCount):0;
 const bonus=metrics.accepted?techniquePoints:0;
 const smartScore=Math.round((possibleMatchPoints+speedPoints+bonus)*10)/10;
 return {possibleMatchPoints,speedPoints,bonus,smartScore};
}
