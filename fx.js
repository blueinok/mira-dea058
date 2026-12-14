/* 쌍성 세션 화면 효과: 게임(index.html)과 편집기(editor.html)가 함께 쓴다. */
(function(){
var LIST=[
 ['shake','흔들림',520],
 ['quake','강한 흔들림',900],
 ['glitch','지직거림',700],
 ['flicker','깜빡임',900],
 ['flash','번쩍임',600],
 ['blackout','암전',1800],
 ['red','붉은 경고',1600],
 ['blur','흐려짐',1300]
];
var CSS=[
'#fxo{position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:0}',
'@keyframes fxShake{0%,100%{transform:none}10%{transform:translate(-6px,2px)}20%{transform:translate(5px,-3px)}30%{transform:translate(-4px,4px)}40%{transform:translate(6px,1px)}50%{transform:translate(-3px,-4px)}60%{transform:translate(4px,3px)}70%{transform:translate(-5px,-1px)}80%{transform:translate(3px,2px)}90%{transform:translate(-2px,-2px)}}',
'@keyframes fxQuake{0%,100%{transform:none}10%{transform:translate(-14px,6px) rotate(-.6deg)}20%{transform:translate(12px,-8px) rotate(.5deg)}30%{transform:translate(-10px,10px)}40%{transform:translate(14px,2px) rotate(.4deg)}50%{transform:translate(-8px,-10px)}60%{transform:translate(10px,8px) rotate(-.4deg)}70%{transform:translate(-12px,-2px)}80%{transform:translate(6px,6px)}90%{transform:translate(-4px,-4px)}}',
'@keyframes fxGlitch{0%{clip-path:inset(0);transform:none;filter:none}8%{clip-path:inset(12% 0 58% 0);transform:translate(-10px,0);filter:hue-rotate(90deg) saturate(3)}16%{clip-path:inset(52% 0 18% 0);transform:translate(9px,0)}24%{clip-path:inset(0);transform:translate(-3px,1px);filter:contrast(1.8)}34%{clip-path:inset(30% 0 42% 0);transform:translate(6px,0);filter:hue-rotate(-90deg)}44%{clip-path:inset(70% 0 6% 0);transform:translate(-6px,0)}54%,100%{clip-path:inset(0);transform:none;filter:none}}',
'@keyframes fxNoise{0%{opacity:.9;background-position:0 0}20%{background-position:0 7px}40%{opacity:.6;background-position:0 -5px}60%{background-position:0 11px}80%{opacity:.8;background-position:0 3px}100%{opacity:0}}',
'@keyframes fxFlicker{0%,100%{opacity:1}8%{opacity:.15}14%{opacity:1}30%{opacity:.35}34%{opacity:1}52%{opacity:.1}58%{opacity:.9}62%{opacity:.25}70%{opacity:1}}',
'@keyframes fxFlash{0%{opacity:0}12%{opacity:.92}100%{opacity:0}}',
'@keyframes fxBlack{0%{opacity:0}25%,72%{opacity:1}100%{opacity:0}}',
'@keyframes fxRed{0%,100%{opacity:0}18%{opacity:.75}40%{opacity:.15}62%{opacity:.75}84%{opacity:.1}}',
'@keyframes fxBlur{0%,100%{filter:none}30%,65%{filter:blur(3px) saturate(.6)}}',
'html.fx-shake body>*:not(#fxo){animation:fxShake .52s linear}',
'html.fx-quake body>*:not(#fxo){animation:fxQuake .3s linear 3}',
'html.fx-glitch body>*:not(#fxo){animation:fxGlitch .7s steps(1,end)}',
'html.fx-glitch #fxo{background:repeating-linear-gradient(0deg,rgba(255,255,255,.08) 0 1px,transparent 1px 3px),linear-gradient(90deg,rgba(255,0,80,.12),rgba(0,255,220,.12));animation:fxNoise .7s steps(5,end)}',
'html.fx-flicker body>*:not(#fxo){animation:fxFlicker .9s steps(1,end)}',
'html.fx-flash #fxo{background:#fff;animation:fxFlash .6s ease-out}',
'html.fx-blackout #fxo{background:#000;animation:fxBlack 1.8s ease-in-out}',
'html.fx-red #fxo{background:radial-gradient(ellipse at center,rgba(200,0,0,.15),rgba(200,0,0,.75));animation:fxRed 1.6s ease-in-out}',
'html.fx-blur body>*:not(#fxo){animation:fxBlur 1.3s ease-in-out}',
'@media (prefers-reduced-motion:reduce){html.fx-shake body>*:not(#fxo),html.fx-quake body>*:not(#fxo),html.fx-glitch body>*:not(#fxo),html.fx-flicker body>*:not(#fxo){animation:none}html.fx-flash #fxo{animation-duration:1.2s}}'
].join('\n');
var t=0,cur='';
function ensure(){
 if(!document.getElementById('fxcss')){var s=document.createElement('style');s.id='fxcss';s.textContent=CSS;document.head.appendChild(s)}
 var o=document.getElementById('fxo');if(!o){o=document.createElement('div');o.id='fxo';o.setAttribute('aria-hidden','true');document.body.appendChild(o)}
 return o}
function off(){try{return JSON.parse(localStorage.getItem('ssang:fxOff')||'false')}catch(e){return false}}
function dur(k){for(var i=0;i<LIST.length;i++)if(LIST[i][0]===k)return LIST[i][2];return 0}
function name(k){for(var i=0;i<LIST.length;i++)if(LIST[i][0]===k)return LIST[i][1];return k}
function play(k,force){var d=dur(k);if(!d||(!force&&off()))return 0;ensure();var h=document.documentElement;
 if(cur)h.classList.remove('fx-'+cur);clearTimeout(t);void h.offsetWidth;cur=k;h.classList.add('fx-'+k);
 t=setTimeout(function(){h.classList.remove('fx-'+k);cur=''},d+60);return d}
window.SsangFx={list:LIST.map(function(x){return{id:x[0],name:x[1],ms:x[2]}}),play:play,dur:dur,name:name,off:off,
 setOff:function(v){try{localStorage.setItem('ssang:fxOff',JSON.stringify(!!v))}catch(e){}}};
})();
