"""E2E for the learning layer: section checks, read aloud, pre-test, why-not lines, exam domain filter and
quiz links, look-alikes, text size. Chapters come from KS.manifest."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from playwright.sync_api import sync_playwright
from k2common import BASE as B, OUT, INFO_JS, Report, wait_for_chapter_files
R = Report()
STUB = """
window.__spoken=[];
(function(){ var q=[]; Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{ speaking:false, getVoices:function(){return [{name:'Test',lang:'en-US',localService:true,'default':true}]}, addEventListener:function(){},
 speak:function(u){ window.__spoken.push(u.text); setTimeout(function(){ if(!u.__c && u.onend) u.onend({}); }, 30); q.push(u); },
 cancel:function(){ q.forEach(function(u){u.__c=1;}); q=[]; }, pause:function(){}, resume:function(){} }});
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,writable:true,value:function(t){ this.text=t; }});
})();
"""
def watch(pg):
    pg.on('pageerror', lambda e: R.errors.append(str(e)))
    pg.on('console', lambda m: R.errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_TUNNEL' not in m.text else None)

wait_for_chapter_files()
with sync_playwright() as p:
    b = p.chromium.launch()
    def ctx(**kw):
        c = b.new_context(service_workers='block', **kw); c.add_init_script(STUB); return c
    c = ctx(viewport={'width': 1280, 'height': 900}); pg = c.new_page(); watch(pg)
    pg.goto(B); pg.wait_for_function('window.KS && KS.manifest && document.querySelector("main h1, main h2")')
    CH = pg.evaluate(INFO_JS)
    first = CH[0]; cid = first['id']
    looks = pg.evaluate('(KS.lookalikes || []).map(l => l.id)')
    pg.goto(B + f'#/c/{cid}/guide'); pg.wait_for_selector('.g-sec')
    R.check('guide shows every section', pg.locator('.g-sec').count() == len(first['sections']), pg.locator('.g-sec').count())
    n = pg.locator('.checks').count()
    if first['checks']:
        R.check(f'section checks: one box per section with checks ({n})', n == len(first['checks']), (n, first['checks']))
        pg.locator('.checks summary').first.click(); R.check('a check opens', pg.locator('.checks details[open]').count() == 1)
    else:
        R.skip('section checks', 'no checks in the first chapter')
    if first['heatmaps']:
        R.check('heatmaps drawn', pg.locator('.heatmap').count() >= first['heatmaps'], pg.locator('.heatmap').count())
    else:
        R.skip('heatmap', 'the first chapter has no heatmap visual')
    if looks:
        print('compare chips', pg.locator('.g-compare a').count())
    else:
        R.skip('compare chips', 'data/lookalikes.js is empty')
    R.check('a listen button per section', pg.locator('.g-listen').count() >= len(first['sections']), pg.locator('.g-listen').count())
    R.check('pre-test panel present', pg.locator('.prepost').count() == 1)
    # read aloud
    pg.locator(f'[data-listen="{first["sections"][0]}"]').first.click(); pg.wait_for_timeout(600)
    sp = pg.evaluate('window.__spoken'); print('tts spoken', len(sp), sp[:2])
    R.check('read aloud speaks and shows its bar', len(sp) > 0 and pg.locator('.tts').is_visible(), len(sp))
    R.check('spoken element highlighted', pg.locator('.is-speaking').count() >= 1)
    pg.locator('[data-tts=play]').click(); n1 = len(pg.evaluate('window.__spoken')); pg.wait_for_timeout(300)
    R.check('pause holds', n1 == len(pg.evaluate('window.__spoken')))
    pg.locator('[data-tts=stop]').click(); R.check('stop hides the bar', not pg.locator('.tts').is_visible())
    # pre-test
    pg.locator('[data-prepost=pre]').click(); pg.wait_for_url('**/exam/run')
    pg.wait_for_selector('#ex-nav button', timeout=15000)
    n = pg.locator('#ex-nav button').count(); print('pretest questions', n)
    R.check('pre-test starts with its questions', n >= 3 and (not first['pretest'] or n == first['pretest']), (n, first['pretest']))
    for i in range(n):
        pg.locator('[data-pick]').first.click()
        if i < n - 1: pg.locator('#ex-next').click()
    pg.once('dialog', lambda d: d.accept()); pg.locator('#ex-submit').click(); pg.wait_for_url('**/exam/results/**'); pg.wait_for_selector('main .score')
    R.check('results page with domain table', pg.locator('h1').count() == 1 and pg.locator('text=Score by board domain').count() >= 1, pg.locator('h1').inner_text())
    mk = pg.evaluate("JSON.parse(localStorage.getItem('k2:v1:mistakes')||'{}')")
    R.check('pre-test adds no mistakes', len(mk) == 0, mk)
    pg.goto(B + f'#/c/{cid}/guide'); pg.wait_for_selector('.prepost')
    R.check('pre-test score shown in the guide', pg.locator('.prepost__score').count() >= 1)
    # why-not lines on a card answered wrongly
    wn = [i for i, k in enumerate(first['cases']) if k in first['whyNot']]
    if not wn:
        R.skip('why-not lines', 'no whyNot entries in the first chapter')
    else:
        i = wn[0]
        pg.goto(B + f'#/c/{cid}/cards/cases/{first["cases"][i]}'); pg.wait_for_selector('[data-choice]')
        pg.locator(f'.face--front [data-choice="{(first["answers"][i] + 1) % 5}"]').click(); pg.wait_for_timeout(300)
        k = pg.locator('.face--back .choice__why').count()
        R.check(f'why-not lines on the card back ({k})', k >= 1, k)
    # exam setup: domain filter and share
    pg.goto(B + '#/exam'); pg.wait_for_selector('#ex-form')
    pg.locator('#dom-none').click()
    R.check('no domain -> start disabled', pg.locator('#ex-start').is_disabled(), pg.locator('#ex-sum').inner_text())
    counts = pg.evaluate("Array.from(document.querySelectorAll('[data-domn]')).map(s => [s.getAttribute('data-domn'), parseInt(s.textContent.replace(/\\D/g,''))||0])")
    dom = next((d for d, k in counts if k), None)
    R.check('at least one board domain has cases', dom is not None, counts)
    if dom:
        pg.locator(f'input[name=dom][value={dom}]').check(); print(dom, 'only ->', pg.locator('#ex-sum').inner_text())
        R.check('one domain -> start enabled', not pg.locator('#ex-start').is_disabled())
    pg.locator('#dom-all').click()
    share = next((x for x in CH if len(x['cases']) >= 10), None)
    if not share:
        R.skip('quiz link', 'no chapter has 10 cases')
    else:
        pg.locator('input[name=ch]').evaluate_all("(els, id) => els.forEach(e => { e.checked = e.value === id })", share['id'])
        pg.locator('input[name=ch]').first.dispatch_event('change')
        pg.locator('input[name=count][value="10"]').check(force=True)
        pg.locator('#ex-share').click(); pg.wait_for_selector('#sh-qr svg')
        pg.locator('#sh-title').fill('Week 3 review'); pg.wait_for_timeout(200)
        link = pg.locator('#sh-link').input_value(); print('link', len(link), link[:110])
        pg.locator('#sh-qr').screenshot(path=f'{OUT}/qr.png')
        # open the link in two fresh contexts and compare
        orders = []
        for k in range(2):
            c2 = ctx(viewport={'width': 390, 'height': 800}, is_mobile=True, has_touch=True); p2 = c2.new_page(); watch(p2)
            p2.goto(link); p2.wait_for_selector('#qz-start'); t = p2.locator('h1').inner_text()
            p2.locator('#qz-start').click(); p2.wait_for_url('**/exam/run')
            ex = p2.evaluate("JSON.parse(localStorage.getItem('k2:v1:exam'))"); orders.append([[i['k'], i['o']] for i in ex['items']])
            if k == 0:
                R.check('quiz link opens with title and 10 questions', 'Week 3 review' in t and len(ex['items']) == 10, (t, len(ex['items']), ex['kind']))
            c2.close()
        R.check('same order across devices', orders[0] == orders[1])
    # compare pages
    pg.goto(B + '#/compare'); pg.wait_for_selector('main h1, main h2')
    if looks:
        pg.wait_for_selector('.cmp-card'); R.check('compare cards', pg.locator('.cmp-card').count() == len(looks), pg.locator('.cmp-card').count())
        pg.goto(B + f'#/compare/{looks[0]}'); pg.wait_for_selector('.cmp-table')
        R.check('compare table has rows', pg.locator('.cmp-table tbody tr').count() > 0)
    else:
        R.skip('look-alike pages', 'data/lookalikes.js is empty')
    # text size
    pg.goto(B + f'#/c/{cid}/guide'); pg.wait_for_selector('.g-sec')
    size = lambda: pg.evaluate("getComputedStyle(document.documentElement).fontSize")
    base = size()
    pg.locator('#textSizeBtn').click(); pg.locator('input[name=textSize][value="125"]').check(force=True)
    big = size()
    R.check('text size 125% applies', float(big[:-2]) > float(base[:-2]), (base, big))
    pg.reload(); pg.wait_for_selector('.g-sec'); R.check('text size survives reload', size() == big, size())
    pg.locator('#textSizeBtn').click(); pg.locator('input[name=textSize][value="100"]').check(force=True)
    # high-yield listen
    if first['highYield']:
        pg.goto(B + f'#/c/{cid}/high-yield'); pg.wait_for_selector('#hy-listen'); pg.evaluate('window.__spoken=[]'); pg.locator('#hy-listen').click(); pg.wait_for_timeout(300)
        R.check('high-yield read aloud speaks', len(pg.evaluate('window.__spoken')) > 0)
    else:
        R.skip('high-yield listen', 'no high-yield list')
    # a chapter without a hand-picked pre-test still gets an automatic one
    auto = next((x for x in CH if not x['pretest'] and len(x['cases']) >= 3), None)
    if auto:
        pg.goto(B + f'#/c/{auto["id"]}/guide'); pg.wait_for_selector('.prepost')
        R.check('automatic pre-test panel', 'question' in pg.locator('.prepost__intro p').inner_text())
    else:
        R.skip('automatic pre-test', 'every chapter has its own pre-test list')
    b.close()
R.finish('e2e')
