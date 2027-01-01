'use strict';
/* Das Ergebnis zum Weitergeben, als kurze Karte aus Emojis. Die Texte dazu stehen in texte.js bei KARTE. */
function ergebniskarte(s,offen){
  const k=KARTE,da=i=>i<s.tage.length||i===s.tag-1&&!!s.nacht;
  const tage=TAGE.map((t,i)=>!da(i)?k.ende:t.lesung?k.lesung:t.letzter?k.letzter:k.tag[s.tage[i]]??k.unklar).join('');
  const n=[hergestellt(s).length,s.weg.length,(s.tag-1)*3+(s.nacht?.teller||0)];
  return[k.kopf.replace('{n}',GRADE[s.st].n),tage,...k.zahlen.map((t,i)=>t.replace('{n}',n[i])),k.ausgang+(offen?ENDEN[s.aus].n:k.ende.repeat(5)),'',k.adresse].join('\n');
}
/* Füllt das Element kiste mit Karte und Knöpfen. karte(offen) liefert den Text, bild(offen) verspricht eine Leinwand. Mit offen steht das Ende dabei.
   Hier geht nichts von allein raus: Bluesky öffnet nur einen fertigen Entwurf in einem neuen Tab, abschicken muss mensch selbst. */
function teilkarte(kiste,karte,bild,name){
  let offen=false;
  const neu=(art,klasse,text,tun)=>{const e=document.createElement(art);e.className=klasse;e.textContent=text;if(art==='button')e.type='button';if(tun)e.onclick=tun;return e};
  const feld=neu('p','karte',''),reihe=neu('div','kn',''),weiter=neu('button','go alt','Weitergeben',()=>navigator.share({text:karte(offen)}).catch(e=>{if(e.name!=='AbortError')weiter.textContent='Geht hier nicht'}));
  const bsky=neu('a','go','Auf Bluesky');bsky.target='_blank';bsky.rel='noopener noreferrer';
  const kopie=neu('button','go alt','Kopieren',async()=>{try{await navigator.clipboard.writeText(karte(offen));kopie.textContent='Kopiert'}catch{kopie.textContent='Blockiert, bitte markieren'}});
  const ende=neu('button','go alt','',()=>{offen=!offen;mal()});
  /* Das Bild. Die Datei liegt schon bereit, bevor jemensch tippt, sonst erlaubt das iPhone das Weitergeben nicht. */
  const rahmen=neu('div','rahmen',''),platz=neu('div','',''),hinweis=neu('p','klein',''),knoepfe=neu('div','kn','');let datei=null,lauf=0;
  const geben=neu('button','go','Bild weitergeben',()=>navigator.share({files:[datei]}).catch(e=>{if(e.name!=='AbortError')hinweis.textContent='Weitergeben geht hier nicht. Speichern vielleicht.'}));
  const sichern=neu('button','go alt','Bild speichern',()=>{const a=document.createElement('a'),u=URL.createObjectURL(datei);a.href=u;a.download=datei.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),9e3)});
  async function male(){
    const n=++lauf;let gemalt=false;datei=null;geben.hidden=sichern.hidden=true;hinweis.textContent='';
    try{
      const c=await bild(offen);if(n!==lauf)return;
      c.setAttribute('role','img');c.setAttribute('aria-label','Das Ergebnis als Bild. '+karte(offen).split('\n\n')[0]);platz.replaceChildren(c);gemalt=true;
      const b=await new Promise(f=>c.toBlob(f,'image/png'));if(n!==lauf)return;if(!b)throw Error('keine Datei');
      datei=new File([b],name+'.png',{type:'image/png'});sichern.hidden=false;geben.hidden=!navigator.canShare?.({files:[datei]});
    }catch(e){
      if(n!==lauf)return;
      /* Ist das neue Bild schon gemalt, fehlt nur die Datei. Direkt von der Festplatte geöffnet, verbietet der Browser sie. */
      if(gemalt)hinweis.textContent=(e.name==='SecurityError'?'Ohne Server lässt sich das Bild nicht speichern.':'Speichern klappt hier nicht.')+' Ein Screenshot geht immer.';
      else{platz.replaceChildren();hinweis.textContent='Das Bild wollte nicht. Vielleicht fehlt das Netz.'}
    }
  }
  const zeigen=neu('button','go alt','Als Bild',()=>{rahmen.hidden=!rahmen.hidden;zeigen.setAttribute('aria-expanded',!rahmen.hidden);if(!rahmen.hidden)male()});
  zeigen.setAttribute('aria-expanded','false');rahmen.hidden=true;knoepfe.append(geben,sichern);rahmen.append(platz,hinweis,knoepfe);
  const mal=()=>{const t=karte(offen);feld.textContent=t;bsky.href='https://bsky.app/intent/compose?text='+encodeURIComponent(t);ende.textContent=offen?'Ende schwärzen':'Ende verraten';kopie.textContent='Kopieren';weiter.textContent='Weitergeben';if(!rahmen.hidden)male()};
  weiter.hidden=!navigator.share;reihe.append(bsky,weiter,kopie,zeigen,ende);kiste.replaceChildren(feld,reihe,rahmen);mal();
}
