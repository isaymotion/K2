/*
 * Chapter registry.
 * To add a chapter: create data/chNN-NN/ with the seven files listed in the example below (learning.js holds
 * the wrong-answer explanations, section checks, pre-test, board domains and visual summaries),
 * then add one entry below. The app loads every listed file at startup so the
 * search covers the whole app.
 */
window.KS = window.KS || {};
KS.chapters = KS.chapters || {};
KS.add = function (id, key, value) {
  (KS.chapters[id] = KS.chapters[id] || {})[key] = value;
};

/* No chapters yet. Sections are added one at a time; each entry looks like this (with data/ch01-01/ beside it):
   { id: 'ch01-01', number: '1.1', title: '...', short: '...', summary: '...',
     files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning'] } */
KS.manifest = [
  {
    id: 'ch01-01', number: '1.1', title: 'The Neuroscience of Psychiatry', short: 'Neuroscience of psychiatry',
    summary: 'The opening essay of the Neural Sciences chapter: why brain science belongs in the psychiatric formulation, what has changed since the last edition, a case conference in which genetics and pharmacology shaped the plan, and a map of the 30 neuroscience sections that follow.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  }
];

/* Shared data loaded with the chapters: glossary and diagnostic helpers. */
KS.extraFiles = [
  'data/glossary/g1.js',
  'data/glossary/g2.js',
  'data/glossary/g3.js',
  'data/glossary/g4.js',
  'data/glossary/g5-chapter-terms.js',
  'data/helpers.js',
  'data/lookalikes.js',
  'data/sources.js',
  'data/drugs/antipsychotics.js',
  'data/drugs/antidepressants.js',
  'data/drugs/mood-stabilizers.js',
  'data/drugs/anxiolytics.js',
  'data/drugs/hypnotics.js',
  'data/drugs/stimulants.js',
  'data/drugs/substance.js',
  'data/drugs/cognitive.js',
  'data/drugs/sexual.js',
  'data/drugs/sideeffect.js',
  'data/drugs/supplement.js',
  'data/tools/scales.js',
  'data/tools/calcs.js'
];
