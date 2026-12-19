/* 간편 세션 토스터 화면 효과: 게임(index.html)과 편집기(editor.html)가 함께 쓴다. */
(function(){
var LIST=[
 ['shake','흔들림',520],
 ['quake','강한 흔들림',900],
 ['glitch','지직거림',700],
 ['flicker','깜빡임',900],
 ['flash','번쩍임',600],
 ['blackout','암전',1800],
 ['red','붉은 경고',1600],
 ['blur','흐려짐',1300],
 ['breath','숨 쉬는 어둠',3400],
 ['vignette','조여드는 가장자리',2600],
 ['negative','반전',480],
 ['ghost','겹쳐 보임',1700],
 ['static','잡음',1300],
 ['tilt','기울어짐',2400],
 ['creep','다가옴',2800],
 ['pulse','맥박',1200],
 ['mirror','뒤집힘',520],
 ['dim','꺼져 가는 불',2800]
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
'@keyframes fxBreath{0%,100%{opacity:0}30%{opacity:.85}50%{opacity:.55}75%{opacity:.9}}',
'@keyframes fxVig{0%{opacity:0;transform:scale(1.25)}45%,70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}}',
'@keyframes fxNeg{0%,100%{filter:none}15%,45%{filter:invert(1) hue-rotate(180deg) contrast(1.2)}46%,70%{filter:none}71%,85%{filter:invert(1) hue-rotate(180deg)}}',
'@keyframes fxGhost{0%,100%{filter:none}25%,70%{filter:blur(.6px) drop-shadow(7px 0 0 rgba(255,255,255,.35)) drop-shadow(-5px 2px 0 rgba(180,200,255,.25))}}',
'@keyframes fxStatic{0%{opacity:.7;background-position:0 0,0 0}15%{background-position:0 9px,3px 0}30%{opacity:.45;background-position:0 -6px,-2px 0}45%{background-position:0 13px,1px 0}60%{opacity:.6;background-position:0 2px,-3px 0}80%{opacity:.3}100%{opacity:0}}',
'@keyframes fxTilt{0%,100%{transform:none}40%,70%{transform:rotate(-1.6deg) scale(1.02) translateY(4px)}}',
'@keyframes fxCreep{0%{transform:none}80%{transform:scale(1.05)}100%{transform:none}}',
'@keyframes fxPulse{0%,100%{transform:none}10%{transform:scale(1.015)}20%{transform:none}32%{transform:scale(1.025)}46%{transform:none}}',
'@keyframes fxPulseO{0%,100%{opacity:0}10%{opacity:.55}22%{opacity:.1}32%{opacity:.7}50%{opacity:0}}',
'@keyframes fxMirror{0%,100%{transform:none}10%,70%{transform:scaleX(-1)}}',
'@keyframes fxDim{0%{opacity:0}20%{opacity:.6}28%{opacity:.2}36%{opacity:.75}44%{opacity:.4}60%,80%{opacity:.88}100%{opacity:0}}',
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
'html.fx-breath #fxo{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 30%,rgba(0,0,0,.92) 100%);animation:fxBreath 3.4s ease-in-out}',
'html.fx-vignette #fxo{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 38%,rgba(0,0,0,.96) 92%);animation:fxVig 2.6s ease-in-out}',
'html.fx-negative body>*:not(#fxo){animation:fxNeg .48s steps(1,end)}',
'html.fx-ghost body>*:not(#fxo){animation:fxGhost 1.7s ease-in-out}',
'html.fx-static #fxo{background:repeating-linear-gradient(0deg,rgba(255,255,255,.12) 0 1px,rgba(0,0,0,.18) 1px 2px,transparent 2px 4px),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 5px);animation:fxStatic 1.3s steps(6,end)}',
'html.fx-tilt body>*:not(#fxo){animation:fxTilt 2.4s ease-in-out}',
'html.fx-creep body>*:not(#fxo){animation:fxCreep 2.8s ease-in}',
'html.fx-pulse body>*:not(#fxo){animation:fxPulse 1.2s ease-out}',
'html.fx-pulse #fxo{background:radial-gradient(ellipse at center,rgba(120,0,0,0) 45%,rgba(120,0,0,.6) 100%);animation:fxPulseO 1.2s ease-out}',
'html.fx-mirror body>*:not(#fxo){animation:fxMirror .52s steps(1,end)}',
'html.fx-dim #fxo{background:#000;animation:fxDim 2.8s steps(1,end)}',

'@media (prefers-reduced-motion:reduce){html.fx-shake body>*:not(#fxo),html.fx-quake body>*:not(#fxo),html.fx-glitch body>*:not(#fxo),html.fx-flicker body>*:not(#fxo),html.fx-tilt body>*:not(#fxo),html.fx-creep body>*:not(#fxo),html.fx-pulse body>*:not(#fxo),html.fx-mirror body>*:not(#fxo),html.fx-negative body>*:not(#fxo),html.fx-ghost body>*:not(#fxo){animation:none}html.fx-flash #fxo{animation-duration:1.2s}}'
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

/* 간편 세션 토스터 날씨: 화면 전체에 겹쳐 계속 이어지는 비·눈·안개 등과 그 소리. window.SsangWeather */
(function(){
var KINDS=[
 ['none','없음'],['clear','맑음'],['cloudy','흐림'],['rain','비'],['storm','폭우'],
 ['snow','눈'],['blizzard','눈보라'],['fog','안개'],['petals','꽃잎']
];
function lsGet(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var kind='none',cv=null,ctx=null,raf=0,W=0,H=0,DPR=1,parts=[],flash=0,nextBolt=0,last=0,ink='#ffffff',acc='#ffffff';
function reduce(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
function off(){return lsGet('ssang:wxOff',false)}
function mute(){return lsGet('ssang:wxMute',false)}
function vol(){var v=+lsGet('ssang:wxVol',.5);return isFinite(v)?Math.max(0,Math.min(1,v)):.5}
function readColors(){try{var cs=getComputedStyle(document.documentElement);ink=(cs.getPropertyValue('--ink')||'').trim()||'#ffffff';acc=(cs.getPropertyValue('--acc')||'').trim()||ink}catch(e){}}
function ensure(){
 if(cv)return !!ctx;
 cv=document.createElement('canvas');cv.id='wxo';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15;opacity:0;transition:opacity .8s';
 document.body.appendChild(cv);
 try{ctx=cv.getContext('2d')}catch(e){ctx=null}
 addEventListener('resize',size);
 document.addEventListener('visibilitychange',function(){if(document.hidden)stopLoop();else startLoop();snd()});
 return !!ctx;
}
function size(){if(!cv)return;DPR=Math.min(1.5,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);if(ctx)ctx.setTransform(DPR,0,0,DPR,0,0);seed()}
function R(a,b){return a+Math.random()*(b-a)}
function count(){var area=W*H/(1280*800),m={rain:220,storm:520,snow:130,blizzard:340,clear:26,cloudy:7,fog:9,petals:36}[kind]||0;if(reduce())m=Math.round(m*.3);return Math.max(0,Math.round(m*Math.max(.35,Math.min(1.6,area))))}
function make(){
 switch(kind){
 case'rain':return{x:R(-50,W+50),y:R(-H,H),l:R(10,22),v:R(520,820),a:R(.18,.4)};
 case'storm':return{x:R(-150,W+150),y:R(-H,H),l:R(16,34),v:R(900,1350),a:R(.2,.45)};
 case'snow':return{x:R(0,W),y:R(-H,H),r:R(1,3.2),v:R(28,70),s:R(0,6.28),a:R(.45,.9)};
 case'blizzard':return{x:R(-W*.3,W),y:R(-H,H),r:R(.8,2.6),v:R(120,260),s:R(0,6.28),a:R(.4,.85)};
 case'clear':return{x:R(0,W),y:R(0,H),r:R(1,2.4),v:R(4,14),s:R(0,6.28),a:R(.15,.45)};
 case'cloudy':return{x:R(-W*.4,W),y:R(-H*.1,H*.55),r:R(160,360),v:R(6,16),a:R(.08,.16)};
 case'fog':return{x:R(-W*.4,W),y:R(H*.2,H*1.05),r:R(220,420),v:R(8,20),a:R(.09,.18)};
 case'petals':return{x:R(0,W),y:R(-H,H),r:R(3,6),v:R(30,70),s:R(0,6.28),w:R(0,6.28),a:R(.5,.85)};
 }return{}}
function seed(){parts=[];var n=count();for(var i=0;i<n;i++)parts.push(make())}
function draw(t){
 raf=0;if(!ctx||kind==='none'||document.hidden)return;
 var dt=last?Math.min(.05,(t-last)/1000):.016;last=t;
 ctx.clearRect(0,0,W,H);
 var i,p;
 if(kind==='rain'||kind==='storm'){
  var sl=kind==='storm'?.28:.12;ctx.strokeStyle=ink;ctx.lineCap='round';ctx.lineWidth=kind==='storm'?1.3:1;
  for(i=0;i<parts.length;i++){p=parts[i];p.y+=p.v*dt;p.x+=p.v*sl*dt;if(p.y>H+40){p.y=R(-80,-10);p.x=R(-150,W+20)}
   ctx.globalAlpha=p.a;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.l*sl,p.y-p.l);ctx.stroke()}
  if(kind==='storm'){if(!nextBolt)nextBolt=t+R(4000,9000);if(t>nextBolt){flash=1;nextBolt=t+R(6000,14000);thunder()}
   if(flash>0){ctx.globalAlpha=Math.min(.55,flash*.55)*(reduce()?.3:1);ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);flash-=dt*(flash>.6?1.2:3.2)}}
 }else if(kind==='snow'||kind==='blizzard'||kind==='clear'){
  ctx.fillStyle=kind==='clear'?acc:'#ffffff';var wind=kind==='blizzard'?160:kind==='clear'?3:14;
  for(i=0;i<parts.length;i++){p=parts[i];p.s+=dt*(kind==='clear'?.4:1.2);p.y+=(kind==='clear'?-p.v:p.v)*dt;p.x+=(Math.sin(p.s)*18+wind)*dt;
   if(p.y>H+10){p.y=-10;p.x=R(kind==='blizzard'?-W*.3:0,W)}if(p.y<-10){p.y=H+10;p.x=R(0,W)}if(p.x>W+20)p.x=-20;
   ctx.globalAlpha=p.a*(kind==='clear'?(.5+.5*Math.sin(p.s*2)):1);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill()}
  if(kind==='clear'){var g=ctx.createRadialGradient(W*.88,-H*.05,0,W*.88,-H*.05,Math.max(W,H)*.7);g.addColorStop(0,'rgba(255,236,170,.22)');g.addColorStop(1,'rgba(255,236,170,0)');ctx.globalAlpha=.75+.25*Math.sin(t/2400);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 }else if(kind==='cloudy'||kind==='fog'){
  for(i=0;i<parts.length;i++){p=parts[i];p.x+=p.v*dt;if(p.x-p.r>W){p.x=-p.r*1.2}
   var c=kind==='fog'?'235,238,242':'120,128,140',g2=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
   g2.addColorStop(0,'rgba('+c+','+p.a+')');g2.addColorStop(1,'rgba('+c+',0)');ctx.globalAlpha=1;ctx.fillStyle=g2;ctx.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)}
 }else if(kind==='petals'){
  ctx.fillStyle='#f9a8d4';
  for(i=0;i<parts.length;i++){p=parts[i];p.s+=dt;p.w+=dt*2;p.y+=p.v*dt;p.x+=(Math.sin(p.s)*30+20)*dt;if(p.y>H+10){p.y=-10;p.x=R(-40,W)}if(p.x>W+20)p.x=-20;
   ctx.globalAlpha=p.a;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.w);ctx.scale(1,.55+.45*Math.sin(p.w*1.3));ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*.6,0,0,6.283);ctx.fill();ctx.restore()}
 }
 ctx.globalAlpha=1;startLoop();
}
function startLoop(){if(!raf&&ctx&&kind!=='none'&&!document.hidden&&window.requestAnimationFrame)raf=requestAnimationFrame(draw)}
function stopLoop(){if(raf&&window.cancelAnimationFrame)cancelAnimationFrame(raf);raf=0;last=0}

/* ---- 소리 (Web Audio 로 만든 빗소리, 바람, 천둥, 새소리) ---- */
var AC=null,master=null,bed=null,birdT=0,want=false;
function ac(){if(AC)return AC;var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C();master=AC.createGain();master.gain.value=0;master.connect(AC.destination)}catch(e){AC=null}return AC}
function noiseBuf(){var a=AC,n=a.sampleRate*3,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){var w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=w*.5+l*3.5}return b}
var NB=null;
function src(){var s=AC.createBufferSource();s.buffer=NB||(NB=noiseBuf());s.loop=true;return s}
function stopBed(){if(!bed)return;var b=bed;bed=null;try{b.g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(function(){b.nodes.forEach(function(n){try{n.stop&&n.stop()}catch(e){}try{n.disconnect()}catch(e){}})},1600)}catch(e){}}
function buildBed(k){
 var a=AC,g=a.createGain(),nodes=[g];g.gain.value=0;g.connect(master);
 function chain(type,f,q,gain){var s=src(),fl=a.createBiquadFilter(),gg=a.createGain();fl.type=type;fl.frequency.value=f;fl.Q.value=q;gg.gain.value=gain;s.connect(fl);fl.connect(gg);gg.connect(g);s.start();nodes.push(s,fl,gg);return{f:fl,g:gg}}
 function lfo(target,rate,depth){var o=a.createOscillator(),og=a.createGain();o.frequency.value=rate;og.gain.value=depth;o.connect(og);og.connect(target);o.start();nodes.push(o,og)}
 if(k==='rain'){chain('highpass',900,.5,.35);chain('bandpass',2600,.8,.25)}
 else if(k==='storm'){chain('highpass',600,.4,.6);chain('lowpass',420,.7,.5);var w=chain('bandpass',300,1.2,.25);lfo(w.f.frequency,.11,160)}
 else if(k==='snow'||k==='fog'||k==='cloudy'){var w2=chain('lowpass',380,1.4,k==='snow'?.35:.28);lfo(w2.f.frequency,.07,140);lfo(w2.g.gain,.05,.12)}
 else if(k==='blizzard'){var w3=chain('bandpass',520,2.5,.55);lfo(w3.f.frequency,.18,320);lfo(w3.g.gain,.13,.25);chain('lowpass',260,.8,.35)}
 else if(k==='clear'||k==='petals'){var w4=chain('lowpass',300,1,.12);lfo(w4.f.frequency,.05,90)}
 g.gain.setTargetAtTime(1,a.currentTime,.8);
 return{g:g,nodes:nodes,k:k};
}
function chirp(){if(!AC||!bed||(bed.k!=='clear'&&bed.k!=='petals'))return;var a=AC,t=a.currentTime,n=1+Math.floor(Math.random()*3),base=R(2600,4200);
 for(var i=0;i<n;i++){var o=a.createOscillator(),g=a.createGain(),s=t+i*R(.12,.2);o.type='sine';o.frequency.setValueAtTime(base,s);o.frequency.exponentialRampToValueAtTime(base*R(1.2,1.6),s+.08);o.frequency.exponentialRampToValueAtTime(base*.9,s+.14);
  g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.05,s+.02);g.gain.exponentialRampToValueAtTime(.0005,s+.16);o.connect(g);g.connect(master);o.start(s);o.stop(s+.2)}}
