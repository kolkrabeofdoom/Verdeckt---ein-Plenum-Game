'use strict';
/* Das Ergebnis zum Weitergeben, als kurze Karte aus Emojis. Die Texte dazu stehen in texte.js bei KARTE. */
function ergebniskarte(s,offen){
  const k=KARTE,da=i=>i<s.tage.length||i===s.tag-1&&!!s.nacht;
  const tage=TAGE.map((t,i)=>!da(i)?k.ende:t.lesung?k.lesung:t.letzter?k.letzter:k.tag[s.tage[i]]??k.unklar).join('');
  const n=[hergestellt(s).length,s.weg.length,(s.tag-1)*3+(s.nacht?.teller||0)];
  return[k.kopf.replace('{n}',GRADE[s.st].n),tage,...k.zahlen.map((t,i)=>t.replace('{n}',n[i])),k.ausgang+(offen?ENDEN[s.aus].n:k.ende.repeat(5)),'',k.adresse].join('\n');
}
/* Füllt das Element kiste mit Karte und Knöpfen. karte(offen) liefert den Text, mit offen steht das Ende dabei.
   Hier geht nichts von allein raus: Bluesky öffnet nur einen fertigen Entwurf in einem neuen Tab, abschicken muss mensch selbst. */
function teilkarte(kiste,karte){
  let offen=false;
  const neu=(art,klasse,text,tun)=>{const e=document.createElement(art);e.className=klasse;e.textContent=text;if(art==='button')e.type='button';if(tun)e.onclick=tun;return e};
  const feld=neu('p','karte',''),reihe=neu('div','kn',''),weiter=neu('button','go alt','Weitergeben',()=>navigator.share({text:karte(offen)}).catch(e=>{if(e.name!=='AbortError')weiter.textContent='Geht hier nicht'}));
  const bsky=neu('a','go','Auf Bluesky');bsky.target='_blank';bsky.rel='noopener noreferrer';
  const kopie=neu('button','go alt','Kopieren',async()=>{try{await navigator.clipboard.writeText(karte(offen));kopie.textContent='Kopiert'}catch{kopie.textContent='Blockiert, bitte markieren'}});
  const ende=neu('button','go alt','',()=>{offen=!offen;mal()});
  const mal=()=>{const t=karte(offen);feld.textContent=t;bsky.href='https://bsky.app/intent/compose?text='+encodeURIComponent(t);ende.textContent=offen?'Ende schwärzen':'Ende verraten';kopie.textContent='Kopieren'};
  weiter.hidden=!navigator.share;reihe.append(bsky,weiter,kopie,ende);kiste.replaceChildren(feld,reihe);mal();
}
