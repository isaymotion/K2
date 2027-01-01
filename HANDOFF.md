# Handoff: Kaplan Comprehensive (K2)

Last updated 2027-01-01, after release **1.0.0**: the app shell ported from Kaplan Study 90.13.4, and **Section 1.1, The Neuroscience of Psychiatry** (`ch01-01`). Next unit: **Section 1.2, Functional Neuroanatomy** (PDF pages 183 to 285, about 22,100 words; split it into lettered entries 1.2a, 1.2b, ... as Kaplan Study did for long sections).

This doc covers only what differs from Kaplan Study. **Read `claude/handoff.md` (the Kaplan Study handoff) first**: its fixed rules, data formats, recipes A, B and C, and pitfalls all apply here unless this doc says otherwise.

## 1. Project
- A study web app for psychiatry residents built from Kaplan & Sadock's *Comprehensive Textbook of Psychiatry*, **11th edition** (Boland and Verduin, editors; Wolters Kluwer, 2024). Owner: Isabella Navarro, MD.
- Repo `isaymotion/K2` (published by GitHub Pages at `isaymotion.github.io/K2/`). `main` is the site; tools live on `dev-tools`.
- Same framework as `isaymotion/KaplanStudy` at release 90.13.4 (same features: study guides, high yield, four card decks, learning layer, exams, weak topics, clinical tools, drug reference, Present mode, Listen, How to Use tour, Quiz Bee prep, offline copy, 12 themes).
- App name **Kaplan Comprehensive**, short name **K2**. Icon: the Kaplan Study brain-and-waves icon recoloured **midnight navy and gold** with stars (the owner chose it on January 1, 2027; generator `k2icons/mk.py` and `k2tools/icons.py`). Default theme: navy `#0B0F3D`, `#141A5C`, `#27307F` with gold `#E9C46A`, `#FFD76A`.

