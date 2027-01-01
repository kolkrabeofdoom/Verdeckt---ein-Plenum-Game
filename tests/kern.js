// Lädt Texte und Regeln ohne Browser
const fs=require('fs'),vm=require('vm'),{join}=require('path');
module.exports=()=>{
  const o=join(__dirname,'..'),lies=f=>fs.readFileSync(join(o,f),'utf8');
  const namen='LEUTE,TAGE,ZETTEL,VORSCHRIFTEN,POST,MASSNAHMEN,FUEHRUNG,NAECHTE,TELLER,SAGT,ENDEN,ZEUGNIS,MASS,VERBOTEN,PRUEFUNG,neu,tippe,lege,hole,gewicht,satz,kern,wer,stand,ampel,aussicht,einreichen,benenne,gespuelt,antworte,schlafe,zeile,szeneJetzt,stufenwort,hergestellt,heil,hoechste';
  return vm.runInNewContext(lies('texte.js')+lies('regeln.js')+`;({${namen}})`,{console,Object,Array,Number,JSON,Math,Set});
};
// Spielt eine Partie. wahl bekommt den Stand und entscheidet: zettel(s,z)→[w0,w1,'akte'|'weg'], fuehrung(s), antwort(s)
module.exports.partie=(k,wahl,jeder=()=>{})=>{
  const s=k.neu();let n=0;
  while(!s.aus){
    if(++n>400)throw Error('Partie endet nicht');
    if(s.phase==='post')s.phase='bericht';
    else if(s.phase==='bericht'){
      const z=s.zettel[s.i],max=k.hoechste(s,z.id),[a,b,wo]=wahl.zettel(s,z,k);
      [a,b].forEach((ziel,p)=>{ziel=Math.min(ziel,max);for(let i=0;i<3&&z.w[p]!==ziel;i++)k.tippe(s,p)});
      k.lege(s,wo);
    }
    else if(s.phase==='pruefen')k.einreichen(s);
    else if(s.phase==='fuehrung')k.benenne(s,wahl.fuehrung(s));
    else if(s.phase==='nacht'){while(s.nacht.teller<3)k.gespuelt(s);k.antworte(s,wahl.antwort(s))}
    else if(s.phase==='schlaf')k.schlafe(s);
    jeder(s);
  }
  return s;
};
