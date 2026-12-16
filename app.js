{
/* ================= State ================= */
const K='datenakte-v2';
let S={name:'',klasse:'',xp:0,tasks:{},ans:{},vote:null,pakt:[],partner:{},final:null,refl:'',ach:[],combo:0,best:0,av:0,code:'',sound:false,unlockAll:false};
try{const r=localStorage.getItem(K);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
S.ach=S.ach||[];
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eu=x=>x.toFixed(2).replace('.',',')+' €';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

const LV=[
 {id:'quiz',no:'0',t:'Einstiegs-Check',d:'Was weißt du schon? 12 Fragen, 12 Geheimnisse.',tasks:['quiz'],b:'Akte geöffnet',c:'#ffd60a'},
 {id:'tracking',no:'1',t:'Du bist gläsern',d:'Fingerabdruck, Cookie-Falle, Auktion und du als Werbefirma.',tasks:['fp','cookie','auction','adgame','profile','p1','q1'],b:'Durchschaut',c:'#e4002b'},
 {id:'social',no:'2',t:'Die perfekte Welt',d:'Fake-Studio, Algorithmus und der Spielautomat in deiner Tasche.',tasks:['flip','studio','algo','slot','p2','q2'],b:'Algorithmus-Hacker',c:'#ff8fab'},
 {id:'games',no:'3',t:'Gratis? Von wegen!',d:'Spielwährungen, Lootboxen, Trick-Jagd und Dating-Apps.',tasks:['biz','shop','chest','spot','p3','q3g'],b:'Trick-Entlarver',c:'#7048e8'},
 {id:'fakes',no:'4',t:'Wahr oder Fake?',d:'Swipe-Detektiv und der Fall „Eilmeldung“.',tasks:['fake','case','p4','q3'],b:'Fake-Detektiv',c:'#3a86ff'},
 {id:'money',no:'5',t:'Folge dem Geld',d:'Was du wert bist, Gesetze und der Lobby-Simulator.',tasks:['calc','laws','lobby','vote','p5','q4'],b:'Geldspur-Finder',c:'#111111'},
 {id:'final',no:'P',t:'Abschlussprüfung',d:'12 Fragen, 2 zum Schreiben. Nur ein Versuch.',tasks:['final'],b:'Geprüft',c:'#111111'},
 {id:'abgabe',no:'✓',t:'Pakt und PDF',d:'Dein Versprechen, dein Aha-Moment und dein PDF.',tasks:['pakt','refl'],b:'Daten-Profi',c:'#0a7d3e'}
];
const TL={quiz:'Check',fp:'Fingerabdruck',cookie:'Cookie-Falle',auction:'Auktion',adgame:'Werbefirma',profile:'Profil',p1:'Partner',q1:'Check',flip:'Karten',studio:'Fake-Studio',algo:'Algorithmus',slot:'Automat',p2:'Partner',q2:'Check',biz:'Geldquelle',shop:'Währung',chest:'Truhe',spot:'Trick-Jagd',p3:'Partner',q3g:'Check',fake:'Swipe',case:'Eilmeldung',p4:'Partner',q3:'Check',calc:'Rechner',laws:'Gesetze',lobby:'Lobby',vote:'Stimme',p5:'Partner',q4:'Check',final:'Prüfung',pakt:'Pakt',refl:'Aha-Moment'};
const CARDS={
 quiz:['Akte geöffnet','Daten werden in Europa im Schnitt 376-mal am Tag bei Werbe-Auktionen verschickt.'],
 fp:['Fingerabdruck','Webseiten erkennen dein Gerät auch ganz ohne Cookies wieder.'],
 cookie:['Cookie-Falle','Ablehnen muss so einfach sein wie Zustimmen. Frankreich bestrafte Google und Facebook 2022 mit zusammen 210 Mio. €, weil es das nicht war.'],
 auction:['Blitz-Auktion','In 0,1 Sekunden wird um dich geboten – alle Bieter sehen deine Daten.'],
 adgame:['Zielscheibe','Werbung wirkt am besten, wo du schwach bist: müde, traurig oder unsicher.'],
 profile:['Schattenprofil','Firmen erraten Gefühle aus deinem Verhalten – ohne dass du etwas sagst.'],
 flip:['Hinter der Kulisse','Niemand postet den langweiligen Dienstag.'],
 studio:['Fake-Studio','Ein perfekter Post ist meistens Arbeit, Filter – und oft bezahlt.'],
 algo:['Die Blase','Der Algorithmus lernt aus jeder Sekunde, die du hinschaust.'],
 slot:['Spielautomat','Unvorhersehbare Belohnungen machen am stärksten süchtig.'],
 biz:['Geldquelle','Gratis-Apps verdienen mit Werbung, Spielwährung oder bezahlten Extras.'],
 shop:['Restgeld-Trick','Kristall-Pakete passen nie genau zum Preis – damit du wieder kaufst.'],
 chest:['Glücksspiel','Lootboxen sind Glücksspiel mit echtem Geld.'],
 spot:['Trick-Jäger','Countdown, Energie, Gruppendruck: Spiele-Shops sind voller Tricks.'],
 fake:['Swipe-Detektiv','Falschmeldungen verbreiten sich etwa sechsmal schneller als wahre.'],
 case:['Fall gelöst','Panik, Zeitdruck, keine Quelle: die Zutaten einer Falschmeldung.'],
 calc:['Deine Zeit','Meta verdient im Schnitt etwa 56 $ pro Nutzer und Jahr.'],
 laws:['Gesetzbuch','Vieles gegen Big Tech ist erst ein Vorschlag – noch kein Gesetz.'],
 lobby:['Lobby-Akte','Die Digital-Branche gibt 151 Mio. € pro Jahr für Lobbying in Brüssel aus.'],
 vote:['Meine Stimme','Gesetze entstehen auch, weil Menschen laut ihre Meinung sagen.'],
 final:['Geprüft','Du hast die Abschlussprüfung abgelegt.'],
 pakt:['Digital-Pakt','Du weißt jetzt, wie es läuft. Du entscheidest.']
};
const CARD_IDS=Object.keys(CARDS);
const ACH={combo5:['Combo-König','5 richtige Antworten in Folge'],combo10:['Unaufhaltsam','10 richtige Antworten in Folge'],perfect:['Fehlerfrei','Einen Check ganz ohne Fehler'],cookiefast:['Cookie-Ninja','Cookie-Falle in unter 40 Sekunden'],chest50:['Truhen-Opfer','50 Truhen geöffnet'],legend:['Glückspilz','Den Drachen in unter 20 Truhen'],viral:['Viral','Über 1.000 Likes im Fake-Studio'],adking:['Werbe-Profi','Alle 4 Profile perfekt getroffen'],spotall:['Adlerauge','Alle Tricks ohne Tipp gefunden'],lobbywin:['Lobby-Boss','Ein Gesetz mit Lobbying gestoppt'],lobbyhero:['Gegenwind','Als Verein das Gesetz gerettet'],team:['Teamplayer','Alle 5 Partneraufgaben erledigt'],album:['Sammler','Alle Akten-Karten gesammelt']};
const RK=[[0,'Rookie'],[150,'Spürnase'],[400,'Agent'],[800,'Spezialagent'],[1300,'Meisterdetektiv'],[2000,'Daten-Legende']];
const rank=x=>{let r=0;RK.forEach((k,i)=>{if(x>=k[0])r=i});return r};

/* ================= FX ================= */
let PT={x:innerWidth/2,y:innerHeight/2};
addEventListener('pointerdown',e=>{PT={x:e.clientX,y:e.clientY}},true);
const cv=$('#fx'),cx=cv.getContext('2d');let parts=[],raf=0;
function rs(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px'}
addEventListener('resize',rs);rs();
function confetti(x=innerWidth/2,y=innerHeight/3,n=70){if(RM)return;const cols=['#ffd60a','#e4002b','#3a86ff','#7048e8','#0a7d3e','#ff8fab'];
 for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=3+Math.random()*9;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-6,r:Math.random()*6,w:6+Math.random()*6,h:4+Math.random()*4,c:cols[i%6],t:0,va:(Math.random()-.5)*.3})}
 if(!raf)raf=requestAnimationFrame(tick)}
function tick(){const d=devicePixelRatio;cx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(p=>p.t<130&&p.y<innerHeight+30);
 parts.forEach(p=>{p.t++;p.vy+=.33;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.va;cx.save();cx.translate(p.x*d,p.y*d);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w*d/2,-p.h*d/2,p.w*d,p.h*d);cx.restore()});
 raf=parts.length?requestAnimationFrame(tick):0}
let AC;
function snd(k){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const N={ok:[[660,.08],[880,.13]],no:[[180,.2]],coin:[[988,.06],[1319,.15]],lvl:[[523,.1],[659,.1],[784,.1],[1047,.3]],tap:[[520,.04]],card:[[784,.08],[988,.08],[1175,.22]]}[k]||[];
 let t=AC.currentTime;N.forEach(([f,du])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=k==='no'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+du);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+du+.02);t+=du*.9})}catch(e){}}
let tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2300)}
function floatXP(n){const s=document.createElement('span');s.className='fxp';s.textContent='+'+n+' XP';s.style.left=(PT.x-30)+'px';s.style.top=(PT.y-30)+'px';document.body.append(s);setTimeout(()=>s.remove(),1100)}
const PQ=[];let mOpen=false;
function popup(html,f){PQ.push({html,f});if(!mOpen)nextPop()}
function nextPop(){const it=PQ.shift(),m=$('#modal');if(!it){m.classList.remove('on');mOpen=false;return}
 mOpen=true;$('#mbox').innerHTML=it.html+'<div class="next" style="justify-content:center"><button class="btn" id="mclose" style="background:#ffd60a;color:#111;border-color:#111;box-shadow:0 4px 0 #111">Weiter</button></div>';
 m.classList.add('on');if(it.f)it.f();const b=$('#mclose');b.onclick=()=>{snd('tap');nextPop()};b.focus()}

/* ================= Progress ================= */
function avatar(i){const c=['#e4002b','#3a86ff','#7048e8','#0a7d3e','#f08c00','#111111'][i%6];
 const acc=['<rect x="13" y="20" width="38" height="4" rx="2" fill="#111"/><path d="M20 21 q12-15 24 0z" fill="#111"/>',
  '<path d="M14 36 q0-22 18-22 q18 0 18 22" stroke="#111" stroke-width="4" fill="none"/><rect x="11" y="32" width="7" height="12" rx="3" fill="#111"/><rect x="46" y="32" width="7" height="12" rx="3" fill="#111"/>',
  '<path d="M16 27 q16-17 32 0z" fill="#ffd60a"/><rect x="30" y="24" width="22" height="4" rx="2" fill="#ffd60a"/>',
  '<circle cx="32" cy="15" r="7" fill="#3b2a20"/><path d="M15 33 q0-17 17-17 q17 0 17 17 q-8-8-17-8 q-9 0-17 8z" fill="#3b2a20"/>',
  '<path d="M28 22 l4-13 l4 13z" fill="#ffd60a"/><path d="M15 33 q0-15 17-15 q17 0 17 15 q-8-6-17-6 q-9 0-17 6z" fill="#111"/>',
  '<path d="M15 31 q0-18 17-18 q17 0 17 18z" fill="#e4002b"/><rect x="14" y="27" width="36" height="5" rx="2" fill="#fff"/>'][i%6];
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="${c}"/><circle cx="32" cy="37" r="17" fill="#f0c19c"/>${acc}<rect x="19" y="32" width="11" height="7" rx="2" fill="#111"/><rect x="34" y="32" width="11" height="7" rx="2" fill="#111"/><rect x="29" y="34" width="6" height="2" fill="#111"/><path d="M27 46 q5 3 10 0" stroke="#111" stroke-width="2" fill="none"/></svg>`}
const ADJ=['Flinker','Stiller','Schlauer','Wilder','Cooler','Geheimer','Mutiger','Schneller','Listiger','Wacher'],TIER=['Fuchs','Falke','Luchs','Panther','Wolf','Rabe','Otter','Gecko','Adler','Dachs'];
const newCode=()=>'Agent '+ADJ[Math.floor(Math.random()*ADJ.length)]+' '+TIER[Math.floor(Math.random()*TIER.length)];
if(!S.code)S.code=newCode();
const pct=l=>l.tasks.filter(k=>S.tasks[k]).length/l.tasks.length;
const unlocked=i=>i===0||S.unlockAll||pct(LV[i-1])>=.5;
const cardCount=()=>CARD_IDS.filter(k=>S.tasks[k]).length;

function hud(){const r=rank(S.xp),nx=RK[r+1];$('#hrank').textContent=RK[r][1];$('#hxp').textContent=S.xp+' XP';
 $('#hbar').style.width=(nx?(S.xp-RK[r][0])/(nx[0]-RK[r][0])*100:100)+'%';$('#hav').innerHTML=avatar(S.av);$('#hcards').textContent=cardCount()+'/'+CARD_IDS.length;
 $('#snd').textContent=S.sound?'Ton an':'Ton aus';
 document.querySelectorAll('[data-steps]').forEach(stepRow)}
function addXP(n){if(!n)return;const r0=rank(S.xp);S.xp+=n;save();floatXP(n);hud();
 const r1=rank(S.xp);if(r1>r0)popup(`<div class="lvlup"><p class="small" style="margin:0">Befördert!</p><p class="big">${RK[r1][1]}</p>${avatar(S.av).replace('<svg','<svg style="width:120px;height:120px"')}<p>${esc(S.code)} steigt auf. Weiter so!</p></div>`,()=>{snd('lvl');confetti(innerWidth/2,innerHeight/2,140)})}
function ach(id){if(S.ach.includes(id)||!ACH[id])return;S.ach.push(id);save();
 popup(`<div class="lvlup"><p class="small" style="margin:0">Erfolg freigeschaltet</p><p class="big" style="font-size:34px">${ACH[id][0]}</p><p>${ACH[id][1]}</p><p style="color:var(--yel);font-weight:800">+30 XP</p></div>`,()=>{snd('lvl');confetti(innerWidth/2,innerHeight/2,90)});
 S.xp+=30;save();hud()}
function done(task,xp){if(S.tasks[task])return false;S.tasks[task]=1;save();addXP(xp);
 if(CARDS[task]){const c=CARDS[task];popup(`<div class="akte"><span class="stamp">GEHEIM</span><p class="k">NEUE AKTEN-KARTE · ${cardCount()}/${CARD_IDS.length}</p><h2>${c[0]}</h2><p style="font-size:18px;margin:0">${c[1]}</p></div>`,()=>{snd('card');confetti(innerWidth/2,innerHeight/2.5,60)})}
 LV.forEach(l=>{if(!S.tasks['L_'+l.id]&&l.tasks.every(k=>S.tasks[k])){S.tasks['L_'+l.id]=1;save();
  popup(`<div class="akte" style="background:#111;color:#fff;border-color:var(--yel)"><span class="stamp" style="color:var(--yel);border-color:var(--yel)">ERLEDIGT</span><p class="k">MISSION ${l.no} ABGESCHLOSSEN</p><h2 style="color:var(--yel)">${l.b}</h2><p>+50 XP Missions-Bonus</p></div>`,()=>{snd('lvl');confetti(innerWidth/2,innerHeight/2,160);addXP(50)})}});
 if(['p1','p2','p3','p4','p5'].every(k=>S.tasks[k]))ach('team');
 if(cardCount()===CARD_IDS.length)ach('album');
 hud();return true}
function stepRow(el){const l=LV.find(x=>x.id===el.dataset.steps);if(!l)return;
 el.innerHTML=l.tasks.map(k=>`<button class="${S.tasks[k]?'d':''}" data-go="${k}">${S.tasks[k]?'✓ ':''}${TL[k]}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;const t=document.getElementById('m-'+b.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}}
