// Statische Prüfung der Texte
const k=require('./kern.js')(),{LEUTE,TAGE,ZETTEL,VORSCHRIFTEN,POST,MASSNAHMEN,FUEHRUNG,NAECHTE,TELLER,SAGT,ENDEN,ZEUGNIS}=k,f=[];
const alt=/\b(man|jemand(en|em)?|niemand(en|em)?)\b/i,neu=/\b([jn]ie|je)?mensch(en)?\b/i,neuAmt=/\b(jemensch|niemensch)/i;
// Alles, was das Haus sagt, und alles, was die Behörde sagt
const haus=[],amt=[];
const sammle=(x,wohin,wo)=>{if(typeof x==='string')wohin.push([wo,x]);else if(Array.isArray(x))x.forEach(y=>sammle(y,wohin,wo));else if(x&&typeof x==='object')for(const i in x)sammle(x[i],wohin,wo+'.'+i)};
for(const i in ZETTEL){
  const z=ZETTEL[i],p=i.slice(0,2),tag=+i[2];
  if(!LEUTE[p])f.push(i+': Person gibt es nicht');
  if(!TAGE[tag-1]?.leute.includes(p))f.push(i+': kommt an dem Tag nie dran');
  if(!/^[a-z]{2}\d[bc]?$/.test(i))f.push(i+': Name');
  if(!z.t.includes('{0}')||!z.t.includes('{1}'))f.push(i+': Platz fehlt');
  if(z.w.length!==2||z.w.some(w=>w.length!==3||new Set(w).size!==3))f.push(i+': Es braucht zwei Plätze mit je drei verschiedenen Stufen');
  haus.push([i,z.t.replace(/\{\d\}/g,'')]);z.w.forEach(w=>{haus.push([i,w[0]]);amt.push([i,w[1]],[i,w[2]])});
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){const t=k.satz(i,[a,b]);if(/[{}]|undefined|\.\.| {2}/.test(t)||!/[.!?]$/.test(t))f.push(i+': '+t)}
  // Verbotene Wörter müssen sich durch Zuspitzen loswerden lassen
  if(k.VERBOTEN.test(k.satz(i,[1,1]))||k.VERBOTEN.test(k.satz(i,[2,2])))f.push(i+': verbotenes Wort bleibt stehen');
}
TAGE.forEach((t,n)=>{t.leute.forEach(p=>{if(!ZETTEL[p+(n+1)])f.push(`Tag ${n+1}: kein Zettel für ${p}`)});haus.push(['klopft',t.klopft])});
NAECHTE.forEach((n,t)=>{
  sammle([n.auftakt,n.schluss],haus,'nacht'+(t+1));
  if(n.szenen.filter(x=>!x.wenn).length!==1||n.szenen.at(-1).wenn)f.push(`Nacht ${t+1}: genau eine Ersatzszene, und zwar am Schluss`);
  n.szenen.forEach(x=>{
    if(!LEUTE[x.wer]||x.z.length!==3||x.a.length!==2)f.push(`Nacht ${t+1}, ${x.wer}: Aufbau`);
    if(x.z.join().includes('{satz}')&&!x.wenn?.heute)f.push(`Nacht ${t+1}, ${x.wer}: {satz} ohne Meldung von heute`);
    if(x.z.join().includes('{weg}')&&!x.wenn?.weg)f.push(`Nacht ${t+1}, ${x.wer}: {weg} ohne weggeworfenen Zettel`);
    sammle([x.z,x.a.map(a=>[a[0],a[2]])],haus,'nacht'+(t+1)+x.wer)})});
for(const i in LEUTE){if(!MASSNAHMEN[i]&&i!=='ka')f.push('Maßnahme fehlt: '+i);if(!FUEHRUNG[i])f.push('Führung fehlt: '+i)}
if(!(VORSCHRIFTEN.length>=TAGE.length&&POST.lage.length>=TAGE.length&&POST.knopf.length>=TAGE.length&&POST.schwund.length>=TAGE.length&&NAECHTE.length>=TAGE.length))f.push('Nicht jeder Tag hat Post, Vorschrift und Nacht');
VORSCHRIFTEN.forEach(v=>{if(!k.PRUEFUNG[v.p])f.push('Vorschrift ohne Prüfung: '+v.p)});
sammle([SAGT,TELLER,ENDEN,ZEUGNIS.haus,POST.lage,FUEHRUNG.frage,FUEHRUNG.hinweis,FUEHRUNG.keiner],haus,'spiel');
sammle([MASSNAHMEN,VORSCHRIFTEN,ZEUGNIS.akte,ZEUGNIS.heim,ZEUGNIS.ruegen,Object.keys(LEUTE).map(i=>FUEHRUNG[i])],amt,'amt');
for(const i of ['anfang','duenn','mittel','dick','fehlt','schwund'])sammle(POST[i],amt,'post');
for(const [w,t] of haus)if(alt.test(t))f.push(`${w}: Das Haus sagt mensch, jemensch, niemensch: ${t}`);
for(const [w,t] of amt)if(neuAmt.test(t))f.push(`${w}: Die Behörde sagt das nicht: ${t}`);
console.log(`${Object.keys(ZETTEL).length} Zettel, ${NAECHTE.reduce((a,n)=>a+n.szenen.length,0)} Nachtszenen, ${Object.keys(ENDEN).length} Enden, ${haus.length+amt.length} Texte`);
if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Texte in Ordnung');
