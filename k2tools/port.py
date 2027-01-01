import re, json, glob, io
R='/home/claude/k2/'
def rd(p): return open(R+p,encoding='utf-8').read()
def wr(p,s): open(R+p,'w',encoding='utf-8').write(s)
def sub(p, old, new, count=1):
    s=rd(p); n=s.count(old)
    assert n>=1 and (count is None or n==count), (p,old,n)
    wr(p,s.replace(old,new))
NAME='Kaplan Comprehensive'
BOOK="Kaplan & Sadock’s Comprehensive Textbook of Psychiatry, 11th edition"
BOOKH="Kaplan &amp; Sadock’s Comprehensive Textbook of Psychiatry, 11th edition"
ATTR='App created by Isabella Navarro, MD. Latest version January 2027. isaymotion@gmail.com'
CARRIED=" The drug reference and glossary are carried over from Kaplan Study and cite the Synopsis of Psychiatry, 12th edition."

# ---- identity
s=rd('data/app-meta.js')
s=re.sub(r"window\.APP_META = \{.*?\};", """window.APP_META = {
  name: 'Kaplan Comprehensive',
  short: 'K2',
  tagline: 'Comprehensive Textbook of Psychiatry companion',
  version: '1.0.0',
  repo: 'K2',
  attribution: '%s'
};""" % ATTR, s, flags=re.S)
s=s.replace("  { name: 'Shea Trainer',", "  { name: 'Kaplan Comprehensive', href: 'https://isaymotion.github.io/K2/' },\n  { name: 'Shea Trainer',")
s=s[:s.index('/* Key migration')]+"""/* This app is new: there is nothing to migrate. All of its storage keys start with "k2:v1:" (the isaymotion apps
   share one web origin, so the prefix must differ from Kaplan Study's). Leave window.MIGRATE_KEYS undefined. */
"""
wr('data/app-meta.js',s)

s=rd('manifest.webmanifest')
for a,b in [('"name": "Kaplan Study"','"name": "Kaplan Comprehensive"'),('"short_name": "Kaplan"','"short_name": "K2"'),('"background_color": "#10154C"','"background_color": "#0B0F3D"'),('"theme_color": "#1C226E"','"theme_color": "#141A5C"')]:
    assert a in s; s=s.replace(a,b)
s=re.sub(r'"description": "[^"]*"', '"description": "Study guides, high-yield reviews and flashcards for psychiatry residents, a companion to Kaplan & Sadock\'s Comprehensive Textbook of Psychiatry, 11th edition."', s)
wr('manifest.webmanifest',s)

p='index.html'
sub(p,'<title>Kaplan Study</title>','<title>Kaplan Comprehensive</title>')
s=rd(p); s=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Study guides, high-yield reviews and flashcards for psychiatry residents, a companion to Kaplan & Sadock\'s Comprehensive Textbook of Psychiatry, 11th edition.">',s); wr(p,s)
sub(p,'content="#1C226E"','content="#141A5C"')
sub(p,'apple-mobile-web-app-title" content="Kaplan"','apple-mobile-web-app-title" content="K2"')
sub(p,"'ks:v1:","'k2:v1:",None)
sub(p,'aria-label="Kaplan Study, home"','aria-label="Kaplan Comprehensive, home"')
sub(p,'Kaplan<span class="brand__long"> Study</span> <span class="brand__sub" data-i18n="brand.tagline">Synopsis of Psychiatry companion</span>','K2 <span class="brand__sub" data-i18n="brand.tagline">Comprehensive Textbook of Psychiatry companion</span>')
sub(p,'Kaplan Study needs JavaScript','Kaplan Comprehensive needs JavaScript')
sub(p,'Latest version December 2026.','Latest version January 2027.')
sub(p,"built from Kaplan &amp; Sadock's Synopsis of Psychiatry, 12th edition. Not affiliated with or endorsed by the publisher.",
      "a companion to Kaplan &amp; Sadock's Comprehensive Textbook of Psychiatry, 11th edition. Not affiliated with or endorsed by the publisher."+CARRIED)

