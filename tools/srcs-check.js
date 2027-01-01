/* Lists every post-publication update source (chapter update boxes and drug pages) and the links it resolves to.
   Lines starting with NO have no match in data/sources.js (nor a drug-label fallback); exit code 1 if any. */
const fs=require('fs'),path=require('path');global.window=global;global.KS=window.KS={};
const B=process.env.K2DIR||'/home/claude/k2';
const load=f=>eval(fs.readFileSync(path.join(B,f),'utf8'));
load('data/chapters.js');
(KS.extraFiles||[]).forEach(load);
for(const m of KS.manifest) for(const f of m.files) load('data/'+m.id+'/'+f+'.js');
const ups=[];
const add=(where,u)=>ups.push({where,src:u.source||'',own:(u.links||[]).map(l=>l.label)});
for(const m of KS.manifest){const c=KS.chapters[m.id];
  ((c.guide||{}).parts||[]).forEach(p=>p.sections.forEach(s=>s.blocks.forEach(b=>{if(b.type==='update')add(m.id,b)})));
  ((c.learning||{}).visuals||[]).forEach(v=>{if(v.block.type==='update')add(m.id,v.block)});}
(KS.drugs||[]).forEach(d=>(d.updates||[]).forEach(u=>add('drug '+d.id,u)));
const seen=new Set();let no=0;
for(const u of ups){ if(seen.has(u.src))continue; seen.add(u.src); const s=u.src.toLowerCase(),out=u.own.slice();
  (KS.sourceLinks||[]).forEach(l=>{if(s.includes(l.m.toLowerCase()))out.push(l.label)});
  if(/prescribing information|label/.test(s))(KS.drugs||[]).forEach(d=>(d.brands||[]).forEach(b=>{const w=String(b).split(/[ (]/)[0];if(w.length>3&&new RegExp('\\b'+w.toLowerCase()+'\\b').test(s)&&!out.some(t=>t.toLowerCase().includes(w.toLowerCase())||t.toLowerCase().includes(d.name.toLowerCase())))out.push('Label: '+w)}));
  if(!out.length)no++;
  console.log((out.length?'OK ':'NO ')+(out.length?u.src.slice(0,110)+'  -> '+out.join(' | '):'['+u.where+'] '+u.src));}
console.log(`${no?'FAIL':'PASS'} srcs-check: ${seen.size} distinct sources from ${ups.length} update boxes in ${KS.manifest.length} chapter(s) and ${(KS.drugs||[]).length} drugs, ${no} unresolved`);
process.exit(no?1:0);
