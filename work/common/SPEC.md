# Kaplan Comprehensive (K2) — shared drafting spec

You are writing study content for a psychiatry-resident web app built from Kaplan & Sadock's *Comprehensive Textbook of Psychiatry*, 11th edition (Boland and Verduin, editors). Each job covers one numbered section of the book (for example 1.1), which becomes one app entry. Your source is ONLY the text file(s) named in your job (extracted from the book). Do not add facts from memory or other sources. Do not paste book sentences: rewrite everything in plain, short sentences in the app's own words.

## Style rules (strict)
- **VOICE (most important style rule, set by the app's owner): write as a study guide that teaches the subject directly.** State facts in the present tense as facts: "Rare variants raise the risk of autism and schizophrenia", not "the author says rare variants raise...". Never refer to the text you are reading: no "the author", "he argues", "the essay", "the section says", "the chapter reports", "this section covers", "the overview lists", "as the source notes". Do not narrate the book (who wrote it, how it is organised, acknowledgements, what later sections will cover) unless that map is itself useful to a learner, and then give it as a plain table or list. Where the book hedges, keep the hedge in the fact itself ("may", "in animal studies", "evidence is limited"). Where views differ, name who holds each view (a researcher, a school, a guideline), never "the author". Cards, explanations, checks and why-not lines follow the same rule: a `why` says why the answer is right, not where the book says so. The only place that may mention "the book" is a note that a printed figure or name is wrong or outdated.
- Plain, short sentences. No jargon beyond the book's terms.
- **Bold** the key facts a resident must recall (numbers, names, criteria, drug names, key words). Bold becomes a fill-in blank in "Hide key facts" mode, so bold the *answer*, not the question word. Every table cell or list item should contain at most a few bolded phrases.
- Ranges in prose use "to" ("6 to 12 months"), never a hyphen or en dash between numbers. Percentages: "20 percent" in prose, "20%" in tables.
- Where a table cell or sentence in the source text is garbled or cut off, use only what is clearly legible. Never invent text to fill a gap.
- Refer to the book's tables and figures by number in captions ("(Table 1.2-3)") so the reader can find them.
- Clinical vignettes in the book become `case` blocks (paraphrased, shortened, de-identified; keep the diagnosis the book gives).
- No post-publication updates, no `update` blocks: the lead author adds those after verification.
- Do not mention "the book says" in content; write as a teacher would.
- Keep every section between roughly 250 and 700 words of content. Vary block types; every section needs at least 2 `callout` blocks (one `exam`, and one `pearl` or `caution`).
- JSON-safe strings: escape double quotes inside strings with \" and avoid raw newlines inside strings.

## Guide section format
Each work file is a JS object literal in parentheses, exactly like this:

```
({
  title: "<part title>",
  sections: [
    { id: "s0101-xxx", title: "...", blocks: [ ... ] },
    ...
  ]
})
```

Block types (use only these):
- `{ type: "p", text: "..." }` — a paragraph.
- `{ type: "h", text: "..." }` — a sub-heading inside a long section (use sparingly).
- `{ type: "list", title?: "...", items: ["...", "..."] }` — bullet list.
- `{ type: "defs", title?: "...", items: [["Term", "Definition ..."], ...] }` — term/definition pairs.
- `{ type: "table", caption: "...", head: ["col", ...], rows: [["...", ...], ...], note?: "...", wide?: true }` — set `wide: true` when 4+ columns.
- `{ type: "steps", title: "...", items: [["Step name", "What happens"], ...] }` — ordered sequence.
- `{ type: "callout", kind: "exam" | "pearl" | "caution", title: "...", text: "..." }` — exam = board-style key fact; pearl = clinical insight; caution = pitfall/safety.
- `{ type: "case", title: "Mr. C, pain that hides his fear", text: "<paraphrased vignette>", point: "<teaching point, 1-2 sentences>" }`

Section ids: use exactly the ids given in your prompt. Titles: as given (you may polish wording slightly).

## Card formats (for card agents)
One file, a JS object literal in parentheses:
```
({
hy: [ { id: "hy0101-xx", topic: "Topic name", items: ["one key fact with **bold** answer", ...] }, ... ],
dx: [ { id: "d0101-xx01", tag: "Tag", q: "question", a: "answer with **bold** key words" }, ... ],
cs: [ { id: "c0101-xx01", tag: "Tag", q: "clinical vignette ending in a question (single best answer)", choices: ["A","B","C","D","E"], answer: 0, why: "why the answer is right; cite the section or table" }, ... ],
ph: [ { id: "p0101-xx01", tag: "Tag", q: "...", a: "..." }, ... ],
fd: [ { id: "f0101-xx01", tag: "Tag", q: "...", a: "..." }, ... ]
})
```
- `answer` is the index (0 to 4) of the correct choice in the order you wrote it; the build shuffles later. Vary which position is correct.
- Exactly 5 choices, all plausible, same grammatical form, no "all of the above".
- Vignettes: realistic, 2 to 4 sentences, with age and a clear clinical question ("What is the most likely diagnosis?", "Which is the best next step?", "Which drug is most likely responsible?"). Use the stem only to carry the facts needed; the `why` must be supported by the chapter.
- dx = clinical facts: indications, contraindications, patient selection, technique, goals, limitations, outcomes; ph = pharmacology only where the source discusses medication (for example medication as an adjunct); fd = foundations: theory, concepts, mechanisms of change, terms, named founders and history; hy = high-yield one-liners grouped by topic (8 to 20 items per topic).
- Ids: use the two-letter prefix given in your prompt for each topic, numbered 01, 02, ... with no gaps.
- Tags: use only the tags listed in your prompt.

## Self-check before you finish
Run `node -e 'const o=eval(require("fs").readFileSync("<file>","utf8")); ...'` to confirm the file parses, that every block has a known type, that every case has 5 choices and a valid answer index, that ids are unique and that the section ids match the list you were given. Print the counts.

## Book rules (strict)
- COPYRIGHT (most important): every word you write must be your own. Never copy a book sentence or a run of more than about six consecutive book words, in the guide, tables, cards or explanations. Short technical terms, terms of art, statute and case names (for example "dorsal column-medial lemniscal pathway", "Papez circuit", "anterior cingulate cortex") are fine, but shorten long names in your own sentences. Do not print long passages of the source in your tool calls or your final reply either: read the file, take notes in your head, write in your own words.
- OVERLAP CHECK (mandatory before you finish): run `N=7 DETAIL=/tmp/ov-<yourjob>.tsv python3 /home/claude/tools/overlap.py <clean source named in your job> <your g file> <your c file>` and reword until it reports 0 runs. Delete the TSV before each re-run (DETAIL appends). Report the final count.
- TABLES: turn each book table into a comparison or summary table written in your own words. Keep the same columns and rows and every key fact, but rephrase each cell briefly; do not copy cell wording. Caption it with the book table number ("... (see Table 1.2-1)", using the number as the book prints it).
- Coverage beats brevity. Every fact, number, named person, year, statute, stage, type, term and study result in your source should appear somewhere in your guide sections and be tested by at least one card. A coverage audit checks this afterwards.
- NAMED PEOPLE, MODELS AND STAGES: give each named model (for example circuits, pathways or memory systems), named author, statute or court case its own line in a `defs`, `steps` or `table` block, as the source gives it (spelling and years included). Where the source contrasts things (for example declarative versus nondeclarative memory, or the direct and indirect basal ganglia pathways), add a comparison table. If a name, year, number or claim in the source looks wrong or outdated, keep it and flag it in your final report.
- Section length: 350 to 900 words of content (sections drawn from very short source text may be shorter, about 250). Every section needs at least 3 `callout` blocks (at least one `exam`, one `pearl`, one `caution`).
- The book's clinical vignettes become `case` blocks: paraphrase and shorten them in your own words, de-identify, and keep the point the book makes.
- Keep the book's level of certainty. Where the source says something is debated, varies by state or country, or is unsettled, say exactly that. Do not add verdicts of your own. Where the source reports debates (for example about genetic diagnosis, localization of function or the role of a structure in a disorder), attribute each position to whoever holds it in the source and add no verdict of your own.
- Research claims: neuroscience findings in the source (gene associations, imaging results, animal studies) are as printed, with the source's own limits kept in the sentence ("in animal studies", "has been linked to"). Do not upgrade "may" or "has been linked" to "causes". Do not add newer findings; the lead author adds verified updates.
- Statistics: keep every prevalence, percentage, ratio and age exactly as printed, with its year and source body (for example a named survey). Where the source projects a future year (for example 2030), say it is a projection.
- Card targets for your part: hy 3 to 5 topics of 10 to 20 items; dx at least 6 per 1,000 source words; cs at least 6 vignettes per 1,000 source words (about 3 to 5 per section); fd at least 10 (named models, people, terms, laws and history go here); ph 0 to 6 only where the source discusses medication (do not invent drug facts or doses).
- Cases should test application in clinical form: localizing a lesion from signs (for example aphasia type, neglect, frontal syndromes, Klüver-Bucy, basal ganglia and cerebellar signs, visual field cuts), matching a deficit to the memory system or circuit involved, explaining a symptom by the pathway the source describes (pain, smell, hearing, autonomic signs), the neuroanatomy of emotion, fear, aggression and attention, and the developmental points the source makes. Use realistic patients (stroke, tumor, trauma, neurodegeneration, psychiatric presentations) but keep every fact the answer depends on within the source.
- A wrong choice must be wrong everywhere in the chapter. Do not use as a distractor something another part of the source treats as acceptable.
- Doses and numbers: keep every number, time limit, percentage and age exactly as the source gives it; flag any that looks wrong in your final report instead of changing it.
- Outdated terms in the source stay as written, with a short note in your own words that the current term differs where you are sure of it (do not state new rules).
- Vignettes: realistic and varied (ages, settings, sexes). Every fact the question depends on must come from your source.
- No post-publication updates and no `update` blocks.
- FINAL REPORT (short, no source quotes): counts per section and card type, the final overlap count, and a list of anything in the source that looked wrong, outdated, garbled or contradictory.

## Neural sciences additions (Chapter 1 of the book)
- ANATOMY AND PATHWAYS: name structures, tracts, nuclei, receptors, genes and transmitters exactly as the source does. Where the source traces a pathway, cascade or circuit, give it a `steps` block in order. Where it contrasts systems, methods or syndromes, add a comparison table.
- FIGURES: describe figures only from the caption and text. Where your job names a PNG you may open it with the Read tool to understand a diagram, but do not describe details that the text and caption do not give.
- DRUGS: mention a drug only as the source does; no doses unless the source prints them, and no card whose answer is a dose.
- AUTHORS: do not name the section's authors in the content.
- CROSS-REFERENCES: where the source points to other sections of the textbook by number, keep the number (for example "Section 1.7") so readers can find it; those sections will be separate app entries, so do not pre-empt their content.
- Ids: given in your job. Section ids `s<EE>-...`, card ids `d<EE>-<pp>NN`, `c<EE>-<pp>NN`, `p<EE>-<pp>NN`, `f<EE>-<pp>NN`, hy ids `hy<EE>-NN`, where <EE> is the entry code in your job (for section 1.1 it is 0101).
- The overlap tool is at /home/claude/tools/overlap.py.

## Clinical chapters additions (Chapters 7 to 33 of the book)
- Cases test what a resident does at the bedside: choosing the next question or step in an interview, naming a mental status finding from a description, telling look-alike findings or disorders apart, picking or avoiding a treatment, spotting a risk, and handling the situations the source describes. Vary ages, sexes and settings (ward, outpatient, emergency room, consultation). Every fact the answer depends on must be in your source.
- Criteria and definitions: give them as the source does, and name the system and edition the source uses (for example DSM-5-TR or ICD-11) once per section. Do not add criteria from memory.
- Drugs: names, classes, indications, adverse effects, monitoring and doses exactly as the source prints them; flag any dose or unit that looks wrong in your report; no card whose answer is only a dose.
- Interview wording: example questions a clinician might ask are welcome, written in your own words (never the source's sample questions word for word).
- Sections and ids: unless your job fixes them, make one guide section for each main topic of your chunk (usually 2 to 4 sections per 3,000 source words, following the source's headings, each 350 to 900 words). Ids are given as patterns in your job; number them in order with no gaps.
