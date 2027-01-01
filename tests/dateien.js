// Passt alles zusammen? Verweise, Bilder, Versionsnummern und die Sicherheitsrichtlinie
const fs=require('fs'),{join}=require('path'),o=join(__dirname,'..'),lies=f=>fs.readFileSync(join(o,f),'utf8'),f=[];
const html=lies('index.html'),stil=lies('stil.css'),js=Object.fromEntries(['texte','regeln','klang','geschirr','teilen','endbild','oberflaeche'].map(n=>[n,lies(n+'.js')])),{version}=JSON.parse(lies('package.json')),k=require('./kern.js')(),kurz=version.replace(/\.0$/,'');
const genannt=[...html.matchAll(/(?:src|href)="([^"#:]+)"/g),...stil.matchAll(/url\(([^#)]+)\)/g),...js.oberflaeche.matchAll(/"(bilder\/[\w/-]+\.webp)"/g)].map(m=>m[1].split('?')[0]);
for(const x of genannt)if(!fs.existsSync(join(o,x)))f.push('Datei fehlt: '+x);
for(const [,x] of js.klang.matchAll(/datei:'([^']+)'/g))if(!fs.existsSync(join(o,x)))f.push('Musik fehlt: '+x);
const bilder=fs.readdirSync(join(o,'bilder/figuren')).map(x=>x.replace('.webp','')),gebraucht=[...Object.keys(k.LEUTE),...Object.values(k.ENDEN).map(e=>e.wer),'pz'];
for(const i of gebraucht)if(!bilder.includes(i))f.push('Bild fehlt: '+i);
for(const i of bilder)if(!gebraucht.includes(i))f.push('Bild wird nicht gebraucht: '+i);
const v=[...html.matchAll(/\?v=([\d.]+)/g)].map(m=>m[1]);
if(v.length!==8||v.some(x=>x!==version)||!html.includes('Version '+kurz))f.push(`Versionen passen nicht zusammen: ${v} in der Seite, ${version} in package.json`);
// Die Richtlinie verbietet eingebettete Skripte und Stile. Dann darf auch nirgends einer stehen, er täte einfach nichts.
const csp=html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1]||'';
if(!/default-src 'none'/.test(csp)||/unsafe|https?:|\*/.test(csp))f.push('Richtlinie zu locker: '+csp);
for(const [n,t] of Object.entries({html,...js})){
  if(/\sstyle="|<style|<[^>]*\son\w+="|<script(?![^>]*\ssrc=)/.test(t))f.push('Eingebetteter Stil oder eingebettetes Skript: '+n);
  if(/\beval\(|new Function|document\.write|insertAdjacentHTML/.test(t))f.push('Gefährlicher Aufruf: '+n);
}
// Wer wovon wissen darf: Klang und Abwasch kennen weder Spielstand noch Texte, die Regeln keine Oberfläche
for(const [n,verboten] of Object.entries({klang:/\b(S|TAGE|LEUTE|NAECHTE|SAGT|ENDEN)\b[.\[]/,geschirr:/\b(S|TAGE|LEUTE|NAECHTE|SAGT|ENDEN)\b[.\[]|getElementById|querySelector/,regeln:/document\.|window\.|localStorage|KLANG/}))if(verboten.test(js[n].replace(/\/\*[\s\S]*?\*\//g,'')))f.push('Gehört da nicht hin, '+n+'.js: '+js[n].match(verboten)[0]);
// Tage sind Daten: Im Code steht keine feste Tagesnummer außer dem ersten Tag
for(const n of ['regeln','oberflaeche'])for(const m of js[n].matchAll(/\btag\s*(?:===|!==|<|>|<=|>=)\s*(\d+)/g))if(+m[1]!==1)f.push(`Feste Tagesnummer in ${n}.js: ${m[0]}`);
// Die Linkvorschau: eigenes Bild, richtige Größe, nicht zu schwer
{const b=html.match(/og:image" content="https:\/\/[^"]+\/(bilder\/[^"]+)"/)?.[1],j=b&&fs.existsSync(join(o,b))&&fs.readFileSync(join(o,b));let g='';if(j)for(let i=2;i<j.length;i+=2+j.readUInt16BE(i+2))if(j[i+1]>=0xC0&&j[i+1]<=0xC2){g=j.readUInt16BE(i+7)+'x'+j.readUInt16BE(i+5);break}
if(g!=='1200x630'||j.length>600000)f.push('Linkvorschau stimmt nicht: '+b+' '+g)}
// Zahlen, die in der README stehen
const readme=lies('README.md');for(const x of [Object.keys(k.ZETTEL).length+' Zettel',k.NAECHTE.reduce((a,n)=>a+n.szenen.length,0)+' Gespräche','Version '+kurz])if(!readme.includes(x))f.push('README stimmt nicht mehr, richtig wäre: '+x);
if(Object.keys(k.ENDEN).length!==8||!readme.includes('acht Enden'))f.push('README: Zahl der Enden');
// Jeder Verweis in der README führt zu einer Datei, die es gibt
for(const [,a,b] of readme.matchAll(/\]\(([^)#:]+)\)|src="([^":]+)"/g))if(!fs.existsSync(join(o,a||b)))f.push('README verweist ins Leere: '+(a||b));
console.log(`${genannt.length} Verweise, ${bilder.length} Bilder, Version ${version}`);
if(f.length){console.log('✗ '+f.join('\n  '));process.exitCode=1}else console.log('Alles da');
