'use strict';
/* Regeln und Spielstand, ohne Oberfläche. Die Texte stehen in texte.js, das vorher geladen wird.
   Der Spielstand ist reines JSON und wandert durch die Phasen post, bericht, pruefen, fuehrung, nacht, schlaf und ende. */

/* ---------- Stellschrauben ---------- */
const MASS={
  akte:40,zuhause:20,      /* Anfang */
  grund:2,stufe:3,         /* Gewicht eines Zettels und jeder Zuspitzung */
  schwund:[0,34,40],       /* so viel dünner wird die Akte vor Tag 1, 2, 3 */
  ruege:8,                 /* so viel kostet jeder Verstoß */
  auffaellig:3,gefaehrder:6, /* ab so vielen Zuspitzungen kippt eine Person */
  fuehrung:12,fuehrungTier:6,fuehrungPunkte:4,
  teller:2,besuch:5,       /* Zuhause: pro Teller rauf, pro Maßnahme runter */
  szene:2                  /* ab so vielen Zuspitzungen am Tag redet die Person nachts mit dir */
};
const VERBOTEN=/gemütlich|lecker|\bnett\b|schön/i;
const STUFEN=3,PLAETZE=[0,1];

const klemm=(v,a,b)=>Math.max(a,Math.min(b,v));
const summe=w=>w[0]+w[1];
const wer=id=>id.slice(0,2);
const grund=id=>ZETTEL[id].g??MASS.grund;
const gewicht=z=>grund(z.id)+MASS.stufe*summe(z.w);
const satz=(id,w)=>ZETTEL[id].t.replace(/\{([01])\}/g,(_,i)=>ZETTEL[id].w[i][w[i]]);
const kern=(id,w)=>satz(id,w).split('. ')[0].replace(/\.$/,'')+'.'; /* nur der erste Satz, zum Zitieren */
const ampel=p=>p>=MASS.gefaehrder?2:p>=MASS.auffaellig?1:0;
const stand=(s,i)=>ampel(s.punkte[i]||0);

/* Die Akte entscheidet mit, was Micha am nächsten Tag zu sehen bekommt */
function fassung(s,i,tag){
  for(let n=stand(s,i);n>0;n--)if(ZETTEL[i+tag+'bc'[n-1]])return i+tag+'bc'[n-1];
  return i+tag;
}
const austeilen=s=>{s.zettel=TAGE[s.tag-1].leute.map(i=>({id:fassung(s,i,s.tag),w:[0,0],wo:null}));s.i=0;s.vorher={...s.punkte}};

function neu(){
  const s={v:1,tag:1,phase:'post',akte:MASS.akte,zuhause:MASS.zuhause,punkte:{},vorher:{},nah:[],zettel:[],i:0,archiv:[],weg:[],ruegen:0,
    post:{urteil:null,verstoss:[],mass:[],fehlt:0},nacht:null,morgen:null,fuehrung:null,aus:null};
  austeilen(s);return s;
}

/* ---------- Bericht ---------- */
/* Ein Wort eine Stufe amtlicher. Über Leute, mit denen Micha schon gespült hat, schreibt die Hand das Schlimmste nicht. */
const hoechste=(s,id)=>s.nah.includes(wer(id))?1:STUFEN-1;
function tippe(s,platz){
  const z=s.zettel[s.i],max=hoechste(s,z.id),gesperrt=max<STUFEN-1&&z.w[platz]===max;
  z.w[platz]=gesperrt?0:(z.w[platz]+1)%STUFEN;
  return gesperrt?'hand':'ok';
}
function lege(s,wo){
  s.zettel[s.i].wo=wo;
  const offen=s.zettel.findIndex(z=>!z.wo);
  if(offen<0)s.phase='pruefen';else s.i=offen;
}
const hole=(s,i)=>{s.i=i;s.zettel[i].wo=null;s.phase='bericht'};
const gemeldet=s=>s.zettel.filter(z=>z.wo==='akte');
/* So dick wird die Akte, wenn alles so abgegeben wird. Der Zettel auf dem Tisch zählt mit. */
const aussicht=s=>s.akte+s.zettel.reduce((a,z,i)=>a+(z.wo==='akte'||s.phase==='bericht'&&i===s.i&&!z.wo?gewicht(z):0),0);

