// Usage: node pwn.js <entry> <regex on case id> [width]  -> stem, choices with why-not lines
const fs=require('fs');global.KS={add:(id,k,v)=>{D[k]=v}};const D={};const e=process.argv[2],rx=new RegExp(process.argv[3]),w=+(process.argv[4]||150);
for(const f of ['cards-cases','learning'])eval(fs.readFileSync('/home/claude/k2/data/'+e+'/'+f+'.js','utf8'));
for(const c of D.cases){if(!rx.test(c.id))continue;const wn=D.learning.whyNot[c.id]||[];
 console.log('\n'+c.id+' | '+c.q.slice(0,w*2));c.choices.forEach((x,i)=>console.log((i===c.answer?' * ':'   ')+x.slice(0,60)+(i===c.answer?' || '+c.why.slice(0,w):' -> '+(wn[i]||'MISSING').slice(0,w))));}
