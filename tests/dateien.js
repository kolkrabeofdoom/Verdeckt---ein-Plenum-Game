// Passt alles zusammen? Verweise, Bilder, Versionsnummern und die Sicherheitsrichtlinie
const fs=require('fs'),{join}=require('path'),o=join(__dirname,'..'),lies=f=>fs.readFileSync(join(o,f),'utf8'),f=[];
const html=lies('index.html'),stil=lies('stil.css'),js={texte:lies('texte.js'),regeln:lies('regeln.js'),oberflaeche:lies('oberflaeche.js')},{version}=JSON.parse(lies('package.json')),k=require('./kern.js')();
const genannt=[...html.matchAll(/(?:src|href)="([^"#:]+)"/g),...stil.matchAll(/url\(([^#)]+)\)/g),...js.oberflaeche.matchAll(/"(bilder\/[\w/-]+\.webp)"/g)].map(m=>m[1].split('?')[0]);
for(const x of genannt)if(!fs.existsSync(join(o,x)))f.push('Datei fehlt: '+x);
for(const [,x] of js.oberflaeche.matchAll(/datei:'([^']+)'/g))if(!fs.existsSync(join(o,x)))f.push('Musik fehlt: '+x);
const bilder=fs.readdirSync(join(o,'bilder/figuren')).map(x=>x.replace('.webp','')),gebraucht=[...Object.keys(k.LEUTE),...Object.values(k.ENDEN).map(e=>e.wer),'pz'];
for(const i of gebraucht)if(!bilder.includes(i))f.push('Bild fehlt: '+i);
for(const i of bilder)if(!gebraucht.includes(i))f.push('Bild wird nicht gebraucht: '+i);
const v=[...html.matchAll(/\?v=([\d.]+)/g)].map(m=>m[1]);
if(v.length!==4||v.some(x=>x!==version)||!html.includes('Version '+version))f.push(`Versionen passen nicht zusammen: ${v} in der Seite, ${version} in package.json`);
// Die Richtlinie verbietet eingebettete Skripte und Stile. Dann darf auch nirgends einer stehen, er täte einfach nichts.
const csp=html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1]||'';
if(!/default-src 'none'/.test(csp)||/unsafe|https?:|\*/.test(csp))f.push('Richtlinie zu locker: '+csp);
for(const [n,t] of Object.entries({html,...js})){
  if(/\sstyle="|<style|<[^>]*\son\w+="|<script(?![^>]*\ssrc=)/.test(t))f.push('Eingebetteter Stil oder eingebettetes Skript: '+n);
  if(/\beval\(|new Function|document\.write|insertAdjacentHTML/.test(t))f.push('Gefährlicher Aufruf: '+n);
}
// Zahlen, die in der README stehen
const readme=lies('README.md');for(const x of [Object.keys(k.ZETTEL).length+' Zettel',k.NAECHTE.reduce((a,n)=>a+n.szenen.length,0)+' Gespräche','Version '+version])if(!readme.includes(x))f.push('README stimmt nicht mehr, richtig wäre: '+x);
if(Object.keys(k.ENDEN).length!==8||!readme.includes('acht Enden'))f.push('README: Zahl der Enden');
console.log(`${genannt.length} Verweise, ${bilder.length} Bilder, Version ${version}`);
if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Alles da');