sub('data/strings.js','/* Kaplan Study. UI','/* Kaplan Comprehensive. UI')
sub('data/strings.js',"'brand.tagline': 'Synopsis of Psychiatry companion'","'brand.tagline': 'Comprehensive Textbook of Psychiatry companion'")
sub('data/strings.js',"'brand.tagline': 'Kasama sa Synopsis of Psychiatry'","'brand.tagline': 'Kasama sa Comprehensive Textbook of Psychiatry'")

# ---- content reset
p='data/chapters.js'; s=rd(p)
a=s.index('KS.manifest = ['); b=s.index('/* Shared data loaded with the chapters')
s=s[:a]+"""/* No chapters yet. Sections are added one at a time; each entry looks like this (with data/ch01-01/ beside it):
   { id: 'ch01-01', number: '1.1', title: '...', short: '...', summary: '...',
     files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning'] } */
KS.manifest = [];

"""+s[b:]
s=s.replace('create data/chNN/ with the same seven files used by the other chapters','create data/chNN-NN/ with the seven files listed in the example below')
wr(p,s)

p='data/changelog.js'; s=rd(p)
s=s[:s.index('window.APP_CHANGELOG = [')]
s=s.replace('''   Every entry below the newest is a release listed in the app before the design refresh: dates, titles and
   text unchanged; each old integer id n became version "n.0.0" (same date order), so id 59 is the release before this one.
''','')
s=s.replace('href: "#/c/ch05/guide/s-brief"','href: "#/c/ch01-01/guide/s-brief"').replace('e.g. "#/c/ch05/guide/s-brief"','e.g. "#/c/ch01-01/guide/s-brief"')
s=s.replace('ch: "ch05"','ch: "ch01-01"').replace('#/c/ch05/','#/c/ch01-01/')
s+="""window.APP_CHANGELOG = [
  {
    version: '1.0.0',
    date: '2027-01-01',
    title: 'Kaplan Comprehensive begins',
    items: [
      { type: 'feature', text: 'The app for Kaplan & Sadock’s Comprehensive Textbook of Psychiatry, 11th edition, has started on the same framework as Kaplan Study. Chapters arrive section by section.' }
    ]
  }
];
"""
wr(p,s)

p='data/helpers.js'; s=rd(p)
s=s[:s.index('KS.helpers = (KS.helpers || []).concat([')]
s=re.sub(r' \* Content follows[^\n]*\n',' * Each helper names its chapter. None yet: they are added with the sections they come from.\n',s)
wr(p,s+'KS.helpers = (KS.helpers || []).concat([]);\n')
p='data/lookalikes.js'; s=rd(p)
s=s[:s.index('KS.lookalikes = [')]
s=re.sub(r"source \(optional\)\. Built from[^\n]*\n",'source (optional). None yet: they are added with the sections they come from.\n',s)
wr(p,s+'KS.lookalikes = [];\n')

def items(s):  # glossary entry lines
    return s
p='data/glossary/g5-chapter-terms.js'; s=rd(p)
head=s[:s.index('KS.glossary = ')]
al=s[s.index('/* Alternate forms used in chapter text'):]
terms=set()
for i in (1,2,3,4):
    for m in re.finditer(r'^\s*\[\s*("(?:[^"\\]|\\.)*")\s*,',rd('data/glossary/g%d.js'%i),re.M):
        terms.add(json.loads(m.group(1)).lower())
