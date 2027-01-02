# ch12-03b job A report

Overlap (N=7): g1.js 0 runs, c1.js 0 runs. Self-check: both parse, no bad blocks, ids in order.

## Sections, word counts and card counts
```
s1203b-a1 Why outcome varies between settings 615
s1203b-a2 Physical disease in schizophrenia 435
s1203b-a3 Substance use and schizophrenia 422
s1203b-a4 Excess mortality and suicide 499
s1203b-a5 Offending and victimization 408
s1203b-a6 Clinical high risk for psychosis 423
s1203b-a7 Psychotic experiences in the general population 360
s1203b-a8 Economic costs 493
s1203b-a9 Disability and social costs 385
s1203b-a10 Where epidemiology is heading 433
s1203b-a11 Early treatment and prevention 368
hy 11
dx 38
cs 41
ph 3
fd 21
hy items 13,12,12,14,10,13,11,10,10,10,11 pos 8,9,7,8,9 tags Why outcome varies|Physical disease|Substance use|Mortality|Offending and victimization|Clinical high risk|Psychotic experiences|Economic costs|Social costs|Early services|Research directions
```
No case blocks: the source has no vignettes. Words include table cells and callouts.

## Needs checking, most likely corrections first
"Recall" = my recollection of the underlying paper, not checked against it.

1. Cannabis "twofold" (a3; d-aa12 and c-aa10 do not use the number). Garbled in print: the doubling is attached to people who already have schizophrenia. I drafted it as the risk in cannabis users, the only reading that makes sense.
2. Gross national product 7 to 12 percent (a8 opening paragraph). The printed sentence makes schizophrenia direct costs, 1.6 to 2.6 percent of health spending, equal 7 to 12 percent of GNP. Impossible; probably health spending as a share of GNP. Drafted as a note saying the wording is unclear; no card uses it. This is the only mention of "the book".
3. Life expectancy 65.7 years (a4; hy a4). Recall: the pooled paper (Hjorthoj 2017) gives 64.7. Also check the "247,603 patients" figure, and the study counts, which add to 13 here (1+1+1+7+3); recall 11 studies.
4. Life expectancy loss of 18.7 years (men) and 16.3 (women) (a2; hy a2). The source credits this to CVD. Recall: the Danish figures are all-cause. They also sit beside 14.5 years lost in a4; different methods, not reconciled in the source.
5. SMR 2.54 called recent (a2; hy a2). Recall: the well-known pooled all-cause value is 2.58 (Saha 2007). Source paper unclear; elsewhere 2.6 is printed (a4).
6. SIPS name (a6 table; f-aa11 uses the abbreviation only). Printed as Structured "Assessment"; the instrument is the Structured Interview for Psychosis-Risk Syndromes. Kept as printed.
7. BIPS (a6; hy a6; d-aa23; distractor in c-aa23, c-aa24, c-aa26, c-aa34). Printed as "episodes"; usual names are brief intermittent psychotic syndrome (SIPS) or BLIPS (CAARMS).
8. CAARMS: I wrote "Mental States" (plural, the usual title); the source prints the singular.
9. Main cause of early death (a2, a4; c-aa05, d-aa07). CVD is called the main cause, while suicide is 28 percent of the excess; no CVD share is given. Suicide is "equal to" major depression in one place and "nearly as high" in another; both kept (a2, a4).
10. Suicide risk "22 times" (a4), SMR 9.6 and 6.8 (a4; c-aa17) and RR 23.8 in China (a4) differ widely. Methods and periods differ; kept with their labels.
11. Loss least in Asia, yet life expectancy lowest in Asia and Africa (a4; hy a4). Possible if baseline life expectancy is lower; kept.
12. DUP: US median "1 to 3 years" (a11; hy a11; d-aa34). A range given as a median. Recall: RAISE-ETP median was 74 weeks.
13. Illicit drug use disorder (a3; hy a3): 0.362 first episode and 0.197 "schizophrenia" are very close to the cannabis split of 0.356 and 0.208. Check the paper (Hunt 2018).
14. Global cannabis use 3.9 percent of adults (a3; hy a3). Probably dated; newer UN figures are higher.
15. Conversion 0.20 at 18 months then 0.19 at 24 (a6). A cumulative figure should not fall; likely separate study pools, as printed.
16. Indirect costs 45 to 85 percent (a8; hy a8; d-aa29). Recall: the review abstract says 50 to 85.
17. Victimization 38.6 and 16.4 percent (a5; d-aa20, c-aa20). The source phrase about women is ambiguous: women may be the group measured or only worse affected. Country and survey are not named. I wrote "women are especially affected".
18. World Health Survey country values (a7; f-aa16) have no percent sign in the source; I kept them unitless. The two WHO surveys give opposite income gradients; stated plainly (a7; c-aa31).
19. COVID-19 odds ratios (a2; d-aa09, c-aa09): comparison group is called healthy controls only for death. Early-pandemic data.
20. DSM-5 is cited for the psychosis-risk condition (a6; f-aa13). DSM-5-TR is current; I believe the placement is unchanged.
21. Prevention passage garbled: reducing cannabis use is said to improve mental health literacy. Drafted as two separate points (a11). CSC comparison is also printed twice over ("community care" and "usual care").
22. Denmark SMRs and Norway data (a4; f-aa07, f-aa08) are decades old. "Developing countries" is used throughout; many bodies now say low- and middle-income countries. Not noted in the draft.

## My own additions to check
- a3: current-term note that DSM-5-TR uses "substance use disorder". The only outdated-term note.
- a4, f-aa06, c-aa17: plain definition of the SMR.
- a6 table note: each time point pools its own studies, so dips can occur. An inference, not in the source.
- a7: dimensional questions give higher estimates; the source says only that yes/no questions often underestimate. Also the past-year versus lifetime comparison.
- a5: overrepresentation and a negligible attributable fraction can both be true because few people are involved.
- a9 and a11: the `steps` blocks are my ordering of the source's points. In a11 the family, school and primary care examples are mine. "Universal prevention is offered to everyone" is my definition.
- a10: short definition of a birth cohort.
- Clinical advice in the pearl and caution callouts is my application of the facts (for example asking about suicide when insight returns, asking all patients about assault, suspecting 22q11.2 from palate and heart findings). c-aa14 (contact within 7 days) and c-aa35 (household role) also apply the facts to management.
- a2: spelling changed to leukodystrophy and celiac (US spelling).
