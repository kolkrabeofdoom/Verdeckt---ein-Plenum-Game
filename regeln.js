'use strict';
/* Regeln und Spielstand, ohne Oberfläche. Die Texte stehen in texte.js, das vorher geladen wird.
   Der Spielstand ist reines JSON und wandert durch die Phasen
   post → bericht → pruefen → (fuehrung) → (ereignis oder ausschuss) → nacht → schlaf → post …
   Der Lesetag geht von der Post zur lesung, der letzte Tag hat nur einen Zettel. Am Schluss steht die Phase ende.
   Jeder Schritt prüft selbst, ob er dran ist. Ein Doppeltipp oder ein verspäteter Aufruf tut dann einfach nichts. */

/* ---------- Stellschrauben ---------- */
const MASS={
  akte:40,zuhause:15,      /* Anfang */
  grund:2,stufe:3,         /* Gewicht eines Zettels und jeder Zuspitzung */
  schwund:[0,34,40,44,46,46,46,46,20,0], /* so viel dünner wird die Akte vor Tag 1, 2, 3 … */
  auffaellig:3,gefaehrder:7, /* ab so vielen Zuspitzungen kippt eine Person */
  selbst:9,                /* ab so vielen fahndet Micha nach sich selbst */
  leer:7,                  /* so viele Gefährder, und im Haus ist niemensch mehr */
  fuehrung:12,fuehrungTier:6,fuehrungPunkte:3,
  verrat:3,verratHeim:12,verratAkte:10, /* Ausschuss: jemensch beschuldigen */
  selbstGenannt:8,
  teller:1,besuch:5,       /* Zuhause: pro Teller rauf, pro Maßnahme runter */
  zurueck:3,bestehen:4,    /* Lesung: Satz zurückgenommen oder stehen gelassen */
  szene:2,                 /* ab so vielen Zuspitzungen am Tag redet die Person nachts mit dir */
  gegenakte:12,            /* so viele Zettel im Katzenklo, bis Foucault es umkippt */
  lesung:5                 /* so viele Sätze werden höchstens vorgelesen */
};
/* Je Dienstgrad. schwund: wie viel mehr oder weniger nachts verschwindet, ruege: so viel kostet jeder Verstoß, daheim: so viel Zuhause braucht es, um zu bleiben,
   blind:1 keine Vorschau und keine Erklärungen, fest:1 zugespitzte Wörter lassen sich nicht zurücknehmen */
const STUFEN={
  prakt:{schwund:.75,ruege:4,daheim:50},
  plan:{schwund:1,ruege:8,daheim:65},
  sonder:{schwund:1.08,ruege:12,daheim:70,blind:1},
  fest:{schwund:1,ruege:8,daheim:65,fest:1}
};
const VERBOTEN=/gemütlich|lecker|\bnett\b|schön/i;
const WORTSTUFEN=3,TIERE=['hu','ka'];

const klemm=(v,a,b)=>Math.max(a,Math.min(b,v));
const summe=w=>w[0]+w[1];
const wer=id=>id.slice(0,2);
const tagVon=s=>TAGE[s.tag-1];
const zaehlt=s=>!tagVon(s).lesung&&!tagVon(s).letzter; /* An den letzten beiden Tagen ist egal, wie dick die Akte ist */
const schwund=(s,tag)=>Math.round(MASS.schwund[tag-1]*STUFEN[s.st].schwund); /* so viel dünner ist die Akte am Morgen dieses Tages */
const dran=(s,...phasen)=>phasen.includes(s.phase);
const ohneBericht=()=>({urteil:null,verstoss:[],mass:[],fehlt:0});
const bekannt=s=>Object.keys(LEUTE).filter(i=>(LEUTE[i].ab||1)<=s.tag&&i!=='pu');
const grund=id=>ZETTEL[id].g??MASS.grund;
/* Was heute sonst noch in der Dienstpost steht */
const nebenpost=s=>NEBENPOST.filter(x=>x.tag===s.tag||s.post.mass.some(([i,st])=>i===x.wer&&st===x.stufe)).map(x=>x.t);
const gewicht=z=>grund(z.id)+MASS.stufe*summe(z.w);
const satz=(id,w)=>ZETTEL[id].t.replace(/\{([01])\}/g,(_,i)=>ZETTEL[id].w[i][w[i]]);
const kern=(id,w)=>satz(id,w).replace(/\bK\. /g,'K.\u00a0').split('. ')[0].replace(/\.$/,'')+'.'; /* nur der erste Satz, zum Zitieren */
const ampel=p=>p>=MASS.gefaehrder?2:p>=MASS.auffaellig?1:0;
const stand=(s,i)=>ampel(s.punkte[i]||0);
const hergestellt=s=>Object.keys(LEUTE).filter(i=>stand(s,i)===2);
const plus=(s,i,n)=>{if(n)s.punkte[i]=(s.punkte[i]||0)+n};
const aendere=(s,{akte=0,heim=0,punkte={}})=>{s.akte=klemm(s.akte+akte,0,100);s.zuhause=klemm(s.zuhause+heim,0,100);for(const i in punkte)plus(s,i,punkte[i])};