body=al[al.index('{')+1:al.rindex('};')]
pairs=re.findall(r'("(?:[^"\\]|\\.)*")\s*:\s*("(?:[^"\\]|\\.)*")',body)
keep=[(k,v) for k,v in pairs if json.loads(v).lower() in terms]
print('aliases kept',len(keep),'of',len(pairs),'; g1-g4 terms',len(terms))
al='/* Alternate forms used in chapter text that should link to a glossary entry. */\nKS.glossaryAliases = {\n'+',\n'.join('  %s: %s'%x for x in keep)+'\n};\n'
wr(p,head+'KS.glossary = (KS.glossary || []).concat([]);\n'+al)
for i in (1,2,3,4):
    p='data/glossary/g%d.js'%i; s=rd(p)
    s,n=re.subn(r',\s*"Ch [0-9.]+"\]',']',s)
    if n: print(p,'chapter tags stripped',n)
    wr(p,s)

# ---- neutralise chapter links in drug and tool data (ids that can never match a K2 section)
for f in sorted(glob.glob(R+'data/drugs/*.js')+glob.glob(R+'data/tools/*.js')):
    p=f[len(R):]; s=rd(p)
    s,n=re.subn(r'''(['"])ch(\d\d(?:-\d+)?)\1''',r'\1syn-ch\2\1',s)
    print(p,'chapter ids prefixed',n); wr(p,s)

# ---- sw.js
p='sw.js'; s=rd(p)
a=s.index('/* Offline support'); b=s.index('const CORE')
s="""/* Offline support: network first, cached copy when offline. Bump VERSION on every publish (it matches APP_META.version).
   Cache names MUST start with this app's PREFIX: all isaymotion apps share one origin and one cache storage,
   so activate deletes only this app's own old caches, nothing else. */
const PREFIX = 'k2-study-';
const VERSION = PREFIX + '1.0.0';
"""+s[b:]
s=re.sub(r"  '\./data/ch\d[^']*',\n",'',s)
a="(k.indexOf(PREFIX) === 0 && k !== VERSION) || k.indexOf(OLD_PREFIX) === 0"; assert a in s
s=s.replace(a,"k.indexOf(PREFIX) === 0 && k !== VERSION")
if './js/pptxgen.js' not in s: s=s.replace("'./js/present-pptx.js',","'./js/present-pptx.js', './js/pptxgen.js',")
wr(p,s)

# ---- js
p='js/app.js'
sub(p,'/* Kaplan Study (Kaplan & Sadock Study Companion) —','/* Kaplan Comprehensive (Kaplan & Sadock Study Companion) —')
sub(p,"everything else is Kaplan's own.","everything else is the app's own.")
sub(p,"var PREFIX = 'ks:v1:';","var PREFIX = 'k2:v1:';")
sub(p,"var HIST_KEY = 'ks:v1:hist';","var HIST_KEY = 'k2:v1:hist';")
sub(p,"META.name || 'Kaplan Study'","META.name || 'Kaplan Comprehensive'")
sub(p,'ksIdx','k2Idx',None)
sub(p,"'ks-presenter'","'k2-presenter'")
sub(p,"var BACKUP_FORMAT = 'ks-study-companion-progress';","var BACKUP_FORMAT = 'k2-study-companion-progress';")
sub(p,"({app:'kaplan-study',","({app:'k2-study',")
sub(p,"made by earlier versions ({format:'ks-study-companion-progress'","in the Progress-page format ({format:'k2-study-companion-progress'")
sub(p,"every ks:v1: key","every k2:v1: key")
sub(p,"var BK_APP = 'kaplan-study',","var BK_APP = 'k2-study',")
sub(p,"'KS-","'K2-",None)
sub(p,'— Kaplan Study','— Kaplan Comprehensive',None)
sub(p,'<p class="home2__eyebrow">Kaplan &amp; Sadock’s Synopsis · 12th edition</p><h1 class="home2__h">Synopsis of Psychiatry, one chapter at a time</h1>',
      '<p class="home2__eyebrow">Kaplan &amp; Sadock’s Comprehensive Textbook · 11th edition</p><h1 class="home2__h">Comprehensive Textbook of Psychiatry, one section at a time</h1>')
