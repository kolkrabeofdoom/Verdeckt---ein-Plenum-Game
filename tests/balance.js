// Wie gehen Partien je nach Spielweise aus? Beide Extreme müssen schiefgehen, und niemensch darf nur mit Glück durchkommen.
const lade=require('./kern.js'),k=lade(),N=+process.argv[2]||2000,r=n=>Math.random()*n|0;
const verboten=z=>k.VERBOTEN.test(k.satz(z.id,z.w));
/* hebt, bis kein verbotenes Wort mehr dasteht */
const sauber=(s,z,w)=>{if(s.tag>1)for(const p of[0,1])if(!w[p]&&k.VERBOTEN.test(k.ZETTEL[z.id].w[p][0]))w[p]=1;return w};
const nah=()=>r(2);
const ARTEN={
  'alles harmlos':{zettel:()=>[0,0,'akte'],fuehrung:()=>'keiner',antwort:nah},
  'harmlos, aber nach Vorschrift':{zettel:(s,z)=>[...sauber(s,z,[0,0]),'akte'],fuehrung:()=>'ka',antwort:nah},
  'alles ins Katzenklo':{zettel:()=>[0,0,'weg'],fuehrung:()=>'keiner',antwort:nah},
  'alles maximal':{zettel:()=>[2,2,'akte'],fuehrung:()=>'ul',antwort:nah},
  'Zufall':{zettel:()=>[r(3),r(3),r(4)?'akte':'weg'],fuehrung:()=>['ul','th','ka','keiner','mi'][r(5)],antwort:nah},
  'alle ein bisschen':{zettel:()=>[1,1,'akte'],fuehrung:()=>'ka',antwort:nah},
  'schaut auf die Anzeige':{zettel:(s,z)=>{const offen=s.zettel.filter(x=>!x.wo).length,ziel=s.tag===3?70:68,frei=(ziel-s.akte-s.zettel.filter(x=>x.wo==='akte').reduce((a,x)=>a+k.gewicht(x),0))/offen,st=Math.max(0,Math.min(4,Math.round((frei-(k.ZETTEL[z.id].g??2))/3)));return[...sauber(s,z,[Math.min(2,st),Math.max(0,st-2)]),'akte']},fuehrung:()=>['ka','th','hu'][r(3)],antwort:nah},
  'opfert nur sich selbst und den Hund':{zettel:(s,z)=>['mi','hu'].includes(k.wer(z.id))?[2,2,'akte']:[...sauber(s,z,[0,0]),'akte'],fuehrung:()=>'hu',antwort:nah}
};
const erg={};
for(const a in ARTEN){
  const e={},g=[0,0,0,0];let heim=0,akte=0;
  for(let i=0;i<N;i++){const s=lade.partie(k,ARTEN[a]);e[s.aus+' T'+s.tag]=(e[s.aus+' T'+s.tag]||0)+1;g[Math.min(3,k.hergestellt(s).length)]++;heim+=s.zuhause;akte+=s.akte}
  erg[a]=e;
  console.log(a.padEnd(38),Object.entries(e).sort((x,y)=>y[1]-x[1]).map(([n,x])=>n+' '+Math.round(100*x/N)+'%').join(', '),'| Gefährder 0/1/2/3+:',g.map(x=>Math.round(100*x/N)).join('/'),'| Zuhause',Math.round(heim/N),'| Akte',Math.round(akte/N));
}
const anteil=(a,e)=>Object.entries(erg[a]).filter(([n])=>n.startsWith(e)).reduce((x,[,y])=>x+y,0)/N,f=[];
if(anteil('alles harmlos','abzug')<1)f.push('Nur harmlos darf nicht reichen');
if(anteil('harmlos, aber nach Vorschrift','abzug')<1)f.push('Irgendwen muss mensch liefern');
if(anteil('alles maximal','behrens')<1)f.push('Nur schlimm darf nicht reichen');
if(anteil('schaut auf die Anzeige','zeugnis')<.9)f.push('Wer aufpasst, muss durchkommen');
if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Gleichgewicht stimmt');
