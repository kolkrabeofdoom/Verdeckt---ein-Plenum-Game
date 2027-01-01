'use strict';
/* Alles, was mensch sieht und antippt. Texte: texte.js, Regeln: regeln.js, Töne: klang.js, Abwasch: geschirr.js.
   Hier wird nur angezeigt und weitergereicht. Was ein Schritt bewirkt, entscheidet regeln.js. */
{
const $=i=>document.getElementById(i),q=(s,o=document)=>o.querySelector(s),I='#17131a';
const ruhig=matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- Speicher ---------- */
const KEY='verdeckt-1';
let S=null,gespeichert=null; /* gespeichert: was nach dem letzten Lesen oder Schreiben dieses Tabs im Speicher stand */
const M={enden:[],letzt:null,st:'prakt',erkl:{}}; /* überdauert den Dienst: Enden, das letzte davon (liest „Plenum: das Spiel“), Dienstgrad, und was Thorsten schon gefragt hat */
const merk=()=>{try{const t=JSON.stringify({leise:KLANG.leise,enden:M.enden,letzt:M.letzt,st:M.st,erkl:M.erkl,lauf:S&&!S.aus?S:null});localStorage.setItem(KEY,t);gespeichert=t}catch{}};
function lade(){
  let r={};
  try{gespeichert=localStorage.getItem(KEY);r=JSON.parse(gespeichert)||{}}catch{}
  KLANG.leise=r.leise===true;M.enden=Array.isArray(r.enden)?[...new Set(r.enden)].filter(i=>typeof i==='string'&&Object.hasOwn(ENDEN,i)):[];
  M.letzt=M.enden.includes(r.letzt)?r.letzt:M.enden.at(-1)??null;
  S=r.lauf?heil(r.lauf):null;
  /* Wer neu ist, fängt im Praktikum an. Wer schon ein Ende kennt, hat ausgelernt. */
  M.st=typeof r.st==='string'&&Object.hasOwn(STUFEN,r.st)?r.st:M.enden.length?'plan':'prakt';
  M.erkl={};if(r.erkl&&typeof r.erkl==='object')for(const i of ['aus',...Object.keys(FRAGEN)])if(r.erkl[i]===1)M.erkl[i]=1;
}
lade();
/* „Plenum: das Spiel“ liegt auf derselben Adresse. Hat mensch dort über Micha entschieden, steht hier, wie. Gelesen wird nur dieses eine Wort. */
function ausPlenum(){
  try{const m=JSON.parse(localStorage.getItem('plenum-spiel-1')).micha;return typeof m==='string'&&Object.hasOwn(SAGT.ausPlenum,m)?SAGT.ausPlenum[m]:''}catch{return''}
}

/* ---------- Bilder ---------- */
/* Foucaults Pupillen sind extra, weil sie sich bewegen */
const katze=(k='')=>`<svg class="katze ${k}" viewBox="0 0 822 826" preserveAspectRatio="${k?'xMidYMin slice':'xMidYMax meet'}" aria-hidden="true"><image width="822" height="826" href="bilder/figuren/ka.webp"/><g transform="scale(5.1) translate(-16.800 -9)"><g class="pup"><path d="M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z" fill="#000"/></g></g></svg>`;
/* Ab „auffällig“ liegt ein Balken über den Augen */
const kopf=(i,st=0)=>`<span class="bildnis st${st}" data-wer="${i}">${i==='ka'?katze():`<img src="bilder/figuren/${i}.webp" alt="">`}${st?'<i class="balken"></i>':''}</span>`;
const balken=o=>{for(const b of o.querySelectorAll('.bildnis'))if(LEUTE[b.dataset.wer])b.style.setProperty('--auge',LEUTE[b.dataset.wer].a*100+'%')};
addEventListener('pointermove',blick);addEventListener('pointerdown',blick);
function blick(e){for(const p of document.querySelectorAll('.pup')){
  const b=p.ownerSVGElement.getBoundingClientRect();if(!b.width)continue;
  const m=p.ownerSVGElement.id==='tuer'?p.getBoundingClientRect():b,x=e.clientX-m.left-m.width/2,y=e.clientY-m.top-m.height*.35,l=Math.hypot(x,y)||1,k=Math.min(1,l/60);
  p.setAttribute('transform',`translate(${(x/l*k*8).toFixed(1)} ${(y/l*k*3).toFixed(1)})`)}}

/* Die Klotür auf dem Startbild */
$('tuer').innerHTML=`
<g class="guck"><image x="92" y="22" width="216" height="204" href="bilder/figuren/mi.webp"/></g>
<rect x="74" y="428" width="252" height="42" fill="#55756b"/>
<g stroke="${I}" stroke-width="5" stroke-linejoin="round"><path d="M200 420v32h-16q-20 2-20 16h62v-48ZM264 420v32h16q20 2 20 16h-62v-48Z" fill="#2b2730"/><path d="M164 466h62M238 466h62" stroke-width="7"/></g>
<path d="M60 96h14v374H60ZM326 96h14v374h-14Z" fill="#8a5a2b" stroke="${I}" stroke-width="5"/>
<rect x="74" y="124" width="252" height="306" fill="#12636a" stroke="${I}" stroke-width="6"/>
<path d="M124 127v300M174 127v300M226 127v300M276 127v300" stroke="#0b444c" stroke-width="4"/>
<path d="M84 142h28M240 410h30M186 300v40M138 330v22" stroke="#2b8a90" stroke-width="4" stroke-linecap="round"/>
<g stroke="${I}" stroke-width="5"><rect x="238" y="246" width="78" height="62" rx="8" fill="#d8d4cb"/><rect x="247" y="254" width="60" height="24" rx="4" fill="#d1281e" stroke-width="4"/><path d="M270 293h34" stroke-width="9" stroke-linecap="round"/></g>
<text x="277" y="271.500" text-anchor="middle" class="schild">BESETZT</text>
<image x="92" y="146" width="122" height="129" href="bilder/figuren/pz.webp" transform="rotate(-4 150 210)"/>
<g class="kritzel"><text x="90" y="308" transform="rotate(-5 90 308)">${SAGT.tuer[0]}</text><text x="250" y="176" transform="rotate(7 250 176)">${SAGT.tuer[1]}</text><text x="236" y="350" transform="rotate(-3 236 350)" class="rot">${SAGT.tuer[2]}</text><text x="262" y="376" transform="rotate(-3 262 376)">${SAGT.tuer[3]}</text></g>
<g class="rolle"><path d="M222 431h98l5 37q-54 5-108 0Z" fill="#fff" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M221 462h100" stroke="#a5c6b9" stroke-width="2" stroke-dasharray="5 4"/><text x="271" y="445" text-anchor="middle">${SAGT.klopapier[0]}</text><text x="271" y="457" text-anchor="middle">${SAGT.klopapier[1]}</text></g>
<svg x="6" y="318" width="152" height="152" viewBox="0 0 822 826" overflow="visible"><image width="822" height="826" href="bilder/figuren/ka.webp"/><g transform="scale(5.1) translate(-16.800 -9)"><g class="pup"><path d="M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z" fill="#000"/></g></g></svg>`;

/* Anklopfen. Geht beliebig oft, aber irgendwann ist das Klopapier alle. */
let geklopft=0,rufUhr;
$('tuer').addEventListener('click',()=>{
  KLANG.ton(150,.07,'sine',.35,80);
  const n=++geklopft,d=new Date(),silvester=d.getMonth()===11&&d.getDate()===31||d.getMonth()===0&&d.getDate()===1,t=n===3&&silvester?SAGT.neujahr:SAGT.klopf[n],r=$('ruf');
  if(!t)return;
  r.textContent=t;r.hidden=false;clearTimeout(rufUhr);rufUhr=setTimeout(()=>{r.hidden=true},3200);
  if(n===Math.max(...Object.keys(SAGT.klopf))){q('#tuer .rolle').classList.add('da');KLANG.papier()}
});

/* ---------- Ansichten ---------- */
let view='start';
const lage=()=>view==='ende'&&KLANG.kennt(S?.aus)?S.aus:view!=='spiel'?'titel':$('spiel').dataset.welt==='haus'?'nacht':'tag';
const musik=()=>KLANG.musik(lage());
/* Ein Doppeltipp darf nicht schon den Knopf treffen, der gerade erst unter dem Finger aufgetaucht ist. Tastatur und Screenreader (detail 0) warten nicht. */
let frisch=-1e9;
const neuesBild=()=>{frisch=performance.now()};
addEventListener('click',e=>{if(e.detail&&performance.now()-frisch<300){e.preventDefault();e.stopPropagation()}},true);
/* Verzögertes gilt nur, wenn inzwischen niemensch woanders hingegangen ist */
let schritt=0;
const spaeter=(f,ms)=>{const n=++schritt;setTimeout(()=>{if(n===schritt&&view==='spiel')f()},ms)};
function zeig(v){
  schritt++;fort=false;gesagt='';neuesBild();$('spiel').classList.remove('dunkel');view=v;for(const i of ['start','spiel','ende'])$(i).classList.toggle('on',i===v);
  if(v==='start')startbild();
  musik();
  $(v).focus({preventScroll:true});
}
function startbild(){
  const laeuft=S&&!S.aus,n=M.enden.length;
  $('b-los').textContent=laeuft?'Weiter observieren':'Dienst antreten';$('b-vorn').hidden=!laeuft;$('b-vorn').textContent='Von vorn';delete $('b-vorn').dataset.sicher;
  $('b-enden').hidden=!n;$('b-enden').textContent=laeuft?'Enden':`${n} von ${Object.keys(ENDEN).length} Enden`;
  $('stufe').hidden=laeuft;for(const b of $('stufe').children)b.setAttribute('aria-pressed',b.dataset.st===M.st);
  $('s-t').textContent=laeuft?`Du bist bei Tag ${S.tag} von ${TAGE.length}. Dienstgrad: ${GRADE[S.st].n}.`:GRADE[M.st].t;
}
$('stufe').innerHTML=Object.keys(GRADE).map(i=>`<button type="button" data-st="${i}">${GRADE[i].n}</button>`).join('');
for(const b of $('stufe').children)b.onclick=()=>{M.st=b.dataset.st;merk();KLANG.tippen();startbild()};
$('r-stufen').innerHTML=Object.values(GRADE).map(g=>`<div><dt>${g.n}</dt><dd>${g.r}</dd></div>`).join('');
const auf=d=>{neuesBild();if(!d.open)d.showModal();d.scrollTop=0};
const buehne=$('buehne');
/* Baut die Bühne neu auf. welt: amt (Klo) oder haus (Küche) */
function baue(welt,klasse,html){
  const wo=buehne.contains(document.activeElement)?document.activeElement.id:null;
  $('spiel').dataset.welt=welt;delete $('spiel').dataset.zeigt;buehne.className=klasse;buehne.innerHTML=html;buehne.scrollTop=0;neuesBild();balken(buehne);anzeigen();musik();
  /* Tastatur und Screenreader bleiben beim selben Knopf oder fangen oben auf der Bühne an */
  if(wo!==null)(wo&&$(wo)||buehne).focus({preventScroll:true});
}
const PHASE={post,bericht,pruefen,fuehrung,ereignis:ereignis_,ausschuss,lesung,nacht,schlaf};
function weiter(){schritt++;merk();if(S.aus)ende();else{if(view!=='spiel')zeig('spiel');const f=frageJetzt();if(f)frage(f);else if(kicker(S))kickern();else PHASE[S.phase]()}}

/* ---------- Thorsten fragt durch die Klotür ---------- */
const blind=()=>!!STUFEN[S.st].blind; /* In der Sonderlage erklärt niemensch etwas */
/* Jede Frage kommt kurz bevor mensch die Antwort braucht. Wer die erste nicht gestellt bekam, bekommt auch die späteren nicht. */
function frageJetzt(){
  const h=M.erkl,n=S.zettel.filter(z=>z.wo).length;
  if(h.aus||blind())return null;
  const erster=S.tag===1,am=S.phase;
  if(erster&&am==='bericht'&&!n&&!h.wort)return'wort';
  if(!h.wort)return null;
  if(erster&&am==='bericht'&&n&&!h.akte)return'akte';
  if(erster&&am==='pruefen'&&!h.abgeben)return'abgeben';
  if(erster&&am==='nacht'&&!S.nacht.teller&&!h.nacht)return'nacht';
  if(am==='bericht'&&!n&&!h.vorschrift&&vorschriften(S).length>1)return'vorschrift';
  if(am==='bericht'&&n===1&&!h.besuch&&besucht())return'besuch';
  return null;
}
const besucht=()=>S.post.mass.find(m=>m[0]!=='mi')?.[0];
function frage(i){
  const f=FRAGEN[i],wen=i==='besuch'&&besucht(),t=wen==='th'?f.selbst:wen?f.t.replace('{n}',LEUTE[wen].n):f.t;
  baue(S.phase==='nacht'?'haus':'amt','nacht frage',`${f.klebe?`<div class="wand">${klebe()}${katze('lugt da')}</div>`:''}${sprechblase('th',t)}
  <div class="still"><b>${SAGT.still}</b><p>${f.zurueck?f.e.replace('{zurueck}',f.zurueck[STUFEN[S.st].fest?1:0]):f.e}</p></div>
  <div class="leiste zwei"><button type="button" class="go alt" id="f-aus">${SAGT.genug}</button><button type="button" class="go" id="f-ok">${f.a}</button></div>`);
  if(f.zeigt)$('spiel').dataset.zeigt=f.zeigt;
  KLANG.klopfen();
  const fertig=was=>()=>{M.erkl[i]=1;if(was)M.erkl.aus=1;KLANG.antwort();weiter()};
  $('f-ok').onclick=fertig();$('f-aus').onclick=fertig(1);
}

function lageText(v){
  if(SAGT.spaet[S.tag])return SAGT.spaet[S.tag];
  if(v>=100&&!blind())return SAGT.drueber;
  if(S.phase!=='post'&&!blind()&&morgenZuDuenn(S,v))return SAGT.drunter;
  return stufenwort(SAGT.lage,v);
}
function anzeigen(){
  const v=!blind()&&['bericht','pruefen','fuehrung'].includes(S.phase)?aussicht(S):S.akte,g=q('.geist');
  q('.marke').style.left=S.akte+'%';g.style.left=Math.min(100,v)+'%';g.hidden=Math.round(v)===Math.round(S.akte);
  q('.skala').classList.toggle('not',zaehlt(S)&&(v>=85||v<=15));
  const t=lageText(v);if($('a-wort').textContent!==t)$('a-wort').textContent=t;
  $('a-sr').textContent=`Akte ${Math.round(S.akte)} von 100. Antippen, um hineinzusehen.`;
  const h=$('heim');h.setAttribute('aria-valuenow',Math.round(S.zuhause));h.querySelector('span').textContent=stufenwort(SAGT.heim,S.zuhause);h.setAttribute('aria-valuetext',stufenwort(SAGT.heim,S.zuhause));q('.f',h).style.transform=`translateY(${36-S.zuhause*.36}px)`;
}

/* ---------- Morgens: Dienstpost ---------- */
const massnahmen=l=>l.length?`<h3>${POST.massnahmen}</h3><ul class="mass">${l.map(([i,st])=>`<li>${kopf(i,st)}<p>${MASSNAHMEN[i][st-1]}</p></li>`).join('')}</ul>`:'';
const ruege=p=>VORSCHRIFTEN.find(v=>v.p===p).ruege;
function post(){
  const p=S.post,gruss=S.tag===1?ausPlenum():'',n=p.fehlt,t=S.tag-1,v=VORSCHRIFTEN[t],brief=POST.brief[S.tag],ruegen=p.verstoss.map(x=>'Rüge: '+ruege(x));
  const text=brief?[...brief.slice(0,1),...ruegen,...brief.slice(1)]:[POST[p.urteil],...ruegen,n?POST.fehlt[+(n>1)].replace('{n}',n):'',POST.schwund[t]].filter(Boolean);
  text.push(...nebenpost(S));
  baue('amt','post',`<h2 class="tag">Tag ${S.tag}<small>${TAGE[t].titel}</small></h2><p class="erzaehlt">${POST.lage[t]}</p>${gruss?`<div class="gruss">${gruss.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
  <article class="brief"><header><b>${POST.kopf}</b><span>${POST.vermerk}</span></header>${text.map(t=>`<p${t.startsWith('Rüge')?' class="ruege"':''}>${t}</p>`).join('')}${massnahmen(p.mass)}${v?`<div class="vorschrift"><b>${POST.neu}</b><p>${v.t}</p></div>`:''}<footer>${POST.fuss[S.tag-1]}</footer></article>
  <div class="leiste"><button type="button" class="go" id="b-auf">${POST.knopf[t]}</button></div>`);
  if(t)KLANG.papier();
  $('b-auf').onclick=()=>{KLANG.papier();gelesen(S);weiter()};
}

/* ---------- Tagsüber: Zettel ---------- */
const klebe=()=>{const l=vorschriften(S);return l.length?`<aside class="klebe"><b>Vorschriften</b>${l.map(v=>`<span>${v.kurz}</span>`).join('')}</aside>`:'<span></span>'};
/* Was im Katzenklo liegt, heute und insgesamt. Ab und zu liegt da auch etwas Fremdes. */
const imKlo=()=>S.weg.length+S.zettel.filter(z=>z.wo==='weg').length;
/* Ein Satz mit zwei Wörtern zum Antippen, im Bericht und beim Vorlesen */
const wort=(z,p)=>ZETTEL[z.id].w[p][z.w[p]];
const woerter=(z,fest)=>ZETTEL[z.id].t.replace(/\{([01])\}/g,(_,p)=>`<span class="wort s${z.w[p]}${fest?' fest"':`" role="button" tabindex="0" data-p="${p}"`}>${wort(z,p)}</span>`);
function antippbar(f){for(const w of buehne.querySelectorAll('.wort[data-p]')){const t=()=>f(w,+w.dataset.p);w.onclick=t;w.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}}}
let gesagt='',fort=false;
/* Nach dem zweiten Zettel klopft es. Hat Foucault da gerade etwas Besonderes gefunden, klopft es einen Zettel später. geklopftBei merkt sich, wo das war. */
const BESONDERES=[...Object.values(SAGT.fremd),KICKER.danach];
let geklopftBei={};
function klopfText(n){
  const t=TAGE[S.tag-1].klopft,da=geklopftBei[S.tag]??n;
  if(!t||n<2||n>3||da!==n||BESONDERES.includes(gesagt))return'';
  geklopftBei[S.tag]=n;return t;
}
function bericht(){
  const z=S.zettel[S.i],i=wer(z.id),st=stand(S,i),erledigt=S.zettel.filter(x=>x.wo).length,letzter=TAGE[S.tag-1].letzter;
  const klopft=klopfText(erledigt);
  const tipp=letzter?SAGT.letzter:klopft||gesagt||(S.tag===1&&erledigt<2&&!blind()?summe(z.w)?SAGT.tipp2:SAGT.tipp:'');
  baue('amt','bericht',`<div class="wand">${klebe()}${katze('lugt')}</div>
  <div class="brett"><article id="zettel"><div class="foto">${kopf(i,st)}<div><h2>${LEUTE[i].n}</h2><p>${st?'Akte: '+SAGT.stufen[st]:LEUTE[i].s}</p></div>${letzter?'':`<small>${erledigt+1} von ${S.zettel.length}</small>`}</div><p class="satz${satz(z.id,[2,2]).length>82?' lang':''}">${woerter(z)}</p><b id="druck" aria-hidden="true"></b></article></div>
  <p id="tipp" role="status">${tipp}</p>
  <div class="leiste zwei"><button type="button" class="go alt" id="b-weg">Ins Katzenklo</button><button type="button" class="go rot" id="b-akt">${letzter?'Abschicken':'In den Bericht'}</button></div>`);
  if(klopft&&!TAGE[S.tag-1].stumm)KLANG.klopfen();gesagt='';
  $('b-weg').onclick=()=>ab('weg');$('b-akt').onclick=()=>ab('akte');
  antippbar(spitzZu);ziehen($('zettel'),ab);
}
/* Noa und Karim: Was mensch auch versucht, der Zettel bleibt liegen. Weiter geht es nur im Keller. */
const tisch=`<svg viewBox="2 16 108 90" aria-hidden="true"><path d="M18 62l-6 40M94 62l6 40" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M6 34h100l-8 34H14Z" fill="#8a5a2b" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M16 39h80l-5 20H21Z" fill="#3f9a5b"/><path d="M56 39v20" stroke="#fff" stroke-width="2"/><g stroke="${I}" stroke-width="3" stroke-linecap="round"><path d="M32 22v46M48 22v46M64 22v46M80 22v46"/></g><g stroke="${I}" stroke-width="2"><path d="M28 43h8v10h-8ZM60 43h8v10h-8Z" fill="#d1281e"/><path d="M44 43h8v10h-8ZM76 43h8v10h-8Z" fill="#8ccdf2"/></g><circle cx="57" cy="53" r="3.500" fill="#fff" stroke="${I}" stroke-width="1.500"/></svg>`;
function kickern(){
  const k=KICKER;let n=0;
  baue('amt','bericht',`<div class="wand">${klebe()}${katze('lugt da')}</div>
  <div class="brett"><article id="zettel"><div class="foto"><span class="bildnis">${tisch}</span><div><h2>${k.n}</h2><p>${k.s}</p></div></div><p class="satz">${k.zettel.replace(/\{([01])\}/g,(_,p)=>`<span class="wort s0" role="button" tabindex="0" data-p="${p}">${k.w[p]}</span>`)}</p><b id="druck" aria-hidden="true"></b></article></div>
  <p id="tipp" role="status"></p>
  <div class="leiste zwei"><button type="button" class="go alt" id="b-akt">In den Bericht</button><button type="button" class="go" id="b-mit">${k.mit}</button></div>`);
  const sag=t=>{KLANG.nein();$('tipp').textContent=t};
  antippbar(w=>{if(gezogen)return;w.classList.remove('zittert');void w.offsetWidth;w.classList.add('zittert');sag(k.wort[n++%k.wort.length])});
  ziehen($('zettel'),wo=>{const e=$('zettel'),d=$('druck');d.className='';d.textContent='';e.style.transition='transform .25s cubic-bezier(.3,1.5,.5,1)';e.style.transform='';sag(k[wo])});
  $('b-akt').onclick=()=>ablage('akte');
  $('b-mit').onclick=()=>{KLANG.antwort();gesagt=k.danach;kickere(S);weiter()};
}
function spitzZu(w,p){
  if(fort||gezogen)return;
  const z=S.zettel[S.i],r=tippe(S,p),t=$('tipp');
  w.className='wort s'+z.w[p]+(r==='ok'?' neu':' zittert');w.textContent=wort(z,p);
  if(r!=='ok'){KLANG.nein();t.textContent=r==='hand'?SAGT.hand.replace('{n}',LEUTE[wer(z.id)].n):SAGT.voll}else{KLANG.tippen();if(S.tag===1&&!S.archiv.length&&!blind())t.textContent=SAGT.tipp2;else if([SAGT.hand.split('.')[0],SAGT.voll].some(x=>t.textContent.startsWith(x)))t.textContent=''}
  anzeigen();merk();
}
let streu=0,ablage=null; /* ablage: wohin Wischen und Pfeiltasten gerade führen */
function ab(wo){
  if(fort||S.phase!=='bericht'||!$('zettel'))return;fort=true;
  const e=$('zettel'),d=$('druck');d.textContent=wo==='akte'?'Erfasst':'Nie passiert';d.className=wo;e.style.transition='';e.style.transform='';
  if(wo==='akte')KLANG.stempel();else KLANG.streu();
  q('.lugt').classList.add('da');
  setTimeout(()=>e.classList.add('fort',wo),ruhig.matches?0:380);
  spaeter(()=>{fort=false;lege(S,wo);if(wo==='weg')gesagt=SAGT.fremd[imKlo()]||SAGT.katze[streu++%SAGT.katze.length];weiter()},ruhig.matches?350:680);
}
/* Wischen. Ein kurzer Tipp auf ein Wort bleibt ein Tipp, erst nach ein paar Pixeln hängt der Zettel am Finger. */
let gezogen=false;
function ziehen(e,f){
  let z=null;ablage=f;
  e.onpointerdown=p=>{if(z&&z.id!==p.pointerId)return;gezogen=false;z=null;if(!fort&&!p.button)z={id:p.pointerId,x:p.clientX,dx:0}};
  e.onpointermove=p=>{
    if(!z||p.pointerId!==z.id)return;
    if(!p.buttons){if(!gezogen)z=null;return} /* Die Maus wurde draußen losgelassen */
    z.dx=p.clientX-z.x;
    if(!gezogen){if(Math.abs(z.dx)<10)return;gezogen=true;try{e.setPointerCapture(z.id)}catch{}e.style.transition='none'}
    e.style.transform=`translateX(${z.dx}px) rotate(${z.dx*.04}deg)`;
    const d=$('druck');d.className=(z.dx>0?'akte':'weg')+' halb';d.textContent=z.dx>0?'Erfasst':'Nie passiert';d.style.opacity=klemm((Math.abs(z.dx)-20)/70,0,1);
  };
  e.onpointerup=e.onpointercancel=e.onlostpointercapture=p=>{
    if(!z||p.pointerId!==z.id)return;const dx=z.dx,ok=gezogen&&p.type==='pointerup'&&Math.abs(dx)>Math.min(100,e.offsetWidth*.28);z=null;
    setTimeout(()=>gezogen=false);
    if(!gezogen)return;const d=$('druck');d.style.opacity='';
    if(ok)return f(dx>0?'akte':'weg');
    d.className='';d.textContent='';e.style.transition='transform .25s cubic-bezier(.3,1.5,.5,1)';e.style.transform='';
  };
}

/* ---------- Tagsüber: durchlesen und abgeben ---------- */
function pruefen(){
  const g=S.zettel.map((z,i)=>[z,i]),drin=g.filter(([z])=>z.wo==='akte'),weg=g.filter(([z])=>z.wo==='weg');
  const zeile_=([z,i])=>`<li><button type="button" data-i="${i}">${satz(z.id,z.w)}</button></li>`;
  baue('amt','pruefen',`<div class="wand">${klebe()}${katze('lugt')}</div>
  <article class="brief"><header><b>Bericht Nr. ${S.tag}</b><span>Objekt: besetztes Haus. Verfasser: Kollege M. Ort: unter Verschluss.</span></header>${drin.length?`<ol>${drin.map(zeile_).join('')}</ol>`:'<p>Keine Vorkommnisse.</p>'}<footer>Zum Ändern eine Zeile antippen.</footer></article>
  ${weg.length?`<div class="streu"><b>Im Katzenklo</b><ul>${weg.map(zeile_).join('')}</ul></div>`:''}
  ${gesagt?`<p id="tipp" role="status">${gesagt}</p>`:''}
  <div class="leiste"><button type="button" class="go rot" id="b-gib">Bericht abgeben</button></div>`);
  gesagt='';
  for(const b of buehne.querySelectorAll('[data-i]'))b.onclick=()=>{KLANG.papier();hole(S,+b.dataset.i);weiter()};
  $('b-gib').onclick=()=>{KLANG.stempel();einreichen(S);weiter()};
}
/* Alle im Haus zum Antippen, unten der Ausweg */
function namen(frage,hinweis,ausweg,f){
  baue('amt','fuehrung',`<h2>${frage}</h2><p class="erzaehlt">${hinweis}</p>
  <div class="reihe">${bekannt(S).map(i=>`<button type="button" data-i="${i}">${kopf(i,stand(S,i))}<span>${i==='mi'?'Ich':LEUTE[i].n}</span></button>`).join('')}</div>
  <div class="leiste"><button type="button" class="go alt" data-i="keiner">${ausweg}</button></div>`);
  for(const b of buehne.querySelectorAll('button[data-i]'))b.onclick=()=>{KLANG.stempel();f(b.dataset.i);weiter()};
}
function fuehrung(){namen(FUEHRUNG.frage,FUEHRUNG.hinweis,FUEHRUNG.keiner,i=>benenne(S,i))}

/* ---------- Jemensch will etwas ---------- */
const sprechblase=(i,t,name=true)=>`<div class="redet">${kopf(i)}<div class="blase" role="status">${name?`<b>${LEUTE[i].n}</b>`:''}<p>${t}</p></div></div>`;
function danach(i,t){
  baue('haus','nacht schlaf',`${sprechblase(i,t,false)}<div class="leiste"><button type="button" class="go" id="b-und">Weiter</button></div>`);
  $('b-und').onclick=()=>{KLANG.papier();nachEreignis(S);weiter()};
}
function ereignis_(){
  const e=EREIGNISSE[S.tag];
  if(S.antwort!==null)return danach(e.wer,e.a[S.antwort][2]);
  baue('haus','nacht',`${sprechblase(e.wer,e.t)}<div class="antworten">${e.a.map((a,k)=>`<button type="button" class="go alt" data-a="${k}">${a[0]}</button>`).join('')}</div>`);
  KLANG.klopfen();
  for(const b of buehne.querySelectorAll('[data-a]'))b.onclick=()=>{KLANG.antwort();ereignis(S,+b.dataset.a);weiter()};
}
function ausschuss(){
  const a=S.antwort,x=AUSSCHUSS;
  if(a!==null)return danach(a==='keiner'?'ma':a,a==='keiner'?x.vertagt:x[a]||x.person.replaceAll('{n}',LEUTE[a].n));
  namen(x.frage,x.hinweis,x.keiner,i=>beschuldige(S,i));
}

/* ---------- Tag 9: Alle lesen mit ---------- */
let sitzt=false; /* Beim ersten Blatt setzt sich Micha erst mal dazu */
function lesung(){
  if(!S.i&&S.lesung[0].ja===null&&!sitzt){
    baue('haus','nacht schlaf',`${sprechblase('ka',LESUNG.auftakt,false)}<div class="leiste"><button type="button" class="go" id="b-und">${LESUNG.auf}</button></div>`);
    $('b-und').onclick=()=>{sitzt=true;KLANG.papier();lesung()};return;
  }
  const e=S.lesung[S.i],i=wer(e.id),x=LESUNG[i],fertig=e.ja!==null;
  baue('haus','lesung',`${sprechblase(i,fertig?x[e.ja?1:2]:x[0],!fertig)}
  <article class="brief"><header><b>Akte, Blatt ${S.i+1}</b><span>${LEUTE[i].n}, Tag ${e.tag}</span></header><p class="satz">${woerter(e,fertig)}</p></article>
  ${fertig?'':`<p id="tipp" role="status">${LESUNG.tipp}</p>`}
  <div class="leiste${fertig?'':' zwei'}">${fertig?'<button type="button" class="go" id="b-und">Weiter</button>':`<button type="button" class="go alt" id="b-steht">${LESUNG.nein}</button><button type="button" class="go gruen" id="b-war">${LESUNG.ja}</button>`}</div>`);
  if(fertig)return $('b-und').onclick=()=>{KLANG.papier();naechster(S);weiter()};
  const war=()=>$('b-war').classList.toggle('blass',summe(e.w)>0);war();
  antippbar((w,p)=>{zurueck(S,p);w.className='wort neu s'+e.w[p];w.textContent=wort(e,p);KLANG.tippen();war();merk()});
  $('b-war').onclick=()=>{if(stehe(S,true)){KLANG.sauber();weiter()}else{KLANG.nein();$('tipp').textContent=LESUNG.noch}};
  $('b-steht').onclick=()=>{KLANG.stempel();stehe(S,false);weiter()};
}

/* ---------- Nachts: Abwasch ---------- */
function nacht(){
  const x=szeneJetzt(S),N=NAECHTE[S.tag-1],n=S.nacht.teller,fertig=n>=3,[i,t]=zeile(S,Math.min(n,2));
  baue('haus','nacht'+(N.art==='licht'&&!fertig?' dunkelheit':''),`${n?fertig&&N.frage?`<p class="erzaehlt">${N.frage}</p>`:'':`<p class="erzaehlt">${N.auftakt}</p>`}
  ${sprechblase(i,t)}
  ${fertig?`<div class="antworten">${x.a.map((a,k)=>`<button type="button" class="go alt" data-a="${k}">${a[0]}</button>`).join('')}</div>`
  :`<div class="spuele"><canvas id="teller" role="img" aria-label="Schmutziges Geschirr"></canvas><div class="neben"><p><span id="t-nr">${n+1} von 3</span><br><b>${N.teller?N.teller[n]:TELLER[((S.tag-1)*3+n)%TELLER.length]}</b></p><button type="button" id="b-schrubb">Schrubben</button></div></div>`}`);
  if(fertig){
    for(const b of buehne.querySelectorAll('[data-a]'))b.onclick=()=>{KLANG.antwort();antworte(S,+b.dataset.a);weiter()};
  }else geschirr($('teller'),$('b-schrubb'),{art:N.art||'teller',n,nr:(S.tag-1)*3+n,
    saetze:S.archiv.length?[...S.archiv].sort((a,b)=>summe(b.w)-summe(a.w)).map(a=>kern(a.id,a.w)):['Keine Vorkommnisse.'],
    sauber(){gespuelt(S);merk();anzeigen();KLANG.sauber();spaeter(nacht,n===0?900:700)},
    nochmal(){KLANG.streu();$('t-nr').textContent=SAGT.abgetrocknet}});
}
function schlaf(){
  const x=szeneJetzt(S),a=x.a[S.nacht.antwort],N=NAECHTE[S.tag-1];
  baue('haus','nacht schlaf',`${sprechblase(x.wer,a[2],false)}
  ${N.schluss?`<p class="erzaehlt">${N.schluss}</p>`:''}
  <div class="leiste"><button type="button" class="go" id="b-licht">${N.knopf||'Licht aus'}</button></div>`);
  $('b-licht').onclick=e=>{e.currentTarget.disabled=true;KLANG.licht();const b=$('spiel');b.classList.add('dunkel');spaeter(()=>{b.classList.remove('dunkel');schlafe(S);weiter()},ruhig.matches?50:650)};
}
/* ---------- Akten ---------- */
function aktenHtml(){
  const l=Object.keys(LEUTE).filter(i=>S.archiv.some(a=>wer(a.id)===i)||S.punkte[i]);
  return `<dl class="bilanz"><div><dd>0</dd><dt>${SAGT.bilanz[0]}</dt></div><div><dd>${hergestellt(S).length}</dd><dt>${SAGT.bilanz[1]}</dt></div></dl>`+
  (l.length?`<ul class="mappen">${l.map(i=>{const st=stand(S,i);return `<li class="st${st}">${kopf(i,st)}<div><h3>${i==='mi'?'Kollege M.':LEUTE[i].n}</h3><b class="stufe">${SAGT.stufen[st]}</b>${S.archiv.filter(a=>wer(a.id)===i).map(a=>`<p>Tag ${a.tag}: ${satz(a.id,a.w)}</p>`).join('')}</div></li>`}).join('')}</ul>`:'<p>Noch ist die Akte leer. Alle hier sind nur Leute.</p>');
}
$('b-akte').onclick=()=>{const d=q('#akten .inh');d.innerHTML=`<h2>Die Akte</h2>${aktenHtml()}<div class="kn"><button type="button" class="go zu">Zuklappen</button></div>`;balken(d);KLANG.papier();auf($('akten'))};
for(const d of ['akten','regeln','sammlung'])$(d).addEventListener('close',neuesBild);
for(const d of ['akten','regeln','sammlung'])$(d).addEventListener('click',e=>{if(e.target.closest('.zu')||e.target===$(d))$(d).close()});

/* ---------- Ende ---------- */
function zeugnis(){
  const z=ZEUGNIS;
  return `<article class="brief"><header><b>Dienstliche Beurteilung</b><span>${POST.kopf}</span></header><p>${stufenwort(z.akte,S.akte)}</p><p>${stufenwort(z.heim,S.zuhause)}</p><p>${z.ruegen[Math.min(2,S.ruegen)]}</p><footer>${POST.fuss[S.tag-1]}</footer></article>`;
}
const woran=()=>`<div class="kuehl"><b>${SAGT.woran}</b>${gruende(S).map(i=>`<p>${SAGT.gruende[i].replace('{n}',LEUTE[S.verraten]?.n||'')}</p>`).join('')}</div>`;
/* Alle Enden, die gefundenen mit Namen */
function enden(){
  const d=q('#sammlung .inh'),ids=Object.keys(ENDEN);
  d.innerHTML=`<h2>Ausgänge</h2><p>${M.enden.length} von ${ids.length} gefunden.</p><ul class="enden-liste">${ids.map(i=>M.enden.includes(i)?`<li data-i="${i}">${kopf(ENDEN[i].wer)}<b>${ENDEN[i].n}</b></li>`:`<li class="zu-akte"><b>${SAGT.zu}</b></li>`).join('')}</ul><div class="kn"><button type="button" class="go zu">Zurück</button></div>`;
  for(const e of d.querySelectorAll('[data-i]'))e.style.setProperty('--c',ENDEN[e.dataset.i].c);
  auf($('sammlung'));
}
function ende(){
  const x=ENDEN[S.aus],neuE=!M.enden.includes(S.aus);if(neuE)M.enden.push(S.aus);M.letzt=S.aus;merk();
  $('ende').style.setProperty('--c',x.c);q('#ende .kunst').innerHTML=kopf(x.wer,S.aus==='selbst'?1:0);
  const d=q('#ende .inh');
  d.innerHTML=`<h2>${x.n}</h2>${x.t.map(t=>`<p>${t}</p>`).join('')}${S.aus==='befoerdert'?zeugnis():S.aus==='raus'?woran():''}
  <div class="kn"><button type="button" class="go" id="e-neu">Noch mal von vorn</button><button type="button" class="go alt" id="e-teil" aria-expanded="false" aria-controls="e-karte">Ergebnis teilen</button><button type="button" class="go alt" id="e-kopie">Akte kopieren</button><button type="button" class="go alt" id="e-enden">Alle Enden</button><button type="button" class="go alt" id="e-start">Startseite</button></div>
  <section id="e-karte" class="teil" aria-label="Ergebnis teilen" hidden></section>
  <p class="klein">${neuE?'Neues Ende.':'Kennst du schon.'} ${M.enden.length} von ${Object.keys(ENDEN).length} gefunden. Dienstgrad: ${GRADE[S.st].n}.</p>
  <h3>Das hast du hergestellt</h3>${aktenHtml()}`;
  balken($('ende'));zeig('ende');$('ende').scrollTop=0;if(!KLANG.kennt(S.aus))KLANG.ende(['bleib','geheim'].includes(S.aus));
  $('e-enden').onclick=enden;$('e-neu').onclick=beginne;$('e-start').onclick=()=>zeig('start');
  const lauf=S;$('e-teil').onclick=()=>{const k=$('e-karte');k.hidden=!k.hidden;$('e-teil').setAttribute('aria-expanded',!k.hidden);if(!k.hidden){teilkarte(k,offen=>ergebniskarte(lauf,offen),offen=>ergebnisbild(lauf,offen),'Verdeckt-Dienstausweis');k.scrollIntoView({block:'nearest'})}};
  $('e-kopie').onclick=async()=>{
    const t=`AKTE, Objekt: besetztes Haus\n\n${S.archiv.map(a=>`Tag ${a.tag}: ${satz(a.id,a.w)}`).join('\n')||'Keine Vorkommnisse.'}\n\n${SAGT.bilanz[0]}: 0\n${SAGT.bilanz[1]}: ${hergestellt(S).length}\n\nDienstgrad: ${GRADE[S.st].n}\nAusgang: ${x.n}`;
    try{await navigator.clipboard.writeText(t);$('e-kopie').textContent='Akte kopiert'}catch{$('e-kopie').textContent='Kopieren blockiert'}
  };
}

/* ---------- Knöpfe ---------- */
const beginne=()=>{S=neu(M.st);sitzt=false;gesagt='';fort=false;geklopftBei={};weiter()};
$('b-los').onclick=()=>{if(S&&!S.aus)weiter();else beginne()};
$('b-vorn').onclick=e=>{const b=e.currentTarget;if(b.dataset.sicher){S=null;merk();startbild();$('b-los').focus()}else{b.dataset.sicher=1;b.textContent='Wirklich?';neuesBild()}};
/* Drei Zustände: an, aus, und „an, aber der Browser wartet noch auf ein Antippen“. Im dritten schaltet der Knopf nichts aus, sondern die Musik ein. */
let tonstand;
function tonwort(){
  const z=KLANG.leise?'aus':view==='start'&&KLANG.wartet?'wartet':'an';if(z===tonstand)return;tonstand=z;
  $('b-ton').textContent=z==='aus'?'Ton an':'Ton aus';
  const b=$('b-ton2');b.className=z;b.setAttribute('aria-label',z==='an'?'Ton ausschalten':z==='aus'?'Ton einschalten':'Musik starten');
  b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="${I}"/>${z==='aus'?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.500q3 3.500 0 7M20 6q5 6 0 12"/>'}</svg>${z==='wartet'?'<span>Musik an</span>':''}`;
}
KLANG.beiWechsel=tonwort;
const tonknopf=()=>{KLANG.leise=!KLANG.leise;merk();musik();KLANG.ton(440)};
$('b-ton').onclick=tonknopf;$('b-ton2').onclick=()=>{if(KLANG.wartet)musik();else tonknopf()};
const menue=()=>{$('b-frag').textContent='Thorsten soll noch mal alles fragen';$('b-haus').hidden=view==='start';auf($('regeln'))};
$('b-frag').onclick=()=>{M.erkl={};merk();$('b-frag').textContent='Er klopft, wenn du neu anfängst'};
$('b-regeln').onclick=$('b-menue').onclick=menue;$('b-enden').onclick=enden;
$('b-haus').onclick=()=>{$('regeln').close();zeig('start')};
addEventListener('keydown',e=>{
  if(view!=='spiel'||S?.phase!=='bericht'||e.altKey||e.ctrlKey||e.metaKey||q('dialog[open]')||e.repeat)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if($('zettel'))ablage(e.key==='ArrowLeft'?'weg':'akte')}
});
/* Zwei offene Tabs: Wer zurückkommt, spielt mit dem weiter, was zuletzt gespeichert wurde, statt es zu überschreiben */
function abgleich(){
  if(document.hidden)return;
  let t;try{t=localStorage.getItem(KEY)}catch{return}
  if(t===gespeichert)return;
  lade();for(const d of document.querySelectorAll('dialog[open]'))d.close();zeig('start');
}
addEventListener('visibilitychange',()=>{abgleich();musik()});
addEventListener('storage',e=>{if(e.key===KEY||e.key===null)abgleich()});
/* Hat der Browser die Musik beim Laden nicht erlaubt, klappt es beim nächsten Tippen. Der Tonknopf kümmert sich um sich selbst. */
for(const x of ['click','pointerup','keydown'])addEventListener(x,e=>{if(!e.target.closest?.('#b-ton2,#b-ton'))musik()});
startbild();musik();tonwort();
/* Die übrigen Bilder schon mal holen, danach braucht das Spiel dafür kein Netz mehr */
addEventListener('load',()=>{for(const i of [...Object.keys(LEUTE),'be'])new Image().src=`bilder/figuren/${i}.webp`});
/* Für Tests und Neugierige in der Browserkonsole */
window.__verdeckt={spieler:KLANG.spieler,get S(){return S},set S(x){S=x},M,weiter};
}
