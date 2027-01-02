// Usage: node learncheck.js  -> validates every learning file of the entries given
const fs=require('fs');const U='/home/claude/k2updwork/',K='/home/claude/k2/data/';
const S=["an","a"];const ids=process.argv.slice(2);
for(const id of ids){
 global.window=global;
 let cs=[];const src=fs.readFileSync(K+id+'/cards-cases.js','utf8');
 const secs=[...fs.readFileSync(K+id+'/guide.js','utf8').matchAll(/["']?id["']?\s*:\s*["'](s\d{4}[a-z]?-[a-z]\d+)["']/g)].map(m=>m[1]);
 global.KS=new Proxy({},{get:(t,k)=>t[k]===undefined?(t[k]=function(...a){cs.push(a)}):t[k]});
 try{eval(src)}catch(e){console.log(id,'eval',e.message)}
 let flat=[];const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x=='object'){if(x.id&&(x.choices||x.options))flat.push(x);else Object.values(x).forEach(walk)}};walk(cs);walk(Object.values(KS));
 const m=new Map(flat.map(c=>[c.id,c]));
 const parts=fs.readdirSync('/tmp').filter(f=>f.startsWith(id+'-cases-')).sort();
 const all={};
 for(const p of parts){const n=p.match(/cases-(\d)/)[1];const want=[...new Set([...fs.readFileSync('/tmp/'+p,'utf8').matchAll(/\bc\d{4}[a-z]?-[a-z]{2}\d+\b/g)].map(x=>x[0]))].filter(x=>m.has(x));
  const f=U+`learn-${id}-whynot-${n}.js`;if(!fs.existsSync(f)){console.log(id,'whynot',n,'MISSING',want.length,'cases');continue}
  let w;try{w=eval(fs.readFileSync(f,'utf8'))}catch(e){console.log(id,n,'BAD JS',e.message);continue}
  const miss=want.filter(x=>!w[x]),bad=Object.entries(w).filter(([k,a])=>{const c=m.get(k);if(!c)return true;const o=c.choices||c.options,ans=c.answer??c.correct??c.ans;return a.length!=o.length||a.some((s,i)=>(s==='')!==(i===ans))}).map(x=>x[0]);
  console.log(id,'whynot',n,Object.keys(w).length+'/'+want.length,miss.length?'miss '+miss:'',bad.length?'BAD '+bad.slice(0,8):'ok');}
 const f=U+`learn-${id}-checks.js`;const u=[...new Set(secs)];
 if(!fs.existsSync(f))console.log(id,'checks MISSING',u.length,'sections');else{const c=eval(fs.readFileSync(f,'utf8'));console.log(id,'checks',Object.keys(c).length+'/'+u.length,u.filter(x=>!c[x]).join(' '),Object.values(c).every(a=>a.length>=2&&a.every(q=>q.q&&q.a))?'ok':'BAD')}
}
