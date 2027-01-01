'use strict';
/* Geräusche und Musik. Weiß nichts vom Spiel: Die Oberfläche sagt nur, welches Geräusch kommt und welches Stück gerade passt. */
const KLANG=(()=>{
let ac,leise=false;
const kontext=()=>{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
const mitTon=f=>{if(leise)return;try{f(kontext(),ac.currentTime)}catch{}};
const ton=(f,d=.09,art='triangle',v=.08,ziel)=>mitTon((a,t)=>{
  const o=a.createOscillator(),g=a.createGain();o.type=art;o.frequency.setValueAtTime(f,t);if(ziel)o.frequency.exponentialRampToValueAtTime(ziel,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start();o.stop(t+d)});
/* Gefiltertes Rauschen. huelle sagt, wie laut es von 0 (Anfang) bis 1 (Ende) ist */
const rauschen=(dauer,art,hz,laut,huelle)=>mitTon(a=>{
  const l=a.sampleRate*dauer|0,b=a.createBuffer(1,l,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*huelle(i/l);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type=art;f.frequency.value=hz;g.gain.value=laut;s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start()});
const nacheinander=(toene,abstand,d,...rest)=>toene.forEach((f,i)=>setTimeout(()=>ton(f,d,...rest),i*abstand));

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
const spieler={};let laeuft=null,melde=()=>{};
/* Jeder Spieler kann an(), aus(sofort,neu) und sagt mit spielt, ob wirklich etwas zu hören ist. Browser erlauben Musik erst nach einem Tippen,
   deshalb ist „soll spielen“ nicht dasselbe wie „spielt“.
   neu heißt: Die Lage ist vorbei, ein Stück mit einmal:1 fängt beim nächsten Mal wieder vorn an. Ohne neu ist es nur eine Pause, zum Beispiel weil der Tab verdeckt ist. */
/* Ganze Lieder spielt der Browser selbst ab */
function lied(m){
  const a=Object.assign(new Audio(m.datei),{loop:!m.einmal,volume:m.einmal?m.laut:0});let uhr,soll=false,frei=false,vorbei=false,vorn=false;a.onended=()=>{vorbei=true};
  const zurueck=()=>{if(m.einmal&&vorn){a.currentTime=0;vorbei=false}vorn=false};
  const halt=()=>{clearInterval(uhr);a.pause();frei=false;zurueck();a.volume=m.einmal?m.laut:0};
  /* Gezählt statt gemessen: Auf dem iPhone lässt sich die Lautstärke nicht verstellen, und sonst käme das Ausblenden nie an */
  const blende=ziel=>{const von=a.volume;let n=0;clearInterval(uhr);uhr=setInterval(()=>{a.volume=Math.max(0,Math.min(1,von+(ziel-von)*++n/20));if(n<20)return;clearInterval(uhr);if(!soll)halt()},45)};
  return{get spielt(){return soll&&(vorbei||frei&&!a.paused)},
    /* Wer zurückkommt, während das Stück noch ausklingt, blendet es wieder auf */
    an(){soll=true;if(vorn)halt();if(vorbei)return;a.play().then(()=>{if(!soll)return halt();frei=true;if(!m.einmal)blende(m.laut);melde()}).catch(()=>{})},
    aus(sofort,neu){soll=false;if(neu)vorn=!!m.einmal;if(sofort||!frei)halt();else blende(0)}};
}
/* Schleifen laufen über Web Audio, denn nur das springt ohne Lücke zurück. Ohne Server oder ohne Web Audio spielt der Browser sie wie ein Lied. */
function schleife(m){
  let klang=null,holt=null,quelle=null,g,ersatz=null,soll=false,schon=false;
  const los=()=>{
    if(!soll||quelle||!klang)return;
    g=ac.createGain();g.gain.setValueAtTime(.001,ac.currentTime);g.gain.linearRampToValueAtTime(m.laut,ac.currentTime+1.2);g.connect(ac.destination);
    quelle=ac.createBufferSource();Object.assign(quelle,{buffer:klang,loop:true,loopStart:m.von,loopEnd:m.bis});quelle.connect(g);quelle.start(0,schon?m.von:0);schon=true;melde();
  };
  const notfalls=()=>{ersatz=lied(m);if(soll)ersatz.an()};
  return{get spielt(){return soll&&(ersatz?ersatz.spielt:!!quelle&&ac.state==='running')},
    an(){
      soll=true;if(ersatz)return ersatz.an();
      try{kontext()}catch{return notfalls()}
      holt??=fetch(m.datei).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>{klang=b}).catch(notfalls);
      holt.then(los);
    },
    aus(sofort,neu){
      soll=false;if(ersatz)return ersatz.aus(sofort,neu);if(!quelle)return;
      const t=ac.currentTime,d=sofort?.03:.9;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(.0001,t+d);quelle.stop(t+d);quelle=null;
    }};
}
/* Spielt das Stück zur Lage. Darf beliebig oft gerufen werden, ohne Lage ist Pause. */
let zuletzt=null; /* die Lage vom letzten Aufruf, auch wenn gerade nichts zu hören war */
function musik(lage){
  const still=leise||document.hidden,l=!still&&MUSIK[lage]?lage:null;
  if(zuletzt!==lage)spieler[zuletzt]?.aus(still,true);else if(laeuft&&!l)spieler[laeuft].aus(true);
  zuletzt=lage;laeuft=l;
  if(l){spieler[l]??=MUSIK[l].bis?schleife(MUSIK[l]):lied(MUSIK[l]);if(!spieler[l].spielt)spieler[l].an()}
  melde();
}
return{
  spieler,ton,musik,
  kennt:lage=>!!MUSIK[lage],
  get leise(){return leise},set leise(x){leise=x},
  /* Der Ton ist an, aber der Browser lässt die Musik noch nicht */
  get wartet(){return!leise&&!!laeuft&&!spieler[laeuft].spielt},
  set beiWechsel(f){melde=f},
  tippen(){rauschen(.035,'highpass',2600,.3,x=>1-x);ton(180,.03,'square',.03)},
  stempel(){rauschen(.16,'lowpass',420,1.3,x=>(1-x)**3);ton(90,.14,'sine',.35,50)},
  streu(){for(let i=0;i<3;i++)setTimeout(()=>rauschen(.13,'bandpass',3200,.35,x=>Math.sin(Math.PI*x)),i*130)},
  papier(){rauschen(.22,'bandpass',4200,.16,x=>Math.sin(Math.PI*x)*(.4+Math.random()))},
  klopfen(){nacheinander([150,150,150],170,.07,'sine',.35,80)},
  schrubben(){rauschen(.1,'bandpass',1500,.1,x=>Math.sin(Math.PI*x))},
  sauber(){ton(1180,.16,'sine',.06);setTimeout(()=>ton(1570,.3,'sine',.06),90)},
  antwort(){ton(330,.12,'triangle',.07,440)},
  licht(){ton(700,.05,'square',.04,200)},
  nein(){ton(160,.18,'sawtooth',.05,110)},
  ende(gut){nacheinander(gut?[330,392,494]:[294,247,196],170,.3)}
};
})();
