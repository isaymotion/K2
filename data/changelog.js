/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD, title, items: [{ type, text }].
   Item types: "chapter", "feature", "correction", "update", "content".
   Optional per item: `ch` (chapter id: tags that chapter "Updated" on the home page while the entry is unseen),
   `href` (link into the app, e.g. "#/c/ch01-01/guide/s-brief") and `link` (link text, defaults to "Open").
   For every release: add an entry at the top, then bump APP_META.version (data/app-meta.js), VERSION in sw.js,
   and "Latest version <Month YYYY>" in the footer (index.html), data/app-meta.js and README.md.

   Example correction:
     { type: "correction", ch: "ch01-01", text: "Fixed the duration of brief psychotic disorder in the timeline.",
       href: "#/c/ch01-01/guide/s-map", link: "See the corrected section" } */
window.APP_CHANGELOG = [
  {
    version: '1.1.0',
    date: '2027-01-01',
    title: 'Boards Prep: a three-year study plan',
    items: [
      { type: 'feature', text: 'Boards Prep puts the whole Comprehensive Textbook into a three-year plan, clinical chapters first. Each quarter has a review week, each year ends with a mock exam, and the third year closes with a final review of all three years.', href: '#/boards', link: 'Open Boards Prep' },
      { type: 'feature', text: 'It works for every year level. Set your year and, if you have one, your board exam date. If you fall behind, Catch up spreads the unticked sections over the weeks left in the year, and you can move a chapter to another year.', href: '#/boards/setup', link: 'Set your year' },
      { type: 'feature', text: 'Rapid fire, team round, weak spots and study group sessions now follow the plan: practise one week, one quarter, one year or everything in the app.', href: '#/boards' },
      { type: 'update', text: 'Quiz Bee prep is not in this app: the Kaplan Quiz Bee uses the Synopsis, so it stays in Kaplan Study.' },
      { type: 'content', text: 'Section 1.1 rewritten as a direct study guide: it now teaches the material itself, without describing the textbook. Cards, explanations and section checks were reworded to match.', ch: 'ch01-01', href: '#/c/ch01-01/guide', link: 'Open Section 1.1' }
    ]
  },
  {
    version: '1.0.0',
    date: '2027-01-01',
    title: 'Kaplan Comprehensive begins',
    items: [
      { type: 'chapter', text: 'Section 1.1, The Neuroscience of Psychiatry: why brain science belongs in everyday psychiatry. Study guide with 4 sections, 42 high-yield facts, 76 cards including 21 clinical cases with explanations, a pre-test, section checks and updates since the book.', ch: 'ch01-01', href: '#/c/ch01-01/guide', link: 'Open Section 1.1' },
      { type: 'feature', text: 'The app for Kaplan & Sadock’s Comprehensive Textbook of Psychiatry, 11th edition, has started on the same framework as Kaplan Study. Chapters arrive section by section.' }
    ]
  }
];
