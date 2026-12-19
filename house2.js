// 꽉꿍 동거하우스 — 집 전체 복셀 + 방 클릭 확대 + 꾸미기 아이템
(function(){
const P={
 eye:'#4a4048',wallL:'#f2e3d6',wallR:'#f7ebdf',base:'#e3cdbb',wallCut:'#d8c2b0',
 floorA:'#c5b09d',floorB:'#bea795',seam:'#a68f7e',tileA:'#f6ece2',tileB:'#e8d6c8',btileA:'#f4ede6',btileB:'#dcd6ec',
 sky1:'#f6c8a8',sky2:'#c8b8ec',frame:'#fbf3ea',curtain:'#cbb8ea',curtain2:'#9fc1ea',rail:'#a68f80',
 wood:'#a48c7a',woodD:'#977963',woodL:'#d6c7b7',white:'#fbf3ea',white2:'#ede0d3',metal:'#cdc1ba',metalD:'#9a8a84',
 lav:'#b9a7e6',lavL:'#d8c4ec',lavD:'#9a86d8',sky:'#9fc1ea',skyL:'#c9dcf3',skyD:'#7fa6dc',
 cream:'#f6e6d6',pink:'#f3b0a6',yellow:'#ffcf6e',orange:'#e7a868',green1:'#8fae7c',green2:'#a3c08e',green3:'#7d9e6c',pot:'#d98f6b',potD:'#b9744f',
 bear:'#7d5a43',bearL:'#b98f72',duck:'#ffcf6e',beak:'#f29a62',screen:'#f6d8b8',screenD:'#5f5868',black:'#5f5868',
 books:['#b9a7e6','#9fc1ea','#e7a868','#93b48a','#d98f8f','#7f8db0','#c79ad6','#f0c27a','#8fb0d8','#e3b48c'],
 shadow:'#6b4f6e',light:'#ffd9a8'
};
const ROOMS=[
 {id:'bed',name:'침실',x0:0,x1:71,y0:0,y1:63},
 {id:'study',name:'공부방',x0:73,x1:132,y0:0,y1:63},
 {id:'bath',name:'욕실',x0:134,x1:177,y0:0,y1:63},
 {id:'living',name:'거실',x0:0,x1:91,y0:65,y1:140},
 {id:'kitchen',name:'주방',x0:93,x1:177,y0:65,y1:140},
];
const W=178,D=141,H=48;
function hex(c){c=c.replace('#','');return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];}
function rnd(x,y,z){let n=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return n-Math.floor(n);}
const V=new Map();const K=(x,y,z)=>(x+2)*1e6+(y+2)*1e3+z;
const meta=new Map(); // wall flags
function S(x,y,z,c,j=3,w=0){if(REC){REC.set(c,(REC.get(c)||0)+1);return;}if(REMAP&&REMAP[c])c=REMAP[c];const [r,g,b]=hex(c);const k=(rnd(x,y,z)-.5)*j;V.set(K(x,y,z),[x,y,z,r+k,g+k,b+k,w,r,g,b,j]);}
function B(x0,y0,z0,x1,y1,z1,c,j,w){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)S(x,y,z,c,j,w);}
function X(x0,y0,z0,x1,y1,z1){if(REC)return;for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)V.delete(K(x,y,z));}
const F=new Map();let FALL=[];const KF=(x,y,z)=>(x+4)*4e6+(y+4)*2e3+z;
function T(x,y,z,c,j=2){if(REC){REC.set(c,(REC.get(c)||0)+.125);return;}if(REMAP&&REMAP[c])c=REMAP[c];const [r,g,b]=hex(c);const k=(rnd(x*.5,y*.5,z*.5+.25)-.5)*j;F.set(KF(x,y,z),[x,y,z,r+k,g+k,b+k,c]);}
function TB(x0,y0,z0,x1,y1,z1,c,j){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)T(x,y,z,c,j);}
function TX(x0,y0,z0,x1,y1,z1){if(REC)return;for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)F.delete(KF(x,y,z));}

// ── 가구 컬러 (A · 꽉꿍 파스텔) ──
const COLORS=[['기본',null],['라벤더','#b9a7e6'],['하늘','#9fc1ea'],['라일락','#cdb4db'],['민트','#a8d5c2'],['버터','#f2d48f'],['피치','#f4b9a0'],['로즈','#e8a9b4'],['세이지','#a9bf9a'],['크림','#efe3d0'],['코코아','#a48c7a']];
function rgb2hsl(c){const [r,g,b]=hex(c).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6;}return [h,s,l];}
function hsl2hex(h,s,l){const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))));};return '#'+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,'0')).join('');}
function toneOf(tc,c){const [h,s,l]=rgb2hsl(tc),L=rgb2hsl(c)[2];const C=s*(1-Math.abs(2*l-1));return hsl2hex(h,Math.min(1,C/Math.max(.05,1-Math.abs(2*L-1))),L);}
let REMAP=null,REC=null;const MCACHE={};
function mainColors(it,lv){const k=it.id+':'+lv;if(MCACHE[k])return MCACHE[k];
 if(it.mc){const m=typeof it.mc==='function'?it.mc(lv):it.mc;if(m)return MCACHE[k]=m;}
 REC=new Map();it.draw(room(it.room),lv,{});const rec=REC;REC=null;
 const arr=[...rec.entries()].sort((a,b)=>b[1]-a[1]);if(!arr.length)return MCACHE[k]=[];
 const top=rgb2hsl(arr[0][0]),grey=top[1]<.16;
 const fam=arr.filter(([c])=>{const [h,s,l]=rgb2hsl(c);if(c===P.eye||c===P.black||c==='#5f5868')return false;if(grey)return s<.2&&Math.abs(l-top[2])<.16;const dh=Math.min(Math.abs(h-top[0]),1-Math.abs(h-top[0]));return s>=.12&&dh<.07;}).map(e=>e[0]);
 return MCACHE[k]=fam;}
function remapFor(it,lv,ci){if(!ci||!COLORS[ci]||!COLORS[ci][1])return null;const m={};for(const c of mainColors(it,lv))m[c]=toneOf(COLORS[ci][1],c);return m;}
// 방 기준 좌표 헬퍼
function RB(x0,y0,z0,x1,y1,z1,c,j,soft){B(x0,y0,z0,x1,y1,z1,c,j);if(!soft)return;for(const [a,b] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]])X(a,b,z0,a,b,z1);
 if(soft===true&&z1>z0){for(let x=x0;x<=x1;x++){X(x,y0,z1,x,y0,z1);X(x,y1,z1,x,y1,z1);}for(let y=y0;y<=y1;y++){X(x0,y,z1,x0,y,z1);X(x1,y,z1,x1,y,z1);}}}
function room(id){const r=ROOMS.find(q=>q.id===id);const X2=r.x0*2,Y2=r.y0*2;return {t:(a,b2,c,col,j)=>T(X2+a,Y2+b2,c,col,j??0),tb:(a,b2,c,d,e,f2,col,j)=>TB(X2+a,Y2+b2,c,X2+d,Y2+e,f2,col,j??0),tx:(a,b2,c,d,e,f2)=>TX(X2+a,Y2+b2,c,X2+d,Y2+e,f2),rb:(a,b2,c,d,e,f2,col,j,soft)=>RB(r.x0+a,r.y0+b2,c,r.x0+d,r.y0+e,f2,col,j,soft),b:(a,b2,c,d,e,f,col,j)=>B(r.x0+a,r.y0+b2,c,r.x0+d,r.y0+e,f,col,j),s:(a,b2,c,col,j)=>S(r.x0+a,r.y0+b2,c,col,j??0),x:(a,b2,c,d,e,f)=>X(r.x0+a,r.y0+b2,c,r.x0+d,r.y0+e,f),r};}

// 공통 소품
function plant(f,x,y,big){const ph=big?9:6,n=big?5:4;f.rb(x,y,1,x+n,y+n,ph,P.pot,2,'c');f.b(x,y,ph,x+n,y+n,ph,P.potD,0);for(const [a,b] of [[x,y],[x+n,y],[x,y+n],[x+n,y+n]])f.x(a,b,ph,a,b,ph);f.b(x+1,y+1,ph,x+n-1,y+n-1,ph,'#7a5844',4);
 const cx=x+n/2|0,cy=y+n/2|0,blobs=big?[[0,0,ph+10,4.4],[-3,1,ph+6,3.4],[3,-1,ph+7,3.4],[1,2,ph+14,3.2],[-1,-2,ph+16,2.8],[0,0,ph+19,2.2]]:[[0,0,ph+4,3],[1,-1,ph+7,2.4],[-1,1,ph+8,2]];
 f.b(cx,cy,ph+1,cx,cy,ph+(big?12:5),P.green3,4);
 for(const [dx,dy,dz,r] of blobs){const R=Math.ceil(r);for(let i=-R;i<=R;i++)for(let k=-R;k<=R;k++)for(let m=-R;m<=R;m++){const d=Math.hypot(i,k,m*1.2);if(d<=r&&rnd(cx+dx+i,cy+dy+k,dz+m)>(d>r-1?.35:0)){const t=(m+R)/(2*R);f.s(cx+dx+i,cy+dy+k,dz+m,t>.6?P.green2:(t>.3?P.green1:P.green3),6);}}}
}
function books(f,x0,y,x1,z,dir){let i=0;for(let x=x0;x<=x1;x++){if(rnd(x,y,z)>.88){x++;continue;}const h=4+Math.floor(rnd(x,z,y)*3);dir?f.b(y,x,z,y+3,x,z+h-1,P.books[(i++)%P.books.length],4):f.b(x,y,z,x,y+3,z+h-1,P.books[(i++)%P.books.length],4);}}
function bearToy(f,x,y,z,s=1){f.b(x,y,z,x+2,y+3,z+3,P.bear,5);f.b(x,y+1,z+4,x+2,y+2,z+6,P.bear,5);f.s(x,y,z+7,P.bear);f.s(x,y+3,z+7,P.bear);f.x(x+2,y+1,z+5,x+2,y+1,z+5);f.x(x+2,y+2,z+5,x+2,y+2,z+5);f.s(x+1,y+1,z+5,P.eye);f.s(x+1,y+2,z+5,P.eye);f.s(x+3,y+1,z+4,P.bearL);f.s(x+3,y+2,z+4,P.bearL);f.s(x+3,y+1,z+1,P.lav);f.s(x+3,y+2,z+1,P.lav);}
function duckToy(f,x,y,z){f.b(x,y,z,x+2,y+3,z+2,P.duck,5);f.b(x,y+1,z+3,x+2,y+2,z+5,P.duck,5);f.b(x+3,y+1,z+3,x+3,y+2,z+3,P.beak,0);f.x(x+2,y,z+4,x+2,y,z+4);f.x(x+2,y+3,z+4,x+2,y+3,z+4);f.s(x+1,y,z+4,P.eye);f.s(x+1,y+3,z+4,P.eye);f.s(x+1,y+1,z+6,P.duck);f.s(x+1,y+1,z+7,P.sky);}
function shell(){
// ── 바닥 ──
for(let x=0;x<W;x++)for(let y=0;y<D;y++){
  const rm=ROOMS.find(r=>x>=r.x0&&x<=r.x1&&y>=r.y0&&y<=r.y1);
  if(!rm){S(x,y,0,P.woodD,2);continue;}
  const LK=Object.assign({shadow:.28,soft:.6,wallH:48,tile:'calm'},(typeof window!=='undefined'&&window.__LOOK)||{});
  if(LK.tile==='calm'&&(rm.id==='bath'||rm.id==='kitchen')){const q=rm.id==='bath'?4:6;const g=(x%q===0||y%q===0);S(x,y,0,g?(rm.id==='bath'?'#ece6ee':'#eee5d8'):(rm.id==='bath'?'#f4f0f5':'#f5eee4'),0);}
  else if(rm.id==='bath'){const t=((x>>1)+(y>>1))%2;S(x,y,0,(x%2===0&&y%2===0)?P.white2:(t?P.btileA:P.btileB),2);}
  else if(rm.id==='kitchen'){const t=((Math.floor(x/4))+(Math.floor(y/4)))%2;S(x,y,0,(x%4===0||y%4===0)?P.white2:(t?P.tileA:P.tileB),2);}
  else{const pl=Math.floor(y/4);const seam=(y%4===3)||((x+pl*11)%19===0);S(x,y,0,seam?P.seam:(pl%2?P.floorA:P.floorB),5);}
}
// ── 벽 ── w=1 외벽, w=2 내벽
for(let y=-1;y<D;y++)for(let z=1;z<=H;z++)S(-1,y,z,z<=2?P.base:P.wallL,2,1);
for(let x=-1;x<W;x++)for(let z=1;z<=H;z++)S(x,-1,z,z<=2?P.base:P.wallR,2,1);
for(let y=0;y<=63;y++)for(let z=1;z<=H;z++){S(72,y,z,z<=2?P.base:P.wallL,2,2);S(133,y,z,z<=2?P.base:P.wallL,2,2);}
for(let x=0;x<W;x++)for(let z=1;z<=H;z++)S(x,64,z,z<=2?P.base:P.wallR,2,2);
for(let y=65;y<D;y++)for(let z=1;z<=H;z++)S(92,y,z,z<=2?P.base:P.wallL,2,2);
// 문 (구멍 + 문틀)
function doorY(x0,x1,y,h=42){X(x0,y,1,x1,y,h);B(x0-1,y,1,x0-1,y,h+1,P.white,0,2);B(x1+1,y,1,x1+1,y,h+1,P.white,0,2);B(x0-1,y,h+1,x1+1,y,h+1,P.white,0,2);}
function doorX(y0,y1,x,h=26){X(x,y0,1,x,y1,h);B(x,y0-1,1,x,y0-1,h+1,P.white,0,2);B(x,y1+1,1,x,y1+1,h+1,P.white,0,2);B(x,y0-1,h+1,x,y1+1,h+1,P.white,0,2);}
doorY(18,33,64);doorY(79,90,64);doorY(154,171,64);doorX(80,120,92,42);
// 창문
function winY(x0,x1,z0,z1){X(x0,-1,z0,x1,-1,z1);for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const c=z>z1-5?P.sky1:P.sky2;for(let a=0;a<2;a++)for(let b=0;b<2;b++)T(2*x+a,-2,2*z+b,c,3);}
 B(x0-1,-1,z0-1,x1+1,-1,z0-1,P.frame,0,1);B(x0-1,-1,z1+1,x1+1,-1,z1+1,P.frame,0,1);B(x0-1,-1,z0,x0-1,-1,z1,P.frame,0,1);B(x1+1,-1,z0,x1+1,-1,z1,P.frame,0,1);const m=(x0+x1)>>1;for(let z=2*z0;z<=2*z1+1;z++)for(const yy of [-2,-1])T(2*m,yy,z,P.frame,0),T(2*m+1,yy,z,P.frame,0);}
function winX(y0,y1,z0,z1){X(-1,y0,z0,-1,y1,z1);for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){const c=z>z1-5?P.sky1:P.sky2;for(let a=0;a<2;a++)for(let b=0;b<2;b++)T(-2,2*y+a,2*z+b,c,3);}
 B(-1,y0-1,z0-1,-1,y1+1,z0-1,P.frame,0,1);B(-1,y0-1,z1+1,-1,y1+1,z1+1,P.frame,0,1);B(-1,y0-1,z0,-1,y0-1,z1,P.frame,0,1);B(-1,y1+1,z0,-1,y1+1,z1,P.frame,0,1);const m=(y0+y1)>>1;for(let z=2*z0;z<=2*z1+1;z++)for(const xx of [-2,-1])T(xx,2*m,z,P.frame,0),T(xx,2*m+1,z,P.frame,0);}
winY(8,36,18,42);winY(95,120,22,42);winY(148,161,30,40);winX(80,126,20,42);
}

// ── 집에 딸린 기본 설비 (항상 있음) ──
function builtins(){
 // 욕실 벽 타일 + 욕조·변기·세면대·세탁기
 {const f=room('bath');
  for(let y=0;y<=63;y++)for(let z=3;z<=24;z++)S(f.r.x0-1,f.r.y0+y,z,(y%4===0||z%4===0)?P.white2:P.white,1,2);
  for(let x=0;x<=43;x++)for(let z=3;z<=24;z++)if(f.r.x0+x<147||f.r.x0+x>162)S(f.r.x0+x,-1,z,(x%4===0||z%4===0)?P.white2:P.white,1,1);
}
 // 주방 싱크대·인덕션·후드·상부장·냉장고·휴지통
 {const f=room('kitchen');
  f.b(0,0,1,40,11,1,P.woodD,0);f.b(0,0,2,40,11,16,P.white,1);for(let x=0;x<=40;x+=5){for(let z=3;z<=16;z++)f.s(x,11,z,P.white2,0);if(x<40)f.b(x+3,11,13,x+3,11,14,P.metalD,0);}
  f.b(0,0,17,40,12,17,'#f1e6dc',3);
  f.x(5,2,17,14,8,17);f.b(5,2,15,14,8,16,P.metal,2);f.b(9,0,18,10,1,23,P.metal,0);f.b(9,1,23,10,4,23,P.metal,0);
  f.b(22,1,18,34,9,18,P.black,1);for(const [x,y] of [[25,3],[31,3],[25,7],[31,7]])f.b(x-1,y-1,18,x+1,y+1,18,'#4a4452',0);
  f.b(22,0,32,34,6,34,P.metal,1);f.b(25,0,35,31,3,47,P.metal,1);
  for(let x=0;x<=40;x++)for(let z=18;z<=28;z++)S(f.r.x0+x,f.r.y0-1,z,(x%3===0||z%3===0)?P.white2:((x+z)%2?P.lavL:P.skyL),2,2);
  f.b(0,0,29,19,6,43,P.white,1);f.b(36,0,29,40,6,43,P.white,1);for(let x=0;x<=19;x+=5)f.b(x+3,6,30,x+3,6,32,P.metalD,0);for(let x=0;x<=19;x+=5)for(let z=29;z<=43;z++)f.s(x,6,z,P.white2,0);
}
}
function curtains(f,c,a0,a1,b0,b1,r0,r1,wall){ // wall:'y' 오른쪽 벽 / 'x' 왼쪽 벽
 if(wall==='y'){f.b(a0,0,16,a1,1,44,c,3);f.b(b0,0,16,b1,1,44,c,3);f.b(r0,0,45,r1,0,45,P.rail,0);}
 else{f.b(0,a0,18,1,a1,43,c,3);f.b(0,b0,18,1,b1,43,c,3);f.b(0,r0,44,0,r1,44,P.rail,0);}}
function toneDk(c){const h=rgb2hsl(c);return hsl2hex(h[0],h[1],Math.max(0,h[2]-.07));}
function chairBack(f,cx,cy,z0,z1,c,shell,head,hc){/* 등받이: 앞은 쿠션, 뒤는 셸, 위 모서리 둥글게 */
 for(let z=z0;z<=z1;z++){const w=z>=z1-1?3:z<=z0+1?3:4;for(let x=cx-w;x<=cx+w;x++){f.s(x,cy+6,z,shell,0);if(z<z1&&Math.abs(x-cx)<w)f.s(x,cy+5,z,c,0);}}
 f.b(cx,cy+5,8,cx,cy+6,z0-1,shell,0);
 if(head){for(let z=z1+2;z<=z1+4;z++)for(let x=cx-2;x<=cx+2;x++){if((z===z1+4)&&Math.abs(x-cx)===2)continue;f.s(x,cy+6,z,shell,0);if(z<z1+4&&Math.abs(x-cx)<2)f.s(x,cy+5,z,hc||c,0);}f.b(cx,cy+6,z1+1,cx,cy+6,z1+1,shell,0);}}
function officeChair(f,cx,c){const cy=19,dk='#5f5868',mesh=c===P.lav?'#d9ccf3':'#cfe0f5';
  for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5;for(let r=1;r<=6;r++){const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);f.s(x,y,2,dk,0);if(r===6)f.s(x,y,1,'#4a4452',0);}}
  f.b(cx,cy,2,cx,cy,3,dk,0);f.b(cx,cy,4,cx,cy,7,P.metal,0);f.b(cx-2,cy-2,8,cx+2,cy+2,8,dk,0);
  f.rb(cx-5,cy-5,9,cx+5,cy+4,10,c,2,'c');
  f.b(cx,cy+3,8,cx,cy+6,8,dk,0);chairBack(f,cx,cy,12,23,mesh,toneDk(c),1,c);f.b(cx-2,cy+4,15,cx+2,cy+4,16,c,0);
  for(const sx of [-6,6]){f.b(cx+sx,cy,9,cx+sx,cy,13,dk,0);f.b(cx+sx,cy-1,9,cx+sx,cy+1,9,dk,0);f.b(cx+sx,cy-3,14,cx+sx,cy+2,14,dk,0);}}
function deskUnit(f,x0,sc,mouse){f.b(x0,0,14,x0+27,11,15,P.white,1);for(const [x,y] of [[x0,0],[x0+27,0],[x0,11],[x0+27,11]])f.b(x,y,1,x,y,13,P.metalD,0);f.b(x0+19,0,9,x0+26,10,13,P.white2,1);for(let x=x0+20;x<=x0+25;x++)f.s(x,10,11,P.white,0);}
function monitorSet(f,x0,sc,mouse){const mx=x0+7;f.b(mx+4,2,16,mx+7,4,16,P.metalD,0);f.b(mx+5,2,17,mx+6,2,19,P.metalD,0);f.b(mx,1,20,mx+11,2,27,P.black,0);f.b(mx+1,2,21,mx+10,2,26,sc,6);
 const kx=x0+6;for(let x=kx;x<=kx+8;x++)for(let y=6;y<=8;y++)f.s(x,y,16,(x+y)%2?P.white2:P.white,0);f.rb(kx+11,7,16,kx+12,8,16,mouse,0,'c');}
function ingolfChair(f,x0,ya,side,c){const w=P.woodL,x1=x0+8,yb=ya+9,yback=side<0?ya:yb,yfront=side<0?yb:ya;
 for(const [x,y] of [[x0,ya],[x1,ya],[x0,yb],[x1,yb]])f.b(x,y,1,x,y,8,w,0);
 f.b(x0,ya,3,x0,yb,3,w,0);f.b(x1,ya,3,x1,yb,3,w,0);f.b(x0,yfront,4,x1,yfront,4,w,0);
 f.b(x0,ya,9,x1,yb,9,w,0);f.rb(x0,ya,10,x1,yb,10,c,1,'c');
 f.b(x0,yback,10,x0,yback,18,w,0);f.b(x1,yback,10,x1,yback,18,w,0);f.b(x0,yback,16,x1,yback,18,w,0);
 for(let t=0;t<=6;t++){const z=11+Math.round(t*4/6);f.s(x0+1+t,yback,z,w,0);f.s(x1-1-t,yback,z,w,0);}}
function jihoMugs(f,x,y,z){f.rb(x,y,z,x+2,y+2,z+3,P.lav,1,'c');f.x(x+1,y+1,z+3,x+1,y+1,z+3);f.s(x+1,y+1,z+2,'#7a5844');f.s(x+3,y+1,z+2,P.lav);
 f.rb(x+5,y,z,x+7,y+2,z+3,P.sky,1,'c');f.x(x+6,y+1,z+3,x+6,y+1,z+3);f.s(x+6,y+1,z+2,'#fbf3ea');f.s(x+8,y+1,z+2,P.sky);}


// ── 반 칸(2.5cm) 소품 헬퍼 (좌표는 방 기준 반 칸 단위) ──
function disk(f,cx,cy,z0,z1,r,c,j){for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)if(Math.hypot(x+.5-cx,y+.5-cy)<=r)for(let z=z0;z<=z1;z++)f.t(x,y,z,c,j);}
function mugF(f,x,y,z,c){disk(f,x+2.5,y+2.5,z,z+3,2.55,c,1);f.tx(x+1,y+1,z+3,x+3,y+3,z+3);f.tb(x+1,y+1,z+2,x+3,y+3,z+2,'#7a5844',0);f.tx(x+1,y+1,z+2,x+1,y+1,z+2);f.tx(x+3,y+1,z+2,x+3,y+1,z+2);f.tx(x+1,y+3,z+2,x+1,y+3,z+2);f.tx(x+3,y+3,z+2,x+3,y+3,z+2);f.t(x+5,y+2,z+1,c);f.t(x+5,y+2,z+2,c);}
function jihoMugsF(f,x,y,z){mugF(f,x,y,z,P.lav);mugF(f,x+8,y+1,z,P.sky);}
function bearF(f,x,y,z){const b=P.bear,l=P.bearL;
  f.tb(x+3,y,z,x+6,y+2,z+1,b,3);f.tb(x+3,y+5,z,x+6,y+7,z+1,b,3);f.tb(x+6,y,z,x+6,y+2,z+1,l,0);f.tb(x+6,y+5,z,x+6,y+7,z+1,l,0);
  f.tb(x,y,z,x+4,y+7,z+5,b,3);for(const [a,c] of [[x,y],[x+4,y],[x,y+7],[x+4,y+7]])f.tx(a,c,z,a,c,z+5);f.tb(x+4,y+2,z+1,x+4,y+5,z+3,l,0);
  f.tb(x+1,y-1,z+2,x+3,y-1,z+4,b,3);f.tb(x+1,y+8,z+2,x+3,y+8,z+4,b,3);
  f.tb(x,y,z+6,x+5,y+7,z+11,b,3);for(const [a,c] of [[x,y],[x+5,y],[x,y+7],[x+5,y+7]]){f.tx(a,c,z+6,a,c,z+6);f.tx(a,c,z+11,a,c,z+11);}
  f.tb(x+6,y+3,z+7,x+6,y+4,z+8,l,0);f.t(x+6,y+3,z+8,'#5a4038');f.t(x+6,y+4,z+8,'#5a4038');
  f.t(x+5,y+2,z+9,P.eye,0);f.t(x+5,y+5,z+9,P.eye,0);
  f.tb(x+1,y,z+12,x+2,y+1,z+13,b,3);f.tb(x+1,y+6,z+12,x+2,y+7,z+13,b,3);f.t(x+2,y+1,z+12,l);f.t(x+2,y+6,z+12,l);
  f.tb(x+5,y+3,z+5,x+5,y+4,z+5,P.lav,0);f.t(x+5,y+2,z+6,P.lav);f.t(x+5,y+5,z+6,P.lav);}
function duckF(f,x,y,z,s){const d=P.duck,w='#f6cf63';
  f.tb(x,y+1,z,x+4,y+6,z+3,d,3);for(const [a,c] of [[x,y+1],[x+4,y+1],[x,y+6],[x+4,y+6]])f.tx(a,c,z,a,c,z+3);f.tb(x-1,y+3,z+2,x-1,y+4,z+3,d,3);
  f.tb(x+1,y,z+1,x+2,y,z+2,w,2);f.tb(x+1,y+7,z+1,x+2,y+7,z+2,w,2);
  f.tb(x+1,y+2,z+4,x+4,y+5,z+7,d,3);f.tx(x+1,y+2,z+7,x+1,y+2,z+7);f.tx(x+1,y+5,z+7,x+1,y+5,z+7);
  f.tb(x+5,y+3,z+5,x+5,y+4,z+5,P.beak,0);f.t(x+4,y+2,z+6,P.eye,0);f.t(x+4,y+5,z+6,P.eye,0);
  f.t(x+3,y+3,z+8,P.sky);f.t(x+2,y+4,z+8,P.sky);}

