/* 간편 세션 토스터 · 화면 테마 (themes.js)
   - PRESETS: 화면 테마 묶음(색, 글꼴, 질감, 테두리, 그림자, 모서리)
   - SCENARIO_PRESET: 기본 시나리오 → 테마
   - resolve(sc, override): 시나리오에 쓸 최종 테마
   - apply(theme, el?): CSS 변수와 스킨 속성 적용 (el 없으면 문서 전체)
   - store: 관리자 페이지에서 저장한 테마 읽기/쓰기 (공유 DB 'themes/<시나리오 id>', 없으면 이 기기)
*/
(function(){
'use strict';

/* 쓸 수 있는 글꼴 (Google Fonts). ko: 한글 지원 */
const FONTS={
 'IBM Plex Sans KR':{q:'IBM+Plex+Sans+KR:wght@400;600;700',ko:1},
 'Gothic A1':{q:'Gothic+A1:wght@400;700;900',ko:1},
 'Black Han Sans':{q:'Black+Han+Sans',ko:1},
 'Do Hyeon':{q:'Do+Hyeon',ko:1},
 'Jua':{q:'Jua',ko:1},
 'Gowun Batang':{q:'Gowun+Batang:wght@400;700',ko:1},
 'Gowun Dodum':{q:'Gowun+Dodum',ko:1},
 'Nanum Myeongjo':{q:'Nanum+Myeongjo:wght@400;800',ko:1},
 'Noto Serif KR':{q:'Noto+Serif+KR:wght@400;700;900',ko:1},
 'Hahmlet':{q:'Hahmlet:wght@400;700;900',ko:1},
 'Song Myung':{q:'Song+Myung',ko:1},
 'Orbit':{q:'Orbit',ko:1},
 'Gugi':{q:'Gugi',ko:1},
 'Stylish':{q:'Stylish',ko:1},
 'East Sea Dokdo':{q:'East+Sea+Dokdo',ko:1},
 'Nanum Pen Script':{q:'Nanum+Pen+Script',ko:1},
 'Nanum Gothic Coding':{q:'Nanum+Gothic+Coding:wght@400;700',ko:1},
 'Sunflower':{q:'Sunflower:wght@300;500;700',ko:1},
 'Gaegu':{q:'Gaegu:wght@400;700',ko:1},
 'Dongle':{q:'Dongle:wght@400;700',ko:1},
 'Diphylleia':{q:'Diphylleia',ko:1},
 /* 영문·숫자 장식용 (한글 글자는 한글 글꼴로 넘어감) */
 'Black Ops One':{q:'Black+Ops+One'},
 'Oswald':{q:'Oswald:wght@400;600;700'},
 'UnifrakturMaguntia':{q:'UnifrakturMaguntia'},
 'Cinzel':{q:'Cinzel:wght@400;700'},
 'Orbitron':{q:'Orbitron:wght@500;700'},
 'Special Elite':{q:'Special+Elite'},
 'Fredoka':{q:'Fredoka:wght@400;600'}
};
const KO_FONTS=Object.keys(FONTS).filter(k=>FONTS[k].ko);
const DECO_FONTS=Object.keys(FONTS).filter(k=>!FONTS[k].ko);

const OPTIONS={
 texture:{none:'없음',grain:'빈티지',paper:'종이',news:'신문',report:'보고서',hatch:'고딕',scan:'미래적인',stars:'별밤',linen:'천'},
 edge:{soft:'얇은 선',hard:'굵은 선',rule:'위아래 줄',double:'이중 테두리',none:'테두리 없음'},
 shadow:{none:'없음',soft:'부드러운 그림자',offset:'만화식 그림자',glow:'빛 번짐'},
 headCase:{none:'그대로',upper:'영문 대문자'}
};

/* 화면 테마. 색은 디자인에서 흔히 쓰는 팔레트(Tailwind·Material 계열) 값을 바탕으로 골랐다.
   bg/ink/acc/sup 은 게임의 4색(바탕, 글자, 강조, 보조)과 같다. keywords 는 시나리오에 맞는 테마를 고를 때만 쓰고 화면에는 나오지 않는다. */
const PRESETS={
 'summer-green':{
  name:'여름녹음',
  note:'옅은 잎사귀색 바탕에 짙은 초록 글자, 선명한 에메랄드 강조. 둥근 모서리와 부드러운 그림자.',
  keywords:['일상','힐링','캠프','시골','여름','숲','정원'],
  bg:'#ecfdf5',ink:'#064e3b',acc:'#059669',sup:'#a7f3d0',
  display:'Jua',deco:'Fredoka',story:'Gowun Batang',ui:'IBM Plex Sans KR',
  texture:'paper',edge:'soft',shadow:'soft',radius:16,headCase:'none',track:0
 },
 'night-sea':{
  name:'밤바다',
  note:'짙은 남색 바탕, 물빛 하늘색 선과 강조. 각진 모서리와 은은한 빛 번짐.',
  keywords:['SF','우주','군부','함대','로봇','기갑','사이버','바다','항구','sf'],
  bg:'#0b1620',ink:'#e6f0f4',acc:'#38bdf8',sup:'#15324a',
  display:'Orbit',deco:'Orbitron',story:'IBM Plex Sans KR',ui:'IBM Plex Sans KR',
  texture:'scan',edge:'hard',shadow:'glow',radius:2,headCase:'upper',track:0.06
 },
 'sunset':{
  name:'노을',
  note:'저녁 하늘의 짙은 자줏빛 바탕에 살구빛 글자, 주황 강조.',
  keywords:['노을','저녁','이별','청춘','로드무비','여행'],
  bg:'#2a1b2e',ink:'#ffedd5',acc:'#fb923c',sup:'#5b2c4a',
  display:'Song Myung',deco:'Cinzel',story:'Gowun Batang',ui:'IBM Plex Sans KR',
  texture:'grain',edge:'soft',shadow:'soft',radius:10,headCase:'none',track:0.01
 },
 'clear-sky':{
  name:'맑은 하늘',
  note:'하늘색 바탕에 분홍 포인트, 둥근 모서리와 부드러운 그림자.',
  keywords:['일상','힐링','데이트','연애','학원','개그','daily'],
  bg:'#eaf6ff',ink:'#1d2b3a',acc:'#db2777',sup:'#bae6fd',
  display:'Jua',deco:'Fredoka',story:'Gowun Batang',ui:'IBM Plex Sans KR',
  texture:'none',edge:'soft',shadow:'soft',radius:20,headCase:'none',track:0
 },
 'cherry-blossom':{
  name:'벚꽃',
  note:'연분홍 바탕에 고동색 글자, 진분홍 강조. 손글씨 느낌의 제목.',
  keywords:['봄','벚꽃','첫사랑','졸업','입학','로맨스'],
  bg:'#fdf2f8',ink:'#4a1d2f',acc:'#e11d48',sup:'#fbcfe8',
  display:'Gaegu',deco:'Fredoka',story:'Gowun Batang',ui:'IBM Plex Sans KR',
  texture:'linen',edge:'soft',shadow:'soft',radius:14,headCase:'none',track:0
 },
 'autumn-leaves':{
  name:'단풍',
  note:'마른 잎 같은 베이지 바탕에 진갈색 글자, 붉은 주황 강조. 이중 테두리.',
  keywords:['가을','시대극','사극','고서','여관','전설'],
  bg:'#fef3c7',ink:'#422006',acc:'#c2410c',sup:'#fcd9a8',
  display:'Hahmlet',deco:'Cinzel',story:'Nanum Myeongjo',ui:'IBM Plex Sans KR',
  texture:'news',edge:'double',shadow:'none',radius:6,headCase:'none',track:0
 },
 'desert-dust':{
  name:'모래바람',
  note:'모래빛 바탕에 올리브 패널, 진한 갈색 굵은 선, 빨간 강조. 만화식 그림자.',
  keywords:['좀비','생존','아포칼립스','감염','바이러스','폐허','서바이벌','zombie','사막'],
  bg:'#e6e0d2',ink:'#241a16',acc:'#c8402f',sup:'#69735a',
  display:'Do Hyeon',deco:'Black Ops One',story:'Gothic A1',ui:'IBM Plex Sans KR',
  texture:'grain',edge:'hard',shadow:'offset',radius:4,headCase:'upper',track:0.04
 },
 'midnight':{
  name:'자정',
  note:'칠흑 바탕에 뼈빛 글자, 빗금 질감. 핏빛 강조색은 아주 조금만.',
  keywords:['뱀파이어','흡혈','고딕','혈족','백작','저주','vampire','gothic'],
  bg:'#0d0c0c',ink:'#ece8e0',acc:'#dc2626',sup:'#2a2828',
  display:'Hahmlet',deco:'UnifrakturMaguntia',story:'Noto Serif KR',ui:'Gothic A1',
  texture:'hatch',edge:'rule',shadow:'none',radius:0,headCase:'upper',track:0.02
 },
 'deep-forest':{
  name:'깊은 숲',
  note:'녹색 기운 도는 어둠에 바랜 글자, 붉은 경고색. 휘갈긴 제목.',
  keywords:['괴담','호러','공포','병원','귀신','수칙','심령','horror'],
  bg:'#0f1211',ink:'#e6e3da',acc:'#ef4444',sup:'#25302c',
  display:'East Sea Dokdo',deco:'Special Elite',story:'Gowun Batang',ui:'IBM Plex Sans KR',
  texture:'scan',edge:'soft',shadow:'none',radius:6,headCase:'none',track:0
 },
 'winter-night':{
  name:'겨울밤',
  note:'차가운 청회색 바탕과 벽난로 불빛 주황. 명조 제목과 종이 질감.',
  keywords:['추리','미스터리','탐정','살인','저택','범인','mystery','겨울','설원'],
  bg:'#232a2f',ink:'#f1ede4',acc:'#f97316',sup:'#3a454c',
  display:'Song Myung',deco:'Cinzel',story:'Nanum Myeongjo',ui:'IBM Plex Sans KR',
  texture:'report',edge:'double',shadow:'soft',radius:8,headCase:'none',track:0
 },
 'moonlight':{
  name:'달빛',
  note:'보랏빛 밤하늘과 민트빛 강조. 별밤 질감과 은은한 빛 번짐.',
  keywords:['마법','학교','아카데미','이능력','마도','magic','달'],
  bg:'#1f1a2e',ink:'#f2ecff',acc:'#5eead4',sup:'#3a2f55',
  display:'Song Myung',deco:'Cinzel',story:'Gowun Batang',ui:'IBM Plex Sans KR',
  texture:'stars',edge:'soft',shadow:'glow',radius:14,headCase:'none',track:0.01
 }
};
/* 예전 테마 id → 새 id (이미 저장된 테마와 시나리오 파일을 그대로 읽기 위해) */
const ALIAS={'zombie-survival':'desert-dust','gothic-vampire':'midnight','hospital-horror':'deep-forest','noir-mystery':'winter-night','arcane-academy':'moonlight','sf-military':'night-sea','sunny-daily':'clear-sky'};
const pid=x=>PRESETS[x]?x:(ALIAS[x]||null);
const SCENARIO_PRESET={
 'crimson-pact':'midnight',
 'night-shift':'deep-forest',
 'locked-manor':'winter-night',
 'arcana-academy':'moonlight',
 'sf-guardians':'night-sea',
 'sunny-days':'clear-sky',
 'dead-zone':'desert-dust',
 'ashen-crown':'midnight'
};
const ART_PRESET={vampire:'midnight',horror:'deep-forest',mystery:'winter-night',magic:'moonlight',sf:'night-sea',daily:'clear-sky',zombie:'desert-dust'};
const KEYS=['bg','ink','acc','sup','display','deco','story','ui','texture','edge','shadow','radius','headCase','track'];

const isHex=v=>/^#[0-9a-f]{6}$/i.test(String(v||''));
const pick=(v,list,d)=>Object.prototype.hasOwnProperty.call(list,v)?v:d;

/* 시나리오에 맞는 장르 테마 id */
function presetFor(sc){
 if(!sc)return 'winter-night';
 if(sc.themePreset&&pid(sc.themePreset))return pid(sc.themePreset);
 if(SCENARIO_PRESET[sc.id])return SCENARIO_PRESET[sc.id];
 const text=[sc.genre,sc.title,sc.tagline].join(' ').toLowerCase();
 let best=null,score=0;
 for(const[id,p]of Object.entries(PRESETS)){const s=p.keywords.reduce((a,k)=>a+(text.includes(k.toLowerCase())?1:0),0);if(s>score){score=s;best=id}}
 if(best)return best;
 return ART_PRESET[sc.art]||'winter-night';
}

/* 값을 검사해 빈 곳은 base 로 채운다 */
function clean(t,base){
 t=t||{};const b=base||PRESETS['winter-night'];const o={};
 for(const k of ['bg','ink','acc','sup'])o[k]=isHex(t[k])?t[k].toLowerCase():b[k];
 for(const k of ['display','story','ui'])o[k]=KO_FONTS.includes(t[k])?t[k]:b[k];
 o.deco=t.deco===''?'':(DECO_FONTS.includes(t.deco)?t.deco:(b.deco||''));
 o.texture=pick(t.texture,OPTIONS.texture,b.texture);
 o.edge=pick(t.edge,OPTIONS.edge,b.edge);
 o.shadow=pick(t.shadow,OPTIONS.shadow,b.shadow);
 o.headCase=pick(t.headCase,OPTIONS.headCase,b.headCase);
 const r=Number(t.radius);o.radius=Number.isFinite(r)?Math.max(0,Math.min(28,Math.round(r))):b.radius;
 const tr=Number(t.track);o.track=Number.isFinite(tr)?Math.max(0,Math.min(0.2,tr)):b.track;
 return o;
}

/* 최종 테마: 장르 테마 ← 시나리오 JSON 의 theme ← 관리자 저장값 */
function resolve(sc,override){
 const id=(override&&pid(override.preset))||presetFor(sc);
 const base=PRESETS[id];
 let t=clean(base,base);
 if(sc&&sc.theme&&(!SCENARIO_PRESET[sc.id]||sc.themePreset))t=clean(Object.assign({},t,sc.theme),t);
 if(override)t=clean(Object.assign({},t,override),t);
 t.preset=id;
 return t;
}

/* 글꼴 불러오기 */
const loaded=new Set();
function loadFonts(t,doc){
 doc=doc||document;
 const need=[t.display,t.deco,t.story,t.ui].filter(f=>f&&FONTS[f]&&!loaded.has(f));
 if(!need.length)return;
 need.forEach(f=>loaded.add(f));
 const l=doc.createElement('link');l.rel='stylesheet';
 l.href='https://fonts.googleapis.com/css2?'+need.map(f=>'family='+FONTS[f].q).join('&')+'&display=swap';
 doc.head.appendChild(l);
}

/* 색 계산 */
function rgb(h){const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function lum(h){return rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)}
function contrast(a,b){const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function onColor(h){return contrast(h,'#111111')>=contrast(h,'#ffffff')?'#111111':'#ffffff'}
const fam=f=>f?`'${f}'`:'';
const stack=(...f)=>f.filter(Boolean).map(fam).join(',');

/* 스킨 CSS (한 번만 넣음) */
const SURF=':is(.panel,.stage,.sccard,.li,.pc,.ncard,.done,.oocf,.raid,.logbox,.sheet,.hero-art,.netnote,.seg label,.ssang-card)';
const CTRL=':is(.btn,input,select,textarea,.ssang-btn)';
const PILL=':is(.chip,.banner .lbl span,.ssang-chip)';
const R='[data-ssang-skin]';
const NOISE="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";
const CSS=`
${R}{--rad:8px;--radc:8px;--radp:999px;--track:0}
${R} ${SURF}{border-radius:var(--rad)}
${R} ${CTRL}{border-radius:var(--radc)}
${R} ${PILL}{border-radius:var(--radp)}
${R} :is(h1,h2,h3,.rtitle,.brand){font-family:var(--disp),var(--story),sans-serif;letter-spacing:var(--track)}
${R} .story{font-family:var(--story),serif}
${R}[data-case="upper"] :is(h1,h2,h3,.btn,.chip,.rtitle,.ssang-btn,.ssang-chip){text-transform:uppercase}
${R}[data-case="upper"] :is(.btn,.chip,.ssang-btn,.ssang-chip){letter-spacing:max(.04em,var(--track))}
${R}[data-edge="hard"] ${SURF},${R}[data-edge="hard"] ${CTRL}{border-width:2px;border-color:var(--ink)}
${R}[data-edge="hard"] ${PILL}{border:2px solid var(--ink)}
${R}[data-edge="rule"] ${SURF}{border-width:1px 0;border-color:var(--ink);border-left-color:transparent;border-right-color:transparent}
${R}[data-edge="rule"] ${CTRL}{border-color:color-mix(in srgb,var(--ink) 55%,var(--bg))}
${R}[data-edge="double"] ${SURF}{outline:1px solid var(--line);outline-offset:3px}
${R}[data-edge="none"] ${SURF}{border-color:transparent}
${R}[data-shadow="soft"] ${SURF}{box-shadow:0 8px 24px color-mix(in srgb,#000 18%,transparent)}
${R}[data-shadow="offset"] ${SURF}{box-shadow:5px 5px 0 var(--ink)}
${R}[data-shadow="offset"] :is(.btn,.ssang-btn){box-shadow:3px 3px 0 var(--ink)}
${R}[data-shadow="offset"] :is(.btn,.ssang-btn):active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink)}
${R}[data-shadow="glow"] ${SURF}{box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 30%,transparent),0 0 22px color-mix(in srgb,var(--acc) 16%,transparent)}
${R}[data-shadow="glow"] :is(.btn.pri,.ssang-btn.pri){box-shadow:0 0 16px color-mix(in srgb,var(--acc) 45%,transparent)}
${R}[data-tex]:not([data-tex="none"])::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:60}
html${R}[data-tex]:not([data-tex="none"])::after{position:fixed}
${R}[data-tex="grain"]::after{background-image:${NOISE};opacity:.28;mix-blend-mode:multiply}
${R}[data-tex="paper"]::after{background-image:${NOISE};opacity:.12;mix-blend-mode:soft-light}
${R}[data-tex="hatch"]::after{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ink) 7%,transparent) 0 1px,transparent 1px 5px),${NOISE};opacity:.5;mix-blend-mode:screen}
${R}[data-tex="scan"]::after{background:repeating-linear-gradient(0deg,color-mix(in srgb,#000 22%,transparent) 0 1px,transparent 1px 3px);opacity:.55}
${R}[data-tex="news"]::after{background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--ink) 14%,transparent) .8px,transparent 1.3px) 0 0/5px 5px,${NOISE};opacity:.4;mix-blend-mode:multiply}
${R}[data-tex="report"]::after{background:linear-gradient(90deg,transparent 46px,color-mix(in srgb,var(--acc) 28%,transparent) 46px 47px,transparent 47px),repeating-linear-gradient(0deg,color-mix(in srgb,var(--ink) 9%,transparent) 0 1px,transparent 1px 28px);opacity:.55}
${R}[data-tex="linen"]::after{background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--ink) 5%,transparent) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,color-mix(in srgb,var(--ink) 5%,transparent) 0 1px,transparent 1px 3px),${NOISE};opacity:.35;mix-blend-mode:multiply}
${R}[data-tex="stars"]::after{background:radial-gradient(1px 1px at 12% 18%,var(--ink),transparent 60%),radial-gradient(1px 1px at 68% 8%,var(--ink),transparent 60%),radial-gradient(1.5px 1.5px at 84% 42%,var(--acc),transparent 60%),radial-gradient(1px 1px at 32% 72%,var(--ink),transparent 60%),radial-gradient(1px 1px at 54% 38%,var(--ink),transparent 60%),radial-gradient(1.5px 1.5px at 22% 92%,var(--acc),transparent 60%);background-size:420px 420px;opacity:.5}
@media (prefers-reduced-motion:no-preference){${R}[data-tex="scan"]::after{animation:ssangFlicker 6s steps(1) infinite}}
@keyframes ssangFlicker{0%,100%{opacity:.55}93%{opacity:.4}95%{opacity:.7}}
`;
function ensureCss(doc){
 doc=doc||document;
 if(doc.getElementById('ssang-skin-css'))return;
 const s=doc.createElement('style');s.id='ssang-skin-css';s.textContent=CSS;doc.head.appendChild(s);
}

/* 적용: el 없으면 문서 전체(html). 게임의 applyTheme 다음에 불러도 되고 대신 써도 된다. */
function apply(theme,el){
 const t=clean(theme,PRESETS[pid(theme&&theme.preset)]||undefined);
 const doc=(el&&el.ownerDocument)||document;
 const root=el||doc.documentElement;
 ensureCss(doc);loadFonts(t,doc);
 const s=root.style;
 s.setProperty('--bg',t.bg);s.setProperty('--ink',t.ink);s.setProperty('--acc',t.acc);s.setProperty('--sup',t.sup);
 s.setProperty('--onacc',onColor(t.acc));
 s.setProperty('--mut',`color-mix(in srgb,${t.ink} 64%,${t.bg})`);
 s.setProperty('--card',`color-mix(in srgb,${t.ink} 7%,${t.bg})`);
 s.setProperty('--card2',`color-mix(in srgb,${t.ink} 12%,${t.bg})`);
 s.setProperty('--line',`color-mix(in srgb,${t.ink} 18%,${t.bg})`);
 s.setProperty('--disp',stack(t.deco,t.display));
 s.setProperty('--story',stack(t.story));
 s.setProperty('--ui',stack(t.ui));
 s.setProperty('--rad',t.radius+'px');
 s.setProperty('--radc',Math.min(t.radius,14)+'px');
 s.setProperty('--radp',t.radius>=10?'999px':Math.max(t.radius,2)+'px');
 s.setProperty('--track',t.track+'em');
 s.colorScheme=lum(t.bg)>.5?'light':'dark';
 root.setAttribute('data-ssang-skin',pid(theme&&theme.preset)||'custom');
 root.setAttribute('data-tex',t.texture);
 root.setAttribute('data-edge',t.edge);
 root.setAttribute('data-shadow',t.shadow);
 root.setAttribute('data-case',t.headCase);
 if(!el&&doc.body)doc.body.style.fontFamily=`${stack(t.ui)},system-ui,sans-serif`;
 return t;
}

/* 로비처럼 시나리오 밖으로 나갈 때 스킨 속성만 지운다 (색은 게임의 applyTheme 가 다시 칠함) */
function clear(el){
 const root=el||document.documentElement;
 ['data-ssang-skin','data-tex','data-edge','data-shadow','data-case'].forEach(a=>root.removeAttribute(a));
 ['--ui','--rad','--radc','--radp','--track'].forEach(v=>root.style.removeProperty(v));
 if(!el&&document.body)document.body.style.fontFamily='';
}

/* 저장소: 공유 DB 의 themes/<시나리오 id>. DB 가 없으면 이 기기(localStorage). */
const LKEY=id=>'ssang:theme:'+id;
const store={
 async get(db,id){
  if(db){try{const s=await db.doc('themes/'+id).get();if(s.exists){const v=s.data();return v&&!v.reset?v:null}}catch(e){}}
  try{return JSON.parse(localStorage.getItem(LKEY(id))||'null')}catch(e){return null}
 },
 async set(db,id,t){
  const v=Object.assign(clean(t,PRESETS[pid(t.preset)]),{preset:pid(t.preset)||t.preset,updated:Date.now()});
  if(db){await db.doc('themes/'+id).set(v);return 'db'}
  localStorage.setItem(LKEY(id),JSON.stringify(v));return 'local';
 },
 async remove(db,id){
  if(db){try{await db.doc('themes/'+id).delete()}catch(e){await db.doc('themes/'+id).set({reset:true,updated:Date.now()})}}
  localStorage.removeItem(LKEY(id));
 },
 sub(db,id,cb){
  if(db&&db.doc('themes/'+id).onSnapshot)return db.doc('themes/'+id).onSnapshot(s=>{const v=s.exists?s.data():null;cb(v&&!v.reset?v:null)},()=>{});
  this.get(null,id).then(cb);return()=>{};
 }
};

window.SsangTheme={PRESETS,ALIAS,pid,SCENARIO_PRESET,FONTS,KO_FONTS,DECO_FONTS,OPTIONS,KEYS,presetFor,resolve,clean,apply,clear,store,contrast,onColor,ensureCss,loadFonts};
})();
