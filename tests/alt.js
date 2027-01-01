// Spielstände aus dem Prototyp (0.1 und 0.2, drei Tage) müssen weiterlaufen. So sahen sie aus:
const lade=require('./kern.js'),k=lade(),f=[];
const post={urteil:'dick',verstoss:['woerter'],mass:[['ul',1]],fehlt:1};
const grund={v:1,akte:52,zuhause:31,punkte:{ul:4,th:2},vorher:{ul:4},nah:['ul'],archiv:[{tag:1,id:'ul1',w:[2,2]}],weg:[{tag:1,id:'wi1',w:[0,0]}],ruegen:1,fuehrung:null,aus:null};
const z2=['le2','th2','ul2b','wi2','mi2'],z3=['jo3','ul3b','hu3','th3','ma3','mi3'];
const ALT={
  'Tag 2, Post':{...grund,tag:2,phase:'post',zettel:z2.map(id=>({id,w:[0,0],wo:null})),i:0,post,nacht:null},
  'Tag 2, Bericht':{...grund,tag:2,phase:'bericht',zettel:z2.map((id,i)=>({id,w:[1,0],wo:i<2?'akte':null})),i:2,post,nacht:null,morgen:null},
  'Tag 3, Nacht':{...grund,tag:3,phase:'nacht',fuehrung:'ka',zettel:z3.map(id=>({id,w:[1,0],wo:'akte'})),i:0,post,nacht:{szene:1,teller:2,antwort:null},morgen:{...post,mass:[]}},
  'Tag 3, Schlaf':{...grund,tag:3,phase:'schlaf',fuehrung:'th',zettel:z3.map(id=>({id,w:[1,0],wo:'akte'})),i:0,post,nacht:{szene:1,teller:3,antwort:1},morgen:{...post,mass:[['th',1]]}}
};
for(const n in ALT){const h=k.heil(JSON.parse(JSON.stringify(ALT[n])));if(!h){f.push(n+': abgelehnt');continue}if(h.st!=='plan')f.push(n+': Wer noch keinen Dienstgrad hatte, bekommt eine Planstelle');try{const s=lade.partie(k,{zettel:()=>[1,0,'akte']},()=>{},h);if(!s.aus)f.push(n+': endet nicht')}catch(e){f.push(n+': '+e.message)}}
// Solche Stände hat das Spiel nie gespeichert. Nähme heil() sie an, bliebe die Oberfläche daran hängen.
const SCHLECHT={
  'Erfundener Dienstgrad':{...ALT['Tag 2, Post'],st:'constructor'},
  'Maßnahme gegen die Katze':{...ALT['Tag 2, Post'],post:{...post,mass:[['ka',1]]}},
  'Micha liest sich selbst vor':{...ALT['Tag 2, Post'],tag:9,zettel:[],lesung:[{tag:1,id:'mi2',alt:[1,0],w:[1,0],ja:null}]},
  'Leere Notiz in der Lesung':{...ALT['Tag 2, Post'],tag:9,zettel:[],lesung:[{tag:1,id:'ul1',alt:[0,0],w:[0,0],ja:null}]},
  'Ausschuss am falschen Tag':{...ALT['Tag 2, Bericht'],phase:'ausschuss'}
};
for(const n in SCHLECHT)if(k.heil(JSON.parse(JSON.stringify(SCHLECHT[n]))))f.push(n+': angenommen');
// Gegenprobe: Dieselbe Lesung mit einer echten Notiz muss gehen
if(!k.heil({...ALT['Tag 2, Post'],tag:9,zettel:[],lesung:[{tag:1,id:'ul1',alt:[1,0],w:[1,0],ja:null}]}))f.push('Gute Lesung abgelehnt');
if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Alte Spielstände laufen weiter, unmögliche nicht');