const BED_PT=[0,6,7,12,12,15,15,13,14,15,15];
function bedding(f,o){const {x0,x1,y0,y1,mb,mt}=o,mid=(y0+y1)>>1,xs=x0+(o.n===4?13:12);
 f.rb(x0,y0,mb,x1,y1,mt,o.mat||'#fcf8f2',1,'c');
 for(let x=xs;x<=x1;x++){for(let y=y0;y<=y1;y++){const c=o.pat?o.pat(x,y):o.duv;f.s(x,y,mt+1,c,2);}for(let z=mt-2;z<=mt;z++){f.s(x,y0,z,o.duv,2);f.s(x,y1,z,o.duv,2);}}
 for(let y=y0;y<=y1;y++)for(let z=mt-2;z<=mt;z++)f.s(x1,y,z,o.duv,2);
 f.rb(xs,y0+1,mt+2,xs+2,y1-1,mt+2,o.fold||'#fcf8f2',1);
 if(o.runner){f.b(x1-8,y0,mt+2,x1-4,y1,mt+2,o.runner,1);for(const y of [y0,y1])f.b(x1-8,y,mt-2,x1-4,y,mt+1,o.runner,1);}
 if(o.throw){f.b(xs+6,y1-9,mt+2,xs+14,y1,mt+2,o.throw,2);f.b(xs+6,y1,mt-3,xs+14,y1,mt+1,o.throw,2);}
 const pc=o.pil||['#fcf8f2','#fff3e3'];
 if(o.n===4){f.rb(x0+1,y0+2,mt+1,x0+5,mid-1,mt+4,pc[0],1,true);f.rb(x0+1,mid+1,mt+1,x0+5,y1-2,mt+4,pc[0],1,true);
   f.rb(x0+6,y0+3,mt+1,x0+10,mid-1,mt+3,pc[1],1,true);f.rb(x0+6,mid+1,mt+1,x0+10,y1-3,mt+3,pc[1],1,true);
   if(o.cush)f.rb(x0+7,mid-3,mt+1,x0+10,mid+3,mt+4,o.cush,1,true);}
 else{f.rb(x0+1,y0+2,mt+1,x0+8,mid-1,mt+3,pc[0],1,true);f.rb(x0+1,mid+1,mt+1,x0+8,y1-2,mt+3,pc[1],1,true);}}
function bedLv(f,lv){const X0=0,X1=41,Y0=13,Y1=46;
 if(lv===1){f.b(2,Y0+2,1,39,Y1-2,4,P.white,1);f.b(14,Y0+2,5,39,Y1-2,5,'#e6dccf',1);f.b(4,Y0+4,5,10,Y0+14,6,P.white2,1);f.b(4,Y1-14,5,10,Y1-4,6,P.white2,1);return;}
 if(lv===2){f.b(2,Y0+1,1,40,Y1-1,3,'#e9e2d8',1);bedding(f,{x0:2,x1:40,y0:Y0+1,y1:Y1-1,mb:4,mt:4,duv:'#dfe7f2',mat:P.white});return;}
 if(lv===3){const w='#d8c9b5',wd='#c5b39d';
   for(const y of [Y0,Y1]){f.b(X0,y,1,X0+1,y,13,wd,1);f.b(X1-1,y,1,X1,y,6,wd,1);f.b(X0+2,y,3,X1-2,y,5,w,1);}
   for(const z of [7,8,11,12])f.b(X0,Y0+1,z,X0,Y1-1,z,w,1);f.b(X0,Y0+1,13,X0+1,Y1-1,13,wd,1);
   for(const z of [3,4,5])f.b(X1,Y0+1,z,X1,Y1-1,z,w,1);f.b(X1-1,Y0+1,6,X1,Y1-1,6,wd,1);
   bedding(f,{x0:X0+2,x1:X1-2,y0:Y0+1,y1:Y1-1,mb:6,mt:9,duv:'#e8ddd0',pat:(x,y)=>(x%4===0)?'#d9cbbb':'#ede4d8'});return;}
 if(lv===4){const m='#6f6470';
   for(const y of [Y0,Y1]){f.b(X0,y,1,X0,y,17,m,0);f.b(X1,y,1,X1,y,10,m,0);f.b(X0,y,4,X1,y,4,m,0);}
   f.b(X0,Y0,17,X0,Y1,17,m,0);f.b(X0,Y0,8,X0,Y1,8,m,0);for(let y=Y0+3;y<Y1;y+=3)f.b(X0,y,9,X0,y,16,m,0);
   f.b(X1,Y0,10,X1,Y1,10,m,0);f.b(X1,Y0,6,X1,Y1,6,m,0);for(let y=Y0+3;y<Y1;y+=3)f.b(X1,y,7,X1,y,9,m,0);
   bedding(f,{x0:X0+1,x1:X1-1,y0:Y0+1,y1:Y1-1,mb:5,mt:9,duv:P.lavL,pat:(x,y)=>((x>>1)+(y>>1))%2?P.lavL:'#efe6f8'});return;}
 if(lv===5||lv===6){const bx0=X0,bx1=X1,by0=Y0,by1=Y1;
   if(lv===5)for(const [x,y] of [[bx0+1,by0],[bx1,by0],[bx0+1,by1],[bx1,by1]])f.b(x,y,1,x,y,4,P.woodD,0);
   else{for(const y of [by0,by1]){f.b(bx0+2,y,1,bx1,y,4,P.wood,2);for(const [a,c] of [[6,18],[22,34]]){f.b(a,y,2,c,y,3,P.woodL,1);f.s((a+c)>>1,y,3,P.woodD,0);}}f.b(bx1,by0,1,bx1,by1,4,P.wood,2);}
   f.b(bx0+2,by0,5,bx1,by1,6,P.wood,2);f.b(bx1,by0,1,bx1,by1,8,P.wood,2);f.b(bx0+2,by0,5,bx1,by0,8,P.wood,2);f.b(bx0+2,by1,5,bx1,by1,8,P.wood,2);
   f.rb(bx0,by0,1,bx0+1,by1,20,P.woodD,2);
   bedding(f,{x0:bx0+2,x1:bx1-1,y0:by0+1,y1:by1-1,mb:7,mt:11,duv:lv===5?P.skyL:P.lavL,pat:lv===5?(x,y)=>(((x+y)%6===0)||((x-y+90)%6===0))?P.lavL:P.skyL:(x,y)=>(x%5===0)?P.lav:P.lavL});
   return;}
 if(lv===7){const u='#cdbfe3',ud='#b9a9d6';
   for(const [x,y] of [[X0+2,Y0+1],[X1-1,Y0+1],[X0+2,Y1-1],[X1-1,Y1-1]])f.b(x,y,1,x,y,2,P.metalD,0);
   for(const y of [Y0,Y1])f.b(X0+2,y,3,X1,y,7,u,1);f.b(X1,Y0,3,X1,Y1,8,u,1);
   f.rb(X0,Y0,1,X0+1,Y1,17,u,1,true);for(let y=Y0+3;y<Y1;y+=4)f.b(X0+1,y,4,X0+1,y,15,ud,0);
   bedding(f,{x0:X0+2,x1:X1-1,y0:Y0+1,y1:Y1-1,mb:6,mt:10,duv:'#f4f0f8',fold:'#e3dcef'});return;}
 if(lv===8){const w=P.white,wd='#e4d8cc';
   f.b(X0,Y0,1,X0+2,Y1,19,w,1);for(const [a,c] of [[Y0+1,Y0+9],[Y1-9,Y1-1]])f.b(X0+2,a,10,X0+2,c,17,wd,0);
   f.x(X0+2,Y0+11,10,X0+2,Y1-11,17);f.b(X0+1,Y0+11,10,X0+1,Y1-11,10,wd,0);f.s(X0+1,Y0+11,11,'#c9dcf3');
   for(const y of [Y0,Y1])f.b(X0+3,y,1,X1,y,6,w,1);f.b(X1,Y0,1,X1,Y1,6,w,1);
   for(const y of [Y0,Y1])for(const [a,c] of [[6,20],[23,37]]){f.b(a,y,2,c,y,5,'#f6efe6',0);f.b(((a+c)>>1)-1,y,4,((a+c)>>1)+1,y,4,P.metalD,0);}
   bedding(f,{x0:X0+3,x1:X1-1,y0:Y0+1,y1:Y1-1,mb:7,mt:10,n:4,duv:P.skyL,pil:[P.white,P.skyL],pat:(x,y)=>(y%4===0)?'#b6cdeb':P.skyL});return;}
 if(lv===9){const u='#e6dccf',ud='#cfc2b2';
   f.b(X0+1,Y0,1,X1,Y1,7,u,1);for(let x=X0+3;x<=X1;x+=3)for(const y of [Y0,Y1])f.b(x,y,1,x,y,6,ud,0);
   f.rb(X0,Y0,1,X0+2,Y1,26,u,1,true);f.b(X0+3,Y0,1,X0+4,Y0+1,24,u,1);f.b(X0+3,Y1-1,1,X0+4,Y1,24,u,1);
   for(let y=Y0+4;y<=Y1-4;y+=4)for(let z=10;z<=24;z+=4)f.s(X0+2,y+((z/4)%2?2:0),z,ud,0);
   bedding(f,{x0:X0+3,x1:X1-1,y0:Y0+1,y1:Y1-1,mb:8,mt:11,n:4,duv:P.white,fold:P.white,pil:[P.white,'#f2ece4'],runner:P.lav,cush:P.lav});return;}
 if(lv===10){const w=P.wood,wd=P.woodD,s1='#efe6f8',s2='#e1d4f2';
   for(const [x,y] of [[X0,Y0],[X0,Y1],[X1,Y0],[X1,Y1]])f.b(x,y,1,x,y,42,wd,1);
   for(const y of [Y0,Y1])f.b(X0,y,42,X1,y,42,wd,1);for(const x of [X0,X1])f.b(x,Y0,42,x,Y1,42,wd,1);
   for(const y of [Y0,Y1]){f.b(X0+1,y,3,X1-1,y,6,w,1);}f.b(X1,Y0+1,3,X1,Y1-1,7,w,1);
   f.b(X0,Y0+1,3,X0+1,Y1-1,20,w,1);f.b(X0+1,Y0+3,9,X0+1,Y1-3,18,'#f3e8dc',1);
   for(const y of [Y0+1,Y1-1])f.b(X0+1,y,38,X1-1,y,41,s1,1);f.b(X1-1,Y0+1,38,X1-1,Y1-1,41,s1,1);
   for(const y of [Y0+1,Y1-1])for(let x=X0+1;x<X1;x++)if(Math.min(x-X0-1,X1-1-x)%4===0)f.s(x,y,38,s2,0);for(let y=Y0+1;y<Y1;y++)if(Math.min(y-Y0-1,Y1-1-y)%4===0)f.s(X1-1,y,38,s2,0);
   for(const [x,y,dy] of [[X1-1,Y0+1,1],[X1-1,Y1-1,-1],[X0+2,Y0+1,1],[X0+2,Y1-1,-1]])for(let z=2;z<=37;z++){const wv=z>=20?1+Math.round((z-20)/17*3):(z>=16?0:1);for(let k=0;k<=wv;k++)f.s(x,y+dy*k,z,k%2?s2:s1,1);}
   for(const [x,y] of [[X1-1,Y0+1],[X1-1,Y1-1],[X0+2,Y0+1],[X0+2,Y1-1]])f.b(x,y,17,x,y,18,P.lavD,0);
   bedding(f,{x0:X0+2,x1:X1-1,y0:Y0+1,y1:Y1-1,mb:7,mt:11,n:4,duv:'#f6f1fa',fold:P.white,pil:[P.white,P.lavL],runner:P.skyL,throw:P.lav,cush:P.sky});}
}
function cloth(f,x,z0,z1,c,y0=2,y1=9){f.b(x,y0,z0,x+1,y1,z1,c,1);f.s(x,(y0+y1)>>1,z1+1,P.metalD,0);}
function wardrobeLv(f,lv){const X0=50,X1=69;const cl=['#d9cfc4','#f3ece4','#bfb4a8',P.cream,'#c9d3df'];
 const clothesRow=(z0,z1,n,y0,y1)=>{for(let i=0;i<n;i++)cloth(f,X0+3+i*Math.floor(15/n)+(i?0:0),z0+((i%2)?2:0),z1,cl[i%5],y0,y1);};
 if(lv===1){for(const x of [50,69]){f.b(x,3,1,x,8,1,P.metalD,0);f.b(x,5,2,x,6,33,P.metal,0);}f.b(50,5,33,69,6,33,P.metal,0);for(let i=0;i<4;i++)cloth(f,53+i*4,18,31,cl[i],3,8);return;}
 if(lv===2){for(const x of [50,69]){f.b(x,2,1,x,9,1,P.metalD,0);f.b(x,5,2,x,6,37,P.metal,0);}f.b(50,5,37,69,6,37,P.metal,0);f.b(50,2,3,69,9,3,P.metal,0);
   for(let i=0;i<5;i++)cloth(f,52+i*3,22+(i%2)*3,35,cl[i],3,8);f.rb(52,2,4,59,9,9,'#e6dccf',1);f.rb(61,2,4,68,9,9,'#d9cfc4',1);return;}
 if(lv===3){const c='#e7dfd5',d='#d6ccbf';for(const [x,y] of [[50,1],[69,1],[50,10],[69,10]])f.b(x,y,1,x,y,2,P.metalD,0);
   f.b(50,1,3,69,10,38,c,2);f.b(50,1,38,69,10,38,d,1);f.b(59,10,5,60,10,36,d,0);f.s(59,10,36,P.metalD,0);for(let x=51;x<=68;x++)f.s(x,10,6,d,0);
   for(let x=52;x<=57;x++)for(let z=10;z<=30;z+=10)f.s(x,10,z,d,0);return;}
 const carc=(c,cd)=>{f.b(X0,0,1,X1,0,40,c,1);f.b(X0,0,1,X0,11,40,c,1);f.b(X1,0,1,X1,11,40,c,1);f.b(X0,0,40,X1,11,40,c,1);f.b(X0,0,1,X1,11,2,cd,1);};
 const doors=(c,line,z0=3,z1=39,mir)=>{f.b(X0+1,11,z0,X1-1,11,z1,c,1);for(let z=z0;z<=z1;z++)f.s(59,11,z,line,0);if(mir)f.b(X0+2,11,z0+2,57,11,z1-2,'#e4eef6',3);f.b(58,12,18,58,12,24,P.metal,0);f.b(61,12,18,61,12,24,P.metal,0);};
 const drawers=(c,line,n,z0,z1,h=P.metal)=>{const hh=Math.floor((z1-z0+1)/n);for(let k=0;k<n;k++){const a=z0+k*hh,b=a+hh-1;f.b(X0+1,11,a,X1-1,11,b,c,1);for(let x=X0+1;x<X1;x++)f.s(x,11,b,line,0);f.b(57,12,a+hh/2|0,62,12,a+hh/2|0,h,0);}};
 if(lv===4){carc(P.white,P.white2);f.b(X0+1,0,30,X1-1,11,30,P.white,1);f.b(X0+1,6,28,X1-1,6,28,P.metal,0);for(let i=0;i<6;i++)cloth(f,52+i*3,15+(i%3)*2,27,cl[i%5],2,10);f.rb(52,2,31,58,9,34,P.skyL,2);drawers(P.white,P.white2,2,3,12);return;}
 if(lv===5||lv===6||lv===7){f.rb(50,0,1,69,11,40,P.white,1);f.b(50,0,1,69,11,1,P.woodD,0);
   if(lv===5)doors(P.white,P.white2);else{doors(P.white,P.white2,15,39,lv===7);drawers(P.white,P.white2,2,2,14);}
   for(const [a,b] of [[50,59],[60,69]]){for(let x=a+1;x<b;x++){f.s(x,11,lv===5?4:16,P.white2,0);f.s(x,11,38,P.white2,0);}}
   f.rb(52,1,41,58,9,44,P.skyL,2);f.rb(61,2,41,67,9,43,P.lavL,2);return;}
 if(lv===8){const w=P.woodL,wd=P.wood;f.b(50,0,1,69,11,2,wd,1);f.b(50,0,3,69,11,40,w,2);f.b(49,0,41,70,12,42,wd,1);
   for(const [a,b] of [[51,58],[61,68]]){for(let x=a;x<=b;x++){f.s(x,12,6,wd,0);f.s(x,12,37,wd,0);f.s(x,12,24,wd,0);}for(let z=6;z<=37;z++){f.s(a,12,z,wd,0);f.s(b,12,z,wd,0);}}
   for(let z=3;z<=40;z++)f.s(59,11,z,wd,0);f.s(57,13,22,P.metalD,0);f.s(62,13,22,P.metalD,0);return;}
 if(lv===9){f.b(50,0,1,69,11,2,P.white2,1);f.b(50,0,3,69,11,47,P.white,1);for(let x=51;x<69;x++){f.s(x,11,14,P.white2,0);f.s(x,11,38,P.white2,0);}
   for(let z=3;z<=47;z++)f.s(59,11,z,P.white2,0);drawers(P.white,P.white2,2,3,13,P.metalD);for(const z of [28,43])f.b(57,12,z,62,12,z,P.metalD,0);return;}
 if(lv===10){const fr=P.woodD;carc(fr,fr);f.b(X0+1,1,3,X1-1,1,39,P.wood,1);f.b(X0+1,0,31,X1-1,11,31,fr,1);
   f.b(X0+1,1,39,X1-1,9,39,'#ffe9b8',0);for(let i=0;i<6;i++)cloth(f,52+i*3,15+(i%3)*2,29,cl[i%5],3,9);f.b(X0+1,6,30,X1-1,6,30,P.metal,0);
   f.rb(52,2,32,58,9,35,P.skyL,2);f.rb(61,2,32,67,9,36,P.lavL,2);
   for(const [a,b] of [[50,59],[60,69]]){f.b(a,11,3,a,11,39,fr,0);f.b(b,11,3,b,11,39,fr,0);f.b(a,11,39,b,11,39,fr,0);f.b(a,11,14,b,11,14,fr,0);}
   drawers(P.wood,fr,2,3,13,'#d8b66a');}}
function curtainLv(f,lv,a0,a1,b0,b1,r0,r1,wall){const put=(u,d,z,c,j=2)=>wall==='y'?f.s(u,d,z,c,j):f.s(d,u,z,c,j);const pt=(u,d,z,c,j=0)=>wall==='y'?f.t(u,d,z,c,j):f.t(d,u,z,c,j);
 const zt=wall==='y'?44:43,zb=wall==='y'?16:18;
 const sty=[null,{c:'#f3ece4'},{c:'#f6f1ea',sheer:1},{c:'#e3d8c8',fold:1},{c:P.curtain,fold:1},{c:P.lavL,chk:P.white},{c:'#f6f1ea',lace:P.lavL,fold:1},{c:P.skyL,fold:1,tie:1},{c:P.curtain,fold:1,sheer:1},{c:P.lav,fold:1,tie:1,val:1,sheer:1},{c:'#a58fd8',fold:1,tie:1,val:1,sheer:1,gold:1}][lv];
 const dk=rgb2hsl(sty.c);const cD=hsl2hex(dk[0],dk[1],Math.max(0,dk[2]-.06));
 const Z0=2*zb,Z1=2*zt+1,T=48;
 if(sty.sheer){const sh='#fbf8f4',shd='#f1ece6';const s0=2*(a1+1),s1=2*b0-1;for(let u=s0;u<=s1;u++){const k=Math.min(u-s0,s1-u);for(let z=Z0+4;z<=Z1-2;z++)pt(u,1,z,(k>>1)%3===0?shd:sh,0);}}
 const panel=(p0,p1,side)=>{const A=2*p0,B=2*p1+1,W=B-A+1;
  for(let z=Z0;z<=Z1;z++){let w=W;if(sty.tie){w=z>=T?Math.round(3+(W-3)*Math.min(1,(z-T)/16)):Math.round(3+(W*.75-3)*Math.min(1,(T-z)/14));}
   const lo=side<0?A:B-w+1,hi=side<0?A+w-1:B;
   for(let u=lo;u<=hi;u++){const k=side<0?u-A:B-u,q=side<0?u-lo:hi-u;if(sty.lace&&z===Z0&&k%4===3)continue;let c=sty.c;if(sty.fold&&(q>>1)%2)c=cD;if(sty.chk&&(((k>>2)+(z>>2))%2))c=sty.chk;if(sty.lace&&z<Z0+4)c=((k>>1)+(z>>1))%2?sty.lace:'#fbf8f4';for(let d=0;d<=3;d++)pt(u,d,z,c,d===3?1:0);}}
  if(sty.tie){const lo=side<0?A:B-4,hi=side<0?A+4:B;for(let u=lo;u<=hi;u++)for(let z=T;z<=T+1;z++)pt(u,4,z,sty.gold?'#d8b66a':P.lavD,0);}};
 panel(a0,a1,-1);panel(b0,b1,1);
 for(let u=r0;u<=r1;u++)put(u,0,zt+1,sty.gold?'#d8b66a':P.rail,0);if(sty.gold){put(r0,1,zt+1,'#d8b66a',0);put(r1,1,zt+1,'#d8b66a',0);}
 if(sty.val){const V0=2*r0,V1=2*r1+1;for(let u=V0;u<=V1;u++){const k=Math.min(u-V0,V1-u),m=k%8;for(let z=Z1-7;z<=Z1;z++){if(z<Z1-5&&Math.abs(m-3.5)>2.6-(Z1-5-z))continue;for(let d=4;d<=5;d++)pt(u,d,z,((k>>1)%2)?sty.c:cD,0);}}}}
function nstandLv(f,lv){const tops=[[3,10],[48,55]];
 for(const [y0,y1] of tops){
  if(lv===1){f.rb(1,y0,1,8,y1,11,'#e6d6c0',2);f.b(2,y1,3,7,y1,9,'#d8c4aa',0);continue;}
  if(lv===2){f.b(1,y0,10,8,y1,11,P.woodL,1);for(const [x,y] of [[2,y0+1],[7,y0+1],[2,y1-1],[7,y1-1]])f.b(x,y,1,x,y,9,P.wood,0);continue;}
  if(lv===3){const m='#6f6470';for(const [x,y] of [[1,y0],[8,y0],[1,y1],[8,y1]])f.b(x,y,1,x,y,11,m,0);f.b(1,y0,11,8,y1,11,m,0);f.b(1,y0,4,8,y1,4,m,0);f.b(2,y0+1,5,7,y1-1,7,P.lavL,1);continue;}
  if(lv===4){f.rb(0,y0,1,9,y1,11,P.woodL,2);for(let y=y0+1;y<=y1-1;y++)f.s(9,y,6,P.wood,0);f.s(10,y0+3,3,P.metalD);f.s(10,y0+4,3,P.metalD);f.s(10,y0+3,9,P.metalD);f.s(10,y0+4,9,P.metalD);continue;}
  if(lv===5){const w='#e9dfd2';f.b(0,y0,1,9,y1,1,w,1);for(const [x,y] of [[0,y0],[9,y0],[0,y1],[9,y1]])f.b(x,y,1,x,y,10,w,0);f.b(0,y0,11,9,y1,11,P.woodL,1);f.b(0,y0,8,9,y1,10,w,1);f.b(9,y0+1,8,9,y1-1,10,'#f3ece4',0);f.s(10,(y0+y1)>>1,9,P.metalD);f.b(0,y0,4,9,y1,4,w,1);continue;}
  if(lv===6){const r='#d8bb92',rd='#c4a479';f.rb(1,y0,1,8,y1,11,r,1,'c');for(let z=1;z<=10;z++)for(let y=y0;y<=y1;y++)if((y+z)%2)f.s(8,y,z,rd,0);f.b(1,y0,11,8,y1,11,P.woodL,1);continue;}
  if(lv===7){const w='#e3cfb0';for(const [x,y] of [[1,y0],[8,y0],[1,y1],[8,y1]])f.b(x,y,1,x,y,4,w,0);f.b(1,y0,5,8,y1,11,w,1);for(let y=y0;y<=y1;y++)f.s(8,y,8,'#cdb895',0);f.s(9,(y0+y1)>>1,6,P.wood,0);f.s(9,(y0+y1)>>1,10,P.wood,0);continue;}
  if(lv===8){const c=P.white,X=10,Y=(y0+y1)+1;for(let a=0;a<=19;a++)for(let b=2*y0-2;b<=2*y1+3;b++){const d=Math.hypot(a+.5-X,b+.5-Y);if(d>9.3)continue;for(let z=2;z<=23;z++){if(z<22&&d<8.2&&z>2)continue;const groove=d>8.2&&(z===8||z===15);f.t(a,b,z,z===23?'#f4f1ee':groove?P.white2:c,0);}}continue;}
  if(lv===9){const g='#d8b66a';for(const [x,y] of [[1,y0],[8,y0],[1,y1],[8,y1]])f.b(x,y,1,x,y,10,g,0);f.b(0,y0-1,11,9,y1+1,11,'#f4f1ee',3);f.b(1,y0,5,8,y1,5,g,0);continue;}
  if(lv===10){const w=P.wood,g='#d8b66a';f.b(0,y0-1,2,9,y1+1,11,w,2);f.b(0,y0-1,1,1,y0-1,1,P.woodD,0);f.b(8,y1+1,1,9,y1+1,1,P.woodD,0);f.b(8,y0-1,1,9,y0-1,1,P.woodD,0);f.b(0,y1+1,1,1,y1+1,1,P.woodD,0);
    for(let y=y0-1;y<=y1+1;y++){f.s(9,y,7,P.woodD,0);f.s(9,y,4,P.woodD,0);}f.s(10,(y0+y1)>>1,9,g);f.s(10,(y0+y1)>>1,5,g);}}}