function thunder(){if(!AC||!bed||bed.k!=='storm'||AC.state!=='running')return;var a=AC,d=R(.4,1.6),t=a.currentTime+d,s=src(),f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.frequency.value=R(140,260);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(R(1.4,2.2),t+.08);g.gain.exponentialRampToValueAtTime(.001,t+R(2.5,4));s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+4.2)}
function snd(){
 var on=want&&!mute()&&!off()&&kind!=='none'&&!document.hidden;
 if(!on){if(AC&&master)master.gain.setTargetAtTime(0,AC.currentTime,.3);return}
 if(!ac())return;
 if(AC.state==='suspended'){try{AC.resume()}catch(e){}}
 master.gain.setTargetAtTime(vol()*.6,AC.currentTime,.4);
 if(!bed||bed.k!==kind){stopBed();bed=buildBed(kind)}
 clearInterval(birdT);if(kind==='clear'||kind==='petals')birdT=setInterval(function(){if(Math.random()<.45)chirp()},2600);
}
/* 브라우저는 사용자가 한 번 누른 뒤에야 소리를 낸다 */
function kick(){if(kind!=='none'&&!mute()&&!off()){want=true;snd()}}
document.addEventListener('pointerdown',kick,true);document.addEventListener('keydown',kick,true);

function set(k){
 k=String(k||'none');var ok=false;for(var i=0;i<KINDS.length;i++)if(KINDS[i][0]===k)ok=true;if(!ok)k='none';
 if(k===kind&&(k==='none'||cv))return kind;
 kind=k;nextBolt=0;flash=0;
 if(kind==='none'||off()){if(cv)cv.style.opacity='0';stopLoop();if(AC)stopBed();snd();return kind}
 if(!document.body)return kind;
 if(ensure()){readColors();size();cv.style.opacity='.85';startLoop()}
 if(AC&&AC.state==='running')want=true;
 snd();return kind;
}
function refresh(){readColors();var k=kind;kind='';if(k==='none'){kind='none';if(cv)cv.style.opacity='0';stopLoop();snd();return}set(k)}
function name(k){for(var i=0;i<KINDS.length;i++)if(KINDS[i][0]===k)return KINDS[i][1];return k}
window.SsangWeather={list:KINDS.map(function(x){return{id:x[0],name:x[1]}}),set:set,get:function(){return kind},name:name,refresh:refresh,
 off:off,setOff:function(v){lsSet('ssang:wxOff',!!v);refresh()},
 mute:mute,setMute:function(v){lsSet('ssang:wxMute',!!v);if(!v)want=true;snd()},
 vol:vol,setVol:function(v){lsSet('ssang:wxVol',+v);snd()}};
})();

