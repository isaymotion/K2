"""Loads every route from file:// on desktop and phone sizes, then checks helpers, an exam, handouts,
teaching mode, a wrong flashcard answer, What's new and search. The chapter list comes from KS.manifest."""
import asyncio, subprocess, urllib.parse
from playwright.async_api import async_playwright
from k2common import APP, OUT, INFO_JS, Report, wait_for_chapter_files

B = f'file://{APP}/index.html'
R = Report()
# From file:// the offline panel's fetch of offline-files.json fails by design; exactly this one message is dropped.
FILE_FETCH_MSG = f'Fetch API cannot load file://{APP}/offline-files.json. URL scheme "file" is not supported.'

# Routes that do not depend on chapter content.
STATIC = ['', '#/chapters', '#/how-to-use', '#/about', '#/progress', '#/review', '#/exam', '#/mistakes', '#/weak', '#/bookmarks',
          '#/boards', '#/boards/setup', '#/boards/plan', '#/boards/plan/y1', '#/boards/plan/y2', '#/boards/plan/y3',
          '#/boards/week/1', '#/boards/week/13', '#/boards/week/52', '#/boards/week/141', '#/boards/week/155', '#/boards/week/156',
          '#/boards/rapid', '#/boards/rapid/all/mix', '#/boards/rapid/w1/mc', '#/boards/rapid/q3-1/id', '#/boards/rapid/y3/mix',
          '#/boards/team', '#/boards/team/all', '#/boards/team/y1', '#/boards/weak', '#/boards/peer', '#/bee', '#/bee/plan',
          '#/teach', '#/teach/handout/0', '#/whats-new', '#/updates', '#/all-highyield', '#/glossary', '#/helpers', '#/compare', '#/tools']
# Boards Prep is set up (second year, started January 1 last year) before the app loads.
BOARDS_SETUP = """localStorage.setItem('k2:v1:boardsPrefs', JSON.stringify(
  { start: (new Date().getFullYear() - 1) + '-01-01', exam: null, done: {}, moved: {}, replan: {} }))"""
# Drug reference and glossary are shared with the source app.
SHARED = ['#/drugs', '#/drugs/compare', '#/drugs/drill', '#/drugs/clozapine', '#/drugs/xanomeline-trospium', '#/drugs/haloperidol',
          '#/drugs/bupropion', '#/drugs/zuranolone', '#/drugs/lithium', '#/drugs/lamotrigine', '#/drugs/alprazolam', '#/drugs/buspirone',
          '#/drugs/zolpidem', '#/drugs/suvorexant', '#/drugs/methylphenidate', '#/drugs/viloxazine', '#/drugs/buprenorphine',
          '#/drugs/naltrexone', '#/drugs/lofexidine', '#/drugs/donepezil', '#/drugs/lecanemab', '#/drugs/tadalafil',
          '#/drugs/flibanserin', '#/drugs/amantadine', '#/drugs/semaglutide', '#/drugs/st-johns-wort', '#/drugs/kava',
          '#/drugs/compare/olanzapine,aripiprazole,ziprasidone', '#/drugs/compare/lithium,valproate,lamotrigine,carbamazepine',
          '#/drugs/compare/sertraline,venlafaxine,bupropion,mirtazapine', '#/drugs/compare/methadone,buprenorphine,naltrexone',
          '#/glossary/rabbit-syndrome', '#/glossary/witzelsucht', '#/glossary/serotonin-syndrome', '#/glossary/refeeding-syndrome',
          '#/glossary/z-drug', '#/search/trichotillomania', '#/search/witzelsucht', '#/search/clozapine', '#/search/tyramine',
          '#/search/flumazenil', '#/search/memantine', '#/search/disulfiram']
DRILL_SCOPES = ['antidepressants', 'mood-stabilizers', 'anxiolytics', 'hypnotics', 'stimulants', 'substance', 'cognitive', 'sexual', 'sideeffect', 'supplement']


def ignorable(t):
    return 'ERR_TUNNEL' in t or '403' in t or 'fonts.g' in t or t == FILE_FETCH_MSG


def watch(pg, errs):
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and not ignorable(m.text) else None)