## 2. What differs from Kaplan Study (do not mix these up)
| Thing | Kaplan Study | K2 |
|---|---|---|
| localStorage prefix | `ks:v1:` | `k2:v1:` |
| Undo-import key, backup app name | `kaplan-study:undo-import`, `kaplan-study` | `k2-study:undo-import`, `k2-study` |
| Backup format | `ks-study-companion-progress` | `k2-study-companion-progress` (each app rejects the other's backups) |
| Cache prefix in `sw.js` | `kaplan-study-` | `k2-study-` (no old-prefix cleanup; never delete another app's caches) |
| Window names | `ks-presenter`, `pm-presenter` | `k2-presenter`, `k2-pm-presenter` |
| Entry ids | `ch33-1`, sections `s331-...` | `ch01-01` (chapter, then section, two digits each), sections `s0101-...`, cards `d0101-`, `c0101-`, `p0101-`, `f0101-`, `hy0101-NN` |
| Entry numbers | `33.1` | the book's own section number as a string, `'1.1'` |
| Glossary source tag | `"Ch 35"` | `"Section 1.1"` |
| Recorded voice | `isabella-voice-kaplan` | `isabella-voice-k2` (nothing recorded yet; the device voice is used) |
| Versions | 90.x | start at **1.0.0**; a new section bumps the major number as in Kaplan Study, features the minor, fixes the patch |

- **Carried over unchanged and still credited to the Synopsis, 12th edition:** the drug reference (`data/drugs/*`), the book glossary (`g1` to `g4`), and the clinical tools. Their chapter links were renamed `syn-chNN` so they match no K2 entry. **The drug drill and the drug cards in Daily review are empty** until drugs are mapped to K2 section ids (the drill cards are injected into chapters). Decide with the owner when to remap.
- `data/helpers.js` is empty; `data/lookalikes.js` has one entry (`omics0101`). Add helpers and look-alikes with the sections they come from.
- Quiz Bee prep still describes the June Kaplan Quiz Bee, which uses the Synopsis. Ask the owner whether K2 should keep it.
- Each release must regenerate `offline-files.json`: `node /home/claude/k2tools/gen-offline.js` (reads the CORE list in `sw.js`, so add each new entry's seven data files to `sw.js` first).

## 3. The book and its size
- The PDF is `Kaplan_and_Sadock_s_Comprehensive_Textbook_of_Psychiatry_--_Robert_Joseph_Boland__Marcia_L__Verduin_--_Eleventh.pdf` (368.7 MB, **16,525 PDF pages**, 3,282 contents entries). On the owner's Mac it is in iCloud Drive › Desktop › Mac Studio Local Documents › Files from Biboy › Psych Learnings › References. A request for that folder from the session failed on January 1, 2027; the owner has to add it with "Add folder" in the desktop app, or upload the PDF.
- **Scale:** 60 chapters. Chapter 1 (Neural Sciences) alone has **31 sections and about 430,000 words** (PDF pages 175 to 1534). "One chapter" is therefore many releases; work **section by section**, in the book's order, and split any section over about 12,000 words into lettered entries.
- Chapter 1 sections (PDF start page, words): 1.1 (175; 2,600) **built**; 1.2 Functional Neuroanatomy (183; 22,100); 1.3 Functional Genomics of Human Brain Development (286; 8,900); 1.4 Neural Development and Neurogenesis (317; 11,500); 1.5 Cellular and Synaptic Basis of Neural Signaling (357; 15,400); 1.6 Amino Acid Neurotransmitters (408; 8,900); 1.7 Biogenic Amine Neurotransmitters (438; 13,900); 1.8 Neuropeptides (485; 15,600); 1.9 Novel Neurotransmitters (534; 12,400); 1.10 Neurotrophic Factors (580; 5,300); 1.11 Intraneuronal Signaling (596; 10,600); 1.12 Psychoneuroendocrinology (637; 15,100); 1.13 Immune-Brain Interactions (682; 19,900); 1.14 Chronobiology (754; 4,900); 1.15 Basic Science of Sleep (771; 16,600); 1.16 Pain Systems (820; 3,600); 1.17 Basic Science of Appetite (833; 14,000); 1.18 Genome, Transcriptome, and Proteome (885; 14,300); 1.19 Gene Mapping (935; 18,700); 1.20 Epigenetics (989; 13,400); 1.21 Pharmacogenetics (1036; 9,200); 1.22 Animal Models (1065; 8,400); 1.23 Basic Systems Neuroscience (1084; 11,000); 1.24 Computational Modeling (1116; 11,200); 1.25 NMR Imaging and Spectroscopy (1150; 24,500); 1.26 EEG in Psychiatry (1227; 30,500); 1.27 PET and SPECT (1321; 19,800); 1.28 Functional Brain Connectivity (1377; 10,200); 1.29 Neuropsychiatry of Self (1406; 18,900); 1.30 Learning Theory (1459; 8,000); 1.31 Neuroscience of Substance Use Disorders (1481; 14,100). Chapter 2 starts on PDF page 1535. Word counts include references.
- Page numbers come from `get_toc()` (level 2 = chapter, level 3 = section); use them instead of hunting for bold headings. Section headings are 23-pt Arial bold; main headings inside a section are 18-pt bold capitals; author names are split into drop-cap fragments (ignore them).

## 4. Recipe differences
- Tools are in `/home/claude/k2tools/tools/` (copies of the Kaplan Study tools with paths pointed at `/home/claude/k2`, `/home/claude/k2updwork`). Work folders are `/home/claude/k2work/<entry id>/`; extracted book text goes in `/home/claude/k2src/` and `k2work/<id>/src/` and is **never committed**.
- Extract: `python3 -I /home/claude/k2tools/extract.py <pdf> <first page> <last page> /home/claude/k2src/<id>` writes `<id>-all.txt` (bold marked) and `<id>-clean.txt`, and prints headings and image pages. Cut the text at the next section's heading and at the section's own references ("Further Readings" or "References").
- Spec: `/home/claude/k2work/common/SPEC.md` (shared by every section; neural-sciences additions at the end). Per section write `k2work/<id>/OUTLINE.md` (copy `ch01-01/OUTLINE.md`).
- Build: `node /home/claude/k2tools/tools/build.js <id> <number> "<title>" <N work files>`; the seed is read from `meta.json` (`seed`). Then `node /home/claude/k2tools/tools/patch_updates.js /home/claude/k2work/<id>/updates.js`.
- Learning layer: as recipe A, with `/home/claude/k2tools/tools/learn/dump.js`, the prompts in `/home/claude/k2tools/tools/prompts/`, output in `/home/claude/k2updwork/`, then `apply.js`.
- Register by hand: the manifest in `data/chapters.js`, the seven files in `sw.js`, sources in `data/sources.js`, glossary terms, a look-alike or helper where the section has one, the changelog, the README row, then `gen-offline.js`. Bump the version in `data/app-meta.js`, `sw.js`, `README.md` and the changelog.
- Tests: `bash /home/claude/k2tools/tools/run-all.sh` prints PASS or FAIL for seven steps: `validate-learning`, `srcs-check`, `fulltest` (file://, desktop and phone, every route including Present slides, bee, how-to-use, chapters and each tool), `e2e`, `e2e_weak`, `e2e_tools`, `e2e_conf`. It starts and stops its own server on port 8131 (`K2PORT`), takes the chapter list from `KS.manifest`, and prints "skipped" for content K2 does not have yet (helpers, drug drill cards, chapter links to tools), so those checks switch on by themselves. Logs are in `/tmp/k2tests/`. All seven passed on release 1.0.0 (`787556c`).
- One fix to inherited code in 1.0.0: `#/drugs/drill` was 427 px wide on a 390 px phone (the Drugs scope select). `css/app.css` now caps `.deck-bar__opts` and its select at 100 percent. **Kaplan Study still has this overflow** (its fulltest lists the 11 drill routes); the same two CSS lines would fix it there.
- New session: clone `isaymotion/K2` to `/home/claude/k2`, fetch `dev-tools` into a worktree and run its `restore.sh`; `pip install pymupdf playwright --break-system-packages`. Ask the owner to say "Add isaymotion/K2 to this session with push access".

## 5. Status
| Entry | Cases with whyNot | Sections with checks | State |
|---|---|---|---|
| 1.1 The Neuroscience of Psychiatry (`ch01-01`) | 21/21 | 4/4 | Complete (release 1.0.0; PDF pages 175 to 182, about 2,200 words of body text, no tables or figures; 1 Opus drafter, 2 Sonnet learning agents, research in the main session. 42 high-yield items; 22 diagnosis, 21 cases, 5 pharmacology, 28 foundations cards. 4 update boxes, 2 of them corrections: the previous edition was the **10th, May 2017** (the section prints 2009, which was the 9th); the overview's section numbers do not match the contents list (1.5 to 1.11). Also esketamine (March 5, 2019; August 3, 2020; monotherapy January 21, 2025) and brexanolone (sales ended December 31, 2024; approval withdrawn April 14, 2025; zuranolone August 4, 2023), and psychedelics still investigational (COMP360 psilocybin application accepted, action date **July 4, 2027**). Cards on brexanolone and the edition year carry the correction. Book oddities kept: one sentence calls lamotrigine and valproate antipsychotics (written as anticonvulsants); group sizes in the overview (five for six, ten for nine). Look-alike `omics0101`; heatmap of the two add-on drugs in s0101-case; 9 glossary terms; no helper.) |

## 6. Dated rechecks
- **July 2027:** the FDA action date for COMP360 psilocybin (July 4, 2027); update the psychedelics box in 1.1.
- When 1.3 is built, check that the brain figures quoted in 1.1's conclusions (86 billion neurons and the rest) match that section.

## 7. Files to re-attach
- The Comprehensive Textbook PDF (section 3), for every new section.