/* ---- 장면 효과음: 파일 없이 Web Audio 로 만든 짧은 반복음. 장면의 "sfx":["steps","crowd"] 로 고른다 ---- */
(function(){
var LIST=[['steps','발소리'],['crowd','웅성임'],['waves','파도'],['wind','바람'],['fire','모닥불'],['drip','물방울'],['bell','종소리'],['heart','심장 소리'],['chains','쇠사슬'],['clock','시계 초침'],['hooves','말발굽'],['choir','깊은 곳의 노래'],['creak','삐걱임'],['glass','잔 부딪는 소리']];
var AC=null,master=null,NB=null,cur={},want=false,timers=[];
function lsGet(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function off(){return lsGet('ssang:ambOff',false)}
function vol(){var v=+lsGet('ssang:ambVol',.5);return isFinite(v)?Math.max(0,Math.min(1,v)):.5}
function ok(k){for(var i=0;i<LIST.length;i++)if(LIST[i][0]===k)return true;return false}
function name(k){for(var i=0;i<LIST.length;i++)if(LIST[i][0]===k)return LIST[i][1];return k}
function R(a,b){return a+Math.random()*(b-a)}
function ac(){if(AC)return AC;var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C();master=AC.createGain();master.gain.value=0;master.connect(AC.destination)}catch(e){AC=null}return AC}
function nb(){if(NB)return NB;var n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return NB=b}
function noise(t,dur,type,f,q,peak,out,att){var s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb();fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+(att||.005));g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}
function tone(t,dur,f,peak,out,type,f2){var o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur*.8);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05)}
/* 반복 소리: 계속 깔리는 바탕(bed) + 일정 간격으로 나는 소리(tick) */
function bed(k,g){var nodes=[];
 function loopN(type,f,q,gain){var s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gg=AC.createGain();s.buffer=nb();s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;gg.gain.value=gain;s.connect(fl);fl.connect(gg);gg.connect(g);s.start();nodes.push(s,fl,gg);return{f:fl,g:gg}}
 function lfo(p,rate,depth){var o=AC.createOscillator(),og=AC.createGain();o.frequency.value=rate;og.gain.value=depth;o.connect(og);og.connect(p);o.start();nodes.push(o,og)}
 if(k==='waves'){var w=loopN('lowpass',500,.7,.35);lfo(w.g.gain,.09,.3);lfo(w.f.frequency,.09,300);var w2=loopN('highpass',2500,.5,.05);lfo(w2.g.gain,.09,.05)}
 if(k==='wind'){var a=loopN('bandpass',450,3,.3);lfo(a.f.frequency,.13,260);lfo(a.g.gain,.07,.18)}
 if(k==='fire'){loopN('lowpass',180,.8,.25)}
 if(k==='crowd'){for(var i=0;i<4;i++){var c=loopN('bandpass',R(350,900),R(4,8),.06);lfo(c.g.gain,R(1.5,4),.05);lfo(c.f.frequency,R(.3,1.1),R(60,180))}}
 if(k==='choir'){[110,164.8,220.5,277].forEach(function(f,i){var o=AC.createOscillator(),fl=AC.createBiquadFilter(),gg=AC.createGain();o.type='sawtooth';o.frequency.value=f*R(.99,1.01);fl.type='bandpass';fl.frequency.value=[700,1100,500,900][i];fl.Q.value=6;gg.gain.value=.05;o.connect(fl);fl.connect(gg);gg.connect(g);o.start();nodes.push(o,fl,gg);lfo(o.frequency,R(.15,.35),f*.012);lfo(gg.gain,R(.05,.12),.04)})}
 return nodes}
