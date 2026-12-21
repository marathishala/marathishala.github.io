// Run with Node.js from the extracted folder. No network or packages needed.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(__dirname+'/'+file+'.js','utf8');
const app=read('app');
const source=['outlines','paths','score'].map(read).join('\n')+'\n'+app.split('const $ =')[0]+'\n'+app.slice(app.indexOf('function emptyMetrics'),app.indexOf('function toDevanagariNumber'));
const {LETTERS,formsFor,makeLesson,compareInk}=vm.runInThisContext(source+'\n;({LETTERS,formsFor,makeLesson,compareInk})');
let count=0,cases=0;
for(const l of LETTERS)for(const f of formsFor(l)){
 const m=makeLesson(l.ch,f.glyph,f.mark),L=m.lines;
 count++;
 function test(k,ink,want){
   const out=compareInk(m,ink);
   assert.equal(out.accepted,want,f.glyph+' '+k);
   cases++;return out;
 }
 assert.equal((test('exact',L,true).quality*.07).toFixed(1),'7.0',f.glyph);
 assert(m.points.every(({x,y})=>x>50&&x<850&&y>20&&y<540));
 test('no headline',L.slice(0,-1),false);
 test('early headline',[L.at(-1),...L.slice(0,-1)],false);
 test('backwards headline',[...L.slice(0,-1),L.at(-1).slice().reverse()],false);
 const offset=d=>L.map(line=>line.map(p=>({x:p.x+d,y:p.y+d*.6})));
 assert(test('close',offset(4),true).quality>test('offset',offset(10),true).quality);
 test('wobble',L.map(line=>line.map((p,j)=>({x:p.x+12*Math.sin(j/9),y:p.y+10*Math.cos(j/7)}))),true);
 test('scribble',[[{x:350,y:60},{x:500,y:330},{x:284,y:320},{x:566,y:85},{x:423,y:510}]],false);
 test('twice',L.concat(L),false);
 for(let j=0;j<L.length-1;j++){
   const swap=L.slice();swap[j]=L[j+1];swap[j+1]=L[j];
   test('swap '+j,swap,false);
   test('omit '+j,L.filter((_,k)=>k!==j),false);
   if(L[j].length>1)test('reverse '+j,L.map((p,k)=>j===k?p.slice().reverse():p),false);
   assert.equal(test('steps',L.slice(0,j+1),false).progress,j+1);
 }
}
assert.equal(count,519);
console.log(count+' forms, '+cases+' tests passed.');
