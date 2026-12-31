// Coordinates in a 250-unit Noto em. Each array entry is one numbered movement.
// An initial pair is followed by line, quadratic or cubic control points.
// Single points are taps. Headline spans are added separately, always last.
const bodies = {
 क:['102 62 C85 33 21 32 21 76 C21 123 76 121 102 85 L102 4','102 4 L102 148','102 148 L102 85 C137 30 197 66 155 134'],
 ख:['57 4 Q80 68 35 78','35 78 C12 49 15 79 55 111 Q112 163 172 123','152 42 C78 23 82 135 172 88','172 4 L172 148'],
 ग:['41 4 L41 91 Q8 60 41 74','109 4 L109 148'],
 घ:['30 4 Q0 58 74 54','74 54 C-1 48 32 148 116 94','116 4 L116 148'],
 ङ:['110 4 L110 42','110 42 L71 42 C34 42 39 76 63 90 C144 61 146 145 82 141 Q42 141 14 106','140 66'],
 च:['11 49 L96 49','89 49 C7 48 52 157 126 92','126 4 L126 148'],
 छ:['71 40 C10 26 6 86 48 88','48 88 L75 86 C18 80 20 159 99 138 C161 122 173 35 122 36','122 36 Q66 52 129 92','124 4 L124 36'],
 ज:['74 49 C156 112 56 169 17 51','74 49 L153 49','153 4 L153 148'],
 झ:['89 4 L89 42','89 42 L55 42 C11 42 16 75 42 90 C119 63 126 155 31 140','31 140 Q5 122 48 146 L99 168','79 86 Q123 97 157 87','157 4 L157 148'],
 ञ:['53 54 C144 16 127 119 72 111 Q34 111 16 65','112 80 Q139 80 153 73','153 4 L153 148'],
 ट:['83 4 L83 54','83 54 C-8 47 4 175 116 133'],
 ठ:['83 4 L83 54','83 54 C-2 47 5 146 75 141 C143 141 137 57 83 54'],
 ड:['110 4 L110 42','110 42 L76 42 C31 42 36 76 63 90 C144 61 146 145 82 141 Q42 141 14 106'],
 ढ:['86 4 L86 48','86 48 C1 37 -6 143 78 141 C146 139 125 71 87 90 Q56 99 72 139'],
 ण:['30 4 L30 70 C30 118 95 118 95 70 L95 4','148 4 L148 148'],
 त:['30 71 Q4 99 60 145','30 71 Q42 59 63 59 L110 59','110 4 L110 148'],
 थ:['47 42 C8 41 10 0 42 1 Q66 1 72 24','72 24 Q81 67 31 76','31 76 Q64 134 128 86','128 4 L128 148'],
 द:['84 4 L84 45','84 45 C-5 36 6 144 96 121 Q115 115 95 101','95 101 Q86 114 111 158'],
 ध:['61 34 C86 0 32 -14 20 16 Q10 62 68 59','81 58 C14 49 24 154 121 94','121 4 L121 148'],
 न:['37 66 Q48 102 29 87 Q8 66 26 66','26 66 L107 66','107 4 L107 148'],
 प:['30 4 L30 65 Q30 134 110 83','110 4 L110 148'],
 फ:['30 4 L30 65 Q30 134 105 85','105 4 L105 148','105 85 C144 28 199 73 157 134'],
 ब:['90 44 C16 30 8 80 36 101 Q71 125 110 85','110 4 L110 148','43 44 L90 103'],
 भ:['53 43 Q20 41 20 20 C20 -2 72 -19 73 52 L73 101 Q23 69 73 78','73 78 L143 78','143 4 L143 148'],
 म:['41 4 L41 101 Q-6 71 41 78','41 78 L117 78','117 4 L117 148'],
 य:['35 4 Q78 54 21 69','21 69 Q42 135 112 88','112 4 L112 148'],
 र:['65 4 C77 47 58 67 35 76 C16 84 9 65 21 62 C29 60 31 69 35 76 Q50 103 91 145'],
 ल:['45 54 Q-13 65 61 144','45 54 Q77 49 88 88 Q99 46 138 55','138 4 L138 148'],
 व:['86 46 C4 25 3 121 68 111','68 111 Q88 111 106 88','106 4 L106 148'],
 श:['64 48 C10 46 12 0 49 1 Q86 1 85 40','85 40 Q84 88 29 91','29 91 Q9 72 47 91 Q69 108 94 143','138 4 L138 148'],
 ष:['30 4 L30 65 Q30 130 112 91','112 4 L112 148','36 4 L112 101'],
 स:['57 4 C76 47 58 67 35 76 C16 84 9 65 21 62 C29 60 31 69 35 76 Q50 103 88 144','52 74 Q98 83 137 74','137 4 L137 148'],
 ह:['100 4 L100 42','100 42 L58 42 Q6 45 39 89','39 89 C118 58 132 127 87 136','39 89 Q-2 123 65 170'],
 ळ:['96 78 C46 14 0 80 27 113 Q62 148 92 94','96 78 C113 25 169 53 168 86 C166 135 120 135 92 103','139 4 L139 50'],
 क्ष:['54 59 C8 38 24 -7 67 1 C98 5 92 42 54 59','54 59 C-6 89 27 146 89 122 Q104 111 83 106','83 106 Q74 123 106 159','54 59 Q100 78 145 54','145 4 L145 148'],
 ज्ञ:['28 49 C102 70 84 126 43 114','43 114 Q-7 100 43 114 Q70 138 89 148','28 49 L128 49','128 4 L128 148'],
 अ:['41 10 C112 -26 130 54 65 56','81 56 C154 103 63 171 17 58','96 68 Q127 76 159 66','159 4 L159 148'],
 इ:['89 4 L89 42','89 42 L55 42 C11 42 16 75 42 90 C119 63 126 155 31 140','31 140 Q5 122 48 146 L99 168'],
 उ:['87 4 Q145 59 65 67','87 67 C153 113 76 198 16 70'],
 ऋ:['10 55 Q60 26 93 79','93 79 L27 125','105 4 L105 148','105 78 Q195 72 158 48 Q140 45 173 96','173 96 C126 101 142 169 205 142'],
 ए:['30 4 L30 76 C30 124 144 124 102 189','109 4 L109 61 Q109 90 80 92']
};
const kana='223 4 L223 148';
const crescent=x=>[x-43,-69,'C',x-31,-14,x+33,-14,x+43,-69].join(' ');
const accent=x=>[x-64,-62,'Q',x-17,-81,x,-4].join(' ');
const leftAccent=x=>[x-70,-31,'Q',x-25,-47,x-6,-4].join(' ');
Object.assign(bodies,{
 आ:[...bodies.अ,kana], ई:[...bodies.इ,'88 3 Q42 -83 121 -61'],
 ऊ:[...bodies.उ,'112 90 C150 49 199 91 156 144'],
 ऐ:[...bodies.ए,accent(109)], ओ:[...bodies.अ,kana,accent(223)],
 औ:[...bodies.अ,kana,leftAccent(223),accent(223)], 'अं':[...bodies.अ,'158 -43'],
 'अः':[...bodies.अ,'226 41','226 120'], ॲ:[...bodies.अ,crescent(152)], ऑ:[...bodies.अ,kana,crescent(215)]
});