function armLv(f,lv){const x0=52,y0=16,X1=x0+18,Y1=y0+15;const legs=(c,h=2)=>{for(const [x,y] of [[x0+1,y0+1],[x0+1,Y1-1],[X1-1,y0+1],[X1-1,Y1-1]])f.b(x,y,1,x,y,h,c,0);};
 if(lv===1){f.rb(x0+3,y0+2,1,X1-2,Y1-2,3,'#e6dccf',1,'c');f.b(X1-3,y0+2,4,X1-2,Y1-2,13,'#d9cfc4',1);f.rb(x0+5,y0+4,4,X1-5,Y1-4,4,'#efe6da',1,true);return;}
 if(lv===2){const w='#d6b98f',c='#e9e0d3',cd='#ddd2c2';
   for(const y of [y0+1,Y1-1]){f.b(x0+2,y,1,X1-2,y,1,w,0);f.b(x0+2,y,2,x0+2,y,9,w,0);f.b(x0+2,y,9,x0+8,y,9,w,0);for(let x=x0+9;x<=X1-2;x++)f.s(x,y,Math.round(9-(x-x0-8)*7/(X1-x0-10)),w,0);}
   for(let y=y0+1;y<=Y1-1;y++)f.s(X1-2,y,1,w,0);
   let pz=null;for(let x=x0+3;x<=X1-1;x++){const back=x>=x0+11;const zc=back?Math.round(7+(x-x0-11)*1.9):Math.round(8-(x-x0-3)*0.15);const lo=pz===null?zc:Math.min(pz,zc),hi=Math.max(pz===null?zc:pz,zc)+1;
     for(let y=y0+2;y<=Y1-2;y++)for(let z=lo;z<=hi;z++)f.s(x,y,z,(y===y0+2||y===Y1-2)?cd:c,1);if(back)for(const y of [y0+1,Y1-1])for(let z=lo;z<=hi-1;z++)f.s(x+1,y,z,w,0);pz=zc;}
   return;}
 if(lv===3){const r='#d8bb92',rd='#c4a479',w=P.wood,cy=(y0+Y1)/2;
   for(const [x,y] of [[x0+3,y0+2],[x0+3,Y1-2],[X1-2,y0+2],[X1-2,Y1-2]])f.b(x,y,1,x,y,5,w,0);
   f.b(x0+3,y0+2,6,X1-2,Y1-2,6,r,1);f.rb(x0+3,y0+3,7,X1-4,Y1-3,8,P.cream,1,true);
   const wv=(x,y,z)=>f.s(x,y,z,(x+y+z)%2?r:rd,0);
   for(let y=y0+2;y<=Y1-2;y++){const t=Math.abs(y-cy)/(Y1-y0)*2;const top=Math.round(18-t*t*4);for(let z=7;z<=top;z++){wv(X1-1,y,z);wv(X1-2,y,z);}}
   for(const [ya,yb] of [[y0+1,y0+2],[Y1-2,Y1-1]])for(let x=x0+4;x<=X1-3;x++){const top=Math.round(11+(x-x0-4)*3/(X1-x0-7));for(let z=7;z<=top;z++)for(const y of [ya,yb])wv(x,y,z);}
   f.x(X1-1,y0+1,7,X1-1,y0+1,20);f.x(X1-1,Y1-1,7,X1-1,Y1-1,20);
   f.rb(X1-4,y0+4,9,X1-3,Y1-4,15,P.cream,1,true);return;}
 if(lv===4){const m='#6f6470';legs(m,6);f.b(x0,y0,7,X1,Y1,8,'#cfc6bd',1);f.b(X1-2,y0,9,X1,Y1,19,'#cfc6bd',1);for(const y of [y0,Y1])f.b(x0+2,y,9,X1,y,11,m,0);return;}
 if(lv===5||lv===9){legs(P.woodD);f.b(x0,y0,3,X1,Y1,6,P.lav,2);f.rb(x0,y0+3,7,X1-4,Y1-3,9,P.lavL,2,true);
   for(const [a,b] of [[y0,y0+2],[Y1-2,Y1]]){f.b(x0+1,a,7,X1,b,12,P.lav,2);for(let x=x0+1;x<=X1;x++){f.s(x,a,13,P.lav,2);f.s(x,b,13,P.lav,2);f.s(x,(a+b)>>1,13,P.lav,2);f.s(x,(a+b)>>1,14,P.lav,2);}f.b(x0,a,7,x0,b,11,P.lav,2);}
   f.b(X1-3,y0,7,X1,Y1,18,P.lav,2);for(let y=y0+1;y<=Y1-1;y++)f.s(X1-1,y,19,P.lav,2);for(let y=y0+3;y<=Y1-3;y++)f.s(X1-1,y,20,P.lav,2);
   for(const [a,b] of [[y0,y0+1],[Y1-1,Y1]])for(let z=13;z<=18;z++){const reach=z<16?7:6;f.b(X1-reach,a,z,X1-4,b,z,P.lav,2);}
   f.rb(X1-5,y0+3,10,X1-4,Y1-3,17,P.lavL,1,true);f.rb(X1-7,y0+6,10,X1-6,y0+9,14,P.skyL,1,true);
   if(lv===9){for(const [x,y] of [[x0-9,y0+3],[x0-9,Y1-3],[x0-2,y0+3],[x0-2,Y1-3]])f.b(x,y,1,x,y,2,P.woodD,0);f.rb(x0-9,y0+3,3,x0-2,Y1-3,7,P.lav,2,'c');f.b(x0-8,y0+4,8,x0-3,Y1-4,8,P.lavL,1);f.b(x0+2,y0+1,13,x0+9,y0+6,13,P.skyL,1);f.b(x0+2,y0,10,x0+9,y0,12,P.skyL,1);}
   return;}
 if(lv===6){const u='#e6dccf';legs(P.woodD);f.rb(x0+1,y0+1,3,X1,Y1-1,8,u,1,'c');f.rb(X1-4,y0+1,9,X1,Y1-1,16,u,1,true);for(const y of [y0+1,Y1-1])f.rb(x0+3,y,9,X1-1,y,12,u,1,true);f.rb(x0+2,y0+3,9,X1-5,Y1-3,9,'#f1eade',1,true);
   for(const [x,y] of [[x0-8,y0+4],[x0-8,Y1-4],[x0-2,y0+4],[x0-2,Y1-4]])f.b(x,y,1,x,y,2,P.woodD,0);f.rb(x0-8,y0+4,3,x0-2,Y1-4,7,u,1,'c');return;}
  if(lv===7){const u='#f1ebe2',ud='#e9e1d6',sd='#f7f2ea',bs='#cfc3b6',cy=(y0+Y1)/2,cxm=(x0+X1)/2;for(let fx=2*x0;fx<=2*X1+1;fx++)for(let fy=2*y0;fy<=2*Y1+1;fy++){const x=fx/2-.25,y=fy/2-.25,dx=(x-cxm)/1.15,dy=y-cy,d=Math.hypot(dx,dy);if(d>8)continue;if(d>7.3){for(let z=2;z<=3;z++)if(d<7.8)f.t(fx,fy,z,bs,0);}const cs=dx/(d||1),t=Math.max(0,Math.min(1,(cs+.45)/.9)),sm=t*t*(3-2*t);const ring=d>5.5&&cs>-.6;if(ring&&d<=7.8){const zt=Math.round(21+sm*9);for(let z=4;z<=zt;z++)f.t(fx,fy,z,z>=zt-1?u:ud,0);if(d>7.3)for(let z=2;z<=3;z++)f.t(fx,fy,z,bs,0);}else if(!ring){const zt=d<5.2||cs<=-.6?16:15;for(let z=2;z<=zt;z++)f.t(fx,fy,z,z<=3?bs:z>=zt?sd:ud,0);}}return;}
 if(lv===8){const u='#b9a99a';f.b(x0+1,y0+1,1,X1,Y1-1,2,'#7d6e63',0);f.rb(x0,y0,3,X1,Y1,8,u,1,'c');f.rb(X1-4,y0+2,9,X1,Y1-2,20,u,1,true);for(const y of [y0,Y1])f.rb(x0+3,y,9,X1,y+(y===y0?2:-2),13,u,1,true);
   f.rb(x0+3,y0+3,9,X1-5,Y1-3,10,'#c8baac',1,true);f.rb(X1-6,y0+4,11,X1-5,Y1-4,18,'#c8baac',1,true);return;}
 if(lv===10){const c='#8f7ca6',cd='#7d6a94';legs(P.woodD);f.b(x0,y0,3,X1,Y1,8,c,1);f.b(X1-3,y0,9,X1,Y1,21,c,1);for(const y of [y0,Y1])f.b(x0,y,9,X1,y,14,c,1);
   for(let y=y0;y<=Y1;y++)for(let z=10;z<=20;z+=3)f.s(X1-3,y,z+((y%4)?0:1),y%2?c:cd,0);for(const y of [y0,Y1])for(let x=x0;x<=X1;x+=2)f.s(x,y,12,cd,0);
   f.rb(x0+1,y0+1,9,X1-4,Y1-1,10,'#9d8bb3',1,true);}}
/* 깨끗한 타원 칸: 한 칸만 튀어나오거나 들어간 곳을 정리 */
function fixProfile(k){/* 계단 한 칸짜리 튐 정리: 1칸씩 줄어드는 구간에서 같은 폭 줄 수가 바깥으로 갈수록 줄어들게 */
 const runs=[];for(const v of k){if(runs.length&&runs[runs.length-1][0]===v)runs[runs.length-1][1]++;else runs.push([v,1]);}
 for(let pass=0;pass<runs.length;pass++){let ch=0;for(let a=0;a<runs.length-1;a++){if(runs[a][0]-runs[a+1][0]===1&&runs[a][1]<runs[a+1][1]&&a+2<runs.length&&runs[a+1][0]-runs[a+2][0]===1){const t=runs[a][1];runs[a][1]=runs[a+1][1];runs[a+1][1]=t;ch=1;}}if(!ch)break;}
 const out=[];for(const [v,n] of runs)for(let q=0;q<n;q++)out.push(v);return out;}
function ellCells(cx,cy,rx,ry){
 const prof=(c,r,c2,r2)=>{const h=(c%1)!==0,h2=(c2%1)!==0;const ds=[];for(let i=0;;i++){const d=h2?i+.5:i;if(d>r2+.01)break;ds.push(d);}
  const raw=ds.map(d=>{const w=r*Math.sqrt(Math.max(0,1-(d/r2)**2));return h?Math.round(w):Math.round(w-.01);});const k=fixProfile(raw);{let L0=0;while(L0<k.length&&k[L0]===k[0])L0++;let L1=0;while(L0+L1<k.length&&k[L0+L1]===k[L0])L1++;const eff=h2?2*L0:2*L0-1;if(L0<k.length&&k[0]===k[L0]+1&&eff<L1)for(let q=0;q<L0;q++)k[q]=k[L0];}return [ds,k,h];};
 const inside=(cx,rx,cy,ry)=>{const [ds,k,h]=prof(cx,rx,cy,ry);const m=new Set();ds.forEach((d,i)=>{const n=k[i];for(const sy of (d===0?[1]:[1,-1])){const y=cy+sy*d;if(h){for(let j=0;j<n;j++){m.add((cx+.5+j)+','+y);m.add((cx-.5-j)+','+y);}}else{if(n<0)continue;for(let j=-n;j<=n;j++)m.add((cx+j)+','+y);}}});return m;};
 const A=inside(cx,rx,cy,ry);const Bm=inside(cy,ry,cx,rx);/* 세로 방향(좌표 바꿔서) */
 const out=[];for(const key of A){const [x,y]=key.split(',').map(Number);if(Bm.has(y+','+x))out.push([x,y,Math.hypot((x-cx)/rx,(y-cy)/ry)]);}
 return out;}
/* 띠 무늬도 한 칸 튀는 곳을 이웃 다수로 정리 */
function smoothBands(cells,band){const m=new Map(cells.map(c=>[c[0]+','+c[1],band(c)]));const out=new Map();for(const [x,y] of cells){const me=m.get(x+','+y);const cnt={};for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const v=m.get((x+a)+','+(y+b));if(v!==undefined)cnt[v]=(cnt[v]||0)+1;}let best=me,bn=cnt[me]||0;for(const v in cnt)if(cnt[v]>=3&&cnt[v]>bn){best=+v;bn=cnt[v];}out.set(x+','+y,best);}return c=>out.get(c[0]+','+c[1]);}
function rugLv(f,lv,x0,x1,y0,y1){const cx=(x0+x1)/2,cy=(y0+y1)/2,rx=(x1-x0)/2,ry=(y1-y0)/2;
 for(let x=x0-2;x<=x1+2;x++)for(let y=y0-2;y<=y1+2;y++){const ex=Math.min(x-x0,x1-x),ey=Math.min(y-y0,y1-y),u=(x-cx)/rx,v=(y-cy)/ry,r=Math.hypot(u,v);let c=null;
  switch(lv){
   case 1:if(ex>=6&&ey>=8)c=(ex===6||ey===8)?'#d9cfc4':'#efe6da';break;
   case 2:if(ex>=0&&ey>=0)c=(Math.floor(x/3)%2)?'#e6dccf':P.white;break;
   case 3:if(ex>=0&&ey>=0&&ex+ey>=2)c=(ex===0||ey===0)?P.lav:(ex===1||ey===1)?P.lavL:P.cream;break;
   case 4:if(x===x0-2&&y===y0-2){const cs=ellCells(cx,cy,rx+.5,ry+.5);const ring=new Set(cs.filter(([a,b])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>!cs.some(c=>c[0]===a+p&&c[1]===b+q))).map(c=>c[0]+','+c[1]));const bd=smoothBands(cs,c=>Math.floor(c[2]*7)%2);for(const c of cs){const e=ring.has(c[0]+','+c[1]);f.s(c[0],c[1],1,e?P.lav:(bd(c)?P.lavL:P.cream),0);}}break;
   case 5:if(ex>=0&&ey>=0){const a=Math.floor(x/4)%2,b=Math.floor(y/4)%2;c=a&&b?P.lav:(a||b)?P.lavL:P.white;}break;
   case 6:if(ex>=0&&ey>=0)c=(ex<=1||ey<=1)?P.skyL:'#f3ece4';else if(ey>=0&&(x===x0-1||x===x1+1)&&y%2)c=P.white2;break;
   case 7:if(x===x0-2&&y===y0-2){for(const c of ellCells(cx,cy,rx+.5,ry+.5))f.s(c[0],c[1],1,rnd(c[0],c[1],7)>.5?'#f6f1ea':'#f2ece4',0);}break;
   case 8:if(ex>=0&&ey>=0){c=P.cream;const px=((x-x0)%10)-5,py=((y-y0)%10)-5;const d=Math.hypot(px,py);if(d<1.2)c=P.yellow;else if(d<3&&Math.abs(Math.abs(px)-Math.abs(py))<1.2)c=P.pink;if(ex<=1||ey<=1)c=P.lavL;}break;
   case 9:if(ex>=0&&ey>=0){c='#e8dccd';const m=Math.min(ex,ey);if(m<=1)c='#b98f8a';else if(m===3)c='#a88a9e';else if(m>=6){const k=(Math.abs(x-cx)+Math.abs(y-cy))|0;c=k%6===0?'#b98f8a':k%6===3?P.lavL:'#efe4d6';}}else if(ey>=0&&(x===x0-1||x===x1+1)&&y%2)c=P.cream;break;
   case 10:{const cl=Math.hypot(u*1.1,v)<=.82||Math.hypot((u+.45)*1.4,(v-.35)*1.3)<=.75||Math.hypot((u-.45)*1.4,(v+.35)*1.3)<=.75||Math.hypot((u-.4)*1.5,(v-.45)*1.5)<=.6;if(ex>=0&&ey>=0)c=(ex<=1||ey<=1)?P.lav:P.lavL;if(cl&&ex>=3&&ey>=3){f.s(x,y,1,'#fbf8f4',4);f.s(x,y,2,'#fbf8f4',4);c=null;}}break;}
  if(c)f.s(x,y,1,c,4);}}
function mirrorLv(f,lv){const X0=42,X1=48;
 const glass=(a,b,z0,z1)=>f.b(a,1,z0,b,1,z1,'#e4eef6',3);
 if(lv===1){for(let x=43;x<=47;x++)for(let z=18;z<=27;z++){const e=x===43||x===47||z===18||z===27;f.s(x,0,z,e?P.white:'#e4eef6',0);if(e)f.s(x,1,z,P.white,0);}return;}
 if(lv===2){f.b(X0,0,1,X1,1,33,P.woodL,0);f.b(43,1,2,47,1,32,'#e4eef6',3);return;}
 if(lv===3){const arch=(a,b,zb,zs,R,Re,fc,y0f)=>{const cx=(a+b+1)/2;for(let X=a;X<=b;X++)for(let Z=zb;Z<=2*(zs+R)+4;Z++){const r=Z>2*zs?Math.hypot(X+.5-cx,(Z+.5-2*zs)*1.05)/2:0;if(r>R)continue;const e=X<a+2||X>b-2||Z<zb+2||r>Re;for(let y=y0f;y<=3;y++){if(!e&&y===3)continue;f.t(X,y,Z,e||y<2?fc:'#e4eef6',e||y<2?0:3);}}};arch(2*X0,2*X1+1,2,30,3.5,2.85,P.woodL,0);return;}
 if(lv===4){const m='#6f6470';f.b(X0,0,1,X1,1,34,m,0);glass(43,47,2,33);return;}
 if(lv===5){const r='#d8bb92',rd='#c4a479';for(let x=X0-1;x<=X1+1;x++)for(let z=1;z<=35;z++)f.s(x,1,z,(x+z)%2?r:rd,1);glass(43,47,3,33);return;}
 if(lv===6){const w=P.woodL;f.b(X0,4,1,X0,4,30,w,0);f.b(X1,4,1,X1,4,30,w,0);f.b(45,0,1,45,0,26,w,0);f.b(X0,2,5,X1,2,34,w,0);f.b(X0+1,3,6,X1-1,3,33,'#e4eef6',3);return;}
 if(lv===7){for(let z=2;z<=69;z++){const wv=Math.sin(z*.26)*1.4;const a=Math.round(2*X0-1+wv),b=Math.round(2*X1+1.5+wv);for(let x=a;x<=b;x++){const e=x<a+2||x>b-2||z<4||z>67;f.t(x,3,z,e?P.lavL:'#e4eef6',e?1:3);if(e)f.t(x,2,z,P.lavL,1);}}return;}
 if(lv===8){f.b(X0-1,0,1,X1+1,1,35,P.white,0);glass(X0+1,X1-1,3,33);for(let z=3;z<=33;z++){f.s(X0,1,z,'#ffe9b8',0);f.s(X1,1,z,'#ffe9b8',0);}for(let x=X0;x<=X1;x++){f.s(x,1,2,'#ffe9b8',0);f.s(x,1,34,'#ffe9b8',0);}return;}
 if(lv===9){const arch=(a,b,zb,zs,R,Re,fc,y0f)=>{const cx=(a+b+1)/2;for(let X=a;X<=b;X++)for(let Z=zb;Z<=2*(zs+R)+4;Z++){const r=Z>2*zs?Math.hypot(X+.5-cx,(Z+.5-2*zs)*1.05)/2:0;if(r>R)continue;const e=X<a+2||X>b-2||Z<zb+2||r>Re;for(let y=y0f;y<=3;y++){if(!e&&y===3)continue;f.t(X,y,Z,e||y<2?fc:'#e4eef6',e||y<2?0:3);}}};arch(2*X0-2,2*X1+3,2,31,4.6,3.75,'#d8b66a',2);return;}
 if(lv===10){const w=P.white,g='#e4eef6';f.b(X0,0,1,X1+1,7,5,P.woodL,1);f.b(X0,0,6,X1+1,1,36,w,0);f.b(X0+1,1,7,X1,1,35,g,3);for(const x of [X0,X1+1]){f.b(x,2,8,x,7,32,w,0);f.b(x,3,9,x,6,31,g,3);}}}

function rubberDuckF(f,x,y,z){const d='#ffd84a',e='#f2c230';
  f.tb(x+1,y+1,z,x+4,y+3,z,e,0);
  f.tb(x,y,z+1,x+5,y+4,z+2,d,0);for(const [a,c] of [[x,y],[x+5,y],[x,y+4],[x+5,y+4]])f.tx(a,c,z+1,a,c,z+2);
  f.tb(x-1,y+1,z+2,x-1,y+3,z+3,d,0);f.tx(x-1,y+1,z+3,x-1,y+1,z+3);f.tx(x-1,y+3,z+3,x-1,y+3,z+3);
  f.tb(x+1,y+1,z+3,x+2,y+3,z+3,e,0);
  f.tb(x+3,y+1,z+3,x+5,y+3,z+6,d,0);
  f.tb(x+6,y+1,z+4,x+6,y+3,z+4,'#f39a4a',0);
  f.t(x+4,y+1,z+5,P.eye,0);f.t(x+4,y+3,z+5,P.eye,0);}
function ring(f,cx,cy,z0,z1,r,w,c,j){for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++){const d=Math.hypot(x+.5-cx,y+.5-cy);if(d<=r&&d>r-w)for(let z=z0;z<=z1;z++)f.t(x,y,z,c,j);}}
function tableLampF(f,cx,cy,z){disk(f,cx,cy,z,z,2.6,P.cream,0);disk(f,cx,cy,z+1,z+4,2.9,P.cream,0);disk(f,cx,cy,z+5,z+5,2,P.cream,0);
  f.tb(Math.floor(cx),Math.floor(cy),z+6,Math.floor(cx),Math.floor(cy),z+9,P.metal,0);
  ring(f,cx,cy,z+10,z+16,4.3,1.2,'#f6efe2',0);disk(f,cx,cy,z+10,z+10,1.4,'#ffe9b8',0);}
function twinBellF(f,x,y,z){f.t(x,y,z,P.metalD);f.t(x,y+4,z,P.metalD);f.t(x+2,y,z,P.metalD);f.t(x+2,y+4,z,P.metalD);
  for(let yy=y-1;yy<=y+5;yy++)for(let zz=z+1;zz<=z+7;zz++){const d=Math.hypot(yy-(y+2),zz-(z+4));if(d<=3.2){f.t(x,yy,zz,P.lav,0);f.t(x+1,yy,zz,P.lav,0);f.t(x+2,yy,zz,d>2.3?P.lav:'#fbf8f2',0);}}
  f.t(x+2,y+2,z+4,P.eye);f.t(x+2,y+2,z+5,P.eye);f.t(x+2,y+3,z+4,P.eye);
  for(const yy of [y,y+4]){f.t(x+1,yy,z+8,P.metal,0);}f.t(x+1,y+2,z+8,P.metalD,0);f.t(x+1,y+2,z+9,P.metalD,0);}
function tertialF(f,x,y,z){disk(f,x+2.5,y+2.5,z,z,2.6,P.metalD,0);for(let k=0;k<12;k++)for(const yy of [y+2,y+3]){const X=x+2+Math.floor(k/3);f.t(X,yy,z+1+k,P.metal);f.t(X,yy,z+2+k,P.metal);}
  for(let k=0;k<7;k++)for(const yy of [y+2,y+3]){const Z=z+12-Math.floor(k/3);f.t(x+6+k,yy,Z,P.metal);f.t(x+6+k,yy,Z+1,P.metal);}
  for(let k=0;k<4;k++)ring(f,x+14,y+2.5,z+9-k,z+9-k,1.4+k*.55,k===0?3:1.05,P.lav,0);disk(f,x+14,y+2.5,z+7,z+7,1,'#ffe9b8',0);}
function laptopF(f,x,y,z){f.tb(x,y,z,x+12,y+8,z,P.metal,0);for(let a=x+1;a<=x+11;a++)for(let b=y+3;b<=y+6;b++)if((a+b)%2)f.t(a,b,z,'#d9d6de');f.tb(x+4,y+7,z,x+8,y+8,z,'#c9c6d0',0);
  f.tb(x,y,z+1,x+12,y,z+9,P.metalD,0);f.tb(x+1,y,z+2,x+11,y,z+8,P.skyL,3);}
function keyboardF(f,x,y,z,m){f.tb(x,y,z,x+17,y+5,z,'#ece9f0',0);for(let a=x+1;a<=x+16;a++)for(let b=y+1;b<=y+4;b++)if((a+b)%2===0)f.t(a,b,z,'#ffffff');f.tb(x+21,y+1,z,x+23,y+5,z,m,0);f.t(x+22,y+1,z,'#ffffff');}
function pensF(f,x,y,z){disk(f,x+1.5,y+1.5,z,z+3,1.6,P.lav,1);const c=[P.yellow,P.sky,P.pink,P.green2];[[1,1,3],[1,2,2],[2,1,4],[0,1,2]].forEach(([a,b,hh],i)=>{for(let k=1;k<=hh;k++)f.t(x+a,y+b,z+3+k,c[i]);});}
function booksF(f,x0,x1,y0,y1,zb,maxh,seed){let y=y0,i=0;const cols=P.books;while(y<=y1){const t=1+Math.floor(rnd(seed,y,i)*2);if(rnd(y,seed,i)>.9){y+=2;i++;continue;}
  const hh=Math.min(maxh,9+Math.floor(rnd(i,y,seed)*5)),d=x1-x0-Math.floor(rnd(seed+1,y,i)*2),c=cols[(i+seed)%cols.length];
  f.tb(x0,y,zb,x0+d,Math.min(y+t-1,y1),zb+hh-1,c,3);f.tb(x0+d,y,zb+hh-3,x0+d,Math.min(y+t-1,y1),zb+hh-3,'#fbf3ea',0);y+=t;i++;}}
function plateF(f,cx,cy,z,r,c){disk(f,cx,cy,z,z,r,P.white,0);for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++){const d=Math.hypot(x+.5-cx,y+.5-cy);if(d<=r&&d>r-1.2)f.t(x,y,z+1,'#f1ece6');}if(c)disk(f,cx,cy,z,z,r-2.2,c,0);}
function padF(f,x,y,z,c){f.tb(x,y,z,x+5,y+2,z+1,c,1);f.tb(x,y+3,z,x+1,y+3,z+1,c,1);f.tb(x+4,y+3,z,x+5,y+3,z+1,c,1);f.t(x+1,y+1,z+1,'#5f5868');f.t(x+4,y+1,z+1,'#fbf3ea');f.t(x+4,y,z+1,'#fbf3ea');}

// ── 꾸미기 아이템 (lv 0 = 없음) ──
function chairS(f,cx,c,st){const cy=19,dk='#5f5868';
 if(st==='markus')return officeChair(f,cx,c);
 if(st==='wood'){const w=P.woodL;for(const [x,y] of [[cx-4,cy-4],[cx+4,cy-4],[cx-4,cy+4],[cx+4,cy+4]])f.b(x,y,1,x,y,8,w,0);f.b(cx-4,cy-4,9,cx+4,cy+4,9,w,1);f.rb(cx-3,cy-3,10,cx+3,cy+3,10,c,1,true);f.b(cx-4,cy+4,10,cx+4,cy+4,20,w,0);f.x(cx-3,cy+4,11,cx+3,cy+4,17);f.b(cx-3,cy+4,18,cx+3,cy+4,19,w,0);return;}
 for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5;for(let r=1;r<=6;r++){const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);f.s(x,y,2,dk,0);if(r===6)f.s(x,y,1,'#4a4452',0);}}
 f.b(cx,cy,2,cx,cy,7,P.metal,0);f.rb(cx-5,cy-5,8,cx+5,cy+4,10,c,2,'c');
 if(st==='mesh'){chairBack(f,cx,cy,12,22,'#eeeaf3',toneDk(c),0);for(const sx of [-6,6]){f.b(cx+sx,cy,9,cx+sx,cy,13,dk,0);f.b(cx+sx,cy-1,9,cx+sx,cy+1,9,dk,0);f.b(cx+sx,cy-3,14,cx+sx,cy+2,14,dk,0);}return;}
 if(st==='gaming'){f.b(cx-6,cy+5,10,cx+6,cy+7,29,c,2);f.x(cx-6,cy+5,22,cx-5,cy+7,29);f.x(cx+5,cy+5,22,cx+6,cy+7,29);f.b(cx-3,cy+4,25,cx+3,cy+4,27,'#fbf8f4',1);f.b(cx-1,cy+5,22,cx+1,cy+5,23,dk,0);for(const sx of [-6,6]){f.b(cx+sx,cy,9,cx+sx,cy,13,dk,0);f.b(cx+sx,cy-3,14,cx+sx,cy+2,14,dk,0);}return;}
 if(st==='lux'){chairBack(f,cx,cy,11,24,c,toneDk(c),1,c);for(const sx of [-6,6]){f.b(cx+sx,cy,9,cx+sx,cy,13,P.metal,0);f.b(cx+sx,cy-3,14,cx+sx,cy+2,14,dk,0);}}}