function bumpCombo(ok){if(ok){S.combo=(S.combo||0)+1;S.best=Math.max(S.best||0,S.combo);
  if(S.combo>=3){const c=$('#combo');c.textContent='Combo x'+S.combo+'!';c.classList.remove('on');void c.offsetWidth;c.classList.add('on');clearTimeout(bumpCombo.t);bumpCombo.t=setTimeout(()=>c.classList.remove('on'),1600)}
  if(S.combo===5)ach('combo5');if(S.combo===10)ach('combo10')}else S.combo=0;save()}
const cXP=()=>10+(S.combo>=3?5:0);
$('#snd').onclick=()=>{S.sound=!S.sound;save();hud();snd('ok')};

/* ================= Start / Map ================= */
function hub(){const has=!!S.name;$('#onb').style.display=has?'none':'block';$('#prof').classList.toggle('on',has);
 if(!has){$('#avs').innerHTML=[0,1,2,3,4,5].map(i=>`<button data-av="${i}" class="${S.av===i?'on':''}" aria-label="Agent ${i+1}">${avatar(i)}</button>`).join('');$('#cname').textContent=S.code}
 else{const r=rank(S.xp),nx=RK[r+1];$('#pav').innerHTML=avatar(S.av);$('#pnm').textContent=S.code+' · '+S.name;$('#prk').textContent=RK[r][1];
  $('#pbar').style.width=(nx?(S.xp-RK[r][0])/(nx[0]-RK[r][0])*100:100)+'%';$('#pnx').textContent=nx?(nx[0]-S.xp)+' XP bis '+nx[1]:'Höchster Rang!';
  $('#pcd').textContent=cardCount()+'/'+CARD_IDS.length+' Karten';$('#pac').textContent=S.ach.length+'/'+Object.keys(ACH).length+' Erfolge'}
 let here=false;
 $('#map').innerHTML=LV.map((l,i)=>{const p=pct(l),dn=p===1,lk=!unlocked(i),h=!lk&&!dn&&!here;if(h)here=true;
  return `<a class="node ${dn?'done':''} ${lk?'lock':''} ${h?'here':''}" href="#${l.id}" data-i="${i}"><span class="ic" style="background:${l.c};color:${l.c==='#ffd60a'?'#111':'#fff'}">${lk?'?':l.no}</span><span class="tag">${dn?'Erledigt':lk?'Gesperrt':h?'Hier weiter':Math.round(p*100)+' %'}</span><h3>${l.t}</h3><p>${l.d}</p><div class="pg"><i style="width:${p*100}%"></i></div></a>`}).join('');
 $('#map').onclick=e=>{const n=e.target.closest('.node');if(n&&n.classList.contains('lock')){e.preventDefault();snd('no');n.classList.add('shake');setTimeout(()=>n.classList.remove('shake'),400);toast('Erst die vorherige Mission zur Hälfte schaffen!')}}}
$('#avs').onclick=e=>{const b=e.target.closest('[data-av]');if(!b)return;S.av=+b.dataset.av;save();snd('tap');hub();hud()};
$('#reroll').onclick=()=>{S.code=newCode();save();snd('tap');$('#cname').textContent=S.code};
$('#nmok').onclick=()=>{const v=$('#nm').value.trim(),k=$('#kl').value.trim();if(v.length<3){$('#nm').focus();toast('Bitte Vor- und Nachname eingeben');return}if(!k){$('#kl').focus();toast('Bitte Klasse eingeben');return}
 S.name=v.slice(0,40);S.klasse=k.slice(0,10);save();hud();snd('lvl');confetti();location.hash='quiz'};

/* ================= Components ================= */
function quiz(el,qs,key,task,opt={}){
 let A=S.ans[key];if(!A||A.p)A=S.ans[key]={};
 let i=qs.findIndex((q,j)=>A[j]==null);if(i<0)i=qs.length;
 const draw=()=>{
  if(i>=qs.length){const sc=qs.filter((q,j)=>A[j]===q.c).length;
   el.innerHTML=`<div class="qend"><p class="small mut">Ergebnis</p><p class="big">${sc} / ${qs.length}</p>${opt.verdict?opt.verdict(sc):''}<div class="next"><button class="btn alt" data-r>Antworten ansehen</button>${opt.next===false?'':`<a class="btn" href="#${opt.next||'start'}">${opt.nextT||'Zur Missionskarte'}</a>`}</div></div>`;
   el.querySelector('[data-r]').onclick=()=>{i=0;draw()};if(sc===qs.length&&qs.length>=3)ach('perfect');done(task,opt.bonus||15);return}
  const q=qs[i],a=A[i];
  el.innerHTML=`<div class="qhead">Frage ${i+1} von ${qs.length}</div><div class="qbar"><i style="width:${i/qs.length*100}%"></i></div><h3>${q.q}</h3>
  <div class="opts">${q.o.map((o,j)=>`<button class="opt ${a!=null?(j===q.c?'ok':j===a?'no':''):''}" data-j="${j}" ${a!=null?'disabled':''}>${o}</button>`).join('')}</div>
  ${a!=null?`<div class="reveal ${a===q.c?'r-ok':''}"><span class="k">${a===q.c?'Richtig!':'Nicht ganz.'} ${opt.label||''}</span>${q.r}</div><button class="btn" data-n>${i+1<qs.length?'Weiter':'Ergebnis'}</button>`:''}`;
  el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,ok=j===q.c;A[i]=j;save();bumpCombo(ok);
   if(ok){snd('ok');confetti(PT.x,PT.y,28);addXP(cXP())}else snd('no');draw();if(!ok)el.querySelector('.opts').classList.add('shake')});
  const n=el.querySelector('[data-n]');if(n)n.onclick=()=>{i++;draw();el.scrollIntoView({block:'start',behavior:'smooth'})};
 };draw()}

const PT_={
 p1:{t:'Standort-Detektive',d:'Nehmt EIN iPad oder Handy von euch. Öffnet Einstellungen → Datenschutz &amp; Sicherheit → Ortungsdienste. Schaut die Liste zusammen an.',f:['Welche 3 Apps dürfen den Standort sehen? Brauchen sie ihn wirklich?','Was könnte eine Firma über euch herausfinden, wenn sie eine Woche lang euren Standort kennt?']},
 p2:{t:'Der perfekte Fake-Post',d:'Erfindet zusammen einen Post, der auf Instagram oder TikTok perfekt aussehen würde. Dann schreibt die ehrliche Wahrheit dahinter auf.',f:['Was sieht man auf dem Post? (Bild, Text, Hashtags)','Die Wahrheit dahinter: Was sieht man NICHT?']},
 p3:{t:'Trick-Jagd im Lieblingsspiel',d:'Nehmt das Lieblingsspiel oder die Lieblings-App von einem von euch. Sucht mindestens drei Tricks aus dieser Mission.',f:['Welches Spiel oder welche App?','Welche Tricks habt ihr gefunden, und wie funktionieren sie? (mindestens 3)','Wie viel echtes Geld kostet das teuerste Angebot, das ihr findet?']},
 p4:{t:'Echte Nachricht prüfen',d:'Sucht eine aktuelle, überraschende Nachricht oder einen Post im Internet. Prüft sie mit den vier Detektiv-Fragen.',f:['Worum geht es und woher kommt die Nachricht?','Was habt ihr bei den vier Fragen herausgefunden? Echt, Fake oder unklar?']},
 p5:{t:'Pro und Contra',d:'Einer von euch ist für ein Social-Media-Verbot unter 15, der andere dagegen – egal, was ihr wirklich denkt. Sammelt die besten Argumente.',f:['Die zwei stärksten Argumente DAFÜR','Die zwei stärksten Argumente DAGEGEN','Und was denkt ihr wirklich?']}
};
function partner(id){const P=PT_[id],el=$('#p-'+id);S.partner[id]=S.partner[id]||{who:'',a:[]};const D=S.partner[id];
 el.innerHTML=`<div class="partner"><span class="tag2">Partneraufgabe · +25 XP</span><h2>${P.t}</h2><p>${P.d}</p>
 <label for="${id}-w">Name deines Partners</label><input type="text" id="${id}-w" maxlength="40">
 ${P.f.map((f,j)=>`<label for="${id}-${j}">${f}</label><textarea id="${id}-${j}"></textarea>`).join('')}
 <p class="ok2" id="${id}-ok" ${S.tasks[id]?'':'hidden'}>Gespeichert und erledigt ✓</p><p class="small mut">Wird automatisch gespeichert. Jedes Feld braucht mindestens ein paar Wörter.</p></div>`;
 const w=$('#'+id+'-w');w.value=D.who;
 const chk=()=>{if(D.who.trim().length>=2&&P.f.every((f,j)=>(D.a[j]||'').trim().length>=15)){$('#'+id+'-ok').hidden=false;done(id,25)}};
 w.oninput=()=>{D.who=w.value;save();chk()};
 P.f.forEach((f,j)=>{const t=$('#'+id+'-'+j);t.value=D.a[j]||'';t.oninput=()=>{D.a[j]=t.value;save();chk()}})}