const PRUEFUNG={
  drei:s=>gemeldet(s).length>=3,
  woerter:s=>!gemeldet(s).some(z=>VERBOTEN.test(satz(z.id,z.w))),
  fuehrung:s=>s.fuehrung!=='keiner'
};
const vorschriften=s=>VORSCHRIFTEN.slice(0,s.tag);
const brauchtFuehrung=s=>vorschriften(s).some(v=>v.p==='fuehrung');
/* Aus dem Bericht geht es zur Namensfrage oder gleich in die Nacht */
const einreichen=s=>{if(brauchtFuehrung(s)&&!s.fuehrung)s.phase='fuehrung';else abgeben(s)};
const benenne=(s,i)=>{s.fuehrung=i;abgeben(s)};

function abgeben(s){
  const g=gemeldet(s),alt={};
  for(const i in LEUTE)alt[i]=stand(s,i);
  const plus=(i,n)=>{if(n)s.punkte[i]=(s.punkte[i]||0)+n};
  let schwere=0;
  for(const z of g){schwere+=gewicht(z);plus(wer(z.id),summe(z.w));s.archiv.push({tag:s.tag,id:z.id,w:[...z.w]})}
  for(const z of s.zettel)if(z.wo==='weg')s.weg.push({tag:s.tag,id:z.id,w:[...z.w]});
  if(s.fuehrung&&s.fuehrung!=='keiner'){
    const tier=['ka','hu'].includes(s.fuehrung);
    schwere+=tier?MASS.fuehrungTier:MASS.fuehrung;
    if(s.fuehrung!=='ka')plus(s.fuehrung,MASS.fuehrungPunkte);
  }
  const verstoss=vorschriften(s).filter(v=>!PRUEFUNG[v.p](s)).map(v=>v.p);
  s.ruegen+=verstoss.length;
  s.akte=Math.max(0,s.akte+schwere-MASS.ruege*verstoss.length);
  s.morgen={urteil:schwere<20?'duenn':schwere<40?'mittel':'dick',verstoss,fehlt:s.zettel.filter(z=>z.wo==='weg').length,
    mass:Object.keys(LEUTE).filter(i=>stand(s,i)>alt[i]).map(i=>[i,stand(s,i)])};
  const voll=s.akte>=100;s.akte=Math.min(100,s.akte);
  if(stand(s,'mi')===2)return schluss(s,'selbst');
  if(voll)return schluss(s,'behrens');
  s.nacht={szene:szene(s),teller:0,antwort:null};s.phase='nacht';
}

/* ---------- Nacht ---------- */
/* Wer heute am meisten abbekommen hat, steht nachts neben dir. Sonst kommt die Ersatzszene. */
function szene(s){
  const heute=i=>s.zettel.filter(z=>z.wo==='akte'&&wer(z.id)===i).reduce((a,z)=>a+summe(z.w),0);
  const passt=({wer:i,wenn:w})=>!w?.1:
    w.weg?(s.weg.length>=w.weg?100:0):
    w.irgendwer?(Object.values(s.vorher).some(p=>ampel(p)>0)?50:0):
    w.heute?(heute(i)>=MASS.szene?1+heute(i):0):
    w.besuch?(s.post.mass.some(m=>m[0]===i)?1+(s.vorher[i]||0):0):0;
  const l=NAECHTE[s.tag-1].szenen.map((x,i)=>[passt(x),i]);
  return l.reduce((a,b)=>b[0]>a[0]?b:a)[1];
}
const szeneJetzt=s=>NAECHTE[s.tag-1].szenen[s.nacht.szene];
function zeile(s,n){
  const x=szeneJetzt(s),z=s.zettel.find(z=>z.wo==='akte'&&wer(z.id)===x.wer),w=s.weg[0];
  return x.z[n].replace('{satz}',()=>z?kern(z.id,z.w):'').replace('{weg}',()=>w?satz(w.id,w.w):'');
}
function gespuelt(s){if(s.nacht.teller<3){s.nacht.teller++;s.zuhause=klemm(s.zuhause+MASS.teller,0,100)}}
function antworte(s,n){
  const x=szeneJetzt(s),a=x.a[n];
  s.nacht.antwort=n;s.zuhause=klemm(s.zuhause+a[1],0,100);
  if(a[3]&&!s.nah.includes(x.wer))s.nah.push(x.wer);
  s.phase='schlaf';
}
/* Ein neuer Morgen: Die Akte wird dünner, und was drinsteht, hat Folgen */
function schlafe(s){
  if(s.tag>=TAGE.length)return schluss(s,'zeugnis');
  s.post=s.morgen;s.morgen=null;s.nacht=null;s.tag++;
  s.akte=klemm(s.akte-MASS.schwund[s.tag-1],0,100);
  s.zuhause=klemm(s.zuhause-MASS.besuch*s.post.mass.length,0,100);
  if(s.akte<=0)return schluss(s,'abzug');
  austeilen(s);s.phase='post';
}
const schluss=(s,e)=>{s.aus=e;s.phase='ende'};

