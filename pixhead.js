/* 도트 두상 메이커: 24x24 픽셀 두상. 파츠는 이 파일에서 직접 그린 것. */
(function(g){
const W=24,OL='#24182b';
const h2r=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const r2h=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=h2r(a),y=h2r(b);return r2h(x.map((v,i)=>v+(y[i]-v)*t))};
const tone=c=>({o:mix(c,OL,.72),d:mix(c,OL,.3),'#':c,l:mix(c,'#ffffff',.4)});
const FIX={w:'#f8f5ef',W:'#d3d7e0',G:'#8d93a3',k:'#2b2431',K:'#55505e',y:'#f6c94e',Y:'#b98a2a',r:'#d8343c',R:'#8f1f2c',p:'#f39aa7',e:'#ffffff',b:'#3d5fae',m:'#9aa3b5',x:'#b9545c',n:'#7a4a2a'};
// 슬롯 색: o 테두리 d 그늘 # 바탕 l 밝음 / 피부 q z s / 머리 j g h
const PAL={
 skin:['#ffe0c7','#f7cfa6','#eab486','#d49a6a','#a86f46','#7a4c2e','#c9e6c0','#d8d0f0'],
 hair:['#2b2430','#5a3825','#8b5a2b','#d9a441','#f2e3b3','#b8452f','#e9e6e2','#8a8f99','#4f6fb8','#e58bb0','#5e9e6b','#7d58b0'],
 eye:['#2b2430','#6b4226','#3f72c9','#3f9a5a','#b0362f','#8a55c2','#c9962e'],
 cloth:['#3f5f9e','#c53b3b','#3f8a57','#e3b341','#6b4aa3','#2f3640','#efe9dd','#8a5a3b','#e07a9a','#4aa3b8','#1f2d52','#9aa1ad'],
 hat:['#d23a3a','#1f2d52','#2f3640','#3f8a57','#e3b341','#6b4aa3','#8a5a3b','#efe9dd','#4aa3b8'],
 scarf:['#d23a3a','#3f8a57','#e3b341','#3f5f9e','#efe9dd','#e07a9a','#6b4aa3','#2f3640'],
 bg:['','#f3e7c9','#cfe3f2','#d9efd6','#f6d6da','#e3dcf3','#2f3a52','#3b2b33','#f4c66a']
};
const P=(s,y,a,o)=>Object.assign({s,y,a,sym:1,x:0},o||{});
const A=(s,y,x,a)=>({s,y,x,a,sym:0});
// ── 얼굴형
const FACE={
 round:{n:'둥근',ex:0,p:P('skin',5,['........oooo','......oo####','.....o######','....o#######','....o#######','....o#######','....o#######','....o#######','....o#######','....od######','.....od#####','......od####','.......oddd#','........oooo'])},
 slim:{n:'갸름한',ex:1,p:P('skin',5,['........oooo','......oo####','.....o######','.....o######','.....o######','.....o######','.....o######','.....o######','.....o######','.....od#####','.....od#####','......od####','.......odd##','........oooo'])},
 square:{n:'각진',ex:0,p:P('skin',5,['.......ooooo','.....oo#####','....o#######','....o#######','....o#######','....o#######','....o#######','....o#######','....o#######','....od######','....od######','....od######','.....odddd##','......oooooo'])},
 chubby:{n:'통통한',ex:-1,p:P('skin',5,['........oooo','......oo####','....oo######','...o########','...o########','...o########','...o########','...o########','...o########','...od#######','...od#######','....od######','.....oddd###','......oooooo'])}
};
const EARS=P('skin',10,['..oo','.o#d','.odd','..oo']);
const NECK=P('skin',17,['.........o##','.........odd','.........od#','.........o##','.........o##']);
// ── 옷 (19~23행)
const CLOTH={
 tee:{n:'티셔츠',p:[P('cloth',19,['....ooooo...','..oo####o...','.o######doo.','.o#d########','o##d########'])]},
 shirt:{n:'셔츠',p:[P('cloth',19,['....oooooo..','..oo###owwo.','.o####owwwso','.o#d###owwos','o##d####owws'],{})]},
 hood:{n:'후드',p:[P('cloth',18,['......oooo..','....oo##do..','..oo#####o..','.o###d##dooo','.o#d######l#','o##d######l#'])]},
 suit:{n:'정장',p:[P('cloth',19,['....oooooo..','..oo##owwo..','.o###owwwork','.o#d#owwwork','o##d#owwwoRr'])]},
 sweater:{n:'스웨터',p:[P('cloth',18,['........oooo','....ooood##d','..oo#####doo','.o##l##l##l#','.o#d########','o##d#l##l##l'])]},
 santa:{n:'산타 옷',p:[P('cloth',19,['....ooooo...','..ooGwwwG...','.o##GwwwwGGG','.o#d####Gwkk','o##d####Gwky'])]},
 fire:{n:'방화복',p:[P('cloth',19,['....ooooo...','..oo####doo.','.oyyyyyyyyyo','.oWWWWWWWWWo','o##d#######o'])]},
 apron:{n:'앞치마',p:[P('cloth',19,['....ooooo...','..ooKKo#oo..','.oKKKo######','.oKKo#######','oKKKo##d####'])]},
 apron2:{n:'얼룩 앞치마',p:[P('cloth',19,['....ooooo...','..ooKKo#oo..','.oKKKo######','.oKKo#######','oKKKo##d####']),A('cloth',21,7,['....n..','.Y....R','.YY..RR'])]},
 police:{n:'경찰 제복',p:[P('cloth',19,['....oooooo..','..oo##omWo..','.o###d#mmWok','.oy##d##mWok','o#d##d##mWok'])]}
};
// ── 머리 (뒤 b, 앞 f)
const HAIR={
 none:{n:'민머리'},
 short:{n:'짧은',f:P('hair',2,['........oooo','......oo####','.....o####l#','....o###l###','...o##l#####','...o########','...o#od#od#d','...oo.o..o.o','...oo.......'])},
 bangs:{n:'앞머리',f:P('hair',2,['........oooo','......oo####','.....o####l#','....o###l###','...o##l#####','...o########','...o##d##d##','...o#oodo#oo','...oo.......'])},
 side:{n:'옆가르마',f:A('hair',2,0,['........oooooooo........','......oo########oo......','.....o#####l###d##o.....','....o###l######d###o....','...o##l#########d###o...','...o#############dd#o...','...o##########oooo.#o...','...o#d#####oo......#o...','...od#d#oo..........o...','...oo#o.................'])},
 spiky:{n:'삐죽',f:P('hair',0,['.......o..o.','......o#oo#o','....o.o#l##o','...o#o#####l','...o#####l##','...o##l#####','...o########','...o#d#d#d##','...o#od#od#o','...oo.o..o..','...oo.......'])},
 bob:{n:'단발',b:P('hair',8,['..o#######','..o#######','..o#######','..o#######','..o#######','..o#######','..od######','..od######','...oooo###']),f:P('hair',2,['........oooo','......oo####','.....o####l#','....o###l###','...o##l#####','..o#########','..o##d##d###','..o#oodo#oo#','..o#o.......','..o#o.......','..o#o.......','..o#o.......','..o#o.......','..od#o......','..od#o......','...ooo......'])},
 long:{n:'긴머리',b:P('hair',8,['..o#######','..o#######','..o#######','.o########','.o########','.o########','.o########','.od#######','.od#######','.od#######','.od#######','.od#######','..oooooooo']),f:P('hair',2,['........oooo','......oo####','.....o####l#','....o###l###','...o##l#####','..o#########','..o##d##d###','..o#oodo#ood','..o#o.......','..o#o.......','..o#o.......','..o#o.......','.o##o.......','.o#do.......','.o#do.......','.od#o.......','.od#o.......','.od#o.......'])},
 bun:{n:'똥머리',f:P('hair',0,['.........ooo','........o#l#','........o###','........oodd','......oo####','.....o####l#','....o###l###','...o##l#####','...o########','...o#od#od#d','...oo.o..o.o','...oo.......'])},
 ponytail:{n:'꽁지머리',b:A('hair',6,18,['ooo..','o##o.','o##o.','.o##o','.o##o','.o#do','.od#o','..od#o','..od#o','..od#o','...oo']),f:P('hair',2,['........oooo','......oo####','.....o####l#','....o###l###','...o##l#####','...o########','...o#od#od#d','...oo.o..o.o','...oo.......'])}
};
// ── 눈 (눈 색)
const EYES={
 dot:{n:'점',p:P('eye',11,['.......oo...','.......oo...'])},
 big:{n:'큰 눈',p:P('eye',10,['......ooo...','......o#e...','......o##...','.......oo...'])},
 shine:{n:'반짝',p:P('eye',10,['......ooo...','......oee...','......o#e...','......ooo...'])},
 closed:{n:'감은 눈',p:P('eye',11,['.......oo...','......o..o..'])},
 narrow:{n:'가는 눈',p:P('eye',11,['......o.....','.......ooo..'])},
 angry:{n:'노려보는',p:P('eye',10,['......oo....','.......ooo..','.......#o...'])},
 sleepy:{n:'졸린',p:P('eye',11,['......oooo..','.......#o...'])}
};
const BROWS={none:{n:'없음'},
 normal:{n:'보통',p:P('hair',9,['......ooo...'],{y:9})},
 thick:{n:'굵은',p:P('hair',8,['......ooo...','.....oooo...'])},
 sad:{n:'처진',p:P('hair',8,['........o...','......oo....'])},
 up:{n:'올라간',p:P('hair',8,['......o.....','.......oo...'])}
};
const MOUTH={
 smile:{n:'미소',p:P('skin',15,['..........o.','...........o'])},
 flat:{n:'일자',p:P('skin',16,['..........oo'])},
 open:{n:'벌린',p:P('skin',15,['..........oo','..........oR','...........o'])},
 grin:{n:'활짝',p:P('skin',15,['.........ooo','.........oRR','..........oo'])},
 frown:{n:'시무룩',p:P('skin',15,['...........o','..........o.'])},
 smirk:{n:'씩',p:A('skin',15,9,['....o','.ooo.'])},
 cat:{n:'고양이',p:P('skin',15,['.........o.o','..........o.'])}
};
const CHEEK={none:{n:'없음'},blush:{n:'홍조',p:P('skin',14,['......pp....'])},freck:{n:'주근깨',p:P('skin',13,['......z.z...','.......z....'])},bandage:{n:'반창고',p:A('skin',13,14,['WwwW','GwwG'])}};
const BEARD={none:{n:'없음'},
 stubble:{n:'까칠',p:P('hair',16,['.......d.d..','........d.d.'])},
 mustache:{n:'콧수염',p:P('hair',14,['.........ooo','........o##d'])},
 goatee:{n:'염소',p:P('hair',17,['..........od','..........o#','...........o'])},
 full:{n:'덥수룩',p:P('hair',12,['....o.......','....o#......','....o##.....','...od###oo##','...od####..#','....od###...','.....od###d#','......od####','.......oood#','..........oo'])},
 santa:{n:'산타 수염',p:P('hair',12,['....GW......','....Gw......','....Gww.Gwww','....GwwwwG..','...Gwwwwww..','...GwwwwwwWw','...GwwwwwwwW','....GwwwwwwW','.....GwwwwWw','......GwwwWw','.......GGGWw'],{fix:1})}
};
const GLASS={none:{n:'없음'},
 round:{n:'둥근',p:P('hair',10,['......kkk...','.....k...k..','.....k...kkk','......kkk...'],{fix:1})},
 square:{n:'네모',p:P('hair',10,['.....kkkkk..','.....k...kkk','.....k...k..','.....kkkkk..'],{fix:1})},
 sun:{n:'선글라스',p:P('hair',10,['....kkkkkkkk','.....kKkkk..','......kk....'],{fix:1})},
 mono:{n:'외알',p:A('hair',10,14,['.yyy.','y...y','y...y','.yyy.','...y.','...y.'])}
};
const HAT={none:{n:'없음'},
 beanie:{n:'털모자',p:P('hat',0,['.........ooo','........owWw','........oWoo','......oo####','.....o##l###','....o##l####','...o########','...owWwWwWwW','...oWwWwWwWw','...ooooooooo'])},
 santa:{n:'산타 모자',p:A('hat',0,3,['..................','.............ooo..','..........ooo#do..','.......ooo####dowW','.....oo#####l##dWwwW','....o####l######oWwW','...o###l#########oG.','..o#############do..','.oWWwWWwWWwWWwWWwo','.owwwwwwwwwwwwwwwwo','..oGGGGGGGGGGGGGGo'])},
 police:{n:'경찰 모자',p:P('hat',0,['............','......oooooo','....oo######','...o####l###','..o#####yy##','..o####yYYy#','..ooooooooyy','...okkkkkkkk','....okKKKKKK','.....ooooooo'])},
 tophat:{n:'실크햇',p:P('hat',0,['.....ooooooo','.....o######','.....o##l###','.....o##l###','.....o##l###','.....orrrrrr','.....oRRRRRR','..oooooooooo','..o#########','...ooooooooo'])},
 beret:{n:'베레모',p:A('hat',1,3,['...........oo.....','......oooooodo....','....oo######ooo...','..oo###l########o.','.o##l###########do','.o##############do','..odddddddddddddo.','...oooooooooooooo.'])},
 elf:{n:'요정 모자',p:A('hat',0,3,['.................yy','...............oyYy','.............oo#o.','...........oo##do.','.........oo###do..','.......oo##l##o...','.....oo###l###o...','...oo##########o..','..o#############o.','.oyYyYyYyYyYyYyYo.','.oooooooooooooooo.'])},
 chef:{n:'요리사 모자',p:P('hat',0,['......GG.GGG','.....GwwGwww','....GwwwwwWw','....GwWwwwww','....GwwwwWww','.....GwwwwWw','.....Gwwwwww','....GWWWWWWW','....GGGGGGGG'],{fix:1})},
 crown:{n:'왕관',p:P('hat',1,['......y.....','.....yYy..y.','.....yYyyyYy','.....yyrYyyy','.....yyyyyyy','.....YYYYYYY'],{fix:1})}
};
const SCARF={none:{n:'없음'},
 plain:{n:'목도리',p:[P('scarf',18,['......oooooo','.....o##l###','.....od#####','......oddddd','.......ooooo']),A('scarf',20,13,['o##o','o#do','od#o','o##o','oooo'])]},
 stripe:{n:'줄무늬',p:[P('scarf',18,['......oooooo','.....owwwwww','.....o######','......owwwww','.......ooooo']),A('scarf',20,13,['o##o','owwo','o##o','owwo','oooo'])]}
};
const MARK={none:{n:'없음'},
 scar:{n:'눈 흉터',p:A('skin',8,5,['.....x','....x.','...x..','..x...','.x....','x.....'])},
 scar2:{n:'볼 흉터',p:A('skin',12,14,['.x.x','xxxx','.x.x'])},
 blood:{n:'핏자국',p:A('skin',7,15,['.r..','rRr.','.r.r','...r','....','.r..'])},
 blood2:{n:'옷 핏자국',p:A('skin',20,13,['..r..','.rRr.','r.Rr.','..r.r'])},
 soot:{n:'그을음',p:A('skin',12,5,['..K','.K.K','K.K.','......K.K','.......KK'])}};
const ACC={none:{n:'없음'},
 earbud:{n:'이어폰',p:P('skin',10,['.GG','Gwwm','GwWm','.GGm','...m','....m','.....m','......m','.......m'],{fix:1})},
 earring:{n:'귀걸이',p:P('skin',13,['..y','..Y'],{fix:1})},
 headset:{n:'헤드셋',p:P('skin',3,['......kkkkkk','....kk......','...k........','..k.........','..k.........','..k.........','..k.........','.kkk........','kkKk........','kkKk........','kkKk.kkkk...','.kk.........'],{fix:1})}};
const BG={none:{n:'없음'},flat:{n:'단색'},dot:{n:'물방울'},ring:{n:'동그라미'}};
const CAT=[
 ['face','얼굴',FACE],['hair','머리',HAIR],['eyes','눈',EYES],['brows','눈썹',BROWS],['mouth','입',MOUTH],['cheek','볼',CHEEK],
 ['mark','흔적',MARK],['beard','수염',BEARD],['glass','안경',GLASS],['acc','귀 장식',ACC],['hat','모자',HAT],['cloth','옷',CLOTH],['scarf','목도리',SCARF],['bg','배경',BG]];
const SLOT={face:'skin',hair:'hair',eyes:'eye',brows:'hair',beard:'hair',hat:'hat',cloth:'cloth',scarf:'scarf',bg:'bg'};
const DEF={face:'round',hair:'short',eyes:'dot',brows:'normal',mouth:'smile',cheek:'blush',beard:'none',glass:'none',acc:'none',mark:'none',hat:'none',cloth:'tee',scarf:'none',bg:'flat',skin:1,hairC:1,eyeC:0,clothC:0,hatC:0,scarfC:0,bgC:1};
const CK={skin:'skin',hair:'hairC',eye:'eyeC',cloth:'clothC',hat:'hatC',scarf:'scarfC',bg:'bgC'};
function col(st,slot){const k=CK[slot],a=PAL[slot];let v=st[k];if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))return v;v=+v||0;return a[Math.max(0,Math.min(a.length-1,v))]}
function put(buf,p,st,dx){if(!p)return;if(Array.isArray(p)){p.forEach(q=>put(buf,q,st,dx));return}
 const T=tone(col(st,p.s)||'#888888'),S=tone(col(st,'skin')),H=tone(col(st,'hair'));
 const map={o:T.o,d:T.d,'#':T['#'],l:T.l,q:S.o,z:S.d,s:S['#'],j:H.o,g:H.d,h:H['#']};
 const set=(x,y,c)=>{if(c==='.'||x<0||y<0||x>=W||y>=W)return;const v=p.fix&&FIX[c]?FIX[c]:(map[c]||FIX[c]);if(v)buf[y*W+x]=v};
 p.a.forEach((r,i)=>{const y=p.y+i;if(p.sym){const sh=(dx||0);for(let j=0;j<r.length;j++){set(j+sh,y,r[j]);set(W-1-j-sh,y,r[j])}}else for(let j=0;j<r.length;j++)set(p.x+j,y,r[j])})}
