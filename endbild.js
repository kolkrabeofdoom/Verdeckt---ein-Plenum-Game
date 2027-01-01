'use strict';
/* Das Ergebnis als Bild: Michas Dienstausweis. Wird im Browser gemalt und geht nirgends hin, solange mensch es nicht selbst weitergibt.
   Die Texte stehen in texte.js bei KARTE.ausweis. */
const ergebnisbild=(()=>{
/* ---------- Werkzeug ---------- */
const TINTE='#17131a',KOPF='"Londrina Solid",Impact,sans-serif',BROT='"Atkinson Hyperlegible",Verdana,sans-serif';
const lade1=pfad=>new Promise((ja,nein)=>{const b=new Image();b.onload=()=>ja(b);b.onerror=nein;b.src=pfad});
/* Schiefes Zeichnen: f malt um den Punkt x, y herum, gedreht um w Grad */
const schief=(g,x,y,w,f)=>{g.save();g.translate(x,y);g.rotate(w*Math.PI/180);f();g.restore()};
const kasten=(g,x,y,b,h,farbe,rand=0,schatten=0)=>{if(schatten){g.fillStyle='#17131a33';g.fillRect(x+schatten,y+schatten,b,h)}if(rand){g.fillStyle=TINTE;g.fillRect(x-rand,y-rand,b+2*rand,h+2*rand)}g.fillStyle=farbe;g.fillRect(x,y,b,h)};
/* Setzt die größte Schrift zwischen klein und gross, die in die Breite passt, und sagt, wie groß sie wurde */
const passend=(g,t,schnitt,familie,gross,breite,klein=16)=>{let n=gross;for(;;n-=2){g.font=`${schnitt} ${n}px ${familie}`;if(n<=klein||g.measureText(t).width<=breite)return n}};
const zeilen=(g,t,breite)=>{const r=[];let z='';for(const w of t.split(' ')){const v=z?z+' '+w:w;if(z&&g.measureText(v).width>breite){r.push(z);z=w}else z=v}r.push(z);return r};
/* Figur in einen Kasten stellen, unten bündig und mittig */
const figur=(g,b,x,y,breite,hoehe)=>{const m=Math.min(breite/b.width,hoehe/b.height);const x0=x+(breite-b.width*m)/2,y0=y+hoehe-b.height*m;g.drawImage(b,x0,y0,b.width*m,b.height*m);
  /* Foucaults Pupillen bewegen sich im Spiel und fehlen deshalb in der Bilddatei */
  if(b.src.endsWith('/ka.webp')){g.save();g.translate(x0,y0);g.scale(m*5.1,m*5.1);g.translate(-16.8,-9);g.fillStyle='#000';g.fill(new Path2D('M76.1 50.7q6.400 14.600 0 29.200q-6.400-14.600 0-29.200ZM127.5 50.9q6.400 14.600 0 29.200q-6.400-14.600 0-29.200Z'));g.restore()}
  return m};
/* Schwarzes Schild mit gelbem Zettel dran, wie auf dem Startbild */
function schild(g,x,y,gross,titel,zettel){
  schief(g,x,y,-2,()=>{g.textBaseline='alphabetic';g.textAlign='left';g.font=`900 ${gross}px ${KOPF}`;const b=g.measureText(titel).width;g.fillStyle=TINTE;g.fillRect(0,0,b+gross*.32,gross*1.08);g.fillStyle='#fff';g.fillText(titel,gross*.16,gross*.88)});
  schief(g,x+gross*.7,y+gross*.97,1.2,()=>{g.font=`400 ${gross*.34}px ${KOPF}`;const b=g.measureText(zettel).width;g.fillStyle='#ffe04a';g.fillRect(0,0,b+gross*.28,gross*.47);g.fillStyle=TINTE;g.fillText(zettel,gross*.14,gross*.35)});
}
async function leinwand(...schriften){
  await Promise.all(schriften.map(f=>document.fonts?.load(f).catch(()=>{})));
  const c=document.createElement('canvas');c.width=1080;c.height=1350;return[c,c.getContext('2d')];
}

const AMT='"Courier Prime","Courier New",monospace';
return async(s,offen)=>{
  const k=KARTE,a=k.ausweis,x=ENDEN[s.aus],gast=offen&&x.wer!=='mi'?x.wer:'ka';
  const[[c,g],micha,oben]=await Promise.all([leinwand(`900 90px ${KOPF}`,`400 90px ${KOPF}`,`700 40px ${AMT}`,`400 40px ${AMT}`,`700 40px ${BROT}`),lade1('bilder/figuren/mi.webp'),lade1(`bilder/figuren/${gast}.webp`)]);
  /* Klokacheln, mit offenem Ende in dessen Farbe */
  g.fillStyle=offen?x.c:'#cfe3da';g.fillRect(0,0,1080,1350);g.fillStyle=offen?'#17131a1f':'#a5c6b9';
  for(let i=40;i<1350;i+=120){g.fillRect(0,i,1080,5);g.fillRect(i,0,5,1350)}
  schild(g,56,74,158,'VERDECKT','ein Plenum-Game');
  /* Hinter dem Ausweis guckt Foucault hervor oder die Person, der du dein Ende verdankst */
  figur(g,oben,700,70,330,330);
  schief(g,540,760,-1.5,()=>{
    g.translate(-480,-385);kasten(g,0,0,960,790,'#eef0dc',8,16);
    /* Wellen wie auf Amtspapier, damit es niemensch fälscht */
    g.save();g.beginPath();g.rect(0,0,960,790);g.clip();g.strokeStyle='#1d3a8f1c';g.lineWidth=2;for(let i=-40;i<830;i+=18){g.beginPath();for(let j=0;j<=960;j+=12)g.lineTo(j,i+Math.sin(j/70+i/90)*16);g.stroke()}g.restore();
    g.fillStyle='#1d3a8f';g.fillRect(0,0,960,112);g.fillStyle='#fff';g.textAlign='left';g.textBaseline='alphabetic';g.font=`700 56px ${AMT}`;g.fillText(a.kopf,30,62);g.font=`400 27px ${AMT}`;g.fillText(a.amt,32,95);
    /* Foto mit Balken, es ist ja geheim */
    kasten(g,34,150,290,350,'#8ccdf2',6);g.save();g.beginPath();g.rect(34,150,290,350);g.clip();const m=figur(g,micha,4,160,350,340);g.restore();
    g.fillStyle='#000';g.fillRect(64,500-micha.height*m*(1-LEUTE.mi.a)-26,230,50);
    const n=[hergestellt(s).length,(s.tag-1)*3+(s.nacht?.teller||0),s.weg.length],wert=[a.name,GRADE[s.st].n,...a.zahlen.map((t,i)=>t.replace('{n}',n[i]))];
    a.zeilen.forEach((t,i)=>{const y=168+i*69;g.fillStyle='#1d3a8f';g.font=`400 23px ${AMT}`;g.fillText(t,360,y);g.fillStyle=TINTE;passend(g,wert[i],700,AMT,37,570);g.fillText(wert[i],360,y+34)});
    /* Zehn Tage, je nach Lage gefärbt */
    TAGE.forEach((t,i)=>{const da=i<s.tage.length||i===s.tag-1&&!!s.nacht,x0=34+i*90;kasten(g,x0,546,78,78,!da?TINTE:t.lesung||t.letzter?'#8ccdf2':['#7ac143','#ffd23c','#e0352b'][s.tage[i]]??'#fff',4);
      if(da){g.fillStyle=TINTE;g.textAlign='center';g.font=`400 46px ${KOPF}`;g.fillText(i+1,x0+39,602);g.textAlign='left'}});
    g.fillStyle='#1d3a8f';g.font=`400 23px ${AMT}`;g.fillText(a.bis,34,676);g.fillStyle=TINTE;
    if(offen){passend(g,a.gueltig[s.aus],700,AMT,37,350);g.fillText(a.gueltig[s.aus],34,716)}else g.fillRect(34,688,300,38);
    g.fillStyle='#17131a';g.font=`400 21px ${AMT}`;g.fillText(a.fuss,34,764);
  });
  /* Der Stempel sagt, wie es ausging, oder eben nicht */
  const wort=(offen?x.n:a.zu).toUpperCase();
  schief(g,772,1098,-7,()=>{const n=passend(g,wort,900,KOPF,104,420),b=g.measureText(wort).width;g.globalAlpha=.92;g.strokeStyle=g.fillStyle='#d1281e';g.lineWidth=10;g.textAlign='center';g.fillText(wort,0,n*.36);g.strokeRect(-b/2-26,-n*.62,b+52,n*1.2);g.lineWidth=3;g.strokeRect(-b/2-38,-n*.62-12,b+76,n*1.2+24)});
  kasten(g,56,1218,968,90,'#fff',6,10);g.fillStyle=TINTE;g.textAlign='center';const t=k.adresse.replace('https://','');passend(g,t,700,BROT,36,920);g.fillText(t,540,1275);
  return c;
};
})();
