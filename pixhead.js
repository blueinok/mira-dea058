/* 도트 두상 메이커: 96x96 선화풍 정면 두상. 파츠는 이 파일에서 직접 그린 것. */
(function(g){
const K=2,W=48*K,OL='#1c2445';
const h2r=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const r2h=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=h2r(a),y=h2r(b);return r2h(x.map((v,i)=>v+(y[i]-v)*t))};
const tone=(c,k)=>({o:mix(c,OL,.9),d:mix(c,OL,.3),'#':c,l:mix(c,'#ffffff',.5),L:mix(c,'#ffffff',.8),q:mix(c,OL,.12)});
const FIX={w:'#ffffff',W:'#dfe3ec',G:'#9aa1b3',k:'#2b2433',K:'#5a5466',y:'#f7cf5a',Y:'#c9952f',r:'#e0404a',R:'#9c2635',p:'#f7a6b4',P:'#fbc9d2',e:'#ffffff',b:'#4a70c9',m:'#a9c4e6',x:'#c45b66',n:'#8a5634',s2:'#fff'};
const PAL={
 skin:['#fff1e8','#ffffff','#f3cdb2','#e2ac87','#b97d58','#83553a','#d9f0d2','#e4dcf7'],
 hair:['#3c4260','#a7aab6','#a26a3c','#e8be5c','#fbefc9','#c85a4a','#eeeaf3','#9aa0b0','#6f8fd6','#f0a0c4','#78b48a','#9b78cf'],
 eye:['#8a8e9c','#8a5a36','#4f8be0','#4fb07a','#d2505c','#a070e0','#e0a83a'],
 cloth:['#2b3354','#d24e55','#5aa673','#ecc45a','#8466c2','#3e4552','#f4f0e8','#a06f4c','#f093b2','#5cb8cc','#2c3a66','#aab1bf'],
 hat:['#e0484f','#2c3a66','#3e4552','#5aa673','#ecc45a','#8466c2','#a06f4c','#f4f0e8','#5cb8cc'],
 scarf:['#e0484f','#5aa673','#ecc45a','#5a7ec2','#f4f0e8','#f093b2','#8466c2','#3e4552'],
 bg:['','#ffffff','#d9ecfa','#e0f3dc','#fbe0e6','#ebe4fa','#34405c','#3f2f39','#fbd57c']
};
// ── 그리기 도구 (좌표는 연속값, 칸 중심 = x+.5)
const NL=()=>new Array(W*W).fill(null);
const ok=(x,y)=>x>=0&&y>=0&&x<W&&y<W;
const set=(l,x,y,c)=>{if(ok(x,y))l[y*W+x]=c};
const get=(l,x,y)=>ok(x,y)?l[y*W+x]:null;
const fill=(l,f,c)=>{for(let y=0;y<W;y++)for(let x=0;x<W;x++)if(f((x+.5)/K,(y+.5)/K))l[y*W+x]=c;return l};
const E=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
const Rc=(x0,y0,x1,y1)=>(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;
const Pg=pts=>(x,y)=>{let s=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[a,b]=pts[i],[c,d]=pts[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)s=!s}return s};
const S=h=>h.concat(h.slice().reverse().map(([x,y])=>[48-x,y]));
const and=(f,h)=>(x,y)=>f(x,y)&&h(x,y),not=f=>(x,y)=>!f(x,y),or=(...fs)=>(x,y)=>fs.some(f=>f(x,y));
const mir=f=>(x,y)=>f(x,y)||f(48-x,y);
function line(l,x0,y0,x1,y1,c){lineP(l,x0*K,y0*K,x1*K,y1*K,c)}
function lineP(l,x0,y0,x1,y1,c){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){set(l,x0,y0,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
const mline=(l,x0,y0,x1,y1,c)=>{line(l,x0,y0,x1,y1,c);lineP(l,W-1-Math.round(x0*K),y0*K,W-1-Math.round(x1*K),y1*K,c)};
const sB=(l,x,y,c)=>{for(let a=0;a<K;a++)for(let b=0;b<K;b++)set(l,x*K+a,y*K+b,c)};const gB=(l,x,y)=>get(l,x*K,y*K);
function art(l,x,y,rows,m){rows.forEach((r,i)=>{for(let j=0;j<r.length;j++){const c=r[j];if(c==='.')continue;sB(l,x+j,y+i,c);if(m)sB(l,47-x-j,y+i,c)}})}
function artH(l,x,y,rows,m){rows.forEach((r,i)=>{for(let j=0;j<r.length;j++){const c=r[j];if(c==='.')continue;set(l,x+j,y+i,c);if(m)set(l,W-1-x-j,y+i,c)}})}
function ink(l,c,only){const t=l.slice();for(let y=0;y<W;y++)for(let x=0;x<W;x++){const v=t[y*W+x];if(v==null||(only&&!only.includes(v)))continue;
 if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>ok(x+a,y+b)&&t[(y+b)*W+x+a]==null))l[y*W+x]=c||'o'}return l}
function edge(l,dx,dy,n,c,from){const t=l.slice();for(let y=0;y<W;y++)for(let x=0;x<W;x++){if(t[y*W+x]!==(from||'#'))continue;
 for(let k=1;k<=n;k++){const X=x+dx*k,Y=y+dy*k;if(ok(X,Y)&&t[Y*W+X]==null){l[y*W+x]=c||'d';break}}}return l}
const clear=(l,f)=>{for(let y=0;y<W;y++)for(let x=0;x<W;x++)if(f((x+.5)/K,(y+.5)/K))l[y*W+x]=null;return l};
const recol=(l,f,from,c)=>{for(let y=0;y<W;y++)for(let x=0;x<W;x++){const v=l[y*W+x];if(v!=null&&(from==null||from.includes(v))&&f(x+.5,y+.5))l[y*W+x]=c}return l};
const P=(s,l,o)=>Object.assign({s,l},o||{});

// ── 얼굴형 (반쪽 윤곽: 위 가운데 → 턱 가운데)
const FACE={
 round:{n:'둥근',ex:0,h:[[24,9],[16,10],[12.6,14],[11.6,21],[11.8,27],[13.2,31.5],[16,35],[20,37.6],[24,38.6]]},
 slim:{n:'갸름한',ex:.7,h:[[24,9],[16.4,10],[13.2,14],[12.4,21],[12.6,27],[14,31.5],[17,35.2],[21,38.4],[24,39.6]]},
 square:{n:'각진',ex:0,h:[[24,9],[15.6,9.6],[12.2,13],[11.4,21],[11.6,29],[13,33],[16.5,36.4],[20,37.8],[24,38.2]]},
 chubby:{n:'통통한',ex:-.8,h:[[24,9],[15.4,10],[11.6,14],[10.6,21],[10.8,28],[12.4,32.4],[15.6,36],[20,38.2],[24,38.8]]}
};
function faceL(st){const f=FACE[st.face]||FACE.round,l=NL();fill(l,Pg(S(f.h)),'#');ink(l,'o');
 artH(l,46,63,['.d','dd']);return l}
function earL(st){const f=FACE[st.face]||FACE.round,l=NL(),x=11.8-f.ex*1.2;fill(l,mir(E(x,26.5,2.3,3.3)),'#');fill(l,mir(E(x+.6,26.8,1,1.8)),'d');ink(l,'o');return l}
function neckL(){const l=NL();fill(l,Rc(19.6,33,28.4,44),'#');ink(l,'o');return l}

// ── 눈 (왼눈 8칸, x=14부터, 오른쪽은 대칭)
const EYES={
 dot:{n:'보통',a:['................','....oooooooo....','..oooooooooooo..','.ooooooooooooooo','o..dd#oooo#dd...','...d#eooooo#d...','...d##oooo##d...','....d######d....','.....dllllld....','................','....dddd........']},
 big:{n:'큰 눈',a:['....oooooooo....','..oooooooooooo..','.oooooooooooooo.','oo.dddddddddd.oo','o..d#eeooo##d...','...d#eeoooo#d...','...d##oooo##d...','...d###oo###d...','....d######d....','.....dllllld....','................','....dddd........']},
 shine:{n:'반짝',a:['....oooooooo....','..oooooooooooo..','.oooooooooooooo.','oo.dddddddddd.oo','o..d#eeooo##d...','...d#eeoooe#d...','...d##oooo##d...','...d#l#oo#e#d...','....d#l##le#....','.....dlelld.....','................','....dddd........']},
 closed:{n:'웃는 눈',a:['................','................','................','.....oooooo.....','...oo......oo...','..o..........o..','.o...........o..','................','.....dddd.......']},
 narrow:{n:'가는 눈',a:['................','................','................','..oooooooooooo..','.ooooooooooooooo','oooooooooooooooo','o...d#ooo#d.....','.....dllld......','................','....dddd........']},
 angry:{n:'노려보는',a:['................','ooo.............','..oooooo........','....oooooooooo..','......ooooooooo.','....dd#ooo#d....','....d#eoooo#d...','.....d#ooo#d....','......dllld.....','................','.....dddd.......']},
 sleepy:{n:'졸린',a:['................','................','................','................','...oooooooooooo.','.ooooooooooooooo','oooooooooooooooo','o...d#ooooo#d...','....d##ooo##d...','.....dllllld....','................','....dddd........']}
};
function eyeL(st){const e=EYES[st.eyes]||EYES.dot,l=NL();artH(l,27,45,e.a,1);return l}
const BROWS={none:{n:'없음'},normal:{n:'보통',f:l=>{mline(l,15,19.6,18,19,'o');mline(l,18,19,21.4,19.4,'o')}},thick:{n:'굵은',f:l=>{mline(l,15,19.6,21.4,19,'o');mline(l,15,20.1,21.4,19.5,'o');mline(l,15.4,20.6,21.2,20,'o')}},
 sad:{n:'처진',f:l=>{mline(l,15,20.6,18.4,19.8,'o');mline(l,18.4,19.8,21.4,18.4,'o')}},up:{n:'올라간',f:l=>{mline(l,15,18.4,18.4,19.4,'o');mline(l,18.4,19.4,21.4,20.6,'o')}}};
function browL(st){const b=BROWS[st.brows];if(!b||!b.f)return null;const l=NL();b.f(l);return l}
const MOUTH={
 smile:{n:'미소',a:['o......o','.oooooo.','...ll...']},flat:{n:'일자',a:['........','..oooo..','...ll...']},open:{n:'벌린',a:['..oooo..','.oRRRRo.','.oRRRRo.','..oooo..']},
 grin:{n:'활짝',a:['oooooooo','owwwwwwo','.oRRRRo.','..oooo..']},frown:{n:'시무룩',a:['..oooo..','.o....o.','o......o']},
 smirk:{n:'씩',a:['.......o','...oooo.','.oo.....','...ll...']},cat:{n:'고양이',a:['o..oo..o','.oo..oo.']}};
function mouthL(st){const m=MOUTH[st.mouth]||MOUTH.smile,l=NL();artH(l,44,70,m.a);return l}
const CHEEK={none:{n:'없음'},
 blush:{n:'홍조',f:l=>{fill(l,mir(E(17.4,32.2,2.6,1.2)),'q')}},
 freck:{n:'주근깨',f:l=>{art(l,14,30,['d..d','.d..d'],1)}},
 bandage:{n:'반창고',f:l=>{art(l,28,29,['GWWWWG','WwWWwW','GWWWWG'])}}};
function cheekL(st){const c=CHEEK[st.cheek];if(!c||!c.f)return null;const l=NL();c.f(l);return l}
const MARK={none:{n:'없음'},
 scar:{n:'눈 흉터',f:l=>{line(l,21,20,15,33,'x');line(l,22,20,16,33,'P')}},
 scar2:{n:'볼 흉터',f:l=>{line(l,28,31,34,30,'x');[29,31,33].forEach(x=>{line(l,x,29.4,x,31.4,'x')})}},
 blood:{n:'핏자국',f:l=>{art(l,30,17,['..r...','.rRr..','rRRr.r','.rr...','..r...','......','...r..','...R..'])}},
 blood2:{n:'옷 핏자국',f:l=>{art(l,28,41,['..r...','.rRr.r','rRRRr.','.rRr..','..r..r'])}},
 soot:{n:'그을음',f:l=>{art(l,13,31,['.K.K','K.K.','.K..']);art(l,30,22,['K.K','.K.','K..']);art(l,25,36,['.K','K.'])}}};
function markL(st){const c=MARK[st.mark];if(!c||!c.f)return null;const l=NL();c.f(l);return l}

// ── 머리 (앞머리 반쪽 윤곽 + 결 선)
const HC=[[24,2.9],[19,3.1],[12.6,5.2],[9.4,8.6],[7.8,13]];
const HAIR={
 none:{n:'민머리'},
 short:{n:'짧은',f:[...HC,[7.4,18],[8.2,24],[9.8,30],[11.6,32.6],[12.2,26],[12.8,21.4],[14.4,22.4],[15.8,18.6],[17.6,21.4],[19,18],[20.6,21],[21.6,17.8],[23,24],[24,19]],ln:[[12.8,21.4,13.4,11],[15.8,18.6,16.4,9],[19,18,19.4,8],[21.6,17.8,21.8,8]]},
 bangs:{n:'앞머리',f:[...HC,[7.4,19],[7.8,27],[9.2,32.6],[11.6,33.4],[12.4,25],[13.4,21.4],[14.6,20.4],[15.6,18.6],[16.8,20.8],[18.2,18.4],[19.4,21],[20.8,18.6],[22.4,22.4],[23.2,21],[24,23]],ln:[[13.4,22.6,13.8,10],[15.6,19.4,16,9],[18.2,19.2,18.6,8],[20.8,19.4,21,8],[23.2,21,23.4,9]]},
 side:{n:'옆가르마',full:[[30,2.6],[24,2.4],[17.6,3],[12.6,5.2],[9.4,8.6],[7.8,13],[7.4,18],[8,25],[9.6,31],[11.8,33],[12.4,26],[13.6,22.4],[15.2,23.8],[16.6,19.6],[18.4,22.2],[20.4,18.4],[22.4,21],[25,16.6],[28,13.6],[31.4,15.6],[34,20],[35.6,27],[37.4,32],[39.4,29],[40.4,22],[40.4,15],[38.8,9.4],[35.4,5.2]],ln:[[16.6,19.6,15,9],[20.4,18.4,19,8],[25,16.6,24,7],[31.4,15.6,33,8]]},
 spiky:{n:'삐죽',f:[[24,.6],[21.6,3.6],[18.6,0],[16.6,4],[12.4,1.6],[12.6,6.4],[8.4,5.8],[9.4,10],[6,13.4],[8,17],[7.6,22.6],[9,28],[11.4,31],[12.6,24],[13.8,21.4],[15.2,23.4],[16.4,18.6],[18.2,22.4],[19.8,17.8],[21.6,21.6],[22.6,18],[24,22]],ln:[[13.8,21.4,14,11],[16.4,18.6,17,9],[19.8,17.8,20,8]]},
 bob:{n:'단발',f:[...HC,[8.2,19],[7.8,27],[8.2,34],[9.4,38.6],[12.4,38.8],[12.6,31],[12.4,25],[13.4,21.4],[14.6,20.4],[15.6,18.6],[16.8,20.8],[18.2,18.4],[19.4,21],[20.8,18.6],[22.4,22.4],[23.2,21],[24,23]],ln:[[15.6,19.4,16,9],[18.2,19.2,18.6,8],[20.8,19.4,21,8],[10.4,22,10,36]],b:[[24,8],[14,8.6],[8.4,14],[7.4,24],[7.2,34],[8.4,39.4],[24,39.4]]},
 long:{n:'긴머리',f:[...HC,[8.2,19],[7.8,28],[8,37],[8.6,45],[9.4,48],[12.6,48],[12.4,40],[12.6,31],[12.4,25],[13.4,21.4],[14.6,20.4],[15.6,18.6],[16.8,20.8],[18.2,18.4],[19.4,21],[20.8,18.6],[22.4,22.4],[23.2,21],[24,23]],ln:[[15.6,19.4,16,9],[18.2,19.2,18.6,8],[20.8,19.4,21,8],[10.4,22,10,46]],b:[[24,8],[14,8.6],[8,14],[6.6,26],[6,38],[5.4,48],[24,48]]},
 bun:{n:'똥머리',f:null,base:'short',bb:E(24,3.6,6.2,4.6)},
 ponytail:{n:'꽁지머리',f:null,base:'short',bfull:[[33,8],[38,7],[42.6,11],[43.4,19],[42,28],[40.4,36],[37.6,41],[38.4,33],[38.6,24],[37.4,16]]}
};
function hairFront(st){const h0=HAIR[st.hair]||HAIR.short;const h=h0.base?HAIR[h0.base]:h0;if(!h.f&&!h.full)return null;
 const l=NL(),pts=h.full||S(h.f);fill(l,Pg(pts),'#');edge(l,0,1,5,'d');edge(l,0,1,2,'o','d');
 (h.ln||[]).forEach(([x,y,x2,top])=>{if(h.full)line(l,x,y,x2,top,'d');else mline(l,x,y,x2,top,'d')});
 pts.forEach(([x,y],n)=>{if(y<17.5)return;const tx=24+(x-24)*.6,ty=8+Math.abs(x-24)*.1;line(l,tx,ty,x,y-1.4,n%3?'d':'o')});
 for(let Y=4*K;Y<=15*K;Y++)for(let X=0;X<W;X++){if(l[Y*W+X]!=='#')continue;const x=(X+.5)/K,y=(Y+.5)/K,v=((x-24)/13)**2+((y-15)/8.6)**2;if(v>.84&&v<1.02&&(X%5)<3)l[Y*W+X]=(X%5)===1?'L':'l'}
 ink(l,'o');return l}
function hairBack(st){const h=HAIR[st.hair]||HAIR.short;const l=NL();let any=false;
 if(h.b){fill(l,Pg(S(h.b)),'d');any=true}
 if(h.bb){fill(l,h.bb,'#');any=true}
 if(h.bfull){fill(l,Pg(h.bfull),'#');line(l,39,9,40,38,'d');line(l,41,12,39.6,34,'o');any=true}
 if(!any)return null;if(h.b){for(let k=0;k<7;k++){const x=8+k*1.2;mline(l,x,14+k,x-.6,47,k%2?'o':'#')}}ink(l,'o');return l}

// ── 수염
const BEARD={none:{n:'없음'},
 stubble:{n:'까칠',f:(l,st)=>{const f=FACE[st.face]||FACE.round,ins=Pg(S(f.h));for(let y=31;y<39;y++)for(let x=12;x<36;x++){if(ins(x+.5,y+.5)&&!ins(x+.5,y-2.5+.5)===false&&((x*7+y*3)%4===0)&&(y>34||x<17||x>30))sB(l,x,y,'d')}}},
 mustache:{n:'콧수염',f:l=>{art(l,18,32,['..oooo','.o####','o###d.','o..'],1)}},
 goatee:{n:'염소',f:l=>{art(l,21,36,['.o##','o###','.o##','..o#'],1)}},
 full:{n:'덥수룩',f:(l,st)=>{const f=FACE[st.face]||FACE.round;fill(l,and(Pg(S(f.h.map(([x,y])=>[x+(x<24?-.6:0),y+1.4]))),(x,y)=>y>28.5),'#');clear(l,Rc(19.6,32.6,28.4,35.6));edge(l,0,-1,1,'d');ink(l,'o')}},
 santa:{n:'산타 수염',fix:1,f:(l,st)=>{fill(l,Pg(S([[24,30],[13,26],[11.6,31],[12.4,38],[15.6,43],[19.6,46.4],[24,47.6]])),'w');
  for(let y=33;y<47;y+=3)for(let x=13;x<35;x+=4)sB(l,x+(y%2),y,'W');clear(l,E(24,35,3.2,1.8));
  art(l,16,31,['..wwww','.wWwww','wwww..'],1);ink(l,'G')}}};
function beardL(st){const b=BEARD[st.beard];if(!b||!b.f)return null;const l=NL();b.f(l,st);if(st.beard==='mustache'||st.beard==='goatee')ink(l,'o');return {l,fix:b.fix}}

// ── 안경·귀 장식
const ring=(cx,cy,r,w)=>and(E(cx,cy,r,r),not(E(cx,cy,r-(w||1),r-(w||1))));
const GLASS={none:{n:'없음'},
 round:{n:'둥근',f:l=>{fill(l,mir(ring(18,27.6,4.6)),'k');mline(l,22,26,23,26,'k');mline(l,13,26,11,25,'k')}},
 square:{n:'네모',f:l=>{fill(l,mir(and(Rc(13,23.5,22.4,31.4),not(Rc(14,24.5,21.4,30.4)))),'k');mline(l,22,25,23,25,'k');mline(l,13,25,11,25,'k')}},
 sun:{n:'선글라스',f:l=>{fill(l,mir(Pg([[12.6,24],[22.6,24],[22.2,29],[20,31],[15,31],[13,29]])),'k');mline(l,22,25,23,25,'k');art(l,14,25,['.KK','K..'],1)}},
 mono:{n:'외알',f:l=>{fill(l,ring(30,27.6,4.6),'y');line(l,33,31,36,40,'Y')}}};
function glassL(st){const c=GLASS[st.glass];if(!c||!c.f)return null;const l=NL();c.f(l);return l}
const ACC={none:{n:'없음'},
 earbud:{n:'이어폰',f:(l,x)=>{fill(l,mir(E(x,27.6,1.8,1.8)),'w');ink(l,'G');mline(l,x,29,x,35,'m');mline(l,x,35,x+6.3,44,'m')}},
 earring:{n:'귀걸이',f:(l,x)=>{art(l,Math.round(x)-1,29,['.y.','yYy','.y.'],1)}},
 headset:{n:'헤드셋',f:(l,x)=>{fill(l,and(ring(24,18,15.4,1.6),(X,Y)=>Y<20),'k');fill(l,mir(E(x-.4,26,2.8,4)),'k');fill(l,mir(E(x-.2,25,1,1.8)),'K')}}};
function accL(st){const c=ACC[st.acc];if(!c||!c.f)return null;const f=FACE[st.face]||FACE.round,l=NL();c.f(l,11.8-f.ex*1.2);return l}

// ── 옷
const SH=S([[24,40],[18,40.4],[11.6,41.8],[6.6,43.8],[3.6,46.6],[3,48.5]]);
function bodyBase(){const l=NL();fill(l,and(Pg(SH),(x,y)=>y<48.5),'#');return l}
const CLOTH={
 tee:{n:'티셔츠',f:l=>{clear(l,E(24,40,4.6,2.6));fill(l,and(E(24,40,5.6,3.4),not(E(24,40,4.6,2.6))),'d');mline(l,9,45,10,47,'d')}},
 shirt:{n:'셔츠',f:l=>{clear(l,Pg([[20,40],[24,46],[28,40]]));fill(l,mir(Pg([[18.6,39.6],[23.8,46.2],[20,46],[17,41.6]])),'w');line(l,24,46,24,48,'d');mline(l,9,45,10,47,'d')}},
 hood:{n:'후드',f:l=>{fill(l,Pg(S([[24,43],[19,40],[15,37.6],[11,39.6],[9.6,42.6]])),'d');clear(l,E(24,40.6,4.2,2.6));mline(l,21,42,21,47,'w');art(l,20,47,['w'],1)}},
 suit:{n:'정장',f:l=>{fill(l,Pg([[19.4,40],[24,48.5],[28.6,40]]),'w');fill(l,Pg([[23,42],[25,42],[25.6,47],[24,48.6],[22.4,47]]),'r');art(l,22,41,['RRRR'],0);mline(l,19,40,23,48,'o');mline(l,17,41,20,46,'d')}},
 sweater:{n:'스웨터',f:l=>{fill(l,Rc(18.8,37.6,29.2,42),'#');for(let x=19;x<29;x+=2)line(l,x,38,x,41,'d');for(let y=44;y<48;y+=3)for(let x=6;x<42;x+=4)sB(l,x+(y%2)*2,y,'l')}},
 santa:{n:'산타 옷',f:l=>{clear(l,E(24,40,4.4,2.4));fill(l,and(E(24,40.6,7.4,4.4),not(E(24,40,4.4,2.4))),'w');fill(l,Rc(21.4,43,26.6,48.5),'w');for(let y=41;y<48;y+=2)for(let x=17;x<31;x+=3)if(gB(l,x,y)==='w')sB(l,x,y,'W')}},
 police:{n:'경찰 제복',f:l=>{fill(l,Pg([[20,40],[24,47],[28,40]]),'m');fill(l,Pg([[23.2,42],[24.8,42],[25.2,47],[24,48.6],[22.8,47]]),'k');mline(l,19.6,40,23.4,47,'o');art(l,14,43,['.y.','yYy','.y.']);mline(l,7,43,12,42,'y')}},
 fire:{n:'방화복',f:l=>{fill(l,Rc(18.6,37.6,29.4,42),'#');fill(l,Rc(0,44,48,45.2),'y');fill(l,Rc(0,45.4,48,46.4),'W');line(l,24,38,24,48,'o');line(l,23,38,23,48,'d')}},
 apron:{n:'앞치마',f:l=>{apron(l)}},
 apron2:{n:'얼룩 앞치마',f:l=>{apron(l);art(l,18,44,['.n...','nn..R','...RR','.Y...']);art(l,27,45,['Y.','YY'])}}};
function apron(l){fill(l,Pg(SH),'K');clear(l,E(24,40,4.6,2.6));fill(l,Pg(S([[24,43],[17,43],[16.6,48.6],[24,48.6]])),'#');mline(l,17,43,19,40,'#');mline(l,18,43,20,40,'#');fill(l,Rc(16,47,32,48),'d')}
function clothL(st){const c=CLOTH[st.cloth]||CLOTH.tee,l=bodyBase();c.f(l);ink(l,'o');return l}
const SCARF={none:{n:'없음'},plain:{n:'목도리'},stripe:{n:'줄무늬'}};
function scarfL(st){if(!st.scarf||st.scarf==='none')return null;const l=NL();fill(l,or(E(24,40.4,10.4,3.4),Pg([[27,40],[33,40],[33.6,48.5],[28,48.5]])),'#');
 if(st.scarf==='stripe')for(let y=0;y<W;y++)for(let x=0;x<W;x++){const X=x/K|0,Y=y/K|0;if(l[y*W+x]&&((X>27&&Y>41)?(Y%3===0):(X%3===0)))l[y*W+x]='w'};
 edge(l,0,1,1,'d');ink(l,'o');return l}

// ── 모자
const HAT={none:{n:'없음'},
 beanie:{n:'털모자',f:l=>{fill(l,and(E(24,14,16,12.6),(x,y)=>y<14),'#');fill(l,Rc(8,11.4,40,16.6),'l');for(let x=9;x<40;x+=2)line(l,x,12,x,15,'d');edge(l,0,1,1,'d');ink(l,'o');const p=NL();fill(p,E(24,1.8,4,3),'w');ink(p,'G');merge(l,p)}},
 santa:{n:'산타 모자',f:l=>{fill(l,or(and(E(24,14,15.6,12),(x,y)=>y<14),Pg([[30,2.6],[37,4.6],[42.4,11],[43,18],[39.4,13],[33,8]])),'#');edge(l,0,1,1,'d');ink(l,'o');
  const b=NL();fill(b,or(Rc(8.4,11.4,39.6,16.4),E(42.6,19,3.2,3.2)),'w');for(let x=9;x<40;x+=3)sB(b,x,13+(x%2),'W');ink(b,'G');merge(l,b)}},
 police:{n:'경찰 모자',f:l=>{fill(l,Pg(S([[24,1.6],[15,2.4],[8.6,6.6],[8.2,13.4]])),'#');fill(l,Rc(8,10,40,13.4),'d');edge(l,0,-1,1,'l');ink(l,'o');art(l,22,4,['.yy.','yYYy','yYYy','.yy.']);
  const v=NL();fill(v,Pg(S([[24,13],[10,13],[12,17.2],[24,17.6]])),'k');line(v,13,14,34,14,'K');merge(l,v)}},
 tophat:{n:'실크햇',f:l=>{fill(l,or(Rc(13.4,-3,34.6,11),E(24,12,17,2.6)),'#');fill(l,Rc(13.4,7.6,34.6,10),'r');line(l,16,-1,16,6,'l');ink(l,'o')}},
 beret:{n:'베레모',f:l=>{fill(l,E(22.4,8.6,17,6.6),'#');edge(l,0,1,2,'d');ink(l,'o');art(l,23,0,['oo','o.'])}},
 elf:{n:'요정 모자',f:l=>{fill(l,Pg([[8.6,14],[14,5],[22,1.4],[32,0],[40,-1.6],[45,-1],[38,2.4],[34,6],[39.4,14]]),'#');edge(l,0,1,1,'d');ink(l,'o');const b=NL();fill(b,or(Rc(8,11.6,40,15.6),E(45,0,2.4,2.4)),'y');ink(b,'Y');merge(l,b)}},
 crown:{n:'왕관',fix:1,f:l=>{fill(l,Pg([[12,12],[12,2],[16,7],[20,0],[24,6],[28,0],[32,7],[36,2],[36,12]]),'y');fill(l,Rc(12,9.6,36,12),'Y');ink(l,'Y');art(l,18,8,['r'],1);sB(l,23,8,'b');sB(l,24,8,'b')}},
 chef:{n:'요리사 모자',fix:1,f:l=>{fill(l,or(E(16.4,5,6.4,5.2),E(24,3,7.4,5.6),E(31.6,5,6.4,5.2),Rc(11,5,37,12)),'w');fill(l,Rc(10,11,38,16),'W');for(let x=14;x<36;x+=5)line(l,x,6,x+1,10,'W');ink(l,'G')}}};
function merge(a,b){for(let i=0;i<a.length;i++)if(b[i]!=null)a[i]=b[i];return a}
function hatL(st){const h=HAT[st.hat];if(!h||!h.f)return null;const l=NL();h.f(l);return {l,fix:h.fix}}

const BG={none:{n:'없음'},flat:{n:'단색'},dot:{n:'물방울'},ring:{n:'동그라미'}};
const CAT=[
 ['face','얼굴',FACE],['hair','머리',HAIR],['eyes','눈',EYES],['brows','눈썹',BROWS],['mouth','입',MOUTH],['cheek','볼',CHEEK],['mark','흔적',MARK],
 ['beard','수염',BEARD],['glass','안경',GLASS],['acc','귀 장식',ACC],['hat','모자',HAT],['cloth','옷',CLOTH],['scarf','목도리',SCARF],['bg','배경',BG]];
const SLOT={face:'skin',hair:'hair',eyes:'eye',brows:'hair',beard:'hair',hat:'hat',cloth:'cloth',scarf:'scarf',bg:'bg'};
const DEF={face:'round',hair:'short',eyes:'dot',brows:'normal',mouth:'smile',cheek:'blush',beard:'none',glass:'none',acc:'none',mark:'none',hat:'none',cloth:'tee',scarf:'none',bg:'flat',skin:1,hairC:1,eyeC:0,clothC:0,hatC:0,scarfC:0,bgC:1};
const CK={skin:'skin',hair:'hairC',eye:'eyeC',cloth:'clothC',hat:'hatC',scarf:'scarfC',bg:'bgC'};
function col(st,slot){const k=CK[slot],a=PAL[slot];let v=st[k];if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))return v;v=+v||0;return a[Math.max(0,Math.min(a.length-1,v))]}
function put(buf,l,slot,st,fix){if(!l)return;if(l.l){fix=l.fix;l=l.l}
 const T=tone(col(st,slot)||'#888888',slot==='skin'?.5:.62),Sk=tone(col(st,'skin'),.5);
 const map={o:T.o,d:T.d,'#':T['#'],l:T.l,L:T.L,q:T.q,z:Sk.d};
 for(let i=0;i<l.length;i++){const c=l[i];if(c==null)continue;const v=fix&&FIX[c]?FIX[c]:(map[c]||FIX[c]);if(v)buf[i]=v}}