function deskLv(f,lv){
 if(lv===1){f.b(8,2,6,31,13,7,P.woodL,2);for(const [x,y] of [[9,3],[30,3],[9,12],[30,12]])f.b(x,y,1,x,y,5,P.wood,0);return;}
 const S=[null,null,{t:P.white,l:'metal',ch:'markus'},{t:P.white,l:'metal',ch:'markus'},{t:P.woodL,l:'white',ch:'markus'},{t:P.woodL,l:'alex',ch:'mesh'},{t:P.wood,l:'black',ch:'mesh'},{t:P.white,l:'motion',ch:'mesh'},{t:P.woodL,l:'round',ch:'wood'},{t:'#8c7666',l:'black',ch:'gaming'},{t:P.woodL,l:'built',ch:'lux'}][lv];
 const units=lv===2?[1]:[1,31];const cols=[[P.lav,'#e4dcf6'],[P.sky,'#dfeaf7']];
 if(S.l==='built'){f.b(1,0,14,58,11,15,S.t,1);f.b(1,0,1,2,11,13,P.white,1);f.b(57,0,1,58,11,13,P.white,1);f.b(27,0,1,33,11,13,P.white,1);for(const z of [5,9])f.b(27,11,z,33,11,z,P.white2,0);f.b(28,12,3,32,12,3,'#d8b66a',0);f.b(28,12,7,32,12,7,'#d8b66a',0);f.b(28,12,11,32,12,11,'#d8b66a',0);f.b(3,0,13,55,1,13,'#ffe9b8',0);}
 units.forEach((x0,i)=>{const x1=x0+27;
  if(S.l!=='built'){f.b(x0,0,14,x1,11,15,S.t,1);if(S.l==='round'){f.x(x0,11,14,x0,11,15);f.x(x1,11,14,x1,11,15);}
   const leg=S.l==='white'?P.white2:S.l==='black'?'#5f5868':P.metalD;
   if(S.l==='metal'||S.l==='white'||S.l==='round'){for(const [x,y] of [[x0,0],[x1,0],[x0,11],[x1,11]])f.b(x,y,1,x,y,13,S.l==='round'?P.woodL:leg,0);}
   if(S.l==='metal'||S.l==='white'){f.b(x0+19,0,9,x0+26,10,13,P.white2,1);for(let x=x0+20;x<=x0+25;x++)f.s(x,10,11,P.white,0);}
   if(S.l==='alex'){for(const [x,y] of [[x0,0],[x0,11]])f.b(x,y,1,x,y,13,P.white2,0);f.b(x0+19,0,1,x1,11,13,P.white,1);for(const z of [4,7,10])f.b(x0+19,11,z,x1,11,z,P.white2,0);for(const z of [3,6,9,12])f.b(x0+22,12,z,x0+24,12,z,P.metal,0);}
   if(S.l==='black'){for(const x of [x0,x1]){f.b(x,0,1,x,11,1,leg,0);f.b(x,0,1,x,0,13,leg,0);f.b(x,11,1,x,11,13,leg,0);}f.b(x0,1,9,x1,1,9,leg,0);}
   if(S.l==='motion'){for(const x of [x0+2,x1-2]){f.b(x,1,1,x,10,1,'#5f5868',0);f.b(x,5,2,x,6,13,P.white2,0);}f.b(x0+2,5,12,x1-2,6,13,P.white2,0);f.b(x1-3,12,14,x1-1,12,15,'#5f5868',0);}}
  chairS(f,x0+13,cols[i][0],S.ch);});}
function shelfLv(f,lv){
 if(lv===1){f.b(0,38,1,7,45,15,P.white,1);f.x(1,39,2,7,44,7);f.x(1,39,9,7,44,14);return;}
 const S=[null,null,{c:P.woodL,b:P.wood,n:1},{c:P.woodL,b:P.wood,n:2},{c:P.white,b:P.white2,n:2},{c:P.woodL,b:P.wood,n:2,top:1},{c:'#6f6470',b:P.woodL,n:2,open:1},{c:'#e9dfd2',b:'#d6c8b4',n:2,crown:1},{c:P.white,b:P.white2,n:2,glass:1},{c:'#8c7666',b:'#7a6557',n:2,top:1,crown:1},{c:P.white,b:P.white2,n:2,bridge:1}][lv];
 const ys=S.n===2?[22,38]:[38];
 for(const y0 of ys){
  if(S.open){for(const [x,y] of [[0,y0],[5,y0],[0,y0+15],[5,y0+15]])f.b(x,y,1,x,y,40,S.c,0);for(const z of [1,9,17,25,33,40])f.b(0,y0,z,5,y0+15,z,S.b,1);continue;}
  f.b(0,y0,1,5,y0+15,40,S.c,2);f.x(1,y0+1,2,5,y0+14,39);for(const z of [1,9,17,25,33,40])f.b(1,y0+1,z,5,y0+14,z,S.b,1);
  if(S.crown){f.b(0,y0-1,41,6,y0+16,41,S.b,1);f.b(5,y0,1,6,y0+15,1,S.b,0);}
  if(S.top){f.b(0,y0,41,5,y0+15,47,S.c,2);f.b(5,y0+1,42,5,y0+7,46,S.b,0);f.b(5,y0+8,42,5,y0+14,46,S.b,0);f.s(6,y0+7,44,P.metalD);f.s(6,y0+8,44,P.metalD);}
  if(S.glass)for(const yy of [y0,y0+8])for(let z=2;z<=39;z++){f.s(5,yy,z,P.white,0);f.s(5,yy+7,z,P.white,0);}}
 if(S.bridge){f.b(0,22,41,5,53,47,P.white,1);f.b(5,23,42,5,52,46,P.white2,0);f.b(1,23,39,4,52,39,'#ffe9b8',0);}}
function boardLv(f,lv){const W=(x0,x1,z0,z1,c,j=4)=>f.b(x0,0,z0,x1,0,z1,c,j);const note=(x,z,c,s=2)=>W(x,x+s,z,z+s,c,0);
 switch(lv){
  case 1:W(5,14,24,33,'#c9a27a');note(7,30,P.yellow);note(10,26,P.pink);return;
  case 2:W(2,18,22,36,'#c9a27a');for(const [x,z,c] of [[3,33,P.yellow],[7,31,P.pink],[11,33,P.skyL],[4,26,P.lavL],[9,24,P.yellow],[14,28,P.skyL],[15,33,P.pink]])note(x,z,c);return;
  case 3:W(2,18,22,36,P.metal,0);W(3,17,23,35,'#fbfbfb',1);for(let x=5;x<=12;x++)f.s(x,0,31,P.skyD,0);for(let x=5;x<=10;x++)f.s(x,0,28,P.lavD,0);W(3,17,22,22,P.metalD,0);return;
  case 4:{const m='#7a7380';for(let x=4;x<=37;x++)for(let z=44;z<=73;z++){const fr=x===4||x===37||z===44||z===73;if(fr||(x-4)%4===0||(z-44)%4===0)f.t(x,0,z,m,0);}for(const [x,z,c] of [[8,58,P.skyL],[18,62,P.pink],[27,52,P.lavL],[12,47,P.yellow]]){for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)f.t(x+a,1,z+b,(a===0||a===6||b===0||b===6||b===1)?P.white:c,0);f.t(x+3,1,z+7,'#5f5868',0);}return;}
  case 5:W(2,18,22,36,P.white,0);for(let x=3;x<=17;x+=2)for(let z=23;z<=35;z+=2)f.s(x,0,z,P.white2,0);W(4,8,30,30,P.metalD,0);W(11,15,25,25,P.metalD,0);f.b(5,0,26,6,0,29,P.pink,1);f.b(12,0,26,13,0,28,P.skyL,1);return;
  case 6:{const rib='#f7f2ea',btn='#b49ccf',bg='#d9cbe8';const notes=[[4,26,3,3,P.yellow],[11,30,3,3,P.pink],[13,24,3,2,P.skyL]];for(let x=2;x<=18;x++)for(let z=22;z<=36;z++){const nt=notes.find(n=>x>=n[0]&&x<n[0]+n[2]&&z>=n[1]&&z<n[1]+n[3]);const a=((x+z)%6+6)%6===0,b=((x-z)%6+6)%6===0;f.s(x,0,z,nt?nt[4]:a&&b?btn:(a||b)?rib:bg,0);}return;}
  case 7:W(0,19,20,38,'#c9a27a');for(let x=1;x<=18;x++)f.s(x,0,36-((x-10)*(x-10)/30|0),P.metalD,0);for(const x of [2,7,11,15]){const z=34-((x-10)*(x-10)/30|0);W(x,x+2,z-4,z-1,P.white,0);W(x,x+2,z-3,z-1,[P.skyL,P.pink,P.lavL,P.yellow][x%4],0);}for(const [x,z,c] of [[2,23,P.yellow],[8,24,P.pink],[15,23,P.skyL]])note(x,z,c);return;
  case 8:W(2,18,22,36,'#e3e1e6',1);W(3,10,23,35,P.white,0);for(let z=24;z<=33;z+=2)for(let x=4;x<=9;x+=2)f.s(x,0,z,P.lavL,0);W(3,10,34,35,P.lav,0);for(const [x,z,c] of [[12,31,P.pink],[15,27,P.skyL],[12,24,P.yellow]])note(x,z,c);return;
  case 9:W(1,19,21,37,P.wood,0);W(2,18,22,36,'#c9a27a');for(const [x,z,c] of [[3,32,P.skyL],[8,30,P.pink],[13,32,P.lavL],[5,24,P.yellow],[12,24,P.white]])W(x,x+3,z,z+3,c,0);return;
  case 10:for(const [x0,z0,w,h,c,fr] of [[0,24,6,8,P.skyL,P.wood],[8,28,5,7,P.pink,P.white],[15,22,5,6,P.lavL,'#d8b66a'],[14,30,6,9,P.cream,P.wood],[2,34,4,4,P.yellow,P.white],[9,20,4,5,'#cfe2d6','#6f6470']]){W(x0,x0+w,z0,z0+h,fr,0);W(x0+1,x0+w-1,z0+1,z0+h-1,c,2);}}}
function beanLv(f,lv){const x0=32,y0=42;
 /* 낮은 방석 + 뒤쪽 등받이 쿠션 (모서리만 한 칸 깎음) */
 const seat=(x,y,W,D,c,o={})=>{const cd=o.cd||toneDk(c),sh=o.sh||6,bh=o.bh||11,bd=o.bd||3,col=o.col||(()=>c);
  for(let a=x;a<=x+W;a++)for(let b=y;b<=y+D;b++){const ex=Math.min(a-x,x+W-a),ey=Math.min(b-y,y+D-b);if(ex===0&&ey===0)continue;const top=(ex===0||ey===0)?sh-1:sh;for(let z=1;z<=top;z++)f.s(a,b,z,z===top?col(a,b,c):cd,0);}
  for(let a=x;a<=x+bd;a++)for(let b=y+1;b<=y+D-1;b++){const ey=Math.min(b-y,y+D-b),ex=Math.min(a-x,x+bd-a);const top=(ey<=1||ex===0&&a!==x)?bh-1:bh;for(let z=sh+1;z<=top;z++)f.s(a,b,z,z===top?col(a,b,c):cd,0);}};
 const face=(x,y,z,c,k)=>{if(k==='d'){f.rb(x,y,z,x+4,y+5,z+6,c,4,true);f.b(x+5,y+2,z+3,x+5,y+3,z+3,P.beak,0);f.s(x+4,y+1,z+4,P.eye,0);f.s(x+4,y+4,z+4,P.eye,0);}else{f.rb(x,y,z,x+4,y+5,z+6,c,4,true);f.s(x+1,y,z+7,c);f.s(x+1,y+5,z+7,c);f.s(x+5,y+2,z+2,P.bearL);f.s(x+5,y+3,z+2,P.bearL);f.s(x+4,y+1,z+4,P.eye,0);f.s(x+4,y+4,z+4,P.eye,0);}};
 switch(lv){
  case 1:{const X=2*x0,Y=2*y0;for(const [ox,oy,c,cd] of [[2,4,'#e6dccf','#d8ccbd'],[18,8,P.lavL,'#c8bae8']]){for(let a=0;a<=13;a++)for(let b=0;b<=13;b++){if((a===0||a===13)&&(b===0||b===13))continue;const top=(a===0||a===13||b===0||b===13)?5:6;for(let z=2;z<=top;z++)f.t(X+ox+a,Y+oy+b,z,z===top?c:cd,1);}f.t(X+ox+6,Y+oy+6,6,cd,0);f.t(X+ox+7,Y+oy+7,6,cd,0);}return;}
  case 2:seat(x0,y0,13,13,'#d9cfc4');return;
  case 3:seat(x0,y0,13,13,P.yellow);face(x0,y0+4,12,P.yellow,'d');return;
  case 4:seat(x0,y0,13,13,P.bear);face(x0,y0+4,12,P.bear,'b');return;
  case 5:seat(x0-2,y0-2,17,17,'#cfc6bd',{sh:7,bh:13,bd:4});return;
  case 6:f.rb(x0,y0,1,x0+13,y0+14,4,'#d9cfc4',1,'c');f.rb(x0+10,y0,5,x0+13,y0+14,11,'#d9cfc4',1,true);f.rb(x0+2,y0+2,5,x0+9,y0+12,5,'#e6dccf',1,true);return;
  case 7:seat(x0,y0,13,13,P.lavL);{const c=P.lavL,cd=toneDk(c);for(let a=x0+4;a<=x0+10;a++)for(let b=y0+15;b<=y0+20;b++){const e=(a===x0+4||a===x0+10)&&(b===y0+15||b===y0+20);if(e)continue;for(let z=1;z<=4;z++)f.s(a,b,z,z===4?c:cd,0);}}return;
  case 8:seat(x0-1,y0-1,15,15,'#f3ede5',{cd:'#e6ddd2',col:(a,b)=>rnd(a,b,8)>.5?'#f6f1ea':'#ece3d8'});return;
  case 9:seat(x0-2,y0-1,15,10,P.skyL);seat(x0-2,y0+10,15,10,P.lavL);return;
  case 10:seat(x0-1,y0-4,13,10,P.yellow);face(x0-1,y0-2,12,P.yellow,'d');seat(x0-1,y0+7,13,10,P.bear);face(x0-1,y0+9,12,P.bear,'b');}}


function zoffF(f,dz){return {s:(x,y,z,...r)=>f.s(x,y,z+dz,...r),t:(x,y,z,...r)=>f.t(x,y,z+2*dz,...r),b:(a,b,z,c,d,e,...r)=>f.b(a,b,z+dz,c,d,e+dz,...r),rb:(a,b,z,c,d,e,...r)=>f.rb(a,b,z+dz,c,d,e+dz,...r),x:(a,b,z,c,d,e,...r)=>f.x(a,b,z+dz,c,d,e+dz,...r),tb:(a,b,z,c,d,e,...r)=>f.tb(a,b,z+2*dz,c,d,e+2*dz,...r),tx:(a,b,z,c,d,e,...r)=>f.tx(a,b,z+2*dz,c,d,e+2*dz,...r),r:f.r};}
function mirXF(f,c){const mx=x=>c-x,mX=X=>2*c+1-X;return {s:(X,Y,...r)=>f.s(mx(X),Y,...r),t:(X,Y,...r)=>f.t(mX(X),Y,...r),b:(a,b,z,c2,d,...r)=>f.b(mx(c2),b,z,mx(a),d,...r),rb:(a,b,z,c2,d,...r)=>f.rb(mx(c2),b,z,mx(a),d,...r),x:(a,b,z,c2,d,...r)=>f.x(mx(c2),b,z,mx(a),d,...r),tb:(a,b,z,c2,d,...r)=>f.tb(mX(c2),b,z,mX(a),d,...r),tx:(a,b,z,c2,d,...r)=>f.tx(mX(c2),b,z,mX(a),d,...r)};}
function offF(f,dx,dy){return {s:(X,Y,...r)=>f.s(X+dx,Y+dy,...r),t:(X,Y,...r)=>f.t(X+2*dx,Y+2*dy,...r),b:(a,b,z,c,d,...r)=>f.b(a+dx,b+dy,z,c+dx,d+dy,...r),rb:(a,b,z,c,d,...r)=>f.rb(a+dx,b+dy,z,c+dx,d+dy,...r),x:(a,b,z,c,d,...r)=>f.x(a+dx,b+dy,z,c+dx,d+dy,...r),tb:(a,b,z,c,d,...r)=>f.tb(a+2*dx,b+2*dy,z,c+2*dx,d+2*dy,...r),tx:(a,b,z,c,d,...r)=>f.tx(a+2*dx,b+2*dy,z,c+2*dx,d+2*dy,...r)};}
function reflF(f,cx,cy,sg=1){const q=sg<0?1:0;const m=(X,Y,h)=>h?[2*cx+q+sg*(Y-2*cy),2*cy+q+sg*(X-2*cx)]:[cx+sg*(Y-cy),cy+sg*(X-cx)];
 const box=(fn,h)=>(x0,y0,z0,x1,y1,z1,...r)=>{const [a0,b0]=m(x0,y0,h),[a1,b1]=m(x1,y1,h);fn(Math.min(a0,a1),Math.min(b0,b1),z0,Math.max(a0,a1),Math.max(b0,b1),z1,...r);};
 return {s:(X,Y,...r)=>{const [a,b]=m(X,Y);f.s(a,b,...r);},t:(X,Y,...r)=>{const [a,b]=m(X,Y,1);f.t(a,b,...r);},b:box(f.b),rb:box(f.rb),x:box(f.x),tb:box(f.tb,1),tx:box(f.tx,1)};}
function arcLamp(f,x,y,c,shade,dome){const PX=2*x+2,PY=2*y+2,CX=PX-10.5,HX=PX-21;for(let z=6;z<=56;z++)for(const a of [0,1])for(const b of [0,1])f.t(PX+a,PY+b,z,c,0);for(let X=HX-1;X<=PX+2;X++)for(let Z=56;Z<=72;Z++){const d=Math.hypot((X+.5-CX-.5)/11.5,(Z-56)/13.5);if(Math.abs(d-1)<.085)for(const b of [0,1])f.t(X,PY+b,Z,c,0);}for(let Z=50;Z<=56;Z++)for(const a of [0,1])f.t(HX+a,PY+(Z&1)*0,Z,c,0),f.t(HX+a,PY+1,Z,c,0);const SX=HX+1,SY=PY+1;
 if(dome){for(let Z=42;Z<=49;Z++){const r=Z===49?2:5.2*Math.sqrt(Math.max(0,1-((Z-42)/8)**2))+.6;for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){const d=Math.hypot(a,b);if(d<=r&&(Z===42?d>r-1.2:d>r-1.4||Z===49))f.t(SX+a,SY+b,Z,c,0);}}for(const a of [0,-1])for(const b of [0,-1])f.t(SX+a,SY+b,42,'#ffe9b8',0);}
 else{for(let Z=41;Z<=49;Z++){const r=5.6-(Z-41)*.3;for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){const d=Math.hypot(a+.5,b+.5);if(d<=r&&(d>r-1.3||Z===49))f.t(SX+a,SY+b,Z,shade,0);}}}}

function floorLampLv(f,lv,x,y){const mD=P.metalD,c=P.cream;
 switch(lv){
  case 1:f.b(x,y,1,x+2,y+2,1,mD,0);f.b(x+1,y+1,2,x+1,y+1,27,mD,0);for(let z=54;z<=63;z++){const r=3.2+(63-z)*.12;for(let a=2*x-2;a<=2*x+7;a++)for(let b=2*y-2;b<=2*y+7;b++){const d=Math.hypot(a+.5-(2*x+3),b+.5-(2*y+3));if(d<=r&&(d>r-1.2||z===63))f.t(a,b,z,'#f3ece2',2);}}for(let z=56;z<=58;z++)f.t(2*x+2,2*y+2,z,'#ffe9b8',0),f.t(2*x+3,2*y+3,z,'#ffe9b8',0);return;
  case 2:f.b(x,y,1,x+2,y+2,1,mD,0);f.b(x+1,y+1,2,x+1,y+1,29,mD,0);f.rb(x-1,y-1,30,x+3,y+3,33,c,2,'c');return;
  case 3:f.b(x,y,1,x+3,y+3,2,'#f4f1ee',3);arcLamp(f,x,y,mD,c,0);return;
  case 4:{for(const [dx,dy] of [[-3,-3],[3,-3],[0,3]]){let px=null,py=null;for(let z=1;z<=21;z++){const k=(21-z)/20,ax=x+1+Math.round(dx*k),ay=y+1+Math.round(dy*k);if(px!==null&&px!==ax&&py!==ay)f.s(ax,py,z,P.woodL,0);f.s(ax,ay,z,P.woodL,0);px=ax;py=ay;}}f.b(x+1,y+1,22,x+1,y+1,24,mD,0);f.b(x+1,y+1,25,x+1,y+1,30,'#ffe9b8',0);for(let z=25;z<=31;z++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const d=Math.hypot(a,b);if(d<=3.2&&(d>2.2||z===31))f.s(x+1+a,y+1+b,z,z===31?'#f7f1e8':'#f3ece4',0);}}return;
  case 5:f.b(x,y,1,x+2,y+2,1,P.woodL,0);f.b(x+1,y+1,2,x+1,y+1,14,P.woodL,0);{const X=2*x+3,Y=2*y+3;for(let z=30;z<=65;z++){const r=6.4+Math.sin((z-30)/35*Math.PI)*2.8;for(let a=X-10;a<=X+10;a++)for(let b=Y-10;b<=Y+10;b++){const d=Math.hypot(a+.5-X,b+.5-Y);if(d<=r&&(d>r-1.5||z===30||z===65))f.t(a,b,z,z%4?'#fbf6ec':'#efe6d6',1);}}}return;
  case 6:f.b(x,y,1,x+2,y+2,1,mD,0);f.b(x+1,y+1,2,x+1,y+1,22,c,0);{const X=2*x+3,Y=2*y+3;for(let z=46;z<=57;z++){const k=(z-46)/11,r=10.5*Math.sqrt(Math.max(0,1-k*k));for(let a=X-11;a<=X+11;a++)for(let b=Y-11;b<=Y+11;b++){const d=Math.hypot(a+.5-X,b+.5-Y);if(d<=r&&(d>r-1.6||z===46||z===57))f.t(a,b,z,z===46?'#e9a9a9':P.pink,1);}}}return;
  case 7:f.b(x,y,1,x+2,y+2,1,mD,0);f.b(x+1,y+1,2,x+1,y+1,31,mD,0);for(const [dx,dz] of [[-4,30],[0,34],[4,27]]){f.b(Math.min(x+1,x+1+dx),y+1,dz-4,Math.max(x+1,x+1+dx),y+1,dz-4,mD,0);if(dx===0)f.b(x+1,y+1,31,x+1,y+1,dz-4,mD,0);f.rb(x+dx,y,dz-3,x+dx+2,y+2,dz,c,1,'c');}return;
  case 8:f.b(x,y,1,x+2,y+2,1,mD,0);f.b(x+1,y+1,2,x+1,y+1,26,mD,0);{const X=2*x+3,Y=2*y+3;for(let z=48;z<=63;z++){const r=3.6+(63-z)*.46;for(let a=X-11;a<=X+11;a++)for(let b=Y-11;b<=Y+11;b++){const d=Math.hypot(a+.5-X,b+.5-Y);if(d<=r&&(d>r-1.3||z===63))f.t(a,b,z,(Math.round(Math.atan2(b-Y,a-X)*3)+z)%2?'#d8bb92':'#c4a479',0);}}}return;
  case 9:f.b(x-2,y-2,9,x+4,y+4,9,P.woodL,1);f.b(x+1,y+1,1,x+1,y+1,8,P.woodL,0);f.b(x-1,y-1,1,x+3,y+3,1,P.woodL,0);f.b(x+1,y+1,10,x+1,y+1,27,mD,0);f.rb(x-1,y-1,28,x+3,y+3,32,c,2,'c');return;
  case 10:f.b(x,y,1,x+3,y+3,2,'#f4f1ee',3);arcLamp(f,x,y,'#d8b66a',null,1);}}
function potPlant(f,x,y,potH,n,pc){f.rb(x,y,1,x+n,y+n,potH,pc||P.pot,2,'c');f.b(x+1,y+1,potH,x+n-1,y+n-1,potH,'#7a5844',4);}
const PLB=[null,[-1,5,-1,5],[0,8,0,8],[-2,7,-2,7],[0,4,0,4],[-2,6,-2,6],[-1,5,-1,5],[-4,8,-2,7],[-2,9,0,6],[0,7,0,7],[-2,9,-2,8]];
function plantLv(f,lv,x,y){const G=[P.green1,P.green2,P.green3];
 const leaf=(a,b,z,c)=>f.s(a,b,z,c,6);
 switch(lv){
  case 1:plant(f,x,y,false);return;
  case 2:for(const [dx,dy,c] of [[0,0,'#e9dfd2'],[5,1,P.pink],[2,5,P.skyL]]){f.rb(x+dx,y+dy,1,x+dx+3,y+dy+3,3,c,1,'c');for(const [a,b,z] of [[1,1,4],[2,2,4],[1,2,5],[2,1,5],[1,1,6]])leaf(x+dx+a,y+dy+b,z,G[(a+b)%3]);}return;
  case 3:potPlant(f,x,y,7,5);f.b(x+2,y+2,8,x+3,y+3,10,P.green3,0);for(let k=0;k<6;k++){const a=k*1.05,r=4+(k%2);for(let t=0;t<=r;t++){const lx=Math.round(x+2.5+Math.cos(a)*t),ly=Math.round(y+2.5+Math.sin(a)*t),lz=8+Math.round(t*1.6-(t*t)/6)+k%3;leaf(lx,ly,lz,G[k%3]);if(t>=1){leaf(lx,ly,lz+1,G[(k+1)%3]);}}}return;
  case 4:potPlant(f,x,y,6,4,P.white);for(const [a,b,h] of [[1,1,16],[2,3,13],[3,2,18],[1,3,11],[3,1,14]]){f.b(x+a,y+b,7,x+a,y+b,7+h,P.green3,4);leaf(x+a,y+b,8+h,P.green2);}return;
  case 5:potPlant(f,x,y,8,5,'#cfc6bd');f.b(x+2,y+2,9,x+3,y+3,25,P.wood,1);for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let z=22;z<=31;z++){const d=Math.hypot(i,j,(z-27)*1.2);if(d<=4.6&&(d<=2.6||rnd(x+i,y+j,z)>.45))leaf(x+2+i,y+2+j,z,rnd(i,j,z)>.5?'#a9b59a':'#8fa07f');}return;
  case 6:potPlant(f,x,y,7,5);f.b(x+2,y+2,8,x+2,y+2,24,'#8a7060',0);for(const [i,j,z,c] of [[-2,0,12,'#55704f'],[2,1,15,'#4e6a49'],[1,-2,18,'#5f7b58'],[-1,2,20,'#55704f'],[2,-1,23,'#4e6a49'],[-2,-1,25,'#5f7b58'],[0,0,27,'#55704f']]){const a=x+2+i,b=y+2+j;f.rb(a-1,b-1,z,a+1,b+1,z+2,c,0,true);}return;
  case 7:plant(f,x,y,true);return;
  case 8:potPlant(f,x,y,9,6,'#e6dccf');{const X=2*x+7,Y=2*y+7;const ang=[-.3,-.15,0,.15,.3];ang.forEach((a,k)=>{const sx=Math.sin(a),cz=Math.cos(a),Yk=Y+(k%2?1:-1);let ex=X,ez=20;for(let t=0;t<=20;t++){ex=X+sx*t;ez=20+cz*t;f.t(Math.round(ex),Yk,Math.round(ez),'#7f9a6e',0);}for(let t=1;t<=17;t++){const w=Math.round(2.4*Math.sin(Math.PI*t/18));for(let o=-w;o<=w;o++){const px=ex+sx*t+cz*o,pz=ez+cz*t-sx*o;f.t(Math.round(px),Yk,Math.round(pz),o===0?'#6f8a5e':G[(k+(o>0?1:0))%3],0);}}});}return;
  case 9:{const w=P.woodL;for(const [a,b] of [[0,0],[7,0],[0,7],[7,7]])f.b(x+a,y+b,1,x+a,y+b,16,w,0);for(const z of [6,16])f.b(x,y,z,x+7,y+7,z,w,1);plant(f,x+1,y+1,false);for(const [dx,dy] of [[1,1],[4,4]]){f.rb(x+dx,y+dy,17,x+dx+2,y+dy+2,19,P.pot,1,'c');for(const [a,b,z] of [[1,1,20],[0,1,21],[1,0,21],[2,1,22]])leaf(x+dx+a,y+dy+b,z,G[(a+z)%3]);}return;}
  case 10:f.b(x-2,y-2,1,x+9,y+8,7,P.woodL,2);f.b(x-1,y-1,7,x+8,y+7,7,'#7a5844',4);for(let i=-1;i<=8;i++)for(let j=-1;j<=7;j++){const hgt=8+Math.floor(rnd(i,j,2)*6);for(let z=8;z<=hgt;z++)leaf(x+i,y+j,z,G[(i+j+z)%3]);if(rnd(i,j,9)>.88)f.s(x+i,y+j,hgt+1,[P.pink,P.yellow,P.lavL][(i+j)%3],0);}}}

