// Zufallspartien und zerstörte Spielstände: Nichts darf abstürzen, und jeder echte Stand muss das Speichern überleben
const lade=require('./kern.js'),k=lade(),r=n=>Math.random()*n|0,N=+process.argv[2]||4000,enden={},szenen=new Set(),zettel=new Set(),f=new Set();
const wahl={zettel:()=>[r(3),r(3),r(3)?'akte':'weg'],fuehrung:()=>['keiner',...Object.keys(k.LEUTE)][r(10)],antwort:()=>r(2)};
const art=[wahl,{...wahl,zettel:()=>[r(2),0,r(5)?'akte':'weg']},{...wahl,zettel:()=>r(4)?[0,r(2),'akte']:[2,2,'akte']}];
let staende=[];const gleich=(a,b)=>{try{require('assert').deepStrictEqual(a,b);return true}catch{return false}};
for(let i=0;i<N;i++){
  const s=lade.partie(k,art[i%3],s=>{
    if(!(s.akte>=0&&s.akte<=100&&s.zuhause>=0&&s.zuhause<=100))f.add('Wert außerhalb: '+s.akte+' '+s.zuhause);
    for(const z of s.zettel)zettel.add(z.id);
    if(s.aus)return;
    if(s.phase==='nacht'){szenen.add(s.tag+k.szeneJetzt(s).wer+s.nacht.szene);for(const n of[0,1,2])if(/[{}]|undefined|„“/.test(k.zeile(s,n)))f.add('Platzhalter offen: '+k.zeile(s,n))}
    const t=JSON.stringify(s),h=k.heil(JSON.parse(t));
    if(!h)f.add('Echter Spielstand abgelehnt, Phase '+s.phase);
    else{const a=JSON.parse(t),b=JSON.parse(JSON.stringify(h));for(const x of Object.keys(a))if(x!=='i'&&!gleich(a[x],b[x]))f.add('Spielstand verändert: '+x+' '+JSON.stringify(a[x])+' → '+JSON.stringify(b[x]))}
    if(staende.length<400&&r(20)===0)staende.push(t);
  });
  enden[s.aus]=(enden[s.aus]||0)+1;
}
/* Kaputtmachen: irgendein Feld durch Unsinn ersetzen. Entweder kommt null heraus oder ein Stand, mit dem sich zu Ende spielen lässt. */
const UNSINN=[null,-1,1e9,NaN,'x','<img src=x>',[],{},true,'constructor','__proto__'];let weg=0,ok=0;
for(let i=0;i<N;i++){
  const s=JSON.parse(staende[r(staende.length)]);let o=s;
  for(;;){const ks=Object.keys(o);if(!ks.length)break;const x=ks[r(ks.length)];if(o[x]&&typeof o[x]==='object'&&r(3)){o=o[x];continue}o[x]=UNSINN[r(UNSINN.length)];break}
  let h;try{h=k.heil(s)}catch(e){f.add('heil stürzt ab: '+e.message);continue}
  if(!h){weg++;continue}
  ok++;if(JSON.stringify(h).includes('<img'))f.add('Fremder Text im Stand');
  try{let n=0;while(!h.aus&&n++<200){if(h.phase==='post')h.phase='bericht';else if(h.phase==='bericht')k.lege(h,'akte');else if(h.phase==='pruefen')k.einreichen(h);else if(h.phase==='fuehrung')k.benenne(h,'ka');else if(h.phase==='nacht'){k.zeile(h,2);k.antworte(h,0)}else k.schlafe(h)}if(!h.aus)f.add('Geflickter Stand endet nicht: '+h.phase)}catch(e){f.add('Geflickter Stand stürzt ab: '+e.message)}
}
const alle=k.NAECHTE.reduce((a,n)=>a+n.szenen.length,0);
for(const i in k.ENDEN)if(!enden[i])f.add('Ende nie erreicht: '+i);
if(szenen.size<alle)f.add(`Nur ${szenen.size} von ${alle} Nachtszenen erreicht`);
for(const i in k.ZETTEL)if(!zettel.has(i))f.add('Zettel nie gesehen: '+i);
console.log(`${N} Partien`,enden,`| ${szenen.size} von ${alle} Szenen | ${N} kaputte Stände: ${ok} geflickt, ${weg} verworfen`);
if(f.size){console.log('✗ '+[...f].slice(0,20).join('\n  '));process.exitCode=1}else console.log('Hält');