const special = {
 रु:'67 58 C103 42 138 69 105 112',
 रू:'67 59 Q84 61 99 72 M143 98 C84 117 86 48 128 49 Q160 49 182 96',
 हु:'59 170 C121 144 135 218 76 218 Q37 218 12 181',
 हू:'85 214 C20 238 14 164 68 166 Q105 166 133 210'
};
// Evaluate the curves once per lesson. Resample by distance so pointer event
// frequency, sharp corners and slow pen movements don't bias the grade.
function sampleCurve(s,dx=0,dy=0) {
 const a=s.match(/[A-Z]|-?[0-9]+(?:[.][0-9]+)?/g), raw=[];
 const point=()=>({x:Number(a.shift())+dx,y:Number(a.shift())+dy});
 raw.push(point());
 while(a.length){
   const op=a.shift(), p=raw.at(-1),q=point();
   if(op==='L'){raw.push(q);continue}
   const r=point(),end=op==='C'?point():null;
   for(let j=1;j<=60;j++){
     const t=j/60,u=1-t;
     const v=k=>end?u**3*p[k]+3*u*u*t*q[k]+3*u*t*t*r[k]+t**3*end[k]:u*u*p[k]+2*u*t*q[k]+t*t*r[k];
     raw.push({x:v('x'),y:v('y')});
   }
 }
 return resample(raw,1.8);
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function resample(raw,step){
 const result=[raw[0]];
 let remaining=step;
 for(let i=1;i<raw.length;i++){
   const a=raw[i-1],b=raw[i],len=dist(a,b);
   for(;remaining<=len;remaining+=step)result.push({x:a.x+(b.x-a.x)*remaining/len,y:a.y+(b.y-a.y)*remaining/len});
   remaining-=len;
 }
 if(dist(result.at(-1),raw.at(-1))>step*.45)result.push(raw.at(-1));
 return result;
}
function makeLesson(base,glyph,mark){
 const parts=shapes[glyph], [name,x,y]=parts.at(-1);
 const shift=mark==='ि'?x:0;
 const spans=parts.map(([id,a,b])=>{
   const [l,t,r,d]=boxes[id];return [a+l,b+t,a+r,b+d];
 });
 const edge=(fn,i)=>fn(...spans.map(s=>s[i]));
 const left=edge(Math.min,0),top=edge(Math.min,1),right=edge(Math.max,2),bottom=edge(Math.max,3);
 const paths=bodies[base].map(s=>sampleCurve(s,shift));
 const add=(s,a=0,b=0)=>paths.push(sampleCurve(s,a,b));
 if(base==='द' && (mark==='ु'||mark==='ू'))paths[2]=sampleCurve('95 101 Q86 114 108 151');
 const markStart=paths.length;
 if(special[glyph])special[glyph].split(' M').forEach(s=>add(s));
 else if(mark==='ु'||mark==='ू'){
   add(mark==='ु'?'-58 161 C9 136 15 212 -42 208 Q-78 208 -107 170':'-20 204 C-92 228 -92 154 -41 156 Q2 155 29 201',base==='द'?135:x,y);
 }
 if('ाोॉौ'.includes(mark)&&mark)add('33 4 L33 148',x);
 if(mark==='ि'||mark==='ी'){
   const short=mark==='ि',start=short?33:x+33;
   const end=short?boxes[parts[0][0]][2]-9:x+boxes[name][0]+9;
   const stem=start+' 4 L'+start+' 148';
   if(short){
     add(stem);
     add([start,2,'C',start-44,-85,end-47,-90,end,-4].join(' '));
   }else{
     // दीर्घ वेलांटी: trace the same arch clockwise from left to right, then down.
     paths.push(sampleCurve([start,2,'C',start-34,-85,end-(start-end<95?12:43),-90,end+10,-4].join(' ')).reverse());
     add(stem);
   }
 }
 if(mark==='े'||mark==='ै'||mark==='ो'||mark==='ौ'){
   const anchor=x+('ोौ'.includes(mark)?33:-33);
   if(mark==='ै'||mark==='ौ')add(leftAccent(anchor));
   add(accent(anchor));
 }
 if(mark==='ॅ'||mark==='ॉ')add(crescent(x+(mark==='ॅ'?-35:22)));
 if(mark==='ं')add('-32 -43',x,y);
 if(mark==='ः'){add('35 41',x);add('35 120',x)}
 const head=paths.length;
 const from=({अ:131,आ:131,ओ:131,औ:131,ॲ:131,ऑ:131,'अं':131,'अः':131,थ:98,ध:96,भ:102,क्ष:115,श:105})[base]||3;
 const end=({'ॲ':191,'ऑ':256})[base]||boxes[shapes[base][0][0]][2]-3;
 if(shift && from>50)add('3 3 L65 3');
 const to=({'रु':141,'रू':197})[glyph]||shift+end+(['ा','ी','ो','ॉ','ौ'].includes(mark)?65:0);
 add([from+shift,3,'L',to,3].join(' '));
 const scale=Math.min(2.84,452/(bottom-top),740/(right-left));
 const ox=450-scale*(left+right)/2,oy=280-scale*(top+bottom)/2;
 const lines=paths.map(line=>line.map(p=>({x:ox+scale*p.x,y:oy+scale*p.y})));
 return {parts,lines,scale,ox,oy,head,markStart,points:lines.flat(),glyph};
}
