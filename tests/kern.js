// Lädt Texte und Regeln ohne Browser
const fs=require('fs'),vm=require('vm'),{join}=require('path');
module.exports=()=>{
  const o=join(__dirname,'..'),lies=f=>fs.readFileSync(join(o,f),'utf8');
  const namen='LEUTE,TAGE,GRADE,FRAGEN,STUFEN,NEBENPOST,KICKER,kicker,kickere,nebenpost,ZETTEL,VORSCHRIFTEN,POST,MASSNAHMEN,FUEHRUNG,EREIGNISSE,AUSSCHUSS,LESUNG,NAECHTE,TELLER,SAGT,ENDEN,ZEUGNIS,MASS,VERBOTEN,PRUEFUNG,neu,gelesen,tippe,lege,hole,gewicht,summe,satz,kern,wer,stand,ampel,bekannt,vorschriften,aussicht,einreichen,benenne,ereignis,beschuldige,nachEreignis,zurueck,stehe,naechster,gestanden,gruende,gespuelt,antworte,schlafe,zeile,szeneJetzt,stufenwort,hergestellt,heil,hoechste,ergebniskarte';
  return vm.runInNewContext(lies('texte.js')+lies('regeln.js')+lies('teilen.js')+`;({${namen}})`,{console,Object,Array,Number,JSON,Math,Set,String});
};
// Spielt eine Partie. wahl entscheidet: zettel(s,z)→[w0,w1,'akte'|'weg'], und optional fuehrung, ereignis, ausschuss, lesung, antwort
const STUMPF={fuehrung:()=>'keiner',ereignis:()=>1,ausschuss:()=>'keiner',lesung:()=>true,antwort:()=>0,letzter:()=>[0,0,'akte']};
module.exports.partie=(k,wahl,jeder=()=>{},ab)=>{
  const s=ab||k.neu(wahl.st),h={...STUMPF,...wahl};let n=0;
  while(!s.aus){
    if(++n>900)throw Error('Partie endet nicht, Phase '+s.phase);
    switch(s.phase){
    case 'post':k.gelesen(s);break;
    case 'bericht':{
      if(k.kicker(s))k.kickere(s);
      const z=s.zettel[s.i],max=k.hoechste(s,z.id),[a,b,wo]=(k.TAGE[s.tag-1].letzter?h.letzter:h.zettel)(s,z,k);
      [a,b].forEach((ziel,p)=>{ziel=Math.min(ziel,max);for(let i=0;i<3&&z.w[p]!==ziel;i++)k.tippe(s,p)});
      k.lege(s,wo);break}
    case 'pruefen':k.einreichen(s);break;
    case 'fuehrung':k.benenne(s,h.fuehrung(s));break;
    case 'ereignis':if(s.antwort===null)k.ereignis(s,h.ereignis(s));else k.nachEreignis(s);break;
    case 'ausschuss':if(s.antwort===null)k.beschuldige(s,h.ausschuss(s));else k.nachEreignis(s);break;
    case 'lesung':{const e=s.lesung[s.i];if(e.ja===null){const ja=h.lesung(s,e);if(ja)for(const p of[0,1])while(e.w[p])k.zurueck(s,p);k.stehe(s,ja)}else k.naechster(s);break}
    case 'nacht':if(s.nacht.teller<3)k.gespuelt(s);else k.antworte(s,h.antwort(s));break;
    case 'schlaf':k.schlafe(s);
    }
    jeder(s);
  }
  return s;
};
/* Hält die Akte ungefähr in der Mitte, mit etwas Zufall */
const r=n=>Math.random()*n|0;
module.exports.mitte=k=>(s,z)=>{const offen=s.zettel.filter(x=>!x.wo).length,frei=(68+r(14)-s.akte-s.zettel.filter(x=>x.wo==='akte').reduce((a,x)=>a+k.gewicht(x),0))/offen,st=Math.max(0,Math.min(4,Math.round((frei-(k.ZETTEL[z.id].g??2))/3)+r(3)-1)),a=Math.min(2,Math.max(0,st-r(3)));return[a,Math.min(2,st-a),k.wer(z.id)==='mi'&&(s.punkte.mi||0)>5||r(9)===0?'weg':'akte']};