/* Die Akte entscheidet mit, was Micha am nächsten Tag zu sehen bekommt */
function fassung(s,i,tag){
  for(let n=stand(s,i);n>0;n--)if(ZETTEL[i+tag+'bc'[n-1]])return i+tag+'bc'[n-1];
  return i+tag;
}
const austeilen=s=>{s.zettel=tagVon(s).leute.map(i=>({id:fassung(s,i,s.tag),w:[0,0],wo:null}));s.i=0;s.vorher={...s.punkte};s.fuehrung=null;s.antwort=null;if(tagVon(s).lesung)s.lesung=auswahl(s)};

function neu(st='plan'){
  const s={v:1,st,tag:1,phase:'post',akte:MASS.akte,zuhause:MASS.zuhause,punkte:{},vorher:{},nah:[],zettel:[],i:0,archiv:[],weg:[],ruegen:0,
    post:ohneBericht(),morgen:null,nacht:null,fuehrung:null,antwort:null,verraten:null,gekuendigt:false,gekickert:false,lesung:[],tage:[],aus:null};
  austeilen(s);return s;
}
function gelesen(s){
  if(!dran(s,'post'))return;
  if(!tagVon(s).lesung)s.phase='bericht';
  else if(s.lesung.length){s.phase='lesung';s.i=0}
  else{s.morgen=ohneBericht();zurNacht(s)}
}

/* ---------- Bericht ---------- */
/* Ein Wort eine Stufe amtlicher. Über Leute, mit denen Micha schon gespült hat, schreibt die Hand das Schlimmste nicht. */
const hoechste=(s,id)=>s.nah.includes(wer(id))?1:WORTSTUFEN-1;
function tippe(s,platz){
  if(!dran(s,'bericht'))return;
  const z=s.zettel[s.i],max=hoechste(s,z.id),oben=z.w[platz]===max,gesperrt=max<WORTSTUFEN-1&&oben;
  /* Mit Durchschlag gibt es kein Zurück. Nur der allerletzte Satz darf immer wieder wahr werden. */
  if(oben&&STUFEN[s.st].fest&&!tagVon(s).letzter)return gesperrt?'hand':'voll';
  z.w[platz]=gesperrt?0:(z.w[platz]+1)%WORTSTUFEN;
  return gesperrt?'hand':'ok';
}
function lege(s,wo){
  if(!dran(s,'bericht'))return;
  s.zettel[s.i].wo=wo;
  const offen=s.zettel.findIndex(z=>!z.wo);
  if(offen>=0)s.i=offen;else if(tagVon(s).letzter)abgeben(s);else s.phase='pruefen';
}
/* Noa und Karim liegen vor dem letzten Zettel. Für die Akte sind sie nicht vorhanden. */
const kicker=s=>dran(s,'bericht')&&!!tagVon(s).kicker&&!s.gekickert&&s.zettel.filter(z=>!z.wo).length===1;
const kickere=s=>{if(kicker(s))s.gekickert=true};
const hole=(s,i)=>{if(!dran(s,'pruefen'))return;s.i=i;s.zettel[i].wo=null;s.phase='bericht'};
const gemeldet=s=>s.zettel.filter(z=>z.wo==='akte');
/* So dick wird die Akte, wenn alles so abgegeben wird. Der Zettel auf dem Tisch zählt mit. */
const aussicht=s=>tagVon(s).letzter?s.akte:s.akte+s.zettel.reduce((a,z,i)=>a+(z.wo==='akte'||s.phase==='bericht'&&i===s.i&&!z.wo?gewicht(z):0),0);

