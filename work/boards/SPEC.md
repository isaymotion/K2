# Boards Prep for K2 (release 1.1.0) — build spec

App: /home/claude/k2 (vanilla-JS static SPA, "Kaplan Comprehensive (K2)", branch main at 1.0.0). Read js/bee.js in full, and the parts of js/app.js that wire it (route `bee`, NAV entry, `KS.beeModule({...})` near the end), data/howto.js (topic `bee`), js/tour.js, data/strings.js (`nav.bee`, English and Tagalog), sw.js CORE list, index.html script tags. Keep vanilla JS, the app's existing CSS classes and look, plain short sentences. No new dependencies. Do not commit or push. Do not touch /home/claude/kaplanstudy.

## Goal
Remove "Quiz Bee prep" and rework its code into **Boards Prep**: a three-year study plan over the whole Comprehensive Textbook for every resident of a three-year psychiatry residency (first, second and third years; senior residents use it too). Residency years start on January 1.

## Data (already written, do not change its content): data/boards.js
`KS.boards = { years: [[chapter numbers, first year, in study order], [second year], [third year]], book: [{ n, title, sections: [[num, title, words], ...] }] }`. 60 chapters, 299 units. A chapter with no numbered sections has one unit whose `num` is the chapter number as a string. Load it like the other shared data (script tag or KS.extraFiles, whichever the framework uses for always-needed data) and add it to sw.js CORE.

## Module
New file js/boards.js exporting `KS.boardsModule(deps)` in the same pattern as `KS.beeModule`; delete js/bee.js. Routes (all under `#/boards`): `#/boards` (dashboard), `#/boards/plan` and `#/boards/plan/y1|y2|y3`, `#/boards/week/<1..156>`, `#/boards/rapid/<scope>/<kind>`, `#/boards/team/<scope>`, `#/boards/weak`, `#/boards/peer`, `#/boards/setup`. Any `#/bee...` route redirects to `#/boards`. Storage keys use the app's store (prefix `k2:v1:`): `boardsPrefs` (and whatever round/team state bee.js kept, renamed `boards*`). They must be included in backups like other keys (check how BK_SKIP works) and added to the howto `restore` list in place of `beePlan`.

## Setup (first visit, and `#/boards/setup` later)
Ask two things: (1) year level — First year, Second year, Third year — which sets the residency start to January 1 of this year, last year, or two years ago; an "other start date" date input is also offered; (2) optional board exam date. Save in `boardsPrefs` `{ start: 'YYYY-MM-DD', exam: 'YYYY-MM-DD' | null, done: {unitNum: ISO date}, moved: {chapterN: yearIndex}, replan: {yearIndex: weekInYear} }`. Until setup is done the dashboard shows the setup card only.

## Calendar
- 156 weeks. Global week g = floor((today - start) / 7 days) + 1; year = ceil(g/52); week in year w = ((g-1) % 52) + 1; quarter = ceil(w/13). Before the start date show "starts on <date>"; after week 156 show the whole plan as finished with totals.
- First and second year: weeks 13, 26 and 39 are **review weeks**; week 52 is the **year-end mock exam**; the other 48 weeks are study weeks.
- Third year: weeks 13 and 26 are review weeks; weeks 1 to 36 otherwise are study weeks (34); weeks 37 to 41 **final review of first-year chapters**, 42 to 46 **second-year chapters**, 47 to 50 **third-year chapters**, 51 **final mock exam**, 52 **buffer week**.
- Countdown: if an exam date is set, "N days to your exam"; otherwise "N days to the end of residency" (start + 156 weeks). Always also show "Week g of 156 · <Year name>, quarter q".

## Schedule
For each year, take its chapters in order (after applying `moved`: a moved chapter leaves its year and is appended to the end of the target year), flatten to units, and spread units over that year's study weeks in proportion to words: with total words T and N study weeks, a unit whose cumulative range is [a, b) occupies study-week indexes floor(a/T*N) to floor((b-1)/T*N). A long unit spans several weeks and is shown in each with "part i of k". A unit is ticked once (one checkbox state wherever it appears). Show each week's load as an approximate page count (words / 500, rounded to the nearest 5, labelled "about N textbook pages") so residents see the size.
- **Catch up**: on the dashboard and plan page, when units scheduled before the current week are unticked, show "You are behind by N sections" with a "Catch up" button. It stores `replan[yearIndex] = current week in year`; from then on that year's unticked units are re-spread over the remaining study weeks (from the current week on) and ticked units stay where they were finished. "Undo catch up" clears it.
- **Move a chapter**: on the plan page each chapter heading has a small "Move to" select (First year, Second year, Third year). "Reset the order" clears `moved`.

