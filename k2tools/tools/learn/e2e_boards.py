"""E2E for Boards Prep (#/boards): calendar, schedule, setup, ticks, moving chapters, catch up, rounds, backup, layout.
Needs the local server (K2PORT, default 8131). The clock is frozen with Playwright's page.clock."""
import datetime, json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from playwright.sync_api import sync_playwright
from k2common import BASE as B, Report, wait_for_chapter_files
R = Report()
errs, check = R.errors, R.check
wait_for_chapter_files()
KEY = 'k2:v1:boardsPrefs'
Y1, Y2, Y3 = '2027-01-01', '2026-01-01', '2025-01-01'


def prefs(start, **kw):
    return {'start': start, 'exam': None, 'done': {}, 'moved': {}, 'replan': {}, **kw}


def want_kind(g):
    y, w = (g - 1) // 52, (g - 1) % 52 + 1
    if y < 2:
        return 'mock' if w == 52 else 'review' if w in (13, 26, 39) else 'study'
    return 'buffer' if w == 52 else 'mock' if w == 51 else 'final' if w >= 37 else 'review' if w in (13, 26) else 'study'


with sync_playwright() as p:
    b = p.chromium.launch()

    def open_app(today, pr=None, route='#/boards', vw=(1280, 900)):
        c = b.new_context(service_workers='block', viewport={'width': vw[0], 'height': vw[1]}, accept_downloads=True)
        pg = c.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_TUNNEL' not in m.text else None)
        pg.on('dialog', lambda d: d.accept())
        pg.clock.install(time=datetime.datetime.fromisoformat(today + 'T10:00:00'))
        seed = {'k2:v1:howto': {'offer': 'done'}}
        if pr: seed[KEY] = pr
        pg.add_init_script("if (!localStorage.getItem('seeded')) { var s = %s; Object.keys(s).forEach(k => localStorage.setItem(k, JSON.stringify(s[k]))); localStorage.setItem('seeded', '1'); }" % json.dumps(seed))
        pg.goto(B + route); pg.wait_for_selector('main h1')
        return pg

    def go(pg, h, sel='main h1'):
        pg.evaluate('h => { location.hash = h }', h)
        pg.wait_for_function('h => location.hash === h', arg=h); pg.wait_for_timeout(120); pg.wait_for_selector(sel)

    def text(pg, sel='main'): return pg.locator(sel).first.inner_text()
    def saved(pg): return json.loads(pg.evaluate('k => localStorage.getItem(k)', KEY))

    def scrape(pg):
        """The whole plan as drawn: unit -> [(week, part, of)], and week -> kind."""
        units, kinds = {}, {}
        for y in (1, 2, 3):
            go(pg, f'#/boards/plan/y{y}', '.bd-tabs')
            for g, kind, rows in pg.evaluate("""() => Array.from(document.querySelectorAll('[data-week]')).map(s => [+s.dataset.week, s.dataset.kind,
                Array.from(s.querySelectorAll('[data-unit]')).map(u => [u.dataset.unit, u.textContent])])"""):
                kinds[g] = kind
                for n, t in rows:
                    m = re.search(r'\(part (\d+) of (\d+)\)', t)
                    units.setdefault(n, []).append((g, int(m[1]) if m else 1, int(m[2]) if m else 1))
        return units, kinds

    def whole(units, book, name):
        check(f'{name}: every unit of the book is in the plan', sorted(units) == sorted(book), set(book) ^ set(units))
        bad = {n: v for n, v in units.items() if [x[1] for x in v] != list(range(1, len(v) + 1)) or any(x[2] != len(v) for x in v)
               or len({(x[0] - 1) // 52 for x in v}) != 1}
        check(f'{name}: no unit twice, parts are numbered 1 to k in one year', not bad, bad)

    # 1. Calendar
    for today, start, want in [('2027-01-01', Y1, 'Week 1 of 156 · First year, quarter 1'), ('2027-01-07', Y1, 'Week 1 of 156 · First year, quarter 1'),
                               ('2027-01-08', Y1, 'Week 2 of 156 · First year, quarter 1'), ('2027-01-01', Y2, 'Week 53 of 156 · Second year, quarter 1'),
                               ('2027-01-01', Y3, 'Week 105 of 156 · Third year, quarter 1')]:
        pg = open_app(today, prefs(start)); got = text(pg, '.bd-where')
        check(f'start {start}, today {today}: {want}', got == want, got)
        if today == '2027-01-01' and start == Y1:
            check('countdown to the end of residency', '1092 days to the end of residency' in text(pg, '.bd-days'), text(pg, '.bd-days'))
        pg.context.close()
    for today, start, title in [('2027-03-26', Y1, 'Review week'), ('2027-12-24', Y1, 'Year-end mock exam'), ('2027-09-10', Y3, 'Final review: first-year chapters'),
                                ('2027-12-17', Y3, 'Final mock exam'), ('2027-12-24', Y3, 'Buffer week')]:
        pg = open_app(today, prefs(start))
        check(f'dashboard {today} from {start}: {title}', text(pg, '#bd-week h2').startswith(title), text(pg, '#bd-week h2'))
        pg.context.close()
    pg = open_app('2026-12-20', prefs(Y1)); check('before the start date', 'starts on January 1, 2027' in text(pg, '.bd-where'), text(pg, '.bd-where')); pg.context.close()
    pg = open_app('2030-02-01', prefs(Y1, done={'7.1': '2027-01-02'})); check('after week 156: finished, with totals', 'finished' in text(pg, '.bd-where') and '1 of 299 sections' in text(pg), text(pg)[:300]); pg.context.close()
    pg = open_app('2027-01-01', prefs(Y1, exam='2027-01-11')); check('countdown to the exam', '10 days to your exam' in text(pg, '.bd-days'), text(pg, '.bd-days')); pg.context.close()

    # 2. Setup
    for i, (name, start) in enumerate([('First year', Y1), ('Second year', Y2), ('Third year', Y3)]):
        pg = open_app('2027-01-01')
        if i == 0:
            check('first visit shows only the setup card', pg.locator('#bd-setup').count() == 1 and pg.locator('#bd-week, .tools, .bd-hero').count() == 0)
            go(pg, '#/'); check('home shows nothing before setup', pg.locator('.bd-home').count() == 0); go(pg, '#/boards', '#bd-setup')
        pg.locator('#bd-setup .seg label', has_text=name).click()
        pg.click('#bd-save'); pg.wait_for_selector('.bd-where')
        check(f'setup {name} starts {start}', saved(pg)['start'] == start and saved(pg)['exam'] is None and name in text(pg, '.bd-where'), saved(pg))
        if i == 0:
            go(pg, '#/'); check('home shows the week after setup', 'Boards Prep · Week 1 of 156' in text(pg, '.bd-home'), '')
        pg.context.close()
    pg = open_app('2027-01-01', prefs(Y1, done={'7.1': '2027-01-01'}), '#/boards/setup')
    pg.locator('#bd-setup .seg label', has_text='Other start date').click()
    pg.fill('#bd-start', '2026-07-01'); pg.fill('#bd-exam', '2028-05-04'); pg.click('#bd-save'); pg.wait_for_selector('.bd-where')
    s = saved(pg); check('other start date and exam date; ticks kept', s['start'] == '2026-07-01' and s['exam'] == '2028-05-04' and '7.1' in s['done'], s); pg.context.close()

    # 3. The whole plan, kinds, and built and unbuilt sections
    pg = open_app('2027-01-01', prefs(Y1))
    BOOK = pg.evaluate('KS.boards.book.flatMap(c => c.sections.map(s => s[0]))')
    HOME = pg.evaluate('Object.fromEntries(KS.boards.years.flatMap((l, y) => l.map(n => [n, y])))')
    check('299 units in the data', len(BOOK) == 299, len(BOOK))
    units, kinds = scrape(pg)
    whole(units, BOOK, 'plan')
    check('156 weeks with the right kinds', kinds == {g: want_kind(g) for g in range(1, 157)}, kinds)
    check('units sit only in study weeks', all(want_kind(x[0]) == 'study' for v in units.values() for x in v))
    check('each chapter is in its year', all((v[0][0] - 1) // 52 == HOME[n.split('.')[0]] for n, v in units.items()))
    check('every study week has sections', {x[0] for v in units.values() for x in v} == {g for g in kinds if kinds[g] == 'study'})
    row = pg.locator('[data-unit="1.1"]').first      # the third-year tab is open
    check('1.1 is in the third-year plan and opens its guide', row.locator('a[href="#/c/ch01-01/guide"]').count() == 1)
    row = pg.locator('[data-unit="1.2"]').first
    check('an unbuilt unit has no link', row.locator('a').count() == 0 and 'Read in the book: Section 1.2' in row.text_content() and 'not in the app yet' in row.text_content(), row.text_content())
    for g, t in [(13, 'Review week'), (52, 'Year-end mock exam'), (104 + 37, 'Final review: first-year chapters'), (104 + 42, 'Final review: second-year chapters'),
                 (104 + 47, 'Final review: third-year chapters'), (104 + 51, 'Final mock exam'), (156, 'Buffer week')]:
        go(pg, f'#/boards/week/{g}'); check(f'week {g}: {t}', f'Week {g} of 156' in text(pg) and t in text(pg), text(pg)[:200])
    covered = {0: set(), 1: set(), 2: set()}
    for g in range(141, 155):
        go(pg, f'#/boards/week/{g}'); covered[0 if g <= 145 else 1 if g <= 150 else 2] |= set(pg.eval_on_selector_all('[data-unit]', 'e => e.map(x => x.dataset.unit)'))
    check('the final review goes back over every unit of each year', all(covered[y] == {n for n in BOOK if HOME[n.split('.')[0]] == y} for y in covered))
    # the exam opened from a mock exam week has its chapters chosen
    go(pg, '#/boards/week/104'); check('mock exam: too few cases is said plainly', 'too few for a mock exam' in text(pg))
    go(pg, '#/boards/week/52'); check('first-year mock exam has enough cases', 'too few for a mock exam' not in text(pg))
    pg.click('[data-do="mock"]'); pg.wait_for_selector('#ex-form')
    y1n = pg.evaluate("KS.manifest.filter(function (c) { return [7,8,9,31,12,13,14,15,17,11,10,33,32].indexOf(parseInt(c.number, 10)) >= 0; }).length")
    check('mock exam opens the board-style exam with the first-year chapters ticked', pg.locator('input[name=ch]:checked').count() == y1n and pg.locator('#ex-start').is_enabled())

    # 4. Ticks
    go(pg, '#/boards', '#bd-week')
    before = text(pg, '[data-prog=year]'); first = pg.locator('#bd-week [data-tick]').first; num = first.get_attribute('data-tick'); first.check()
    after = text(pg, '[data-prog=year]')
    check('a tick moves the progress bars', '0 of 111 sections' in before and '1 of 111 sections' in after and '1 of 299 sections' in text(pg, '[data-prog=all]')
          and pg.evaluate("document.querySelector('[data-prog=year] .bd-meter span').style.width") != '0%' and 'About 0 of' in before and 'About 0 of' not in after, after)
    pg.reload(); pg.wait_for_selector('#bd-week')
    check('the tick is there after a reload, with its date', pg.locator(f'#bd-week [data-tick="{num}"]').is_checked() and saved(pg)['done'] == {num: '2027-01-01'}, saved(pg))
    go(pg, '#/boards/plan/y1', '.bd-tabs')
    check('and wherever the unit appears', pg.evaluate('n => Array.from(document.querySelectorAll(`[data-tick="${n}"]`)).every(x => x.checked)', num))

    # 5. Move a chapter, then reset
    pg.locator('[data-move="7"]').first.select_option('2'); pg.wait_for_timeout(200)
    check('moving a chapter is saved', saved(pg)['moved'] == {'7': 2} and pg.locator('[data-unit="7.2"]').count() == 0, saved(pg)['moved'])
    mu, mk = scrape(pg); whole(mu, BOOK, 'after a move')
    check('the moved chapter is at the end of the third year', min(x[0] for n, v in mu.items() if n.startswith('7.') for x in v) >= max(x[0] for n, v in mu.items() if n.split('.')[0] == '60' for x in v), mu['7.1'])
    pg.click('[data-do="reset-order"]'); pg.wait_for_timeout(200)
    check('reset puts the plan back', scrape(pg)[0] == units and saved(pg)['moved'] == {})
    pg.context.close()

    # 6. Catch up in week 20 (ticked: 7.1 in week 1, and one unit ahead of time)
    late = next(n for n, v in units.items() if v[0][0] == 40)
    pg = open_app('2027-05-14', prefs(Y1, done={'7.1': '2027-01-03', late: '2027-05-01'}))
    behind = [n for n, v in units.items() if v[-1][0] < 20 and n not in ('7.1', late)]
    check('behind notice counts the unticked sections of past weeks', f'You are behind by {len(behind)} sections' in text(pg, '#bd-behind'), text(pg, '#bd-behind'))
    pg.click('[data-do="catchup"]'); pg.wait_for_selector('#bd-caught')
    check('catch up stores the week and clears the notice', saved(pg)['replan'] == {'0': 20} and pg.locator('#bd-behind').count() == 0, saved(pg)['replan'])
    cu, _ = scrape(pg); whole(cu, BOOK, 'after catch up')
    y1 = [n for n in BOOK if HOME[n.split('.')[0]] == 0]
    check('unticked units are in week 20 or later, in study weeks', all(20 <= x[0] <= 51 and want_kind(x[0]) == 'study' for n in y1 if n not in ('7.1', late) for x in cu[n]))
    check('ticked units stay where they were', cu['7.1'] == units['7.1'] and cu[late] == units[late], (cu['7.1'], cu[late]))
    check('other years do not change', all(cu[n] == units[n] for n in BOOK if n not in y1))
    nxt = next(n for n in y1 if n != '7.1'); go(pg, '#/boards/plan/y1', '.bd-tabs'); pg.evaluate("document.querySelectorAll('main details').forEach(d => d.open = true)"); pg.locator(f'[data-tick="{nxt}"]').first.check()
    check('ticking later does not reshuffle the weeks', scrape(pg)[0] == cu)
    go(pg, '#/boards', '#bd-caught'); pg.click('[data-do="undo-catchup"]'); pg.wait_for_selector('#bd-behind')
    check('undo restores the original weeks', scrape(pg)[0] == units and saved(pg)['replan'] == {})
    pg.context.close()

    # 7. Rounds over everything in the app; an empty scope offers it
    pg = open_app('2027-01-01', prefs(Y1), '#/boards/rapid/w50/mix')
    pg.click('a[href="#/boards/rapid/all/mix"] >> text=Use all sections'); pg.wait_for_selector('#br-go')
    go(pg, '#/boards/rapid/y3/mix', '#br-go'); check('a scope with a section in the app has questions', not text(pg, '.bd-setup').startswith('0 '))
    go(pg, '#/boards/rapid/ch01-01/mix', '#br-go')
    pg.locator('.seg label', has_text=re.compile('^10$')).click(); pg.click('#br-go')
    for _ in range(10):
        pg.wait_for_selector('.bd-q')
        if pg.locator('[data-o]').count(): pg.locator('[data-o]').first.click(); pg.click('#b-next')
        else: pg.click('#b-reveal'); pg.click('[data-self="1"]')
    check('rapid fire reaches its end screen', bool(re.match(r'\d+ / 10$', text(pg, 'main h1'))), text(pg, 'main h1'))
    check('rapid fire is kept in the history', pg.evaluate("JSON.parse(localStorage.getItem('k2:v1:boardsHistory'))[0].n") == 10)
    go(pg, '#/boards/team/all', '#bt-go'); pg.locator('.seg label', has_text=re.compile('^10$')).click(); pg.click('#bt-go')
    for _ in range(10): pg.click('#tt-show'); pg.click('[data-team="0"]')
    check('team round reaches its end screen', text(pg, 'main h1') == 'Team A wins' and '10 questions' in text(pg), text(pg, 'main h1'))
    go(pg, '#/boards/weak'); check('weak spots ranks the practised section', pg.locator('.bd-weak li').count() >= 1)
    go(pg, '#/boards/peer', '#bpp'); pg.fill('#bpp', 'Dr. A\nDr. B'); pg.click('#bpp-save'); pg.wait_for_timeout(150)
    check('study group: one session a week, presenters rotate', pg.locator('[id^=sg]').count() == 156 and 'Dr. A' in text(pg, '#sg1') and 'Dr. B' in text(pg, '#sg2'))

    # 8. Backup
    with pg.expect_download() as d: pg.click('#bk-export')
    data = json.load(open(d.value.path()))['data']
    check('the backup has boardsPrefs', json.loads(data.get('boardsPrefs', '{}')).get('start') == Y1 and 'boardsPeople' in data, list(data))

    # 9. Old links, and the tour with and without setup
    pg.evaluate("location.hash = '#/bee/plan'"); pg.wait_for_function("location.hash === '#/boards'"); pg.wait_for_selector('#bd-week')
    pg.context.close()
    for pr, steps in ((prefs(Y1), 3), (None, 1)):
        pg = open_app('2027-01-01', pr, '#/how-to-use/boards'); pg.clock.run_for(300)
        pg.locator('[data-howto-start="boards"]').click(); seen, missing = 0, 0
        for _ in range(8):
            pg.clock.run_for(3500); cap = text(pg, '.hw-cap')
            if 'Step' not in cap: break
            seen += 1; missing += 'not showing right now' in cap
            pg.click('.hw-cap [data-hw="next"]')
        check(f'tour {"after" if pr else "before"} setup: {steps} steps, all found', seen == steps and not missing, (seen, missing))
        pg.click('.hw-cap [data-hw="end"]')
        check('the tour leaves the plan as it was', pg.evaluate('k => localStorage.getItem(k)', KEY) == (json.dumps(pr, separators=(',', ':')) if pr else None))
        pg.context.close()

    # 10. Phone width
    for start, routes in ((Y1, ['#/boards', '#/boards/setup', '#/boards/peer', '#/boards/plan'] + [f'#/boards/plan/y{y}' for y in (1, 2, 3)] + [f'#/boards/week/{g}' for g in (1, 13, 52, 110, 141, 155, 156)]), (Y3, ['#/boards'])):
        pg = open_app('2027-01-29', prefs(start), vw=(390, 844)); wide = []
        for r in routes:
            go(pg, r); pg.evaluate("document.querySelectorAll('main details').forEach(d => d.open = true)")
            if pg.evaluate('document.documentElement.scrollWidth > window.innerWidth'): wide.append(r)
        check(f'phone: no horizontal overflow from {start}', not wide, wide)
        if start == Y1:
            go(pg, '#/boards'); go(pg, '#/boards/plan', '.is-now'); pg.clock.run_for(500)
            top = pg.evaluate("document.querySelector('.bd-pw.is-now').getBoundingClientRect().top")
            check('the plan opens at the current week', 40 < top < 300 and pg.locator('.bd-pw.is-now').get_attribute('data-week') == '5', top)
        pg.context.close()
    b.close()
R.finish('e2e_boards')
