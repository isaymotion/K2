// Writes offline-files.json for K2 from sw.js (CORE list + sw.js). Usage: node gen-offline.js [appDir]
const fs = require('fs'), path = require('path');
const root = process.argv[2] || '/home/claude/k2';
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const prefix = /const PREFIX = '([^']+)'/.exec(sw)[1];
const version = /const VERSION = PREFIX \+ '([^']+)'/.exec(sw)[1];
const core = sw.slice(sw.indexOf('const CORE'), sw.indexOf("self.addEventListener('install'")).match(/'\.\/[^']*'/g).map(s => s.slice(1, -1));
const size = f => fs.statSync(path.join(root, f === './' ? 'index.html' : f)).size;
const head = ['./', './index.html', './manifest.webmanifest', './sw.js'];
const list = [...head, ...[...new Set(core)].filter(f => !head.includes(f) && f !== './offline-files.json')];
const files = list.map(f => [f, size(f)]);
const missing = files.filter(f => f[1] === undefined);
if (missing.length) throw new Error('missing ' + missing);
fs.writeFileSync(path.join(root, 'offline-files.json'), JSON.stringify({ prefix, cache: prefix + version, keep: [], audioSeparate: false, bytes: files.reduce((a, f) => a + f[1], 0), files }));
console.log(files.length, 'files,', prefix + version);