function render(st0){const st=Object.assign({},DEF,st0||{}),buf=new Array(W*W).fill(null);
 const face=faceL(st),hf=hairFront(st),neck=neckL();
 // 턱 그림자·앞머리 그림자
 for(let y=0;y<W;y++)for(let x=0;x<W;x++){if(neck[y*W+x]==='#'&&!face[y*W+x]&&(get(face,x,y-1)||get(face,x,y-2)||get(face,x,y-3)))neck[y*W+x]='q';
  if(hf&&face[y*W+x]==='#'&&!hf[y*W+x]&&(get(hf,x,y-1)||get(hf,x,y-2)||get(hf,x,y-3)))face[y*W+x]='q'}
 put(buf,hairBack(st),'hair',st);put(buf,neck,'skin',st);put(buf,clothL(st),'cloth',st);put(buf,scarfL(st),'scarf',st);
 put(buf,earL(st),'skin',st);put(buf,face,'skin',st);put(buf,cheekL(st),'skin',st,1);put(buf,eyeL(st),'eye',st);put(buf,mouthL(st),'skin',st);
 put(buf,markL(st),'skin',st,1);put(buf,beardL(st),'hair',st);put(buf,hf,'hair',st);put(buf,browL(st),'hair',st);
 put(buf,glassL(st),'hair',st,1);put(buf,accL(st),'hair',st,1);put(buf,hatL(st),'hat',st);
 // 흰 외곽선
 const fig=buf.slice();for(let y=0;y<W;y++)for(let x=0;x<W;x++){if(fig[y*W+x])continue;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(ok(x+a,y+b)&&fig[(y+b)*W+x+a]){buf[y*W+x]='#ffffff';break}}
 const bgc=col(st,'bg');
 if(st.bg!=='none'&&bgc){const d2=mix(bgc,'#ffffff',.4),d3=mix(bgc,OL,.1);
  for(let y=0;y<W;y++)for(let x=0;x<W;x++){if(buf[y*W+x])continue;let c=bgc;
   {const X=x/K|0,Y=y/K|0;if(st.bg==='dot'&&Y%6===1&&(X+(Y%12===1?0:3))%6===1)c=d2}
   if(st.bg==='ring'&&Math.hypot((x+.5)/K-24,(y+.5)/K-24)>21)c=d3;buf[y*W+x]=c}}
 return buf}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function random(lock){const st={};CAT.forEach(([k,,t])=>{st[k]=rnd(Object.keys(t))});
 ['beard','glass','hat','scarf','mark','acc'].forEach(k=>{if(Math.random()<.6)st[k]='none'});if(st.bg==='none')st.bg='flat';
 Object.entries(CK).forEach(([s,k])=>{st[k]=Math.floor(Math.random()*PAL[s].length)});if(!PAL.bg[st.bgC])st.bgC=1;
 return Object.assign(st,lock||{})}
