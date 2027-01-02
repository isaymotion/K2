// Compact review: node pwc.js <entry> <regex> -> id, stem tail, key, and every why-not line
const fs=require('fs');const D={};global.KS={add:(i,k,v)=>{D[k]=v}};const e=process.argv[2],rx=new RegExp(process.argv[3]||'.');
for(const f of ['cards-cases','learning'])eval(fs.readFileSync('/home/claude/k2/data/'+e+'/'+f+'.js','utf8'));
for(const c of D.cases){if(!rx.test(c.id))continue;const w=D.learning.whyNot[c.id];console.log('\n'+c.id.slice(-4)+' '+c.q.slice(-170)+' => '+c.choices[c.answer]);c.choices.forEach((x,i)=>i!==c.answer&&console.log(' -'+x.slice(0,40)+': '+w[i]));}
