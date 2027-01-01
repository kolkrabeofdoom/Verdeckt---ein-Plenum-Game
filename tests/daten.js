// Statische Prüfung der Texte
const k=require('./kern.js')(),{LEUTE,TAGE,GRADE,FRAGEN,STUFEN,NEBENPOST,KICKER,ZETTEL,VORSCHRIFTEN,POST,MASSNAHMEN,FUEHRUNG,EREIGNISSE,AUSSCHUSS,LESUNG,NAECHTE,TELLER,SAGT,ENDEN,ZEUGNIS}=k,f=[];
const alt=/\b(man|jemand(en|em)?|niemand(en|em)?)\b/i,neu=/\b([jn]ie|je)?mensch(en)?\b/i,neuAmt=/\b(jemensch|niemensch)/i;
// Alles, was das Haus sagt, und alles, was die Behörde sagt
const haus=[],amt=[];
const sammle=(x,wohin,wo)=>{if(typeof x==='string')wohin.push([wo,x]);else if(Array.isArray(x))x.forEach(y=>sammle(y,wohin,wo));else if(x&&typeof x==='object')for(const i in x)sammle(x[i],wohin,wo+'.'+i)};
for(const i in ZETTEL){
  const z=ZETTEL[i],p=i.slice(0,2),tag=parseInt(i.slice(2));
  if(!LEUTE[p])f.push(i+': Person gibt es nicht');
  if(!TAGE[tag-1]?.leute.includes(p))f.push(i+': kommt an dem Tag nie dran');
  if(!/^[a-z]{2}(\d|10)[bc]?$/.test(i))f.push(i+': Name');
  if(!z.t.includes('{0}')||!z.t.includes('{1}'))f.push(i+': Platz fehlt');
  if(z.w.length!==2||z.w.some(w=>w.length!==3||new Set(w).size!==3))f.push(i+': Es braucht zwei Plätze mit je drei verschiedenen Stufen');
  haus.push([i,z.t.replace(/\{\d\}/g,'')]);z.w.forEach(w=>{haus.push([i,w[0]]);amt.push([i,w[1]],[i,w[2]])});
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){const t=k.satz(i,[a,b]);if(/[{}]|undefined|\.\.| {2}/.test(t)||!/[.!?]$/.test(t))f.push(i+': '+t)}
  // Verbotene Wörter müssen sich durch Zuspitzen loswerden lassen
  if(k.VERBOTEN.test(k.satz(i,[1,1]))||k.VERBOTEN.test(k.satz(i,[2,2])))f.push(i+': verbotenes Wort bleibt stehen');
}
TAGE.forEach((t,n)=>{t.leute.forEach(p=>{if(!ZETTEL[p+(n+1)])f.push(`Tag ${n+1}: kein Zettel für ${p}`)});haus.push(['klopft',t.klopft])});
NAECHTE.forEach((n,t)=>{
  sammle([n.auftakt,n.schluss,n.frage,n.teller],haus,'nacht'+(t+1));
  if(n.teller&&n.teller.length!==3)f.push(`Nacht ${t+1}: drei Stücke Geschirr`);
  if(n.szenen.filter(x=>!x.wenn).length!==1||n.szenen.at(-1).wenn)f.push(`Nacht ${t+1}: genau eine Ersatzszene, und zwar am Schluss`);
  n.szenen.forEach(x=>{
    if(!LEUTE[x.wer]||x.z.length!==3||x.a.length!==2)f.push(`Nacht ${t+1}, ${x.wer}: Aufbau`);
    if(x.z.join().includes('{satz}')&&!x.wenn?.heute)f.push(`Nacht ${t+1}, ${x.wer}: {satz} ohne Meldung von heute`);
    if(x.z.join().includes('{weg}')&&!x.wenn?.weg)f.push(`Nacht ${t+1}, ${x.wer}: {weg} ohne weggeworfenen Zettel`);
    /* Dieter und Kollege K. reden wie früher, der Text in Klammern nicht */
    for(const l of x.z){const [i,t_]=Array.isArray(l)?l:[x.wer,l];(['di','kk'].includes(i)&&t_[0]!=='('?amt:haus).push(['nacht'+(t+1)+i,t_])}
    sammle(x.a.map(a=>[a[0],a[2]]),haus,'nacht'+(t+1)+x.wer)})});
