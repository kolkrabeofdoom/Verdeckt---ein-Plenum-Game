// Die Musik ohne Browser: Ein nachgebauter Audio-Spieler zeigt, wer wann wie laut läuft
const fs=require('fs'),vm=require('vm'),{join}=require('path'),f=[];
const lauf=async()=>{
  const spieler=[],doc={hidden:false},uhren=new Map();let nr=0;
  class Audio{constructor(u){this.u=u;this.paused=true;this.currentTime=0;this.volume=1;spieler.push(this)}play(){this.paused=false;if(this.vorbei){this.currentTime=0;this.vorbei=false}this.starts=(this.starts||0)+1;return Promise.resolve()}pause(){this.paused=true}schluss(){this.paused=true;this.vorbei=true;this.currentTime=60;this.onended()}}
  const K=vm.runInNewContext(fs.readFileSync(join(__dirname,'..','klang.js'),'utf8')+';KLANG',{window:{},document:doc,Audio,Promise,Object,Math,setTimeout:()=>0,clearTimeout(){},setInterval:g=>(uhren.set(++nr,g),nr),clearInterval:i=>uhren.delete(i),fetch:()=>Promise.reject()});
  const ruhe=()=>new Promise(r=>setImmediate(r)),zeit=async n=>{for(let i=0;i<n;i++){for(const g of[...uhren.values()])g();await ruhe()}},wer=n=>spieler.find(a=>a.u.includes(n)),pruef=(was,ja)=>{if(!ja)f.push(was)};
  K.musik('titel');await ruhe();await zeit(25);const t=wer('besetzt.mp3');pruef('Der Titel blendet nicht auf',Math.abs(t.volume-.55)<.01&&!t.paused);
  // Kurz weg und wieder da, bevor das Ausblenden fertig ist
  K.musik('tag');await zeit(5);K.musik('titel');await ruhe();await zeit(40);pruef('Nach schnellem Hin und Her ist der Titel stumm: '+t.volume,Math.abs(t.volume-.55)<.01&&!t.paused);
  // Der Großeinsatz läuft einmal. Ein verdeckter Tab hält ihn nur an.
  K.musik('behrens');await ruhe();await zeit(25);const b=wer('grosseinsatz');b.currentTime=20;
  doc.hidden=true;K.musik('behrens');doc.hidden=false;K.musik('behrens');await ruhe();pruef('Nach dem Tabwechsel fängt der Großeinsatz von vorn an',b.currentTime===20&&!b.paused);
  b.schluss();const n=b.starts;doc.hidden=true;K.musik('behrens');doc.hidden=false;K.musik('behrens');await ruhe();pruef('Der Großeinsatz war zu Ende und spielt noch mal',b.starts===n&&b.paused);pruef('Ein zu Ende gespieltes Stück gilt als wartend',!K.wartet);
  // Beim nächsten Einsatz aber wieder von Anfang an, auch wenn dazwischen der Ton aus war
  K.leise=true;K.musik('behrens');K.musik('titel');K.leise=false;K.musik('titel');await ruhe();K.musik('behrens');await ruhe();pruef('Der nächste Großeinsatz fängt nicht vorn an',b.starts===n+1&&b.currentTime===0&&!b.paused&&b.volume===.5);
};
lauf().then(()=>{if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Musik: jedes Stück zur richtigen Zeit')});