## Built and unbuilt sections
A unit is **built** when `KS.manifest` has entries whose `number` matches `^<num>[a-z]?$` (for example unit `1.2` matches entries `1.2a`, `1.2b`; unit `15` matches entry `15`). Built units show links to each entry's study guide and its card counts and progress (reuse what bee.js showed per chapter); unbuilt units show "Read in the book: Section <num>" (or "Chapter <n>") with no link and a muted "not in the app yet" tag. Ticking works the same for both. The plan must be fully usable with only one built entry (today: `ch01-01`, number `1.1`).

## Pages
- **Dashboard**: countdown line; "This week" card listing the week's units with tick boxes (or what a review, mock-exam, final-review or buffer week asks for); progress bars (this year, whole plan, by sections and by words); behind/catch-up notice; tiles to Plan, Rapid fire, Team round, Weak spots, Study group sessions, and "Change my year or dates".
- **Plan**: tabs for the three years (default the current year); within a year, quarters as collapsible groups, weeks inside, chapter headings with the move select, units with tick boxes; the current week highlighted and scrolled into view.
- **Week**: one week's detail, previous/next links.
- **Review week**: lists the quarter's units (unticked first) and links to Daily review, Weak spots and a rapid-fire round scoped to the quarter.
- **Mock exam week**: explains the aim and starts the app's existing board-style exam with that year's built chapters preselected (read how exams choose chapters — `examPrefs` — and how bee.js launched drills); if the year has fewer than 10 built cases, say so plainly and offer the exam over all built sections instead.
- **Rapid fire, Team round (kept for batch reviews), Weak spots, Study group sessions (the old peer review sessions, one per plan week, rotating presenter)**: reuse the bee.js logic; scope values become `w<g>` (a week), `q<year>-<quarter>`, `y<year>` and `all`, each meaning the built entries whose units fall in that scope; when a scope has no built entries, say so and offer `all`.
- Remove everything specific to the June Quiz Bee (June weeks, Training Office division, the bee countdown).

## Wiring
- NAV: replace the bee item with `{ tkey: 'nav.boards', href: '#/boards', ... }`; strings: English "Boards Prep", Tagalog "Paghahanda sa Boards"; keep an appropriate icon (rename the key).
- Home page: if setup is done, show a compact "Boards Prep · Week g of 156" line or tile linking to `#/boards`, placed where it fits the existing home layout without crowding (look at the home render); if not done, nothing extra on Home.
- data/howto.js: replace the `bee` topic with a Boards Prep topic (title "Follow the three-year Boards Prep plan"), with tour steps that work right after setup and do not break when setup has not been done (check how `needs` works in js/tour.js and add what is needed).
- Update any comments and README text that mention Quiz Bee.
- Release: version **1.1.0** in data/app-meta.js, sw.js VERSION, README.md; new changelog entry at the top of data/changelog.js (date 2027-01-01, title "Boards Prep: a three-year study plan") with items: feature (the plan: three years, clinical chapters first, review weeks each quarter, mock exam each year, final review in third year; href '#/boards'), feature (works for every year level; set your year and dates; catch up and move chapters), feature (rapid fire, team round, weak spots and study group sessions now follow the plan), update ("Quiz Bee prep is not in this app: the Kaplan Quiz Bee uses the Synopsis, so it stays in Kaplan Study."). Then run `node /home/claude/k2tools/gen-offline.js`.

## Tests (edit only under /home/claude/k2tools/tools/)
- fulltest.py: replace the `#/bee...` routes with the `#/boards...` routes (with setup done via localStorage before loading), including one week of each kind (study, review, mock exam, final review, buffer) and `#/bee` redirecting.
- New learn/e2e_boards.py (same style as the other e2e scripts, using k2common.py and K2PORT): freeze the clock (Playwright `page.clock` or a Date override injected before load) and check: start 2027-01-01 and today 2027-01-01 → week 1 of 156, first year, quarter 1; today 2027-01-08 → week 2; start 2026-01-01, today 2027-01-01 → week 53, second year; week 13 is a review week; week 52 a mock exam; third-year week 37 is final review; setup by year level sets the right start date; ticking a unit persists across reload and moves the progress bars; unit 1.1 appears in the third-year plan with a link to `#/c/ch01-01/guide`, and an unbuilt unit has no link; moving a chapter to another year and resetting; catch up re-spreads unticked units into the current and later weeks only, and undo restores; every unit in data/boards.js is scheduled exactly once per plan (no unit lost or duplicated, also after a move); total of 156 weeks with the right kinds; a team round and a rapid-fire round run to their end screen over scope `all`; backup export contains `boardsPrefs`; phone width has no horizontal overflow on dashboard, plan and week pages.
- Add e2e_boards to run-all.sh. Run `bash /home/claude/k2tools/tools/run-all.sh` until all steps pass; do not weaken checks to pass. Port 8131 is the test port.

## Report
Short: files changed; any place you deviated from this spec and why; the run-all output lines; screenshots saved to /home/claude/k2shots/boards-*.png (dashboard, plan, a review week; desktop and phone) — look at them yourself and fix layout problems before finishing.
