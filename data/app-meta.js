/* App identity. */
window.APP_META = {
  name: 'Kaplan Comprehensive',
  short: 'K2',
  tagline: 'Comprehensive Textbook of Psychiatry companion',
  version: '7.0.0',
  repo: 'K2',
  attribution: 'App created by Isabella Navarro, MD. Latest version January 2027. isaymotion@gmail.com'
};

/* Other isaymotion apps, listed as the last group ("Other apps") in the menu. External links only:
   they are not added to the home tiles, search or the tab bar. The entry whose URL ends in this
   app's own repo slug (APP_META.repo) is skipped automatically, so the same list can be copied to every app. */
/* Show the "Other apps" group in the menu? Off for now: the apps are not interlinked yet.
   Set to true when ready; the list below is already in place. */
window.SHOW_OTHER_APPS = false;

window.APP_LINKS = [
  { name: 'MSE Trainer', href: 'https://isaymotion.github.io/MSEtrainer/' },
  { name: 'Usap Tayo (Tagalog)', href: 'https://isaymotion.github.io/Tagalog/' },
  { name: 'DSM-5-TR Study Companion', href: 'https://isaymotion.github.io/DSMVapp/' },
  { name: 'Stahl Study Companion', href: 'https://isaymotion.github.io/Stahl/' },
  { name: 'Kaplan Study', href: 'https://isaymotion.github.io/KaplanStudy/' },
  { name: 'Kaplan Comprehensive', href: 'https://isaymotion.github.io/K2/' },
  { name: 'Shea Trainer', href: 'https://isaymotion.github.io/sheatrainer/' }
];

/* This app is new: there is nothing to migrate. All of its storage keys start with "k2:v1:" (the isaymotion apps
   share one web origin, so the prefix must differ from Kaplan Study's). Leave window.MIGRATE_KEYS undefined. */