sub(p,"from Kaplan &amp; Sadock’s Synopsis of Psychiatry, 12th edition.</p></header></div>'","from "+BOOKH+".</p></header></div>'")
sub(p,"from the book’s glossary.","from the glossary.")
sub(p,"'Built from Kaplan & Sadock\\u2019s Synopsis of Psychiatry, 12th edition.'","'Built from Kaplan & Sadock\\u2019s Comprehensive Textbook of Psychiatry, 11th edition.'")
sub(p,"Kaplan &amp; Sadock\\u2019s Synopsis of Psychiatry, 12th ed.","Kaplan &amp; Sadock\\u2019s Comprehensive Textbook of Psychiatry, 11th ed.")
sub(p,"built chapter by chapter from Kaplan &amp; Sadock’s Synopsis of Psychiatry, 12th edition. An independent study aid, not affiliated with or endorsed by the publisher.",
      "a companion to "+BOOKH+", built section by section. An independent study aid, not affiliated with or endorsed by the publisher."+CARRIED)
sub(p,"BOOK: 'Kaplan & Sadock’s Synopsis of Psychiatry, 12th ed.'","BOOK: 'Kaplan & Sadock’s Comprehensive Textbook of Psychiatry, 11th ed.'")
sub(p,"var THEME_COLOR = { light: '#1C226E', dark: '#0E0F20' };","var THEME_COLOR = { light: '#141A5C', dark: '#0B0F3D' };")
# empty states
sub(p,"""  /* ---------- site navigation: the menu""","""  /* ---------- no sections yet ---------- */
  function soonHTML(text) {
    return '<div class="empty"><h2>First section coming soon</h2><p>' + (text || 'Sections of the textbook are added one at a time.') + '</p>' +
      '<div class="empty__actions"><a class="btn btn--solid" href="#/drugs">Drugs</a><a class="btn" href="#/tools">Clinical tools</a><a class="btn" href="#/how-to-use">How to Use</a></div></div>';
  }
  function renderSoon(key, title, text) {
    setView(key, '<div class="wrap page"><header class="page__head"><h1>' + esc(title) + '</h1></header>' + soonHTML(text) + '</div>');
    document.title = title + ' — ' + APP_NAME;
  }
  function renderHomeEmpty() {
    var tool = function (href, name, meta) { return '<a class="tool" href="' + href + '"><span class="tool__name">' + name + '</span><span class="tool__meta">' + meta + '</span></a>'; };
    var unseen = unseenNews();
    var html =
      '<div class="wrap home2 home2--study">' +
        '<div class="home2__head"><p class="home2__eyebrow">Kaplan &amp; Sadock’s Comprehensive Textbook · 11th edition</p><h1 class="home2__h">Comprehensive Textbook of Psychiatry, one section at a time</h1></div>' +
        '<button type="button" class="home2__search" data-open-search><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + esc(t('search.placeholder')) + '</span></button>' +
      '</div>' +
      (unseen.length ? '<div class="wrap news-strip-wrap"><a class="news-strip" href="#/whats-new"><span class="news-strip__tag">New</span><span class="news-strip__text">' + esc(unseen[0].title) + '</span><span class="news-strip__go">See what changed</span></a></div>' : '') +
      backupNudge() +
      '<div class="wrap home2 home2--study">' +
        '<section class="cont" aria-label="Sections">' + heroArt() + '<h2 class="cont__t">First section coming soon</h2>' +
          '<p class="cont__m">Study guides, high-yield lists and flashcards appear here as each section is added. The drug reference, clinical tools and glossary are ready now.</p></section>' +
        '<h2 class="home2__label">Library and practice</h2><div class="swipe">' +
          tool('#/drugs', 'Drugs', (KS.drugs || []).length + ' drugs by class: mechanism, dosing, side effects, monitoring; compare and drill') +
          tool('#/tools', 'Clinical tools', 'Rating scales and dose and level calculators') +
          tool('#/glossary', 'Glossary', (KS.glossary || []).length + ' signs and symptoms') +
          tool('#/updates', 'Post-publication updates', 'Approvals, label changes and guideline updates') +
          (BEE ? BEE.homeTile() : '') +
          tool('#/how-to-use', 'How to Use', 'A short tour of the app') +
        '</div>' +
      '</div>';
    setView('home', html);
    document.title = APP_NAME;
    var osb = main.querySelector('[data-open-search]');
    if (osb) osb.addEventListener('click', function () { if (window.openSearch) window.openSearch(); });
  }

  /* ---------- site navigation: the menu""")
