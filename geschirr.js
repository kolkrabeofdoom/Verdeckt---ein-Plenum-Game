'use strict';
/* Der Abwasch zum Wischen: unten das Stück, darüber eine Schmutzschicht, aus der der Lappen Stücke herausnimmt.
   Weiß nichts vom Spielstand, braucht nur KLANG.
   Je Art: r Größe, f wie weit der Schmutz reicht, n Flecken je Stück, g ihre Größe */
const SCHMUTZ=['#a8672c','#c23a22','#d9c08a','#e0cf8d','#8d1f4d','#c98a1b','#7f8f3a','#3f6b34','#dca951'],RAND=['#1d6fa5','#d1281e','#2f8a4c','#e08a00','#6a3fa0'];
const ART={
  teller:{r:.47,f:.72,n:[15,15,15],g:1},
  pfanne:{r:.41,f:.78,n:[22,16,9],g:1.1,farben:['#241a15','#5a3415','#a8672c']},
  tasse:{r:.33,f:.7,n:[9,9,9],g:.8,farben:['#8a5a2b','#8a5a2b','#8a5a2b']},
  glas:{r:.32,f:.65,n:[5,5,4],g:.9,farben:['#e5a100','#c23a5a','#3a5fa0']},
  nass:{r:.47,f:.72,n:[9,9,9],g:1},
  licht:{r:.47,f:.72,n:[11,11,11],g:1},
  eigener:{r:.47,f:.6,n:[4,1,1],g:.6},
  akte:{r:.47,f:.72,n:[14,13,0],g:1}
};
/* c Leinwand, knopf die Hilfe für alle ohne Wischfinger.
   art siehe ART, n das wievielte Stück des Abends, nr das wievielte überhaupt, saetze was auf dem letzten Blatt steht,
   sauber() am Ende, nochmal() wenn Kollege K. abgetrocknet hat */