const stufenwort=(l,v)=>(l.find(([bis])=>v<=bis)||l.at(-1))[1];
const hergestellt=s=>Object.keys(LEUTE).filter(i=>stand(s,i)===2);

/* ---------- Gespeichertes prüfen ----------
   In den Speicher können auch andere Seiten derselben Adresse schreiben. Deshalb wird der Stand Feld für Feld neu aufgebaut, und im Zweifel gibt es keinen. */
function heil(l){
  try{
    const o=(x,i)=>typeof i==='string'&&Object.hasOwn(x,i),z=(x,a,b)=>{if(!Number.isFinite(x)||x<a||x>b)throw 0;return x},g=(x,a,b)=>{if(!Number.isInteger(x))throw 0;return z(x,a,b)};
    const nur=(x,erlaubt)=>{if(!erlaubt.includes(x))throw 0;return x},liste=(x,f,max=99)=>{if(!Array.isArray(x)||x.length>max)throw 0;return x.map(f)};
    const person=i=>{if(!o(LEUTE,i))throw 0;return i},punkte=x=>Object.fromEntries(Object.entries(x||{}).map(([i,p])=>[person(i),g(p,0,99)]));
    const zettel=(x,mehr)=>{if(!o(ZETTEL,x.id))throw 0;return{...mehr(x),id:x.id,w:[g(x.w[0],0,2),g(x.w[1],0,2)]}};
    const post=x=>({urteil:nur(x.urteil,[null,'duenn','mittel','dick']),verstoss:liste(x.verstoss,v=>nur(v,Object.keys(PRUEFUNG))),mass:liste(x.mass,m=>[person(m[0]),g(m[1],1,2)]),fehlt:g(x.fehlt,0,9)});
    if(l.v!==1)return null;
    const tag=g(l.tag,1,TAGE.length),phase=nur(l.phase,['post','bericht','pruefen','fuehrung','nacht','schlaf']);
    const s={v:1,tag,phase,akte:z(l.akte,0,100),zuhause:z(l.zuhause,0,100),punkte:punkte(l.punkte),vorher:punkte(l.vorher),nah:[...new Set(liste(l.nah,person))],
      zettel:liste(l.zettel,x=>zettel(x,y=>({wo:nur(y.wo,[null,'akte','weg'])}))),i:0,
      archiv:liste(l.archiv,x=>zettel(x,y=>({tag:g(y.tag,1,TAGE.length)}))),weg:liste(l.weg,x=>zettel(x,y=>({tag:g(y.tag,1,TAGE.length)}))),
      ruegen:g(l.ruegen,0,99),post:post(l.post),nacht:null,morgen:null,fuehrung:l.fuehrung==null?null:l.fuehrung==='keiner'?'keiner':person(l.fuehrung),aus:null};
    if(s.zettel.length!==TAGE[tag-1].leute.length)return null;
    s.i=g(l.i,0,s.zettel.length-1);
    if(phase==='nacht'||phase==='schlaf'){
      s.morgen=post(l.morgen);
      s.nacht={szene:g(l.nacht.szene,0,NAECHTE[tag-1].szenen.length-1),teller:g(l.nacht.teller,0,3),antwort:phase==='schlaf'?g(l.nacht.antwort,0,1):null};
    }
    if(phase==='bericht'&&s.zettel[s.i].wo)return null;
    if((phase==='pruefen'||phase==='fuehrung')&&s.zettel.some(x=>!x.wo))return null;
    return s;
  }catch{return null}
}
