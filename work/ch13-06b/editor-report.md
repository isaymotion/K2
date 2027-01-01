# ch13-06b editor report

## Counts
Sections 15; hy items 223 (15 topics); dx 90; cs 69; ph 12; fd 28. extras.json written (17 glossary terms, 8 pretest cases, mood-stabilizer look-alike table, heatmap in s1306b-b6).

## Checks done
Every section and card was compared with s1.txt and s2.txt. Tables 13.6-4, 13.6-5 and 13.6-7 were checked against the page images, and 13.6-6 against the extracted text.

## Fixes (59 logged edits, plus the tDCS spelling throughout)
- Voice: removed the remarks about print errors and about the printed tables (a1 "cluster", a5 cariprazine range, b2 lumateperone "went to print", b6 "EPS"), the "named later" note on zonisamide (a3) and "described as" (p-bb05).
- Fidelity: restored the hedge on atypicals and depressive symptoms (a5). Zonisamide and tiagabine are now stated plainly as not recommended (a3).
- Valproate and pregnancy: pointers or warnings in a3 (new caution callout), a8 (table and exam callout), b6; hy a3, hy a8; d-aa39, d-aa47 (new), d-bb39; c-bb29.
- Carbamazepine and HLA-B*1502: a2, a9; hy a2; d-aa48 (new); c-aa37.
- Lithium and suicide trial: b1 pointer; hy b1, d-bb04.
- Lumateperone: a5 and b2 keep the review statement with a pointer to the update; hy b2, d-bb12 and c-bb30 teach the approval.
- 8-week rule: the statement stays in b6 with a pointer; the exam callout, hy b6, d-bb36 and c-bb31 teach that duration is unsettled.
- Unverified facts kept in the guide without bold, and removed from cards: Swedish registry 2.8 (hy b3, f-bb03), tDCS NNT 2.69 (hy b4, f-bb10), loxapine REMS (hy a7, f-aa11), cariprazine maintenance data (hy b5, d-bb33, c-bb25). The cariprazine 1.5 to 12 mg range was never a card answer. No card tests the olanzapine-fluoxetine line.
- Duplicate: p-bb01 repeated p-aa02 and now covers olanzapine with other SSRIs.
- Pronouns: c-aa10, c-aa15, c-bb18.

## Cases changed
- Choices changed: c-bb25 (answer no longer rests on maintenance data; index still 3) and c-bb31 (trial findings replace the 8-week rule; index still 1).
- Patient changed to a man, choices and answer unchanged: c-aa34 (key offers lithium or valproate) and c-aa37 (key is carbamazepine).
- No case has a woman of childbearing age given or keyed to valproate. c-bb29 has divalproex only as a wrong choice, and its explanation gives the warning.

## Left for the lead
1. IM olanzapine with a parenteral benzodiazepine: the source recommends lorazepam with antipsychotics and lists IM olanzapine, with no warning about the combination (a7; hy a7; d-aa37; c-aa27, which uses oral lorazepam; c-aa29). Consider a verified update.
2. Valproate: the source gives no upper serum limit while advising going above 94 ug/mL (a3; d-aa16; c-aa09).
3. c-bb10 keys "an SSRI" as the lower-switch add-on. This is inferred from the higher risk of TCAs, MAOIs and possibly SNRIs, not stated directly.
4. The source prints "tCDS". I used tDCS, as align.json does. This is the one source spelling I changed.
5. Lumateperone review wording stays in the a5 and b2 guide notes, as the editor rules require. Change it there if you want no mention of the review at all.
6. App display: plain() in k2/js/app.js strips single asterisks, so HLA-B*1502 may show as HLA-B1502 in plain-text views. More serious: the a3 box in updates.js has HLA-B*1502 twice in one string, and fmt() will read the two single asterisks as italics, dropping them and italicising the text between. Reword one mention there (for example "this allele"). No g or c string has two. I did not touch the app or updates.js.

## Final checks
Overlap (N=7): 0 runs in g1, g2, c1, c2 and extras.json. Self-check: no errors (ids, gaps, 5 choices, answers, block types, row widths, bold pairs). Voice grep: 0 hits for the listed phrases; only "(see the update)" pointers remain.
