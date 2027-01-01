// Re-sorts KS.manifest entries in data/chapters.js into book order (chapter, section, letter).
const fs=require('fs'),p='/home/claude/k2/data/chapters.js';let s=fs.readFileSync(p,'utf8');
const a=s.indexOf('KS.manifest = [')+'KS.manifest = ['.length,b=s.indexOf('\n];',a);
const body=s.slice(a,b);const ents=body.split(/\n  \},?/).map(x=>x.trim()).filter(x=>x.startsWith('{')).map(x=>x+'\n  }');
const key=e=>{const m=/number: '(\d+)(?:\.(\d+))?([a-z]?)'/.exec(e);return [+m[1],+(m[2]||0),m[3]||''];};
ents.sort((x,y)=>{const A=key(x),B=key(y);return A[0]-B[0]||A[1]-B[1]||(A[2]<B[2]?-1:A[2]>B[2]?1:0);});
fs.writeFileSync(p,s.slice(0,a)+'\n  '+ents.join(',\n  ')+s.slice(b));
global.window=global;eval(fs.readFileSync(p,'utf8'));console.log('manifest',KS.manifest.map(e=>e.number).join(' '));