const PRUEFUNG={
  drei:s=>gemeldet(s).length>=3,
  vier:s=>gemeldet(s).length>=4,
  woerter:s=>!gemeldet(s).some(z=>VERBOTEN.test(satz(z.id,z.w))),
  fuehrung:s=>s.fuehrung!=='keiner',
  tiere:s=>!gemeldet(s).some(z=>TIERE.includes(wer(z.id))),
  amtlich:s=>gemeldet(s).every(z=>summe(z.w)>0),
  pruefer:s=>!gemeldet(s).some(z=>wer(z.id)==='kk'),
  quote:s=>hergestellt(s).length>0
};
/* Was heute gilt: alles bisherige, ohne Eintagsregeln und ohne abgelöste. An den letzten beiden Tagen gilt nichts mehr. */
function vorschriften(s){
  if(s.tag>VORSCHRIFTEN.length)return[];
  const l=VORSCHRIFTEN.slice(0,s.tag),weg=l.map(v=>v.statt);
  return l.filter((v,i)=>(!v.nur||i===s.tag-1)&&!weg.includes(v.p));
}
const brauchtFuehrung=s=>vorschriften(s).some(v=>v.p==='fuehrung');
/* Aus dem Bericht geht es zur Namensfrage oder gleich weiter */
const einreichen=s=>{if(!dran(s,'pruefen'))return;if(brauchtFuehrung(s)&&!s.fuehrung)s.phase='fuehrung';else abgeben(s)};
const benenne=(s,i)=>{if(!dran(s,'fuehrung'))return;s.fuehrung=i;abgeben(s)};

function abgeben(s){
  const g=gemeldet(s);let schwere=0;
  for(const z of s.zettel)if(z.wo==='weg')s.weg.push({tag:s.tag,id:z.id,w:[...z.w]});
  if(tagVon(s).letzter){s.gekuendigt=g.length>0&&summe(g[0].w)===0;s.morgen=ohneBericht();return zurNacht(s)}
  for(const z of g){schwere+=gewicht(z);plus(s,wer(z.id),summe(z.w));s.archiv.push({tag:s.tag,id:z.id,w:[...z.w]})}
  if(s.fuehrung&&s.fuehrung!=='keiner'){
    schwere+=TIERE.includes(s.fuehrung)?MASS.fuehrungTier:MASS.fuehrung;
    if(s.fuehrung!=='ka')plus(s,s.fuehrung,MASS.fuehrungPunkte);
  }
  const verstoss=vorschriften(s).filter(v=>!PRUEFUNG[v.p](s)).map(v=>v.p);
  s.ruegen+=verstoss.length;
  s.akte=Math.max(0,s.akte+schwere-STUFEN[s.st].ruege*verstoss.length);
  s.morgen={urteil:schwere<20?'duenn':schwere<40?'mittel':'dick',verstoss,fehlt:s.zettel.filter(z=>z.wo==='weg').length,mass:[]};
  if(vorbei(s))return;
  if(tagVon(s).ausschuss)s.phase='ausschuss';else if(EREIGNISSE[s.tag])s.phase='ereignis';else zurNacht(s);
}
/* Zu viel ist zu viel, egal woher es kommt */
function vorbei(s){
  const voll=s.akte>=100;s.akte=Math.min(100,s.akte);
  if((s.punkte.mi||0)>=MASS.selbst)schluss(s,'selbst');else if(voll)schluss(s,'behrens');else return false;
  s.tage.push(2);
  return true;
}
/* Jemensch steht in der Tür und will etwas: erst die Antwort, dann geht es in die Küche */
function ereignis(s,n){if(!dran(s,'ereignis')||s.antwort!==null)return;s.antwort=String(n);aendere(s,EREIGNISSE[s.tag].a[n][1])}
function beschuldige(s,i){
  if(!dran(s,'ausschuss')||s.antwort!==null)return;
  s.antwort=i;
  if(i==='mi')aendere(s,{heim:MASS.selbstGenannt});
  else if(i!=='keiner'&&!TIERE.includes(i)){s.verraten=i;aendere(s,{akte:MASS.verratAkte,heim:-MASS.verratHeim,punkte:{[i]:MASS.verrat}})}
}
const nachEreignis=s=>{if(dran(s,'ereignis','ausschuss')&&s.antwort!==null&&!vorbei(s))zurNacht(s)};

