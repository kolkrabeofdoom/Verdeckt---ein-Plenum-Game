'use strict';
/* Alles, was mensch sieht, hört und antippt. Texte: texte.js, Regeln: regeln.js. */
{
const $=i=>document.getElementById(i),q=(s,o=document)=>o.querySelector(s),I='#17131a';
const ruhig=matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- Speicher ---------- */
const KEY='verdeckt-1';
let S=null;
const M={enden:[],leise:false};
const merk=()=>{try{localStorage.setItem(KEY,JSON.stringify({...M,lauf:S&&!S.aus?S:null}))}catch{}};
try{
  const r=JSON.parse(localStorage.getItem(KEY))||{};
  M.leise=r.leise===true;M.enden=Array.isArray(r.enden)?[...new Set(r.enden)].filter(i=>typeof i==='string'&&Object.hasOwn(ENDEN,i)):[];
  S=r.lauf?heil(r.lauf):null;
}catch{}

/* ---------- Geräusche ---------- */
let ac;
const mitTon=f=>{if(M.leise)return;try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();f(ac,ac.currentTime)}catch{}};
const ton=(f,d=.09,art='triangle',v=.08,ziel)=>mitTon((a,t)=>{
  const o=a.createOscillator(),g=a.createGain();o.type=art;o.frequency.setValueAtTime(f,t);if(ziel)o.frequency.exponentialRampToValueAtTime(ziel,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start();o.stop(t+d)});
/* Gefiltertes Rauschen. huelle sagt, wie laut es von 0 (Anfang) bis 1 (Ende) ist */
const rauschen=(dauer,art,hz,laut,huelle)=>mitTon(a=>{
  const l=a.sampleRate*dauer|0,b=a.createBuffer(1,l,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*huelle(i/l);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type=art;f.frequency.value=hz;g.gain.value=laut;s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start()});
const KLANG={
  tippen:()=>{rauschen(.035,'highpass',2600,.3,x=>1-x);ton(180,.03,'square',.03)},
  stempel:()=>{rauschen(.16,'lowpass',420,1.3,x=>(1-x)**3);ton(90,.14,'sine',.35,50)},
  streu:()=>{for(let i=0;i<3;i++)setTimeout(()=>rauschen(.13,'bandpass',3200,.35,x=>Math.sin(Math.PI*x)),i*130)},
  papier:()=>rauschen(.22,'bandpass',4200,.16,x=>Math.sin(Math.PI*x)*(.4+Math.random())),
  klopfen:()=>[0,170,340].forEach(t=>setTimeout(()=>ton(150,.07,'sine',.35,80),t)),
  schrubben:()=>rauschen(.1,'bandpass',1500,.1,x=>Math.sin(Math.PI*x)),
  sauber:()=>{ton(1180,.16,'sine',.06);setTimeout(()=>ton(1570,.3,'sine',.06),90)},
  nein:()=>ton(160,.18,'sawtooth',.05,110),
  ende:gut=>(gut?[330,392,494]:[294,247,196]).forEach((f,i)=>setTimeout(()=>ton(f,.3),i*170))
};

/* ---------- Musik ----------
   Ein Stück je Lage, von Linksradikaler Verdachtsfall. Lagen ohne Stück bleiben still. Wer wechselt, hört das alte ausklingen.
   von und bis: Schleife in Sekunden, genau auf Taktanfängen. Beim ersten Mal läuft das Stück ab Anfang, danach springt es von bis zu von zurück.
   Ohne beides läuft es ganz durch und fängt wieder an, mit einmal:1 ist danach Ruhe. */
const MUSIK={
  titel:{datei:'musik/besetzt.mp3',laut:.55},
  tag:{datei:'musik/ist-besetzt.mp3',laut:.3,von:9.34698,bis:78.53893},
  nacht:{datei:'musik/der-gute-lappen.mp3',laut:.4,von:5.40798,bis:60.25968},
  behrens:{datei:'musik/grosseinsatz.mp3',laut:.5,einmal:1}
};
const spieler={};let laeuft=null;
/* Ganze Lieder spielt der Browser selbst ab */
function lied(m){
  const a=Object.assign(new Audio(m.datei),{loop:!m.einmal,volume:m.einmal?m.laut:0});let uhr,soll=false,vorbei=false;a.onended=()=>{vorbei=true};
  /* Gezählt statt gemessen: Auf dem iPhone lässt sich die Lautstärke nicht verstellen, und sonst käme das Ausblenden nie an */
  const halt=()=>{clearInterval(uhr);a.pause();if(m.einmal)a.currentTime=0;a.volume=m.einmal?m.laut:0};
  const blende=ziel=>{const von=a.volume;let n=0;clearInterval(uhr);uhr=setInterval(()=>{a.volume=klemm(von+(ziel-von)*++n/20,0,1);if(n<20)return;clearInterval(uhr);if(!soll)halt()},45)};
  return{get spielt(){return soll&&(vorbei||!a.paused)},an(){soll=true;vorbei=false;a.play().then(()=>{if(!soll)halt();else if(!m.einmal)blende(m.laut)}).catch(()=>{})},aus(sofort){soll=false;vorbei=false;if(sofort)halt();else blende(0)}};
}
/* Schleifen laufen über Web Audio, denn nur das springt ohne Lücke zurück. Ohne Server geht das nicht, dann spielt der Browser sie wie ein Lied. */
function schleife(m){
  let ton=null,holt=null,quelle=null,g,ersatz=null,soll=false,schon=false;
  const los=()=>{
    if(!soll||quelle||!ton)return;
    g=ac.createGain();g.gain.setValueAtTime(.001,ac.currentTime);g.gain.linearRampToValueAtTime(m.laut,ac.currentTime+1.2);g.connect(ac.destination);
    quelle=ac.createBufferSource();Object.assign(quelle,{buffer:ton,loop:true,loopStart:m.von,loopEnd:m.bis});quelle.connect(g);quelle.start(0,schon?m.von:0);schon=true;
  };
  return{get spielt(){return soll&&(ersatz?ersatz.spielt:!!quelle&&ac.state==='running')},
    an(){
      soll=true;if(ersatz)return ersatz.an();
      try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{return}
      holt??=fetch(m.datei).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>{ton=b}).catch(()=>{ersatz=lied(m);if(soll)ersatz.an()});
      los();holt.then(los);
    },
    aus(sofort){
      soll=false;if(ersatz)return ersatz.aus(sofort);if(!quelle)return;
      const t=ac.currentTime,d=sofort?.03:.9;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(.0001,t+d);quelle.stop(t+d);quelle=null;
    }};
}
const lage=()=>view==='start'||view==='ende'?view==='ende'&&MUSIK[S?.aus]?S.aus:'titel':$('spiel').dataset.welt==='haus'?'nacht':'tag';
function musik(){
  const still=M.leise||document.hidden,l=still?null:lage(),m=MUSIK[l];
  if(laeuft&&laeuft!==l){spieler[laeuft].aus(still);laeuft=null}
  if(!m)return;
  spieler[l]??=m.bis?schleife(m):lied(m);laeuft=l;
  if(!spieler[l].spielt)spieler[l].an(); /* Browser erlauben Musik erst nach einem Tippen, siehe ganz unten */
}

/* ---------- Bilder ---------- */
/* Foucaults Pupillen sind extra, weil sie sich bewegen */
const katze=(k='')=>`<svg class="katze ${k}" viewBox="0 0 822 826" preserveAspectRatio="${k?'xMidYMin slice':'xMidYMax meet'}" aria-hidden="true"><image width="822" height="826" href="bilder/figuren/ka.webp"/><g transform="scale(5.1) translate(-16.800 -9)"><g class="pup"><path d="M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z" fill="#000"/></g></g></svg>`;
/* Ab „auffällig“ liegt ein Balken über den Augen */
const kopf=(i,st=0)=>`<span class="bildnis st${st}" data-wer="${i}">${i==='ka'?katze():`<img src="bilder/figuren/${i}.webp" alt="">`}${st?'<i class="balken"></i>':''}</span>`;
const balken=o=>{for(const b of o.querySelectorAll('.bildnis'))b.style.setProperty('--auge',LEUTE[b.dataset.wer]?.a*100+'%')};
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
<svg x="6" y="318" width="152" height="152" viewBox="0 0 822 826" overflow="visible"><image width="822" height="826" href="bilder/figuren/ka.webp"/><g transform="scale(5.1) translate(-16.800 -9)"><g class="pup"><path d="M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z" fill="#000"/></g></g></svg>`;

/* ---------- Ansichten ---------- */
let view='start';
function zeig(v){
  view=v;for(const i of ['start','spiel','ende'])$(i).classList.toggle('on',i===v);
  if(v==='start')startbild();
  musik();
  $(v).focus({preventScroll:true});
}
function startbild(){
  $('b-los').textContent=S&&!S.aus?'Weiter observieren':'Dienst antreten';$('b-vorn').hidden=!(S&&!S.aus);$('b-vorn').textContent='Von vorn';delete $('b-vorn').dataset.sicher;$('b-enden').hidden=!M.enden.length;
  $('s-t').textContent=S&&!S.aus?`Du bist bei Tag ${S.tag} von ${TAGE.length}.`:M.enden.length?`${M.enden.length} von ${Object.keys(ENDEN).length} Enden gefunden.`:'Zehn Tage Dienst, rund eine halbe Stunde. Gespeichert wird unterwegs.';
}
const auf=d=>{if(!d.open)d.showModal();d.scrollTop=0};
const buehne=$('buehne');
/* Baut die Bühne neu auf. welt: amt (Klo) oder haus (Küche) */
function baue(welt,klasse,html){
  $('spiel').dataset.welt=welt;buehne.className=klasse;buehne.innerHTML=html;buehne.scrollTop=0;balken(buehne);anzeigen();musik();
}
const PHASE={post,bericht,pruefen,fuehrung,ereignis:ereignis_,ausschuss,lesung,nacht,schlaf};
function weiter(){merk();if(S.aus)ende();else{if(view!=='spiel')zeig('spiel');PHASE[S.phase]()}}

function lageText(v){
  if(SAGT.spaet[S.tag])return SAGT.spaet[S.tag];
  if(v>=100)return SAGT.drueber;
  if(S.phase!=='post'&&S.tag<8&&v-MASS.schwund[S.tag]<=0)return SAGT.drunter;
  return stufenwort(SAGT.lage,v);
}
function anzeigen(){
  const v=['bericht','pruefen','fuehrung'].includes(S.phase)?aussicht(S):S.akte,g=q('.geist');
  q('.marke').style.left=S.akte+'%';g.style.left=Math.min(100,v)+'%';g.hidden=Math.round(v)===Math.round(S.akte);
  q('.skala').classList.toggle('not',S.tag<9&&(v>=85||v<=15));
  const t=lageText(v);if($('a-wort').textContent!==t)$('a-wort').textContent=t;
  $('a-sr').textContent=`Akte ${Math.round(S.akte)} von 100. Antippen, um hineinzusehen.`;
  const h=$('heim');h.setAttribute('aria-valuenow',Math.round(S.zuhause));h.querySelector('span').textContent=stufenwort(SAGT.heim,S.zuhause);q('.f',h).style.transform=`translateY(${36-S.zuhause*.36}px)`;
}

/* ---------- Morgens: Dienstpost ---------- */
const massnahmen=l=>l.length?`<h3>${POST.massnahmen}</h3><ul class="mass">${l.map(([i,st])=>`<li>${kopf(i,st)}<p>${MASSNAHMEN[i][st-1]}</p></li>`).join('')}</ul>`:'';
const ruege=p=>VORSCHRIFTEN.find(v=>v.p===p).ruege;
function post(){
  const p=S.post,n=p.fehlt,t=S.tag-1,v=VORSCHRIFTEN[t],brief=POST.brief[S.tag],ruegen=p.verstoss.map(x=>'Rüge: '+ruege(x));
  const text=brief?[...brief.slice(0,1),...ruegen,...brief.slice(1)]:[POST[p.urteil],...ruegen,n?POST.fehlt[+(n>1)].replace('{n}',n):'',POST.schwund[t]].filter(Boolean);
  baue('amt','post',`<h2 class="tag">Tag ${S.tag}<small>${TAGE[t].titel}</small></h2><p class="erzaehlt">${POST.lage[t]}</p>
  <article class="brief"><header><b>${POST.kopf}</b><span>${POST.vermerk}</span></header>${text.map(t=>`<p${t.startsWith('Rüge')?' class="ruege"':''}>${t}</p>`).join('')}${massnahmen(p.mass)}${v?`<div class="vorschrift"><b>${POST.neu}</b><p>${v.t}</p></div>`:''}<footer>${POST.fuss}</footer></article>
  <div class="leiste"><button type="button" class="go" id="b-auf">${POST.knopf[t]}</button></div>`);
  if(t)KLANG.papier();
  $('b-auf').onclick=()=>{KLANG.papier();gelesen(S);weiter()};
}

/* ---------- Tagsüber: Zettel ---------- */
const klebe=()=>{const l=vorschriften(S);return l.length?`<aside class="klebe"><b>Vorschriften</b>${l.map(v=>`<span>${v.kurz}</span>`).join('')}</aside>`:'<span></span>'};
/* Was im Katzenklo liegt, heute und insgesamt. Ab und zu liegt da auch etwas Fremdes. */
const imKlo=()=>S.weg.length+S.zettel.filter(z=>z.wo==='weg').length;
const woerter=z=>ZETTEL[z.id].t.split(/(\{[01]\})/).map(t=>{const m=t.match(/^\{([01])\}$/);return m?`<span role="button" tabindex="0" class="wort s${z.w[m[1]]}" data-p="${m[1]}">${ZETTEL[z.id].w[m[1]][z.w[m[1]]]}</span>`:t}).join('');
let gesagt='',fort=false;
function bericht(){
  const z=S.zettel[S.i],i=wer(z.id),st=stand(S,i),erledigt=S.zettel.filter(x=>x.wo).length,letzter=TAGE[S.tag-1].letzter;
  const klopft=erledigt===2&&!gesagt;
  const tipp=letzter?SAGT.letzter:gesagt||(klopft?TAGE[S.tag-1].klopft:S.tag===1&&erledigt<2?summe(z.w)?SAGT.tipp2:SAGT.tipp:'');
  baue('amt','bericht',`<div class="wand">${klebe()}${katze('lugt')}</div>
  <div class="brett"><article id="zettel"><div class="foto">${kopf(i,st)}<div><h2>${LEUTE[i].n}</h2><p>${st?'Akte: '+SAGT.stufen[st]:LEUTE[i].s}</p></div>${letzter?'':`<small>${erledigt+1} von ${S.zettel.length}</small>`}</div><p class="satz${satz(z.id,[2,2]).length>82?' lang':''}">${woerter(z)}</p><b id="druck" aria-hidden="true"></b></article></div>
  <p id="tipp" role="status">${tipp}</p>
  <div class="leiste zwei"><button type="button" class="go alt" id="b-weg">Ins Katzenklo</button><button type="button" class="go rot" id="b-akt">${letzter?'Abschicken':'In den Bericht'}</button></div>`);
  if(klopft)KLANG.klopfen();gesagt='';
  $('b-weg').onclick=()=>ab('weg');$('b-akt').onclick=()=>ab('akte');
  for(const w of buehne.querySelectorAll('.wort')){w.onclick=()=>tipp_(w);w.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tipp_(w)}}}
  ziehen($('zettel'));
}
function tipp_(w){
  if(fort||gezogen)return;
  const p=+w.dataset.p,z=S.zettel[S.i],r=tippe(S,p),t=$('tipp');
  w.className='wort s'+z.w[p]+(r==='hand'?' zittert':' neu');w.textContent=ZETTEL[z.id].w[p][z.w[p]];
  if(r==='hand'){KLANG.nein();t.textContent=SAGT.hand.replace('{n}',LEUTE[wer(z.id)].n)}else{KLANG.tippen();if(S.tag===1&&!S.archiv.length)t.textContent=SAGT.tipp2;else if(t.textContent.startsWith('Deine Hand'))t.textContent=''}
  anzeigen();merk();
}
let streu=0;
function ab(wo){
  if(fort||S.phase!=='bericht')return;fort=true;
  const e=$('zettel'),d=$('druck');d.textContent=wo==='akte'?'Erfasst':'Nie passiert';d.className=wo;e.style.transition='';e.style.transform='';
  if(wo==='akte')KLANG.stempel();else{KLANG.streu();gesagt=SAGT.fremd[imKlo()+1]||SAGT.katze[streu++%SAGT.katze.length]}
  q('.lugt').classList.add('da');
  setTimeout(()=>e.classList.add('fort',wo),ruhig.matches?0:380);
  setTimeout(()=>{fort=false;if(view!=='spiel'||S.phase!=='bericht')return;lege(S,wo);weiter()},ruhig.matches?350:680);
}
/* Wischen. Ein kurzer Tipp auf ein Wort bleibt ein Tipp, erst nach ein paar Pixeln hängt der Zettel am Finger. */
let gezogen=false;
function ziehen(e){
  let z=null;
  e.onpointerdown=p=>{gezogen=false;if(!fort&&!p.button)z={id:p.pointerId,x:p.clientX,dx:0}};
  e.onpointermove=p=>{
    if(!z||p.pointerId!==z.id)return;z.dx=p.clientX-z.x;
    if(!gezogen){if(Math.abs(z.dx)<10)return;gezogen=true;e.setPointerCapture(z.id);e.style.transition='none'}
    e.style.transform=`translateX(${z.dx}px) rotate(${z.dx*.04}deg)`;
    const d=$('druck');d.className=(z.dx>0?'akte':'weg')+' halb';d.textContent=z.dx>0?'Erfasst':'Nie passiert';d.style.opacity=klemm((Math.abs(z.dx)-20)/70,0,1);
  };
  e.onpointerup=e.onpointercancel=p=>{
    if(!z||p.pointerId!==z.id)return;const dx=z.dx,ok=gezogen&&p.type==='pointerup'&&Math.abs(dx)>Math.min(100,e.offsetWidth*.28);z=null;
    setTimeout(()=>gezogen=false);
    if(!gezogen)return;const d=$('druck');d.style.opacity='';
    if(ok)return ab(dx>0?'akte':'weg');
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
  for(const b of buehne.querySelectorAll('[data-a]'))b.onclick=()=>{ton(330,.12,'triangle',.07,440);ereignis(S,+b.dataset.a);weiter()};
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
  const e=S.lesung[S.i],i=wer(e.id),x=LESUNG[i],fertig=e.ja!==null,worte=ZETTEL[e.id];
  const text=worte.t.split(/(\{[01]\})/).map(t=>{const m=t.match(/^\{([01])\}$/);return m?fertig?`<span class="wort fest s${e.w[m[1]]}">${worte.w[m[1]][e.w[m[1]]]}</span>`:`<span role="button" tabindex="0" class="wort s${e.w[m[1]]}" data-p="${m[1]}">${worte.w[m[1]][e.w[m[1]]]}</span>`:t}).join('');
  baue('haus','lesung',`${sprechblase(i,fertig?x[e.ja?1:2]:x[0],!fertig)}
  <article class="brief"><header><b>Akte, Blatt ${S.i+1}</b><span>${LEUTE[i].n}, Tag ${e.tag}</span></header><p class="satz">${text}</p></article>
  ${fertig?'':`<p id="tipp" role="status">${LESUNG.tipp}</p>`}
  <div class="leiste${fertig?'':' zwei'}">${fertig?'<button type="button" class="go" id="b-und">Weiter</button>':`<button type="button" class="go alt" id="b-steht">${LESUNG.nein}</button><button type="button" class="go gruen" id="b-war">${LESUNG.ja}</button>`}</div>`);
  if(fertig)return $('b-und').onclick=()=>{KLANG.papier();naechster(S);weiter()};
  const war=()=>$('b-war').classList.toggle('blass',summe(e.w)>0);war();
  for(const w of buehne.querySelectorAll('.wort')){
    const t=()=>{const p=+w.dataset.p;zurueck(S,p);w.className='wort neu s'+e.w[p];w.textContent=worte.w[p][e.w[p]];KLANG.tippen();war();merk()};
    w.onclick=t;w.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();t()}};
  }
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
    for(const b of buehne.querySelectorAll('[data-a]'))b.onclick=()=>{ton(330,.12,'triangle',.07,440);antworte(S,+b.dataset.a);weiter()};
  }else teller($('teller'),$('b-schrubb'),N.art||'teller',n,()=>{gespuelt(S);merk();anzeigen();KLANG.sauber();setTimeout(()=>{if(view==='spiel'&&S.phase==='nacht')nacht()},n===0?900:700)});
}
function schlaf(){
  const x=szeneJetzt(S),a=x.a[S.nacht.antwort],N=NAECHTE[S.tag-1];
  baue('haus','nacht schlaf',`${sprechblase(x.wer,a[2],false)}
  ${N.schluss?`<p class="erzaehlt">${N.schluss}</p>`:''}
  <div class="leiste"><button type="button" class="go" id="b-licht">${N.knopf||'Licht aus'}</button></div>`);
  $('b-licht').onclick=()=>{ton(700,.05,'square',.04,200);const b=$('spiel');b.classList.add('dunkel');setTimeout(()=>{b.classList.remove('dunkel');schlafe(S);weiter()},ruhig.matches?50:650)};
}
/* Geschirr zum Wischen: unten das Stück, darüber eine Schmutzschicht, aus der der Lappen Stücke herausnimmt.
   Je Art: r Größe, f wie weit der Schmutz reicht, n Flecken je Stück, g ihre Größe */
const SCHMUTZ=['#a8672c','#c23a22','#d9c08a','#e0cf8d','#8d1f4d','#c98a1b','#7f8f3a','#3f6b34','#dca951'],RAND=['#1d6fa5','#d1281e','#2f8a4c','#e08a00','#6a3fa0'];
const ART={
  teller:{r:.47,f:.72,n:[15,15,15],g:1},
  pfanne:{r:.41,f:.78,n:[22,16,9],g:1.1,farben:['#241a15','#5a3415','#a8672c']},
  tasse:{r:.33,f:.7,n:[9,9,9],g:.8,farben:['#8a5a2b','#8a5a2b','#8a5a2b']},
  glas:{r:.32,f:.65,n:[5,5,4],g:.9,farben:['#e5a100','#c23a5a','#3a5fa0']},
  nass:{r:.47,f:.72,n:[9,9,9],g:1},
  licht:{r:.47,f:.72,n:[11,11,11],g:1},
  eigener:{r:.47,f:.6,n:[4,1,1],g:.6},
  akte:{r:.47,f:.72,n:[14,13,0],g:1}
};
function teller(c,knopf,art,n,sauber){
  const g=Math.round(c.getBoundingClientRect().width)||240,dpr=Math.min(2,devicePixelRatio||1),x=c.getContext('2d'),s=document.createElement('canvas'),y=s.getContext('2d');
  c.width=c.height=s.width=s.height=g*dpr;x.scale(dpr,dpr);y.scale(dpr,dpr);
  const A=ART[art],blatt=art==='akte'&&n===2,nr=(S.tag-1)*3+n,R=g*A.r,m=g/2,farbe=A.farben?.[n]||SCHMUTZ[nr%SCHMUTZ.length],rand=RAND[(art==='eigener'?7:nr)%RAND.length],kreis=(k,a,b,r)=>{k.beginPath();k.arc(a,b,r,0,7)};
  let fertig=false,zellen=[],nachgelegt=art!=='nass',alle=0,finger=[m,m];
  const netz=g/22;
  /* Flecken mit dunklem Rand, nur innerhalb des Stücks */
  function klecker(zahl){
    const fl=[];for(let i=0;i<zahl;i++){const w=Math.random()*7,d=Math.sqrt(Math.random())*R*A.f;fl.push([m+Math.cos(w)*d,m+Math.sin(w)*d,g*(.05+Math.random()*.085)*A.g])}
    y.save();kreis(y,m,m,R*.97);y.clip();
    for(const [f,e] of [[I,g*.012],[farbe,0]]){y.fillStyle=f;for(const [a,b,r] of fl){kreis(y,a,b,r+e);y.fill();kreis(y,a+r*.9,b+r*.5,r*.45+e);y.fill()}}
    y.fillStyle=art==='pfanne'?'#ffffff22':'#ffffff55';for(const [a,b,r] of fl){kreis(y,a-r*.3,b-r*.3,r*.22);y.fill()}
    y.restore();
    for(let a=netz/2;a<g;a+=netz)for(let b=netz/2;b<g;b+=netz)if(fl.some(f=>Math.hypot(f[0]-a,f[1]-b)<f[2]))zellen.push([a,b]);
    alle=zellen.length;
  }
  /* Das letzte Stück: Auf dem Blatt stehen Michas eigene Sätze, und die Tinte läuft */
  function beschrifte(){
    const zeilen=[],gr=g*.043,breit=g*.66;y.font=`700 ${gr}px "Courier Prime",monospace`;y.textBaseline='top';
    for(const a of [...S.archiv].sort((a,b)=>summe(b.w)-summe(a.w)).slice(0,6)){let l='';for(const w of kern(a.id,a.w).split(' ')){if(y.measureText(l+' '+w).width>breit){zeilen.push(l);l=w}else l=l?l+' '+w:w}zeilen.push(l,'')}
    if(!zeilen.length)zeilen.push('Keine Vorkommnisse.');
    zeilen.slice(0,16).forEach((t,i)=>{const b=g*.1+i*gr*1.18;y.fillStyle=i%5===0?'#a51414':'#1b2f7d';y.fillText(t,g*.17,b);const w=y.measureText(t).width;for(let a=netz/2;a<w;a+=netz)zellen.push([g*.17+a,b+gr*.45])});
    alle=zellen.length;
  }
  const grund_={
    rund(){
      x.lineWidth=g*.018;x.strokeStyle=I;x.fillStyle='#fff';kreis(x,m,m,R);x.fill();x.stroke();
      x.strokeStyle=rand;x.lineWidth=g*.022;kreis(x,m,m,R*.87);x.stroke();x.setLineDash([g*.02,g*.05]);kreis(x,m,m,R*.79);x.stroke();x.setLineDash([]);
      x.strokeStyle='#17131a33';x.lineWidth=g*.008;kreis(x,m,m,R*.62);x.stroke();
      if(art==='eigener'){x.fillStyle=rand;x.textAlign='center';x.textBaseline='middle';x.font=`400 ${g*.13}px "Londrina Solid",sans-serif`;x.fillText('Micha',m,m)}
    },
    pfanne(){
      x.lineCap='round';for(const [w,f] of [[.13,I],[.09,'#5b5761']]){x.lineWidth=g*w;x.strokeStyle=f;x.beginPath();x.moveTo(m+R*.6,m-R*.6);x.lineTo(g*.92,g*.08);x.stroke()}
      x.lineWidth=g*.02;x.strokeStyle=I;x.fillStyle='#5b5761';kreis(x,m,m,R);x.fill();x.stroke();x.fillStyle='#8b8792';kreis(x,m,m,R*.84);x.fill();
      x.strokeStyle='#ffffff40';x.lineWidth=g*.012;for(const k of [.68,.5,.32]){kreis(x,m,m,R*k);x.stroke()}
    },
    tasse(){
      for(const [w,f] of [[.1,I],[.06,'#fff']]){x.lineWidth=g*w;x.strokeStyle=f;kreis(x,m+R*1.02,m,R*.3);x.stroke()}
      x.lineWidth=g*.02;x.strokeStyle=I;x.fillStyle='#fff';kreis(x,m,m,R);x.fill();x.stroke();x.fillStyle='#f3ece0';kreis(x,m,m,R*.84);x.fill();x.lineWidth=g*.01;x.stroke();
      if(n<2){x.fillStyle='#ff8fb6';x.beginPath();x.moveTo(m,m+R*.3);x.bezierCurveTo(m-R*.6,m-R*.1,m-R*.25,m-R*.45,m,m-R*.14);x.bezierCurveTo(m+R*.25,m-R*.45,m+R*.6,m-R*.1,m,m+R*.3);x.fill()}
      else{x.fillStyle='#c9b3ff';x.beginPath();x.moveTo(m-R*.13,m+R*.3);x.lineTo(m,m-R*.5);x.lineTo(m+R*.13,m+R*.3);x.fill();x.strokeStyle=I;x.lineWidth=g*.01;x.stroke()}
    },
    glas(){x.lineWidth=g*.018;x.strokeStyle=I;x.fillStyle='#d3ecf7';kreis(x,m,m,R);x.fill();x.stroke();x.fillStyle='#eef8fc';kreis(x,m,m,R*.8);x.fill();x.lineWidth=g*.01;x.stroke();x.strokeStyle='#fff';x.lineWidth=g*.03;x.lineCap='round';x.beginPath();x.arc(m,m,R*.9,3.6,4.5);x.stroke()},
    blatt(){x.save();x.fillStyle='#fbf8ef';x.strokeStyle=I;x.lineWidth=g*.016;x.beginPath();x.rect(g*.11,g*.04,g*.78,g*.92);x.fill();x.stroke();x.restore()}
  };
  const mal=()=>{
    x.clearRect(0,0,g,g);(blatt?grund_.blatt:grund_[art]||grund_.rund)();x.drawImage(s,0,0,g,g);
    if(art==='licht'&&!fertig){const v=x.createRadialGradient(...finger,g*.06,...finger,g*.3);v.addColorStop(0,'#06141700');v.addColorStop(.7,'#061417b0');v.addColorStop(1,'#061417f2');x.fillStyle=v;x.fillRect(0,0,g,g)}
    if(fertig&&!blatt){x.strokeStyle='#ffe04a';x.lineWidth=g*.03;x.lineCap='round';for(const [a,b,r] of [[.3,.3,.07],[.68,.42,.1],[.4,.7,.06]]){x.beginPath();for(const [u,v] of [[1,0],[0,1]]){x.moveTo((a-u*r)*g,(b-v*r)*g);x.lineTo((a+u*r)*g,(b+v*r)*g)}x.stroke()}}
  };
  const pruef=()=>{
    if(!fertig&&zellen.length<=alle*.1){
      zellen=[];y.clearRect(0,0,g,g);
      if(!nachgelegt){nachgelegt=true;klecker(4);KLANG.streu();$('t-nr').textContent=SAGT.abgetrocknet} /* Kollege K. meint es gut */
      else{fertig=true;c.setAttribute('aria-label','Sauber');knopf.disabled=true;mal();return sauber()}
    }
    mal();
  };
  const lappen=(a,b)=>{const r=g*.105;y.globalCompositeOperation='destination-out';kreis(y,a,b,r);y.fill();y.globalCompositeOperation='source-over';zellen=zellen.filter(z=>Math.hypot(z[0]-a,z[1]-b)>r)};
  let alt=null,laut=0;
  const ort=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*g/b.width,(e.clientY-b.top)*g/b.height]};
  c.onpointerdown=e=>{if(fertig)return;try{c.setPointerCapture(e.pointerId)}catch{}alt=null;wisch(e)};
  c.onpointermove=e=>{if(alt)wisch(e);else if(art==='licht'&&!fertig){finger=ort(e);mal()}};
  c.onpointerup=c.onpointercancel=()=>{alt=null};
  function wisch(e){
    if(fertig)return;const p=finger=ort(e),von=alt||p,w=Math.hypot(p[0]-von[0],p[1]-von[1]),z=Math.max(1,Math.ceil(w/(g*.04)));
    for(let i=1;i<=z;i++)lappen(von[0]+(p[0]-von[0])*i/z,von[1]+(p[1]-von[1])*i/z);
    alt=p;if(performance.now()-laut>110&&w>1){laut=performance.now();KLANG.schrubben()}
    pruef();
  }
  /* Derselbe Abwasch für Tastatur, Screenreader und müde Finger */
  knopf.onclick=()=>{if(fertig)return;KLANG.schrubben();const ziel=Math.max(0,zellen.length-Math.ceil(alle*.34));while(zellen.length>ziel){finger=zellen[Math.random()*zellen.length|0];lappen(...finger)}pruef()};
  if(blatt)beschrifte();else klecker(A.n[n]);
  mal();
}

/* ---------- Akten ---------- */
function aktenHtml(){
  const l=Object.keys(LEUTE).filter(i=>S.archiv.some(a=>wer(a.id)===i)||S.punkte[i]);
  return `<dl class="bilanz"><div><dd>0</dd><dt>${SAGT.bilanz[0]}</dt></div><div><dd>${hergestellt(S).length}</dd><dt>${SAGT.bilanz[1]}</dt></div></dl>`+
  (l.length?`<ul class="mappen">${l.map(i=>{const st=stand(S,i);return `<li class="st${st}">${kopf(i,st)}<div><h3>${i==='mi'?'Kollege M.':LEUTE[i].n}</h3><b class="stufe">${SAGT.stufen[st]}</b>${S.archiv.filter(a=>wer(a.id)===i).map(a=>`<p>Tag ${a.tag}: ${satz(a.id,a.w)}</p>`).join('')}</div></li>`}).join('')}</ul>`:'<p>Noch ist die Akte leer. Alle hier sind nur Leute.</p>');
}
$('b-akte').onclick=()=>{const d=q('#akten .inh');d.innerHTML=`<h2>Die Akte</h2>${aktenHtml()}<div class="kn"><button type="button" class="go zu">Zuklappen</button></div>`;balken(d);KLANG.papier();auf($('akten'))};
for(const d of ['akten','regeln','sammlung'])$(d).addEventListener('click',e=>{if(e.target.closest('.zu')||e.target===$(d))$(d).close()});

/* ---------- Ende ---------- */
function zeugnis(){
  const z=ZEUGNIS;
  return `<article class="brief"><header><b>Dienstliche Beurteilung</b><span>${POST.kopf}</span></header><p>${stufenwort(z.akte,S.akte)}</p><p>${stufenwort(z.heim,S.zuhause)}</p><p>${z.ruegen[Math.min(2,S.ruegen)]}</p><footer>${POST.fuss}</footer></article>`;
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
  const x=ENDEN[S.aus],neuE=!M.enden.includes(S.aus);if(neuE)M.enden.push(S.aus);merk();
  $('ende').style.setProperty('--c',x.c);q('#ende .kunst').innerHTML=kopf(x.wer,S.aus==='selbst'?1:0);
  const d=q('#ende .inh');
  d.innerHTML=`<h2>${x.n}</h2>${x.t.map(t=>`<p>${t}</p>`).join('')}${S.aus==='befoerdert'?zeugnis():S.aus==='raus'?woran():''}
  <div class="kn"><button type="button" class="go" id="e-neu">Noch mal von vorn</button><button type="button" class="go alt" id="e-kopie">Akte kopieren</button><button type="button" class="go alt" id="e-enden">Alle Enden</button><button type="button" class="go alt" id="e-start">Startseite</button></div>
  <p class="klein">${neuE?'Neues Ende.':'Kennst du schon.'} ${M.enden.length} von ${Object.keys(ENDEN).length} gefunden.</p>
  <h3>Das hast du hergestellt</h3>${aktenHtml()}`;
  balken($('ende'));zeig('ende');$('ende').scrollTop=0;if(!MUSIK[S.aus]||M.leise)KLANG.ende(['bleib','geheim'].includes(S.aus));
  $('e-enden').onclick=enden;$('e-neu').onclick=beginne;$('e-start').onclick=()=>zeig('start');
  $('e-kopie').onclick=async()=>{
    const t=`AKTE, Objekt: besetztes Haus\n\n${S.archiv.map(a=>`Tag ${a.tag}: ${satz(a.id,a.w)}`).join('\n')||'Keine Vorkommnisse.'}\n\n${SAGT.bilanz[0]}: 0\n${SAGT.bilanz[1]}: ${hergestellt(S).length}\n\nAusgang: ${x.n}`;
    try{await navigator.clipboard.writeText(t);$('e-kopie').textContent='Akte kopiert'}catch{$('e-kopie').textContent='Kopieren blockiert'}
  };
}

/* ---------- Knöpfe ---------- */
const beginne=()=>{S=neu();sitzt=false;gesagt='';fort=false;weiter()};
$('b-los').onclick=()=>{if(S&&!S.aus)weiter();else beginne()};
$('b-vorn').onclick=e=>{const b=e.currentTarget;if(b.dataset.sicher)beginne();else{b.dataset.sicher=1;b.textContent='Wirklich?'}};
const tonwort=()=>{$('b-ton').textContent=M.leise?'Ton an':'Ton aus';$('b-ton2').setAttribute('aria-label',M.leise?'Ton einschalten':'Ton ausschalten');$('b-ton2').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="${I}"/>${M.leise?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.500q3 3.500 0 7M20 6q5 6 0 12"/>'}</svg>`};
$('b-ton').onclick=$('b-ton2').onclick=()=>{M.leise=!M.leise;tonwort();merk();musik();ton(440)};
const menue=()=>{$('b-haus').hidden=view==='start';auf($('regeln'))};
$('b-regeln').onclick=$('b-menue').onclick=menue;$('b-enden').onclick=enden;
$('b-haus').onclick=()=>{$('regeln').close();zeig('start')};
addEventListener('keydown',e=>{
  if(view!=='spiel'||S?.phase!=='bericht'||e.altKey||e.ctrlKey||e.metaKey||q('dialog[open]')||e.repeat)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();ab(e.key==='ArrowLeft'?'weg':'akte')}
});
tonwort();startbild();
/* Die übrigen Bilder schon mal holen, danach braucht das Spiel kein Netz mehr */
addEventListener('load',()=>{for(const i of [...Object.keys(LEUTE),'be']){const b=new Image();b.src=`bilder/figuren/${i}.webp`}});
/* Musik: Pause, wenn die Seite im Hintergrund ist. Verweigert der Browser den Start, klappt es beim nächsten Tippen. */
for(const x of ['visibilitychange','click','pointerup','keydown'])addEventListener(x,musik);
/* Für Tests und Neugierige in der Browserkonsole */
window.__verdeckt={spieler,get S(){return S},set S(x){S=x},M,weiter};
}
