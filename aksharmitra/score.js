// All distances are in the same 900 x 560 coordinate system as the pad.
function compareInk(model, ink) {
 const step=1.8*model.scale, target=model.points;
 const trace=[],segments=[];
 for(const raw of ink){
   if(!raw.length)continue;
   const part=resample(raw,step);
   segments.push(part);trace.push(...part);
   if(trace.length>target.length*2.35)return {...emptyMetrics(),hasTrace:true,excess:true};
 }
 if(!trace.length)return emptyMetrics();
 const r=Math.max(21,model.scale*10), r2=r*r;
 const near=new Float32Array(trace.length).fill(Infinity);
 let count=0,accuracy=0,progress=0,previous=-1,orderOk=true,miss=-1;
 const fractions=[];
 for(const [index,line] of model.lines.entries()){
   const times=[];
   let hits=0,ordered=0,cursor=previous;
   for(const p of line){
     let best=Infinity,at=-1,next=-1;
     for(let i=0;i<trace.length;i++){
       const dx=p.x-trace[i].x,dy=p.y-trace[i].y,d=dx*dx+dy*dy;
       if(d<near[i])near[i]=d;
       if(d<best){best=d;at=i}
       if(next<0&&i>=cursor&&d<=r2)next=i;
     }
     accuracy+=1/(1+best/105);
     if(best<=r2){hits++;times.push(at)}
     if(next>=0){cursor=next;ordered++}
   }
   count+=hits;
   const fraction=hits/line.length;
   fractions.push(fraction);
   const headline=index>=model.head;
   const minFraction=headline ? .76 : index>=model.markStart ? .64 : .52;
   if(fraction<minFraction&&miss<0)miss=index;
   // Compare central arrival times, ignoring the shared ends of adjacent strokes.
   const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
   const middle=median(times);
   // Compare both orientations within the intended stroke. Points at a
   // junction may be closer to a neighbouring curve, so avoid using them
   // alone to infer direction. The ordered scan also handles split strokes.
   const segment=segments[index];
   let reversed=false;
   if(segment && segment.length>3 && line.length>4){
     let direct=0,reverse=0;
     for(let i=0;i<line.length;i++){
       const k=Math.round(i*(segment.length-1)/(line.length-1));
       direct+=dist(line[i],segment[k]);
       reverse+=dist(line[i],segment[segment.length-1-k]);
     }
     reversed=reverse<direct*.7 && reverse<line.length*r;
   }
   const forward=ordered/line.length;
   if(fraction>=minFraction){
     if(reversed||middle<previous-2||forward<(headline ? .72 : .43))orderOk=false;
     if(headline && times.at(-1)<=times[0])orderOk=false;
     previous=Math.max(previous,middle);
   }
   if(!reversed&&index===progress&&fraction>=minFraction&&forward>=(headline ? .72 : .43))progress++;
 }
 const coverage=count/target.length;
 const precision=near.reduce((n,d)=>n+(d<=r2),0)/trace.length;
 const closeness=near.reduce((n,d)=>n+1/(1+d/105),0)/trace.length;
 const length=trace.length/target.length;
 const economy=Math.exp(-1.7*Math.max(0,length-1.06));
 const accepted=coverage>=.76&&precision>=.72&&length>=.55&&length<=1.85&&miss<0&&orderOk;
 // Both directions matter. Coverage alone rewards scribbling over the shape.
 const quality=100*(.48*accuracy/target.length+.42*closeness+.10*coverage)*economy;
 return {hasTrace:true,accepted,quality,coverage,precision,orderOk,progress,miss,fractions,length};
}