sub(p,"""    var chs = allChapters();
    var last = store.get('last', null);
    var lastCh = last && chapter(last.ch);""","""    var chs = allChapters();
    if (!chs.length) return renderHomeEmpty();
    var last = store.get('last', null);
    var lastCh = last && chapter(last.ch);""")
sub(p,"""  function renderChapters() {
    var chs = allChapters(), upd = updatedChapters();
""","""  function renderChapters() {
    var chs = allChapters(), upd = updatedChapters();
    if (!chs.length) return renderSoon('chapters', 'Chapters');
""")
sub(p,"""  function renderReview(scopeArg) {
""","""  function renderReview(scopeArg) {
    if (!KS.manifest.length) return renderSoon('review:all', 'Daily review', 'Flashcards join your daily review as each section is added.');
""")
sub(p,"""  function renderExamSetup() {
""","""  function renderExamSetup() {
    if (!KS.manifest.length) return renderSoon('exam', 'Board-style exam', 'Exam questions come from each section’s clinical cases.');
""")
sub(p,"""  function renderTeachSetup() {
""","""  function renderTeachSetup() {
    if (!KS.manifest.length) return renderSoon('teach', 'Teaching mode', 'Cases and cards to present arrive with each section.');
""")
sub(p,"var chs = (KS.manifest || []).slice();   // data/chapters.js lists chapters in book order (21.0, 21.1 ... 21.10, 21.11)",
      "var chs = (KS.manifest || []).slice();   // data/chapters.js lists sections in book order (1.1, 1.2 ... 1.10)")
sub(p,"""      navGroupHTML(t(NAV_GROUPS.Chapters), chItems) +""","""      navGroupHTML(t(NAV_GROUPS.Chapters), chItems || '<li><a class="nav-item" href="#/chapters"><span>First section coming soon</span></a></li>') +""")
sub(p,"""      '<ul class="helper-list">' + hs.map(""","""      (hs.length ? '' : soonHTML('Diagnostic helpers are added with the sections they come from.')) +
      '<ul class="helper-list">' + hs.map(""")
# all high-yield: no chapter controls until a section exists
sub(p,"""      '<div class="handout-tools no-print">' +
        '<div class="handout-tools__row"><span class="handout-tools__label">Paper</span>' + seg('paper', [['a4', 'A4'], ['letter', 'Letter']], prefs.paper) + '</div>' +
        '<div class="handout-tools__go"><button class="btn btn--solid" type="button" id="ahy-all">""","""      (chs.length ? '' : soonHTML('High-yield lists arrive with each section. Drug class PDFs are ready now.')) +
      '<div class="handout-tools no-print">' +
        '<div class="handout-tools__row"><span class="handout-tools__label">Paper</span>' + seg('paper', [['a4', 'A4'], ['letter', 'Letter']], prefs.paper) + '</div>' +
        '<div class="handout-tools__go"' + (chs.length ? '' : ' hidden') + '><button class="btn btn--solid" type="button" id="ahy-all">""")