function sofaLv(f,lv){
 const std=(y0,y1,col,colL,colD,n,leg,armH=13,backH=17)=>{if(leg)for(const [x,y] of [[1,y0+1],[17,y0+1],[1,y1-1],[17,y1-1]])f.b(x,y,1,x,y,2,leg,0);
   f.rb(0,y0,leg?3:1,18,y1,6,colD,2);f.rb(0,y0+5,7,5,y1-5,backH,col,2,true);f.rb(0,y0,7,18,y0+4,armH,col,2,true);f.rb(0,y1-4,7,18,y1,armH,col,2,true);
   const span=y1-y0-9,bd=k=>k*2<=n?y0+5+Math.floor(k*span/n):y1-4-Math.floor((n-k)*span/n);for(let k=0;k<n;k++){const a=bd(k),b=bd(k+1)-1;f.rb(6,a,7,18,b,9,colL,2,true);f.rb(1,a,10,6,b,backH-1,colL,2,true);}};
 switch(lv){
  case 1:{const y0=24,y1=53,c='#bfb4a8';f.b(0,y0,1,16,y1,6,c,1);f.b(0,y0,7,4,y1,15,c,1);f.b(0,y0,7,16,y0+3,11,c,1);f.b(0,y1-3,7,16,y1,11,c,1);f.b(5,y0+4,7,16,y1-4,8,'#d4cbc1',1);return;}
  case 2:std(24,53,P.sky,P.skyL,P.skyD,2,P.woodD);return;
  case 3:{const y0=22,y1=55,c='#e6dccf';f.b(0,y0,1,17,y1,8,c,1);f.b(0,y0,9,5,y1,17,c,1);f.b(0,y0,9,17,y0+3,13,c,1);f.b(0,y1-3,9,17,y1,13,c,1);for(let y=y0+4;y<y1-3;y++)f.s(17,y,5,'#d6c9b8',0);return;}
  case 4:std(20,57,'#cfc6bd','#ddd5cc','#b9afa5',3,P.metalD,11,16);for(let y=22;y<=55;y++)f.s(18,y,4,'#b9afa5',0);return;
  case 5:std(16,61,P.lav,P.lavL,P.lavD,3,P.woodD);f.rb(6,23,10,8,28,14,P.skyL,2,true);f.rb(6,49,10,8,54,14,P.yellow,2,true);for(let y=45;y<=56;y++){for(let x=10;x<=18;x++)f.s(x,y,10,(y%3===0)?P.skyL:P.sky,2);for(let z=5;z<=9;z++)f.s(19,y,z,(y%3===0)?P.skyL:P.sky,2);}return;
  case 6:std(16,61,'#b08d78','#c29f8a','#977563',3,P.woodD,12,16);return;
  case 7:{const c='#e9e1d6',cl='#f3ede4';for(let k=0;k<3;k++){const a=16+k*15,b=a+14;f.rb(0,a,1,18,b,6,c,1,'c');f.rb(0,a,7,5,b,14,c,1,true);f.rb(6,a+1,7,17,b-1,8,cl,1,true);}f.rb(1,20,9,4,26,13,P.skyL,1,true);f.rb(1,50,9,4,56,13,P.lavL,1,true);return;}
  case 8:std(16,61,'#a9b59a','#bcc7ae','#93a083',3,P.woodD,12,17);f.x(0,57,7,18,61,13);for(const [x,y] of [[26,58],[26,61]])f.b(x,y,1,x,y,2,P.woodD,0);f.rb(6,52,3,27,61,6,'#93a083',2);f.rb(6,52,7,27,61,9,'#bcc7ae',2,true);f.rb(6,61,7,27,61,12,'#a9b59a',2,true);return;
  case 9:{const c='#f1ebe2',cd='#e9e1d6',sd='#f6f1e9';for(let Y=28;Y<=127;Y++){const t=(Y+.5-78)/50,bulge=6*(1-t*t),xe=37+bulge,ea=Math.min(Y-28,127-Y);for(let X=0;X<=Math.floor(xe);X++){const fr=xe-X;let zt;if(X<=11){const k=Math.max(0,X-6)/6;zt=Math.round(33-k*k*4);}else zt=fr<1?15:fr<2?16:17;if(ea<4&&X>11)zt=Math.max(zt,Math.round(25-(fr<2?2-fr:0)*2));for(let z=2;z<=zt;z++){const base=z<=3;if(base&&(fr<1.5||X<1||ea<1))continue;f.t(X,Y,z,base?cd:(z===zt&&X>11&&ea>=4?sd:c),0);}}}f.rb(6,22,9,8,27,13,P.lavL,1,true);return;}
  case 10:std(14,63,'#8f7ca6','#a594b8','#7d6a94',3,P.woodD,13,18);for(const y of [19,35,51])for(let z=8;z<=9;z++)f.s(19,y,z,P.metalD,0);f.rb(6,20,10,8,25,15,P.skyL,2,true);f.rb(6,52,10,8,57,15,P.yellow,2,true);for(let y=40;y<=55;y++){for(let x=9;x<=18;x++)f.s(x,y,10,(y%3)?P.lavL:P.white,2);for(let z=5;z<=9;z++)f.s(19,y,z,(y%3)?P.lavL:P.white,2);}}}
function ltableLv(f,lv){const x0=26,ya=30,x1=36,yb=47,cx=31,cy=38.5;
 if(lv===1){f.b(x0,ya,5,x1,yb,5,'#e9dcc8',2);for(const [x,y] of [[x0+1,ya+1],[x1-1,ya+1],[x0+1,yb-1],[x1-1,yb-1]])f.b(x,y,1,x,y,4,P.metalD,0);return;}
 const oval=(c,z0,z1,j=0,s=1)=>{for(const q of ellCells(cx,cy,5.8*s,9.4*s))f.b(q[0],q[1],z0,q[0],q[1],z1,c,0);};
 const legs4=(c,z1=7,ins=0)=>{for(const [x,y] of [[x0+ins,ya+ins],[x1-ins,ya+ins],[x0+ins,yb-ins],[x1-ins,yb-ins]])f.b(x,y,1,x,y,z1,c,0);};
 switch(lv){
  case 2:f.rb(x0,ya,8,x1,yb,9,P.woodL,2);legs4(P.wood);f.b(x0,ya,3,x1,yb,3,P.wood,0);f.x(x0+1,ya+1,3,x1-1,yb-1,3);return;
  case 3:oval(P.woodL,8,9);f.b(cx-1,38,1,cx,39,7,P.wood,0);f.b(cx-3,36,1,cx+2,41,1,P.wood,0);return;
  case 4:legs4('#6f6470');f.b(x0,ya,7,x1,ya,7,'#6f6470',0);f.b(x0,yb,7,x1,yb,7,'#6f6470',0);f.b(x0,ya,8,x1,yb,9,'#e4eef6',3);return;
  case 5:f.b(x0,ya,1,x1,yb,9,P.white,1);f.b(x0,ya,9,x1,yb,9,P.woodL,1);for(const y of [ya+8,yb])for(let z=2;z<=7;z++)f.s(x1,y,z,P.white2,0);f.b(x1+1,ya+3,5,x1+1,ya+5,5,P.metal,0);f.b(x1+1,yb-5,5,x1+1,yb-3,5,P.metal,0);return;
  case 6:{const r='#d8bb92',rd='#c4a479';const cs=ellCells(cx,cy,5.4,8.9);const S=new Set(cs.map(c=>c[0]+','+c[1]));for(const [x,y] of cs){const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!S.has((x+a)+','+(y+b)));for(let z=1;z<=7;z++)if(edge||z===1)f.s(x,y,z,(x+y+z)%2?r:rd,0);}oval(P.woodL,8,9);return;}
  case 7:{const g='#d8b66a';legs4(g,7,1);f.b(x0+1,ya+1,7,x1-1,ya+1,7,g,0);f.b(x0+1,yb-1,7,x1-1,yb-1,7,g,0);f.b(x0,ya,8,x1,yb,9,'#f4f1ee',3);for(let k=0;k<12;k++)f.s(x0+1+k%10,ya+2+k,9,'#e2dcdc',0);return;}
  case 8:f.rb(x0,ya,8,x1,yb,9,P.woodL,2);legs4(P.white2);f.rb(x1+2,ya+3,5,x1+7,ya+11,6,P.woodL,1);for(const [x,y] of [[x1+2,ya+3],[x1+7,ya+3],[x1+2,ya+11],[x1+7,ya+11]])f.b(x,y,1,x,y,4,P.white2,0);return;
  case 9:oval('#8c7666',8,9);for(const [dx,dy] of [[-3,-6],[3,-6],[-3,6],[3,6]])f.b(Math.round(cx+dx),Math.round(cy+dy),1,Math.round(cx+dx),Math.round(cy+dy),7,'#7a6557',0);return;
  case 10:oval("#f4f1ee",8,9,0,1.03);f.b(cx-2,36,1,cx+1,41,7,'#d8b66a',0);f.b(cx-3,35,1,cx+2,42,1,'#d8b66a',0);for(let x=x0+2;x<=x0+5;x++)for(let y=ya+9;y<=ya+15;y++)if(x===x0+2||x===x0+5||y===ya+9||y===ya+15)f.s(x,y,10,'#d8b66a',0);}}
function tvLv(f,lv){
 const stand=(c,cd,x0=40,x1=72,leg=P.woodD,legs=1)=>{if(legs)for(const [x,y] of [[x0+1,1],[x1-1,1],[x0+1,7],[x1-1,7]])f.b(x,y,1,x,y,2,leg,0);f.rb(x0,0,legs?3:1,x1,8,8,c,2);for(let x=x0;x<=x1;x++)f.s(x,8,legs?5:4,cd,0);for(const x of [51,61])for(let z=legs?3:1;z<=8;z++)f.s(x,8,z,cd,0);for(const x of [45,56,67])f.s(x,8,7,P.metalD,0);};
 const tv=(x0,x1,z0,z1,wall)=>{if(!wall){const m=(x0+x1)>>1;f.b(m-4,2,9,m+4,4,9,P.metalD,0);f.b(m,1,10,m,1,z0-1,P.metalD,0);}f.b(x0,0,z0,x1,1,z1,P.black,0);f.b(x0+1,1,z0+1,x1-1,1,z1-1,'#c8b8ec',8);for(let x=x0+1;x<=x1-1;x++){f.s(x,1,z1-1,'#a99ad8',0);f.s(x,1,z0+3+(x%3),P.sky1,0);}};
 switch(lv){
  case 1:f.b(40,0,1,72,8,8,'#e9dfd2',1);for(const x of [50,62])f.b(x,8,2,x,8,7,'#d6c8b4',0);tv(49,63,11,19);return;
  case 2:stand(P.white,P.white2);tv(47,65,11,22);return;
  case 3:stand(P.woodL,P.wood);tv(43,69,12,26);return;
  case 4:stand(P.wood,P.woodD);tv(43,69,12,26);return;
  case 5:stand(P.white,P.white2,40,72,P.white2);tv(41,71,11,28);return;
  case 6:stand(P.woodL,P.wood,40,72,null,0);tv(41,71,13,29,1);return;
  case 7:stand('#8c7666','#7a6557');tv(41,71,11,28);f.b(49,2,9,61,4,10,'#5f5868',0);for(let x=50;x<=60;x+=2)f.s(x,5,10,'#7a7380',0);return;
  case 8:stand(P.white,P.white2);f.b(43,0,12,69,1,26,'#e3d6c6',0);f.b(44,1,13,68,1,25,'#efe3d0',0);for(let x=46;x<=66;x++)for(let z=15;z<=23;z++)if(Math.hypot(x-56,(z-17)*1.6)<6)f.s(x,1,z,(Math.abs(x-56)+z)%2?P.lavL:P.skyL,0);f.b(46,1,15,66,1,15,'#a9bf9a',0);return;
  case 9:stand('#e9dfd2','#d6c8b4',38,74);tv(39,73,11,29);f.b(49,2,9,61,4,10,'#5f5868',0);for(let x=38;x<=74;x++)f.s(x,1,30,'#ffe9b8',0);return;
  case 10:stand('#6f6a72','#5f5868',38,74,null,0);tv(39,73,12,30,1);for(const x of [35,75]){f.b(x,1,1,x+2,4,14,'#5f5868',0);f.b(x,5,9,x+2,5,12,'#7a7380',0);f.s(x+1,5,10,P.metalD,0);}for(let x=38;x<=74;x++)f.s(x,0,11,'#c8b8ec',0);}}
function potS(f,x,y,z){f.rb(x,y,z,x+2,y+2,z+2,P.pot,1,'c');for(const [a,b,c] of [[1,1,3],[0,1,4],[1,0,4],[2,1,4],[1,1,5]])f.s(x+a,y+b,z+c,[P.green1,P.green2,P.green3][(a+c)%3],5);}
function lshelfLv(f,lv){const deco=(z)=>{books(f,42,0,50,z+1,false);f.rb(56,0,z+1,58,2,z+5,P.yellow,2);f.rb(62,0,z+1,65,2,z+4,P.sky,2);};
 switch(lv){
  case 1:f.b(48,0,32,64,3,32,P.wood,2);books(f,50,0,54,33,false);potS(f,58,0,33);f.b(61,0,33,63,0,36,P.white,0);f.b(62,0,34,62,0,35,P.skyL,0);return;
  case 2:f.b(40,0,32,72,3,32,P.wood,2);deco(32);return;
  case 3:f.b(40,0,32,72,3,32,P.wood,2);f.b(44,0,39,68,3,39,P.wood,2);deco(32);f.rb(48,0,40,50,2,43,P.pink,2);potS(f,60,0,33);return;
  case 4:f.b(40,0,32,72,3,32,P.woodL,2);for(const x of [43,69])f.b(x,0,30,x,2,31,'#5f5868',0);deco(32);return;
  case 5:for(const x0 of [42,52,62]){f.b(x0,0,31,x0+8,4,38,P.white,1);f.x(x0+1,1,32,x0+8,4,37);}books(f,43,0,47,32,false);f.rb(54,1,32,56,3,35,P.pink,2);potS(f,64,0,32);return;
  case 6:f.b(40,0,32,72,2,32,P.woodL,1);f.b(40,2,33,72,2,33,P.woodL,0);for(const [x,w,h,c] of [[42,6,8,P.skyL],[50,5,6,P.pink],[57,7,9,P.lavL],[66,5,7,P.yellow]]){f.b(x,0,33,x+w,1,33+h,P.white,0);f.b(x+1,1,34,x+w-1,1,32+h,c,2);}return;
  case 7:for(const z of [30,36,42])f.b(42,0,z,70,3,z,P.wood,2);deco(30);books(f,58,0,66,37,false);f.rb(46,0,37,48,2,40,P.lavL,2);potS(f,48,0,37);return;
  case 8:{const ins=(x,z,R)=>Math.abs(z)<=R*.866&&Math.abs(x)+Math.abs(z)*.577<=R;for(const [cx,cz] of [[47,34],[56,38],[65,34]]){const X=2*cx,Z=2*cz;for(let a=-11;a<=11;a++)for(let b=-10;b<=10;b++)if(ins(a,b,10)&&!ins(a,b,8))for(let y=0;y<=7;y++)f.t(X+a,y,Z+b,(y===7)?'#d8c3a5':P.woodL,1);}books(f,45,0,49,31,false);f.rb(55,1,35,57,3,38,P.sky,2);potS(f,64,0,31);return;}
  case 9:for(const z of [30,38])f.b(40,0,z,72,4,z,'#8c7666',2);for(let x=41;x<=71;x++){f.s(x,1,29,'#ffe9b8',0);f.s(x,1,37,'#ffe9b8',0);}deco(30);books(f,56,0,66,39,false);return;
  case 10:f.b(38,0,32,74,6,44,P.white,1);for(const x of [50,62])for(let z=32;z<=44;z++)f.s(x,6,z,P.white2,0);for(const x of [49,51,61,63])f.b(x,7,33,x,7,36,P.metal,0);for(let x=38;x<=74;x++)f.s(x,6,31,'#ffe9b8',0);}}
function clockLv(f,lv,x,z){const cx=2*x+5,cz=2*z+5,H='#4a4552';
 const px=(a,b,c,y0=0,y1=1)=>{for(let y=y0;y<=y1;y++)f.t(a,y,b,c,0);};
 const disc=(X,Z,r,c,ring,rw=1.6,y1=1)=>{for(let a=Math.floor(X-r-1);a<=X+r+1;a++)for(let b=Math.floor(Z-r-1);b<=Z+r+1;b++){const d=Math.hypot(a+.5-X,b+.5-Z);if(d<=r+.25)px(a,b,ring&&d>r-rw?ring:c,0,ring&&d>r-rw?y1+0:y1);}};
 const hands=(X,Z,h,m,c=H)=>{for(let k=0;k<=h;k++)f.t(X,2,Z+k,c,0);for(let k=0;k<=m;k++)f.t(X+k,2,Z,c,0);f.t(X,2,Z,c,0);};
 const ticks=(X,Z,r,n,c,big)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=big&&i%(n/4)===0;f.t(Math.floor(X+Math.sin(a)*r),1,Math.floor(Z+Math.cos(a)*r),c,0);if(q)f.t(Math.floor(X+Math.sin(a)*(r-1)),1,Math.floor(Z+Math.cos(a)*(r-1)),c,0);}};
 const rect=(a0,b0,a1,b1,c,fr,fw=1)=>{for(let a=a0;a<=a1;a++)for(let b=b0;b<=b1;b++){const e=a<a0+fw||a>a1-fw||b<b0+fw||b>b1-fw;px(a,b,e&&fr?fr:c);}};
 switch(lv){
  case 1:rect(cx-5,cz-5,cx+5,cz+5,'#fbf8f4','#d9d3cc');ticks(cx,cz,3.6,4,'#b9b2c2');hands(cx,cz,3,2);return;
  case 2:rect(cx-7,cz-7,cx+7,cz+7,'#fbf8f4','#5f5868',2);ticks(cx,cz,4.6,12,'#9a93a3',1);hands(cx,cz,4,3);return;
  case 3:disc(cx,cz,8,'#fbf8f4',P.woodL,2);ticks(cx,cz,5.2,4,P.wood);hands(cx,cz,4,3);return;
  case 4:disc(cx,cz,10,'#fbf8f4',P.lav,2.2);ticks(cx,cz,6.8,12,P.lavD,1);hands(cx,cz,5,4,P.lavD);return;
  case 5:for(const sx of [-6,6]){disc(cx+sx,cz+7,3.4,P.bear);disc(cx+sx,cz+7,1.7,P.bearL);}disc(cx,cz,8,P.bear);disc(cx,cz-1.5,5.4,P.bearL);f.t(cx-3,2,cz+3,P.eye,0);f.t(cx+3,2,cz+3,P.eye,0);hands(cx,cz-2,3,3,P.bearD||'#6b4f3f');return;
  case 6:disc(cx,cz,8,P.yellow);for(let a=-3;a<=3;a++)for(let b=-5;b<=-3;b++)if(Math.abs(a)<=3-(b===-5?1:0))f.t(cx+a,2,cz+b,P.beak,0);f.t(cx-3,2,cz+2,P.eye,0);f.t(cx+3,2,cz+2,P.eye,0);ticks(cx,cz,6.4,4,'#e8b75c');return;
  case 7:{const g='#d8b66a';for(let i=0;i<24;i++){const a=i/24*Math.PI*2,L=i%2?11:13;for(let r=8;r<=L;r+=.5)px(Math.round(cx+Math.sin(a)*r),Math.round(cz+Math.cos(a)*r),g,0,0);if(i%2===0)disc(cx+Math.sin(a)*13,cz+Math.cos(a)*13,.9,g);}disc(cx,cz,7.4,'#fbf8f4',g,1.6);ticks(cx,cz,4.6,4,g);hands(cx,cz,3,3);return;}
  case 8:{const w=P.wood,d=P.woodD;for(let a=-8;a<=8;a++)for(let b=-10;b<=5;b++)px(cx+a,cz+b,w);for(let b=0;b<=9;b++)for(let a=-(10-b);a<=10-b;a++)px(cx+a,cz+6+b,Math.abs(a)>=8-b?d:w);for(let a=-2;a<=2;a++)for(let b=9;b<=11;b++)f.t(cx+a,2,cz+b-2,d,0);disc(cx,cz-1,5,'#fbf8f4',P.woodL,1.2);hands(cx,cz-1,3,2);
   for(const [sx,L] of [[-4,9],[4,6]]){for(let b=1;b<=L;b++)f.t(cx+sx,1,cz-10-b,'#c9a35a',0);for(let b=0;b<3;b++)px(cx+sx,cz-11-L-b,'#b88a4a');}return;}
  case 9:{const w=P.woodD;for(let a=-7;a<=7;a++)for(let b=-21;b<=8;b++){const e=Math.abs(a)>=6||b<=-20||b>=7;px(a+cx,b+cz,e?w:(b<-6?'#efe3d0':w));}for(let a=-5;a<=5;a++)px(cx+a,cz+9,w);for(let a=-3;a<=3;a++)px(cx+a,cz+10,w);disc(cx,cz+1,5,'#fbf8f4','#d8b66a',1.2);hands(cx,cz+1,3,2);for(let b=-7;b>=-14;b--)f.t(cx,2,cz+b,'#d8b66a',0);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.hypot(a,b)<=2.2)f.t(cx+a,2,cz-16+b,'#d8b66a',0);return;}
  case 10:disc(cx,cz,13.5,'#fbf8f4','#6f6a72',1.3);ticks(cx,cz,11,12,'#6f6a72',1);hands(cx,cz,7,9,'#6f6a72');f.t(cx,2,cz,'#e07f8f',0);}}

function dChair(f,x0,ya,side,c,st){const x1=x0+8,yb=ya+9,yback=side<0?ya:yb;
 if(st==='ingolf')return ingolfChair(f,x0,ya,side,c);
 const leg=st==='metal'?'#6f6470':st==='velvet'?'#d8b66a':st==='rattan'?P.woodL:P.wood;
 for(const [x,y] of [[x0,ya],[x1,ya],[x0,yb],[x1,yb]])f.b(x,y,1,x,y,8,leg,0);
 if(st==='bench')return;
 const seat=st==='metal'?'#6f6470':st==='rattan'?'#d8bb92':c;f.rb(x0,ya,9,x1,yb,10,seat,1,'c');
 if(st==='metal'){f.b(x0,yback,11,x1,yback,20,'#6f6470',0);f.x(x0+1,yback,12,x1-1,yback,19);for(let x=x0+1;x<x1;x+=2)f.b(x,yback,12,x,yback,19,'#6f6470',0);return;}
 if(st==='rattan'){for(let x=x0;x<=x1;x++)for(let z=11;z<=20;z++)if(x===x0||x===x1||z===20||(x+z)%2)f.s(x,yback,z,(x+z)%2?'#d8bb92':'#c4a479',0);return;}
 {const inn=yback+(side<0?1:-1),dk=toneDk(c);for(let z=11;z<=19;z++)for(let x=x0;x<=x1;x++){const top=z===19,cor=top&&(x===x0||x===x1);if(cor)continue;const edge=x===x0||x===x1||top;f.s(x,yback,z,edge?dk:c,0);if(z>=12&&z<=18&&x>x0&&x<x1)f.s(x,inn,z,c,0);}
  for(let x=x0;x<=x1;x++){f.s(x,ya,10,dk,0);f.s(x,yb,10,dk,0);}for(let y=ya;y<=yb;y++){f.s(x0,y,10,dk,0);f.s(x1,y,10,dk,0);}
  if(st==='velvet')for(let x=x0+2;x<x1-1;x+=2)f.s(x,inn,15,dk,0);}}
function diningLv(f,lv){const tx=32,ty=54;
 if(lv===1){const t2=36;f.rb(t2,ty,14,t2+15,ty+14,15,P.woodL,2);for(const [x,y] of [[t2+1,ty+1],[t2+14,ty+1],[t2+1,ty+13],[t2+14,ty+13]])f.b(x,y,1,x,y,13,P.wood,0);
   for(const y of [ty-6,ty+15]){for(const [a,b] of [[t2+5,y],[t2+10,y],[t2+5,y+4],[t2+10,y+4]])f.b(a,b,1,a,b,8,P.wood,0);f.b(t2+5,y,9,t2+10,y+4,9,P.woodL,1);}return;}
 const S=[null,null,{t:P.woodL,l:P.wood,ch:'ingolf'},{t:P.woodL,l:P.wood,ch:'bench'},{t:P.white,l:P.white2,ch:'fabric'},{t:'#e3cfb0',l:'#cdb895',ch:'fabric'},{t:P.wood,l:'#6f6470',ch:'metal'},{t:'#f4f1ee',l:P.woodL,ch:'fabric'},{t:'#8c7666',l:'#7a6557',ch:'rattan'},{t:P.woodL,l:P.wood,ch:'fabric',pend:1},{t:'#f4f1ee',l:'#d8b66a',ch:'velvet',pend:2}][lv];
 f.rb(tx,ty,14,tx+23,ty+14,15,S.t,2,lv===7||lv===10?false:false);if(lv===7||lv===10)for(let k=0;k<20;k++)f.s(tx+2+k,ty+3+(k*7)%9,15,'#e2dcdc',0);
 if(S.l==='#6f6470'){for(const x of [tx+1,tx+22]){f.b(x,ty+1,1,x,ty+13,1,S.l,0);f.b(x,ty+1,1,x,ty+1,13,S.l,0);f.b(x,ty+13,1,x,ty+13,13,S.l,0);}}
 else if(lv===10){f.b(tx+3,ty+5,1,tx+5,ty+9,13,S.l,0);f.b(tx+18,ty+5,1,tx+20,ty+9,13,S.l,0);}
 else for(const [x,y] of [[tx+1,ty+1],[tx+22,ty+1],[tx+1,ty+13],[tx+22,ty+13]])f.b(x,y,1,x,y,13,S.l,0);
 const cols=[[P.lav,P.sky],[P.sky,P.lav]];
 if(S.ch==='bench'){f.rb(tx+2,ty-7,8,tx+21,ty-3,9,S.t,1);for(const [x,y] of [[tx+3,ty-6],[tx+20,ty-6],[tx+3,ty-4],[tx+20,ty-4]])f.b(x,y,1,x,y,7,S.l,0);for(const x0 of [tx+2,tx+13])ingolfChair(f,x0,ty+12,1,x0===tx+2?P.sky:P.lav);}
 else for(const [x0,side,c] of [[tx+2,-1,P.lav],[tx+13,-1,P.sky],[tx+2,1,P.sky],[tx+13,1,P.lav]])dChair(f,x0,side<0?ty-7:ty+12,side,S.ch==='fabric'?(c===P.lav?'#ddd3c6':'#e8e0d5'):S.ch==='velvet'?(c===P.lav?P.lav:P.sky):c,S.ch);
 if(S.pend===1){const x=tx+11;f.b(x,ty+7,32,x+1,ty+7,47,'#5f5868',0);for(let z=27;z<=31;z++){const r=z===31?1:1+(31-z)*.7;for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)if(Math.hypot(a-.5,b)<=r+.3)f.s(x+a,ty+7+b,z,P.cream,0);}f.b(x,ty+7,26,x+1,ty+7,26,'#ffe9b8',0);}
 if(S.pend===2){for(const x of [tx+6,tx+17]){f.b(x,ty+7,32,x,ty+7,47,'#5f5868',0);for(let z=27;z<=31;z++){const r=z===31?1:1+(31-z)*.7;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(Math.hypot(a,b)<=r)f.s(x+a,ty+7+b,z,'#d8b66a',0);}f.s(x,ty+7,26,'#ffe9b8',0);}}}
