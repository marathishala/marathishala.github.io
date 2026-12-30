// Run with Node.js from the extracted folder. No network or packages needed.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(__dirname+'/'+file+'.js','utf8');
const app=read('app');
const source=['outlines','paths','score'].map(read).join('\n')+'\n'+app.split('const $ =')[0]+'\n'+app.slice(app.indexOf('function emptyMetrics'),app.indexOf('function toDevanagariNumber'));
const {LETTERS,formsFor,makeLesson,compareInk,speedBonus,scoreParts}=vm.runInThisContext(source+'\n;({LETTERS,formsFor,makeLesson,compareInk,speedBonus,scoreParts})');
let count=0,cases=0;
for(const l of LETTERS)for(const f of formsFor(l)){
 const m=makeLesson(l.ch,f.glyph,f.mark),L=m.lines;
 count++;
 assert.equal(speedBonus(L.length,L.length),3);
 assert.equal(speedBonus(4*L.length,L.length),0);
 assert.equal(speedBonus(5*L.length,L.length),0);
 assert(Math.abs(speedBonus(2.5*L.length,L.length)-3*.5**1.3)<1e-8);
 if(f.mark==='ी'||f.mark==='ि'){
   const stem=m.markStart+(f.mark==='ी'?1:0);
   assert(L[stem].every(p=>p.x===L[stem][0].x));
   assert(L[stem].at(-1).y>L[stem][0].y);
 }
 function test(k,ink,want){
   const out=compareInk(m,ink);
   assert.equal(out.accepted,want,f.glyph+' '+k);
   cases++;return out;
 }
 const exact=test('exact',L,true);
 assert.equal(scoreParts(exact,0,L.length).smartScore,10);
 assert.equal(scoreParts(exact,L.length*4,L.length).smartScore,7);
 assert.equal(scoreParts(compareInk(m,[]),0,L.length).smartScore,0);
 assert(m.points.every(({x,y})=>x>50&&x<850&&y>20&&y<540));
 test('no headline',L.slice(0,-1),false);
 test('early headline',[L.at(-1),...L.slice(0,-1)],false);
 const reverseHead=test('backwards headline',[...L.slice(0,-1),L.at(-1).slice().reverse()],false);
 const reversedScore=scoreParts(reverseHead,0,L.length);
 assert.equal(reversedScore.bonus,0);
 assert(reversedScore.smartScore>=7.9 && reversedScore.smartScore<=8);
 assert.equal(reverseHead.warning,'direction',f.glyph);
 const offset=d=>L.map(line=>line.map(p=>({x:p.x+d,y:p.y+d*.6})));
 assert(test('close',offset(4),true).quality>test('offset',offset(10),true).quality);
 const beginner=test('offset beginner',offset(18),true);
 assert(test('drift',offset(31),true).quality<beginner.quality);
 test('touch up after headline',[...L,L[0].slice(-6)],true);
 if(m.markStart>=2){
   const cut=Math.ceil(L[0].length*.30);
   test('return',[L[0].slice(0,cut),L[1],L[0].slice(cut-1),...L.slice(2)],true);
   test('tap then swap',[[L[0][0]],L[1],L[0],...L.slice(2)],false);
 }
 test('pen lifts',L.flatMap(line=>line.length<10?[line]:[line.slice(0,line.length/2),line.slice(Math.floor(line.length/2))]),true);
 test('wobble',L.map(line=>line.map((p,j)=>({x:p.x+12*Math.sin(j/9),y:p.y+10*Math.cos(j/7)}))),true);
 test('scribble',[[{x:350,y:60},{x:500,y:330},{x:284,y:320},{x:566,y:85},{x:423,y:510}]],false);
 test('twice',L.concat(L),false);
 for(let j=0;j<L.length-1;j++){
   const swap=L.slice();swap[j]=L[j+1];swap[j+1]=L[j];
   test('swap '+j,swap,false);
   test('omit '+j,L.filter((_,k)=>k!==j),false);
   if(L[j].length>1)test('reverse '+j,L.map((p,k)=>j===k?p.slice().reverse():p),false);
   const prefix=test('steps',L.slice(0,j+1),false);
   assert.equal(prefix.progress,j+1);
   assert.equal(prefix.warning,'',f.glyph+' false warning at '+j);
 }
}
assert.equal(count,519);
console.log(count+' forms, '+cases+' tests passed.');
