// Jeder Spielschritt zur falschen Zeit oder doppelt darf nichts ändern. So schadet kein Doppeltipp und kein verspäteter Aufruf.
const assert=require('assert'),lade=require('./kern.js'),k=lade(),f=new Set();
const SCHRITTE={post:['gelesen'],bericht:['tippe','lege','kickere'],pruefen:['hole','einreichen'],fuehrung:['benenne'],ereignis:['ereignis','nachEreignis'],ausschuss:['beschuldige','nachEreignis'],lesung:['zurueck','stehe','naechster'],nacht:['gespuelt','antworte'],schlaf:['schlafe']};
const WERT={tippe:0,lege:'akte',hole:0,benenne:'ul',ereignis:0,beschuldige:'ul',zurueck:0,stehe:false,antworte:0},alle=[...new Set(Object.values(SCHRITTE).flat())];
const gesehen=new Set(),kopie=s=>JSON.parse(JSON.stringify(s)),pruef=(s,n,was)=>{const a=kopie(s),b=kopie(s);try{k[n](b,WERT[n])}catch(e){f.add(`${was}: ${n} stürzt ab, ${e.message}`);return}try{assert.deepStrictEqual(kopie(b),a)}catch{f.add(`${was}: ${n} ändert den Stand`)}};
const schau=s=>{
  const p=s.phase+(s.antwort!==null?'+':'')+(s.phase==='lesung'&&s.lesung[s.i].ja!==null?'+':'')+(s.phase==='nacht'&&s.nacht.teller<3?'-':'');
  if(gesehen.has(p))return;gesehen.add(p);
  for(const n of alle)if(!(SCHRITTE[s.phase]||[]).includes(n))pruef(s,n,'Phase '+p);
  if(p==='ereignis+')pruef(s,'ereignis',p);if(p==='ausschuss+')pruef(s,'beschuldige',p);if(p==='ereignis'||p==='ausschuss')pruef(s,'nachEreignis',p);
  if(p==='lesung')pruef(s,'naechster',p);if(p==='lesung+')for(const n of['stehe','zurueck'])pruef(s,n,p);
  if(p==='nacht-')pruef(s,'antworte',p);if(p==='nacht')pruef(s,'gespuelt',p);
};
for(let i=0;i<300;i++)lade.partie(k,{zettel:lade.mitte(k),ausschuss:()=>'mi',ereignis:()=>1},schau);
// Mit Durchschlag wird ein Wort nur noch schlimmer, in allen anderen Dienstgraden steht beim dritten Mal wieder die Wahrheit da
for(const st in k.STUFEN){const t=k.neu(st);k.gelesen(t);for(let i=0;i<3;i++)k.tippe(t,0);if(t.zettel[0].w[0]!==(k.STUFEN[st].fest?2:0))f.add('Dreimal tippen stimmt nicht: '+st)}
{const t=k.neu('fest');t.tag=k.TAGE.length;t.phase='bericht';t.zettel=[{id:'mi10',w:[2,0],wo:null}];k.tippe(t,0);if(t.zettel[0].w[0])f.add('Der letzte Satz muss immer wahr werden können')}
// Die Karte zum Teilen: Am Lesetag ist egal, wie dünn die Akte ist, davor nicht
for(const [tag,soll] of [[7,1],[8,0]]){const t=k.neu('plan');t.tag=tag;t.phase='schlaf';t.akte=k.MASS.schwund[tag]+10;t.morgen={urteil:null,verstoss:[],mass:[],fehlt:0};t.nacht={szene:0,teller:3,antwort:0};k.schlafe(t);if(t.tage.at(-1)!==soll)f.add(`Tag ${tag} mit dünner Akte am Morgen: ${t.tage.at(-1)} statt ${soll}`)}
for(const p of Object.keys(SCHRITTE))if(![...gesehen].some(x=>x.startsWith(p)))f.add('Phase nie erreicht: '+p);
console.log(`${gesehen.size} Zustände, ${alle.length} Schritte`);
if(f.size){console.log('✗ '+[...f].join('\n  '));process.exitCode=1}else console.log('Kein Schritt zur falschen Zeit');
