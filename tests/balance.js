// Wie gehen Partien je nach Spielweise aus? Jedes Ende braucht eine Spielweise, mit der mensch es zuverlässig erreicht.
const lade=require('./kern.js'),k=lade(),N=+process.argv[2]||600,r=n=>Math.random()*n|0;
const regel=(s,p)=>k.vorschriften(s).some(v=>v.p===p);
const TABU=(s,z)=>regel(s,'tiere')&&k.wer(z.id)==='hu'||regel(s,'pruefer')&&k.wer(z.id)==='kk';
/* kleinste Stufen, die keine Vorschrift verletzen */
function sauber(s,z){
  const w=[0,0];
  if(regel(s,'woerter'))for(const p of[0,1])if(k.VERBOTEN.test(k.ZETTEL[z.id].w[p][0]))w[p]=1;
  if(regel(s,'amtlich')&&!w[0]&&!w[1])w[0]=1;
  return w;
}
const akteNach=s=>s.akte+s.zettel.reduce((a,x)=>a+(x.wo==='akte'?k.gewicht(x):0),0);
/* Zielt auf eine Aktendicke. streuen: möglichst niemenschen kippen, sonst immer auf dieselben. geheim: so viel wie erlaubt ins Katzenklo */
const zielt=(ziel,o={})=>(s,z)=>{
  const i=k.wer(z.id),w=sauber(s,z);
  if(TABU(s,z))return[0,0,'weg'];
  if(i==='mi'&&(s.punkte.mi||0)>=8)return[0,0,'weg']; /* lieber eine Rüge als nach sich selbst fahnden */
  const offen=s.zettel.filter(x=>!x.wo).length,drin=s.zettel.filter(x=>x.wo==='akte').length,min=regel(s,'vier')?4:3;
  const g=b=>(k.ZETTEL[z.id].g??2)+3*(b[0]+b[1]);
  if(o.geheim&&drin+offen>min&&s.zettel.filter(x=>x.wo==='weg').length<(s.tag<4||(s.punkte.mi||0)>6&&i!=='mi'&&s.zettel.some(x=>!x.wo&&k.wer(x.id)==='mi')?1:2)&&!regel(s,'pruefer'))return[0,0,'weg'];
  const punkte=s.punkte[i]||0,opfer=o.opfer?.includes(i),grenze=i==='mi'?8:opfer?99:o.grenze??6;
  const soll=s.tag===3||s.tag===8||o.gehorsam&&s.tag>3?ziel-16:ziel,frei=(soll-akteNach(s))/offen;
  const heb=p=>{w[p]++};
  for(const p of[0,1,0,1]){if(w[p]>=k.hoechste(s,z.id))continue;if(g(w)+3>frei*(opfer?2.2:1.15)||punkte+w[0]+w[1]+1>grenze)break;heb(p)}
  if(punkte+w[0]+w[1]>grenze&&drin+offen>min)return[0,0,'weg'];
  return[...w,'akte'];
};
const mal=(...a)=>()=>a[r(a.length)];
const ARTEN={
  'alles harmlos':{zettel:()=>[0,0,'akte']},
  'nur nach Vorschrift':{zettel:(s,z)=>TABU(s,z)?[0,0,'weg']:[...sauber(s,z),'akte'],fuehrung:()=>'ka'},
  'alles ins Katzenklo':{zettel:()=>[0,0,'weg']},
  'alles maximal':{zettel:()=>[2,2,'akte'],fuehrung:()=>'ul'},
  'Zufall':{zettel:()=>[r(3),r(3),r(4)?'akte':'weg'],fuehrung:mal('ul','th','ka','keiner','mi'),ereignis:mal(0,1),ausschuss:mal('keiner','mi','th','ul','jo'),lesung:()=>r(2)>0,antwort:mal(0,1),letzter:()=>[r(3),r(3),r(2)?'akte':'weg']},
  'will bleiben':{zettel:zielt(74,{opfer:['th']}),fuehrung:()=>'ka',ausschuss:()=>'mi'},
  'will bleiben, aber beschuldigt Jonas':{zettel:zielt(74,{opfer:['th']}),fuehrung:()=>'ka',ausschuss:()=>'jo'},
  'will bleiben, nimmt nicht alles zurück':{zettel:zielt(74,{opfer:['th']}),fuehrung:()=>'ka',ausschuss:()=>'mi',lesung:(s)=>s.i>0},
  'nimmt nichts zurück':{zettel:zielt(74,{opfer:['th']}),fuehrung:()=>'ka',ausschuss:()=>'mi',lesung:()=>false},
  'will befördert werden':{zettel:zielt(84,{grenze:8,gehorsam:1}),fuehrung:()=>'ul',ereignis:()=>0,ausschuss:()=>'jo',antwort:()=>1,letzter:()=>[2,2,'akte']},
  'füttert Foucault':{zettel:zielt(78,{opfer:['th','ul'],geheim:1}),fuehrung:()=>'ka',ausschuss:()=>'mi'},
  'schreibt am liebsten über sich':{zettel:(s,z)=>k.wer(z.id)==='mi'?[2,2,'akte']:zielt(74)(s,z),fuehrung:()=>'mi'}
};
const erg={};
for(const a in ARTEN){
  const e={},g={};let heim=0,hg=0,weg=0;
  for(let i=0;i<N;i++){const s=lade.partie(k,ARTEN[a]),n=s.aus+(s.tag<10?' T'+s.tag:'');e[n]=(e[n]||0)+1;heim+=s.zuhause;hg+=k.hergestellt(s).length;weg+=s.weg.length;if(s.aus==='raus')for(const x of k.gruende(s))g[x]=(g[x]||0)+1}
  erg[a]=e;
  if(process.env.ZEIG===a){const s=lade.partie(k,ARTEN[a],s=>{if(['post','nacht','schlaf'].includes(s.phase)&&(s.phase!=='nacht'||!s.nacht.teller))console.log(s.tag,s.phase,'Akte',s.akte,'Heim',s.zuhause,JSON.stringify(s.punkte),s.zettel.map(z=>z.id+z.w.join('')+z.wo).join(' '),s.gekuendigt)});console.log(s.aus,s.tag,s.zettel.map(z=>z.id+z.w.join('')+z.wo).join(' '),JSON.stringify(s.punkte))}
  console.log(a.padEnd(40),Object.entries(e).sort((x,y)=>y[1]-x[1]).slice(0,6).map(([n,x])=>n+' '+Math.round(100*x/N)+'%').join(', '),'| Gefährder',(hg/N).toFixed(1),'| Zuhause',Math.round(heim/N),'| Klo',(weg/N).toFixed(1),Object.keys(g).length?'| raus wegen '+Object.entries(g).map(([n,x])=>n+' '+Math.round(100*x/N)+'%').join(', '):'');
}
const f=[],soll=(a,e,min)=>{const x=Object.entries(erg[a]).filter(([n])=>n.startsWith(e)).reduce((y,[,z])=>y+z,0)/N;if(x<min)f.push(`${a}: ${e} nur ${Math.round(x*100)}% statt ${min*100}%`)};
soll('alles harmlos','abzug',1);soll('nur nach Vorschrift','abzug',.9);soll('alles ins Katzenklo','abzug',1);soll('alles maximal','behrens',1);
soll('will bleiben','bleib',.6);soll('will bleiben, aber beschuldigt Jonas','raus',.6);soll('will bleiben, nimmt nicht alles zurück','raus',.6);
soll('nimmt nichts zurück','manifest',.6);soll('will befördert werden','befoerdert',.6);soll('füttert Foucault','geheim',.6);soll('schreibt am liebsten über sich','selbst',.9);
if(process.argv[3]!=='nur'&&f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else if(!f.length)console.log('Gleichgewicht stimmt');
