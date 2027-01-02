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
    version: '9.0.1',
    date: '2027-01-02',
    title: 'Label on update boxes',
    items: [
      { type: 'correction', text: 'Update boxes now say that they are not from the printed book. They named the wrong edition before.' }
    ]
  },
  {
    version: '9.0.0',
    date: '2027-01-02',
    title: 'Suicide, psychiatric emergencies and the anxiety disorders',
    items: [
      { type: 'chapter', text: 'Section 31.1: who is at risk of suicide, how to ask, how to plan for safety, and what prevention and postvention do, with the WHO 2021 and US 2024 figures.', ch: 'ch31-01' },
      { type: 'chapter', text: 'Section 31.2: treatment of the suicidal person, from assessment and safety planning to therapies, medicines, hospital care and liability.', ch: 'ch31-02' },
      { type: 'chapter', text: 'Section 31.3a: the emergency psychiatric interview, medical causes, and the calm and safe handling of agitation.', ch: 'ch31-03a' },
      { type: 'chapter', text: 'Section 31.3b: intoxication, withdrawal, abuse, sexual assault and legal duties in the emergency service, with Philippine reporting laws beside the US rules.', ch: 'ch31-03b' },
      { type: 'chapter', text: 'Section 14.1: fear, anxiety and disorder, and how the anxiety disorders changed in DSM-5.', ch: 'ch14-01' },
      { type: 'chapter', text: 'Section 14.2: how each anxiety disorder presents, and how to tell them apart.', ch: 'ch14-02' },
      { type: 'chapter', text: 'Section 14.3: how common the anxiety disorders are and who gets them, with the Global Burden of Disease 2023 update.', ch: 'ch14-03' },
      { type: 'chapter', text: 'Section 14.4: transmitters, hormones, neuropeptides, genes and inflammation in anxiety.', ch: 'ch14-04' },
      { type: 'chapter', text: 'Section 14.5a: the fear circuits, from the amygdala to the prefrontal cortex.', ch: 'ch14-05a' },
      { type: 'chapter', text: 'Section 14.5b: what brain scans show in each anxiety disorder, and why they do not diagnose one.', ch: 'ch14-05b' },
      { type: 'chapter', text: 'Section 14.6: cognitive behavioral therapy and exposure, explained step by step.', ch: 'ch14-06' },
      { type: 'chapter', text: 'Section 14.7: medicines and other physical treatments for anxiety. Correction: glaucoma is not a contraindication to beta-blockers.', ch: 'ch14-07' },
      { type: 'correction', text: 'Section 7.7a: what the EEG-based concussion measure is cleared for. It is an aid and not a stand-alone test.', ch: 'ch07-07a' },
      { type: 'correction', text: 'Section 8.1a: PANS and PANDAS, with the 2025 report of the American Academy of Pediatrics.', ch: 'ch08-01a' },
      { type: 'correction', text: 'Section 58.2: when it is acceptable to search for a patient online.', ch: 'ch58-02' },
      { type: 'correction', text: 'Section 58.1: the Dusky standard asks about present ability and rational understanding.', ch: 'ch58-01' },
      { type: 'correction', text: 'Section 7.9a: the first use of television in psychiatry was in 1959.', ch: 'ch07-09a' },
      { type: 'correction', text: 'Section 12.17b: how ICD-11 classifies catatonia.', ch: 'ch12-17b' }
    ]
  },
  {
    version: '8.0.0',
    date: '2027-01-02',
    title: 'Sections 7.7, 7.9 to 7.11, 12.1 and 12.3 to 12.9',
    items: [
      { type: 'chapter', text: 'Section 7.7a: how to read a quantitative EEG, and why it does not diagnose a psychiatric disorder. Neurofeedback for ADHD showed no benefit when raters were blinded.', ch: 'ch07-07a' },
      { type: 'chapter', text: 'Section 7.7b: quantitative EEG in dementia, pain, psychosis, anesthesia and drug studies, and a theory of consciousness.', ch: 'ch07-07b' },
      { type: 'chapter', text: 'Section 7.9a: email, video visits, apps and electronic records, with the US rules for 2026 and 2027 on Medicare video visits and controlled drugs by telemedicine.', ch: 'ch07-09a' },
      { type: 'chapter', text: 'Section 7.9b: privacy, breaches, consent, honest notes and problematic internet use. Online CBT with a therapist now compares well with CBT in person.', ch: 'ch07-09b' },
      { type: 'chapter', text: 'Section 7.10: cultural and structural competency, the CLAS standards and how a service measures itself. Update: the US language access order was revoked in 2025.', ch: 'ch07-10' },
      { type: 'chapter', text: 'Section 7.11: errors, drug name mix-ups, restraint, handoffs and disclosure. Corrections on adverse events, suicide in hospital, resident hours and psychotherapy notes.', ch: 'ch07-11' },
      { type: 'chapter', text: 'Section 12.1: a short overview of schizophrenia, with the first drug that does not block dopamine receptors.', ch: 'ch12-01' },
      { type: 'chapter', text: 'Section 12.3a: how common schizophrenia is and how it runs in different countries. Corrected prevalence figures, and the debate on outcome in poorer countries.', ch: 'ch12-03a' },
      { type: 'chapter', text: 'Section 12.3b: physical illness, substance use, early death, clinical high risk and costs, with current pooled figures.', ch: 'ch12-03b' },
      { type: 'chapter', text: 'Section 12.4: family and twin studies, common variants, copy number variants and sequencing, with the 2022 genome-wide results and newer twin figures.', ch: 'ch12-04' },
      { type: 'chapter', text: 'Section 12.5a: how to judge a cause, and the risks linked with birth, city life, migration, cannabis and adversity.', ch: 'ch12-05a' },
      { type: 'chapter', text: 'Section 12.5b: how psychosis begins, why follow-up studies disagree, and what predicts a lasting illness.', ch: 'ch12-05b' },
      { type: 'chapter', text: 'Section 12.6: what postmortem and molecular studies show. Correction: which gene makes which GABA enzyme.', ch: 'ch12-06' },
      { type: 'chapter', text: 'Section 12.7: CT, MRI and diffusion MRI from high risk to chronic illness, and what the findings mean for a patient.', ch: 'ch12-07' },
      { type: 'chapter', text: 'Section 12.8: how functional MRI works and what it shows, with the 2016 warning on false positives.', ch: 'ch12-08' },
      { type: 'chapter', text: 'Section 12.9a: PET and SPECT methods and the dopamine findings. Corrections: the main change lies before the synapse, and how to read the depletion test.', ch: 'ch12-09a' },
      { type: 'chapter', text: 'Section 12.9b: other transmitters, D2 occupancy and dosing, and the limits of scans in the clinic.', ch: 'ch12-09b' }
    ]
  },
  {
    version: '7.0.0',
    date: '2027-01-02',
    title: 'Chapters 8 and 9: signs and symptoms of psychiatric disorders, DSM-5 and ICD-11; fourth quality pass',
    items: [
      { type: 'chapter', text: 'Chapter 8a: why signs and symptoms need a wide clinical view, what shapes them, and disturbances in the flow and form of thought. Two corrections: the serotonin transporter gene, and how few treated patients met Axis II criteria.', ch: 'ch08-01a' },
      { type: 'chapter', text: 'Chapter 8b: delusions, judgment, insight, hallucinations, body image, consciousness and dissociation. Corrections on transient global amnesia and akinetic mutism; current facts on body dysmorphic disorder and cosmetic treatment.', ch: 'ch08-01b' },
      { type: 'chapter', text: 'Chapter 8c: disturbances of the self, memory, language, will, mood and anxiety, with all the named phobias. Updates on prolonged grief disorder, panic attack rates, ECT and memory, and current gender terms.', ch: 'ch08-01c' },
      { type: 'chapter', text: 'Chapter 8d: sleep, appetite, energy, appearance, aggression, illness behavior, motor signs and drug-induced movement disorders. Safety updates: NMS and serotonin syndrome, functional seizures, sleep drugs and complex sleep behaviors.', ch: 'ch08-01d' },
      { type: 'chapter', text: 'Section 9.1a: how psychiatric classification grew, and how DSM-5 was built, tested and changed.', ch: 'ch09-01a' },
      { type: 'chapter', text: 'Section 9.1b: the debates on DSM-5, RDoC and dimensional diagnosis, with the 2026 roadmap for the next DSM.', ch: 'ch09-01b' },
      { type: 'chapter', text: 'Section 9.2a: what the ICD is for, its history and how it compares with DSM. Two corrections: which editions were compared in 2009, and which system psychiatrists use most.', ch: 'ch09-02a' },
      { type: 'chapter', text: 'Section 9.2b: the ICD-11 mental disorders chapter, disorder by disorder, with the released rules for schizophrenia, grief and personality disorder.', ch: 'ch09-02b' },
      { type: 'correction', text: 'Correction: in the first hours of an ischemic stroke, diffusion MRI detects far more than CT; CT still comes first to rule out bleeding.', ch: 'ch07-06b' },
      { type: 'correction', text: 'Correction: the BASIS-24 has six subscales, self-harm among them. Also, how an AIMS total is scored in trials.', ch: 'ch07-08a' },
      { type: 'update', text: 'Updates: HIPAA covers paper and spoken information too; later Supreme Court rulings on intellectual disability, dementia and juvenile life sentences.', ch: 'ch58-01' },
      { type: 'update', text: 'Update: the fourth topic of the Jonsen model is called contextual features.', ch: 'ch58-02' },
      { type: 'update', text: 'Update: why one source says 90 percent and another 46 percent of people who die by suicide had a mental disorder.', ch: 'ch13-05' }
    ]
  },
  {
    version: '6.0.0',
    date: '2027-01-02',
    title: 'Sections 7.3 to 7.5, 12.10, 12.11, 13.1, 13.2 and 13.8; third quality pass',
    items: [
      { type: 'feature', text: 'Listen: the recorded Isabella voice is coming to Kaplan Comprehensive. Choose Isabella under the voice settings; it needs internet. Sections are being recorded now, and any section without a clip yet is read by the device voice.' },
      { type: 'chapter', ch: 'ch13-08a', text: 'New: 13.8 Mood Disorders: Neurobiology, in two parts. Circuits, stress, monoamines, GABA and glutamate (13.8a); neuroplasticity, hormones, sleep, imaging and inflammation (13.8b).', href: '#/c/ch13-08a/guide', link: 'Open 13.8a' },
      { type: 'chapter', ch: 'ch13-01a', text: 'New: 13.1 Mood Disorders: Historical Introduction and Conceptual Overview, in two parts (scope, definitions and history; models of depression and the integrative synthesis), and 13.2 Mood Disorders: Epidemiology. Chapter 13 is now complete.', href: '#/c/ch13-01a/guide', link: 'Open 13.1a' },
      { type: 'chapter', ch: 'ch12-10', text: 'New: 12.10 Neurocognition in Schizophrenia and 12.11 Phenotypes of Psychosis (B-SNIP and the psychosis Biotypes).', href: '#/c/ch12-10/guide', link: 'Open 12.10' },
      { type: 'chapter', ch: 'ch07-03', text: 'New: 7.3 Practice Guidelines in Psychiatry, 7.4 Neuropsychological Assessment of Adults (two parts) and 7.5 Personality Assessment of Adults (two parts). Published tests are described, never reproduced.', href: '#/c/ch07-03/guide', link: 'Open 7.3' },
      { type: 'update', text: '26 update boxes in the new sections, each checked against a current source: depression genetics (697 associations at 635 loci, 2025; candidate genes such as 5-HTTLPR not supported), learned helplessness revised by its authors (2016), zuranolone, brexanolone and esketamine status, the negative lithium and infliximab trials, NESARC-III prevalence figures, cognitive remediation (130 trials, 2021), no approved drug for cognition in schizophrenia (iclepertin, 2025), xanomeline-trospium, WAIS-5 (2024), MMPI-3 (2020), valproate where pregnancy is possible, and the 2018 closure of the National Guideline Clearinghouse.' },
      { type: 'correction', text: 'Corrections in the new sections: the TRH test dose is 500 micrograms, not mg; lamotrigine was approved for bipolar maintenance in 2003; bipolar II needs a major depressive episode as well as hypomania; the TBI severity table follows the VA/DoD classification (altered consciousness up to 24 hours in mild injury); the Rorschach dates from 1921 and the TAT from Morgan and Murray, 1935.' },
      { type: 'update', text: 'Third quality pass on earlier sections, 11 new boxes: when to dialyze in lithium poisoning (EXTRIP 2015), current US thresholds for holding clozapine, QTc numbers, seafood allergy is not a contrast risk, methylmalonic acid points to B12 and not folate (7.6); ASRM scoring, SAPS and SANS item counts, MoCA cut-off and training rule (7.8); 287 schizophrenia loci and the fate of the candidate genes (12.16); the four problem areas of IPT and the COBRA trial of behavioral activation (13.4).' }
    ]
  },
  {
    version: '5.0.0',
    date: '2027-01-02',
    title: 'Sections 58.1 and 58.2: clinical-legal issues and ethics in psychiatry',
    items: [
      { type: 'chapter', ch: 'ch58-02', text: 'New: 58.2 Ethics in Psychiatry. Schools of ethical thought, the basic principles with clinical examples, a stepwise approach to dilemmas, and practice standards on boundaries, confidentiality, consent, dual roles, opinions on people not examined, duties to third parties and impairment.', href: '#/c/ch58-02/guide', link: 'Open 58.2' },
      { type: 'chapter', ch: 'ch58-01', text: 'New: 58.1 Clinical-Legal Issues in Psychiatry. Informed consent and capacity, involuntary treatment, confidentiality and privilege, malpractice, expert testimony, criminal competencies, the insanity defense, and children and the law.', href: '#/c/ch58-01/guide', link: 'Open 58.1' },
      { type: 'update', text: '13 update boxes in the two sections. Philippine rules under the Mental Health Act (RA 11036): written informed consent, treatment without consent only in an emergency or impaired capacity with review every 15 days, supported decision making, confidentiality and its exceptions, and the psychotherapist privilege in Rule 130. Also the Goldwater Rule (Section 7.3, 1973; reaffirmed 2017), Tarasoff I and II, the US federal insanity test since 1984, and where aid in dying is legal in the United States.' },
      { type: 'correction', text: 'Corrections: Percival\'s Medical Ethics appeared in 1803; the US Data Bank has no minimum payment for reporting; the confession case is Colorado v. Connelly; the juvenile rulings are In re Gault (1967) and In re Winship (1970).' }
    ]
  },
  {
    version: '4.0.0',
    date: '2027-01-02',
    title: 'Sections 7.6a-b, 7.8a-b, 12.16 and 13.4, and a second quality pass',
    items: [
      { type: 'chapter', ch: 'ch07-06a', text: 'New: 7.6a Medical Assessment and Laboratory Testing I. History and examination clues, and the laboratory work-up by system when a medical cause of psychiatric symptoms is suspected.', href: '#/c/ch07-06a/guide', link: 'Open 7.6a' },
      { type: 'chapter', ch: 'ch07-06b', text: 'New: 7.6b Medical Assessment and Laboratory Testing II. Drug screens and overdose labs, brain imaging and EEG, ECT clearance, the ECG, metabolic monitoring and drug levels.', href: '#/c/ch07-06b/guide', link: 'Open 7.6b' },
      { type: 'chapter', ch: 'ch07-08a', text: 'New: 7.8a Psychiatric Rating Scales I. What scales can and cannot do, reliability and validity, and the general, side-effect, diagnostic and broadband measures.', href: '#/c/ch07-08a/guide', link: 'Open 7.8a' },
      { type: 'chapter', ch: 'ch07-08b', text: 'New: 7.8b Psychiatric Rating Scales II. The scales for psychosis, depression, mania, anxiety, trauma, OCD, substance use, eating, cognition, personality and childhood disorders.', href: '#/c/ch07-08b/guide', link: 'Open 7.8b' },
      { type: 'chapter', ch: 'ch12-16', text: 'New: 12.16 Psychosis as a Defining Dimension in Schizophrenia. Categories and dimensions, family and genetic studies, biomarkers, the psychosis continuum and psychosis in personality disorders.', href: '#/c/ch12-16/guide', link: 'Open 12.16' },
      { type: 'chapter', ch: 'ch13-04', text: 'New: 13.4 Mood Disorders: Intrapsychic and Interpersonal Aspects. Psychodynamic, cognitive and interpersonal theories of depression and mania.', href: '#/c/ch13-04/guide', link: 'Open 13.4' },
      { type: 'update', text: '18 update boxes in the new sections, among them: the current HIV testing sequence (no Western blot), routine opiate screens miss fentanyl, how to read an acetaminophen level, clozapine monitoring by ANC alone, HLA testing before carbamazepine and oxcarbazepine, tighter valproate rules, CAPS-5 and PCL-5, and the real transition rates from high-risk states.' },
      { type: 'correction', text: 'Corrections in the new sections: organophosphate and carbamate insecticides cause cholinergic (not anticholinergic) toxicity; the BDI tops out at 63; Criterion A of schizophrenia needs one core psychotic symptom; ambulatory schizophrenia was Zilboorg\'s term; the self psychologist is Heinz Kohut.' },
      { type: 'update', text: 'Second quality pass on 13.5, 13.6 and 12.17: 10 more update boxes. Lithium is dangerous in overdose, so plan the supply (13.5); what the Gotland study did and did not show; the 2016 psilocybin study gave two doses; kappa-opioid antagonists failed in phase 3; the tDCS and add-on antipsychotic trials in detail; pregabalin and gabapentin warnings; vortioxetine in GAD; current PTSD guidance; and paraphrenia dates from Kraepelin\'s eighth edition.' }
    ]
  },
  {
    version: '3.0.0',
    date: '2027-01-02',
    title: 'Six new entries: 13.7, 12.13, 12.14, 12.15a, 12.15b and 7.2',
    items: [
      { type: 'chapter', ch: 'ch13-07', text: 'New: 13.7 Mood Disorders: Psychotherapy. Models and evidence, CBT for depression step by step, and therapy added to medication in bipolar disorder.', href: '#/c/ch13-07/guide', link: 'Open 13.7' },
      { type: 'chapter', ch: 'ch12-13', text: 'New: 12.13 Psychiatric Rehabilitation. Housing First, Individual Placement and Support, and digital tools.', href: '#/c/ch12-13/guide', link: 'Open 12.13' },
      { type: 'chapter', ch: 'ch12-14', text: 'New: 12.14 Medical Health in Schizophrenia. The mortality gap, risk factors, metabolic monitoring and integrated care.', href: '#/c/ch12-14/guide', link: 'Open 12.14' },
      { type: 'chapter', ch: 'ch12-15a', text: 'New: 12.15a Recovery in Schizophrenia I. Definitions and the journey of recovery.', href: '#/c/ch12-15a/guide', link: 'Open 12.15a' },
      { type: 'chapter', ch: 'ch12-15b', text: 'New: 12.15b Recovery in Schizophrenia II. Services, evidence, the psychiatrist\'s role and peer support.', href: '#/c/ch12-15b/guide', link: 'Open 12.15b' },
      { type: 'chapter', ch: 'ch07-02', text: 'New: 7.2 The Psychiatric Report. What goes in each part of the written report.', href: '#/c/ch07-02/guide', link: 'Open 7.2' },
      { type: 'update', text: '14 update boxes in the new sections, among them: metabolic monitoring at 4 months and then yearly (APA 2020), metformin started with olanzapine or clozapine, the varenicline boxed warning removed in 2016, recovery rates by definition (13.5% strict), and consent rules under the Philippine Mental Health Act.' },
      { type: 'correction', text: 'Corrections in the new sections: group psychoeducation used groups of 8 to 12 (not 30 to 50); Soteria ran from 1971 to 1983; visual hallucinations call for a medical work-up; clouding of consciousness points to delirium, not dementia.' }
    ]
  },
  {
    version: '2.2.1',
    date: '2027-01-02',
    title: 'Quality pass: 13.6, 13.5 and 12.17 checked against current sources',
    items: [
      { type: 'update', ch: 'ch13-06a', text: '13.6a: dose ranges checked against the CANMAT 2016 guideline (mirtazapine 15 to 45 mg, levomilnacipran 40 to 120 mg; TCAs second line) and a note on the disputed STAR*D remission figure (67% reported, 35% in a 2023 reanalysis).' },
      { type: 'update', ch: 'ch13-06b', text: '13.6b: injected olanzapine should not be given together with an injected benzodiazepine (US label); inhaled loxapine remains restricted to certified settings; cariprazine doses stop at 6 mg.' },
      { type: 'update', ch: 'ch13-06c', text: '13.6c: the usual lithium maintenance level is 0.60 to 0.80 mmol/L (ISBD/IGSLi 2019); the cariprazine maintenance trial was negative (2024); pregnancy risks of carbamazepine, topiramate and lithium.' },
      { type: 'update', ch: 'ch13-05', text: '13.5: current WHO figures (727,000 deaths in 2021), the 2008 FDA suicidality warning on antiepileptic drugs, safety planning, and consent rules under the Philippine Mental Health Act.' },
      { type: 'update', ch: 'ch12-17b', text: '12.17b: pooled transition risk in people at clinical high risk (25% at 3 years, 35% at 10 years); two cards no longer teach the 65 to 79% figure as typical.' },
      { type: 'correction', ch: 'ch12-17b', text: '12.17b: folie à deux was named by Lasègue and Jules Falret (1877), not Jean-Pierre Falret.' },
      { type: 'correction', ch: 'ch12-17a', text: '12.17a: Hollender and Hirsch (1964) is the correct spelling; DSM-5-TR uses about 1 month, not many days, to separate substance-induced from independent psychosis.' },
      { type: 'content', text: 'Six cases in 13.3a, 13.3c and 13.6c reworded after review (overlapping choices, a stem that misranked ziprasidone).' }
    ]
  },
  {
    version: '2.2.0',
    date: '2027-01-02',
    title: 'Sections 12.17 and 13.5: other psychotic disorders, and suicidal behavior in mood disorders',
    items: [
      { type: 'chapter', text: 'Section 12.17a, Other Psychotic Disorders I: Brief Psychotic, Schizophreniform and Delusional Disorders. 17 guide sections, 206 high-yield facts, 189 cards including 70 clinical cases with explanations, a pre-test and section checks.', ch: 'ch12-17a', href: '#/c/ch12-17a/guide', link: 'Open Section 12.17a' },
      { type: 'chapter', text: 'Section 12.17b, Other Psychotic Disorders II: Delusional Types, Schizoaffective, Substance-Induced and Medical Psychoses. 22 guide sections, 266 high-yield facts, 250 cards including 84 clinical cases with explanations, a pre-test and section checks.', ch: 'ch12-17b', href: '#/c/ch12-17b/guide', link: 'Open Section 12.17b' },
      { type: 'chapter', text: 'Section 13.5, Mood Disorders: Suicidal Behavior. 23 guide sections, 250 high-yield facts, 203 cards including 77 clinical cases with explanations, a pre-test and section checks, and 3 updates since the book.', ch: 'ch13-05', href: '#/c/ch13-05/guide', link: 'Open Section 13.5' },
      { type: 'update', text: 'Update boxes in 13.5 cover suicide risk in pregnancy and after birth, the antidepressant boxed warning for young adults, the randomized lithium trial, and the current esketamine label.' }
    ]
  },
  {
    version: '2.1.0',
    date: '2027-01-02',
    title: 'Section 13.6: drug treatment of depression and bipolar disorder',
    items: [
      { type: 'chapter', text: 'Section 13.6a, Mood Disorders, Pharmacologic Treatment I: Depression and Principles of Bipolar Care. 21 guide sections, 252 high-yield facts, 208 cards including 67 clinical cases with explanations, a pre-test and section checks, and 4 updates since the book.', ch: 'ch13-06a', href: '#/c/ch13-06a/guide', link: 'Open Section 13.6a' },
      { type: 'chapter', text: 'Section 13.6b, Mood Disorders, Pharmacologic Treatment II: Acute Mania and Bipolar Depression. 15 guide sections, 223 high-yield facts, 199 cards including 69 clinical cases with explanations, a pre-test and section checks, and 4 updates since the book.', ch: 'ch13-06b', href: '#/c/ch13-06b/guide', link: 'Open Section 13.6b' },
      { type: 'chapter', text: 'Section 13.6c, Mood Disorders, Pharmacologic Treatment III: Maintenance, Bipolar II and Comorbidity. 12 guide sections, 160 high-yield facts, 161 cards including 54 clinical cases with explanations, a pre-test and section checks, and 3 updates since the book.', ch: 'ch13-06c', href: '#/c/ch13-06c/guide', link: 'Open Section 13.6c' },
      { type: 'update', text: 'Update boxes in 13.6 cover cariprazine and lumateperone as add-ons in depression, esketamine without an oral antidepressant, the MAOI washout, lumateperone in bipolar depression, the lithium and suicide trial, the 8-week versus 52-week antidepressant trial, and two safety checks the book leaves out: valproate in women who could become pregnant and HLA-B*1502 testing before carbamazepine. Printed dose ranges that could not be checked overnight stay in the tables but are not tested.' }
    ]
  },
  {
    version: '2.0.0',
    date: '2027-01-02',
    title: 'First clinical sections: the interview, schizophrenia and mood disorders',
    items: [
      { type: 'chapter', text: 'Section 7.1a, Psychiatric Interview and Mental Status Examination I: Principles, History and Examination. 23 guide sections, 308 high-yield facts, 291 cards including 101 clinical cases with explanations, a pre-test and section checks and 6 updates since the book.', ch: 'ch07-01a', href: '#/c/ch07-01a/guide', link: 'Open Section 7.1a' },
      { type: 'chapter', text: 'Section 7.1b, Psychiatric Interview and Mental Status Examination II: Formulation, Techniques and Difficult Interviews. 14 guide sections, 187 high-yield facts, 165 cards including 65 clinical cases with explanations, a pre-test and section checks and 3 updates since the book.', ch: 'ch07-01b', href: '#/c/ch07-01b/guide', link: 'Open Section 7.1b' },
      { type: 'chapter', text: 'Section 12.2a, Phenomenology of Schizophrenia I: Diagnostic Criteria and Psychotic Symptoms. 13 guide sections, 158 high-yield facts, 196 cards including 69 clinical cases with explanations, a pre-test and section checks and 2 updates since the book.', ch: 'ch12-02a', href: '#/c/ch12-02a/guide', link: 'Open Section 12.2a' },
      { type: 'chapter', text: 'Section 12.2b, Phenomenology of Schizophrenia II: Negative Symptoms, Disorganization and Associated Features. 21 guide sections, 255 high-yield facts, 250 cards including 85 clinical cases with explanations, a pre-test and section checks and 1 update since the book.', ch: 'ch12-02b', href: '#/c/ch12-02b/guide', link: 'Open Section 12.2b' },
      { type: 'chapter', text: 'Section 12.12, Schizophrenia: Pharmacologic Treatment. 19 guide sections, 255 high-yield facts, 247 cards including 88 clinical cases with explanations, a pre-test and section checks and 6 updates since the book.', ch: 'ch12-12', href: '#/c/ch12-12/guide', link: 'Open Section 12.12' },
      { type: 'chapter', text: 'Section 13.3a, Mood Disorders, Clinical Features I: Moods, Depressive and Manic Syndromes. 18 guide sections, 246 high-yield facts, 254 cards including 87 clinical cases with explanations, a pre-test and section checks and 2 updates since the book.', ch: 'ch13-03a', href: '#/c/ch13-03a/guide', link: 'Open Section 13.3a' },
      { type: 'chapter', text: 'Section 13.3b, Mood Disorders, Clinical Features II: Depressive and Bipolar Disorders. 29 guide sections, 357 high-yield facts, 318 cards including 109 clinical cases with explanations, a pre-test and section checks and 2 updates since the book.', ch: 'ch13-03b', href: '#/c/ch13-03b/guide', link: 'Open Section 13.3b' },
      { type: 'chapter', text: 'Section 13.3c, Mood Disorders, Clinical Features III: Differential Diagnosis. 12 guide sections, 153 high-yield facts, 163 cards including 54 clinical cases with explanations, a pre-test and section checks.', ch: 'ch13-03c', href: '#/c/ch13-03c/guide', link: 'Open Section 13.3c' },
      { type: 'update', text: 'These sections keep the textbook’s content as printed. Where a figure, dose or criterion could not be checked against a current source overnight, it stays in the study guide but is not used as a card or case answer. Verified corrections and newer facts are in the update boxes.' }
    ]
  },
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