var TICK={
 steps:[.55,function(t,g,n){noise(t,.12,'lowpass',R(160,240),1.2,.9,g);noise(t,.05,'bandpass',R(1200,1800),2,.08,g);return n%8===7?R(1.5,3):R(.48,.62)}],
 crowd:[1.2,function(t,g){var f=R(160,260);for(var i=0,m=1+Math.floor(R(1,4));i<m;i++)tone(t+i*R(.12,.22),R(.12,.25),f*R(.9,1.4),.012,g,'triangle',f*R(.8,1.2));return R(.4,1.6)}],
 fire:[.3,function(t,g){noise(t,R(.01,.04),'highpass',R(1500,4000),1,R(.05,.3),g);return R(.05,.6)}],
 drip:[1.4,function(t,g){var f=R(900,1800);tone(t,.18,f,.12,g,'sine',f*.45);tone(t+.21,.15,f*.9,.03,g,'sine',f*.4);return R(.8,2.6)}],
 bell:[2,function(t,g){var f=R(180,220);[1,2.0,2.4,3.0,4.2].forEach(function(m,i){tone(t,4.5-i*.6,f*m,[.16,.07,.05,.04,.02][i],g)});return R(5,8)}],
 heart:[.9,function(t,g){tone(t,.16,62,.6,g,'sine',38);tone(t+.24,.14,55,.4,g,'sine',35);return .95}],
 chains:[1.5,function(t,g){for(var i=0,m=2+Math.floor(R(0,4));i<m;i++)noise(t+i*R(.05,.13),R(.05,.12),'bandpass',R(3000,5500),12,R(.15,.35),g);return R(1.2,3.5)}],
 clock:[1,function(t,g,n){noise(t,.025,'bandpass',n%2?2600:2100,8,.25,g);return 1}],
 hooves:[.4,function(t,g,n){var p=n%4;noise(t,.08,'bandpass',p<2?420:350,3,.5,g);return p===1||p===3?.32:.16}],
 creak:[2.5,function(t,g){var o=AC.createOscillator(),fl=AC.createBiquadFilter(),gg=AC.createGain(),d=R(.4,1);o.type='sawtooth';o.frequency.setValueAtTime(R(70,110),t);o.frequency.linearRampToValueAtTime(R(120,180),t+d);fl.type='bandpass';fl.frequency.value=900;fl.Q.value=5;gg.gain.setValueAtTime(0,t);gg.gain.linearRampToValueAtTime(.06,t+.1);gg.gain.linearRampToValueAtTime(0,t+d);o.connect(fl);fl.connect(gg);gg.connect(g);o.start(t);o.stop(t+d+.05);return R(2.5,6)}],
 glass:[2,function(t,g){var f=R(2200,3200);tone(t,.6,f,.05,g);tone(t,.5,f*1.5,.025,g);return R(1.5,5)}]
};
function start(k){var g=AC.createGain();g.gain.value=0;g.connect(master);g.gain.setTargetAtTime(1,AC.currentTime,.6);var o={g:g,nodes:bed(k,g),n:0,stop:false};
 var tk=TICK[k];if(tk){var go=function(){if(o.stop||!AC)return;var nx=tk[1](AC.currentTime+.05,g,o.n++);o.t=setTimeout(go,Math.max(.05,nx)*1000)};o.t=setTimeout(go,R(0,tk[0])*1000)}
 return o}