for(const t in EREIGNISSE){const x=EREIGNISSE[t];(['di','kk'].includes(x.wer)?amt:haus).push(['ereignis'+t,x.t.replace(/\(.*\)/,'')]);sammle(x.a.map(a=>a[0]),haus,'ereignis'+t);
  if(x.a.length!==2||x.a.some(a=>Object.keys(a[1]).some(i=>!['akte','heim','punkte'].includes(i))||Object.keys(a[1].punkte||{}).some(i=>!LEUTE[i])))f.push('Ereignis '+t+': Aufbau')}
sammle([AUSSCHUSS,LESUNG],haus,'text');
for(const i in LEUTE)if(!['mi','ka','pu'].includes(i)&&LESUNG[i]?.length!==3)f.push('Lesung fehlt: '+i);
for(const i in LEUTE){if(MASSNAHMEN[i]?.length!==2&&!['ka','pu'].includes(i))f.push('Maßnahme fehlt: '+i);if(!LEUTE[i].ab&&!FUEHRUNG[i])f.push('Führung fehlt: '+i)}
if(!(VORSCHRIFTEN.length>=TAGE.filter(t=>!t.lesung&&!t.letzter).length&&POST.lage.length>=TAGE.length&&POST.knopf.length>=TAGE.length&&POST.schwund.length>=TAGE.length&&NAECHTE.length>=TAGE.length))f.push('Nicht jeder Tag hat Post, Vorschrift und Nacht');
VORSCHRIFTEN.forEach(v=>{if(!k.PRUEFUNG[v.p])f.push('Vorschrift ohne Prüfung: '+v.p)});
sammle([GRADE,FRAGEN,KICKER],haus,'einweisung');sammle([NEBENPOST.map(x=>x.t),POST.fuss],amt,'nebenpost');
if(POST.fuss.length!==TAGE.length)f.push('Jeder Tag braucht eine Unterschrift');
NEBENPOST.forEach(x=>{if(!(x.tag>1&&x.tag<=TAGE.length)&&!(LEUTE[x.wer]&&[1,2].includes(x.stufe)))f.push('Nebenpost kommt nie an: '+x.t.slice(0,40))});
if(Object.keys(GRADE).join()!==Object.keys(STUFEN).join())f.push('Jeder Dienstgrad braucht Text in texte.js und Zahlen in regeln.js');
sammle([SAGT,TELLER,ENDEN,POST.lage,FUEHRUNG.frage,FUEHRUNG.hinweis,FUEHRUNG.keiner],haus,'spiel');
sammle([MASSNAHMEN,VORSCHRIFTEN,ZEUGNIS.akte,ZEUGNIS.heim,ZEUGNIS.ruegen,Object.keys(LEUTE).map(i=>FUEHRUNG[i]||'')],amt,'amt');
for(const i of ['brief','duenn','mittel','dick','fehlt','schwund'])sammle(POST[i],amt,'post');
for(const [w,t] of haus)if(alt.test(t))f.push(`${w}: Das Haus sagt mensch, jemensch, niemensch: ${t}`);
for(const [w,t] of amt)if(neuAmt.test(t))f.push(`${w}: Die Behörde sagt das nicht: ${t}`);
console.log(`${Object.keys(ZETTEL).length} Zettel, ${NAECHTE.reduce((a,n)=>a+n.szenen.length,0)} Nachtszenen, ${Object.keys(ENDEN).length} Enden, ${haus.length+amt.length} Texte`);
if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Texte in Ordnung');