function pick(tbl,k,d){return tbl[k]||tbl[d]}
function render(st0){const st=Object.assign({},DEF,st0||{}),buf=new Array(W*W).fill(null);
 const bgc=col(st,'bg');
 if(st.bg!=='none'&&bgc){for(let i=0;i<W*W;i++)buf[i]=bgc;const d2=mix(bgc,'#ffffff',.35),d3=mix(bgc,OL,.12);
  if(st.bg==='dot')for(let y=1;y<W;y+=4)for(let x=(y>>2&1)*2+1;x<W;x+=4)buf[y*W+x]=d2;
  if(st.bg==='ring')for(let y=0;y<W;y++)for(let x=0;x<W;x++){const r=Math.hypot(x-11.5,y-11.5);if(r>10.2)buf[y*W+x]=d3}}
 const f=pick(FACE,st.face,'round'),h=pick(HAIR,st.hair,'short');
 put(buf,h.b,st);put(buf,NECK,st);put(buf,pick(CLOTH,st.cloth,'tee').p,st);put(buf,EARS,st,f.ex);put(buf,f.p,st);
 put(buf,(pick(SCARF,st.scarf,'none')).p,st);put(buf,(pick(CHEEK,st.cheek,'none')).p,st);put(buf,pick(EYES,st.eyes,'dot').p,st);
 put(buf,(pick(MOUTH,st.mouth,'smile')).p,st);put(buf,(pick(MARK,st.mark,'none')).p,st);put(buf,(pick(BEARD,st.beard,'none')).p,st);
 put(buf,h.f,st);put(buf,(pick(BROWS,st.brows,'none')).p,st);put(buf,(pick(GLASS,st.glass,'none')).p,st);put(buf,(pick(ACC,st.acc,'none')).p,st,f.ex);put(buf,(pick(HAT,st.hat,'none')).p,st);
 return buf}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function random(lock){const st={};CAT.forEach(([k,,t])=>{st[k]=rnd(Object.keys(t))});
 ['beard','glass','hat','scarf','mark','acc'].forEach(k=>{if(Math.random()<.6)st[k]='none'});if(st.bg==='none')st.bg='flat';
 Object.entries(CK).forEach(([s,k])=>{st[k]=Math.floor(Math.random()*PAL[s].length)});if(!PAL.bg[st.bgC])st.bgC=1;
 return Object.assign(st,lock||{})}
