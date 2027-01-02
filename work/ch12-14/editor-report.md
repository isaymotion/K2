# Editor report, ch12-14

## Counts
17 sections; 17 hy topics with 213 items; dx 59; cs 63 (answers A to E: 12, 14, 14, 11, 12); ph 13; fd 35. extras.json written (18 glossary terms, look-alike on the three metabolic syndrome definitions, heatmap of weight and lipid risk).

## Fixed
- Voice: notes about printed figures and column heads removed (a1 review total, a8 heads, a10 38 percent); "described as" and "given as" wording removed (a3, a5, b4).
- Fidelity: a9 blood pressure "steps" gave an order the text does not support, now a list; f1214-aa19 rewritten to match; asthma added in a5; a "primary care model" is now a "model of care" (b7); c1214-aa01 stem now shows apathy; c1214-aa07 question clarified.
- Updates, monitoring: b3 exam callout and table pointers; hy1214-b3; d1214-bb06 to bb09; c1214-bb08 to bb12; f1214-bb06.
- Updates, smoking: b2 exam and caution callouts; hy1214-b2; c1214-bb04; p1214-bb02; f1214-bb03.
- Updates, weight: b5 caution and table; hy1214-b5; c1214-bb21; p1214-bb05; new c1214-bb28 and p1214-bb07 (metformin started with olanzapine or clozapine).
- Unverified details taken out of cards, exam callouts and bold:
  - Names Odegard, Abraham, Vancamport: a1 callouts, hy1214-a1, hy1214-a4, c1214-aa01, c1214-aa10, f1214-aa02, f1214-aa03.
  - Hypertension 15 percent and "twice": hy1214-a9, d1214-aa35.
  - Monitoring rates: hy1214-b3, d1214-bb10. NCEP: c1214-bb13, f1214-bb05. NHLBI intervals: d1214-bb11, c1214-bb12, f1214-bb06.
  - Long-term beta-blocker after MI: b1 exam callout and pearl, hy1214-b1, d1214-bb03, c1214-bb01 (why only), p1214-bb01.
  - BMI cutoffs are now stated without "above": hy1214-a9, f1214-aa18.
- Duplicates: one repeated infection item dropped from hy1214-a1; "cancer raised" item dropped from hy1214-b6 because it conflicted with a5.

## Cases with changed choices or answer
- c1214-aa28: one distractor changed (it touched the IDF glucose cutoff). Key unchanged.
- c1214-bb08, bb09, bb10, bb11, bb12, bb13, bb21: rewritten with new choices. Key positions unchanged.
- c1214-bb28: new.

## For the lead
1. updates.js, s1214-b3, needs correcting. The APA table it cites (PMC7725154, checked) gives the 4-month then yearly schedule for glucose or HbA1C, lipids and metabolic syndrome criteria only. BMI is every visit for 6 months, then at least quarterly. Blood pressure has no fixed interval. The update puts weight, BMI and blood pressure on the 4-month and yearly schedule. Cards label the weight intervals "2004 schedule" and do not repeat the update's wording.
2. updates.js, s1214-b2: the 2016 change concerned neuropsychiatric events during quitting. From my own knowledge, not checked, bupropion still carries the antidepressant boxed warning on suicidality. Consider saying so. The cards specify which warning was removed.
3. a8 does not say how many criteria make the diagnosis, and no card covers it. Residents will need it, along with Asian waist and BMI cutoffs; an update box would help.
4. Left in the guide as the source has them, though internally inconsistent: 38 percent more high cholesterol in women beside 40 and 35 percent (a10), and 15 reviews beside a table adding to 16 (a1). IDF glucose of 110 stays in the a8 table.
5. Switching the antipsychotic is taught as the most effective metabolic step (b4, b5; d1214-bb13, c1214-bb14, c1214-bb18). Relapse risk on switching is not mentioned in the source and was not added.
6. The 51.53 note stays in a3, as align.json asks; it is not tested.

## Final checks
Node check: no errors. Overlap (N=7): 0 runs in all four files. Phrase grep: 0 hits.
