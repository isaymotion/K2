"""Shared bits for the K2 browser checks: server URL, manifest facts read from the page, pass/fail bookkeeping."""
import os, subprocess, time

APP = '/home/claude/k2'
PORT = os.environ.get('K2PORT', '8131')
BASE = f'http://localhost:{PORT}/'
OUT = '/tmp/k2tests'
os.makedirs(OUT, exist_ok=True)


def wait_for_chapter_files(limit=480):
    """The app will not start while a file listed in data/chapters.js is missing (e.g. learning.js still being written)."""
    js = ("global.window=global;window.KS={};eval(require('fs').readFileSync('data/chapters.js','utf8'));"
          "KS.manifest.forEach(m=>m.files.forEach(f=>console.log('data/'+m.id+'/'+f+'.js')))")
    t0 = time.time()
    while True:
        files = subprocess.run(['node', '-e', js], cwd=APP, capture_output=True, text=True, check=True).stdout.split()
        missing = [f for f in files if not os.path.exists(os.path.join(APP, f))]
        if not missing:
            return
        if time.time() - t0 > limit:
            raise SystemExit(f'FAIL chapter files still missing after {limit}s: {missing}')
        print('waiting for', missing)
        time.sleep(30)


# Run inside the page: one record per manifest entry, in manifest order.
INFO_JS = """() => KS.manifest.map(m => { var c = KS.chapters[m.id] || {}, secs = [];
  ((c.guide || {}).parts || []).forEach(p => p.sections.forEach(s => secs.push(s.id)));
  var L = c.learning || {};
  return { id: m.id, number: m.number, title: m.title, sections: secs,
    cases: (c.cases || []).map(x => x.id), answers: (c.cases || []).map(x => x.answer),
    diagnosis: (c.diagnosis || []).length, pharm: (c.pharm || []).length, foundations: (c.foundations || []).length,
    highYield: (c.highYield || []).length,
    checks: Object.keys(L.checks || {}).filter(k => (L.checks[k] || []).length),
    whyNot: Object.keys(L.whyNot || {}), pretest: (L.pretest || []).length,
    heatmaps: (L.visuals || []).filter(v => v.block.type === 'heatmap').length }; })"""


class Report:
    def __init__(self):
        self.fails, self.errors, self.skips = [], [], []

    def check(self, name, ok, got=''):
        print(('ok   ' if ok else 'FAIL ') + name + ('' if ok else '  -> ' + str(got)[:400]))
        if not ok:
            self.fails.append(name)

    def skip(self, what, reason):
        line = f'skipped: {what}: {reason}'
        if line not in self.skips:
            self.skips.append(line)
            print(line)

    def finish(self, name):
        print('ERRORS', self.errors)
        bad = len(self.fails) + len(self.errors)
        print(f'{"PASS" if not bad else "FAIL"} {name}: {len(self.fails)} failed checks, {len(self.errors)} page errors, {len(self.skips)} skipped'
              + (f' | failed: {self.fails}' if self.fails else ''))
        raise SystemExit(1 if bad else 0)