function islandLv(f,lv){const x0=32,x1=55,y0=20,y1=35;
 const top=(c,j=2,ov=1)=>f.rb(x0-ov,y0-ov,18,x1+ov,y1+ov,18,c,j);
 switch(lv){
  case 1:for(const [x,y] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]])f.b(x,y,1,x,y,17,P.wood,0);f.b(x0,y0,5,x1,y1,5,P.woodL,1);top(P.woodL);return;
  case 2:f.rb(x0,y0,1,x1,y1,17,P.white,1);top('#f1e6dc');for(const x of [36,41,46,51])for(let z=3;z<=15;z++)f.s(x,y1,z,P.white2,0);return;
  case 3:f.rb(x0,y0,1,x1,y1,17,P.white,1);top('#f1e6dc');for(const z of [6,11])for(let x=x0;x<=x1;x++)f.s(x,y1,z,P.white2,0);for(const z of [4,9,14])f.b(42,y1+1,z,45,y1+1,z,P.metal,0);return;
  case 4:f.rb(x0,y0,1,x1,y1,17,P.white,1);top(P.woodL,2);for(const x of [36,41,46,51])for(let z=3;z<=15;z++)f.s(x,y1,z,P.white2,0);return;
  case 5:{const m='#6f6470';for(const [x,y] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]])f.b(x,y,1,x,y,17,m,0);f.b(x0,y0,6,x1,y1,6,P.wood,1);for(const x of [x0,x1])f.b(x,y0,6,x,y1,6,m,0);top(P.wood);return;}
  case 6:for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=1;z<=17;z++)if(x===x0||x===x1||y===y0||y===y1)f.s(x,y,z,((x+y)%3===0||z%3===0)?P.white2:P.skyL,1);top(P.white);return;
  case 7:f.rb(x0,y0,1,x1,y1,17,'#a9bf9a',1);top('#f1e6dc');for(const x of [36,41,46,51])for(let z=3;z<=15;z++)f.s(x,y1,z,'#93a786',0);for(const x of [34,39,43,44,48,53])f.s(x,y1+1,14,'#d8b66a',0);return;
  case 8:f.rb(x0,y0,1,x1,y1,17,P.white,1);top('#f4f1ee',3);for(let k=0;k<16;k++)f.s(x0+2+k,y0+2+(k*5)%12,18,'#e2dcdc',0);for(const x of [36,41,46,51])for(let z=3;z<=15;z++)f.s(x,y1,z,P.white2,0);return;
  case 9:f.rb(x0,y0,1,x1,y1,17,'#8c7666',1);for(let x=x0;x<=x1;x++)if((x<=43?(x-x0):(x1-x))%2===0)for(let z=2;z<=16;z++)f.s(x,y1,z,'#7a6557',0);top('#f4f1ee',3);return;
  case 10:f.b(x0,y0,1,x1,y1,17,P.white,1);f.b(x0-1,y0-1,1,x0-1,y1+1,18,'#f4f1ee',3);f.b(x1+1,y0-1,1,x1+1,y1+1,18,'#f4f1ee',3);top('#f4f1ee',3);for(let k=0;k<16;k++)f.s(x0+2+k,y0+2+(k*5)%12,18,'#e2dcdc',0);
   for(const x of [38,48]){f.b(x,27,34,x+1,28,47,'#5f5868',0);for(let z=29;z<=33;z++){const r=z===33?1:z>=31?2:2;for(let a=-r;a<=r+1;a++)for(let b=-r;b<=r+1;b++){const cor=(a===-r||a===r+1)&&(b===-r||b===r+1);if(cor&&z>=31)continue;f.s(x+a,27+b,z,'#d8b66a',0);}}f.b(x,27,28,x+1,28,28,'#ffe9b8',0);}}}
function fridgeBase(f,lv){const WD=lv>=5&&lv<=9,X0=WD?42:44,X1=WD?59:57,Y=13;
 const body=(c,cd,split=24,h=36)=>{f.b(X0,0,1,X1,Y,h,c,1);if(split)for(let x=X0;x<=X1;x++)f.s(x,Y,split,cd,0);};
 const handle=(x,z0,z1,c=P.metalD)=>f.b(x,Y+1,z0,x,Y+1,z1,c,0);
 switch(lv){
  case 1:body(P.metal,P.metalD);handle(46,14,22,P.white);handle(46,26,33,P.white);return;
  case 2:body(P.white,P.white2);handle(46,14,22);handle(46,26,33);return;
  case 3:{const c=P.lavL;for(let x=X0;x<=X1;x++)for(let z=1;z<=34;z++){if((x===X0||x===X1)&&(z>32))continue;f.b(x,0,z,x,Y,z,c,1);}for(let x=X0+1;x<X1;x++)f.s(x,0,35,c,1),f.s(x,Y,35,c,1);for(let x=X0;x<=X1;x++)f.s(x,Y,24,P.lavD,0);f.b(55,Y+1,26,55,Y+1,29,'#d8b66a',0);f.b(55,Y+1,18,55,Y+1,22,'#d8b66a',0);f.b(X0+1,1,1,X0+1,1,0,P.metalD,0);return;}
  case 4:f.b(X0,0,1,X1,Y,23,'#d8c7b2',1);f.b(X0,0,25,X1,Y,36,'#e9ddcc',1);for(let x=X0;x<=X1;x++)f.s(x,Y,24,P.metalD,0);handle(46,14,22);handle(46,26,33);return;
  case 5:body(P.white,P.white2,0,40);for(let z=1;z<=40;z++)f.s(50,Y,z,P.white2,0);handle(49,16,28,P.metal);handle(52,16,28,P.metal);f.b(45,Y,24,48,Y,30,P.white2,0);return;
  case 6:{const cs=['#e9ddcc','#d8e2ee','#e9ddcc','#d8e2ee'];f.b(X0,0,1,X1,Y,40,P.white,1);[[X0,50,22,40],[51,X1,22,40],[X0,50,1,20],[51,X1,1,20]].forEach(([a,b,z0,z1],i)=>f.b(a,Y,z0,b,Y,z1,cs[i],1));for(let z=1;z<=40;z++)f.s(50,Y,z,P.white2,0);for(let x=X0;x<=X1;x++)f.s(x,Y,21,P.white2,0);return;}
  case 7:{const cs=['#efe3d0','#efe3d0','#d9e3d3','#d9e3d3'];f.b(X0,0,1,X1,Y,40,P.white,1);[[X0,50,22,40],[51,X1,22,40],[X0,50,1,20],[51,X1,1,20]].forEach(([a,b,z0,z1],i)=>f.b(a,Y,z0,b,Y,z1,cs[i],1));for(let z=1;z<=40;z++)f.s(50,Y,z,P.white2,0);for(let x=X0;x<=X1;x++)f.s(x,Y,21,P.white2,0);f.b(45,Y,28,48,Y,33,'#6f6a72',0);f.b(46,Y,29,47,Y,31,'#c9dcf3',0);return;}
  case 8:{f.b(X0,0,1,X1,Y,40,'#e8e8ee',1);for(let z=1;z<=40;z++)f.s(50,Y,z,'#d4d4dc',0);for(let x=X0;x<=X1;x++)f.s(x,Y,21,'#d4d4dc',0);for(let x=X0;x<=X1;x++)for(let z=22;z<=40;z++)if((x-z)%7===0)f.s(x,Y,z,'#f6f6fa',0);return;}
  case 9:{f.b(X0,0,1,X1,Y,40,P.white,1);for(let z=1;z<=40;z++)f.s(50,Y,z,P.white2,0);for(let x=X0;x<=X1;x++)f.s(x,Y,21,P.white2,0);f.b(52,Y,26,56,Y,37,'#3f3a46',0);for(const [x,z,c] of [[53,27,P.pink],[55,28,P.yellow],[53,31,P.skyL],[54,34,P.green2]])f.b(x,Y,z,x,Y,z+1,c,0);for(let z=26;z<=37;z++)f.s(52,Y,z,'#ffe9b8',0);return;}
  case 10:f.b(X0-1,0,1,X1+1,Y,47,P.woodL,2);for(let z=1;z<=47;z++)f.s(50,Y,z,P.wood,0);for(const z of [21,40])for(let x=X0-1;x<=X1+1;x++)f.s(x,Y,z,P.wood,0);f.b(49,Y+1,24,49,Y+1,34,P.metalD,0);f.b(51,Y+1,24,51,Y+1,34,P.metalD,0);}}
function fridgeLv(f,lv){fridgeBase(f,lv);const WD=lv>=5&&lv<=9,X0=WD?42:44,X1=WD?59:57,Y=13,SCR='#5d5866';
 const kick=(a=X0,b=X1)=>{for(let x=a;x<=b;x++)f.s(x,Y,1,x%2?'#c9c2c8':'#b4adb4',0);};
 const disp=(x,z)=>{f.b(x,Y,z,x+2,Y,z+1,SCR,0);f.s(x+1,Y,z+1,P.skyL,0);f.s(x+2,Y,z,'#9fd3b0',0);};
 const groove=(x,z0,z1,c)=>{for(let z=z0;z<=z1;z++)f.s(x,Y,z,c,0);};
 switch(lv){
  case 1:case 2:kick();disp(52,31);for(const z of [14,22,26,33])f.s(46,Y+1,z,P.metal,0);break;
  case 3:f.b(48,Y,31,51,Y,31,'#d8b66a',0);f.s(49,Y,32,'#f3d98f',0);break;
  case 4:kick();disp(52,31);break;
  case 5:kick();f.b(45,Y,24,48,Y,30,'#8f8a93',0);f.b(45,Y,24,48,Y,24,'#e6e1dc',0);f.b(46,Y,27,47,Y,28,'#7a7480',0);disp(45,32);break;
  case 6:case 7:case 9:kick();groove(49,23,39,'#d9d2cc');groove(51,23,39,'#d9d2cc');groove(49,2,19,'#d9d2cc');groove(51,2,19,'#d9d2cc');for(let x=X0;x<=X1;x++)f.s(x,Y,40,'#e6e1dc',0);break;
  case 8:{kick();for(const [a,b] of [[X0,49],[51,X1]]){for(let x=a;x<=b;x++)for(const z of [28,34])f.s(x,Y,z,'#f8f8fc',0);}for(const [x,z,c] of [[45,29,'#f4c9a8'],[46,29,P.green2],[52,29,P.skyL],[55,30,P.pink],[47,35,P.yellow],[53,35,'#c9dcf3']])f.b(x,Y,z,x,Y,z+1,c,0);break;}
  case 10:{const fr='#c7a37c';for(const [a,b,z0,z1] of [[X0,49,22,39],[51,X1+1,22,39],[X0,49,2,20],[51,X1+1,2,20]]){for(let x=a+1;x<=b-1;x++){f.s(x,Y,z0+1,fr,0);f.s(x,Y,z1-1,fr,0);}for(let z=z0+1;z<=z1-1;z++){f.s(a+1,Y,z,fr,0);f.s(b-1,Y,z,fr,0);}}for(let x=X0-1;x<=X1+1;x++)f.s(x,Y,1,P.wood,0);break;}
 }}
function trashBase(f,lv){switch(lv){
  case 1:f.b(79,16,1,83,20,9,P.white2,0);f.b(79,16,10,83,20,10,'#ece7e1',0);f.s(81,18,11,P.metal,0);return;
  case 2:f.rb(78,15,1,84,21,12,P.white,1,'c');f.b(78,15,13,84,21,13,P.white2,0);f.b(85,17,1,86,19,1,P.metalD,0);return;
  case 3:for(const [y,c] of [[12,'#bfd8c4'],[18,'#c9dcf3'],[24,'#f3e3b5']]){f.b(77,y,1,83,y+5,12,c,1);f.b(77,y,13,83,y+5,13,P.white2,0);}return;
  case 4:{const X=163,Y=37;for(let a=X-10;a<=X+10;a++)for(let b=Y-10;b<=Y+10;b++){const d=Math.hypot(a+.5-X,b+.5-Y);if(d>8.8)continue;for(let z=2;z<=31;z++){if(z<29&&d<7.6)continue;f.t(a,b,z,z>=30?'#9a8a84':(z===29?'#c4bfc4':'#d6d2d6'),1);}}return;}
  case 5:for(const z0 of [1,9]){f.b(77,13,z0,84,25,z0+7,P.white,1);f.b(84,13,z0,84,25,z0,P.white2,0);f.b(85,17,z0+5,85,21,z0+5,P.metal,0);}return;
  case 6:for(const [y,c] of [[12,'#bfd8c4'],[18,'#c9dcf3'],[24,'#f3e3b5']])f.b(78,y+1,1,82,y+4,11,c,1);f.b(77,11,12,84,30,13,P.woodL,1);for(const y of [11,30])f.b(77,y,1,84,y,11,P.woodL,0);return;
  case 7:f.b(78,15,1,84,21,12,P.white,0);f.b(78,15,13,84,21,13,'#ece7e1',0);for(let y=15;y<=21;y++)f.s(84,y,11,'#e2ddd8',0);f.s(84,18,12,P.skyD||'#7f9fcf',0);return;

  case 8:for(const y0 of [13,21]){for(let x=77;x<=84;x++)for(let y=y0;y<=y0+6;y++)for(let z=1;z<=10;z++)if(x===77||x===84||y===y0||y===y0+6||z===1)f.s(x,y,z,(x+y+z)%2?'#d8bb92':'#c4a479',0);}return;
  case 9:f.b(77,12,1,85,30,16,P.white,1);for(const y of [18,24])for(let z=1;z<=16;z++)f.s(85,y,z,P.white2,0);for(const y of [15,21,27])f.b(86,y-1,14,86,y+1,14,P.metal,0);f.b(77,12,17,85,30,17,P.woodL,1);return;
  case 10:f.b(76,10,1,86,32,20,P.woodL,2);for(const y of [17,25])for(let z=1;z<=20;z++)f.s(86,y,z,P.wood,0);for(const y of [13,21,29])f.b(87,y,17,87,y+1,17,P.metalD,0);f.b(76,10,21,86,32,21,'#f1e6dc',1);}}
function trashLv(f,lv){trashBase(f,lv);const lab=(x,y,z,c)=>{f.b(x,y,z,x,y+1,z+1,'#f8f6f3',0);f.s(x,y,z+1,c,0);};
 switch(lv){
  case 1:break;
  case 2:f.b(78,15,13,84,21,13,'#e2ddd8',0);f.b(84,17,13,85,19,13,P.metal,0);break;
  case 3:[[12,'#7fae8c'],[18,'#7f9fcf'],[24,'#d6b45f']].forEach(([y,c])=>{lab(83,y+2,6,c);f.b(83,y+1,11,83,y+4,11,'#8f8a93',0);});break;
  case 5:[[16,P.green2],[21,P.skyD||'#7f9fcf']].forEach(([y,c],i)=>{lab(84,y,3+i*0,c);});lab(84,16,11,'#d6b45f');lab(84,21,11,P.pink);break;
  case 6:[[12,'#7fae8c'],[18,'#7f9fcf'],[24,'#d6b45f']].forEach(([y,c])=>lab(82,y+2,6,c));break;
  case 9:[[13,'#7fae8c'],[19,'#7f9fcf'],[25,'#d6b45f']].forEach(([y,c])=>lab(85,y+1,8,c));break;
  case 10:[[11,'#7fae8c'],[18,'#7f9fcf'],[26,'#d6b45f']].forEach(([y,c])=>lab(86,y+2,9,c));break;}}
function tubLv(f,lv){
 const shell=(c,cd)=>{f.b(0,2,1,14,35,11,c,1);f.x(2,4,5,12,33,11);f.b(2,4,5,12,33,9,'#dcd6ec',4);};
 const tap=(c=P.metal)=>{f.b(0,17,12,1,19,16,c,0);f.b(2,18,15,3,18,15,c,0);};
 switch(lv){
  case 1:shell(P.white);tap();return;
  case 2:shell(P.white);tap();for(let y=2;y<=35;y++)for(let z=1;z<=10;z++)f.s(14,y,z,(y%4===0)?P.wood:P.woodL,2);f.b(1,20,12,13,23,12,P.woodL,1);return;
  case 3:shell(P.white);tap();for(let y=2;y<=35;y++)for(let z=1;z<=10;z++)f.s(14,y,z,((y%3===0)||(z%3===0))?P.white2:P.btileB,1);return;
  case 4:shell(P.lavL);f.b(2,4,5,12,33,9,'#dcd6ec',4);for(let y=2;y<=35;y++)f.s(14,y,10,P.lav,0);tap();return;
  case 5:{for(let fx=0;fx<=29;fx++)for(let fy=6;fy<=69;fy++){const x=fx/2-.25,y=fy/2-.25;const e=Math.max(0,(Math.abs(y-18.5)-12))/3.5;const q=Math.hypot((x-7)/7.5,e);if(q>1)continue;const inner=Math.hypot((x-7)/5.5,Math.max(0,(Math.abs(y-18.5)-11))/3)<1;for(let z=6;z<=23;z++){if(inner){if(z===19)f.t(fx,fy,z,'#dcd6ec',4);continue;}if(z<22&&q<.9)continue;f.t(fx,fy,z,P.white,1);}if(inner)f.t(fx,fy,10,P.white,1);}for(const [x,y] of [[2,6],[12,6],[2,31],[12,31]])f.b(x,y,1,x,y,2,'#d8b66a',0);tap('#d8b66a');return;}
  case 6:shell(P.white);tap();for(let y=2;y<=35;y++)for(let z=1;z<=10;z++)f.s(14,y,z,(y%4===0)?P.wood:P.woodL,2);f.b(0,24,12,14,28,12,P.woodL,1);return;
  case 7:{const w='#e6cfa8',wd='#d2b88c';f.b(0,2,1,14,35,12,w,2);f.x(2,4,5,12,33,12);f.b(2,4,5,12,33,9,'#dcd6ec',4);for(let y=2;y<=35;y+=3)for(let z=1;z<=12;z++)f.s(14,y,z,wd,0);tap();return;}
  case 8:shell(P.white);tap();for(const [x,y] of [[2,10],[2,20],[2,28],[12,12],[12,24]])f.s(x,y,8,'#9fc1ea',0);for(let k=0;k<14;k++)f.s(3+k%9,5+k*2,10,'#fbf8f4',0);return;
  case 9:{const m='#f4f1ee';f.b(0,2,1,14,35,11,m,3);f.x(2,4,5,12,33,11);f.b(2,4,5,12,33,9,'#dcd6ec',4);for(let k=0;k<22;k++)f.s(14,3+k*1.5|0,2+(k*5)%8,'#e2dcdc',0);tap('#d8b66a');return;}
  case 10:{for(let fx=0;fx<=29;fx++)for(let fy=6;fy<=69;fy++){const x=fx/2-.25,y=fy/2-.25;const d=Math.hypot((x-7)/7.5,(y-18.5)/16);if(d>1)continue;const zt=Math.round(23+((y-18.5)/16)**2*4);const ind=Math.hypot((x-7)/5.8,(y-18.5)/14)<1;for(let z=2;z<=zt;z++){if(ind){if(z===19)f.t(fx,fy,z,'#dcd6ec',4);continue;}if(z<zt-1&&d<.9)continue;f.t(fx,fy,z,P.white,1);}if(ind)f.t(fx,fy,10,P.white,1);}f.b(14,18,1,15,18,16,'#d8b66a',0);f.b(12,18,16,15,18,16,'#d8b66a',0);}}}
function toiletLv(f,lv){
 const base=(c=P.white,tank=1,wall=0)=>{if(tank)f.b(20,0,wall?8:1,27,3,16,c,1);if(tank)f.b(20,0,17,27,3,17,P.white2,0);f.rb(20,4,wall?5:1,27,13,8,c,1,'c');if(wall)f.b(22,4,3,25,9,4,c,1);if(wall&&!tank)f.b(21,0,5,26,3,8,c,1);f.rb(20,4,9,27,14,9,P.white2,0,'c');f.x(22,6,9,25,12,9);};
 switch(lv){
  case 1:base();f.s(27,1,15,P.metal);return;
  case 2:base();f.s(27,1,15,P.metal);f.rb(20,4,10,27,5,10,'#d9d3cc',0);f.b(28,6,9,28,8,11,'#e8e4ee',0);f.s(28,7,10,P.sky);return;
  case 3:f.rb(20,0,1,27,13,8,P.white,1,'c');f.b(20,0,9,27,4,15,P.white,1);f.rb(20,4,9,27,14,9,P.white2,0,'c');f.x(22,6,9,25,12,9);f.b(23,1,16,24,2,16,P.metal,0);return;
  case 4:f.b(20,-1,10,27,-1,24,P.white2,0);f.b(23,-1,20,24,-1,21,P.metal,0);base(P.white,0,1);return;
  case 5:base();f.rb(20,4,10,27,5,11,'#e8e4ee',0);f.b(28,6,9,28,9,12,'#e8e4ee',0);f.s(28,7,11,P.sky);f.s(28,8,11,P.pink);return;
  case 6:base();f.s(27,1,15,P.metal);f.rb(20,4,10,27,14,10,P.lavL,1,'c');f.b(20,4,11,27,4,14,P.lavL,1);return;
  case 7:base();f.s(27,1,15,P.metal);f.rb(20,4,9,27,14,9,P.woodL,1,'c');f.x(22,6,9,25,12,9);f.b(20,4,10,27,4,13,P.woodL,1);return;
  case 8:f.rb(20,0,1,27,14,9,P.white,1,'c');f.b(20,0,10,27,3,12,P.white,1);f.rb(20,4,10,27,14,10,P.white2,0,'c');f.x(22,6,10,25,12,10);f.s(27,1,12,P.skyD,0);return;
  case 9:base();f.rb(20,4,10,27,14,10,P.white,1,'c');f.b(20,4,11,27,4,14,P.white,1);f.b(20,0,18,27,3,18,'#c9dcf3',0);f.s(27,2,15,'#ffe9b8',0);return;
  case 10:f.b(20,-1,10,27,-1,26,'#f4f1ee',3);f.b(22,-1,22,25,-1,23,'#d8b66a',0);base(P.white,0,1);f.rb(20,4,10,27,14,10,P.white,1,'c');f.b(20,4,11,27,4,14,P.white,1);}}
function vanityLv(f,lv){const tap=(c=P.metal)=>{f.b(36,0,18,37,1,20,c,0);f.b(36,2,20,37,3,20,c,0);};
 const cab=(c,cd,legs)=>{f.b(31,0,legs?4:2,42,8,16,c,2);if(legs)for(const [x,y] of [[31,7],[42,7]])f.b(x,y,1,x,y,3,cd,0);for(let x=32;x<=41;x++)f.s(x,8,9,cd,0);f.s(36,8,12,P.metalD);f.s(37,8,12,P.metalD);};
 const basin=(c=P.white)=>{f.b(31,0,17,42,9,17,c,c===P.white?0:3);f.x(33,2,17,40,7,17);f.b(33,2,16,40,7,16,P.white2,0);};
 switch(lv){
  case 1:f.b(35,1,1,38,4,14,P.white,1);f.b(31,0,15,42,8,17,P.white,1);f.x(33,2,17,40,6,17);tap();return;
  case 2:cab(P.woodL,P.wood);basin();tap();return;
  case 3:cab(P.white,P.white2);basin();tap();return;
  case 4:f.b(31,0,4,42,8,16,P.woodL,1);for(let x=32;x<=41;x++)for(let z=6;z<=14;z++)if(x!==36&&x!==37)f.s(x,8,z,(x+z)%2?'#d8bb92':'#c4a479',0);for(const [x,y] of [[31,7],[42,7]])f.b(x,y,1,x,y,3,P.wood,0);basin();tap();return;
  case 5:cab(P.white,P.white2,1);f.b(31,0,17,42,9,17,P.woodL,1);for(let x=33;x<=40;x++)for(let y=2;y<=8;y++){const d=Math.hypot((x-36.5)/4,(y-5)/3.5);if(d<=1)f.b(x,y,18,x,y,d>.72?20:18,P.white,1);}f.b(36,0,18,37,0,23,P.metal,0);f.b(36,1,23,37,2,23,P.metal,0);return;
  case 6:cab(P.white,P.white2);basin('#f4f1ee');tap('#d8b66a');return;
  case 7:cab('#a9bf9a','#93a786',1);basin();tap('#d8b66a');return;
  case 8:cab(P.lavL,P.lav,1);basin();tap();return;
  case 9:cab('#8c7666','#7a6557',1);f.b(31,0,17,42,9,17,'#f4f1ee',3);for(let x=33;x<=40;x++)for(let y=2;y<=8;y++){const d=Math.hypot((x-36.5)/4,(y-5)/3.5);if(d<=1)f.b(x,y,18,x,y,d>.72?20:18,P.white,1);}f.b(36,0,18,37,0,23,'#d8b66a',0);f.b(36,1,23,37,2,23,'#d8b66a',0);return;
  case 10:f.b(30,0,2,43,9,16,P.white,1);for(const z of [6,11])for(let x=30;x<=43;x++)f.s(x,9,z,P.white2,0);for(const z of [4,9,14])f.b(35,10,z,38,10,z,'#d8b66a',0);f.b(30,0,17,43,10,17,'#f4f1ee',3);f.x(33,2,17,40,7,17);f.b(33,2,16,40,7,16,P.white2,0);tap('#d8b66a');}}
function bmirrorLv(f,lv){const gl='#e4eef6';const rect=(x0,x1,z0,z1,fr)=>{f.b(x0,-1,z0,x1,-1,z1,fr,0);f.b(x0+1,-1,z0+1,x1-1,-1,z1-1,gl,4);};
 const fov=(rx,rz,fr,frC)=>{const cs=ellCells(36.5,29.5,rx/2-.5,rz/2-.5);const S=new Set(cs.map(c=>c[0]+','+c[1]));for(const [x,z] of cs){const e=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(([a,b])=>!S.has((x+a)+','+(z+b)));const c=e?(frC?frC(2*x,2*z):fr):gl;f.s(x,-1,z,c,e?0:4);}};
 const round=(cx,cz,r,fr,rx=1)=>{for(let x=cx-r-1;x<=cx+r+1;x++)for(let z=cz-r-1;z<=cz+r+1;z++){const d=Math.hypot((x-cx)/rx,z-cz);if(d<=r)f.s(x,-1,z,d>r-1?fr:gl,d>r-1?0:4);}};
 switch(lv){
  case 1:rect(31,42,21,37,P.metal);return;
  case 2:fov(13,18,'#fff4d0');return;
  case 3:rect(30,43,21,37,P.woodL);return;
  case 4:for(let x=31;x<=42;x++)for(let z=21;z<=39;z++){const r=z>33?Math.hypot(x-36.5,(z-33)*1.05):0;if(r>6)continue;f.s(x,-1,z,(x===31||x===42||z===21||r>5)?P.white2:gl,4);}return;
  case 5:rect(31,42,21,37,P.white);return;
  case 6:fov(13,18,null,(x,z)=>(x+z)%2?'#d8bb92':'#c4a479');return;
  case 7:for(let z=40;z<=77;z++){const wv=Math.sin(z*.28)*2;const a=Math.round(60+wv),b=Math.round(85+wv);for(let x=a;x<=b;x++){const e=x<a+2||x>b-2||z<42||z>75;f.t(x,-2,z,e?P.lavL:gl,e?1:4);if(e)f.t(x,-1,z,P.lavL,1);}}return;
  case 8:fov(13,13,'#d8b66a');return;
  case 9:rect(30,43,22,37,P.white);for(let x=30;x<=43;x++)f.s(x,-1,21,'#ffe9b8',0);return;
  case 10:f.b(29,-1,20,43,-1,38,P.white,0);for(const [a,b] of [[30,33],[35,37],[39,42]])f.b(a,-1,21,b,-1,37,gl,4);for(let x=29;x<=43;x++)f.s(x,-1,19,'#ffe9b8',0);}}