/* ---------- Der Lesetag: Die Akte liegt auf dem Küchentisch ---------- */
/* Von jeder Person der schlimmste Satz, die schlimmsten zuerst. Michas eigene Sätze liest niemensch vor. */
function auswahl(s){
  const je={};
  for(const a of s.archiv){const i=wer(a.id);if(i!=='mi'&&summe(a.w)>0&&(!je[i]||summe(a.w)>=summe(je[i].w)))je[i]=a}
  return Object.values(je).sort((a,b)=>summe(b.w)-summe(a.w)).slice(0,MASS.lesung).map(a=>({tag:a.tag,id:a.id,alt:[...a.w],w:[...a.w],ja:null}));
}
/* Jetzt macht jeder Tipp ein Wort wieder ein Stück wahrer */
const zurueck=(s,platz)=>{if(!dran(s,'lesung'))return;const e=s.lesung[s.i];if(e.ja===null)e.w[platz]=e.w[platz]>0?e.w[platz]-1:e.alt[platz]};
function stehe(s,ja){
  if(!dran(s,'lesung'))return false;
  const e=s.lesung[s.i];if(e.ja!==null||ja&&summe(e.w))return false;
  e.ja=ja;if(!ja)e.w=[...e.alt];
  aendere(s,ja?{akte:-MASS.stufe*summe(e.alt),heim:MASS.zurueck}:{heim:-MASS.bestehen});return true;
}
function naechster(s){if(!dran(s,'lesung')||s.lesung[s.i].ja===null)return;if(s.i<s.lesung.length-1)s.i++;else{s.morgen=ohneBericht();zurNacht(s)}}
const gestanden=s=>s.lesung.filter(e=>e.ja).length;