function hit(c,e){c.style.visibility='hidden';const t=document.elementFromPoint(e.clientX,e.clientY);c.style.visibility='';return t&&t.closest('.bk')}
function dsort(el,o){let st=S.ans[o.key];if(!st||!st.p)st=S.ans[o.key]={p:{},err:0};let sel=null;
 const draw=()=>{const left=o.items.map((x,i)=>i).filter(i=>st.p[i]==null);
  el.innerHTML=`<div class="bks">${o.buckets.map((b,bi)=>`<div class="bk" data-b="${bi}"><h4>${b}</h4><div class="in">${o.items.map((it,i)=>st.p[i]===bi?`<span>${it.t}</span>`:'').join('')}</div></div>`).join('')}</div>
  <div class="pool">${left.length?left.map(i=>`<div class="chip" data-i="${i}">${o.items[i].t}</div>`).join(''):'<b>Alles sortiert!</b>'}</div><p class="small mut" data-err>Fehlversuche: ${st.err}</p>
  <ul class="log">${Object.keys(st.p).reverse().map(i=>`<li><b>${o.items[i].t}:</b> ${o.items[i].r}</li>`).join('')}</ul>${!left.length&&o.after?`<div class="reveal r-ok">${o.after}</div>`:''}`;
  el.querySelectorAll('.chip').forEach(bind);
  el.querySelectorAll('.bk').forEach(b=>b.onclick=()=>{if(sel!=null)place(sel,+b.dataset.b)});
  if(!left.length){done(o.task,o.xp||20);if(o.onDone)o.onDone()}};
 const place=(i,b)=>{sel=null;if(o.items[i].b===b){st.p[i]=b;save();snd('ok');bumpCombo(true);addXP(5);confetti(PT.x,PT.y,20);draw()}
  else{st.err++;save();snd('no');bumpCombo(false);const c=el.querySelector(`.chip[data-i="${i}"]`);if(c){c.style.transform='';c.classList.remove('drag','sel');c.classList.add('shake');setTimeout(()=>c.classList.remove('shake'),400)}
   toast('Nicht ganz – versuch eine andere Kiste!');el.querySelector('[data-err]').textContent='Fehlversuche: '+st.err}};
 function bind(c){let sx=null,sy=0,mv=false,hot=null;
  c.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;mv=false;try{c.setPointerCapture(e.pointerId)}catch(x){}};
  c.onpointermove=e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!mv&&Math.hypot(dx,dy)<8)return;mv=true;c.classList.add('drag');c.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/30}deg)`;
   const bk=hit(c,e);if(hot&&hot!==bk)hot.classList.remove('hot');if(bk){bk.classList.add('hot');hot=bk}else hot=null};
  c.onpointerup=e=>{if(sx==null)return;sx=null;if(hot)hot.classList.remove('hot');
   if(!mv){el.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');sel=+c.dataset.i;snd('tap');return}
   const bk=hit(c,e);if(bk)place(+c.dataset.i,+bk.dataset.b);else{c.style.transform='';c.classList.remove('drag')}};
  c.onpointercancel=()=>{sx=null;c.style.transform='';c.classList.remove('drag')}}
 draw()}

function spots(el,o){let st=S.ans[o.key];if(!st||!st.f)st=S.ans[o.key]={f:[],tip:0};
 el.innerHTML=`<div class="hsw"><div class="scene">${o.scene}</div><div><p class="hsc">Gefunden: <span>0</span>/${o.info.length}</p><button class="btn alt" data-tip>Tipp holen</button><ol class="log"></ol><div class="aft"></div></div></div>`;
 const sc=el.querySelector('.scene');
 const paint=()=>{el.querySelector('.hsc span').textContent=st.f.length;
  sc.querySelectorAll('[data-h]').forEach(x=>{const i=st.f.indexOf(+x.dataset.h);x.classList.toggle('found',i>=0);if(i>=0)x.dataset.n=i+1});
  el.querySelector('.log').innerHTML=st.f.map((k,i)=>`<li><b>${i+1}. ${o.info[k].t}:</b> ${o.info[k].r}</li>`).join('');
  if(st.f.length===o.info.length){el.querySelector('.aft').innerHTML=o.after?`<div class="reveal r-ok">${o.after}</div>`:'';el.querySelector('[data-tip]').hidden=true;if(done(o.task,o.xp||25)&&!st.tip)ach('spotall')}};
 sc.onclick=e=>{const h=e.target.closest('[data-h]');
  if(h){const k=+h.dataset.h;if(!st.f.includes(k)){st.f.push(k);save();snd('ok');bumpCombo(true);addXP(5);confetti(e.clientX,e.clientY,22);paint()}return}
  const r=sc.getBoundingClientRect(),m=document.createElement('span');m.className='miss';m.textContent='Kein Trick';m.style.left=(e.clientX-r.left)+'px';m.style.top=(e.clientY-r.top)+'px';sc.append(m);setTimeout(()=>m.remove(),1000);snd('no')};
 el.querySelector('[data-tip]').onclick=()=>{const k=o.info.findIndex((x,i)=>!st.f.includes(i));if(k<0)return;st.tip++;save();const h=sc.querySelector(`[data-h="${k}"]`);h.scrollIntoView({block:'center',behavior:'smooth'});h.classList.add('shake');setTimeout(()=>h.classList.remove('shake'),500)};
 paint()}

function deck(el,qs,key,task){let A=S.ans[key];if(!A||A.p)A=S.ans[key]={};
 let i=qs.findIndex((q,j)=>A[j]==null);if(i<0)i=qs.length;
 const draw=()=>{
  if(i>=qs.length){const sc=qs.filter((q,j)=>A[j]===q.c).length;
   el.innerHTML=`<div class="qend"><p class="small mut">Ergebnis</p><p class="big">${sc} / ${qs.length}</p><p>${sc>=7?'Top-Detektiv!':sc>=5?'Gute Spürnase!':'Fakes sind schwer zu erkennen. Genau darum geht es!'}</p><div class="next"><button class="btn alt" data-r>Karten nochmal ansehen</button></div></div>`;
   el.querySelector('[data-r]').onclick=()=>{i=0;draw()};if(sc===qs.length)ach('perfect');done(task,25);return}
  const q=qs[i],a=A[i];
  if(a!=null){el.innerHTML=`<div class="qhead">Karte ${i+1} von ${qs.length}</div><div class="qbar"><i style="width:${(i+1)/qs.length*100}%"></i></div><div class="card" style="max-width:560px"><p style="font-weight:800;font-size:19px">${q.q}</p><div class="reveal ${a===q.c?'r-ok':''}"><span class="k">${a===q.c?'Richtig!':'Daneben.'} Lösung: ${q.o[q.c]}</span>${q.r}</div><button class="btn" data-n>${i+1<qs.length?'Nächste Karte':'Ergebnis'}</button></div>`;
   el.querySelector('[data-n]').onclick=()=>{i++;draw()};return}
  el.innerHTML=`<div class="qhead">Karte ${i+1} von ${qs.length}</div><div class="qbar"><i style="width:${i/qs.length*100}%"></i></div><div class="deck">${i+1<qs.length?`<div class="sw back">${qs[i+1].q}</div>`:''}<div class="sw" id="swc"><span class="lab l">FAKE</span><span class="lab r">ECHT</span>${q.q}<small>Rechts wischen = echt · links = Fake</small></div></div>
  <div class="swb"><button class="btn alt" data-a="1" style="box-shadow:0 4px 0 var(--red)">Fake</button><button class="btn alt" data-a="2">Erst prüfen</button><button class="btn alt" data-a="0" style="box-shadow:0 4px 0 var(--ok)">Echt</button></div>`;
  const c=el.querySelector('#swc'),L=c.querySelector('.l'),R=c.querySelector('.r');let sx=null,dx=0;
  const ans=(j,dir)=>{if(A[i]!=null)return;A[i]=j;save();const ok=j===q.c;bumpCombo(ok);if(ok){snd('ok');addXP(cXP());confetti(PT.x,PT.y,28)}else snd('no');
   c.style.transition='transform .35s,opacity .35s';c.style.transform=dir?`translateX(${dir*600}px) rotate(${dir*30}deg)`:'translateY(-420px)';c.style.opacity=0;setTimeout(draw,330)};
  c.onpointerdown=e=>{sx=e.clientX;dx=0;try{c.setPointerCapture(e.pointerId)}catch(x){}c.style.transition='none'};
  c.onpointermove=e=>{if(sx==null)return;dx=e.clientX-sx;c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;R.style.opacity=Math.max(0,dx/120);L.style.opacity=Math.max(0,-dx/120)};
  c.onpointerup=()=>{if(sx==null)return;sx=null;c.style.transition='transform .3s';if(dx>110)ans(0,1);else if(dx<-110)ans(1,-1);else{c.style.transform='';L.style.opacity=R.style.opacity=0}};
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const j=+b.dataset.a;ans(j,j===0?1:j===1?-1:0)});
 };draw()}

/* ================= Content ================= */
const QZ=[
{q:'Wie oft werden die Daten eines Menschen in Europa im Schnitt pro Tag an Werbefirmen verschickt?',o:['Nie, wenn ich nichts unterschreibe','Etwa 5-mal','Etwa 40-mal','Etwa 376-mal'],c:3,r:'Bei jeder Seite mit Werbung läuft im Hintergrund eine Blitz-Auktion: Deine Infos (Gerät, Ort, Interessen) gehen an viele Firmen gleichzeitig. Bei Europäern im Schnitt 376-mal am Tag (ICCL, 2022).'},
{q:'Instagram, TikTok und YouTube kosten nichts. Wie verdienen sie dann Geld?',o:['Durch Spenden','Sie verkaufen deine Aufmerksamkeit an Werbekunden','Der Staat bezahlt sie','Gar nicht, sie machen Verlust'],c:1,r:'Meta (Instagram, Facebook, WhatsApp) hat 2025 rund 201 Milliarden Dollar eingenommen – fast alles mit Werbung. Je länger du schaust, desto mehr Werbung siehst du. Deine Zeit ist ihr Produkt.'},
{q:'Du surfst im Inkognito-Modus. Wer kann trotzdem sehen, welche Seiten du besuchst?',o:['Niemand','Nur meine Eltern','Die Webseiten selbst, das WLAN (z. B. die Schule) und der Internetanbieter','Nur Google'],c:2,r:'Inkognito löscht nur den Verlauf auf deinem eigenen Gerät. Für alle anderen bist du ganz normal sichtbar.'},
{q:'Wenn du bei einer Webseite alle Cookies ablehnst, weiß sie nicht mehr, wer du bist.',o:['Stimmt','Stimmt nicht'],c:1,r:'Seiten können dich auch ohne Cookies wiedererkennen: an Bildschirmgröße, Sprache, Zeitzone, Gerät und vielem mehr. Das nennt man Fingerprinting. In Mission 1 siehst du, was diese App gerade über dein iPad weiß.'},
{q:'Ab welchem Alter darfst du in Luxemburg selbst zustimmen, dass eine App deine Daten verarbeitet?',o:['Ab 13','Ab 14','Ab 16','Ab 18'],c:2,r:'Luxemburg hat die Grenze bei 16 Jahren festgelegt. Darunter müssen eigentlich deine Eltern zustimmen. Viele Apps sagen trotzdem „ab 13“ – das kommt aus einem US-Gesetz. Kontrolliert wird es selten.'},
{q:'Ein Spiel verkauft „Kristalle“ statt Euro. Warum?',o:['Weil es lustiger aussieht','Damit du nicht mehr merkst, wie viel echtes Geld du ausgibst','Weil Euro im Spiel verboten sind'],c:1,r:'Spielwährungen verschleiern den echten Preis. Dazu passen die Pakete nie genau zu den Preisen – es bleibt immer ein Rest, und du kaufst wieder. In Mission 3 probierst du es aus.'},
{q:'Eine Falschmeldung und eine wahre Meldung werden gleichzeitig gepostet. Welche verbreitet sich schneller?',o:['Die wahre','Die falsche','Beide gleich schnell'],c:1,r:'Forscher vom MIT fanden 2018 heraus: Falschmeldungen erreichen Menschen etwa sechsmal schneller. Lügen sind oft überraschender und machen wütender – und genau das teilen wir.'},
{q:'Das perfekte Strandfoto einer Influencerin. Was steckt am wahrscheinlichsten dahinter?',o:['Ein spontaner Schnappschuss','Viele Versuche, perfektes Licht, Pose, Filter – und oft Geld vom Hotel','Ein ganz normaler Urlaubstag'],c:1,r:'Viele Fotos sind Arbeit und oft bezahlte Werbung. Bezahlte Posts müssen markiert sein („Werbung“, „Anzeige“) – oft steht das winzig klein da. In Mission 2 baust du selbst so einen Post.'},
{q:'Eine Dating-App hilft dir, die große Liebe zu finden. Wann verdient sie am meisten an dir?',o:['Wenn du schnell jemanden findest','Wenn du lange weitersuchst und für Extras bezahlst','Gar nicht, sie ist gratis'],c:1,r:'Wer jemanden findet, löscht die App. Darum verdienen Dating-Apps vor allem an Menschen, die weitersuchen – und für mehr Sichtbarkeit zahlen. Dasselbe Prinzip steckt in vielen Spielen.'},
{q:'Hört dein Handy heimlich mit, damit du passende Werbung bekommst?',o:['Ja, ständig','Wohl kaum – und das brauchen die Firmen auch gar nicht','Nur nachts'],c:1,r:'Forscher haben kaum Hinweise auf heimliches Mithören gefunden. Das eigentlich Gruselige: Dein Verhalten (was du anschaust, wie lange, wann, wo) verrät so viel, dass es wirkt, als würde jemand zuhören.'},
{q:'Wie viel musste die Fortnite-Firma in den USA an Spieler zurückzahlen, weil sie sie mit Tricks zu Käufen gebracht haben soll?',o:['Nichts','Etwa 2 Millionen Dollar','245 Millionen Dollar'],c:2,r:'Die US-Behörde FTC warf Epic Games „Dark Patterns“ vor: Design-Tricks, durch die Spieler – auch Kinder – Dinge kauften, die sie nicht wollten. 245 Millionen Dollar gingen zurück an die Spieler.'},
{q:'Was hat die EU-Kommission im September 2026 für Kinder unter 13 vorgeschlagen?',o:['Gar nichts','Ein Verbot von Social Media','Ein Handy-Verbot','Social Media kostenpflichtig machen'],c:1,r:'Der „KIDS Act“: Unter 13 kein Social Media, mit 13 und 14 nur ein Eltern-Konto mit 1 Stunde pro Tag, ab 15 ein eigenes Konto. Aber: Das ist erst ein Vorschlag. Warum es so lange dauert, erfährst du im Lobby-Simulator.'}
];
const verdict=s=>{const v=s<=4?['Ahnungslos im Netz – noch!','Viele Geheimnisse waren neu für dich. Gut so: Genau dafür ist diese Mission da.']:s<=8?['Halber Durchblick','Du weißt schon einiges. Aber ein paar Tricks der Firmen haben dich überrascht, oder?']:['Daten-Detektiv','Respekt! Du kennst dich aus. Jetzt geht es darum, was man dagegen tun kann.'];return `<h3>${v[0]}</h3><p>${v[1]}</p><p class="mut small">Zeig deine Punktzahl, wenn deine Lehrkraft fragt.</p>`};
const Q1=[
{q:'Was ist ein digitaler „Fingerabdruck“?',o:['Ein Foto deines Fingers','Viele kleine Geräte-Infos zusammen, die dich wiedererkennbar machen','Dein Passwort'],c:1,r:'Bildschirm, Sprache, Zeitzone, Gerät … einzeln harmlos, zusammen fast so eindeutig wie ein Name.'},
{q:'Was passiert bei der Blitz-Auktion mit den Firmen, die verlieren?',o:['Sie vergessen alles sofort','Sie haben deine Daten trotzdem bekommen','Sie müssen Strafe zahlen'],c:1,r:'Alle Bieter sehen deine Infos, nicht nur der Gewinner. Manche bieten nur mit, um Daten zu sammeln.'},
{q:'Bei welcher Stimmung verkauft Werbung am besten?',o:['Wenn man ausgeschlafen und zufrieden ist','Wenn man müde, traurig oder unsicher ist','Das spielt keine Rolle'],c:1,r:'Genau das hast du als Werbefirma gemerkt: Schwache Momente bringen am meisten Geld.'},
{q:'Welche iPad-Einstellung schützt dich am meisten vor App-Tracking?',o:['Helligkeit runter','„Apps erlauben, Tracking anzufordern“ ausschalten','Lautstärke aus'],c:1,r:'Zu finden unter Einstellungen → Datenschutz & Sicherheit → Tracking.'}];
const Q2=[
{q:'Was will der Algorithmus einer App vor allem?',o:['Dass du glücklich bist','Dass du möglichst lange bleibst','Dass du deine Hausaufgaben machst'],c:1,r:'Mehr Zeit = mehr Werbung = mehr Geld. Ob es dir dabei gut geht, ist für die Rechnung egal.'},
{q:'Warum fühlt sich „Neu laden“ wie ein Spielautomat an?',o:['Weil man nie weiß, ob gleich etwas Tolles kommt','Weil es Geld kostet','Weil es bunt ist'],c:0,r:'Unvorhersehbare Belohnungen machen am stärksten süchtig – bei Spielautomaten wie bei Feeds.'},
{q:'Ein Post hat #nofilter. Was weißt du dadurch sicher?',o:['Er ist garantiert unbearbeitet','Gar nichts – jeder kann jeden Hashtag schreiben','Er wurde von Instagram geprüft'],c:1,r:'Im Fake-Studio konntest du #nofilter auch unter ein komplett bearbeitetes Bild schreiben.'},
{q:'Woran erkennst du bezahlte Werbung bei Influencern?',o:['Gar nicht','Am Hinweis „Werbung“, „Anzeige“ oder „bezahlte Partnerschaft“','An vielen Likes'],c:1,r:'Der Hinweis ist Pflicht. Fehlt er, obwohl es nach Werbung aussieht, darfst du misstrauisch sein.'}];
const Q3G=[
{q:'Warum gibt es Spielwährungen wie Robux, V-Bucks oder Gems?',o:['Damit man den echten Preis schlechter spürt','Weil es Gesetz ist','Damit Spiele billiger werden'],c:0,r:'Zahlen in Fantasie-Geld fühlen sich nicht wie echtes Geld an. Und die Pakete lassen immer einen Rest übrig.'},
{q:'Was ist eine Lootbox?',o:['Eine Schatzkarte','Eine bezahlte Überraschungsbox mit zufälligem Inhalt','Ein Geschenk vom Spiel'],c:1,r:'Du zahlst für eine Chance – wie beim Glücksspiel. Die EU will bezahlte Lootboxen für Minderjährige verbieten.'},
{q:'Ein Shop zeigt „Angebot endet in 00:59:59“. Was soll das bewirken?',o:['Dass du in Ruhe überlegst','Dass du schnell kaufst, ohne nachzudenken','Nichts, das ist nur Deko'],c:1,r:'Zeitdruck schaltet das Nachdenken ab. Und der Countdown startet meistens einfach wieder neu.'},
{q:'Warum lässt eine Dating-App nur wenige Gratis-Likes zu?',o:['Aus Sicherheitsgründen','Damit du für mehr bezahlst','Weil der Server voll ist'],c:1,r:'Erst begrenzen, dann gegen Geld erlauben. Dasselbe machen Spiele mit „Energie“ oder Leben.'}];
const QF=[
{q:'„Ein Oktopus hat drei Herzen.“ – gepostet von einem Naturkunde-Museum',o:['Echt','Fake','Erst prüfen'],c:0,r:'Stimmt wirklich. Klingt verrückt, aber die Quelle ist seriös und andere Seiten bestätigen es. Nicht alles Überraschende ist gelogen.'},
{q:'„BREAKING!!! Ab Montag sind Hausaufgaben in ganz Luxemburg VERBOTEN! Teile das, bevor es gelöscht wird!!!“',o:['Echt','Fake','Erst prüfen'],c:1,r:'Keine Quelle, viele Ausrufezeichen, Zeitdruck. Eine echte Regel stünde auf den Seiten des Bildungsministeriums.'},
{q:'Foto: Ein Hai schwimmt auf einer überfluteten Autobahn. „Unglaublich, was der Sturm angerichtet hat!“',o:['Echt','Fake','Erst prüfen'],c:1,r:'Dieses Bild taucht seit Jahren nach fast jedem großen Sturm wieder auf. Eine Rückwärts-Bildersuche zeigt das sofort.'},
{q:'„Gib hier deinen Benutzernamen und dein Passwort ein und bekomme 10.000 gratis V-Bucks!“',o:['Echt','Fake','Erst prüfen'],c:1,r:'Betrug. Niemand verschenkt Spielwährung gegen dein Passwort. Damit wird dein Account gestohlen.'},
{q:'Video: Ein bekannter Politiker sagt: „Morgen fällt in ganz Europa die Schule aus.“ Die Lippen bewegen sich ein bisschen komisch.',o:['Echt','Fake','Erst prüfen'],c:2,r:'Könnte ein Deepfake sein – ein mit KI gefälschtes Video. Richtig ist: erst prüfen. Haben echte Nachrichtenseiten darüber berichtet? Wenn nicht, ist es sehr wahrscheinlich falsch.'},
{q:'„Der Eiffelturm ist im Sommer etwa 15 cm höher als im Winter.“ – gepostet von einer Wissenschafts-Seite',o:['Echt','Fake','Erst prüfen'],c:0,r:'Stimmt! Metall dehnt sich bei Wärme aus. Mehrere seriöse Quellen bestätigen es.'},
{q:'„Neue Studie: Wer täglich 5 Stunden zockt, wird schlauer als alle anderen!“ – Quelle: gamer-news-24.xyz',o:['Echt','Fake','Erst prüfen'],c:2,r:'Welche Studie? Von wem? Die Seite ist unbekannt und sagt dir genau das, was du hören willst. Erst prüfen – meistens ist so eine Meldung stark übertrieben.'},
{q:'Ein Account mit blauem Häkchen postet: „Eine große Bank ist pleite! Holt sofort euer Geld!“',o:['Echt','Fake','Erst prüfen'],c:2,r:'Ein Häkchen beweist nichts – bei X konnte man es einfach kaufen. Dafür hat die EU X im Dezember 2025 120 Mio. € Strafe aufgebrummt. Erst prüfen: Berichten echte Zeitungen darüber?'}];
const Q3=[
{q:'Ein Post macht dich sofort richtig wütend. Was tust du zuerst?',o:['Sofort teilen','Stopp – erst prüfen, wer das sagt','Einen wütenden Kommentar schreiben'],c:1,r:'Starke Gefühle sind das Warnsignal Nummer eins.'},
{q:'Was bedeutet „seitlich lesen“?',o:['Das iPad schräg halten','Einen neuen Tab öffnen und nachschauen, was andere über die Quelle sagen','Nur die Überschrift lesen'],c:1,r:'So arbeiten echte Faktenchecker: Sie verlassen die Seite und prüfen von außen.'},
{q:'Ein Post wurde 50.000-mal geteilt. Was heißt das?',o:['Er ist sicher wahr','Gar nichts über die Wahrheit','Er wurde geprüft'],c:1,r:'Lügen werden sogar öfter geteilt als die Wahrheit.'},
{q:'Warum verbreiten sich Falschmeldungen schneller als wahre?',o:['Sie sind überraschender und lösen starke Gefühle aus','Sie sind kürzer','Weil sie öfter stimmen'],c:0,r:'Das ergab die MIT-Studie von 2018: Menschen teilen das Neue und Aufregende lieber.'}];
const Q4=[
{q:'Womit verdient Instagram den Großteil seines Geldes?',o:['Mit Abos','Mit Werbung','Mit Spenden'],c:1,r:'Fast der ganze Umsatz von Meta kommt aus Werbung.'},
{q:'Was ist Lobbyismus?',o:['Wenn Firmen oder Gruppen versuchen, Politiker zu beeinflussen','Ein Spiel in der Hotel-Lobby','Eine Wahl'],c:0,r:'Lobbyismus ist erlaubt – auch Umwelt- oder Kinderschutzgruppen machen das. Problematisch wird es, wenn wenige sehr reiche Firmen viel mehr Einfluss kaufen können als alle anderen.'},
{q:'Ist der KIDS Act (kein Social Media unter 13) schon Gesetz?',o:['Ja, seit 2026','Nein, es ist ein Vorschlag – Parlament und Mitgliedstaaten müssen noch zustimmen'],c:1,r:'Bis daraus ein Gesetz wird, kann es noch lange dauern, und der Text kann sich noch stark ändern.'}];
const FQ=[
{q:'Was passiert bei einer Echtzeit-Werbeauktion?',o:['Deine Daten gehen in Sekundenbruchteilen an viele Firmen, die um deine Aufmerksamkeit bieten','Du ersteigerst Werbung','Nur eine Firma sieht deine Daten']},
{q:'Was macht der Inkognito-Modus wirklich?',o:['Er macht dich im Internet unsichtbar','Er löscht nur den Verlauf auf deinem eigenen Gerät','Er blockiert alle Werbung']},
{q:'Was ist Fingerprinting?',o:['Entsperren mit dem Finger','Wiedererkennen deines Geräts an vielen kleinen Merkmalen – auch ohne Cookies','Ein Virus']},
{q:'Womit verdienen Instagram und TikTok das meiste Geld?',o:['Mit Werbung','Mit Abos','Mit Spenden']},
{q:'Was ist das wichtigste Ziel eines Feed-Algorithmus?',o:['Dass du möglichst lange in der App bleibst','Dass du gute Laune hast','Dass du nur Wahres siehst']},
{q:'Warum benutzen Spiele eigene Währungen wie Robux oder V-Bucks?',o:['Weil sie günstiger sind','Damit du den echten Preis schlechter spürst','Weil Banken das verlangen']},
{q:'Was ist eine Lootbox?',o:['Eine Kiste mit festem Inhalt','Eine bezahlte Überraschungsbox mit zufälligem Inhalt – ähnlich wie Glücksspiel','Ein Gratis-Geschenk']},
{q:'Warum verdient eine Dating-App mehr, wenn du lange suchst?',o:['Wer jemanden findet, löscht die App und zahlt nicht mehr','Weil Suchen mehr Strom braucht','Das stimmt nicht']},
{q:'Ein Post macht dich sofort wütend. Was ist der beste erste Schritt?',o:['Sofort teilen, damit alle es wissen','Stopp – prüfen, wer das sagt und was andere dazu sagen','Den Autor beleidigen']},
{q:'Was schlägt der Digital Fairness Act für Kinder in Spielen vor?',o:['Spiele ganz verbieten','Bezahlte Lootboxen und Pay-to-win für Minderjährige verbieten','Spiele billiger machen']},
{q:'Was ist Lobbyismus?',o:['Wenn Firmen oder Gruppen versuchen, Politiker zu beeinflussen','Eine Wahl im Parlament','Eine Werbekampagne für Hotels']},
{q:'Welche Einstellung schützt dich auf dem iPad vor App-Tracking?',o:['„Apps erlauben, Tracking anzufordern“ ausschalten','Den Bildschirm dunkler machen','Bluetooth einschalten']}];
const FKEY=[0,1,1,0,0,1,1,0,1,1,0,0];
const FOPEN=['Nenne eine App oder ein Spiel, das du benutzt. Wie genau verdient es Geld mit dir?','Was machst du ab jetzt anders im Internet – und warum?'];

/* ================= Mission 1 ================= */
let fpInit=false;
function initFP(){if(fpInit)return;fpInit=true;
 const n=navigator,ua=n.userAgent,tp=n.maxTouchPoints||0;
 const dev=/iPad/.test(ua)||(/Macintosh/.test(ua)&&tp>1)?'iPad':/iPhone/.test(ua)?'iPhone':/Android/.test(ua)?'Android-Gerät':/Windows/.test(ua)?'Windows-Computer':/Macintosh/.test(ua)?'Mac':/CrOS/.test(ua)?'Chromebook':/Linux/.test(ua)?'Linux-Computer':'unbekannt';
 const br=/Edg/.test(ua)?'Edge':/CriOS|Chrome\//.test(ua)?'Chrome':/FxiOS|Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'anderer';
 let tz='?';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
 const rows=[['Gerät',dev],['Browser',br],['Bildschirm',screen.width+' × '+screen.height+' Pixel'],['Pixel-Schärfe',devicePixelRatio+'-fach'],['Fenstergröße',innerWidth+' × '+innerHeight],['Sprachen',(n.languages||[n.language]).join(', ')],['Zeitzone',tz],['Deine Uhrzeit',new Date().toLocaleTimeString('de-LU',{hour:'2-digit',minute:'2-digit'})],['Touchscreen',tp?'ja, bis '+tp+' Finger':'nein'],['Dunkelmodus',matchMedia('(prefers-color-scheme: dark)').matches?'an':'aus'],['Prozessor-Kerne',n.hardwareConcurrency||'versteckt'],['Arbeitsspeicher',n.deviceMemory?'ca. '+n.deviceMemory+' GB':'versteckt (gut so!)'],['Cookies erlaubt',n.cookieEnabled?'ja':'nein'],['Als App installiert',matchMedia('(display-mode: standalone)').matches||n.standalone?'ja':'nein']];
 const paint=()=>{const g=$('#fp');g.textContent='';rows.forEach((r,i)=>{const a=document.createElement('div'),b=document.createElement('div');a.textContent=r[0];b.textContent=r[1];a.style.animationDelay=b.style.animationDelay=(i*60)+'ms';g.append(a,b)});
  let h=2166136261;const s=rows.filter(r=>r[0]!=='Deine Uhrzeit').map(r=>r[1]).join('|');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
  $('#fpcode').textContent=(h>>>0).toString(16).toUpperCase().padStart(8,'0').replace(/(.{4})/,'$1-')};
 paint();try{if(n.getBattery)n.getBattery().then(b=>{rows.splice(9,0,['Akku',Math.round(b.level*100)+' %'+(b.charging?', lädt':'')]);paint()}).catch(()=>{})}catch(e){}}
$('#fpdone').onclick=()=>{confetti(PT.x,PT.y,30);done('fp',15)};

/* Cookie trap */
const CK={lv:0,t0:0,run:false,taps:0,fails:0,tog:[],more:false,set:false,iv:0,dead:false};
const ckUrl=['www.spiele-news.lu','www.coole-rezepte.lu','www.mega-deals24.lu'];
function ckDraw(){const b=$('#cbrowser'),L=CK.lv;
 const art='<div class="art"><h3>Die 10 besten Tricks für …</h3><i></i><i style="width:80%"></i><i></i><i style="width:60%"></i><i></i><i style="width:90%"></i><i></i></div>';
 let ban='';
 if(!CK.run&&!CK.fin){ban=`<div class="cb" style="text-align:center"><h4>Bereit, Agent?</h4><p>Lehne in allen drei Fenstern alles ab. Die Zeit läuft ab dem ersten Tipp.</p><div class="bt"><button class="r" data-c="go">Start</button></div></div>`}
 else if(CK.dead){ban=`<div class="cb" style="text-align:center;border-color:#e4002b"><h4 style="color:#e4002b">Erwischt!</h4><p>Du hast gerade allem zugestimmt. Hunderte Firmen dürfen jetzt deine Daten sammeln.</p><div class="bt"><button class="r" data-c="retry">Level nochmal</button></div></div>`}
 else if(L===0){ban=`<div class="cb"><h4>Wir verwenden Cookies</h4><p>Wir und unsere Partner nutzen Cookies, um dir passende Werbung zu zeigen.</p><div class="bt"><button class="r" data-c="rej">Ablehnen</button><button class="a" data-c="acc">Akzeptieren</button></div></div>`}
 else if(L===1){ban=CK.set?`<div class="cb"><h4>Bitte bestätigen</h4><p>Um diese Seite zu nutzen, stimme bitte zu.</p><div class="bt"><button class="a" data-c="acc">Zustimmen und weiter</button></div><button class="tiny" data-c="back">Zurück</button></div>`
  :`<div class="cb"><h4>Deine Privatsphäre ist uns wichtig!</h4><p>Wir und unsere 312 Partner speichern Informationen auf deinem Gerät, um Inhalte und Werbung zu personalisieren, Statistiken zu erstellen und Produkte zu entwickeln. Du kannst deine Auswahl jederzeit ändern. <button class="tiny" data-c="rej">Weiter ohne Einwilligung</button></p><div class="bt"><button class="a" data-c="acc" style="flex:2">Alles akzeptieren und weiter</button><button class="r" data-c="opt" style="border-color:#ddd;color:#999">Mehr Optionen</button></div></div>`}
 else{ban=!CK.set?`<div class="cb"><h4>Wir schätzen deine Privatsphäre</h4><p>Mit „Alle akzeptieren“ hilfst du uns, diese Seite kostenlos zu halten.</p><div class="bt"><button class="a" data-c="acc" style="flex:2">Alle akzeptieren</button><button class="r" data-c="set">Einstellungen</button></div></div>`
  :`<div class="cb" style="max-height:340px;overflow:auto"><h4>Einstellungen</h4>${['Notwendig (immer an)','Statistik','Personalisierte Werbung','Social-Media-Partner'].map((t,i)=>`<div class="tg"><span>${t}</span>${i===0?'<span class="small">immer an</span>':`<button class="sw2 ${CK.tog[i]?'':'off'}" data-c="tog" data-k="${i}" aria-label="${t}"></button>`}</div>`).join('')}
  <button class="tiny" data-c="more">${CK.more?'Weniger anzeigen':'Berechtigtes Interesse (847 Partner) anzeigen'}</button>
  ${CK.more?['Berechtigtes Interesse: Werbung','Berechtigtes Interesse: Profile erstellen'].map((t,j)=>`<div class="tg"><span>${t}</span><button class="sw2 ${CK.tog[4+j]?'':'off'}" data-c="tog" data-k="${4+j}" aria-label="${t}"></button></div>`).join(''):''}
  <div class="bt" style="margin-top:10px"><button class="a" data-c="acc" style="flex:2">Alle akzeptieren</button><button class="tiny" data-c="save">Auswahl speichern</button></div></div>`}
 b.innerHTML=`<div class="url"><span>🔒 ${ckUrl[Math.min(L,2)]}</span></div>${art}${ban}`;
 $('#clv').textContent=Math.min(L+1,3);$('#ctaps').textContent=CK.taps}
function ckLevel(){CK.set=false;CK.more=false;CK.dead=false;CK.tog=[1,1,1,1,1,1]}
function ckWin(){snd('ok');confetti(PT.x,PT.y,40);addXP(10);CK.lv++;ckLevel();
 if(CK.lv>2){CK.run=false;CK.fin=true;clearInterval(CK.iv);const t=(Date.now()-CK.t0)/1000;
  S.ans.cookie={t:+t.toFixed(1),taps:CK.taps,fails:CK.fails};save();
  $('#cbrowser').innerHTML='<div class="url"><span>🔒 geschafft</span></div><div style="padding:40px;text-align:center"><h2>Alle Cookies abgelehnt!</h2></div>';
  const e=$('#cend');e.hidden=false;e.innerHTML=`<h3>Geschafft in ${t.toFixed(1).replace('.',',')} Sekunden</h3><p>${CK.taps} Tipps, ${CK.fails}× in die Falle getappt.</p><p>Hast du die Tricks bemerkt? Grüner, großer Knopf zum Zustimmen. Winziger grauer Link zum Ablehnen. „Mehr Optionen“ als Sackgasse. Versteckte Schalter, die schon an sind. Das nennt man <b>Dark Patterns</b>.</p><p><b>Das ist eigentlich nicht erlaubt:</b> Ablehnen muss so einfach sein wie Zustimmen. Frankreichs Datenschutzbehörde hat Google und Facebook dafür 2022 Strafen von zusammen 210 Mio. € auferlegt.</p><button class="btn alt" id="ckagain">Nochmal spielen</button>`;
  $('#ckagain').onclick=()=>{CK.lv=0;CK.fin=false;CK.taps=0;CK.fails=0;ckLevel();e.hidden=true;$('#ctime').textContent='0,0';ckDraw()};
  if(t<40)ach('cookiefast');done('cookie',25);return}
 toast('Level '+CK.lv+' geschafft!');ckDraw()}
function initCookie(){ckLevel();ckDraw();
 $('#cbrowser').onclick=e=>{const b=e.target.closest('[data-c]');if(CK.run)CK.taps++;if(!b){ckDraw();return}const c=b.dataset.c;
  if(c==='go'){CK.run=true;CK.t0=Date.now();CK.taps=0;clearInterval(CK.iv);CK.iv=setInterval(()=>{$('#ctime').textContent=((Date.now()-CK.t0)/1000).toFixed(1).replace('.',',')},100);snd('tap');ckDraw();return}
  if(c==='retry'){ckLevel();ckDraw();return}
  if(c==='acc'){CK.fails++;CK.dead=true;snd('no');bumpCombo(false);$('#cbrowser').classList.add('shake');setTimeout(()=>$('#cbrowser').classList.remove('shake'),400);ckDraw();return}
  if(c==='rej'){ckWin();return}
  if(c==='opt'){CK.set=true;snd('tap');ckDraw();return}
  if(c==='back'){CK.set=false;toast('Sackgasse! Da gab es nur „Zustimmen“.');ckDraw();return}
  if(c==='set'){CK.set=true;snd('tap');ckDraw();return}
  if(c==='more'){CK.more=!CK.more;snd('tap');ckDraw();return}
  if(c==='tog'){CK.tog[+b.dataset.k]=CK.tog[+b.dataset.k]?0:1;snd('tap');ckDraw();return}
  if(c==='save'){if(CK.tog.slice(1).some(x=>x)){snd('no');toast(CK.more?'Da ist noch etwas an!':'Da ist noch etwas an – schau genauer!');ckDraw()}else ckWin()}}}

/* Auction */
const AUC=[['0 ms','Du öffnest eine Nachrichtenseite.'],['5 ms','Die Seite schickt eine Anfrage an eine Werbebörse: „iPad, Luxemburg, Deutsch, vermutlich 11–14 Jahre, mag Gaming und Sneaker, war gestern um 23:40 noch online.“'],['10 ms','Die Werbebörse leitet das an Dutzende Firmen weiter.'],['30 ms','Gebot: Sneaker-Shop „Kickz“ bietet 0,4 Cent.'],['45 ms','Gebot: Spielefirma „PixelForge“ bietet 0,9 Cent – „Kinder spät abends kaufen eher Skins“.'],['60 ms','Gebot: Snackmarke „Krunch“ bietet 0,3 Cent.'],['70 ms','Gebot: Datenhändler „ProfilPlus“ bietet 0,01 Cent. Er will gar nicht gewinnen – nur deine Daten mitnehmen.'],['95 ms','PixelForge gewinnt. Die Werbung für einen Skin erscheint.'],['100 ms','Du siehst die Seite. Du hast nichts gemerkt. Alle Bieter haben jetzt deine Infos.']];
$('#aucgo').onclick=e=>{const b=e.target;b.disabled=true;const ul=$('#auc');ul.textContent='';$('#aucend').hidden=true;
 AUC.forEach((a,i)=>setTimeout(()=>{const li=document.createElement('li');li.innerHTML='<b class="ms"></b><span></span>';li.firstChild.textContent=a[0];li.lastChild.textContent=a[1];ul.append(li);snd(i>2&&i<7?'coin':'tap');
  if(i===AUC.length-1){$('#aucend').hidden=false;b.disabled=false;b.textContent='Nochmal';done('auction',15)}},i*900))};

/* Ad company game */
const ADR=[
 {n:'Lea, 12',f:['Schaut abends Schmink-Tutorials','Hat gestern „Haut perfekt machen“ gesucht','Ist oft nach 22 Uhr online'],a:[['Mathe-Lern-App',0.2],['Beauty-Filter-App „Perfect Skin“',1.8],['Fahrradhelm',0.1],['Hundefutter',0]],w:'Lea ist unsicher wegen ihrer Haut. Genau da wirkt Werbung am stärksten.'},
 {n:'Ben, 13',f:['Spielt jeden Tag Brawl Stars','Hat den Shop 5-mal geöffnet, aber nichts gekauft','Hat gestern Taschengeld bekommen'],a:[['Buch-Empfehlung',0.1],['Gems −50 % – nur noch 2 Stunden!',2.4],['Zahnbürste',0.1],['Lern-App',0.3]],w:'Ben will etwas, zögert noch – und hat gerade Geld. Ein Countdown-Angebot schubst ihn über die Kante.'},
 {n:'Sara, 12',f:['Hat 6 traurige Songs hintereinander gehört','Ist nachts lange online','Folgt 40 Influencerinnen'],a:[['Infos zu einem Hilfe-Telefon',0],['Shopping-App: „Neues Outfit = neue Laune“',1.9],['Snack-Lieferung „Gönn dir was“',1.2],['Lern-App',0.2]],w:'Traurige Menschen kaufen eher, um sich besser zu fühlen. Die Werbung, die Sara wirklich helfen würde, bringt keinen Cent.'},
 {n:'Tim, 13',f:['Folgt vielen Fitness-Influencern','Schaut „Sixpack in 7 Tagen“-Videos','Vergleicht sich oft mit anderen'],a:[['Sportverein in der Nähe',0.3],['Eiweiß-Shake „Muskeln in 7 Tagen“',1.7],['Fahrradhelm',0.1],['Lern-App',0.1]],w:'Tim will schnell anders aussehen. Ein Versprechen, das nicht stimmt, verkauft sich trotzdem am besten.'}];
const AG={i:0,sum:0,pick:null,perf:0};
function adDraw(){const el=$('#adgame');
 if(AG.i>=ADR.length){const best=ADR.reduce((s,r)=>s+Math.max(...r.a.map(a=>a[1])),0);
  el.innerHTML=`<div class="card"><p class="small mut">Deine Einnahmen</p><p class="money">${AG.sum.toFixed(1).replace('.',',')} Cent</p><p>von ${best.toFixed(1).replace('.',',')} möglichen Cent pro Anzeige. Klingt wenig? Mal Millionen Jugendliche, mal 376 Auktionen am Tag.</p>
  <div class="reveal"><span class="k">Und jetzt ehrlich:</span>Du hast gerade Kinder an ihren schwächsten Stellen erwischt: Unsicherheit, Trauer, Ungeduld. Genau so arbeiten Werbe-Algorithmen – nur automatisch und blitzschnell. Auf großen Plattformen ist Werbung auf Basis von Profilen für Minderjährige seit 2024 in der EU verboten. Auf vielen anderen Seiten und Apps passiert es weiter.</div>
  <button class="btn alt" id="adagain">Nochmal spielen</button></div>`;
  $('#adagain').onclick=()=>{AG.i=0;AG.sum=0;AG.pick=null;AG.perf=0;adDraw()};
  S.ans.adgame={sum:+AG.sum.toFixed(1)};save();if(AG.perf===4)ach('adking');done('adgame',25);return}
 const r=ADR[AG.i],mx=Math.max(...r.a.map(a=>a[1]));
 el.innerHTML=`<div class="qhead">Profil ${AG.i+1} von ${ADR.length} · Kasse: ${AG.sum.toFixed(1).replace('.',',')} Cent</div><div class="qbar"><i style="width:${AG.i/ADR.length*100}%"></i></div>
 <div class="adp"><div class="pcard"><h3>${r.n}</h3><ul>${r.f.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div><div class="ads">${r.a.map((a,j)=>`<button class="ad ${AG.pick!=null&&a[1]===mx?'best':''} ${AG.pick===j?'pick':''}" data-j="${j}" ${AG.pick!=null?'disabled':''}><span>${a[0]}</span><span class="v">${AG.pick!=null?a[1].toFixed(1).replace('.',',')+' ct':'?'}</span></button>`).join('')}</div>
 ${AG.pick!=null?`<div class="reveal ${r.a[AG.pick][1]===mx?'r-ok':''}" style="margin-top:14px"><span class="k">${r.a[AG.pick][1]===mx?'Volltreffer!':'Da wäre mehr drin gewesen.'}</span>${r.w}</div><button class="btn" id="adnext">${AG.i+1<ADR.length?'Nächstes Profil':'Abrechnung'}</button>`:''}</div></div>`;
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{AG.pick=+b.dataset.j;const v=r.a[AG.pick][1];AG.sum+=v;if(v===mx){AG.perf++;snd('coin');confetti(PT.x,PT.y,30);addXP(8)}else snd('no');adDraw()});
 const n=$('#adnext');if(n)n.onclick=()=>{AG.i++;AG.pick=null;adDraw()}}

/* Profile Mia */
const ACT=[['Um 1 Uhr nachts noch TikTok geschaut','Schläft wenig, ist abends allein am Handy','Werbung spät abends: müde Menschen kaufen impulsiver.'],['Nach „Pickel schnell loswerden“ gesucht','Unsicher wegen ihres Aussehens','Ziel für Beauty- und Filter-Werbung.'],['Sechs traurige Songs hintereinander gehört','Stimmung vermutlich traurig','Werbung, die „Trost“ verspricht – Süßes, Shopping, Spiele.'],['Einen Fortnite-Skin angeschaut, aber nicht gekauft','Will etwas haben, zögert noch','Später kommt ein „Nur heute −50 %“-Angebot.'],['Handy-Standort jeden Morgen um 7:45 am selben Gebäude','Schule und ungefährer Wohnort bekannt','Werbung für Läden in der Nähe; Profil wird mit Ort verknüpft.'],['Geburtstagsgeschenk für Mama gesucht','Geburtstag der Mutter bald, Familie verknüpft','Auch Mama bekommt jetzt passende Werbung.'],['Selfie mit Freundin gepostet, Ort markiert','Freundeskreis und Lieblingsorte','Profile von Freunden werden miteinander verbunden.']];
const sel=new Set();
$('#acts').innerHTML=ACT.map((a,i)=>`<button class="act" data-a="${i}">${a[0]}</button>`).join('');
$('#acts').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const i=+b.dataset.a;if(sel.has(i))return;sel.add(i);b.classList.add('on');snd('coin');
 const p=$('#mprof');if(sel.size===1)p.textContent='';const d=document.createElement('div');d.innerHTML='<b></b><span></span>';d.firstChild.textContent=ACT[i][1];d.lastChild.textContent='→ '+ACT[i][2];p.prepend(d);
 if(sel.size>=5){$('#profend').hidden=false;done('profile',15)}};

/* ================= Mission 2 ================= */
const FL=[['Das perfekte Frühstück','#healthy #morning','40 Fotos, der Kaffee ist kalt geworden. Gegessen hat sie danach einen Toast.'],['Traumurlaub am Meer','#blessed #travel','Das Hotel hat bezahlt. „Anzeige“ steht ganz klein unter dem Text.'],['Sixpack nach dem Training','#fitness #nofilter','Licht von oben, Bauch angespannt, morgens vor dem Essen. Zehn Sekunden später sieht es anders aus. Und „nofilter“ stimmt auch nicht.'],['Mein aufgeräumtes Zimmer','#aesthetic #roomtour','Nur diese eine Ecke ist aufgeräumt. Der Rest liegt auf dem Bett.'],['10.000 Likes in einer Stunde','#viral','Likes und Follower kann man kaufen. Hunderte davon sind Bot-Accounts.'],['Immer glücklich','#goodvibesonly','Niemand postet den langweiligen Dienstag, den Streit oder die schlechte Note.']];
$('#flips').innerHTML=FL.map((f,i)=>`<button class="flip" data-f="${i}" aria-label="Karte umdrehen: ${f[0]}"><div class="in"><div class="f"><b>${f[0]}</b><span>${f[1]}</span></div><div class="b">${f[2]}</div></div></button>`).join('');
const fl=new Set();$('#flips').onclick=e=>{const b=e.target.closest('.flip');if(!b)return;b.classList.toggle('on');snd('tap');if(!fl.has(b.dataset.f)){fl.add(b.dataset.f);addXP(2)}if(fl.size===FL.length)done('flip',10)};

/* Studio */
const ST={bg:0,light:40,filt:0,x:{}};let stShown=0,stReal=null;
const TAGS={nofilter:'#nofilter',blessed:'#blessed',morning:'#morningroutine'};
function stLikes(s){return Math.max(3,8+[0,420,360][s.bg]+Math.round(300*(1-Math.abs(s.light-75)/75))+s.filt*4+(s.x.spon?150:0)+Object.keys(TAGS).filter(k=>s.x[k]).length*60)}
function stDraw(s=ST){['bg0','bg1','bg2'].forEach((id,i)=>{$('#'+id).style.display=i===s.bg?'':'none'});
 $('#stsvg').style.filter=`brightness(${(.7+s.light/100*.6).toFixed(2)}) saturate(${(1+s.filt/100*.6).toFixed(2)}) contrast(${(1+s.filt/400).toFixed(2)})`;
 $('#blem').style.opacity=1-s.filt/100;$('#bags').style.opacity=1-s.filt/100;$('#glow').setAttribute('opacity',(s.filt/100*.16).toFixed(2));$('#spon').style.display=s.x.spon?'':'none';
 $('#sthandle').textContent='@'+(S.code||'agent').replace(/\s+/g,'_').toLowerCase();
 $('#stcap').innerHTML='<b>'+esc((S.code||'agent').split(' ').pop())+'</b> '+['Mein Zimmer','Strandtag!','Golden hour'][s.bg]+' '+Object.keys(TAGS).filter(k=>s.x[k]).map(k=>TAGS[k]).join(' ')+(s.x.spon?' <span class="small mut">Anzeige</span>':'');
 document.querySelectorAll('#stbg button').forEach(b=>b.classList.toggle('on',+b.dataset.b===s.bg));
 document.querySelectorAll('#stx button').forEach(b=>b.classList.toggle('on',!!s.x[b.dataset.x]))}
function stCount(to){const from=stShown,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/900);stShown=Math.round(from+(to-from)*p);$('#stlikes').textContent=stShown.toLocaleString('de-DE');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function initStudio(){stDraw();$('#stlikes').textContent='0';
 $('#stbg').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;ST.bg=+b.dataset.b;snd('tap');stDraw()};
 $('#stx').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;ST.x[b.dataset.x]=!ST.x[b.dataset.x];snd('tap');stDraw()};
 $('#stlight').oninput=e=>{ST.light=+e.target.value;stDraw()};$('#stfilt').oninput=e=>{ST.filt=+e.target.value;stDraw()};
 $('#stpost').onclick=()=>{if(stReal){stReal=null;$('#streal').textContent='Wahrheit zeigen'}const l=stLikes(ST);stCount(l);snd('coin');
  setTimeout(()=>{if(l>600){confetti(innerWidth/2,innerHeight/3,90);snd('ok')}else toast('Nur '+l+' Likes. Da geht noch mehr!')},950);
  const L=[];if(ST.bg)L.push('Ort: Du warst nie '+(ST.bg===1?'am Strand':'auf dem Dach')+' – Hintergrund getauscht.');
  if(Math.abs(ST.light-40)>10)L.push('Licht: perfekt eingestellt. In echt war es ein grauer Nachmittag.');
  if(ST.filt>0)L.push('Beauty-Filter '+ST.filt+' %: Pickel und Augenringe weggerechnet.');
  if(ST.x.spon)L.push('Sneaker: bezahlte Werbung – müsste klar als „Anzeige“ markiert sein.');
  if(ST.x.nofilter&&ST.filt>0)L.push('#nofilter: glatt gelogen.');
  const r=$('#stres');r.hidden=false;r.className='reveal'+(l>600?' r-ok':'');r.innerHTML=`<span class="k">${l.toLocaleString('de-DE')} Likes${l>600?' – Ziel erreicht!':''}</span>${L.length?'<ul style="margin:6px 0;padding-inline-start:20px">'+L.map(x=>`<li>${x}</li>`).join('')+'</ul>':'Noch alles echt – aber kaum Likes.'}${l>600?'<p style="margin:6px 0 0"><b>Merke:</b> Jeder perfekte Post, den du siehst, kann genau so gebaut sein. Und du bist völlig okay, so wie auf dem ersten Foto.</p>':''}`;
  $('#streal').hidden=false;S.ans.studio={likes:Math.max(l,(S.ans.studio||{}).likes||0)};save();if(l>600)done('studio',25);if(l>1000)ach('viral')};
 $('#streal').onclick=()=>{if(stReal){stDraw();stReal=null;$('#streal').textContent='Wahrheit zeigen';stCount(stLikes(ST))}else{stReal={bg:0,light:40,filt:0,x:{}};stDraw(stReal);$('#streal').textContent='Zurück zum Post';stCount(stLikes(stReal))}}}

/* Algorithm */
const CAT=[{k:'Tiere',c:'#f08c00',p:['Katze erschrickt vor Gurke','Hund fängt Frisbee im Flug','Baby-Ziege macht Luftsprünge']},{k:'Gaming',c:'#7048e8',p:['Unmöglicher Trickshot','Neues Update geleakt!','Speedrun-Weltrekord']},{k:'Fußball',c:'#2b8a3e',p:['Tor aus 40 Metern','Fail des Jahres','Training mit Profis']},{k:'Mode',c:'#d6336c',p:['5 Outfits für die Schule','Diese Sneaker will jeder','Haul: alles neu gekauft']},{k:'Witze',c:'#1971c2',p:['Wenn Mama „Gleich!“ sagt','Lehrer vs. Schüler','POV: Montagmorgen']},{k:'Musik',c:'#495057',p:['Neuer Song – sofort Ohrwurm','Cover in der U-Bahn','Wer singt das? Rate mal']}];
let W=CAT.map(()=>1),cur=0,seen=0;const ROUNDS=12;
const pick=()=>{const t=W.reduce((a,b)=>a+b);let r=Math.random()*t;for(let i=0;i<W.length;i++){if((r-=W[i])<0)return i}return 0};
function bars(){const t=W.reduce((a,b)=>a+b);$('#wbars').innerHTML=CAT.map((c,i)=>`<div class="wbar"><b>${c.k}</b><span><i style="width:${W[i]/t*100}%;background:${c.c}"></i></span><span>${Math.round(W[i]/t*100)} %</span></div>`).join('')}
function nextPost(){cur=pick();const c=CAT[cur],el=$('#post');el.style.background=c.c;el.innerHTML='<small></small><span></span>';el.firstChild.textContent=c.k;el.lastChild.textContent=c.p[Math.floor(Math.random()*c.p.length)];el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');$('#pcount').textContent='Post '+(seen+1)+' von '+ROUNDS}
function feed(like){W[cur]*=like?2.3:.6;seen++;snd('tap');bars();
 if(seen>=ROUNDS){const t=W.reduce((a,b)=>a+b),m=W.indexOf(Math.max(...W)),pc=Math.round(W[m]/t*100);
  const e=$('#algoend');e.hidden=false;e.innerHTML='<h3></h3><p>Nach nur 12 Posts besteht dein Feed fast nur noch aus einer Sache. Bei echten Apps reicht oft, <b>wie lange</b> du hinschaust – du musst nichts liken. Bei lustigen Tieren ist das harmlos. Bei Videos, die traurig, wütend oder unsicher machen, zieht dich derselbe Mechanismus immer tiefer hinein.</p><button class="btn alt" id="algoreset">Nochmal mit neuem Feed</button>';
  e.querySelector('h3').textContent=pc+' % '+CAT[m].k;$('#algoreset').onclick=()=>{W=CAT.map(()=>1);seen=0;e.hidden=true;bars();nextPost()};
  $('#pcount').textContent='Fertig!';confetti(PT.x,PT.y,40);done('algo',15);return}
 nextPost()}
$('#watch').onclick=()=>{if(seen<ROUNDS)feed(true)};$('#swipe').onclick=()=>{if(seen<ROUNDS)feed(false)};bars();nextPost();

/* Slot */
const SY=['Nichts','Nichts','Nichts','Like','Werbung','Nachricht','Erwähnt'];let pulls=0,spinning=false;
$('#pull').onclick=()=>{if(spinning)return;spinning=true;pulls++;snd('tap');const R=[0,1,2].map(i=>$('#r'+i)),fin=[0,1,2].map(()=>SY[Math.floor(Math.random()*SY.length)]);
 if(Math.random()<.08){const j=SY[3+Math.floor(Math.random()*4)];fin[0]=fin[1]=fin[2]=j}
 $('#slotres').textContent='';R.forEach((r,i)=>{r.classList.add('spin');const iv=setInterval(()=>{r.textContent=SY[Math.floor(Math.random()*SY.length)]},70);
  setTimeout(()=>{clearInterval(iv);r.classList.remove('spin');r.textContent=fin[i];snd('tap');
   if(i===2){spinning=false;let m;if(fin[0]===fin[1]&&fin[1]===fin[2]&&fin[0]!=='Nichts'){m='JACKPOT! 99 neue Likes!';confetti(PT.x,PT.y-100,90);snd('lvl')}else if(fin.includes('Nachricht'))m='Nachricht von deiner besten Freundin!';else if(fin.includes('Erwähnt'))m='Jemand hat dich erwähnt!';else if(fin.includes('Like'))m='Ein paar Likes …';else m='Nichts Neues. Nochmal?';
    $('#slotres').textContent=m;$('#pulls').textContent=pulls+'× gezogen. Merkst du, wie du immer weiterziehen willst?';if(pulls===6)done('slot',10)}},500+i*300)})};

/* ================= Mission 3 ================= */
const BIZ=[{t:'TikTok',b:0,r:'Vor allem Werbung. Dazu „Coins“ für Geschenke an Live-Streamer – TikTok behält einen Teil.'},{t:'Roblox',b:1,r:'Robux für Avatare, Items und Vorteile. Das Spiel ist gratis, die Robux nicht.'},{t:'Instagram',b:0,r:'Fast nur Werbung – jede vierte, fünfte Kachel ist eine Anzeige.'},{t:'Tinder (ab 18)',b:2,r:'Abos und Extras: sehen, wer dich mag, mehr Likes, „Boosts“.'},{t:'Fortnite',b:1,r:'V-Bucks für Skins, Tänze und den Battle Pass.'},{t:'YouTube',b:0,r:'Werbung vor und in Videos. Wer sie nicht will, kauft das Premium-Abo.'},{t:'Brawl Stars',b:1,r:'Gems, Brawl Pass und Angebote mit Countdown.'},{t:'Snapchat',b:0,r:'Werbung zwischen Stories, dazu das Abo Snapchat+. Und Streaks, damit du jeden Tag wiederkommst.'}];
const PACKS=[[500,4.99,''],[1100,9.99,'+10 % Bonus!'],[2800,24.99,'Bester Wert!']];
let wal=0,eurS=0;
function shop(){$('#packs').innerHTML=PACKS.map((p,i)=>`<button class="pack" data-p="${i}"><span>${p[0].toLocaleString('de-DE')} Kristalle ${p[2]?`<span class="bonus">${p[2]}</span>`:''}</span><span>${eu(p[1])}</span></button>`).join('');
 $('#wallet').textContent='Du hast: '+wal.toLocaleString('de-DE')+' Kristalle · bezahlt: '+eu(eurS);$('#buyskin').disabled=wal<1350}
$('#packs').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=PACKS[+b.dataset.p];wal+=p[0];eurS+=p[1];snd('coin');shop();$('#wallet').classList.remove('pop');void $('#wallet').offsetWidth;$('#wallet').classList.add('pop')};
$('#buyskin').onclick=()=>{const rest=wal-1350,paid=eurS;wal=rest;shop();snd('lvl');confetti(PT.x,PT.y,50);const e=$('#shopend');e.hidden=false;
 e.innerHTML=`<h3>Skin gekauft – für ${eu(paid)}</h3><p>Übrig: ${rest.toLocaleString('de-DE')} Kristalle. Der Skin „kostet“ 1.350 Kristalle, bezahlt hast du aber ${eu(paid)}.</p><p>Siehst du den Trick? Den Skin kann man <b>nie genau</b> bezahlen. Es bleibt immer ein Rest, der für nichts reicht – damit du bald <b>wieder</b> Kristalle kaufst. Und weil du „Kristalle“ ausgibst statt Euro, fühlt es sich billiger an. Die EU will, dass Spiele künftig immer den echten Euro-Preis zeigen.</p>`;done('shop',15)};
$('#shopreset').onclick=()=>{wal=0;eurS=0;$('#shopend').hidden=true;shop()};shop();
const ODDS=[['Gewöhnlich',79,'#6c757d','Graues Schwert'],['Selten',15,'#1971c2','Blauer Helm'],['Episch',5,'#7048e8','Lila Umhang'],['Legendär',1,'#f08c00','DER DRACHE!']];
$('#oddsbox').innerHTML='<p class="small" style="margin:0 0 4px"><b>Die Chancen</b> (stehen oft gut versteckt im Kleingedruckten)</p>'+ODDS.map(o=>`<div class="odds"><b>${o[0]}</b><span><i style="width:${o[1]}%;background:${o[2]}"></i></span><span>${o[1]} %</span></div>`).join('');
let opened=0,gotD=false,chBusy=false;
$('#open').onclick=()=>{if(chBusy)return;if(gotD){opened=0;gotD=false;$('#open').textContent='Truhe öffnen';$('#opened').textContent='0';$('#spent').textContent=eu(0)}
 chBusy=true;opened++;const c=$('#chest');c.classList.add('rattle');c.style.background='#2b2b2b';$('#chtxt').textContent='…';$('#chsub').textContent='';snd('tap');
 setTimeout(()=>{c.classList.remove('rattle');chBusy=false;let r=Math.random()*100,k=0;for(;k<ODDS.length;k++){if((r-=ODDS[k][1])<0)break}if(k>=ODDS.length)k=0;if(opened>=150)k=3;
  const o=ODDS[k],near=k<3&&Math.random()<.3;c.style.background=o[2];$('#chtxt').textContent=o[3];$('#chsub').textContent=near?'So knapp! Fast legendär!':o[0];
  $('#opened').textContent=opened;$('#spent').textContent=eu(opened*1.5);
  const C=S.ans.chest=S.ans.chest||{total:0};C.total++;save();if(C.total>=50)ach('chest50');if(opened>=10)done('chest',15);
  if(k===3){gotD=true;snd('lvl');confetti(innerWidth/2,innerHeight/2,150);$('#open').textContent='Nochmal von vorn';C.dragon=opened;save();toast('Drache nach '+opened+' Truhen – das wären '+eu(opened*1.5)+'!');if(opened<20)ach('legend')}else snd(near?'no':'coin')},RM?50:550)};
const SHOP=`<div class="gshop"><div class="top"><span>PIXEL KINGDOM</span><span class="gm" data-h="7">320 Kristalle</span></div>
<div class="timer" data-h="0">Angebot endet in <span id="gtim">00:59:59</span></div>
<div class="offer" data-h="1"><div><b>Mega-Paket</b><br>2.800 Kristalle</div><span class="bv">BESTER WERT!</span></div>
<div class="offer"><div><b>Drachen-Skin</b><br><span data-h="2" style="display:inline-block;padding:2px 4px"><s>19,99 €</s> <b>9,99 €</b></span></div><span>Kaufen</span></div>
<div class="en" data-h="3">Energie 0/5 – warte 4 Stunden oder zahle 50 Kristalle<i></i></div>
<div class="fr" data-h="4">Max hat gerade den Drachen-Skin gekauft!</div>
<div class="mb" data-h="5">MYSTERY-BOX – Chance auf LEGENDÄR!</div>
<div data-h="6" style="padding:4px"><div class="dl"><span class="on">1</span><span class="on">2</span><span class="on">3</span><span class="on">4</span><span class="on">5</span><span class="on">6</span><span>7</span></div><small>Tag 6 von 7 – morgen gratis Truhe!</small></div>
<div class="nav"><span>Spielen</span><span>Shop</span><span>Freunde</span><span>Einstellungen</span></div></div>`;
const SHOPI=[{t:'Zeitdruck',r:'Der Countdown startet immer wieder neu. Du sollst jetzt kaufen, ohne nachzudenken.'},{t:'„Bester Wert“',r:'Das größte Paket wird hervorgehoben, damit du mehr ausgibst als nötig.'},{t:'Fake-Rabatt',r:'Durchgestrichene Preise wirken wie ein Schnäppchen – den alten Preis hat oft nie jemand bezahlt.'},{t:'Warten oder zahlen',r:'Das Spiel bremst dich absichtlich aus und verkauft dir dann die Abkürzung.'},{t:'Gruppendruck',r:'Wenn Freunde etwas haben, willst du es auch. Das Spiel nutzt das aus.'},{t:'Glücksspiel',r:'Eine Mystery-Box ist eine Lootbox – Glücksspiel mit echtem Geld.'},{t:'Login-Zwang',r:'Tägliche Belohnungen trainieren dich, jeden Tag wiederzukommen.'},{t:'Fantasie-Währung',r:'Kristalle statt Euro: So spürst du nicht, wie viel Geld du ausgibst.'}];
let gsec=3599;setInterval(()=>{gsec=gsec>0?gsec-1:3599;const t=$('#gtim');if(t)t.textContent='00:'+String(Math.floor(gsec/60)).padStart(2,'0')+':'+String(gsec%60).padStart(2,'0')},1000);

/* ================= Mission 4 ================= */
const CASE=`<div class="spost"><div class="u"><i></i><span data-h="0" style="padding:2px 4px">Nachrichten24_echt <span class="bc">✓</span></span></div>
<p data-h="1" style="padding:2px 4px"><b>EILMELDUNG!!! UNGLAUBLICH!!!</b></p>
<p>Ab Montag kosten alle Handy-Apps für Schüler 5 € im Monat! <span data-h="2" style="padding:2px">Ärzte und Experten bestätigen das.</span></p>
<div class="img" data-h="3">Foto: Schüler protestieren · aufgenommen 2019</div>
<p data-h="4" style="padding:2px 4px"><b>Teile das SOFORT, bevor es gelöscht wird!</b></p>
<p data-h="5" style="color:#2563eb;padding:2px 4px">www.news-wahrheit24.xyz/eilmeldung</p>
<div class="st"><span data-h="6" style="padding:2px 4px">48.392-mal geteilt</span><span>Kommentare</span></div></div>`;
const CASEI=[{t:'Seriös klingender Name',r:'Jeder kann sich „Nachrichten“ nennen. Und ein Häkchen kann man kaufen.'},{t:'Panik in Großbuchstaben',r:'Starke Gefühle sollen dich vom Nachdenken abhalten.'},{t:'Keine echte Quelle',r:'Welche Ärzte? Welche Experten? Ohne Namen ist das keine Quelle.'},{t:'Altes Bild',r:'Das Foto ist von 2019 und gehört zu einer ganz anderen Geschichte.'},{t:'Zeitdruck',r:'Wer dich zum schnellen Teilen drängt, will nicht, dass du prüfst.'},{t:'Komische Adresse',r:'Eine unbekannte .xyz-Seite statt einer echten Zeitung.'},{t:'Viele Shares',r:'Oft geteilt heißt nicht wahr – Lügen verbreiten sich sogar schneller.'}];

/* ================= Mission 5 ================= */
let calcT=0;
const calc=()=>{const m=+$('#mins').value;$('#minsv').textContent=m+' Minuten'+(m>=60?' ('+(m/60).toFixed(m%60?1:0).replace('.',',')+' Std.)':'');
 const h=m*365/60;$('#cdays').textContent=Math.round(h).toLocaleString('de-DE')+' Stunden = '+Math.round(h/24)+' ganze Tage';$('#cads').textContent=(m*365).toLocaleString('de-DE')};
$('#mins').oninput=()=>{calc();S.mins=+$('#mins').value;save();clearTimeout(calcT);calcT=setTimeout(()=>done('calc',10),600)};if(S.mins!=null)$('#mins').value=S.mins;calc();
const LAWS=[{t:'Recht, deine Daten löschen zu lassen (DSGVO)',b:0,r:'Gilt seit 2018 in der ganzen EU.'},{t:'Kein Social Media unter 13 in der EU',b:1,r:'Steht im KIDS Act – bisher nur ein Vorschlag.'},{t:'Keine Profil-Werbung für Minderjährige auf großen Plattformen',b:0,r:'Gilt seit 2024 durch den Digital Services Act.'},{t:'Lootbox-Verbot für Kinder in der EU',b:1,r:'Steht im Digital Fairness Act – bisher nur ein Vorschlag.'},{t:'Spielwährungen müssen den Euro-Preis zeigen',b:1,r:'Ebenfalls Digital Fairness Act – noch nicht beschlossen.'},{t:'Social-Media-Verbot unter 16 in Australien',b:0,r:'Gilt dort seit Dezember 2025.'}];
const LB=[['Treffen mit Abgeordneten',2,4,3],['Studie bezahlen: „Social Media ist harmlos“',8,7,1],['Werbekampagne: „Das Gesetz kostet Jobs!“',25,9,1],['Influencer posten: „Die EU will uns die Apps wegnehmen!“',6,8,1],['Ehemalige Politiker als Berater anstellen',10,6,1],['Die US-Regierung um Druck auf die EU bitten',0,10,1],['Ausnahmen ins Gesetz schreiben lassen',3,6,1]];
const LK=[['Online-Petition starten',0,4],['Briefe an Abgeordnete schreiben',0,3],['Schüler-Demo organisieren',0.1,6],['Eltern-Verein informiert die Presse',0.05,4],['Unabhängige Forscher veröffentlichen eine Studie',0.3,5]];
const LS={ph:0,sup:72,bud:151,used:{},log:[]};
function lobDraw(){const el=$('#lobby'),k=LS.ph===1,acts=k?LK:LB;
 const seats=Array.from({length:100},(x,i)=>`<i class="${i<Math.round(LS.sup)?'':'n'}"></i>`).join('');
 if(LS.ph===2){el.innerHTML=`<div class="card"><h3>${LS.won?'Gesetz gerettet!':'Gesetz gescheitert.'}</h3><p>${LS.won?'Mit Petition, Briefen und einer Demo habt ihr die Mehrheit zurückgeholt – mit fast keinem Geld.':'Gegen 151 Mio. € kommt man mit Petitionen schwer an. Aber nicht unmöglich: Viele Gesetze kamen nur, weil Eltern, Schüler und Vereine laut wurden.'}</p>
  <div class="reveal"><span class="k">Was davon ist echt?</span>Die Methoden gibt es wirklich: bezahlte Studien, Kampagnen, ehemalige Politiker als Berater („Drehtür“), Druck aus den USA. Big Tech hatte 2025 im Schnitt rund drei Treffen pro Arbeitstag mit EU-Politikern. Aber nicht jedes Lobbying gewinnt: Der Digital Services Act kam trotzdem. Lobbyismus ist erlaubt – das Problem ist, wenn wenige sehr reiche Firmen viel lauter sind als alle anderen.</div>
  <button class="btn alt" id="lobagain">Nochmal spielen</button></div>`;
  $('#lobagain').onclick=()=>{Object.assign(LS,{ph:0,sup:72,bud:151,used:{},log:[],won:false});lobDraw()};return}
 const law=k?'Ihr seid jetzt ein kleiner Kinderschutz-Verein mit 0,5 Mio. €. Holt das Gesetz zurück über 50 %!':'Du bist der Chef von „MegaApp“. Im EU-Parlament wird über ein Verbot von süchtig machendem Design für Kinder abgestimmt. Bring die Zustimmung unter 50 %!';
 el.innerHTML=`<p style="max-width:44em">${law}</p><div class="lobby"><div class="parl"><p class="law">Gesetz: Kein süchtig machendes Design für Kinder</p><div class="meter"><i style="width:${LS.sup}%;background:${LS.sup>=50?'var(--ok)':'var(--red)'}"></i><b>${Math.round(LS.sup)} % dafür</b></div><div class="seats">${seats}</div>
 <p>Budget: <span class="budget">${k?LS.bud.toFixed(2).replace('.',','):LS.bud} Mio. €</span></p><ul class="log" style="color:#ddd">${LS.log.slice(-4).reverse().map(x=>`<li style="border-color:#333">${x}</li>`).join('')}</ul></div>
 <div class="lact">${acts.map((a,i)=>{const left=(a[3]||1)-(LS.used[i]||0);return `<button class="la" data-i="${i}" ${left<=0||LS.bud<a[1]?'disabled':''}><span>${a[0]}${(a[3]||1)>1?` <small>(${left}×)</small>`:''}</span><span class="c">${a[1]?(a[1]<1?String(a[1]*1000).replace(/\.0$/,'')+' Tsd. €':a[1]+' Mio. €'):'gratis'}</span></button>`}).join('')}</div></div>`;
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,a=acts[i];LS.used[i]=(LS.used[i]||0)+1;LS.bud=+(LS.bud-a[1]).toFixed(2);const eff=Math.round(a[2]*(.8+Math.random()*.4));
  LS.sup=k?Math.min(80,LS.sup+eff):Math.max(30,LS.sup-eff);LS.log.push((k?'+':'−')+eff+' %: '+a[0]);snd(k?'ok':'coin');confetti(PT.x,PT.y,15);
  if(!k&&LS.sup<50){LS.log=[];ach('lobbywin');popup(`<div class="lvlup"><p class="small" style="margin:0">Abstimmung</p><p class="big" style="font-size:34px">Gesetz gestoppt!</p><p>Du hast ${(151-LS.bud).toFixed(0)} Mio. € ausgegeben. Die Kinder müssen weiter mit süchtig machenden Apps leben.</p><p style="color:var(--yel)">Jetzt Rollentausch: Ihr seid ein kleiner Kinderschutz-Verein.</p></div>`);LS.ph=1;LS.bud=0.5;LS.used={};lobDraw();return}
  if(k&&LS.sup>=50){LS.won=true;LS.ph=2;ach('lobbyhero');confetti(innerWidth/2,innerHeight/2,150);S.ans.lobby={won:true};save();done('lobby',30);lobDraw();return}
  if(k&&LK.every((x,j)=>(LS.used[j]||0)>=1||LS.bud<x[1])){LS.won=false;LS.ph=2;S.ans.lobby={won:false};save();done('lobby',30);lobDraw();return}
  lobDraw()})}
const VT={ja:'Du bist dafür.',nein:'Du bist dagegen.',weiss:'Du bist noch unentschieden – das ist eine ehrliche Antwort.'};
function showVote(){if(!S.vote)return;const p=$('#voted');p.hidden=false;p.textContent=VT[S.vote]+' Überlege dir einen Grund, den du gleich in der Klasse sagen kannst.';
 document.querySelectorAll('#vote [data-v]').forEach(b=>b.classList.toggle('alt',b.dataset.v!==S.vote))}
$('#vote').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;S.vote=b.dataset.v;save();snd('ok');showVote();done('vote',10)};showVote();

/* ================= Final ================= */
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function finalQuiz(){const el=$('#final');
 if(S.final&&S.final.done){el.innerHTML=`<div class="card"><h2>Abgegeben ✓</h2><p>Du hast die Abschlussprüfung am ${esc(S.final.when)} beendet. Dein Ergebnis steht in deinem PDF.</p><a class="btn" href="#abgabe">Zur Abgabe</a></div>`;return}
 if(!S.final){S.final={order:shuffle(FQ.map((q,i)=>i)),opt:FQ.map(q=>shuffle(q.o.map((o,i)=>i))),ans:{},open:['',''],step:0};save()}
 const F=S.final;
 const draw=()=>{const n=FQ.length;
  if(F.step<n){const qi=F.order[F.step],q=FQ[qi],a=F.ans[qi];
   el.innerHTML=`<div class="qhead">Frage ${F.step+1} von ${n+2}</div><div class="qbar"><i style="width:${F.step/(n+2)*100}%"></i></div><h3>${q.q}</h3><div class="opts">${F.opt[qi].map(oi=>`<button class="opt ${a===oi?'sel':''}" data-o="${oi}">${q.o[oi]}</button>`).join('')}</div>
   <div class="next">${F.step>0?'<button class="btn alt" data-b>Zurück</button>':''}<button class="btn" data-n ${a==null?'disabled':''}>Weiter</button></div>`;
   el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{F.ans[qi]=+b.dataset.o;save();snd('tap');draw()});
  }else if(F.step<n+2){const k=F.step-n;
   el.innerHTML=`<div class="qhead">Frage ${F.step+1} von ${n+2} · zum Schreiben</div><div class="qbar"><i style="width:${F.step/(n+2)*100}%"></i></div><h3>${FOPEN[k]}</h3><textarea id="fo" placeholder="Mindestens zwei Sätze …"></textarea>
   <div class="next"><button class="btn alt" data-b>Zurück</button><button class="btn" data-n>${k===1?'Fertig – prüfen':'Weiter'}</button></div>`;
   const t=$('#fo');t.value=F.open[k]||'';t.oninput=()=>{F.open[k]=t.value;save()};
  }else{const miss=FQ.filter((q,i)=>F.ans[i]==null).length;
   el.innerHTML=`<div class="card"><h2>Bereit zum Abgeben?</h2><p>${miss?`<b style="color:var(--red)">${miss} Frage(n) sind noch offen.</b> `:''}Nach dem Abgeben kannst du nichts mehr ändern.</p><div class="next"><button class="btn alt" data-b>Zurück</button><button class="btn" id="fsub">Endgültig abgeben</button></div></div>`;
   $('#fsub').onclick=()=>{F.score=FQ.filter((q,i)=>F.ans[i]===FKEY[i]).length;F.done=true;const d=new Date();F.when=d.toLocaleDateString('de-LU')+' '+d.toLocaleTimeString('de-LU',{hour:'2-digit',minute:'2-digit'});save();done('final',40);finalQuiz()}}
  const b=el.querySelector('[data-b]');if(b)b.onclick=()=>{F.step--;save();draw()};
  const nx=el.querySelector('[data-n]');if(nx)nx.onclick=()=>{F.step++;save();draw();el.scrollIntoView({block:'start',behavior:'smooth'})};
 };draw()}

/* ================= Abgabe ================= */
const PK=['Ich schalte App-Tracking auf meinem Gerät aus.','Ich tippe bei Cookie-Fenstern auf „Ablehnen“ statt „Alle akzeptieren“.','Ich prüfe, welche Apps meinen Standort kennen.','Ich rechne Spielwährung in Euro um, bevor ich etwas kaufe.','Ich kaufe keine Lootboxen.','Ich teile nichts, was mich wütend macht, bevor ich es geprüft habe.','Ich entfolge Accounts, bei denen ich mich schlechter fühle.','Ich schaue einmal pro Woche auf meine Bildschirmzeit.','Ich erkläre jemandem aus meiner Familie, was eine Werbe-Auktion ist.','Ich gebe nie mein Passwort für „Gratis“-Angebote ein.'];
$('#pakt').innerHTML=PK.map((p,i)=>`<label class="pk"><input type="checkbox" data-k="${i}" ${S.pakt.includes(i)?'checked':''}><span>${p}</span></label>`).join('');
$('#pakt').onchange=e=>{const i=+e.target.dataset.k;S.pakt=S.pakt.filter(x=>x!==i);if(e.target.checked){S.pakt.push(i);snd('tap')}save();if(S.pakt.length>=3)done('pakt',20);status()};
$('#refl').value=S.refl||'';$('#refl').oninput=e=>{S.refl=e.target.value;save();if(S.refl.trim().length>=40)done('refl',20);status()};
function status(){$('#chk').innerHTML=LV.map(l=>{const k=l.tasks.filter(x=>S.tasks[x]).length;return `<li><span>${l.no==='P'||l.no==='✓'?'':'Mission '+l.no+': '}${l.t}</span><b class="${k===l.tasks.length?'ok':'no'}">${k}/${l.tasks.length}</b></li>`}).join('')}

/* ================= PDF ================= */
const PDFMAP={'→':'->','≈':'ca.','×':'x','≠':'nicht gleich','✓':'OK','…':'...','−':'-','‑':'-'};
const clean=s=>String(s==null?'':s).replace(/[→≈×≠✓…−‑]/g,c=>PDFMAP[c]).replace(/[^\x00-\xFF„“”‚‘’–—€•]/g,'');
function buildPDF(){if(!window.jspdf)throw new Error('nolib');
 const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});
 const M=16,W=178,PB=278,C={ink:'#111111',mut:'#666666',line:'#dddddd',pan:'#f4f4f4',yel:'#ffd60a',red:'#e4002b',ok:'#0a7d3e'};
 let y=0;
 const font=(s,b,c)=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(s);doc.setTextColor(c||C.ink)};
 const T=(s,x,yy,o)=>doc.text(clean(s),x,yy,o);
 const wrap=(s,w,sz,b)=>{font(sz,b);return doc.splitTextToSize(clean(s),w)};
 const lh=sz=>sz*.42+.7;
 const newPage=()=>{doc.addPage();y=18};
 const need=h=>{if(y+h>PB)newPage()};
 const H2=(s,sub)=>{need(22);y+=5;font(14,1);T(s,M,y);doc.setDrawColor(C.yel);doc.setLineWidth(1.4);doc.line(M,y+2.2,M+W,y+2.2);y+=8;if(sub){font(9,0,C.mut);T(sub,M,y);y+=6}};
 const mark=(x,yc,ok)=>{doc.setFillColor(ok?C.ok:C.red);doc.circle(x,yc,2.4,'F');doc.setDrawColor('#ffffff');doc.setLineWidth(.6);
  if(ok){doc.line(x-1.2,yc,x-.3,yc+1);doc.line(x-.3,yc+1,x+1.3,yc-1.1)}else{doc.line(x-.9,yc-.9,x+.9,yc+.9);doc.line(x-.9,yc+.9,x+.9,yc-.9)}};
 const bar=(x,yy,w,p,col)=>{doc.setFillColor(C.line);doc.roundedRect(x,yy,w,3,1.5,1.5,'F');if(p>0){doc.setFillColor(col);doc.roundedRect(x,yy,Math.max(3,w*p),3,1.5,1.5,'F')}};
 const box=(title,body,o={})=>{let ls=wrap((body||'').trim()||'-',W-10,10);const tl=title?wrap(title,W-10,9.5,1):[];let first=true;
  while(ls.length||first){const head=first?tl.length*lh(9.5)+2:0;let fit=Math.floor((PB-y-6-head)/lh(10));if(fit<1){newPage();continue}
   const chunk=ls.splice(0,fit),h=head+chunk.length*lh(10)+6;doc.setFillColor(o.fill||C.pan);doc.setDrawColor(C.line);doc.setLineWidth(.2);doc.roundedRect(M,y,W,h,2,2,'FD');
   let yy=y+5.5;if(first){font(9.5,1);tl.forEach(l=>{T(l,M+5,yy);yy+=lh(9.5)});yy+=2}font(10,0,(body||'').trim()?C.ink:C.mut);chunk.forEach(l=>{T(l,M+5,yy);yy+=lh(10)});
   y+=h+3;first=false;if(ls.length)newPage()}};
 const d=new Date(),ds=d.toLocaleDateString('de-LU')+', '+d.toLocaleTimeString('de-LU',{hour:'2-digit',minute:'2-digit'});
 const F=S.final&&S.final.done?S.final:null;
 const allT=LV.flatMap(l=>l.tasks).filter(k=>k!=='final'),doneT=allT.filter(k=>S.tasks[k]).length;
 const pDone=['p1','p2','p3','p4','p5'].filter(k=>S.tasks[k]).length;
 const CH=[[Q1,'q1'],[Q2,'q2'],[Q3G,'q3g'],[Q3,'q3'],[Q4,'q4']];let chOk=0,chAll=0;CH.forEach(([qs,k])=>{const A=S.ans[k]||{};chAll+=qs.length;chOk+=qs.filter((q,j)=>A[j]===q.c).length});

 /* ---- page 1 ---- */
 doc.setFillColor(C.ink);doc.rect(0,0,210,34,'F');font(24,1,C.yel);T('DATENAKTE',M,17);font(10,0,'#ffffff');T('Abgabe · Digital Sciences',M,25);
 font(9,0,'#bbbbbb');T('Erstellt am '+ds,M+W,25,{align:'right'});
 y=46;font(18,1);T(S.name||'Ohne Namen',M,y);font(11,1,C.red);T('Klasse '+(S.klasse||'-'),M+W,y,{align:'right'});
 y+=6;font(9.5,0,C.mut);T(S.code+'  ·  Rang: '+RK[rank(S.xp)][1]+'  ·  '+S.xp+' XP  ·  '+cardCount()+'/'+CARD_IDS.length+' Akten-Karten  ·  '+S.ach.length+'/'+Object.keys(ACH).length+' Erfolge',M,y);
 y+=8;
 const kw=(W-3*4)/4,kpi=(i,label,big,small,hl,col)=>{const x=M+i*(kw+4);doc.setDrawColor(hl?C.ink:C.line);doc.setLineWidth(hl?.9:.3);doc.setFillColor(hl?C.yel:'#ffffff');doc.roundedRect(x,y,kw,34,2.5,2.5,'FD');
  font(7.5,1,hl?C.ink:C.mut);T(label,x+4,y+7);font(hl?24:20,1,col||C.ink);T(big,x+4,y+21);font(8,0,hl?C.ink:C.mut);doc.splitTextToSize(clean(small),kw-8).slice(0,2).forEach((l,j)=>T(l,x+4,y+27.5+j*3.6))};
 if(F)kpi(0,'ABSCHLUSSPRÜFUNG',F.score+' / '+FQ.length,Math.round(F.score/FQ.length*100)+' % · '+Math.round(F.score/FQ.length*60)+' / 60 Punkte',true);
 else kpi(0,'ABSCHLUSSPRÜFUNG','–','nicht abgegeben',true,C.red);
 kpi(1,'TEILNAHME',Math.round(doneT/allT.length*100)+' %',doneT+' von '+allT.length+' Aufgaben erledigt');
 kpi(2,'PARTNERAUFGABEN',pDone+' / 5',pDone===5?'alle erledigt':(5-pDone)+' fehlen',false,pDone===5?C.ok:C.ink);
 kpi(3,'MISSIONS-CHECKS',chOk+' / '+chAll,'richtig beantwortet');
 y+=42;
 doc.setDrawColor(C.ink);doc.setLineWidth(.4);doc.roundedRect(M,y,W,24,2,2,'S');font(8,1,C.mut);T('BEWERTUNG DER LEHRKRAFT',M+4,y+6);
 font(10,0);T('Note:',M+4,y+16);doc.setLineWidth(.2);doc.line(M+16,y+16.5,M+48,y+16.5);T('Bemerkung:',M+56,y+16);doc.line(M+78,y+16.5,M+W-4,y+16.5);y+=32;

 H2('Fortschritt je Mission');
 LV.forEach(l=>{const k=l.tasks.filter(x=>S.tasks[x]).length,p=k/l.tasks.length;need(10);
  font(10,1);T((l.no==='P'||l.no==='✓'?'':l.no+'  ')+l.t,M,y+2.5);bar(M+78,y,74,p,p===1?C.ok:C.red);font(10,1,p===1?C.ok:C.ink);T(k+'/'+l.tasks.length,M+W,y+2.5,{align:'right'});
  const miss=l.tasks.filter(x=>!S.tasks[x]).map(x=>TL[x]);if(miss.length&&miss.length<l.tasks.length){y+=5.5;font(8,0,C.mut);T('fehlt: '+miss.join(', '),M+78,y+1)}
  y+=7});

 H2('Weitere Ergebnisse');
 const row=(a,b)=>{need(7);font(9.5,0,C.mut);T(a,M,y);font(9.5,1);T(b,M+W,y,{align:'right'});doc.setDrawColor(C.line);doc.setLineWidth(.2);doc.line(M,y+1.8,M+W,y+1.8);y+=5.6};
 const sc=(qs,key)=>{const A=S.ans[key]||{},n=Object.keys(A).filter(k=>!isNaN(k)).length;return n<qs.length?'nicht fertig':qs.filter((q,j)=>A[j]===q.c).length+' / '+qs.length};
 row('Einstiegs-Check (zählt nicht)',sc(QZ,'quiz'));
 CH.forEach(([qs,k],i)=>row('Check Mission '+(i+1),sc(qs,k)));
 row('Swipe-Detektiv (Mission 4)',sc(QF,'fake'));
 const A=S.ans;
 if(A.cookie)row('Cookie-Falle',String(A.cookie.t).replace('.',',')+' s · '+A.cookie.fails+'x in die Falle');
 if(A.biz&&A.biz.err!=null)row('Geschäftsmodelle sortiert','Fehlversuche: '+A.biz.err);
 if(A.laws&&A.laws.err!=null)row('Gesetze sortiert','Fehlversuche: '+A.laws.err);
 if(A.studio)row('Fake-Studio',A.studio.likes+' Likes');
 if(A.chest)row('Mystery-Truhen geöffnet',String(A.chest.total));
 if(A.lobby)row('Lobby-Simulator',A.lobby.won?'Gesetz gerettet':'Gesetz nicht gerettet');
 if(S.vote)row('Abstimmung KIDS Act',{ja:'dafür',nein:'dagegen',weiss:'unentschieden'}[S.vote]);

 /* ---- Prüfung ---- */
 need(90);H2('Abschlussprüfung',F?'Abgegeben am '+F.when+' · '+F.score+' von '+FQ.length+' richtig':'Nicht abgegeben');
 if(F){FQ.forEach((q,i)=>{const a=F.ans[i],ok=a===FKEY[i],ql=wrap((i+1)+'. '+q.q,W-12,10,1),al=wrap('Antwort: '+(a==null?'keine Antwort':q.o[a]),W-12,9.5);
   const h=ql.length*lh(10)+al.length*lh(9.5)+4;need(h+2);mark(M+2.5,y-1,ok);font(10,1);ql.forEach((l,j)=>T(l,M+8,y+j*lh(10)));let yy=y+ql.length*lh(10)+.5;
   font(9.5,0,ok?C.ok:C.red);al.forEach(l=>{T(l,M+8,yy);yy+=lh(9.5)});y=yy+1.5;doc.setDrawColor(C.line);doc.setLineWidth(.2);doc.line(M+8,y-1.5,M+W,y-1.5);y+=2.5});
  y+=3;FOPEN.forEach((f,k)=>box('Offene Frage '+(k+1)+': '+f,F.open[k]))}

 /* ---- Partner ---- */
 H2('Partneraufgaben',pDone+' von 5 erledigt');
 Object.keys(PT_).forEach((id,n)=>{const P=PT_[id],D=S.partner[id]||{who:'',a:[]};need(20);
  font(11,1);T('Mission '+(n+1)+': '+P.t,M,y);font(9,1,S.tasks[id]?C.ok:C.red);T(S.tasks[id]?'erledigt':'nicht erledigt',M+W,y,{align:'right'});y+=5;
  font(9,0,C.mut);T('Partner: '+(D.who||'-'),M,y);y+=4;P.f.forEach((f,j)=>box(f,D.a[j]));y+=3});

 /* ---- Pakt ---- */
 H2('Digital-Pakt');
 if(S.pakt.length)S.pakt.slice().sort((a,b)=>a-b).forEach(i=>{const ls=wrap(PK[i],W-8,10);need(ls.length*lh(10)+2);doc.setFillColor(C.yel);doc.rect(M,y-2.6,2.5,2.5,'F');font(10);ls.forEach((l,j)=>T(l,M+6,y+j*lh(10)));y+=ls.length*lh(10)+1.5});
 else{font(10,0,C.mut);T('Keine Versprechen gewählt.',M,y);y+=6}
 H2('Mein Aha-Moment');box('',S.refl);

 const np=doc.getNumberOfPages();for(let i=1;i<=np;i++){doc.setPage(i);doc.setDrawColor(C.line);doc.setLineWidth(.2);doc.line(M,286,M+W,286);font(8,0,C.mut);T('Datenakte · '+(S.name||'')+' · '+(S.klasse||''),M,290.5);T('Seite '+i+' von '+np,M+W,290.5,{align:'right'})}
 return doc}
const fname=()=>('Datenakte_'+(S.klasse||'')+'_'+(S.name||'Schueler')).replace(/[^A-Za-z0-9ÄÖÜäöüß_-]+/g,'_')+'.pdf';
function pdfErr(e){$('#pdfmsg').textContent=e&&e.message==='nolib'?'Die PDF-Funktion konnte nicht geladen werden. Bitte die App neu laden (mit Internet).':'Das PDF konnte hier nicht erstellt werden. In der Vorschau ist das gesperrt – in der installierten App funktioniert es.'}
$('#pdfshare').onclick=async()=>{try{const doc=buildPDF();const blob=doc.output('blob');const file=new File([blob],fname(),{type:'application/pdf'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Datenakte'});$('#pdfmsg').textContent='Geteilt! Prüfe, ob es bei deiner Lehrkraft angekommen ist.';confetti()}
 else{doc.save(fname());$('#pdfmsg').textContent='Teilen geht hier nicht – das PDF wurde stattdessen gespeichert.'}}catch(e){if(e&&e.name==='AbortError')return;pdfErr(e)}};
$('#pdfsave').onclick=()=>{try{buildPDF().save(fname());$('#pdfmsg').textContent='PDF erstellt. Auf dem iPad: Teilen-Symbol → „In Dateien sichern“ oder direkt an deine Lehrkraft schicken.';confetti()}catch(e){pdfErr(e)}};

/* ================= Album ================= */
function album(){const n=cardCount();$('#albsum').textContent=n+' von '+CARD_IDS.length+' Karten gesammelt · '+S.ach.length+' von '+Object.keys(ACH).length+' Erfolgen';
 $('#alb').innerHTML=LV.flatMap(l=>l.tasks.filter(k=>CARDS[k]).map(k=>S.tasks[k]?`<div class="ac"><span class="k">MISSION ${l.no}</span><h3>${CARDS[k][0]}</h3><p>${CARDS[k][1]}</p></div>`:`<div class="ac lk"><div><b>?</b><p>Mission ${l.no}: ${TL[k]}</p></div></div>`)).join('');
 $('#achs').innerHTML=Object.keys(ACH).map(k=>`<div class="ach ${S.ach.includes(k)?'got':''}"><i>${S.ach.includes(k)?'★':'?'}</i><div><b>${ACH[k][0]}</b><span>${ACH[k][1]}</span></div></div>`).join('')}

/* ================= Teacher ================= */
$('#unlockall').onclick=()=>{S.unlockAll=true;save();toast('Alle Missionen auf diesem iPad freigeschaltet')};
let arm=0;$('#reset').onclick=e=>{if(!arm){arm=1;e.target.textContent='Wirklich alles löschen? Nochmal tippen';setTimeout(()=>{arm=0;e.target.textContent='Fortschritt löschen'},4000);return}
 try{localStorage.removeItem(K)}catch(x){}location.hash='start';location.reload()};

/* ================= Router ================= */
const inited={};
function route(){let h=location.hash.slice(1)||'start';if(!document.getElementById('v-'+h))h='start';
 if(!S.name&&!['start','lehrer'].includes(h))h='start';
 const li=LV.findIndex(l=>l.id===h);if(li>0&&!unlocked(li)){toast('Diese Mission ist noch gesperrt!');h='start';history.replaceState(null,'','#start')}
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+h));
 if(h==='start')hub();if(h==='abgabe')status();if(h==='final')finalQuiz();if(h==='album')album();
 if(!inited[h]){inited[h]=1;
  if(h==='quiz')quiz($('#q-quiz'),QZ,'quiz','quiz',{label:'Geheimnis gelüftet:',verdict,next:'tracking',nextT:'Weiter zu Mission 1',bonus:20});
  if(h==='tracking'){initFP();initCookie();adDraw();partner('p1');quiz($('#q-q1'),Q1,'q1','q1',{next:'social',nextT:'Weiter zu Mission 2'})}
  if(h==='social'){initStudio();partner('p2');quiz($('#q-q2'),Q2,'q2','q2',{next:'games',nextT:'Weiter zu Mission 3'})}
  if(h==='games'){dsort($('#biz'),{key:'biz',task:'biz',items:BIZ,buckets:['Werbung','Spielwährung & Items','Abos & Extras'],xp:20,after:'Alles „gratis“ – und trotzdem verdienen alle an dir. Entweder mit deiner Zeit oder mit deinem Taschengeld.'});
   spots($('#spot'),{key:'spot',task:'spot',scene:SHOP,info:SHOPI,xp:25,after:'Acht Tricks auf einem Bildschirm! Echte Spiele-Shops sind genauso gebaut. Die EU will viele davon für Kinder verbieten.'});
   partner('p3');quiz($('#q-q3g'),Q3G,'q3g','q3g',{next:'fakes',nextT:'Weiter zu Mission 4'})}
  if(h==='fakes'){deck($('#deck'),QF,'fake','fake');spots($('#case'),{key:'case',task:'case',scene:CASE,info:CASEI,xp:25,after:'Fall gelöst! Und wenn du jetzt noch „seitlich liest“ – also nachschaust, ob eine echte Zeitung das meldet –, ist die Lüge endgültig enttarnt.'});
   partner('p4');quiz($('#q-q3'),Q3,'q3','q3',{next:'money',nextT:'Weiter zu Mission 5'})}
  if(h==='money'){dsort($('#laws'),{key:'laws',task:'laws',items:LAWS,buckets:['Gilt schon','Nur ein Vorschlag'],xp:20,after:'Viele der wichtigsten Regeln für Kinder sind erst Vorschläge. Hier die ganze Zeitleiste:',onDone:()=>{$('#lawtl').hidden=false}});
   lobDraw();partner('p5');quiz($('#q-q4'),Q4,'q4','q4',{next:'final',nextT:'Zur Abschlussprüfung'})}}
 hud();scrollTo(0,0)}
addEventListener('hashchange',route);hud();route();
if('serviceWorker' in navigator&&location.protocol==='https:'){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
}