p='js/drugs.js'; sub(p,'— Kaplan Study','— Kaplan Comprehensive',None); sub(p,"'KS-drugs-","'K2-drugs-")
p='js/tools.js'; sub(p,'— Kaplan Study','— Kaplan Comprehensive',None)
p='js/present.js'; sub(p,"'pm-presenter'","'k2-pm-presenter'")
p='js/pdf.js'; sub(p,"P.src || ['Kaplan & Sadock’s Synopsis of Psychiatry, 12th ed.']","P.src || ['Kaplan & Sadock’s Comprehensive Textbook of Psychiatry, 11th ed.']")
p='js/bee.js'
sub(p,'— Kaplan Study','— Kaplan Comprehensive',None)
sub(p,"""    function route(p) {
      stopTimer();
""","""    function route(p) {
      stopTimer();
      if (!chs().length) return page('hub', 'Kaplan Quiz Bee prep', '', '<div class="empty"><h2>First section coming soon</h2><p>Quiz Bee practice opens when sections are added. The Synopsis-based bee is in Kaplan Study.</p></div>', '<a href="#/">Home</a>');
""")
sub(p,"""d + ' days to June · ' + Object.keys(done()).length + '/' + chs().length + ' chapters studied</span></a>';""",
      """d + ' days to June · ' + (chs().length ? Object.keys(done()).length + '/' + chs().length + ' chapters studied' : 'opens with the first section') + '</span></a>';""")
sub(p,"The only reference is Kaplan & Sadock’s Synopsis of Psychiatry, and it runs as both an individual and a group competition.",
      "Its reference is Kaplan & Sadock’s Synopsis of Psychiatry (covered in Kaplan Study); here you practise on the Comprehensive Textbook sections. It runs as both an individual and a group competition.")

p='js/listen.js'
sub(p,"Kaplan's Isabella clips live in their own repo, isabella-voice-kaplan.","K2's Isabella clips will live in their own repo, isabella-voice-k2 (none recorded yet: the device voice reads).")
sub(p,"app: 'kaplan', audioBase: 'https://isaymotion.github.io/isabella-voice-kaplan/'","app: 'k2', audioBase: 'https://isaymotion.github.io/isabella-voice-k2/'")
sub(p,"This is not from the 12th edition","This is not from the 11th edition")
s=rd(p).replace("turns Kaplan's content","turns the app's content").replace("extract_kaplan.py","an extract script for K2"); wr(p,s)

# ---- tour: steps that need a section
p='js/tour.js'
sub(p,"""  /* Quick tour: HOWTO.quick lists""","""  /* A step with '{ch}' in `at`, or with needs:'chapter', waits for the first section; needs:'helpers' for the first helper. */
  function firstChapter() { var m = window.KS && window.KS.manifest; return m && m[0] ? m[0].id : ''; }
  function usable(s) {
    if ((s.needs === 'chapter' || String(s.at || '').indexOf('{ch}') >= 0) && !firstChapter()) return false;
    return !(s.needs === 'helpers' && !(window.KS && (window.KS.helpers || []).length));
  }
  function stepsOf(tp) { return (tp && tp.tour || []).filter(usable); }
  /* Quick tour: HOWTO.quick lists""")
sub(p,"(tp.tour || []).forEach(function (s) { if (s.quick) out.push(s); });","stepsOf(tp).forEach(function (s) { if (s.quick) out.push(s); });")
sub(p,"((tp.tour || []).length ? '<p>","(stepsOf(tp).length ? '<p>")
sub(p,"steps = tp ? tp.tour || [] : quickSteps();","steps = tp ? stepsOf(tp) : quickSteps();")
sub(p,"want = step.at || (step.home ? '#/' : '');","want = step.at ? step.at.replace('{ch}', firstChapter()) : (step.home ? '#/' : '');")

p='data/howto.js'
sub(p,"prefix: 'ks:v1:',","prefix: 'k2:v1:',")
sub(p,"tours open Chapters 1 and 10,","tours open the first section,")
sub(p,"{ quick: true, home: true, target: ['.tabbar [data-tab=\"chapters\"]'","{ needs: 'chapter', quick: true, home: true, target: ['.tabbar [data-tab=\"chapters\"]'")
s=rd(p).replace("#/c/ch01/","#/c/{ch}/").replace("#/c/ch10/","#/c/{ch}/"); wr(p,s)
s=rd(p)
for tgt in ["at: '#/review', target: ['#fc', '#flip']","at: '#/review', target: ['.rate', '#fc']","at: '#/review', target: '#rv-new'","at: '#/exam', target: 'main h1'","at: '#/bee', target: 'main a[href=\"#/bee/plan\"]'","at: '#/bee', target: 'main a[href=\"#/bee/rapid/w1/mix\"]'","at: '#/teach', target: ['#t-kind', 'main h1']"]:
    assert tgt in s,tgt; s=s.replace(tgt,"needs: 'chapter', "+tgt)
