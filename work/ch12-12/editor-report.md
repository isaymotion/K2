# Editor report, ch12-12 (12.12 Schizophrenia: Pharmacologic Treatment)

Counts: 19 sections; 19 hy topics / 255 items; dx 97; cs 88; ph 18; fd 44. Ids unique and gap-free. About 140 edits.

## Drug table (Table 12.12-1)
Checked every cell of the four guide tables against the full-resolution image embedded in the PDF (1607 px wide; the 110 dpi PNG is too small for some digits). All digits legible. Differences found:
- s1212-a6, aripiprazole LAI time to peak: the page prints 5-7 HOURS; the draft had silently written days. Now "see the label".
- s1212-a6, olanzapine LAI for oral 15 mg: table cell now 405 every 4 weeks (see the update), not 404 every 2.
- Paliperidone LAI: only the day 1 injection is stated as deltoid; hy item that said both were deltoid is fixed.
- Cells the page leaves blank now read "See the label" instead of "Not listed". Chlorpromazine 400 mg every 4 to 6 h kept as printed with "check the label" and a do-not-dose note.

## Other fixes
- Voice: removed notes about the book's misprints (VMAT, Lybalvi, 404 mg, chlorpromazine arithmetic); section-id citations stripped from all part C case explanations.
- Updates aligned: xanomeline-trospium (a1, b4, c6, hy, f-cc11, f-cc12); ANC and end of REMS (a3, c2, d-aa14, c-aa11, d-cc06, c-cc06, hy); olanzapine LAI and 3-hour observation (a6, hy, c-aa24); newer LAIs (a6, hy, c-aa26); TD screening per APA 2020 (b6, hy, d-bb40, c-bb28, c-bb29); clozapine for persisting suicide risk (c3, hy, c-cc14).
- Unverified facts are no longer tested and no longer bolded in tables: PORT percentages (exam callout replaced), olanzapine time-on-drug in both trials, 1976, D2 60 to 70 percent, lumateperone/iloperidone/lurasidone/paliperidone doses, oral dexmedetomidine, inhaled loxapine, 2-hour olanzapine-benzodiazepine gap, TD week counts (exam callout replaced), myocarditis figure, "three failed drugs". Also untested because flags-b doubted them: suicide deaths 5 to 10 percent, no meta-analytic SGA advantage over haloperidol, paliperidone year 2007.
- Dose answers removed from cards: hy1212-b2 rewritten; hy a2, a5, a6, b1, b4, c1 items; d-aa20, d-bb10, d-bb11, d-bb12, d-bb13; f-bb04; p-cc05.
- Duplicates between parts replaced: d-bb11, d-bb12, d-bb21, d-cc17, f-cc03, c-aa15, c-aa24, c-bb05, c-cc04, several hy items.
- Dystonia table: dropped the "mistaken for" row, which had an invented "None specified" cell.

## Cases with changed choices or answer text
c1212-aa05, aa11, aa15, aa17, aa23, aa24, bb04 (one distractor), bb05, bb08, bb11, bb26, bb28, bb29, cc04. The correct index is unchanged in all of them. Stem or why only: aa26, bb07, cc02, cc06, cc14.

## Left for the lead
1. s1212-a6: aripiprazole LAI peak is printed in hours; fluphenazine LAI peak of 8 to 10 hours kept as printed. Check both on labels.
2. s1212-b3: the 2-hour IM olanzapine / benzodiazepine gap is still in a guide caution callout as printed, unverified and untested.
3. s1212-b2 and s1212-a5 differ on paliperidone (6 to 12 mg optimal against a 3 to 12 mg range), as the source does.
4. Cards still test these intervals: cardiometabolic checks at baseline, 3 months and yearly (c1212-cc09, d1212-cc09, hy1212-c2). Source-supported and not a dosing interval, but not in updates.js.
5. Cards still test the clozapine plasma level 350 to 450 ng/mL (d1212-bb09, hy1212-b2); a level, not a dose, and not in updates.js.
6. s1212-c6: trace amine and glycine drugs still described as having positive phase 2 data; flags-a asked about later phase 3 results and no update was written.
7. c1212-bb28 treats age 68 plus early EPS as high risk for TD, by the guide's own risk factors; updates.js does not define high risk.

## Final checks
Node self-check clean on all files. Overlap (N=7): 0 runs in all six files. Grep for the forbidden phrases: 0 hits in the guide, cards and extras.json. updates.js itself says "The book prints 404 mg" in its correction box (allowed there, not edited).