function geschirr(c,knopf,{art,n,nr,saetze,sauber,nochmal}){
  const I='#17131a';
  const g=Math.round(c.getBoundingClientRect().width)||240,dpr=Math.min(2,devicePixelRatio||1),x=c.getContext('2d'),s=document.createElement('canvas'),y=s.getContext('2d');
  c.width=c.height=s.width=s.height=g*dpr;x.scale(dpr,dpr);y.scale(dpr,dpr);
  const A=ART[art],blatt=art==='akte'&&n===2,R=g*A.r,m=g/2,farbe=A.farben?.[n]||SCHMUTZ[nr%SCHMUTZ.length],rand=RAND[(art==='eigener'?7:nr)%RAND.length],kreis=(k,a,b,r)=>{k.beginPath();k.arc(a,b,r,0,7)};
  let fertig=false,zellen=[],nachgelegt=art!=='nass',alle=0,licht=[m,m];
  const netz=g/22;
  /* Flecken mit dunklem Rand, nur innerhalb des Stücks */
  function klecker(zahl){
    const fl=[];for(let i=0;i<zahl;i++){const w=Math.random()*7,d=Math.sqrt(Math.random())*R*A.f;fl.push([m+Math.cos(w)*d,m+Math.sin(w)*d,g*(.05+Math.random()*.085)*A.g])}
    y.save();kreis(y,m,m,R*.97);y.clip();
    for(const [f,e] of [[I,g*.012],[farbe,0]]){y.fillStyle=f;for(const [a,b,r] of fl){kreis(y,a,b,r+e);y.fill();kreis(y,a+r*.9,b+r*.5,r*.45+e);y.fill()}}
    y.fillStyle=art==='pfanne'?'#ffffff22':'#ffffff55';for(const [a,b,r] of fl){kreis(y,a-r*.3,b-r*.3,r*.22);y.fill()}
    y.restore();
    for(let a=netz/2;a<g;a+=netz)for(let b=netz/2;b<g;b+=netz)if(fl.some(f=>Math.hypot(f[0]-a,f[1]-b)<f[2]))zellen.push([a,b]);
    alle=zellen.length;
  }
  /* Das letzte Stück: Auf dem Blatt stehen Michas eigene Sätze, und die Tinte läuft */
  function beschrifte(){
    const zeilen=[],gr=g*.043,breit=g*.66;y.font=`700 ${gr}px "Courier Prime",monospace`;y.textBaseline='top';
    for(const satz of saetze.slice(0,6)){let l='';for(const w of satz.split(' ')){if(y.measureText(l+' '+w).width>breit){zeilen.push(l);l=w}else l=l?l+' '+w:w}zeilen.push(l,'')}
        zeilen.slice(0,16).forEach((t,i)=>{const b=g*.1+i*gr*1.18;y.fillStyle=i%5===0?'#a51414':'#1b2f7d';y.fillText(t,g*.17,b);const w=y.measureText(t).width;for(let a=netz/2;a<w;a+=netz)zellen.push([g*.17+a,b+gr*.45])});
    alle=zellen.length;
  }
  const grund_={
    rund(){
      x.lineWidth=g*.018;x.strokeStyle=I;x.fillStyle='#fff';kreis(x,m,m,R);x.fill();x.stroke();
      x.strokeStyle=rand;x.lineWidth=g*.022;kreis(x,m,m,R*.87);x.stroke();x.setLineDash([g*.02,g*.05]);kreis(x,m,m,R*.79);x.stroke();x.setLineDash([]);
      x.strokeStyle='#17131a33';x.lineWidth=g*.008;kreis(x,m,m,R*.62);x.stroke();
      if(art==='eigener'){x.fillStyle=rand;x.textAlign='center';x.textBaseline='middle';x.font=`400 ${g*.13}px "Londrina Solid",sans-serif`;x.fillText('Micha',m,m)}
    },
    pfanne(){
      x.lineCap='round';for(const [w,f] of [[.13,I],[.09,'#5b5761']]){x.lineWidth=g*w;x.strokeStyle=f;x.beginPath();x.moveTo(m+R*.6,m-R*.6);x.lineTo(g*.92,g*.08);x.stroke()}
      x.lineWidth=g*.02;x.strokeStyle=I;x.fillStyle='#5b5761';kreis(x,m,m,R);x.fill();x.stroke();x.fillStyle='#8b8792';kreis(x,m,m,R*.84);x.fill();
      x.strokeStyle='#ffffff40';x.lineWidth=g*.012;for(const k of [.68,.5,.32]){kreis(x,m,m,R*k);x.stroke()}
    },
    tasse(){
      for(const [w,f] of [[.1,I],[.06,'#fff']]){x.lineWidth=g*w;x.strokeStyle=f;kreis(x,m+R*1.02,m,R*.3);x.stroke()}
      x.lineWidth=g*.02;x.strokeStyle=I;x.fillStyle='#fff';kreis(x,m,m,R);x.fill();x.stroke();x.fillStyle='#f3ece0';kreis(x,m,m,R*.84);x.fill();x.lineWidth=g*.01;x.stroke();
      if(n<2){x.fillStyle='#ff8fb6';x.beginPath();x.moveTo(m,m+R*.3);x.bezierCurveTo(m-R*.6,m-R*.1,m-R*.25,m-R*.45,m,m-R*.14);x.bezierCurveTo(m+R*.25,m-R*.45,m+R*.6,m-R*.1,m,m+R*.3);x.fill()}
      else{x.fillStyle='#c9b3ff';x.beginPath();x.moveTo(m-R*.13,m+R*.3);x.lineTo(m,m-R*.5);x.lineTo(m+R*.13,m+R*.3);x.fill();x.strokeStyle=I;x.lineWidth=g*.01;x.stroke()}
    },
    glas(){x.lineWidth=g*.018;x.strokeStyle=I;x.fillStyle='#d3ecf7';kreis(x,m,m,R);x.fill();x.stroke();x.fillStyle='#eef8fc';kreis(x,m,m,R*.8);x.fill();x.lineWidth=g*.01;x.stroke();x.strokeStyle='#fff';x.lineWidth=g*.03;x.lineCap='round';x.beginPath();x.arc(m,m,R*.9,3.6,4.5);x.stroke()},
    blatt(){x.save();x.fillStyle='#fbf8ef';x.strokeStyle=I;x.lineWidth=g*.016;x.beginPath();x.rect(g*.11,g*.04,g*.78,g*.92);x.fill();x.stroke();x.restore()}
  };
  const mal=()=>{
    x.clearRect(0,0,g,g);(blatt?grund_.blatt:grund_[art]||grund_.rund)();x.drawImage(s,0,0,g,g);
    if(art==='licht'&&!fertig){const v=x.createRadialGradient(...licht,g*.06,...licht,g*.3);v.addColorStop(0,'#06141700');v.addColorStop(.7,'#061417b0');v.addColorStop(1,'#061417f2');x.fillStyle=v;x.fillRect(0,0,g,g)}
    if(fertig&&!blatt){x.strokeStyle='#ffe04a';x.lineWidth=g*.03;x.lineCap='round';for(const [a,b,r] of [[.3,.3,.07],[.68,.42,.1],[.4,.7,.06]]){x.beginPath();for(const [u,v] of [[1,0],[0,1]]){x.moveTo((a-u*r)*g,(b-v*r)*g);x.lineTo((a+u*r)*g,(b+v*r)*g)}x.stroke()}}
  };
  const pruef=()=>{
    if(!fertig&&zellen.length<=alle*.1){
      zellen=[];y.clearRect(0,0,g,g);
      if(!nachgelegt){nachgelegt=true;klecker(4);nochmal()}
      else{fertig=true;c.setAttribute('aria-label','Sauber');knopf.disabled=true;mal();return sauber()}
    }
    mal();
  };
  const lappen=(a,b)=>{const r=g*.105;y.globalCompositeOperation='destination-out';kreis(y,a,b,r);y.fill();y.globalCompositeOperation='source-over';zellen=zellen.filter(z=>Math.hypot(z[0]-a,z[1]-b)>r)};
  let alt=null,zeiger=null,laut=0;
  const ort=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*g/b.width,(e.clientY-b.top)*g/b.height]};
  c.onpointerdown=e=>{if(fertig||zeiger!==null||e.button)return;zeiger=e.pointerId;try{c.setPointerCapture(e.pointerId)}catch{}alt=null;wisch(e)};
  c.onpointermove=e=>{if(e.pointerId===zeiger)wisch(e);else if(zeiger===null&&art==='licht'&&!fertig){licht=ort(e);mal()}};
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(e.pointerId===zeiger)alt=zeiger=null};
  function wisch(e){
    if(fertig)return;const p=licht=ort(e),von=alt||p,w=Math.hypot(p[0]-von[0],p[1]-von[1]),z=Math.max(1,Math.ceil(w/(g*.04)));
    for(let i=1;i<=z;i++)lappen(von[0]+(p[0]-von[0])*i/z,von[1]+(p[1]-von[1])*i/z);
    alt=p;if(performance.now()-laut>110&&w>1){laut=performance.now();KLANG.schrubben()}
    pruef();
  }
  /* Derselbe Abwasch für Tastatur, Screenreader und müde Finger */
  knopf.onclick=()=>{if(fertig)return;KLANG.schrubben();const ziel=Math.max(0,zellen.length-Math.ceil(alle*.34));while(zellen.length>ziel){licht=zellen[Math.random()*zellen.length|0];lappen(...licht)}pruef()};
  if(!blatt)klecker(A.n[n]);
  else{beschrifte();/* Nach dem Neuladen ist die Schreibmaschine vielleicht noch nicht da */
    document.fonts?.load('700 12px "Courier Prime"').then(()=>{if(zellen.length===alle&&!fertig){zellen=[];y.clearRect(0,0,g,g);beschrifte();mal()}}).catch(()=>{})}
  mal();
}