a="at: '#/helpers', target: 'main a[href=\"#/helpers/psychosis\"]'"; assert a in s
s=s.replace(a,"needs: 'helpers', at: '#/helpers', target: 'main a[href^=\"#/helpers/\"]'")
a="Isabella reads every chapter. If a section was updated after it was recorded, the device voice reads it until the new recording is ready."
assert a in s; s=s.replace(a,"Isabella recordings are not available for this app yet, so the device voice reads.")
wr(p,s)

p='css/app.css'
sub(p,'/* Kaplan Study (Kaplan & Sadock Study Companion) - styles.','/* Kaplan Comprehensive (Kaplan & Sadock Study Companion) - styles.')
s=rd(p).replace("Colour tokens: scripts/palette.py 235 (Kaplan's indigo), plus Kaplan's study-mode colours","Colour tokens: midnight navy with gold accents, plus the study-mode colours")
light={'night':'#141A5C','night-deep':'#0B0F3D','night-ink':'#F7F5EE','night-ink-2':'#E9C46A','leaf-ink':'#7A5A00','paper':'#F5F5FA','tint':'#E7E8F4','side':'#EEEFF7','accent':'#27307F','mark':'#FFE7A3','hero-a':'#DEE1F5','hero-b':'#ECE8E4','hero-c':'#FBF1D4','petal-a':'#FBF3DC','petal-b':'#C3C8EE'}
dark={'night':'#0B0F3D','night-deep':'#070A2A','night-ink':'#F3F1E8','night-ink-2':'#E9C46A','leaf-ink':'#E9C46A','paper':'#0A0C1D','surface':'#13162D','tint':'#1A1E3B','side':'#0C0F23','rule':'#282D55','accent':'#E9C46A','accent-ink':'#0B0F3D','focus':'#FFD76A','hero-a':'#141A5C','hero-b':'#1B1D45','hero-c':'#2A2410','petal-a':'#E9DFC0','petal-b':'#7C84C4'}
lines=s.split('\n'); n=0
for i,l in enumerate(lines[:25]):
    tab=None
    if l.startswith('  --night:#1C226E'): tab=light
    elif '--night:#0E0F20' in l: tab=dark
    if tab:
        for k,v in tab.items():
            l,c=re.subn(r'--%s:#[0-9A-Fa-f]{6}'%k,'--%s:%s'%(k,v),l); assert c==1,(k,c)
        lines[i]=l; n+=1
assert n==3
s='\n'.join(lines)
a='.brand{display:flex'; assert a in s
s=s.replace(a,':root:not([data-skin]) .topbar{box-shadow:0 2px 0 #E9C46A}   /* gold rule: app colour only */\n'+a,1)
wr(p,s)

wr('README.md', """# Kaplan Comprehensive (K2)

Version 1.0.0 (January 2027). Study app for psychiatry residents, a companion to *Kaplan & Sadock's Comprehensive Textbook of Psychiatry*, 11th edition (Boland & Verduin, eds.). It runs on the same framework as Kaplan Study and is published at https://isaymotion.github.io/K2/.

Chapters are added section by section (`data/chNN-NN/`, listed in `data/chapters.js`). The drug reference, glossary and clinical tools are carried over from Kaplan Study and cite their own sources (the drug reference and glossary: Synopsis of Psychiatry, 12th edition).

| Section | Guide sections | High-yield items | Cards |
| --- | --- | --- | --- |

%s

An independent study aid. Not affiliated with or endorsed by the publisher.
""" % ATTR)
