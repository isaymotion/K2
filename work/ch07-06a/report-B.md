# Report: ch07-06a JOB B

Files: g2.js, c2.js. Part title: "Endocrine, Immune, Neurologic, Genetic and Toxic Causes".
Overlap (N=7): g2.js 0 runs, c2.js 0 runs. Node self-check passes (block types, table widths, ids, tags, 5 choices).

## Sections (content words)
- b1 Adrenal Disease and Anabolic Steroids: about 425
- b2 Vasopressin, Lithium and Sodium: 489
- b3 Pregnancy, Parathyroid and Prolactin Tests: 369
- b4 Thyroid and Pancreatic Tests: 327 (short source)
- b5 Lupus and Other Inflammatory Disease: 346 (short source)
- b6 Autoimmune and Paraneoplastic Encephalopathy: 448
- b7 Neurologic Disease, Tumors and Head Trauma: 315 (short source)
- b8 Genetic Disorders and Nutritional Deficiency: 457
- b9 Toxicology: When and What to Test: 417
- b10 Reading Drug Screens and Alcohol Levels: 423

Cards: hy 10 topics / 111 items; dx 33; cs 36 (answers A-E 7/8/7/7/7); ph 6; fd 16.

## Missing from my chunk
- Table 7.6-1 (urine detection times): only its title is in s2.txt. The rows are the first lines of ch07-06b/src/s1.txt. I did not use them. b10 refers to "Table 7.6-1" but does not print it, so the 7.6b Job A draft must carry the table, or it should be moved to b10.

## Check first (from my own general knowledge, not verified)
1. Legal driving limit 80 mg/dL "in many states": all US states have a limit at or below this and Utah uses 50 mg/dL. Philippine limit differs (50 mg/dL for private drivers, to confirm). b10; hy b10.
2. Routine drug panel has no mention of fentanyl or other synthetic opioids, which standard opiate immunoassays miss. A safety gap. b9, b10; cs bb33, bb34.
3. Valproic acid and pregnancy: only "pregnancy test often obtained". Current guidance is stricter (avoid in people who can become pregnant unless nothing else works; contraception; some regulators also cover men). b3; cs bb08; hy b3.
4. Folate vs B12 metabolites: methylmalonic acid and homocysteine are given jointly for both. Methylmalonic acid rises in B12 deficiency, not in isolated folate deficiency; homocysteine rises in both. b8; cs bb28; hy b8.
5. Opiate detection: text says some metabolites up to 3 to 4 days; Table 7.6-1 (in 7.6b) gives shorter times for heroin, morphine and codeine. Apparent inconsistency. b10; hy b10.
6. High-risk background for drug screening (criminal record, adolescence, past sex work): dated and stigmatizing. Kept in neutral wording as "examples often listed". b9. Owner may want to remove it.
7. Dronabinol cannot be told from marijuana: true for the screen, but specialized testing for other cannabinoids can separate them. b10; cs bb35; hy b10.
8. Huntington testing: nothing on genetic counseling before predictive testing, and no repeat-number thresholds. b8; dx bb25.
9. Prolactin after seizure: no timing (usually quoted as 10 to 20 minutes) or note that a normal level does not exclude a seizure. b3; cs bb11.
10. Lithium monitoring: thyroid is tested "with history, symptoms or risk factors"; prior lithium is listed, but routine TSH and calcium monitoring during lithium is not stated here (may be in Job A or 7.6b). b3, b4.
11. Hyperparathyroidism on lithium in a "small percentage": newer estimates may be higher. b3; cs bb09.
12. Testosterone ratio cut-offs (4:1, 6:1): anti-doping practice uses 4:1 as the trigger for isotope testing; 6:1 is the older figure. b1; cs bb03.
13. Voltage-gated potassium channel complex antibodies: current practice tests LGI1 and CASPR2 themselves. b6.
14. Ultrasensitive hCG accurate 7 days after fertilization: looks optimistic, as implantation is often later. b3; hy b3; dx bb07.
15. Low TSH is read only as hyperthyroidism; central hypothyroidism is not mentioned. b4; cs bb13.
16. Pretreatment with second-generation antipsychotics before steroids: evidence thought to be limited. Hedge kept. b5; cs bb17.
17. PET named as the main malignancy test; CT or other targeted tests usually come first. b7.
18. Normal prolactin 5 to 20 ng/mL is given once for all; laboratories use sex-specific ranges. b3.
19. Terms: "alcohol abuse", "substance abuse", "dependence" are older terms; I mostly wrote "misuse". "Mass spectroscopy" kept (usual term: spectrometry). b1, b9.

No lab value or unit looked garbled. CSF values in the encephalitis case (18 cells/μL, 74 mg/dL) are as printed.

## My own additions
- Current-term note: central DI is now "AVP deficiency", nephrogenic DI "AVP resistance" (b2 table note).
- One-line meaning of DI (large volumes of dilute urine) and of high MCV (larger red cells). b2, b9.
- "Driving limits differ by place" (b10 table note).
- Cs stems are invented. Invented values: T:E ratio 7:1 (bb03), prolactin 38 ng/mL (bb10), BAL 250 mg/dL in a new patient (bb36).
- b10 caution advises checking the medication list before confronting a patient: my inference from the false-positive facts.
- b8 and b2 case points and the b7 "do not put weight loss down to depression" line are teaching inferences.
