// Zufallspartien und zerstörte Spielstände: Nichts darf abstürzen, und jeder echte Stand muss das Speichern überleben
const lade=require('./kern.js'),k=lade(),r=n=>Math.random()*n|0,N=+process.argv[2]||4000,enden={},szenen=new Set(),zettel=new Set(),beilagen=new Set(),tage=new Set(),f=new Set();
const aus=(...a)=>()=>a[r(a.length)];
const wahl={zettel:()=>[r(3),r(3),r(3)?'akte':'weg'],fuehrung:aus('keiner','ul','th','ka','hu','mi'),ereignis:aus(0,1),ausschuss:s=>aus('keiner',...k.bekannt(s))(),lesung:()=>r(3)>0,antwort:aus(0,1),letzter:()=>[r(2),0,r(4)?'akte':'weg']};
/* Wer nur würfelt, fliegt früh raus. Deshalb hält der Rest der Partien die Akte in der Mitte und kommt bis zum Plenum. */
const mitte=lade.mitte(k);
const art=[wahl,{...wahl,zettel:mitte},{...wahl,zettel:mitte,ereignis:()=>1,ausschuss:()=>'mi',lesung:()=>true,letzter:()=>[0,0,'akte']},{...wahl,zettel:(s,z)=>s.tag<4?[1,0,'akte']:mitte(s,z)}];
let staende=[];const phasen=new Set(),gleich=(a,b)=>{try{require('assert').deepStrictEqual(a,b);return true}catch{return false}};
for(let i=0;i<N;i++){
  const s=lade.partie(k,{...art[i%4],st:Object.keys(k.STUFEN)[r(4)]},s=>{phasen.add(s.phase);
    if(!(s.akte>=0&&s.akte<=100&&s.zuhause>=0&&s.zuhause<=100))f.add('Wert außerhalb: '+s.akte+' '+s.zuhause);
    for(const z of s.zettel)zettel.add(z.id);
    if(s.phase==='post')for(const t of k.nebenpost(s))beilagen.add(t);
    if(k.kicker(s)){const v=JSON.stringify(s),t=JSON.parse(v);k.kickere(t);t.gekickert=false;if(JSON.stringify(t)!==v)f.add('Noa und Karim sind in die Akte geraten')}
    if(s.aus)return;
    if(s.phase==='nacht'){szenen.add(s.tag+k.szeneJetzt(s).wer+s.nacht.szene);for(const n of[0,1,2])if(/[{}]|undefined|„“/.test(k.zeile(s,n)[1]))f.add('Platzhalter offen: '+k.zeile(s,n)[1])}
    const t=JSON.stringify(s),h=k.heil(JSON.parse(t));
    if(!h)f.add('Echter Spielstand abgelehnt, Phase '+s.phase);
    else{const a=JSON.parse(t),b=JSON.parse(JSON.stringify(h));for(const x of Object.keys(a))if(x!=='i'&&!gleich(a[x],b[x]))f.add('Spielstand verändert: '+x+' '+JSON.stringify(a[x])+' → '+JSON.stringify(b[x]))}
    if(staende.length<900&&r(40)===0)staende.push(t);
  });
  enden[s.aus]=(enden[s.aus]||0)+1;
  // Die Karte zum Teilen: passt zu Bluesky, zehn Tage, und verrät das Ende nur auf Wunsch
  for(const offen of[false,true]){const t=k.ergebniskarte(s,offen),z=t.split('\n'),n=[...new Intl.Segmenter('de').segment(t)].length;tage.add(z[1]);
    if(n>300||/undefined|null|NaN|[{}]/.test(t)||[...new Intl.Segmenter('de').segment(z[1])].length!==k.TAGE.length)f.add('Karte kaputt: '+t);
    if(t.includes('Ausgang: '+k.ENDEN[s.aus].n)!==offen)f.add('Karte verrät das Ende: '+t)}
  const alt=JSON.parse(JSON.stringify(k.neu()));delete alt.tage;if(i===0&&!k.heil(alt))f.add('Stand ohne Tagesliste abgelehnt');
}
/* Kaputtmachen: irgendein Feld durch Unsinn ersetzen. Entweder kommt null heraus oder ein Stand, mit dem sich zu Ende spielen lässt. */
const UNSINN=[null,-1,1e9,NaN,'x','<img src=x>',[],{},true,'constructor','__proto__'];let weg=0,ok=0;
for(let i=0;i<N;i++){
  const s=JSON.parse(staende[r(staende.length)]);let o=s;
  for(;;){const ks=Object.keys(o);if(!ks.length)break;const x=ks[r(ks.length)];if(o[x]&&typeof o[x]==='object'&&r(3)){o=o[x];continue}o[x]=UNSINN[r(UNSINN.length)];break}
  let h;try{h=k.heil(s)}catch(e){f.add('heil stürzt ab: '+e.message);continue}
  if(!h){weg++;continue}
  ok++;if(JSON.stringify(h).includes('<img'))f.add('Fremder Text im Stand');
  try{lade.partie(k,{zettel:()=>[0,1,'akte']},()=>{},h)}catch(e){f.add('Geflickter Stand stürzt ab: '+e.message)}
}
const alle=k.NAECHTE.reduce((a,n)=>a+n.szenen.length,0);
/* „Bleib“ braucht Absicht, das prüft balance.js */
for(const i in k.ENDEN)if(!enden[i]&&i!=='bleib')f.add('Ende nie erreicht: '+i);
if(szenen.size<alle)f.add(`Nur ${szenen.size} von ${alle} Nachtszenen erreicht, es fehlen `+k.NAECHTE.flatMap((n,t)=>n.szenen.map((x,i)=>(t+1)+x.wer+i)).filter(x=>!szenen.has(x)));
for(const x of k.NEBENPOST)if(!beilagen.has(x.t))f.add('Nebenpost nie gesehen: '+x.t.slice(0,40));
for(const i in k.ZETTEL)if(!zettel.has(i))f.add('Zettel nie gesehen: '+i);
console.log(`${N} Partien`,enden,`| ${szenen.size} von ${alle} Szenen | ${N} kaputte Stände: ${ok} geflickt, ${weg} verworfen`);
if(f.size){console.log('✗ '+[...f].slice(0,20).join('\n  '));process.exitCode=1}else console.log('Hält');