function draw(cv,st,sc){sc=sc||2;cv.width=cv.height=W*sc;const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);const b=render(st);
 for(let i=0;i<b.length;i++)if(b[i]){c.fillStyle=b[i];c.fillRect((i%W)*sc,Math.floor(i/W)*sc,sc,sc)}return cv}
function toPng(st,sc){const cv=document.createElement('canvas');draw(cv,st,sc||2);return cv.toDataURL('image/png')}
function clean(st){const o={};Object.keys(DEF).forEach(k=>{const v=st&&st[k];if(v!=null&&(typeof v==='number'||(typeof v==='string'&&v.length<20)))o[k]=v});return Object.assign({},DEF,o)}

// ── 편집 화면
const CSS=`.phx{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}.phx .phv{flex:0 0 auto;text-align:center}
.phx canvas.big{width:192px;height:192px;image-rendering:pixelated;border:1px solid var(--line,#ccc);border-radius:10px;background:repeating-conic-gradient(#0000 0 25%,#0001 0 50%) 0 0/16px 16px}
.phx .phr{flex:1 1 260px;min-width:0}.phx .tabs{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}
.phx .tabs button{font:inherit;font-size:13px;padding:4px 9px;border-radius:999px;border:1px solid var(--line,#ccc);background:var(--pan,#fff);color:var(--ink,#222);cursor:pointer}
.phx .tabs button.on{background:var(--acc,#3b6ea8);border-color:var(--acc,#3b6ea8);color:#fff}
.phx .opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;max-height:230px;overflow:auto;padding:2px}
.phx .opts button{font:inherit;font-size:11px;padding:4px 2px 3px;border:2px solid transparent;border-radius:8px;background:var(--pan2,#f6f2e8);color:var(--ink,#222);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
.phx .opts button.on{border-color:var(--acc,#3b6ea8)}.phx .opts canvas{width:48px;height:48px;image-rendering:pixelated}
.phx .sw{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0 2px;align-items:center}.phx .sw button{width:24px;height:24px;border-radius:50%;border:2px solid #0002;cursor:pointer;padding:0}
.phx .sw button.on{outline:3px solid var(--acc,#3b6ea8);outline-offset:1px}.phx .sw label{font-size:12px;color:var(--mut,#666);margin-right:4px}
.phx .sw input[type=color]{width:28px;height:26px;padding:0;border:none;background:none;cursor:pointer}
.phx .tool{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:8px}`;
function open(o){o=o||{};const mk=o.modal||g.modal;let st=clean(o.state||(o.seed?random():null)),hist=[JSON.stringify(st)],hi=0,cat='face';
 if(!document.getElementById('phxCss')){const s=document.createElement('style');s.id='phxCss';s.textContent=CSS;document.head.append(s)}
 const B=(t,a)=>`<button class="btn sm" type="button" data-ph="${a}">${t}</button>`;
 mk(`<h3>도트 두상 만들기</h3><div class="phx"><div class="phv"><canvas class="big" width="192" height="192"></canvas><div class="tool">${B('랜덤','rand')}${B('되돌리기','undo')}${B('다시 하기','redo')}</div></div><div class="phr"><div class="tabs"></div><div class="opts"></div><div class="sw"></div></div></div><div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn" type="button" data-close>그만두기</button><button class="btn pri" type="button" data-ph="ok">이 두상 쓰기</button></div>`,(m,cl)=>{
  const q=s=>m.querySelector(s),big=q('canvas.big');
  const push=()=>{const j=JSON.stringify(st);if(j===hist[hi])return;hist=hist.slice(0,hi+1);hist.push(j);if(hist.length>60)hist.shift();hi=hist.length-1};
  const tabs=()=>{q('.tabs').innerHTML=CAT.map(([k,n])=>`<button type="button" data-cat="${k}" class="${k===cat?'on':''}">${n}</button>`).join('')};
  const opts=()=>{const t=CAT.find(c=>c[0]===cat)[2];q('.opts').innerHTML=Object.entries(t).map(([k,v])=>`<button type="button" data-opt="${k}" class="${st[cat]===k?'on':''}"><canvas width="24" height="24"></canvas>${v.n}</button>`).join('');
   q('.opts').querySelectorAll('button').forEach(b=>{draw(b.querySelector('canvas'),Object.assign({},st,{[cat]:b.dataset.opt}),1)})};
  const sw=()=>{const slot=SLOT[cat],el=q('.sw');if(!slot){el.innerHTML='';return}const k=CK[slot],a=PAL[slot],cur=col(st,slot);
   el.innerHTML=`<label>${slot==='skin'?'피부색':slot==='bg'?'배경색':'색'}</label>`+a.map((c,i)=>c?`<button type="button" data-sw="${i}" title="${c}" class="${(st[k]===i||cur===c)?'on':''}" style="background:${c}"></button>`:'').join('')+`<input type="color" value="${cur||'#ffffff'}" title="직접 고르기">`;
   el.querySelector('input').oninput=e=>{st[k]=e.target.value;all(1)}};
  const all=(noSw)=>{draw(big,st,2);tabs();opts();if(!noSw)sw()};
  const commit=()=>{push();all()};
  m.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!m.contains(b))return;const d=b.dataset;
   if(d.cat){cat=d.cat;all();return}
   if(d.opt){st[cat]=d.opt;commit();return}
   if(d.sw!=null){st[CK[SLOT[cat]]]=+d.sw;commit();return}
   if(d.ph==='rand'){st=random();commit();return}
   if(d.ph==='undo'&&hi>0){hi--;st=JSON.parse(hist[hi]);all();return}
   if(d.ph==='redo'&&hi<hist.length-1){hi++;st=JSON.parse(hist[hi]);all();return}
   if(d.ph==='ok'){const url=toPng(st,2);cl();o.onApply&&o.onApply(url,clean(st))}});
  m.querySelector('.sw').addEventListener('change',e=>{if(e.target.type==='color')commit()});
  all()})}
g.PixHead={W,render,random,draw,toPng,open,clean,CAT,PAL,DEF};
})(typeof window!=='undefined'?window:globalThis);
