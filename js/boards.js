/* Boards Prep (#/boards): a three-year study plan over the whole Comprehensive Textbook, for every resident of a
   three-year residency. Clinical chapters come first, every quarter ends in a review week, every year in a mock exam.
   app.js calls KS.boardsModule(api) once the data has loaded. The book and the order of study are in data/boards.js.
   Everything stays in this browser.
   Storage (app store):
   - boardsPrefs { start: 'YYYY-MM-DD', exam: 'YYYY-MM-DD' | null, done: {unitNum: ISO date}, moved: {chapterN: yearIndex},
       replan: {yearIndex: weekInYear}, kept: {yearIndex: {unitNum: [weeks in year]}} }. kept is written with replan: the places
       of the units that were already ticked when Catch up was pressed, so ticking later units does not reshuffle the plan.
   - boardsStats {entryId: {n, ok}} (rapid-fire and team answers), boardsHistory [rounds], boardsRapidPrefs, boardsTeam (game in
       progress), boardsTeamNames, boardsPeople [names], boardsSess {week 1-156: ts}.
   A "unit" is a numbered section of the book (or a whole chapter without sections). An "entry" is a section in this app
   (KS.manifest): entry 1.2a and 1.2b both belong to unit 1.2. */
(function () {
  'use strict';
  var KS = window.KS = window.KS || {};
  KS.boardsModule = function (A) {
    var esc = A.esc, fmt = A.fmt, store = A.store, plural = A.plural;
    var ID_DECKS = ['diagnosis', 'pharm', 'foundations'];
    var YEARS = ['First year', 'Second year', 'Third year'], WEEKS = 156, WORDS_PER_PAGE = 500;

    /* ---------- dates: days are counted from calendar dates, so clock changes cannot shift a week ---------- */
    function pad(n) { return ('0' + n).slice(-2); }
    function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function dayNum(s) {
      var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(s || '')); if (!m) return null;
      var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? d.getTime() / 864e5 : null;
    }
    function todayNum() { return dayNum(iso(new Date())); }
    function fmtD(n, o) { var d = new Date(n * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()).toLocaleDateString(undefined, o || { month: 'short', day: 'numeric' }); }
    function longD(n) { return fmtD(n, { month: 'long', day: 'numeric', year: 'numeric' }); }
    function daysWord(n) { return n === 1 ? 'day' : 'days'; }

    /* ---------- the book ---------- */
    var BOOK = {}, UNITS = {}, ORDER = [], HOME_YEAR = {};
    KS.boards.book.forEach(function (c) {
      var ch = BOOK[c.n] = { n: c.n, title: c.title, units: [] };
      c.sections.forEach(function (s) { ch.units.push(UNITS[s[0]] = { num: s[0], title: s[1], words: s[2], ch: ch, whole: s[0] === String(c.n) }); });
    });
    KS.boards.years.forEach(function (list, y) { list.forEach(function (n) { ORDER.push(n); HOME_YEAR[n] = y; }); });
    function unitLabel(u) { return (u.whole ? 'Chapter ' : 'Section ') + u.num; }

    /* ---------- sections in the app ---------- */
    function entries() { return A.allChapters(); }
    function unitNumOf(c) { return String(c.number).replace(/[a-z]$/, ''); }
    function entriesOf(u) { return entries().filter(function (c) { return unitNumOf(c) === u.num; }); }
    function entryLabel(c) { return (/\./.test(c.number) ? 'Section ' : 'Chapter ') + c.number; }
    function entryLink(c) { return '<a href="#/c/' + c.id + '/guide">' + esc(entryLabel(c)) + '</a> ' + esc(c.short || c.title); }

    /* ---------- saved choices ---------- */
    function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
    function prefs() {
      var p = obj(store.get('boardsPrefs', null));
      if (dayNum(p.start) == null) return null;
      return { start: p.start, exam: dayNum(p.exam) == null ? null : p.exam, done: obj(p.done), moved: obj(p.moved), replan: obj(p.replan), kept: obj(p.kept) };
    }
    function save(p) { store.set('boardsPrefs', p); }
    function stats() { return obj(store.get('boardsStats', {})); }
    function bump(id, ok) { var s = stats(), r = s[id] || { n: 0, ok: 0 }; r.n++; if (ok) r.ok++; s[id] = r; store.set('boardsStats', s); }
    function history() { var h = store.get('boardsHistory', []); return Array.isArray(h) ? h : []; }

    /* ---------- calendar ---------- */
    function kindOf(y, w) {
      if (y < 2) return w === 52 ? 'mock' : w % 13 === 0 ? 'review' : 'study';
      return w === 52 ? 'buffer' : w === 51 ? 'mock' : w > 36 ? 'final' : w % 13 === 0 ? 'review' : 'study';
    }
    function finalYear(w) { return w <= 41 ? 0 : w <= 46 ? 1 : 2; }   // third-year weeks 37-50: which year's chapters are reviewed
    function weekInfo(g) { var y = Math.ceil(g / 52) - 1, w = (g - 1) % 52 + 1; return { g: g, y: y, w: w, q: Math.ceil(w / 13), kind: kindOf(y, w) }; }
    function weekStart(p, g) { return dayNum(p.start) + (g - 1) * 7; }
    function weekDates(p, g) { var a = weekStart(p, g); return fmtD(a) + ' – ' + fmtD(a + 6); }
    function now(p) {
      var g = Math.floor((todayNum() - dayNum(p.start)) / 7) + 1, c = weekInfo(Math.max(1, Math.min(WEEKS, g)));
      c.state = g < 1 ? 'before' : g > WEEKS ? 'after' : 'in';
      return c;
    }
    function whereLine(c) { return 'Week ' + c.g + ' of ' + WEEKS + ' · ' + YEARS[c.y] + ', quarter ' + c.q; }
    var STUDY = YEARS.map(function (_, y) { var out = []; for (var w = 1; w <= 52; w++) if (kindOf(y, w) === 'study') out.push(w); return out; });

    /* ---------- schedule ---------- */
    function yearChapters(p, y) {
      var to = function (n) { var m = p && p.moved[n]; return m === 0 || m === 1 || m === 2 ? m : HOME_YEAR[n]; };
      return ORDER.filter(function (n) { return HOME_YEAR[n] === y && to(n) === y; }).concat(ORDER.filter(function (n) { return HOME_YEAR[n] !== y && to(n) === y; }));
    }
    function wordsOf(units) { return units.reduce(function (t, u) { return t + u.words; }, 0); }
    /* Units laid end to end over the weeks in proportion to words. Returns { unitNum: { weeks: [...], words: [...] } }. */
    function spread(units, weeks) {
      var T = wordsOf(units), N = weeks.length, a = 0, out = {};
      units.forEach(function (u) {
        var b = a + u.words, i0 = Math.floor(a * N / T), i1 = Math.floor((b - 1) * N / T), r = { weeks: [], words: [] };
        for (var i = i0; i <= i1; i++) { r.weeks.push(weeks[i]); r.words.push(Math.min(b, (i + 1) * T / N) - Math.max(a, i * T / N)); }
        out[u.num] = r; a = b;
      });
      return out;
    }
    function layYear(p, y) {
      var units = [], at, byWeek = {}, load = {}, r = p ? +p.replan[y] : 0, left = r ? STUDY[y].filter(function (w) { return w >= r; }) : [];
      yearChapters(p, y).forEach(function (n) { units = units.concat(BOOK[n].units); });
      at = spread(units, STUDY[y]);
      if (left.length) {   // Catch up: what was ticked keeps its place, the rest goes over the weeks that are left
        var kept = p.kept[y] ? obj(p.kept[y]) : null, from = weekStart(p, y * 52 + r), rest = [];
        units.forEach(function (u) {
          var d = p.done[u.num], k = kept && kept[u.num];
          if (d && Array.isArray(k) && k.length) at[u.num] = { weeks: k, words: k.map(function () { return u.words / k.length; }) };
          else if (!(d && !kept && dayNum(d) < from)) rest.push(u);
        });
        var again = spread(rest, left);
        Object.keys(again).forEach(function (n) { at[n] = again[n]; });
      }
      units.forEach(function (u) {
        at[u.num].weeks.forEach(function (w, i) {
          (byWeek[w] = byWeek[w] || []).push({ u: u, part: i + 1, of: at[u.num].weeks.length });
          load[w] = (load[w] || 0) + at[u.num].words[i];
        });
      });
      return { units: units, at: at, byWeek: byWeek, load: load };
    }
    /* The whole plan: three years, plus the units each final-review week goes back to. */
    function plan(p) {
      var P = [0, 1, 2].map(function (y) { return layYear(p, y); }), back = {};
      [[37, 41], [42, 46], [47, 50]].forEach(function (span, y) {
        var ws = []; for (var w = span[0]; w <= span[1]; w++) ws.push(w);
        var at = spread(P[y].units, ws);
        P[y].units.forEach(function (u) { at[u.num].weeks.forEach(function (w) { (back[w] = back[w] || []).push(u); }); });
      });
      P.back = back;
      return P;
    }
    function quarterUnits(P, y, q) {
      var out = [], add = function (u) { if (out.indexOf(u) < 0) out.push(u); };
      for (var w = (q - 1) * 13 + 1; w <= q * 13; w++) {
        (P[y].byWeek[w] || []).forEach(function (x) { add(x.u); });
        if (kindOf(y, w) === 'final') (P.back[w] || []).forEach(add);
      }
      return out;
    }
    function allUnits(P) { return P[0].units.concat(P[1].units, P[2].units); }
    /* The units a week is about: its own sections, the quarter in a review week, the year in a mock exam week. */
    function weekUnits(P, c) {
      if (c.kind === 'study') return (P[c.y].byWeek[c.w] || []).map(function (x) { return x.u; });
      if (c.kind === 'final') return P.back[c.w] || [];
      if (c.kind === 'review') return quarterUnits(P, c.y, c.q);
      return c.kind === 'mock' && c.y < 2 ? P[c.y].units : allUnits(P);
    }
    function pages(words) { return 'About ' + Math.max(5, Math.round(words / WORDS_PER_PAGE / 5) * 5) + ' textbook pages'; }

    /* ---------- scopes: w<1-156>, q<year>-<quarter>, y<year>, all, or one section in the app by its id ---------- */
    function scopeUnits(scope) {   // null: the scope is not a part of the plan
      var m;
      if ((m = /^w(\d{1,3})$/.exec(scope)) && +m[1] >= 1 && +m[1] <= WEEKS) return weekUnits(plan(prefs()), weekInfo(+m[1]));
      if ((m = /^q([1-3])-([1-4])$/.exec(scope))) return quarterUnits(plan(prefs()), m[1] - 1, +m[2]);
      if ((m = /^y([1-3])$/.exec(scope))) return plan(prefs())[m[1] - 1].units;
      return null;
    }
    function scopeEntries(scope) {   // null: no such scope
      if (scope === 'all') return entries();
      var us = scopeUnits(scope);
      if (us) { var ids = {}; us.forEach(function (u) { ids[u.num] = 1; }); return entries().filter(function (c) { return ids[unitNumOf(c)]; }); }
      var c = A.chapter(scope); return c ? [c] : null;
    }
    function scopeLabel(scope) {
      var m;
      if (scope === 'all') return 'Everything in the app';
      if ((m = /^w(\d+)$/.exec(scope))) return 'Week ' + m[1];
      if ((m = /^q(\d)-(\d)$/.exec(scope))) return YEARS[m[1] - 1] + ', quarter ' + m[2];
      if ((m = /^y(\d)$/.exec(scope))) return YEARS[m[1] - 1];
      var c = A.chapter(scope); return c ? entryLabel(c) + ': ' + (c.short || c.title) : scope;
    }
    function pool(scope, mode) {
      var C = A.cards(), ids = {}, out = [];
      (scopeEntries(scope) || []).forEach(function (c) { ids[c.id] = 1; });
      Object.keys(C).forEach(function (k) {
        var r = C[k]; if (!ids[r.ch.id]) return;
        if (r.deck.key === 'cases' && mode !== 'id') out.push(k);
        else if (ID_DECKS.indexOf(r.deck.key) >= 0 && mode !== 'mc') out.push(k);
      });
      return out;
    }
    function qOf(k) { var r = A.cards()[k]; return r ? { k: k, r: r, mc: r.deck.key === 'cases' } : null; }

    /* ---------- timer shared by rapid fire and team rounds ---------- */
    var TIMER = null;
    function stopTimer() { if (TIMER) { clearInterval(TIMER.h); TIMER = null; } }
    function startTimer(secs, onTick, onEnd) {
      stopTimer();
      var t0 = Date.now();
      TIMER = { h: setInterval(function () {
        var left = secs - (Date.now() - t0) / 1000;
        onTick(Math.max(0, left), secs);
        if (left <= 0) { stopTimer(); onEnd(); }
      }, 200) };
      onTick(secs, secs);
    }
    function timerBar(id) { return '<div class="bd-timer" aria-hidden="true"><span id="' + id + '"></span></div><p class="bd-clock" id="' + id + '-t" aria-live="off"></p>'; }
    function paintTimer(id, left, secs) {
      var b = document.getElementById(id), t = document.getElementById(id + '-t');
      if (b) { b.style.width = (100 * left / secs) + '%'; b.classList.toggle('is-low', left <= 5); }
      if (t) t.textContent = Math.ceil(left) + ' s';
    }

    /* ---------- page frame ---------- */
    /* LIVE: parts of the page that are drawn again after a tick, so the page itself stays where it is. */
    var LIVE = {};
    function live(key, fn) { LIVE[key] = fn; return '<div data-live="' + key + '">' + fn() + '</div>'; }
    function liveSpan(key, fn) { LIVE[key] = fn; return '<span data-live="' + key + '">' + fn() + '</span>'; }
    function repaintLive() {
      A.main().querySelectorAll('[data-live]').forEach(function (el) { var f = LIVE[el.getAttribute('data-live')]; if (f) el.innerHTML = f(); });
    }
    function page(key, title, lead, body, crumb, opts) {
      A.setView('boards:' + key, '<div class="wrap page bd">' + '<header class="page__head"><p class="crumb">' + (crumb || '<a href="#/boards">Boards Prep</a>') + '</p><h1>' + esc(title) + '</h1>' + (lead ? '<p>' + lead + '</p>' : '') + '</header>' + body + '</div>', null, opts);
      document.title = title + ' — Kaplan Comprehensive';
      A.setCleanup(stopTimer);
      var box = A.main().querySelector('.bd');
      box.addEventListener('change', onChange);
      box.addEventListener('click', onClick);
    }
    function onChange(e) {
      var n = e.target.getAttribute('data-tick'), c = e.target.getAttribute('data-move'), p = prefs();
      if (!p) return;
      if (n) {
        if (e.target.checked) p.done[n] = iso(new Date()); else delete p.done[n];
        save(p);
        A.main().querySelectorAll('[data-tick="' + n + '"]').forEach(function (b) { b.checked = e.target.checked; b.closest('li').classList.toggle('is-done', b.checked); });
        repaintLive();
      } else if (c) {
        var to = +e.target.value;
        if (to === HOME_YEAR[c]) delete p.moved[c]; else p.moved[c] = to;
        save(p); again();
        A.toast('Chapter ' + esc(c) + ' is now in ' + YEARS[to]);
      }
    }
    function onClick(e) {
      var b = e.target.closest('[data-do]'), p = prefs(); if (!b || !p) return;
      var what = b.getAttribute('data-do'), c = now(p);
      if (what === 'catchup') {
        var L = plan(p)[c.y], keep = {};
        L.units.forEach(function (u) { if (p.done[u.num]) keep[u.num] = L.at[u.num].weeks; });
        p.replan[c.y] = c.w; p.kept[c.y] = keep; save(p); again();
        A.toast('The unticked sections are spread over the weeks that are left');
      } else if (what === 'undo-catchup') {
        delete p.replan[c.y]; delete p.kept[c.y]; save(p); again(); A.toast('Back to the original weeks');
      } else if (what === 'reset-order') {
        if (!window.confirm('Put every moved chapter back in its original year? Your ticks are kept.')) return;
        p.moved = {}; save(p); again(); A.toast('Original order restored');
      } else if (what === 'mock') startMock(b.getAttribute('data-scope'));
    }
    /* Draw the current page again in place: same scroll position, same quarters open. */
    function again() {
      var open = {}, m = A.main(), y = window.scrollY;
      m.querySelectorAll('details[data-q]').forEach(function (d) { open[d.getAttribute('data-q')] = d.open; });
      route(PARTS, true);
      m.querySelectorAll('details[data-q]').forEach(function (d) { var k = d.getAttribute('data-q'); if (open[k] != null) d.open = open[k]; });
      window.scrollTo(0, y);
    }

    /* ---------- shared pieces ---------- */
    function meter(v, n) { return '<div class="bd-meter" aria-hidden="true"><span style="width:' + (n ? Math.round(1000 * v / n) / 10 : 0) + '%"></span></div>'; }
    function pctOf(v, n) { var x = n ? 100 * v / n : 0; return x > 0 && x < 1 ? 'under 1%' : (x < 100 ? Math.min(99, Math.round(x)) : 100) + '%'; }
    function doneOf(units) { var d = (prefs() || { done: {} }).done; return units.filter(function (u) { return d[u.num]; }); }
    function bars(units) {
      var d = doneOf(units), w = wordsOf(d), W = wordsOf(units);
      return meter(d.length, units.length) + '<p class="bd-sub" data-p="sections">' + d.length + ' of ' + units.length + ' sections (' + pctOf(d.length, units.length) + ')</p>' +
        meter(w, W) + '<p class="bd-sub" data-p="pages">About ' + Math.round(w / WORDS_PER_PAGE) + ' of ' + Math.round(W / WORDS_PER_PAGE) + ' pages (' + pctOf(w, W) + ')</p>';
    }
    function progressHTML() {
      var p = prefs(), P = plan(p), c = now(p);
      return '<div class="bd-prog2"><section data-prog="year"><h2>' + (c.state === 'in' ? 'This year' : YEARS[c.y]) + '</h2>' + bars(P[c.y].units) + '</section>' +
        '<section data-prog="all"><h2>Whole plan</h2>' + bars(allUnits(P)) + '</section></div>';
    }
    function unitRow(u, part, of) {
      var d = prefs().done[u.num], S = stats(), es = entriesOf(u);
      return '<li class="bd-unit' + (d ? ' is-done' : '') + '" data-unit="' + esc(u.num) + '"><label><input type="checkbox" data-tick="' + esc(u.num) + '"' + (d ? ' checked' : '') + '><span><b>' + esc(u.num) + '</b> ' + esc(u.title) +
        (of > 1 ? ' <span class="muted">(part ' + part + ' of ' + of + ')</span>' : '') + '</span></label>' +
        (es.length ? es.map(function (c) {
          var t = A.tally(c), r = S[c.id];
          return '<p class="bd-links"><a href="#/c/' + c.id + '/guide">Study guide ' + esc(c.number) + '</a> · <a href="#/c/' + c.id + '/high-yield">High yield</a> · <a href="#/boards/rapid/' + c.id + '/mix">Quiz</a> <span class="bd-tag">· ' +
            plural(t.total, 'card') + ', ' + t.mastered + ' mastered' + (r && r.n ? ' · rapid fire ' + Math.round(100 * r.ok / r.n) + '%' : '') + '</span></p>';
        }).join('') : '<p class="bd-links">Read in the book: ' + unitLabel(u) + ' <span class="bd-tag">(not in the app yet)</span></p>') + '</li>';
    }
    function unitList(units) { return units.length ? '<ul class="bd-plist">' + units.map(function (u) { return unitRow(u); }).join('') + '</ul>' : ''; }
    /* A study week: its sections under their chapter headings. moves: show the "Move to" choice on each heading. */
    function studyList(P, c, moves) {
      var xs = P[c.y].byWeek[c.w] || [], out = '', last = null;
      if (!xs.length) return '<p class="muted">Nothing is left for this week. Use it to catch your breath or to review.</p>';
      xs.forEach(function (x) {
        var ch = x.u.ch;
        if (ch !== last) {
          out += (last ? '</ul>' : '') + '<div class="bd-ch"><h3>Chapter ' + ch.n + ': ' + esc(ch.title) + '</h3>' + (moves ? '<label class="bd-move">Move to <select data-move="' + ch.n + '" aria-label="Move chapter ' + ch.n + ' to">' +
            YEARS.map(function (n, y) { return '<option value="' + y + '"' + (y === c.y ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' : '') + '</div><ul class="bd-plist">';
          last = ch;
        }
        out += unitRow(x.u, x.part, x.of);
      });
      return out + '</ul>';
    }
    function weekLoad(P, c) { return c.kind === 'study' && P[c.y].load[c.w] ? pages(P[c.y].load[c.w]) : ''; }
    function weekDone(c) { return function () { var us = weekUnits(plan(prefs()), c); return us.length ? doneOf(us).length + ' of ' + us.length + ' sections done' : ''; }; }
    function weekTitle(c) {
      if (c.kind === 'study') return 'Study week';
      if (c.kind === 'review') return 'Review week';
      if (c.kind === 'final') return 'Final review: ' + YEARS[finalYear(c.w)].toLowerCase().replace(' ', '-') + ' chapters';
      if (c.kind === 'mock') return c.y === 2 ? 'Final mock exam' : 'Year-end mock exam';
      return 'Buffer week';
    }
    function weekAsks(c) {
      if (c.kind === 'review') return 'No new reading. Go back over the sections of this quarter, starting with the ones you have not ticked.';
      if (c.kind === 'final') return 'No new reading. Go back over your ' + YEARS[finalYear(c.w)].toLowerCase().replace(' ', '-') + ' chapters, a part of them each week.';
      if (c.kind === 'mock') return c.y === 2 ? 'Sit one timed exam over everything you have studied, under board conditions. Then read the explanation of every question you missed.' :
        'Sit one timed exam over this year’s chapters, without notes. The aim is to find what to go back to, not to pass. Then read the explanation of every question you missed.';
      return c.kind === 'buffer' ? 'Nothing new. Finish what is still unticked, clear your weak spots and rest before the boards.' : '';
    }
    function link(href, text, solid) { return '<a class="btn btn--small' + (solid ? ' btn--solid' : '') + '" href="' + href + '">' + text + '</a> '; }
    function weekScope(c) { return c.kind === 'review' ? 'q' + (c.y + 1) + '-' + c.q : 'w' + c.g; }
    function weekActions(c) {
      if (c.kind === 'mock') return '<p class="bd-acts">' + link('#/mistakes', 'Mistakes') + link('#/boards/weak', 'Weak spots') + '</p>';
      if (c.kind === 'buffer') return '<p class="bd-acts">' + link('#/boards/weak', 'Weak spots', 1) + link('#/review', 'Daily review') + link('#/boards/rapid/all/mix', 'Rapid fire') + '</p>';
      var s = weekScope(c);
      if (c.kind === 'study') return '<p class="bd-acts">' + link('#/boards/rapid/' + s + '/mix', 'Rapid fire') + link('#/boards/team/' + s, 'Team round') + '</p>';
      return '<p class="bd-acts">' + link('#/review', 'Daily review', 1) + link('#/boards/weak', 'Weak spots') + link('#/boards/rapid/' + s + '/mix', c.kind === 'review' ? 'Rapid fire on this quarter' : 'Rapid fire') + link('#/boards/team/' + s, 'Team round') + '</p>';
    }

    /* ---------- mock exam: the app's board-style exam with the chapters already chosen ---------- */
    var MOCK_MIN = 10;
    function caseCount(scope) { return pool(scope, 'mc').length; }
    function startMock(scope) {
      var n = caseCount(scope), old = obj(store.get('examPrefs', {}));
      store.set('examPrefs', { chapters: scopeEntries(scope).map(function (c) { return c.id; }), count: n >= 40 ? 40 : n >= 20 ? 20 : n >= 10 ? 10 : 0, timed: true, conf: old.conf });
      location.hash = '#/exam';
    }
    function mockHTML(c) {
      var y = 'y' + (c.y + 1), n = caseCount(y), all = caseCount('all'), yr = YEARS[c.y].toLowerCase();
      function btn(scope, text, solid) { return '<button class="btn' + (solid ? ' btn--solid' : '') + '" type="button" data-do="mock" data-scope="' + scope + '">' + text + '</button> '; }
      if (!all) return '<p>There are no clinical cases in the app yet, so there is no mock exam to open.</p>';
      var few = n < MOCK_MIN ? '<p>' + (n ? 'Only ' + plural(n, 'clinical case') : 'No clinical cases') + ' from the ' + yr.replace(' ', '-') + ' chapters ' + (n === 1 ? 'is' : 'are') + ' in the app so far, too few for a mock exam. Take the exam over every section in the app instead (' + plural(all, 'case') + ').</p>' : '';
      if (few) return few + '<p class="bd-acts">' + btn('all', 'Open the exam over all sections', 1) + '</p>';
      return '<p class="bd-acts">' + (c.y === 2 ? btn('all', 'Open the final mock exam', 1) + btn(y, 'Third-year chapters only') : btn(y, 'Open the mock exam', 1)) + '</p>' +
        '<p class="bd-sub">' + (c.y === 2 ? plural(all, 'clinical case') + ' from all three years' : plural(n, 'clinical case') + ' from this year’s chapters') + ' in the app. The chapters are already chosen; you can still change the length and the timing.</p>';
    }

    /* ---------- notices: behind, catch up, earlier years ---------- */
    function behindUnits(p, P, c) {
      return P[c.y].units.filter(function (u) { var w = P[c.y].at[u.num].weeks; return !p.done[u.num] && w[w.length - 1] < c.w; });
    }
    function noticeHTML() {
      var p = prefs(), P = plan(p), c = now(p), out = '';
      if (c.state !== 'in') return '';
      var n = behindUnits(p, P, c).length, left = STUDY[c.y].filter(function (w) { return w >= c.w; }).length;
      if (n) out += '<div class="bd-notice" id="bd-behind"><p><strong>You are behind by ' + plural(n, 'section') + '.</strong> ' + (left ? 'Catch up spreads what is not ticked over the study weeks left this year.' : 'No study weeks are left this year, so use the review time for them.') + '</p>' +
        (left ? '<button class="btn btn--small btn--solid" type="button" data-do="catchup">Catch up</button>' : '') + '</div>';
      if (p.replan[c.y]) out += '<div class="bd-notice bd-notice--ok" id="bd-caught"><p>Catch up is on: the sections that were not ticked were spread again from week ' + (c.y * 52 + +p.replan[c.y]) + '.</p><button class="btn btn--small" type="button" data-do="undo-catchup">Undo catch up</button></div>';
      for (var y = 0; y < c.y; y++) {
        var m = P[y].units.length - doneOf(P[y].units).length;
        if (m) out += '<p class="bd-sub">' + YEARS[y] + ': ' + plural(m, 'section') + ' not ticked. <a href="#/boards/plan/y' + (y + 1) + '">Open the ' + YEARS[y].toLowerCase() + ' plan</a></p>';
      }
      return out;
    }

    /* ---------- setup ---------- */
    function thisYear() { return new Date().getFullYear(); }
    function setupHTML() {
      var p = prefs(), y0 = thisYear(), pick = 0;
      if (p) { pick = 3; for (var i = 0; i < 3; i++) if (p.start === (y0 - i) + '-01-01') pick = i; }
      return '<div class="bd-setup bd-setup--card" id="bd-setup"><fieldset><legend>What year are you in?</legend><div class="seg">' + YEARS.concat('Other start date').map(function (n, i) {
          return '<label><input type="radio" name="bd-y" value="' + i + '"' + (i === pick ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<label class="bd-field" id="bd-start-row"' + (pick === 3 ? '' : ' hidden') + '>Residency start date<input type="date" id="bd-start" value="' + esc(p ? p.start : y0 + '-01-01') + '"></label>' +
        '<p class="muted" id="bd-starts" aria-live="polite"></p>' +
        '<label class="bd-field"><span>Board exam date <span class="muted">(optional, you can add it later)</span></span><input type="date" id="bd-exam" value="' + esc(p && p.exam || '') + '"></label>' +
        '<p class="bd-acts"><button class="btn btn--solid" type="button" id="bd-save">' + (p ? 'Save' : 'Start my plan') + '</button>' + (p ? ' <a class="btn" href="#/boards">Cancel</a>' : '') + '</p></div>';
    }
    function renderSetup() {
      var first = !prefs();
      page('setup', first ? 'Boards Prep' : 'Change my year or dates', first ? 'A three-year study plan over the whole Comprehensive Textbook, clinical chapters first. It works for every year of residency. Tell it where you are.' : 'Your ticks and your order of chapters are kept.',
        setupHTML(), first ? '<a href="#/">Home</a>' : '');
      var m = A.main(), from = m.querySelector('#bd-start'), exam = m.querySelector('#bd-exam');
      function chosen() { var v = +m.querySelector('input[name="bd-y"]:checked').value; return v === 3 ? from.value : (thisYear() - v) + '-01-01'; }
      function paint() {
        m.querySelector('#bd-start-row').hidden = m.querySelector('input[name="bd-y"]:checked').value !== '3';
        var d = dayNum(chosen());
        m.querySelector('#bd-starts').textContent = d == null ? 'Choose a start date.' : 'Your plan runs from ' + longD(d) + ' to ' + longD(d + WEEKS * 7 - 1) + '.';
      }
      m.querySelector('#bd-setup').addEventListener('change', paint); paint();
      m.querySelector('#bd-save').addEventListener('click', function () {
        var s = chosen(), x = exam.value || null, p = prefs() || { done: {}, moved: {}, replan: {}, kept: {} };
        if (dayNum(s) == null) { A.toast('Choose a start date'); return; }
        if (x && (dayNum(x) == null || dayNum(x) < dayNum(s))) { A.toast('The exam date is before your residency starts'); return; }
        if (p.start !== s) { p.replan = {}; p.kept = {}; }   // those weeks were counted from the old start date
        p.start = s; p.exam = x; save(p);
        if (PARTS[1] === 'setup') location.hash = '#/boards'; else { route(PARTS); window.scrollTo(0, 0); }
      });
    }

    /* ---------- dashboard ---------- */
    function countdown(p) {
      var t = todayNum(), x = dayNum(p.exam), end = dayNum(p.start) + WEEKS * 7;
      if (x != null && x === t) return '<strong>Today</strong> is your exam';
      if (x != null && x > t) return '<strong>' + (x - t) + '</strong> ' + daysWord(x - t) + ' to your exam';
      if (end > t) return '<strong>' + (end - t) + '</strong> ' + daysWord(end - t) + ' to the end of residency';
      return 'Your three years ended on ' + longD(end - 1);
    }
    function weekCard(P, c) {
      var us = weekUnits(P, c);
      return '<section class="bd-now" id="bd-week"><p class="eyebrow">This week</p><h2>' + weekTitle(c) + ' <span class="muted">' + esc(weekDates(prefs(), c.g)) + '</span></h2>' +
        (c.kind === 'study' ? '<p class="bd-sub">' + (weekLoad(P, c) ? weekLoad(P, c) + ' · ' : '') + liveSpan('wk', weekDone(c)) + '</p>' + studyList(P, c) :
          '<p>' + weekAsks(c) + '</p>' + (c.kind === 'mock' ? mockHTML(c) : c.kind === 'buffer' ? '' : '<p class="bd-sub">' + liveSpan('wk', weekDone(c)) + '</p>')) +
        weekActions(c) + '<p class="bd-acts"><a href="#/boards/week/' + c.g + '">' + (c.kind === 'review' || c.kind === 'final' ? 'Open the list for this week' : 'Open this week') + '</a></p></section>';
    }
    function renderHub() {
      var p = prefs(), P = plan(p), c = now(p), h = history()[0];
      var hero = '<div class="bd-hero"><p class="bd-where">' + (c.state === 'before' ? 'Your plan starts on ' + longD(dayNum(p.start)) : c.state === 'after' ? 'All ' + WEEKS + ' weeks are finished' : whereLine(c)) + '</p><p class="bd-days">' + countdown(p) + '</p></div>';
      function tile(href, name, meta) { return '<a class="tool" href="' + href + '"><span class="tool__name">' + name + '</span><span class="tool__meta">' + meta + '</span></a>'; }
      page('hub', 'Boards Prep', 'Three years, the whole Comprehensive Textbook, clinical chapters first. Tick a section when you have studied it.',
        hero + live('notice', noticeHTML) +
        (c.state === 'in' ? weekCard(P, c) : c.state === 'after' ? '<section class="bd-now"><h2>The plan is finished</h2>' + live('total', function () { var a = allUnits(plan(prefs())); return '<p>You ticked ' + doneOf(a).length + ' of ' + a.length + ' sections. The plan, rapid fire and team rounds stay open for review.</p>'; }) + '</section>' : '') +
        '<h2>Progress</h2>' + live('progress', progressHTML) +
        '<h2>Prepare</h2><div class="tools tools--3">' +
          tile('#/boards/plan', 'Plan', 'Every section of the book over 156 weeks; move chapters between years') +
          tile('#/boards/rapid/all/mix', 'Rapid fire', 'Timed rounds: multiple choice and identification' + (h ? '. Last round ' + h.ok + ' of ' + h.n : '')) +
          tile('#/boards/team/all', 'Team round', 'Pass the phone: teams, timer and scoreboard for batch reviews') +
          tile('#/boards/weak', 'Weak spots', 'The sections you miss most, from your rounds, exams and flashcards') +
          tile('#/boards/peer', 'Study group sessions', 'One session for each week of the plan: presenter rotation and a shared quiz link') +
          tile('#/boards/setup', 'Change my year or dates', 'Started ' + longD(dayNum(p.start)) + (p.exam ? ', exam ' + longD(dayNum(p.exam)) : ', no exam date yet')) +
        '</div>', '<a href="#/">Home</a>', KEEP);
    }

    /* ---------- plan ---------- */
    function weekHead(p, c, cur, done) {
      return '<h2><a href="#/boards/week/' + c.g + '">Week ' + c.g + '</a> <span class="muted">' + esc(weekDates(p, c.g)) + '</span>' + (cur ? ' <span class="badge">This week</span>' : '') + '</h2>' + (done || '');
    }
    function quarters(y, isOpen, title, inner) {
      return [1, 2, 3, 4].map(function (q) {
        var ws = []; for (var w = (q - 1) * 13 + 1; w <= q * 13; w++) ws.push(weekInfo(y * 52 + w));
        return '<details class="bd-qtr" data-q="' + y + '-' + q + '"' + (isOpen(q) ? ' open' : '') + '><summary><span>' + title(q) + '</span> <span class="muted">weeks ' + ws[0].g + ' to ' + ws[12].g + '</span></summary>' + ws.map(inner).join('') + '</details>';
      }).join('');
    }
    function renderPlan(tab, redraw) {
      var p = prefs(), P = plan(p), c = now(p), m = /^y([1-3])$/.exec(tab || ''), y = m ? m[1] - 1 : c.y, here = c.state === 'in' && y === c.y;
      if (tab && !m) return A.renderMissing();
      var a = weekStart(p, y * 52 + 1), moved = Object.keys(p.moved).length;
      var body = '<nav class="bd-tabs" aria-label="Years of the plan">' + YEARS.map(function (n, i) { return '<a href="#/boards/plan/y' + (i + 1) + '"' + (i === y ? ' aria-current="page"' : '') + '>' + n + '</a>'; }).join('') + '</nav>' +
        '<p class="muted">' + longD(a) + ' to ' + longD(a + 363) + ' · ' + liveSpan('yr', function () { var us = plan(prefs())[y].units; return doneOf(us).length + ' of ' + us.length + ' sections done'; }) + '</p>' +
        live('notice', noticeHTML) +
        (moved ? '<p class="bd-acts"><span class="muted">' + plural(moved, 'chapter') + ' moved to another year.</span> <button class="btn btn--small" type="button" data-do="reset-order">Reset the order</button></p>' : '') +
        quarters(y, function (q) { return here ? q === c.q : q === 1; }, function (q) {
          return 'Quarter ' + q;
        }, function (k) {
          var cur = here && k.w === c.w, us = weekUnits(P, k);
          return '<section class="bd-pw' + (cur ? ' is-now' : '') + '" id="pw' + k.g + '" data-week="' + k.g + '" data-kind="' + k.kind + '">' + weekHead(p, k, cur) +
            (k.kind === 'study' ? '<p class="bd-sub">' + (us.length ? weekLoad(P, k) + ' · ' : '') + liveSpan('w' + k.g, weekDone(k)) + '</p>' + studyList(P, k, true) :
              '<p><strong>' + weekTitle(k) + '.</strong> ' + weekAsks(k) + '</p>' + (k.kind === 'final' ? '<p class="bd-sub">Chapters ' + us.map(function (u) { return u.ch.n; }).filter(function (n, i, l) { return l.indexOf(n) === i; }).join(', ') + '</p>' : '') +
              '<p class="bd-acts">' + link('#/boards/week/' + k.g, 'Open this week') + '</p>') + '</section>';
        });
      page('plan:' + y, 'Three-year plan', 'Every section of the textbook, sized by its length. Long sections run over several weeks; tick them once.', body, '', KEEP);
      if (here && !redraw) { var el = document.getElementById('pw' + c.g); if (el) requestAnimationFrame(function () { if (el.isConnected) el.scrollIntoView({ block: 'start' }); }); }
    }

    /* ---------- one week ---------- */
    function renderWeek(n) {
      var g = /^\d{1,3}$/.test(n || '') ? +n : 0, p = prefs();
      if (g < 1 || g > WEEKS) return A.renderMissing();
      var P = plan(p), c = weekInfo(g), t = now(p), cur = t.state === 'in' && t.g === g, us = weekUnits(P, c), d = p.done;
      function split(intro) {
        var todo = us.filter(function (u) { return !d[u.num]; }), ok = us.filter(function (u) { return d[u.num]; });
        return (todo.length ? '<h2>' + (ok.length ? 'Not ticked yet' : intro) + '</h2>' + unitList(todo) : '') + (ok.length ? '<h2>Already ticked</h2>' + unitList(ok) : '');
      }
      var count = '<p class="bd-sub">' + (weekLoad(P, c) ? weekLoad(P, c) + ' · ' : '') + liveSpan('wk', weekDone(c)) + '</p>';
      var body = '<p><strong>' + weekTitle(c) + '</strong>' + (cur ? ' <span class="badge" style="display:inline-block">This week</span>' : '') + '</p>' + (c.kind === 'study' ? '' : '<p>' + weekAsks(c) + '</p>') +
        (c.kind === 'study' ? count + studyList(P, c) + weekActions(c) :
          c.kind === 'review' ? count + weekActions(c) + split('Sections of this quarter') :
          c.kind === 'final' ? count + weekActions(c) + split('Sections to go back over') :
          c.kind === 'mock' ? mockHTML(c) + weekActions(c) :
          weekActions(c) + (doneOf(us).length < us.length ? '<h2>Still unticked</h2>' + unitList(us.filter(function (u) { return !d[u.num]; })) : '<p>Every section is ticked.</p>')) +
        '<nav class="bd-nav" aria-label="Weeks">' + (g > 1 ? '<a class="btn btn--small" href="#/boards/week/' + (g - 1) + '" rel="prev">Previous week</a>' : '<span></span>') +
          (g < WEEKS ? '<a class="btn btn--small" href="#/boards/week/' + (g + 1) + '" rel="next">Next week</a>' : '<span></span>') + '</nav>';
      page('week:' + g, 'Week ' + g + ' of ' + WEEKS, YEARS[c.y] + ', quarter ' + c.q + ' · ' + esc(weekDates(p, g)) + ', ' + fmtD(weekStart(p, g) + 6, { year: 'numeric' }), body,
        '<a href="#/boards">Boards Prep</a> · <a href="#/boards/plan/y' + (c.y + 1) + '">' + YEARS[c.y] + ' plan</a>', KEEP);
    }

    /* A part of the plan with nothing in the app yet (or no such part). Returns true when it has drawn the page. */
    function noEntries(scope, what, title) {
      var es = scopeEntries(scope);
      if (!es) { A.renderMissing(); return true; }
      if (es.length) return false;
      var any = scope !== 'all' && entries().length;
      page(what + ':' + scope, title + ': ' + scopeLabel(scope), '', '<div class="empty"><h2>No sections in the app yet</h2><p>' + (any ? 'None of the sections in this part of the plan are in the app yet. You can practise with every section that is.' : 'Questions open when the first section is added.') + '</p>' +
        (any ? '<p><a class="btn btn--solid" href="#/boards/' + what + '/all' + (what === 'rapid' ? '/mix' : '') + '">Use all sections in the app</a></p>' : '') + '</div>');
      return true;
    }

    /* ---------- rapid fire ---------- */
    var RUN = null;
    function renderRapidSetup(scope, mode) {
      if (['mix', 'mc', 'id'].indexOf(mode) < 0) mode = 'mix';
      var keys = pool(scope, mode), last = store.get('boardsRapidPrefs', null) || { n: 20, s: 30 };
      if (noEntries(scope, 'rapid', 'Rapid fire')) return;
      var body = '<div class="bd-setup"><fieldset><legend>Questions</legend><div class="seg">' + [['mix', 'Mixed'], ['mc', 'Multiple choice'], ['id', 'Identification']].map(function (o) {
          return '<label><input type="radio" name="bm" value="' + o[0] + '"' + (mode === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>How many</legend><div class="seg">' + [10, 20, 30, 50].map(function (n) { return '<label><input type="radio" name="bn" value="' + n + '"' + (last.n === n ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>Seconds per question</legend><div class="seg">' + [15, 30, 45, 60].map(function (n) { return '<label><input type="radio" name="bs" value="' + n + '"' + (last.s === n ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<p class="muted">' + plural(keys.length, 'question') + ' available. Multiple choice uses the clinical cases; identification shows a flashcard prompt: say the answer before the time runs out, then reveal and mark yourself honestly.</p>' +
        '<p><button class="btn btn--solid" type="button" id="br-go">Start</button></p></div>';
      page('rapid:' + scope, 'Rapid fire: ' + scopeLabel(scope), '', body);
      var m = A.main();
      m.querySelectorAll('input[name="bm"]').forEach(function (r) { r.addEventListener('change', function () { location.hash = '#/boards/rapid/' + scope + '/' + r.value; }); });
      m.querySelector('#br-go').addEventListener('click', function () {
        var md = m.querySelector('input[name="bm"]:checked').value, n = +m.querySelector('input[name="bn"]:checked').value, s = +m.querySelector('input[name="bs"]:checked').value;
        store.set('boardsRapidPrefs', { n: n, s: s });
        var ks = A.shuffle(pool(scope, md)).slice(0, n);
        if (!ks.length) { A.toast('No questions for that choice'); return; }
        RUN = { scope: scope, label: scopeLabel(scope), secs: s, items: ks.map(function (k) { var q = qOf(k); if (q.mc) q.order = A.shuffle(q.r.c.choices.map(function (_, i) { return i; })); return q; }), i: 0, ok: 0, state: 'ask', miss: [] };
        paintRun();
      });
    }
    function paintRun() {
      stopTimer();
      var m = A.main(), R = RUN;
      if (R.i >= R.items.length) {
        var h = history(); h.unshift({ t: Date.now(), label: R.label, n: R.items.length, ok: R.ok }); store.set('boardsHistory', h.slice(0, 30));
        var pctv = Math.round(100 * R.ok / R.items.length);
        m.innerHTML = '<div class="wrap page bd"><header class="page__head"><p class="crumb"><a href="#/boards">Boards Prep</a></p><h1>' + R.ok + ' / ' + R.items.length + '</h1><p>' + esc(R.label) + ' · ' + pctv + '%</p></header>' +
          '<p class="bd-acts"><a class="btn btn--solid" href="#/boards/rapid/' + esc(R.scope) + '/mix" id="br-again">Another round</a> <a class="btn" href="#/boards/weak">Weak spots</a> <a class="btn" href="#/boards">Boards Prep</a></p>' +
          (R.miss.length ? '<h2>To review</h2>' + R.miss.map(function (q) {
            var c = q.r.c;
            return '<div class="bd-rev"><p class="muted">' + esc(entryLabel(q.r.ch)) + '</p><p>' + fmt(c.q) + '</p><p><strong>Answer:</strong> ' + (q.mc ? fmt(c.choices[c.answer]) : fmt(c.a)) + '</p>' + (q.mc && c.why ? '<p class="muted">' + fmt(c.why) + '</p>' : '') + '<p><a href="#/c/' + q.r.ch.id + '/cards/' + q.r.deck.key + '">Open the ' + esc(q.r.deck.label || q.r.deck.key) + ' deck</a></p></div>';
          }).join('') : '<p>Perfect round.</p>') + '</div>';
        var again = m.querySelector('#br-again');
        if (again) again.addEventListener('click', function (e) { if (location.hash === again.getAttribute('href')) { e.preventDefault(); renderRapidSetup(R.scope, 'mix'); } });
        window.scrollTo(0, 0); return;
      }
      var q = R.items[R.i], c = q.r.c, shown = R.state !== 'ask';
      var html = '<div class="wrap page bd bd-run"><div class="bd-prog"><span>' + esc(R.label) + '</span><span>' + (R.i + 1) + ' / ' + R.items.length + ' · score ' + R.ok + '</span></div>' + timerBar('bt') +
        '<div class="bd-q"><p class="eyebrow">' + esc(entryLabel(q.r.ch)) + ' · ' + (q.mc ? 'Multiple choice' : 'Identification') + '</p><h2 tabindex="-1" id="bq">' + fmt(c.q) + '</h2>';
      if (q.mc) {
        html += '<div class="bd-opts">' + q.order.map(function (oi, k) {
          var cls = shown ? (oi === c.answer ? ' is-right' : oi === R.picked ? ' is-wrong' : '') : '';
          return '<button type="button" class="bd-opt' + cls + '" data-o="' + oi + '"' + (shown ? ' disabled' : '') + '><span class="bd-opt__k">' + 'ABCDE'.charAt(k) + '</span><span>' + fmt(c.choices[oi]) + '</span></button>';
        }).join('') + '</div>';
        if (shown) html += '<div class="bd-fb ' + (R.picked === c.answer ? 'is-ok' : 'is-no') + '"><strong>' + (R.picked === c.answer ? 'Correct' : R.picked == null ? 'Time’s up' : 'Not quite') + '</strong>' + (c.why ? '<p>' + fmt(c.why) + '</p>' : '') + '</div>';
      } else {
        html += shown ? '<div class="bd-ans"><p class="eyebrow">Answer</p><div>' + fmt(c.a) + '</div></div><p class="bd-acts"><button type="button" class="btn btn--solid" data-self="1">I got it</button> <button type="button" class="btn" data-self="0">I missed it</button></p>' :
          '<p><button type="button" class="btn btn--solid" id="b-reveal">Reveal the answer</button></p>';
      }
      if (q.mc && shown) html += '<p class="bd-acts"><button type="button" class="btn btn--solid" id="b-next">' + (R.i + 1 < R.items.length ? 'Next' : 'See results') + '</button></p>';
      html += '</div><p class="bd-quit"><a href="#/boards">End round</a></p></div>';
      m.innerHTML = html;
      var bq = m.querySelector('#bq'); if (bq && R.state === 'ask') bq.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      function finish(ok) { if (ok) R.ok++; else R.miss.push(q); bump(q.r.ch.id, ok); }
      if (R.state === 'ask') startTimer(R.secs, function (l, s) { paintTimer('bt', l, s); }, function () {
        if (q.mc) { R.picked = null; finish(false); R.state = 'shown'; paintRun(); } else { R.state = 'shown'; paintRun(); }
      });
      m.querySelectorAll('[data-o]').forEach(function (b) { b.addEventListener('click', function () { R.picked = +b.getAttribute('data-o'); finish(R.picked === c.answer); R.state = 'shown'; paintRun(); }); });
      var rv = m.querySelector('#b-reveal'); if (rv) rv.addEventListener('click', function () { R.state = 'shown'; paintRun(); });
      m.querySelectorAll('[data-self]').forEach(function (b) { b.addEventListener('click', function () { finish(b.getAttribute('data-self') === '1'); R.i++; R.state = 'ask'; R.picked = undefined; paintRun(); }); });
      var nx = m.querySelector('#b-next'); if (nx) { nx.focus({ preventScroll: true }); nx.addEventListener('click', function () { R.i++; R.state = 'ask'; R.picked = undefined; paintRun(); }); }
    }

    /* ---------- team round (pass the phone) ---------- */
    function renderTeamSetup(scope) {
      if (noEntries(scope, 'team', 'Team round')) return;
      var g = store.get('boardsTeam', null);
      var body = (g && g.i < g.qs.length ? '<div class="bd-now"><p>A team round is in progress (' + esc(g.label) + ', question ' + (g.i + 1) + ' of ' + g.qs.length + ').</p><p><button class="btn btn--solid" type="button" id="bt-resume">Resume</button></p></div>' : '') +
        '<div class="bd-setup"><label class="bd-field">Teams (one per line)<textarea id="bt-teams" rows="4">' + esc((store.get('boardsTeamNames', null) || ['Team A', 'Team B']).join('\n')) + '</textarea></label>' +
        '<fieldset><legend>Questions</legend><div class="seg">' + [['mix', 'Mixed'], ['mc', 'Multiple choice'], ['id', 'Identification']].map(function (o, i) { return '<label><input type="radio" name="tm" value="' + o[0] + '"' + (!i ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>Rounds</legend><div class="seg">' + [10, 20, 30].map(function (n, i) { return '<label><input type="radio" name="tn" value="' + n + '"' + (i === 1 ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>Seconds to answer</legend><div class="seg">' + [15, 30, 45].map(function (n, i) { return '<label><input type="radio" name="ts" value="' + n + '"' + (i === 1 ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<p class="muted">The host reads each question aloud (or shows the screen), the timer runs, then the host reveals the answer and taps the team that got it.</p>' +
        '<p><button class="btn btn--solid" type="button" id="bt-go">Start the team round</button></p></div>';
      page('team:' + scope, 'Team round: ' + scopeLabel(scope), '', body);
      var m = A.main(), rs = m.querySelector('#bt-resume');
      if (rs) rs.addEventListener('click', function () { paintTeam(); });
      m.querySelector('#bt-go').addEventListener('click', function () {
        var names = m.querySelector('#bt-teams').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 8);
        if (names.length < 2) { A.toast('Add at least two teams'); return; }
        store.set('boardsTeamNames', names);
        var md = m.querySelector('input[name="tm"]:checked').value, n = +m.querySelector('input[name="tn"]:checked').value, s = +m.querySelector('input[name="ts"]:checked').value;
        var ks = A.shuffle(pool(scope, md)).slice(0, n);
        store.set('boardsTeam', { label: scopeLabel(scope), scope: scope, secs: s, teams: names.map(function (x) { return { n: x, s: 0 }; }), qs: ks, i: 0, shown: false });
        paintTeam();
      });
    }
    function paintTeam() {
      stopTimer();
      var g = store.get('boardsTeam', null), m = A.main();
      if (!g) { location.hash = '#/boards'; return; }
      var board = '<div class="bd-board">' + g.teams.map(function (t, i) { return '<div><span>' + esc(t.n) + '</span><strong>' + t.s + '</strong></div>'; }).join('') + '</div>';
      if (g.i >= g.qs.length) {
        var rank = g.teams.slice().sort(function (a, b) { return b.s - a.s; });
        m.innerHTML = '<div class="wrap page bd"><header class="page__head"><p class="crumb"><a href="#/boards">Boards Prep</a></p><h1>' + esc(rank[0].s === (rank[1] || {}).s ? 'It’s a tie' : rank[0].n + ' wins') + '</h1><p>' + esc(g.label) + ' · ' + plural(g.qs.length, 'question') + '</p></header>' +
          '<ol class="bd-final">' + rank.map(function (t) { return '<li><span>' + esc(t.n) + '</span><strong>' + t.s + '</strong></li>'; }).join('') + '</ol>' +
          '<p class="bd-acts"><a class="btn btn--solid" href="#/boards/team/' + esc(g.scope) + '" id="bt-new">New team round</a> <a class="btn" href="#/boards">Boards Prep</a></p></div>';
        store.set('boardsTeam', null);
        var nb = m.querySelector('#bt-new'); if (nb) nb.addEventListener('click', function (e) { if (location.hash === nb.getAttribute('href')) { e.preventDefault(); renderTeamSetup(g.scope); } });
        return;
      }
      var q = qOf(g.qs[g.i]);
      if (!q) { g.i++; store.set('boardsTeam', g); return paintTeam(); }
      var c = q.r.c;
      var html = '<div class="wrap page bd bd-run bd-team"><div class="bd-prog"><span>' + esc(g.label) + '</span><span>Question ' + (g.i + 1) + ' / ' + g.qs.length + '</span></div>' + board + timerBar('tt') +
        '<div class="bd-q"><p class="eyebrow">' + esc(entryLabel(q.r.ch)) + ' · ' + (q.mc ? 'Multiple choice' : 'Identification') + '</p><h2 class="bd-big">' + fmt(c.q) + '</h2>' +
        (q.mc ? '<ol class="bd-teamopts" type="A">' + c.choices.map(function (ch, i) { return '<li' + (g.shown && i === c.answer ? ' class="is-right"' : '') + '>' + fmt(ch) + '</li>'; }).join('') + '</ol>' : '') +
        (g.shown ? '<div class="bd-ans"><p class="eyebrow">Answer</p><div>' + (q.mc ? fmt(c.choices[c.answer]) : fmt(c.a)) + '</div></div><p class="eyebrow">Who got it?</p><div class="bd-who">' + g.teams.map(function (t, i) { return '<button type="button" class="btn btn--solid" data-team="' + i + '">' + esc(t.n) + ' +1</button>'; }).join('') + '<button type="button" class="btn" data-team="-1">No one</button></div>' :
          '<p><button type="button" class="btn btn--solid" id="tt-show">Reveal the answer</button></p>') +
        '</div><p class="bd-quit"><button type="button" class="link-btn" id="tt-end">End the round now</button></p></div>';
      m.innerHTML = html; window.scrollTo(0, 0);
      if (!g.shown) startTimer(g.secs, function (l, s) { paintTimer('tt', l, s); }, function () { var t = document.getElementById('tt-t'); if (t) t.textContent = 'Time!'; });
      var sh = m.querySelector('#tt-show'); if (sh) sh.addEventListener('click', function () { g.shown = true; store.set('boardsTeam', g); paintTeam(); });
      m.querySelectorAll('[data-team]').forEach(function (b) { b.addEventListener('click', function () { var k = +b.getAttribute('data-team'); if (k >= 0) g.teams[k].s++; g.i++; g.shown = false; store.set('boardsTeam', g); paintTeam(); }); });
      m.querySelector('#tt-end').addEventListener('click', function () { if (!window.confirm('End the team round and show the scores?')) return; g.qs = g.qs.slice(0, g.i); store.set('boardsTeam', g); paintTeam(); });
    }

    /* ---------- weak spots ---------- */
    function renderWeak() {
      var W = A.weakData ? A.weakData().byCh : {}, S = stats(), rows = [], P = plan(prefs()), set = !!prefs();
      entries().forEach(function (c) {
        var a = W[c.id] || { n: 0, miss: 0 }, b = S[c.id] || { n: 0, ok: 0 }, n = a.n + b.n, miss = a.miss + (b.n - b.ok);
        rows.push({ c: c, n: n, miss: miss, rate: n ? miss / n : 0 });
      });
      function when(c) { var u = UNITS[unitNumOf(c)], g = 0; if (set && u) P.forEach(function (Y, y) { if (Y.at[u.num]) g = y * 52 + Y.at[u.num].weeks[0]; }); return g ? ' <span class="muted">· <a href="#/boards/week/' + g + '">Week ' + g + '</a></span>' : ''; }
      var tried = rows.filter(function (r) { return r.n >= 3; }).sort(function (x, y) { return y.rate - x.rate || y.n - x.n; });
      var untried = rows.filter(function (r) { return r.n < 3; });
      var body = '<p class="muted">Pooled from your rapid-fire and team rounds, exams and quizzes, and flashcard ratings (each Again counts as a miss). A section is ranked once it has 3 or more answers.</p>' +
        (tried.length ? '<ol class="bd-weak">' + tried.slice(0, 15).map(function (r) {
          var p = Math.round(100 * (1 - r.rate));
          return '<li><div>' + entryLink(r.c) + when(r.c) + '</div><div class="bd-meter bd-meter--' + (p < 60 ? 'bad' : p < 80 ? 'mid' : 'ok') + '" aria-hidden="true"><span style="width:' + p + '%"></span></div><p class="bd-sub">' + p + '% right · ' + plural(r.n, 'answer') + '</p>' +
            '<p class="bd-acts"><a class="btn btn--small btn--solid" href="#/boards/rapid/' + r.c.id + '/mix">Rapid fire</a> <button class="btn btn--small" type="button" data-drill="' + esc(r.c.id) + '">Drill clinical cases</button> <a class="btn btn--small" href="#/c/' + r.c.id + '/high-yield">High yield</a></p></li>';
        }).join('') + '</ol>' : '<div class="empty"><h2>Not enough answers yet</h2><p>Do a few rapid-fire rounds or exams first.</p><p><a class="btn btn--solid" href="#/boards/rapid/all/mix">Start a rapid-fire round</a></p></div>') +
        (untried.length ? '<h2>Not tried yet</h2><p class="muted">' + plural(untried.length, 'section') + ' with fewer than 3 answers: ' + untried.slice(0, 40).map(function (r) { return '<a href="#/boards/rapid/' + r.c.id + '/mix">' + esc(r.c.number) + '</a>'; }).join(', ') + (untried.length > 40 ? '…' : '') + '</p>' : '');
      page('weak', 'Weak spots', '', body);
      A.main().querySelectorAll('[data-drill]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-drill'), ks = A.shuffle(pool(id, 'mc')).slice(0, 20);
          if (!ks.length) { A.toast('No clinical cases in that section'); return; }
          A.startExam({ keys: ks, timed: false, kind: 'exam', chapters: [id] });
        });
      });
    }

    /* ---------- study group sessions: one for each week of the plan ---------- */
    function renderPeer() {
      var p = prefs(), P = plan(p), cur = now(p), saved = store.get('boardsPeople', null), names = Array.isArray(saved) ? saved : [], S = obj(store.get('boardsSess', {}));
      var byUnit = {};
      entries().forEach(function (c) { var n = unitNumOf(c); (byUnit[n] = byUnit[n] || []).push(c); });
      function session(c) {
        var es = [], us = weekUnits(P, c), on = cur.state === 'in' && cur.g === c.g, checks = [], keys = [];
        us.forEach(function (u) { es = es.concat(byUnit[u.num] || []); });
        es.forEach(function (e) {
          (e.cases || []).forEach(function (x) { keys.push(e.id + '/cases/' + x.id); });
          var L = e.learning && e.learning.checks; if (L) Object.keys(L).forEach(function (k) { (L[k] || []).forEach(function (x) { if (checks.length < 3) checks.push(x); }); });
        });
        var seed = 7919 * (c.g + 1), pick = keys.slice().sort(function (a, b) { return hash(a + seed) - hash(b + seed); }).slice(0, 10);   // the same questions for everyone in the batch
        var url = pick.length && A.quizLink ? A.quizLink(pick, false, 'Study group week ' + c.g, seed) : '';
        return '<section class="bd-pw' + (on ? ' is-now' : '') + '" id="sg' + c.g + '">' + weekHead(p, c, on) +
          '<p><strong>Presenter:</strong> ' + (names.length ? esc(names[(c.g - 1) % names.length]) : '<span class="muted">add names above</span>') + '</p>' +
          (c.kind === 'study' ? (us.length ? '<ul class="bd-chlist">' + us.map(function (u) { var b = byUnit[u.num]; return '<li>' + (b ? b.map(function (e) { return '<a href="#/c/' + e.id + '/guide">' + esc(entryLabel(e)) + '</a>'; }).join(', ') : unitLabel(u)) + ' ' + esc(u.title) + '</li>'; }).join('') + '</ul>' : '<p class="muted">No sections this week.</p>') :
            '<p>' + weekTitle(c) + (c.kind === 'mock' ? ': go over the questions most of you missed.' : c.kind === 'buffer' ? ': bring the topics you are least sure of.' : ': play a team round together.') + '</p>') +
          (checks.length && c.kind === 'study' ? '<details class="bd-det"><summary>Discussion questions</summary><ol>' + checks.map(function (x) { return '<li>' + fmt(x.q || x) + '</li>'; }).join('') + '</ol></details>' : '') +
          '<p class="bd-acts">' + (url ? '<a class="btn btn--small btn--solid" href="' + esc(url) + '">Group quiz (' + pick.length + ')</a> <button class="btn btn--small" type="button" data-copy="' + esc(url) + '">Copy quiz link</button> ' : '') +
          (c.kind === 'review' || c.kind === 'final' ? link('#/boards/team/' + weekScope(c), 'Team round') : '') +
          '<label class="bd-check"><input type="checkbox" data-sess="' + c.g + '"' + (S[c.g] ? ' checked' : '') + '> Session done</label></p></section>';
      }
      var body = '<p class="muted">One short session a week with your batch, following the plan. The presenter rotates. Weeks with sections in the app have a shared quiz link that everyone opens on their own phone.</p>' +
        '<label class="bd-field">Who presents (one name per line, saved on this device only)<textarea id="bpp" rows="4" placeholder="Dr. A&#10;Dr. B">' + esc(names.join('\n')) + '</textarea></label><p><button class="btn btn--small" type="button" id="bpp-save">Save names</button></p>' +
        YEARS.map(function (_, y) { return quarters(y, function (q) { return y === cur.y && q === cur.q; }, function (q) { return YEARS[y] + ', quarter ' + q; }, session); }).join('');
      page('peer', 'Study group sessions', '', body);
      var m = A.main();
      m.querySelector('#bpp-save').addEventListener('click', function () { store.set('boardsPeople', m.querySelector('#bpp').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 40)); renderPeer(); A.toast('Saved'); });
      m.querySelectorAll('[data-sess]').forEach(function (b) { b.addEventListener('change', function () { var s = obj(store.get('boardsSess', {})); if (b.checked) s[b.getAttribute('data-sess')] = Date.now(); else delete s[b.getAttribute('data-sess')]; store.set('boardsSess', s); }); });
      m.querySelectorAll('[data-copy]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = b.getAttribute('data-copy');
          (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { A.toast('Quiz link copied'); }).catch(function () { window.prompt('Copy this link:', t); });
        });
      });
    }
    function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

    /* ---------- routes ---------- */
    var PARTS = [], KEEP = null;   // the route on screen; KEEP is set while the same page is drawn again in place
    function route(p, redraw) {
      stopTimer(); PARTS = p; LIVE = {}; KEEP = redraw ? { keepScroll: true } : null;
      switch (p[1]) {   // these work before setup too
        case 'rapid': return renderRapidSetup(p[2] || 'all', p[3] || 'mix');
        case 'team': return renderTeamSetup(p[2] || 'all');
        case 'weak': return renderWeak();
      }
      if (['setup', 'plan', 'week', 'peer', undefined].indexOf(p[1]) < 0) return A.renderMissing();
      if (p[1] === 'setup' || !prefs()) return renderSetup();
      if (p[1] === 'plan') return renderPlan(p[2], redraw);
      if (p[1] === 'week') return renderWeek(p[2]);
      if (p[1] === 'peer') return renderPeer();
      renderHub();
    }
    /* Home shows one line, and only once the plan is set up. */
    function homeTile() {
      var p = prefs(); if (!p) return '';
      var c = now(p), d = c.kind === 'study' ? weekDone(c)() : weekTitle(c);
      return '<a class="duo__card bd-home" href="#/boards"><span class="duo__k">Boards Prep · ' + (c.state === 'in' ? 'Week ' + c.g + ' of ' + WEEKS : c.state === 'before' ? 'starts on ' + longD(dayNum(p.start)) : 'finished') + '</span>' +
        (c.state === 'in' ? '<span class="duo__s">' + YEARS[c.y] + ', quarter ' + c.q + (d ? ' · ' + d + (c.kind === 'study' ? ' this week' : '') : '') + '</span>' : '') + '</a>';
    }
    function searchItems() {
      return [{ title: 'Boards Prep', text: 'Three-year study plan for the boards: weekly sections, review weeks, mock exam, final review, catch up, rapid fire, team round, weak spots, study group sessions', href: '#/boards' }];
    }
    return { route: route, homeTile: homeTile, searchItems: searchItems };
  };
})();