function draw(cv,st,sc){sc=sc||8;cv.width=cv.height=W*sc;const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);const b=render(st);
 for(let i=0;i<b.length;i++)if(b[i]){c.fillStyle=b[i];c.fillRect((i%W)*sc,Math.floor(i/W)*sc,sc,sc)}return cv}
function toPng(st,sc){const cv=document.createElement('canvas');draw(cv,st,sc||8);return cv.toDataURL('image/png')}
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
  const all=(noSw)=>{draw(big,st,8);tabs();opts();if(!noSw)sw()};
  const commit=()=>{push();all()};
  m.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!m.contains(b))return;const d=b.dataset;
   if(d.cat){cat=d.cat;all();return}
   if(d.opt){st[cat]=d.opt;commit();return}
   if(d.sw!=null){st[CK[SLOT[cat]]]=+d.sw;commit();return}
   if(d.ph==='rand'){st=random();commit();return}
   if(d.ph==='undo'&&hi>0){hi--;st=JSON.parse(hist[hi]);all();return}
   if(d.ph==='redo'&&hi<hist.length-1){hi++;st=JSON.parse(hist[hi]);all();return}
   if(d.ph==='ok'){const url=toPng(st,8);cl();o.onApply&&o.onApply(url,clean(st))}});
  m.querySelector('.sw').addEventListener('change',e=>{if(e.target.type==='color')commit()});
  all()})}
g.PixHead={W,render,random,draw,toPng,open,clean,CAT,PAL,DEF};
})(typeof window!=='undefined'?window:globalThis);