function washerLv(f,lv){
 const GL='#b7c4d8',GL2='#d2dcea',IN='#9aa7bb',SCR='#5d5866';
 // 둥근 문: 바깥 링은 한 칸 튀어나오고, 유리는 몸체 면에 그대로(안으로 들어간 모양)
 const door=(x,cy,z0,rc=P.metal,hc=P.white2)=>{const cz=z0+4;for(let y=Math.floor(cy-5);y<=Math.ceil(cy+5);y++)for(let z=z0-1;z<=z0+9;z++){const d=Math.hypot(y-cy,z-cz);if(d<=3.3)f.s(x,y,z,d<1.6?IN:(z>cz+.5&&y<cy?GL2:GL),0);else if(d<=4.4)f.s(x,y,z,rc,0);}
   const hy=Math.floor(cy+3.5);f.b(x+1,hy,z0+4,x+1,hy,z0+5,hc,0);};
 // 조작부: 세제 서랍 · 화면 · 다이얼
 const panel=(x,y0,y1,z,pc,dc=P.metal)=>{f.b(x,y0,z,x,y1,z+2,pc,0);f.b(x,y0+1,z+1,x,y0+3,z+1,'#f6f3ef',0);f.s(x,y0+3,z+1,P.metalD,0);
   f.b(x,y0+5,z+1,x,y0+7,z+1,SCR,0);f.s(x,y0+6,z+1,P.skyL,0);f.b(x+1,y1-2,z+1,x+1,y1-1,z+2,dc,0);f.s(x+1,y1-1,z+2,'#f6f3ef',0);};
 const kick=(x,y0,y1,c)=>{f.b(x,y0,1,x,y1,2,c,0);f.b(x,y1-3,1,x,y1-1,2,'#e6e1dc',0);};
 const drum=(c,cd,pc)=>{f.b(0,37,1,11,48,17,c,1);panel(11,38,47,14,pc);door(11,42.5,4);kick(11,37,48,cd);f.b(0,37,17,11,48,17,c,0);};
 const tower=(c,cd,rc=P.metal,pc='#e7e1da')=>{f.b(0,36,1,16,48,38,c,1);kick(16,36,48,cd);
   door(16,42,4,rc,cd);door(16,42,25,rc,cd);
   // 가운데 퀵 컨트롤 띠
   f.b(16,36,17,16,48,20,pc,0);f.b(16,39,18,16,45,19,SCR,0);for(const [y,z,k] of [[40,19,P.skyL],[41,19,P.skyL],[43,18,P.pinkL||'#f4c9d2'],[44,19,P.lavL]])f.s(16,y,z,k,0);f.s(16,37,18,P.metalD,0);f.s(16,47,18,'#9fd3b0',0);
   f.b(16,36,16,16,48,16,cd,0);f.b(16,36,21,16,48,21,cd,0);
   // 세제 자동투입 서랍(아래)
   f.b(16,44,13,16,47,14,cd,0);f.b(16,45,13,16,46,13,P.metalD,0);};
 switch(lv){
  case 1:drum(P.white,P.white2,'#ece7e1');return;
  case 2:{f.b(0,37,1,11,48,16,P.white,1);kick(11,37,48,P.white2);f.b(1,38,16,9,47,16,'#e2ddd7',0);f.b(2,39,16,8,46,16,GL,0);f.b(3,40,16,7,45,16,IN,0);
   f.b(0,37,17,2,48,21,P.white2,0);f.b(2,38,19,2,40,20,SCR,0);f.s(2,39,20,P.skyL,0);f.b(3,44,18,3,46,20,P.metal,0);f.s(3,45,21,P.metal,0);f.b(9,41,17,9,44,17,P.metalD,0);return;}
  case 3:drum(P.white,P.white2,'#ece7e1');f.b(0,37,22,11,48,22,P.woodL,1);f.b(0,37,18,1,37,21,P.woodL,0);f.b(0,48,18,1,48,21,P.woodL,0);for(const [y,c] of [[38,P.skyL],[42,P.lavL],[45,P.white]])f.rb(1,y,23,6,y+2,26,c,1);return;
  case 4:tower(P.white,P.white2);return;
  case 5:tower('#e9ddcc','#d8c7b2','#cbb69c','#efe5d8');return;
  case 6:tower(P.white,P.white2);f.b(0,36,42,6,48,42,P.white,1);f.b(0,36,39,0,36,41,P.white,0);f.b(0,48,39,0,48,41,P.white,0);for(const [y,c] of [[38,P.skyL],[41,P.lavL],[45,'#f3ece4']])f.b(1,y,43,3,y+1,46,c,1);return;
  case 7:tower(P.lavL,'#cbbde8',P.lav,'#ece6f7');return;
  case 8:tower(P.white,P.white2);f.b(16,37,3,16,47,3,P.white2,0);f.b(16,41,3,16,43,3,P.metalD,0);return;
  case 9:tower('#d6d2d6','#c3bec4','#9a8a84','#e3dfe3');f.b(0,36,40,16,48,40,P.woodL,1);f.rb(2,38,41,8,43,44,P.skyL,1);return;
  case 10:tower('#f4f1ee','#e2dcdc','#9aa3ad','#faf8f6');{const w='#fbfaf8',l='#e6e2e0';f.b(0,36,41,16,48,47,w,1);for(let z=41;z<=47;z++)f.s(16,42,z,l,0);for(let y=36;y<=48;y++){f.s(16,y,41,l,0);f.s(16,y,47,l,0);}f.b(17,40,42,17,40,44,P.metalD,0);f.b(17,44,42,17,44,44,P.metalD,0);}}}
function showerLv(f,lv){
 const floor=(a=P.white,b=P.white2)=>{for(let x=0;x<=16;x++)for(let y=49;y<=63;y++)f.s(x,y,1,(x+y)%2?b:a,1);};
 const glass=(fr,h=40)=>{f.b(17,49,2,17,63,h,'#e4eef6',2);f.b(0,49,2,17,49,h,'#e4eef6',2);f.x(17,50,2,17,62,h-1);if(fr){f.b(17,49,h+1,17,63,h+1,fr,0);f.b(0,49,h+1,17,49,h+1,fr,0);f.b(17,63,2,17,63,h,fr,0);f.b(17,49,2,17,49,h,fr,0);f.b(17,50,2,17,62,3,fr,0);}};
 const head=(rain,c=P.metal)=>{f.b(0,55,30,0,56,38,c,0);if(rain){f.b(0,56,42,6,56,42,c,0);f.b(5,54,41,9,58,41,c,0);}else f.b(0,54,40,4,57,40,c,0);};
 switch(lv){
  case 1:floor();f.b(17,49,44,17,63,44,P.metal,0);for(let y=49;y<=58;y++)for(let z=10;z<=43;z++)f.s(17,y,z,y%2?P.skyL:'#e6eef8',1);head();return;
  case 2:floor();glass(P.metal);head();return;
  case 3:floor();f.b(17,49,2,17,56,40,'#e4eef6',2);f.b(17,49,41,17,56,41,P.metal,0);head();return;
  case 4:floor();glass('#5f5868');head(0,'#5f5868');return;
  case 5:floor();glass(P.metal);head(1);return;
  case 6:floor(P.btileB,P.white);glass(P.metal);head(1);f.b(0,58,20,0,62,24,P.white,0);f.b(0,59,21,0,61,23,P.btileB,0);return;
  case 7:floor();glass('#5f5868');head(1,'#5f5868');for(let x=2;x<=14;x++)for(let y=51;y<=61;y++)if(x%2)f.s(x,y,2,P.woodL,1);return;
  case 8:floor();glass('#d8b66a');head(1,'#d8b66a');return;
  case 9:floor();glass(P.metal,42);f.b(0,49,43,17,63,43,P.white,1);head();f.b(0,60,8,4,62,8,P.white,1);return;
  case 10:{const m='#f4f1ee';for(let x=0;x<=17;x++)for(let y=49;y<=63;y++)f.s(x,y,1,m,3);f.b(17,49,2,17,56,42,'#e4eef6',2);f.b(17,49,43,17,56,43,'#d8b66a',0);head(1,'#d8b66a');f.b(0,58,16,0,62,20,'#e2dcdc',0);f.b(0,52,10,5,57,10,m,3);}}}


function dumbF(f,x,y,z,ax,L,hd,hl,c,hc){// ax 'y' or 'x', 길이 L, 머리 지름 hd, 머리 길이 hl (모두 2.5cm 칸)
 const P2=(a,b,zz,col)=>ax==='y'?f.t(x+a,y+b,zz,col,1):f.t(x+b,y+a,zz,col,1);
 for(let b=0;b<L;b++){const head=b<hl||b>=L-hl;for(let a=0;a<hd;a++)for(let k=0;k<hd;k++){if(head){const cor=(a===0||a===hd-1)&&(k===0||k===hd-1);if(cor&&hd>2)continue;P2(a,b,z+k,c);}else if(a===(hd>>1)&&k===(hd>>1))P2(a,b,z+k,hc);}}}
function dumbbellLv(f,lv){
 if(lv===1){dumbF(f,22,130,2,'y',8,3,2,P.lav,P.lavD);dumbF(f,27,132,2,'y',8,3,2,P.lav,P.lavD);return;}
 if(lv===2){dumbF(f,20,128,2,'y',11,4,3,'#5f5868',P.metal);dumbF(f,26,131,2,'y',11,4,3,'#5f5868',P.metal);return;}
 const m='#6f6470',Y0=128,Y1=145;
 for(const y of [Y0,Y1]){for(let z=2;z<=34;z++){const t=(z-2)/32;f.t(Math.round(20+t*4),y,z,m,0);f.t(Math.round(31-t*4),y,z,m,0);}f.tb(19,y,2,32,y,2,m,0);f.tb(24,y,35,27,y,35,m,0);}
 const tiers=[[10,21,30,4,11],[20,22,29,4,11],[29,23,28,3,8]];
 for(const [z,xa,xb,hd,L] of tiers){for(const x of [xa,xb])f.tb(x,Y0,z,x,Y1,z,m,0);const y0=Y0+((Y1-Y0+1-L)>>1);
   dumbF(f,xa,y0,z+1,'y',L,hd,hd===4?3:2,'#5f5868',P.metal);dumbF(f,xb-hd+1,y0,z+1,'y',L,hd,hd===4?3:2,'#5f5868',P.metal);}
 if(lv===4){disk(f,25.5,149.5,2,25,2.6,P.lavL,1);disk(f,25.5,149.5,25,25,1.1,'#c8bae8',0);for(const z of [8,19])disk(f,25.5,149.5,z,z,2.7,'#a99ad8',0);}}

const L10=(names,prices)=>[null,...names.map((n,i)=>({n,p:prices[i]}))];
const ITEMS=[
 // 침실
 {id:'bed',room:'bed',name:'침대',lv:[null,{n:'바닥 매트리스',p:0},{n:'토퍼 + 이불 세트',p:60000},{n:'NEIDEN 원목 침대',p:180000},{n:'철제 프레임 침대',p:240000},{n:'MALM 퀸 침대',p:320000},{n:'MALM 수납 침대',p:420000},{n:'SLATTUM 패브릭 침대',p:550000},{n:'BRIMNES 수납 헤드보드',p:750000},{n:'호텔식 윙백 침대',p:1200000},{n:'캐노피 침대',p:2000000}],draw(f,lv){bedLv(f,lv);},mc:lv=>[null,['#e6dccf'],['#dfe7f2'],['#d8c9b5','#c5b39d'],['#6f6470'],[P.wood,P.woodD,P.woodL],[P.wood,P.woodD,P.woodL],['#cdbfe3','#b9a9d6'],[P.white,'#e4d8cc','#f6efe6'],['#e6dccf','#cfc2b2'],[P.wood,P.woodD,'#f3e8dc']][lv]},
 {id:'wardrobe',room:'bed',name:'옷 수납',lv:L10(['스탠드 행거','2단 행거 + 수납함','패브릭 옷장','PAX 오픈 옷장','PAX 2도어 옷장','PAX 도어 + 서랍','PAX 거울 도어','HEMNES 원목 옷장','천장까지 수납장','유리장 드레스 옷장'],[0,40000,80000,180000,280000,360000,450000,620000,900000,1500000]),draw(f,lv){wardrobeLv(f,lv);}},
 {id:'bcurtain',room:'bed',name:'침실 커튼',lv:L10(['흰 면 커튼','쉬폰 이중 커튼','린넨 커튼','라벤더 커튼','깅엄 체크 커튼','레이스 끝단 커튼','하늘 타이백 커튼','라벤더 + 쉬폰 이중','발란스 커튼','벨벳 호텔 커튼'],[0,30000,45000,55000,60000,70000,85000,110000,160000,260000]),draw(f,lv){curtainLv(f,lv,4,7,37,40,3,41,'y');}},
 {id:'nstand',room:'bed',name:'협탁',lv:L10(['박스 협탁 2개','원목 스툴 협탁','철제 선반 협탁','MALM 협탁 2개','HEMNES 협탁','라탄 협탁','TARVA 소나무 협탁','원형 협탁','대리석 상판 협탁','호텔식 원목 협탁'],[20000,50000,70000,120000,160000,190000,220000,260000,380000,600000]),draw(f,lv){nstandLv(f,lv);}},
 {id:'armchair',room:'bed',name:'1인 소파',lv:L10(['좌식 등받이 의자','POÄNG 암체어','라탄 체어','철제 라운지 체어','STRANDMON 윙체어','패브릭 체어 + 오토만','부클레 라운지 체어','리클라이너','STRANDMON + 오토만','체스터필드 윙체어'],[40000,120000,180000,220000,380000,450000,550000,700000,900000,1400000]),draw(f,lv){armLv(f,lv);}},
 {id:'brug',room:'bed',name:'침실 러그',lv:L10(['작은 면 러그','줄무늬 러그','라벤더 러그','원형 러그','체크 러그','술 달린 러그','양털 러그','꽃무늬 러그','페르시안 러그','구름 레이어드 러그'],[30000,50000,90000,100000,110000,130000,160000,190000,300000,420000]),draw(f,lv){rugLv(f,lv,22,53,8,53);}},
 {id:'mirror',room:'bed',name:'전신거울',lv:L10(['벽걸이 미니 거울','원목 전신거울','아치 원목 거울','철제 프레임 거울','라탄 프레임 거울','이젤 스탠드 거울','웨이브 거울','LED 조명 거울','골드 아치 거울','3면 화장 거울'],[15000,70000,90000,80000,110000,120000,140000,180000,240000,350000]),draw(f,lv){mirrorLv(f,lv);}},
 {id:'bdeco',room:'bed',name:'폴라로이드',prop:1,lv:[null,{n:'폴라로이드 4장',p:30000}],draw(f,lv){
   for(const [y,c] of [[17,P.skyL],[24,P.lavL],[31,P.pink],[38,P.skyL]]){f.b(0,y,26,0,y+4,32,P.white,0);f.b(0,y+1,28,0,y+3,31,c,3);}}},
 {id:'blights',room:'bed',name:'줄 조명',prop:1,lv:[null,{n:'전구 줄 조명',p:30000}],draw(f){for(let y=2;y<64;y+=3)f.s(0,y,45-(y%6===2?1:0),y%6===2?P.yellow:'#ffe1a8',0);}},
 {id:'bplant',room:'bed',name:'침실 화분',prop:1,lv:[null,{n:'큰 화분',p:35000}],draw(f){plant(f,63,56,true);}},
 {id:'slippers',room:'bed',name:'슬리퍼',prop:1,lv:[null,{n:'곰·오리 슬리퍼',p:15000}],draw(f){for(const [y,c,k] of [[64,P.bear,'b'],[70,P.duck,'d']]){f.tb(88,y,2,98,y+3,2,'#f3ece4',0);f.tb(88,y,3,93,y+3,4,c,2);f.tb(94,y,3,98,y+3,3,c,2);if(k==='b'){f.t(90,y,5,c);f.t(90,y+3,5,c);}else{f.tb(87,y+1,3,87,y+2,3,P.beak,0);}}}},
 // 공부방
 {id:'desk',room:'study',name:'책상',lv:L10(['좌식 책상','책상 + 의자 1세트','책상 + 의자 2세트','원목 상판 책상 2세트','ALEX 서랍 책상 2세트','철제 프레임 책상 2세트','모션 데스크 2세트','라운드 원목 책상 2세트','월넛 책상 + 게이밍 의자','맞춤 원목 책상 + 고급 의자'],[0,260000,520000,620000,720000,820000,1100000,1300000,1600000,2400000]),draw(f,lv){deskLv(f,lv);}},
 {id:'shelf',room:'study',name:'책장',lv:L10(['KALLAX 2칸 책장','BILLY 책장 1개','BILLY 책장 2개','BILLY 화이트 2개','BILLY + 상부장','철제 오픈 선반','HEMNES 원목 책장','유리문 책장','월넛 책장 + 상부장','벽면 책장 + 조명'],[0,110000,220000,240000,320000,360000,480000,560000,800000,1200000]),draw(f,lv){shelfLv(f,lv);}},
 {id:'cork',room:'study',name:'메모 보드',lv:L10(['작은 코르크보드','메모 코르크보드','화이트보드','철망 메모보드','페그보드','패브릭 메모보드','사진 줄 코르크보드','마그넷 보드 + 달력','원목 액자 보드','액자 갤러리 월'],[15000,35000,45000,40000,50000,55000,70000,80000,110000,180000]),draw(f,lv){boardLv(f,lv);}},
 {id:'srug',room:'study',name:'공부방 러그',lv:L10(['작은 면 러그','줄무늬 러그','라벤더 러그','원형 러그','체크 러그','술 달린 러그','양털 러그','꽃무늬 러그','페르시안 러그','구름 레이어드 러그'],[25000,40000,60000,60000,80000,95000,120000,140000,220000,320000]),draw(f,lv){rugLv(f,lv,28,50,37,59);}},
 {id:'beanbag',room:'study',name:'빈백',lv:L10(['바닥 방석','기본 빈백','오리 빈백','곰 빈백','라지 빈백','좌식 소파','빈백 + 오토만','퍼 빈백','2인 빈백','곰·오리 커플 빈백'],[20000,60000,110000,110000,150000,180000,200000,230000,280000,400000]),draw(f,lv){beanLv(f,lv);}},
 {id:'slamp',room:'study',name:'공부방 스탠드',lv:L10(['막대 스탠드','플로어 스탠드','아크 스탠드','삼각대 스탠드','종이 갓 스탠드','버섯 스탠드','3구 스탠드','라탄 갓 스탠드','사이드테이블 스탠드','골드 아크 스탠드'],[25000,55000,90000,80000,100000,95000,120000,130000,160000,260000]),draw(f,lv){floorLampLv(f,lv,52,57);}},
 {id:'splant',room:'study',name:'공부방 화분',lv:L10(['작은 화분','다육이 3개','몬스테라','스투키','올리브 나무','떡갈고무나무','큰 화분','여인초','화분 선반','실내 정원 박스'],[25000,30000,60000,45000,90000,80000,70000,120000,140000,260000]),draw(f,lv){const b=PLB[lv];plantLv(f,lv,59-b[1],30);}},
 {id:'sofa',room:'living',name:'소파',lv:L10(['2인 소파','하늘 패브릭 2인 소파','KLIPPAN 박스 소파','3인 소파베드','KIVIK 3인 소파','가죽 3인 소파','모듈 소파','세이지 코너 소파','부클레 곡선 소파','벨벳 3인 소파 세트'],[0,250000,320000,450000,850000,1100000,1300000,1500000,1900000,2600000]),draw(f,lv){sofaLv(f,lv);}},
 {id:'lcurtain',room:'living',name:'거실 커튼',lv:L10(['흰 면 커튼','쉬폰 이중 커튼','린넨 커튼','라벤더 커튼','깅엄 체크 커튼','레이스 끝단 커튼','하늘 타이백 커튼','라벤더 + 쉬폰 이중','발란스 커튼','벨벳 호텔 커튼'],[0,35000,50000,55000,65000,75000,95000,120000,180000,300000]),draw(f,lv){curtainLv(zoffF(f,2),lv,14,18,59,63,13,64,'x');}},
 {id:'ltable',room:'living',name:'거실 테이블',lv:L10(['접이식 좌식 테이블','LACK 테이블','원형 원목 테이블','철제 유리 테이블','리프트업 수납 테이블','라탄 테이블','대리석 골드 테이블','네스팅 테이블 2개','월넛 오벌 테이블','대리석 원형 + 트레이'],[0,60000,120000,150000,190000,210000,320000,260000,420000,650000]),draw(f,lv){ltableLv(f,lv);}},
 {id:'tv',room:'living',name:'TV',lv:L10(['수납장 + 32인치 TV','화이트 TV장 + 43인치','원목 TV장 + 55인치','진한 원목 TV장 + 55인치','화이트 TV장 + 65인치','벽걸이 65인치','월넛 TV장 + 사운드바','아트 프레임 TV','75인치 + 무드등','77인치 홈시어터'],[280000,450000,720000,780000,1100000,1300000,1600000,1800000,2600000,4000000]),draw(f,lv){tvLv(f,lv);}},
 {id:'lshelf',room:'living',name:'벽 선반',lv:L10(['미니 벽 선반','원목 벽 선반','2단 원목 선반','철제 브라켓 선반','화이트 큐브 선반','액자 레일 선반','3단 벽 선반','육각 벌집 선반','월넛 조명 선반','벽 수납장'],[25000,50000,80000,70000,90000,75000,120000,130000,180000,300000]),draw(f,lv){lshelfLv(zoffF(f,3),lv);}},
 {id:'lrug',room:'living',name:'거실 러그',lv:L10(['작은 면 러그','줄무늬 러그','라벤더 러그','원형 러그','체크 러그','술 달린 러그','양털 러그','꽃무늬 러그','페르시안 러그','구름 레이어드 러그'],[40000,70000,110000,120000,130000,160000,200000,240000,380000,520000]),draw(f,lv){rugLv(f,lv,20,59,14,63);}},
 {id:'llamp',room:'living',name:'거실 스탠드',lv:L10(['막대 스탠드','플로어 스탠드','아크 스탠드','삼각대 스탠드','종이 갓 스탠드','버섯 스탠드','3구 스탠드','라탄 갓 스탠드','사이드테이블 스탠드','골드 아크 스탠드'],[25000,55000,90000,80000,100000,95000,120000,130000,160000,260000]),draw(f,lv){floorLampLv(reflF(f,5,5,-1),lv,4,4);}},
 {id:'lplant',room:'living',name:'거실 화분',lv:L10(['작은 화분 2개','다육이 세트 2개','몬스테라 2개','스투키 2개','올리브 나무 2개','떡갈고무나무 2개','큰 화분 2개','여인초 2개','화분 선반 2개','실내 정원 박스 2개'],[40000,50000,110000,80000,170000,150000,70000,220000,260000,480000]),draw(f,lv){const b=PLB[lv];plantLv(f,lv,-b[0],75-b[3]);plantLv(f,lv,91-b[1],75-b[3]);}},
 {id:'clock',room:'living',name:'벽시계',lv:L10(['미니 벽시계','사각 벽시계','원목 원형 시계','라벤더 큰 시계','곰돌이 시계','오리 시계','선버스트 골드 시계','뻐꾸기 시계','진자 시계','대형 미니멀 시계'],[10000,15000,20000,25000,28000,28000,60000,80000,120000,90000]),draw(f,lv){clockLv(f,lv,lv===7||lv===10?5:8,lv===7||lv===10?39:lv===9?40:30);}},
 {id:'island',room:'kitchen',name:'아일랜드 식탁',lv:L10(['원목 작업대','화이트 아일랜드','서랍 아일랜드','원목 상판 아일랜드','철제 프레임 아일랜드','타일 아일랜드','세이지 아일랜드','대리석 상판 아일랜드','월넛 + 대리석 아일랜드','폭포형 대리석 + 펜던트'],[300000,700000,800000,850000,900000,950000,1050000,1300000,1700000,2600000]),draw(f,lv){islandLv(offF(f,0,10),lv);}},
 {id:'krug',room:'kitchen',name:'주방 러그',lv:L10(['작은 면 러그','줄무늬 러그','라벤더 러그','원형 러그','체크 러그','술 달린 러그','양털 러그','꽃무늬 러그','페르시안 러그','구름 레이어드 러그'],[30000,50000,65000,80000,90000,110000,140000,160000,260000,360000]),draw(f,lv){rugLv(f,lv,30,57,27,60);}},
 {id:'shower',room:'bath',name:'샤워부스',lv:L10(['샤워 커튼','유리 샤워부스','반 유리 파티션','블랙 프레임 부스','레인샤워 부스','타일 + 수납 니치','원목 발판 + 레인샤워','골드 프레임 부스','스팀 샤워부스','대리석 워크인 샤워'],[60000,550000,400000,650000,750000,850000,950000,1100000,1600000,2500000]),draw(f,lv){showerLv(f,lv);}},
 {id:'basket',room:'bath',name:'빨래 바구니',prop:1,lv:[null,{n:'라탄 빨래 바구니',p:25000}],draw(f){f.rb(36,34,1,42,41,10,'#d8bfa0',4,'c');f.x(37,35,7,41,40,10);f.b(37,35,8,41,40,9,P.white2,2);}},
 {id:'xplant',room:'bath',name:'욕실 화분',prop:1,lv:[null,{n:'작은 화분',p:25000}],draw(f){plant(f,38,24,false);}},
 // ── 욕실·주방 개별 설비 (처음부터 Lv.1) ──
 {id:'tub',room:'bath',name:'욕조',lv:L10(['기본 욕조','원목 패널 욕조','타일 마감 욕조','라벤더 욕조','클로우풋 욕조','욕조 + 원목 트레이','히노키 욕조','월풀 욕조','대리석 욕조','프리스탠딩 오벌 욕조'],[0,380000,420000,450000,800000,500000,1200000,1400000,2000000,2800000]),draw(f,lv){tubLv(f,lv);}},
 {id:'toilet',room:'bath',name:'변기',lv:L10(['기본 변기','비데 변기','원피스 변기','벽걸이 변기','스마트 비데','라벤더 커버 변기','원목 시트 변기','탱크리스 변기','자동 개폐 변기','프리미엄 벽걸이 변기'],[0,290000,350000,500000,450000,320000,380000,700000,900000,1400000]),draw(f,lv){toiletLv(f,lv);}},
 {id:'vanity',room:'bath',name:'세면대',lv:L10(['기본 세면대','원목 수납 세면대','화이트 수납 세면대','라탄 도어 세면대','탑볼 세면대','대리석 상판 세면대','세이지 세면대','라벤더 세면대','월넛 + 탑볼 세면대','대리석 서랍 세면대'],[0,260000,280000,320000,380000,450000,420000,420000,650000,1000000]),draw(f,lv){vanityLv(f,lv);}},
 {id:'bmirror',room:'bath',name:'욕실 거울',lv:L10(['사각 거울','LED 원형 거울','원목 프레임 거울','아치 거울','수납장 거울','라탄 원형 거울','물결 거울','골드 원형 거울','LED 거울 + 선반','3면 수납 거울장'],[0,150000,80000,100000,140000,110000,120000,160000,220000,380000]),draw(f,lv){bmirrorLv({s:(x,y,z,...r)=>f.s(x,y+1,z+5,...r),b:(a,b,z,c,d,e,...r)=>f.b(a,b+1,z+5,c,d+1,e+5,...r),t:(x,y,z,...r)=>f.t(x,y+2,z+10,...r)},lv);}},
 {id:'washer',room:'bath',name:'세탁기',lv:L10(['드럼 세탁기','통돌이 세탁기','드럼 + 원목 선반','워시타워','베이지 워시타워','워시타워 + 수납장','라벤더 워시타워','워시타워 + 미니워시','그레이지 워시타워 + 선반','화이트 워시타워 + 상부장'],[0,450000,550000,1200000,1400000,1500000,1500000,1800000,1900000,2600000]),draw(f,lv){washerLv(f,lv);}},
 {id:'fridge',room:'kitchen',name:'냉장고',lv:L10(['기본 냉장고','화이트 냉장고','레트로 냉장고','베이지 패널 냉장고','양문형 냉장고','4도어 비스포크','4도어 + 정수기','글라스 4도어','쇼케이스 냉장고','빌트인 원목 냉장고'],[0,400000,700000,900000,1300000,1800000,2200000,2400000,2800000,4000000]),draw(f,lv){fridgeLv(f,lv);}},
 {id:'trash',room:'kitchen',name:'쓰레기통',lv:L10(['작은 휴지통','페달 휴지통','분리수거함 3칸','스테인리스 휴지통','2단 분리수거함','원목 커버 분리수거','센서 휴지통','라탄 분리수거 바구니','분리수거 서랍장','빌트인 분리수거장'],[0,25000,70000,60000,80000,120000,90000,100000,180000,300000]),draw(f,lv){trashLv(mirXF(offF(f,-3,0),157),lv);}},
 {id:'p_bear',room:'bed',name:'곰 인형',need:'bed',prop:1,lv:[null,{n:'곰 인형',p:18000}],draw(f,lv,st){bearF(f,10,38,(BED_PT[st.bed||1]+1)*2);}},
 {id:'p_duck',room:'bed',name:'오리 인형',need:'bed',prop:1,lv:[null,{n:'오리 인형',p:18000}],draw(f,lv,st){duckF(f,11,71,(BED_PT[st.bed||1]+1)*2);}},
 {id:'p_lamp',room:'bed',name:'침대 스탠드',need:'nstand',prop:1,lv:[null,{n:'협탁 스탠드',p:45000}],draw(f){tableLampF(f,9,104,24);}},
 {id:'p_clock',room:'bed',name:'알람시계',need:'nstand',prop:1,lv:[null,{n:'알람시계',p:25000}],draw(f){twinBellF(f,10,11,24);}},
 {id:'p_cushion',room:'study',name:'방석',prop:1,lv:[null,{n:'방석 2개',p:20000}],draw(f,lv,st){if((st.desk||1)>=2)return;f.b(14,16,1,22,24,1,'#cfc6bd',1);f.b(25,16,1,33,24,1,'#e6dccf',1);}},
 {id:'p_laptop',room:'study',name:'노트북',need:'desk',prop:1,lv:[null,{n:'노트북',p:90000}],draw(f,lv,st){
   if((st.desk||1)===1)laptopF(f,32,10,16);else laptopF(f,46,(st.desk||1)===2?14:4,32);}},
 {id:'p_monitor',room:'study',name:'모니터',need:'desk',prop:1,lv:[null,{n:'27인치 모니터',p:280000}],draw(f,lv,st){const d=st.desk||1;if(d<2)return;
   for(const [x0,sc] of [[1,P.screen]].concat(d>=3?[[31,'#f6d8b8']]:[])){const mx=x0+7;f.b(mx+4,2,16,mx+7,4,16,P.metalD,0);f.b(mx+5,2,17,mx+6,2,19,P.metalD,0);f.b(mx,1,20,mx+11,2,27,P.black,0);f.b(mx+1,2,21,mx+10,2,26,sc,6);}}},
 {id:'p_keyboard',room:'study',name:'키보드·마우스',need:'desk',prop:1,lv:[null,{n:'키보드 + 마우스',p:70000}],draw(f,lv,st){const d=st.desk||1;if(d<2)return;
   for(const [x0,m] of [[1,P.lav]].concat(d>=3?[[31,P.sky]]:[]))keyboardF(f,2*x0+10,12,32,m);}},
 {id:'p_pens',room:'study',name:'펜꽂이',need:'desk',prop:1,lv:[null,{n:'펜꽂이',p:12000}],draw(f,lv,st){if((st.desk||1)===1){pensF(f,54,8,16);return;}pensF(f,4,14,32);}},
 {id:'p_dlamp',room:'study',name:'데스크 스탠드',need:'desk',prop:1,lv:[null,{n:'데스크 스탠드',p:45000}],draw(f,lv,st){const d=st.desk||1;if(d===1){tertialF(f,16,6,16);return;}tertialF(f,d>=3?94:32,4,32);}},
 {id:'p_books',room:'study',name:'책',need:'shelf',prop:1,lv:[null,{n:'책 몇 권',p:20000},{n:'책 가득',p:60000}],draw(f,lv,st){
   const s=st.shelf||1;if(s===1){booksF(f,3,10,78,lv>=2?89:83,4,11,1);if(lv>=2)booksF(f,3,10,78,89,18,11,2);return;}
   for(const y0 of (s>=3?[22,38]:[38]))(lv>=2?[1,9,17,25,33]:[17,25]).forEach((b,k)=>booksF(f,2,9,2*(y0+1),2*(y0+14)+1,2*b+2,b===33?(s===10?10:12):14,k+y0));}},
 {id:'p_mugs',room:'living',name:'지호표 머그',need:'ltable',prop:1,lv:[null,{n:'지호가 만든 머그 2개',p:20000}],draw(f,lv,st){jihoMugsF(f,56,66,(st.ltable||1)>=2?20:12);}},
 {id:'p_snack',room:'living',name:'간식 접시',need:'ltable',prop:1,lv:[null,{n:'간식 접시',p:10000}],draw(f,lv,st){const z=(st.ltable||1)>=10?22:(st.ltable||1)>=2?20:12;plateF(f,64,82,z,4,null);f.tb(62,80,z+1,63,81,z+1,'#c9935f',2);f.tb(65,82,z+1,66,83,z+1,'#c9935f',2);f.tb(63,84,z+1,64,85,z+1,'#e8c48a',2);}},
 {id:'p_remote',room:'living',name:'리모컨',need:'ltable',prop:1,lv:[null,{n:'리모컨',p:5000}],draw(f,lv,st){const z=(st.ltable||1)>=10?22:(st.ltable||1)>=2?20:12;f.tb(56,84,z,57,90,z,'#5f5868',0);f.t(56,85,z,'#f2a7a7');f.t(57,87,z,'#d9d6de');f.t(56,88,z,'#d9d6de');}},
 {id:'p_dumbbell',room:'living',name:'지호 운동 덤벨',prop:1,lv:[null,{n:'네오프렌 아령 1쌍',p:25000},{n:'육각 덤벨 1쌍',p:60000},{n:'세로형 덤벨 타워',p:180000},{n:'덤벨 타워 + 요가매트',p:240000}],draw(f,lv){dumbbellLv(reflF(offF(f,35,1),13,68),lv);}},
 {id:'p_console',room:'living',name:'게임기',need:'tv',prop:1,lv:[null,{n:'게임기',p:360000}],draw(f){f.tb(84,4,18,92,6,21,'#fbf8f2',1);f.tb(82,6,20,94,6,25,'#5f5868',0);f.tb(83,6,21,93,6,24,'#c8b8ec',4);f.tb(81,6,20,81,6,25,P.lav,0);f.tb(95,6,20,95,6,25,P.sky,0);}},
 {id:'p_pads',room:'living',name:'게임 패드',need:'tv',prop:1,lv:[null,{n:'패드 2개 (보라·하늘)',p:90000}],draw(f){padF(f,126,8,18,P.lav);padF(f,134,8,18,P.sky);}},
 {id:'p_dmugs',room:'kitchen',name:'머그',need:'island',prop:1,lv:[null,{n:'지호가 만든 머그 2개',p:20000}],draw(f){jihoMugsF(f,66,64,38);}},
 {id:'p_dishes',room:'kitchen',name:'식기',need:'island',prop:1,lv:[null,{n:'접시 2개',p:30000},{n:'접시 3개 + 큰 접시',p:60000}],draw(f,lv){const L=lv>=2?[[34,40,P.lav],[43,40,P.sky],[52,40,P.lav]]:[[34,40,P.lav],[52,40,P.sky]];for(const [x,y,c] of L)plateF(f,2*x+4.5,2*y+4.5,38,4.6,c);if(lv>=2)plateF(f,88,72,38,6.2,'#f3ece4');}},
 {id:'p_vase',room:'kitchen',name:'꽃병',need:'island',prop:1,lv:[null,{n:'꽃병',p:35000}],draw(f){const cx=100,cy=66,z=38;disk(f,cx,cy,z,z+7,2.1,P.white,1);f.tx(cx-1,cy-1,z+7,cx,cy,z+7);for(const [dx,dy,hh,c] of [[-1,-1,6,P.pink],[0,0,8,P.yellow],[0,-1,5,P.lavL],[-1,0,7,P.pink]]){for(let k=0;k<hh;k++)f.t(cx+dx,cy+dy,z+7+k,P.green3);f.tb(cx+dx-1+(dx<0?0:1),cy+dy,z+7+hh,cx+dx+(dx<0?0:1),cy+dy+1,z+8+hh,c,2);}}},
 {id:'p_board',room:'kitchen',name:'도마',prop:1,lv:[null,{n:'원목 도마',p:25000}],draw(f){f.tb(0,2,36,8,16,36,P.woodL,2);f.tb(3,17,36,5,19,36,P.woodL,2);f.tx(4,18,36,4,18,36);}},
 {id:'p_magnet',room:'kitchen',name:'냉장고 자석',need:'fridge',prop:1,lv:[null,{n:'자석 2개',p:8000}],draw(f,lv,st){const y=(st.fridge||1)===10?30:28;for(const [x,z,c] of [[49,29,P.yellow],[53,31,P.pink],[51,27,P.skyL]])f.tb(2*x,y,2*z,2*x+1,y,2*z+1,c,0);}},
 {id:'p_kettle',room:'kitchen',name:'전기포트',prop:1,lv:[null,{n:'전기포트',p:40000}],draw(f){const cx=75,cy=7;disk(f,cx,cy,36,36,3.4,'#5f5868',0);disk(f,cx,cy,37,45,3,P.white,1);disk(f,cx,cy,46,46,2.2,P.sky,0);f.t(75,7,47,'#5f5868');f.tb(79,7,38,79,7,45,P.sky,0);f.t(78,7,45,P.sky);f.t(78,7,38,P.sky);f.t(71,7,43,P.white);f.t(70,7,44,P.white);}},
 {id:'p_micro',room:'kitchen',name:'전자레인지',prop:1,lv:[null,{n:'전자레인지',p:120000}],draw(f){f.b(15,2,18,20,7,21,P.white,1);f.b(16,7,19,18,7,20,P.lav,0);}},
 {id:'p_herb',room:'kitchen',name:'허브 화분',prop:1,lv:[null,{n:'창가 허브',p:15000}],draw(f){[[70,0],[74,0],[78,0]].forEach(([x,y],i)=>{f.tb(x,y,36,x+3,y+3,39,['#d98f6b','#e9dfd3','#b9a7e6'][i],1);for(let k=0;k<10;k++){const a=x+Math.floor(rnd(i,k,1)*4),b=y+Math.floor(rnd(k,i,2)*4),z=40+Math.floor(rnd(i,2,k)*4);f.t(a,b,z,[P.green1,P.green2,P.green3][k%3],6);}});}},
 {id:'kplant',room:'kitchen',name:'주방 화분',prop:1,lv:[null,{n:'큰 화분',p:35000}],draw(f){plant(f,4,68,true);}},
 {id:'p_stools',room:'kitchen',name:'바 의자',need:'island',lv:L10(['바 의자 1개','바 의자 2개','바 의자 3개','원목 바 의자 3개','철제 바 의자 3개','라탄 바 의자 3개','패브릭 바 의자 3개','세이지 바 의자 3개','월넛 가죽 바 의자 3개','벨벳 골드 바 의자 3개'],[60000,120000,180000,240000,240000,300000,330000,330000,450000,600000]),draw(f,lv){f=offF(f,0,10);
   const S=[null,['#fbf3ea',P.lav],['#fbf3ea',P.lav],['#fbf3ea',P.lav],[P.woodL,P.woodL],['#6f6470','#6f6470'],[P.woodL,'#d8bb92'],[P.wood,'#e6dccf'],['#6f6470','#a9bf9a'],['#7a6557','#b08d78'],['#d8b66a',P.lav]][lv];
   for(const x0 of [33,42,51].slice(0,Math.min(lv,3))){const y0=38,x1=x0+7,y1=y0+8,w=S[0];
    for(const [x,y] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]])f.b(x,y,1,x,y,12,w,0);
    f.b(x0,y0,5,x1,y0,5,w,0);f.b(x0,y1,5,x1,y1,5,w,0);f.b(x0,y0,5,x0,y1,5,w,0);f.b(x1,y0,5,x1,y1,5,w,0);
    f.b(x0,y0,12,x1,y1,12,w,0);f.rb(x0,y0,13,x1,y1-1,13,S[1],2,'c');
    if(lv===6){for(let x=x0;x<=x1;x++)for(let z=14;z<=19;z++)if(x===x0||x===x1||z===19||(x+z)%2)f.s(x,y1,z,(x+z)%2?'#d8bb92':'#c4a479',0);continue;}
    if(lv>=7){f.rb(x0,y1,14,x1,y1,19,S[1],1,lv===10?true:'c');continue;}
    f.b(x0,y1,13,x0,y1,18,w,0);f.b(x1,y1,13,x1,y1,18,w,0);f.b(x0,y1,17,x1,y1,18,w,0);f.b(x0,y1,14,x1,y1,14,w,0);}}},
];