async def main():
    wait_for_chapter_files()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        await pg.goto(B)
        await pg.wait_for_function('window.KS && KS.manifest && document.querySelector("main h1, main h2")')
        await pg.wait_for_timeout(1000)
        CH = await pg.evaluate(INFO_JS)
        tools = await pg.evaluate('(KS.scales || []).concat(KS.calcs || []).map(t => t.id)')
        helpers = await pg.evaluate('KS.helpers || []')
        looks = await pg.evaluate('(KS.lookalikes || []).map(l => l.id)')
        drill_n = {}
        for s in DRILL_SCOPES:
            await pg.evaluate(f"location.hash='#/drugs/drill/{s}'"); await pg.wait_for_timeout(200)
            drill_n[s] = await pg.evaluate("document.querySelectorAll('#card-area .face, main .face').length")
        await pg.close()
        R.check('manifest has chapters', bool(CH))
        first = CH[0]
        print('chapters:', [c['id'] for c in CH])

        routes = STATIC + SHARED + [f'#/tools/{t}' for t in tools] + ['#/tools/nope']
        for s in DRILL_SCOPES:
            routes.append(f'#/drugs/drill/{s}')
        if not any(drill_n.values()):
            R.skip('drug drill cards', 'no drug is linked to a chapter yet (drill routes still loaded)')
        if helpers:
            routes += [f"#/helpers/{h['id']}" for h in helpers]
        else:
            R.skip('helper routes and paths', 'data/helpers.js is empty')
        if looks:
            routes += [f'#/compare/{i}' for i in looks] + [f"#/compare/ch/{c['id']}" for c in CH]
        else:
            R.skip('look-alike routes', 'data/lookalikes.js is empty')
        for c in CH:
            i = c['id']
            routes += [f'#/c/{i}/guide', f'#/c/{i}/high-yield', f'#/c/{i}/cards/diagnosis', f'#/c/{i}/cards/cases',
                       f'#/c/{i}/cards/pharm', f'#/c/{i}/cards/foundations', f'#/c/{i}/handout', f'#/c/{i}/present',
                       f'#/review/{i}', f'#/search/{urllib.parse.quote(c["title"].split()[-1])}']
            routes += [f'#/c/{i}/guide/{s}' for s in c['sections']] + [f'#/c/{i}/present/only-{s}' for s in c['sections']]
        if first['cases']:
            ids = '.'.join(x.split('-', 1)[1] for x in first['cases'][:3])
            pre = first['cases'][0].split('-', 1)[0] + '-'
            routes.append(f"#/quiz/1/u/abc/Test%20quiz/{first['id']}!{pre}!{ids}")

        # 1. Route sweep, desktop and phone
        for w, h, tag in [(1360, 900, 'desktop'), (390, 844, 'phone')]:
            pg = await b.new_page(viewport={'width': w, 'height': h})
            errs = []
            watch(pg, errs)
            await pg.add_init_script(BOARDS_SETUP)
            await pg.goto(B); await pg.wait_for_timeout(1000)
            over, missing, not_moved = [], [], []
            for r in routes:
                await pg.evaluate(f"location.hash='{r}'"); await pg.wait_for_timeout(250)
                if await pg.evaluate('document.documentElement.scrollWidth') > w: over.append(r)
                gone = await pg.evaluate("document.querySelector('main').innerText.includes('That page is not in the app')")
                if gone != (r == '#/tools/nope'): missing.append(r)
                if r.startswith('#/bee') and await pg.evaluate('location.hash') != '#/boards': not_moved.append(r)
            await pg.evaluate(f"location.hash='#/c/{first['id']}/guide'"); await pg.wait_for_timeout(400)
            gl = await pg.evaluate("document.querySelectorAll('.gl').length")
            print(f'{tag}: {len(routes)} routes, {first["id"]} glossary links={gl}')
            R.check(f'{tag}: old #/bee links open Boards Prep', not not_moved, not_moved)
            R.check(f'{tag}: no console or page errors', not errs, errs)
            R.check(f'{tag}: no horizontal overflow', not over, over)
            R.check(f'{tag}: every route resolves (only #/tools/nope is missing)', not missing, missing)
            # Present mode: step through every slide of the first chapter
            errs.clear()
            await pg.evaluate("location.hash='#/'"); await pg.wait_for_timeout(100)
            await pg.evaluate(f"location.hash='#/c/{first['id']}/present'"); await pg.wait_for_selector('#pm .pm__body')
            wide, steps, last = [], 0, None
            while steps < 500:
                html = await pg.inner_html('#pm .pm__body')
                if html == last: break
                last = html
                if await pg.evaluate('document.documentElement.scrollWidth') > w: wide.append(steps)
                await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(60); steps += 1
            R.check(f'{tag}: present mode steps to the end ({steps} steps)', 3 < steps < 500 and not errs and not wide, (errs, wide))
            await pg.close()

        pg = await b.new_page(viewport={'width': 1360, 'height': 900})
        errs = []
        watch(pg, errs)
        pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto(B); await pg.wait_for_timeout(900)
        await pg.evaluate("location.hash='#/chapters'"); await pg.wait_for_timeout(300)
        rows = await pg.eval_on_selector_all('.chapter-row h3', 'e=>e.map(x=>x.textContent)')
        R.check('chapters page lists every manifest entry', len(rows) == len(CH), rows)

        # 2. Every path through every helper
        for h in helpers:
            paths = []
            def dfs(node, path):
                for i, o in enumerate(h['nodes'][node]['options']):
                    if o['to'].startswith('r:'): paths.append((path + [i], o['to'][2:]))
                    else: dfs(o['to'], path + [i])
            dfs(h['start'], [])
            bad = []
            for path, exp in paths:
                await pg.evaluate("location.hash='#/helpers'"); await pg.wait_for_timeout(30)
                await pg.evaluate(f"location.hash='#/helpers/{h['id']}'"); await pg.wait_for_timeout(80)
                for i in path:
                    await pg.click(f'[data-opt="{i}"]'); await pg.wait_for_timeout(15)
                got = await pg.inner_text('.result-card h2')
                if got != h['results'][exp]['dx']: bad.append((path, exp, got))
            R.check(f"helper {h['id']}: {len(paths)} paths", not bad, bad)

        # 3. Exam on one chapter with at least 10 cases
        keep = next((c for c in CH if len(c['cases']) >= 10), None)
        if not keep:
            R.skip('10-question exam', 'no chapter has 10 cases')
        else:
            await pg.evaluate("location.hash='#/exam'"); await pg.wait_for_timeout(300)
            for c in CH:
                if c != keep: await pg.uncheck(f'input[name=ch][value="{c["id"]}"]')
            await pg.check(f'input[name=ch][value="{keep["id"]}"]')
            await pg.check('input[name=count][value="10"]'); await pg.wait_for_timeout(100)
            print('exam setup:', await pg.inner_text('#ex-sum'))
            await pg.click('#ex-start'); await pg.wait_for_timeout(300)
            for i in range(10):
                await pg.click('[data-pick] >> nth=0')
                if i < 9: await pg.click('#ex-next')
                await pg.wait_for_timeout(30)
            await pg.click('#ex-submit'); await pg.wait_for_timeout(500)
            score = (await pg.inner_text('.score')).replace('\n', ' ')
            tables = await pg.eval_on_selector_all('.score-table >> nth=1 >> tbody th', 'e=>e.map(x=>x.textContent)')
            print('exam result:', score, tables)
            R.check('10-question exam gives a scored result', '/results/' in await pg.evaluate('location.hash') and '10' in score, score)

        # 4. Handouts: fit message and real PDF page count for every chapter
        for c in CH:
            await pg.evaluate("localStorage.removeItem('k2:v1:handoutPrefs')")
            await pg.evaluate("location.hash='#/'"); await pg.wait_for_timeout(100)
            await pg.evaluate(f"location.hash='#/c/{c['id']}/handout'"); await pg.wait_for_timeout(700)
            fit = await pg.inner_text('#ho-fit')
            out = f'{OUT}/handout_{c["id"]}.pdf'
            await pg.pdf(path=out, prefer_css_page_size=True, print_background=True)
            n = subprocess.run(['python3', '-c', f"from pypdf import PdfReader;print(len(PdfReader('{out}').pages))"],
                               capture_output=True, text=True).stdout.strip()
            want = '1'
            for w, k in (('two', '2'), ('three', '3'), ('four', '4')):
                if f'so {w} pages are selected' in fit: want = k
            R.check(f'handout {c["id"]}: default prints as {want} PDF page(s) | {fit}', n == want, f'pdf pages={n}')

        # 5. Teaching mode, first chapter
        await pg.evaluate("location.hash='#/teach'"); await pg.wait_for_timeout(300)
        await pg.select_option('#t-scope', first['id']); await pg.wait_for_timeout(200)
        print('teach hint:', await pg.inner_text('#t-hint'), '|', await pg.inner_text('#t-count'))
        await pg.click('#t-start'); await pg.wait_for_timeout(400)
        view = await pg.evaluate('location.hash')
        R.check('teaching mode starts', view == '#/teach/run', view)
        await pg.evaluate("location.hash='#/'"); await pg.wait_for_timeout(300)

        # 6. Flashcard rating and mistakes
        if not first['cases']:
            R.skip('wrong answer -> mistakes badge', 'first chapter has no cases')
        else:
            i = first['id']
            await pg.evaluate("localStorage.removeItem('k2:v1:mistakes')")
            await pg.reload(); await pg.wait_for_timeout(900)
            await pg.evaluate(f"location.hash='#/c/{i}/cards/cases'"); await pg.wait_for_timeout(300)
            ans = await pg.evaluate("(()=>{const q=document.querySelector('.face--front .face__q').textContent;return KS.chapters['%s'].cases.find(c=>c.q.replace(/\\*\\*/g,'')===q).answer})()" % i)
            n = await pg.locator('.face--front [data-choice]').count()
            await pg.click(f'.face--front [data-choice="{(ans + 1) % n}"]'); await pg.wait_for_timeout(150)
            badge = await pg.inner_text('[data-badge="mistakes"]')
            R.check('wrong answer -> mistakes badge 1', badge.strip() == '1', badge)

        # 7. What's new and search
        await pg.evaluate("location.hash='#/whats-new'"); await pg.wait_for_timeout(300)
        top = await pg.inner_text('.news__entry h2')
        want = await pg.evaluate('APP_CHANGELOG[0].title')
        R.check("what's new shows the newest entry first", top == want, top)
        for term in [first['title'].split()[1] if len(first['title'].split()) > 1 else first['title'], 'clozapine']:
            await pg.evaluate(f"location.hash='#/search/{urllib.parse.quote(term)}'"); await pg.wait_for_timeout(400)
            n = await pg.evaluate("document.querySelectorAll('.result').length")
            R.check(f'search "{term}" finds results ({n})', n > 0, n)
        R.errors += errs
        await b.close()
    R.finish('fulltest')

asyncio.run(main())