/* ---------- Nacht ---------- */
const zurNacht=s=>{s.antwort=null;s.nacht={szene:szene(s),teller:0,antwort:null};s.phase='nacht'};
/* Wer heute am meisten abbekommen hat, steht nachts neben dir. Sonst kommt die Ersatzszene. */
function szene(s){
  const heute=i=>s.zettel.filter(z=>z.wo==='akte'&&wer(z.id)===i).reduce((a,z)=>a+summe(z.w),0);
  const passt=({wer:i,wenn:w})=>!w?.1:
    w.weg?(s.weg.length>=w.weg?100:0):
    w.irgendwer?(Object.values(s.vorher).some(p=>ampel(p)>0)?50:0):
    w.gestanden?(s.lesung.length&&gestanden(s)*2>=s.lesung.length?50:0):
    w.heute?(heute(i)>=MASS.szene?1+heute(i)-(s.nah.includes(i)?.5:0):0):
    w.besuch?(s.post.mass.some(m=>m[0]===i)?1+(s.vorher[i]||0):0):0;
  const l=NAECHTE[s.tag-1].szenen.map((x,i)=>[passt(x),i]);
  return l.reduce((a,b)=>b[0]>a[0]?b:a)[1];
}
const szeneJetzt=s=>NAECHTE[s.tag-1].szenen[s.nacht.szene];
/* [wer redet, was] */
function zeile(s,n){
  const x=szeneJetzt(s),[i,t]=Array.isArray(x.z[n])?x.z[n]:[x.wer,x.z[n]],z=s.zettel.find(z=>z.wo==='akte'&&wer(z.id)===x.wer),w=s.weg[0];
  return[i,t.replace('{satz}',()=>z?kern(z.id,z.w):'').replace('{weg}',()=>w?satz(w.id,w.w):'')];
}
function gespuelt(s){if(dran(s,'nacht')&&s.nacht.teller<3){s.nacht.teller++;s.zuhause=klemm(s.zuhause+MASS.teller,0,100)}}
function antworte(s,n){
  if(!dran(s,'nacht')||s.nacht.teller<3)return;
  const x=szeneJetzt(s),a=x.a[n];
  s.nacht.antwort=n;s.zuhause=klemm(s.zuhause+a[1],0,100);
  if(a[3]&&x.wer!=='ka'&&!s.nah.includes(x.wer))s.nah.push(x.wer);
  s.phase='schlaf';
}
/* Wie brenzlig der Tag war, für die Karte zum Teilen: 0 ruhig, 1 knapp, 2 Gefahr. abends und morgens ist die Dicke der Akte. Zählt sie morgens nicht mehr, ist dünn egal. */
const brenzlig=(abends,morgens,egal)=>abends>=95||!egal&&morgens<=5?2:abends>=85||!egal&&morgens<=15?1:0;
/* Ein neuer Morgen: Die Akte wird dünner, und was drinsteht, hat Folgen */
function schlafe(s){
  if(!dran(s,'schlaf'))return;
  if(tagVon(s).letzter)return schluss(s,s.nacht.antwort===1?'befoerdert':s.weg.length>=MASS.gegenakte?'geheim':gruende(s).length?'raus':'bleib');
  if(tagVon(s).lesung&&s.lesung.length&&!gestanden(s))return schluss(s,'manifest');
  const alt=s.vorher;
  s.post={...s.morgen,mass:Object.keys(LEUTE).filter(i=>stand(s,i)>ampel(alt[i]||0)).map(i=>[i,stand(s,i)])};
  s.morgen=null;s.nacht=null;s.tag++;
  const abends=s.akte;s.akte=klemm(abends-schwund(s,s.tag),0,100);s.tage.push(brenzlig(abends,s.akte,!zaehlt(s)));
  s.zuhause=klemm(s.zuhause-MASS.besuch*s.post.mass.length,0,100);
  if(hergestellt(s).filter(i=>i!=='mi').length>=MASS.leer)return schluss(s,'befoerdert');
  if(s.akte<=0&&zaehlt(s))return schluss(s,'abzug');
  austeilen(s);s.phase='post';
}
/* Reicht die Akte für morgen früh? */
const morgenZuDuenn=(s,akte)=>s.tag<TAGE.length&&zaehlt({tag:s.tag+1})&&akte<=schwund(s,s.tag+1);
const schluss=(s,e)=>{s.aus=e;s.phase='ende'};
/* Was gegen Micha spricht, wenn er fragt, ob er bleiben darf. Nichts davon darf übrig sein. */
const gruende=s=>[hergestellt(s).filter(i=>i!=='mi').length>1&&'gefaehrder',gestanden(s)<s.lesung.length&&'gestanden',s.verraten&&'verraten',s.zuhause<STUFEN[s.st].daheim&&'heim',!s.gekuendigt&&'gekuendigt'].filter(Boolean);

const stufenwort=(l,v)=>(l.find(([bis])=>v<=bis)||l.at(-1))[1];

/* ---------- Gespeichertes prüfen ----------
   In den Speicher können auch andere Seiten derselben Adresse schreiben. Deshalb wird der Stand Feld für Feld neu aufgebaut, und im Zweifel gibt es keinen.
   Spielstände aus dem Prototyp mit drei Tagen laufen weiter, und wer noch keinen Dienstgrad hatte, bekommt eine Planstelle. */