function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
const sh=hex(P.shadow),hl=hex(P.light);
// 미리 계산: 보이는 면 + 색 문자열 (상태·화면 종류별로 한 번만)
const PREP={};
function prep(view){if(PREP[view])return PREP[view];
  let list,fl;if(view==='raw'){list=ALL;fl=FALL;}else if(view==='all'){const wh=(Object.assign({shadow:.28,soft:.6,wallH:48,tile:'calm'},(typeof window!=='undefined'&&window.__LOOK)||{})).wallH||6;list=ALL.filter(v=>!(v[6]===2&&v[2]>wh));fl=FALL;}else{const r=ROOMS.find(q=>q.id===view);list=ALL.filter(v=>v[0]>=r.x0-1&&v[0]<=r.x1&&v[1]>=r.y0-1&&v[1]<=r.y1);fl=FALL.filter(v=>v[0]>=2*(r.x0-1)&&v[0]<2*(r.x1+1)&&v[1]>=2*(r.y0-1)&&v[1]<2*(r.y1+1));}
  const set=new Set(list.map(v=>K(v[0],v[1],v[2])));const has=(x,y,z)=>set.has(K(x,y,z));
  const fs=new Set(fl.map(v=>KF(v[0],v[1],v[2])));const hf=(x,y,z)=>fs.has(KF(x,y,z));
  const css=c=>'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';const out=[];
  let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;const bd=(X,Y,Z,h)=>{const sx=X-Y,sy=(X+Y)/2-Z;if(sx-h<mnx)mnx=sx-h;if(sx+h>mxx)mxx=sx+h;if(sy-h<mny)mny=sy-h;if(sy+h>mxy)mxy=sy+h;};
  const LK=Object.assign({shadow:.28,soft:.6,wallH:48,tile:'calm'},(typeof window!=='undefined'&&window.__LOOK)||{});const occ=new Set();
  if(LK.shadow){for(const v of list){if(v[6])continue;occ.add(K(v[0],v[1],v[2]));}}
  const SHC=hex(LK.shc||'#8c7a8a');
  for(const v of list){const [x,y,z]=v;const t=!has(x,y,z+1),l=!has(x,y+1,z),r=!has(x+1,y,z);if(!t&&!l&&!r)continue;let c=[v[3],v[4],v[5]];
    if(v[6]&&LK.wallL)c=mix(c,[255,252,248],LK.wallL);
    if(z===0&&!v[6]&&LK.floorD)c=mix(c,[120,100,100],LK.floorD);
    let ct=c;if(LK.shadow&&t&&!v[6]){let a=0;for(let zz=z+2;zz<=z+20;zz++)if(occ.has(K(x,y,zz))){a=LK.shadow;break;}
      if(!a){let n=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(occ.has(K(x+dx,y+dy,z+1)))n++;if(n)a=LK.shadow*(LK.soft||.6);}
      if(a)ct=mix(c,SHC,a);}
    out.push([x,y,z,t?css(mix(ct,hl,.14)):0,l?css(mix(c,sh,.16)):0,r?css(mix(c,sh,.32)):0,1,x+y+z+1.5]);bd(x,y,z,1);}
  for(const v of fl){const [x,y,z]=v;const t=!hf(x,y,z+1),l=!hf(x,y+1,z),r=!hf(x+1,y,z);if(!t&&!l&&!r)continue;const c=[v[3],v[4],v[5]];const X=x/2,Y=y/2,Z=z/2;
    out.push([X,Y,Z,t?css(mix(c,hl,.14)):0,l?css(mix(c,sh,.16)):0,r?css(mix(c,sh,.32)):0,.5,X+Y+Z+.75]);bd(X,Y,Z,.5);}
  out.sort((a,b)=>a[7]-b[7]||a[2]-b[2]);
  return PREP[view]={list:out,b:[mnx,mxx,mny,mxy]};}
const IMG={};
function draw(canvas,view,pad){const W2=canvas.width,H2=canvas.height,key=view+'|'+W2+'x'+H2;const p=prep(view);const [mnx,mxx,mny,mxy]=p.b;
  const s=Math.min((W2-pad*2)/(mxx-mnx),(H2-pad*2)/(mxy-mny));const ox=W2/2-(mnx+mxx)/2*s, oy=H2/2-(mny+mxy)/2*s;
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,W2,H2);
  if(IMG[key]){ctx.drawImage(IMG[key],0,0);return {s,ox,oy};}
  const off=document.createElement('canvas');off.width=W2;off.height=H2;const g=off.getContext('2d');g.lineWidth=Math.min(1,s*.12);g.lineJoin='round';
  const f=(c,a,b,c2,d,e,f2,h2,i)=>{g.fillStyle=g.strokeStyle=c;g.beginPath();g.moveTo(a,b);g.lineTo(c2,d);g.lineTo(e,f2);g.lineTo(h2,i);g.closePath();g.fill();g.stroke();};
  for(const v of p.list){const q=s*v[6],X1=ox+(v[0]-v[1])*s, Y1=oy+(v[0]+v[1])*s/2-v[2]*s;
    if(v[3])f(v[3],X1,Y1-q,X1+q,Y1-q/2,X1,Y1,X1-q,Y1-q/2);
    if(v[4])f(v[4],X1-q,Y1-q/2,X1,Y1,X1,Y1+q,X1-q,Y1+q/2);
    if(v[5])f(v[5],X1,Y1,X1+q,Y1-q/2,X1+q,Y1+q/2,X1,Y1+q);}
  IMG[key]=off;ctx.drawImage(off,0,0);return {s,ox,oy};}
function fit(canvas){const pn=canvas.parentNode,R=pn.getBoundingClientRect(),r={width:pn.clientWidth,height:pn.clientHeight},z=r.width?R.width/r.width:1;const dpr=Math.min(2,(window.devicePixelRatio||1)*z);const w=Math.round(r.width*dpr),hh=Math.round(r.height*dpr);if(canvas.width===w&&canvas.height===hh)return;canvas.width=w;canvas.height=hh;canvas.style.width=r.width+'px';canvas.style.height=r.height+'px';}

let ALL=[];
let SKEY='';
function snapF(skip){const m=new Map();for(const [q,v] of F){if(skip&&skip.has(q)&&V.has(K(v[0]>>1,v[1]>>1,v[2]>>1)))continue;const x=v[0]>>1,y=v[1]>>1,z=v[2]>>1,k=K(x,y,z);if(V.has(k))continue;let e=m.get(k);if(!e){e={x,y,z,n:0,c:{}};m.set(k,e);}e.n++;e.c[v[6]]=(e.c[v[6]]||0)+1;}
 for(const e of m.values()){if(e.n<(window.SNAPN||2))continue;let best=null,bn=0;for(const c in e.c)if(e.c[c]>bn){bn=e.c[c];best=c;}const [r,g,b]=hex(best);V.set(K(e.x,e.y,e.z),[e.x,e.y,e.z,r,g,b,0,r,g,b,0]);}F.clear();
 /* 다리 위 모서리가 깎여 빈 칸이 생기면 위 판 색으로 채움 */
 const add=[];for(const v of V.values()){const [x,y,z]=v;if(z>20||V.has(K(x,y,z+1)))continue;if(z>1&&!V.has(K(x,y,z-1)))continue;let hn=0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(V.has(K(x+a,y+b,z)))hn++;if(hn>1)continue;
  let up=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(a||b){const u=V.get(K(x+a,y+b,z+1));if(u)up.push(u);}if(up.length<3)continue;const u=up.find(q=>q[0]===x||q[1]===y)||up[0];add.push([x,y,z+1,u[3],u[4],u[5],0,u[3],u[4],u[5],0]);}
 for(const a of add)if(!V.has(K(a[0],a[1],a[2])))V.set(K(a[0],a[1],a[2]),a);}
/* 러그는 바닥에 칠해서(두께 없이) 둥근 가장자리의 작은 옆면이 생기지 않게 */
function flatRugs(pre){for(const [k,v] of [...V]){if(pre.has(k)||v[2]!==1)continue;if(V.has(K(v[0],v[1],2)))continue;const fk=K(v[0],v[1],0),fv=V.get(fk);if(!fv)continue;V.set(fk,[fv[0],fv[1],0,v[3],v[4],v[5],fv[6],v[7]||v[3],v[8]||v[4],v[9]||v[5],0]);V.delete(k);}}
function rebuild(state){const k=JSON.stringify(state);if(k===SKEY)return;SKEY=k;for(const x in PREP)delete PREP[x];for(const x in IMG)delete IMG[x];V.clear();F.clear();shell();builtins();let RUGF=null;const PRE=new Set(V.keys());for(const it of [...ITEMS].sort((p,q)=>/rug$/.test(q.id)-/rug$/.test(p.id))){if(RUGF===null&&!/rug$/.test(it.id)){RUGF=new Set(F.keys());flatRugs(PRE);}const lv=state[it.id]||0;if(lv>0&&(!it.need||state[it.need])){const rm=remapFor(it,lv,state['c_'+it.id]);REMAP=rm;it.draw(room(it.room),lv,state);REMAP=null;}}snapF(RUGF);ALL=[...V.values()];FALL=[];}
let T0=null;window.houseProj=(x,y,z)=>T0?{x:(T0.ox+(x-y)*T0.s)/2,y:(T0.oy+(x+y)*T0.s/2-z*T0.s)/2}:null;
function drawHouse(canvas){fit(canvas);if(!canvas.width)return [];const t=draw(canvas,'all',20);T0=t;canvas._t=t;
  const k=canvas.width/canvas.clientWidth||2;return ROOMS.map(r=>{const cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2;return {id:r.id,name:r.name,x:(t.ox+(cx-cy)*t.s)/k,y:(t.oy+(cx+cy)*t.s/2)/k};});}
function drawRoom(canvas,id){fit(canvas);if(!canvas.width)return;T0=draw(canvas,id,24);canvas._t=T0;}
window.HOUSE_ROOMS=ROOMS;
window.renderItem=function(canvas,id,lv,st){SKEY='';for(const x in PREP)delete PREP[x];for(const x in IMG)delete IMG[x];V.clear();F.clear();
 if(id==='builtin_kitchen'||id==='builtin_bath'){builtins();const r=ROOMS.find(q=>q.id===id.split('_')[1]);ALL=[...V.values()].filter(v=>v[0]>=r.x0&&v[0]<=r.x1&&v[1]>=r.y0-1&&v[1]<=r.y1);FALL=[];}
 else{const it=ITEMS.find(x=>x.id===id);REMAP=remapFor(it,lv,(st||{})['c_'+id]);it.draw(room(it.room),lv,st||{});REMAP=null;snapF();ALL=[...V.values()];FALL=[];}
 fit(canvas);draw(canvas,'raw',16);for(const x in IMG)delete IMG[x];for(const x in PREP)delete PREP[x];};window.HOUSE_ITEMS=ITEMS;window.HOUSE_COLORS=COLORS;
window.mountHouse=function(box,opts){
  opts=opts||{};
  box.insertAdjacentHTML('beforeend','<canvas></canvas><div class="hmarks"></div><div class="hlabels"></div><button class="hback">← 집 전체</button><div class="hname"></div>');
  const cv=box.querySelector('canvas'),lb=box.querySelector('.hlabels'),bk=box.querySelector('.hback'),nm=box.querySelector('.hname'),mk=box.querySelector('.hmarks');let cur=null;
  const inRoom=(c,id)=>{const r=ROOMS.find(q=>q.id===id);return c.x>=r.x0&&c.x<=r.x1&&c.y>=r.y0&&c.y<=r.y1;};
  function marks(){const cs=(opts.chars?opts.chars():[]).filter(c=>c.x!=null&&(!cur||inRoom(c,cur)));
    mk.innerHTML=cs.map(c=>{const t=cv._t;if(!t)return '';const k=cv.width/cv.clientWidth||2;const p={x:(t.ox+(c.x-c.y)*t.s)/k,y:(t.oy+(c.x+c.y)*t.s/2-c.z*t.s)/k};return `<div class="mk ${c.who}${cur?' big':''}" style="left:${p.x}px;top:${p.y}px"><span class="ava"><img src="${c.img}" alt=""></span></div>`;}).join('');}
  function home(){cur=null;box.classList.remove('zoom');nm.textContent='';const pos=drawHouse(cv);marks();
    lb.innerHTML=opts.labels===false?'':pos.map(p=>`<button class="hl" data-id="${p.id}" style="left:${p.x}px;top:${p.y}px"><span>${p.name}</span></button>`).join('');
    lb.querySelectorAll('.hl').forEach(b=>b.onclick=e=>{e.stopPropagation();open(b.dataset.id);});}
  function open(id){cur=id;box.classList.add('zoom');lb.innerHTML='';nm.textContent=ROOMS.find(r=>r.id===id).name;drawRoom(cv,id);marks();opts.onRoom&&opts.onRoom(id);}
  bk.onclick=e=>{e.stopPropagation();home();opts.onRoom&&opts.onRoom(null);};
  box.openRoom=open;box.goHome=home;box.marks=marks;box.room=()=>cur;
  box.refresh=state=>{rebuild(state);cur?drawRoom(cv,cur):home();marks();};
  rebuild(opts.state||{});home();
};
})();