function stop(o){o.stop=true;clearTimeout(o.t);try{o.g.gain.setTargetAtTime(0,AC.currentTime,.4)}catch(e){}setTimeout(function(){o.nodes.forEach(function(n){try{n.stop&&n.stop()}catch(e){}try{n.disconnect()}catch(e){}});try{o.g.disconnect()}catch(e){}},1800)}
var wantList=[];
function apply(){var on=want&&!off()&&!document.hidden&&wantList.length;
 if(!on){for(var k in cur){stop(cur[k]);delete cur[k]}if(AC&&master)master.gain.setTargetAtTime(0,AC.currentTime,.3);return}
 if(!ac())return;if(AC.state==='suspended'){try{AC.resume()}catch(e){}}
 master.gain.setTargetAtTime(vol()*.7,AC.currentTime,.4);
 for(var k2 in cur)if(wantList.indexOf(k2)<0){stop(cur[k2]);delete cur[k2]}
 wantList.forEach(function(k3){if(!cur[k3])cur[k3]=start(k3)})}
function set(list){list=(Array.isArray(list)?list:list?[list]:[]).map(String).filter(ok).slice(0,3);var same=list.join()===wantList.join();wantList=list;if(!same||want)apply();return list}
function kick(){if(!off()){want=true;apply()}}
document.addEventListener('pointerdown',kick,true);document.addEventListener('keydown',kick,true);
document.addEventListener('visibilitychange',apply);
window.SsangAmb={list:LIST.map(function(x){return{id:x[0],name:x[1]}}),ok:ok,name:name,set:set,get:function(){return wantList.slice()},
 off:off,setOff:function(v){lsSet('ssang:ambOff',!!v);if(!v)want=true;apply()},vol:vol,setVol:function(v){lsSet('ssang:ambVol',+v);apply()},
 preview:function(k){if(!ok(k))return;if(!ac())return;want=true;if(AC.state==='suspended'){try{AC.resume()}catch(e){}}master.gain.setTargetAtTime(vol()*.7,AC.currentTime,.1);var o=start(k);setTimeout(function(){stop(o)},4000)}};
})();