function heil(l){
  try{
    const o=(x,i)=>typeof i==='string'&&Object.hasOwn(x,i),z=(x,a,b)=>{if(!Number.isFinite(x)||x<a||x>b)throw 0;return x},g=(x,a,b)=>{if(!Number.isInteger(x))throw 0;return z(x,a,b)};
    const nur=(x,erlaubt)=>{if(!erlaubt.includes(x))throw 0;return x},liste=(x,f,max=99)=>{if(!Array.isArray(x)||x.length>max)throw 0;return x.map(f)};
    const person=i=>{if(!o(LEUTE,i))throw 0;return i},punkte=x=>Object.fromEntries(Object.entries(x||{}).map(([i,p])=>[person(i),g(p,0,99)])),w=x=>[g(x[0],0,2),g(x[1],0,2)];
    const zettel=(x,mehr)=>{if(!o(ZETTEL,x.id))throw 0;return{...mehr(x),id:x.id,w:w(x.w)}},alt=x=>zettel(x,y=>({tag:g(y.tag,1,TAGE.length)}));
    const post=x=>({urteil:nur(x.urteil,[null,'duenn','mittel','dick']),verstoss:liste(x.verstoss,v=>nur(v,Object.keys(PRUEFUNG))),mass:liste(x.mass,m=>{if(!o(MASSNAHMEN,m[0]))throw 0;return[m[0],g(m[1],1,2)]}),fehlt:g(x.fehlt,0,9)});
    if(l.v!==1)return null;
    const tag=g(l.tag,1,TAGE.length),t=TAGE[tag-1],phase=nur(l.phase,['post','bericht','pruefen','fuehrung','ereignis','ausschuss','lesung','nacht','schlaf']);
    const s={v:1,st:l.st===undefined?'plan':nur(l.st,Object.keys(STUFEN)),tag,phase,akte:z(l.akte,0,100),zuhause:z(l.zuhause,0,100),punkte:punkte(l.punkte),vorher:punkte(l.vorher),nah:[...new Set(liste(l.nah,person))],
      zettel:liste(l.zettel,x=>zettel(x,y=>({wo:nur(y.wo,[null,'akte','weg'])}))),i:0,
      archiv:liste(l.archiv,alt),weg:liste(l.weg,alt),
      ruegen:g(l.ruegen,0,99),post:post(l.post),morgen:null,nacht:null,fuehrung:l.fuehrung==null?null:l.fuehrung==='keiner'?'keiner':person(l.fuehrung),
      antwort:null,verraten:l.verraten==null?null:person(l.verraten),gekuendigt:l.gekuendigt===true,gekickert:l.gekickert===true,
      lesung:liste(l.lesung||[],x=>{const e={tag:g(x.tag,1,TAGE.length),id:zettel(x,()=>({})).id,alt:w(x.alt),w:w(x.w),ja:nur(x.ja,[null,true,false])};if(!Array.isArray(LESUNG[wer(e.id)])||!summe(e.alt)||e.w.some((v,i)=>v>e.alt[i]))throw 0;return e},MASS.lesung),tage:liste(l.tage||[],x=>nur(x,[null,0,1,2]),tag-1),aus:null};
    while(s.tage.length<tag-1)s.tage.unshift(null); /* Spielstände vor 1.1 wissen das nicht */
    if(s.zettel.length!==t.leute.length||s.zettel.some((x,i)=>wer(x.id)!==t.leute[i])||!!s.lesung.length&&!t.lesung&&!t.letzter)return null;
    if(t.lesung?!['post','lesung','nacht','schlaf'].includes(phase):phase==='lesung')return null;
    if(t.letzter&&!['post','bericht','nacht','schlaf'].includes(phase))return null;
    if(phase==='lesung'){if(!s.lesung.length)return null;s.i=g(l.i,0,s.lesung.length-1)}else if(s.zettel.length)s.i=g(l.i,0,s.zettel.length-1);
    if(phase==='ereignis'&&!EREIGNISSE[tag]||phase==='ausschuss'&&!t.ausschuss||phase==='fuehrung'&&!brauchtFuehrung(s))return null;
    if(phase==='ereignis'&&l.antwort!=null)s.antwort=nur(l.antwort,['0','1']);
    if(phase==='ausschuss'&&l.antwort!=null)s.antwort=l.antwort==='keiner'?'keiner':nur(l.antwort,bekannt(s));
    if(['ereignis','ausschuss','nacht','schlaf'].includes(phase))s.morgen=post(l.morgen);
    if(phase==='nacht'||phase==='schlaf')
      s.nacht={szene:g(l.nacht.szene,0,NAECHTE[tag-1].szenen.length-1),teller:g(l.nacht.teller,0,3),antwort:phase==='schlaf'?g(l.nacht.antwort,0,1):null};
    if(phase==='bericht'&&s.zettel[s.i].wo)return null;
    if(['pruefen','fuehrung','ereignis','ausschuss'].includes(phase)&&s.zettel.some(x=>!x.wo))return null;
    return s;
  }catch{return null}
}
