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
    summary: 'Why brain science belongs in the psychiatric formulation: the advances changing the field, a case in which genetics and pharmacology shape the plan, a map of the neural sciences, and the limits of what is known.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-01a', number: '7.1a', title: 'Psychiatric Interview and Mental Status Examination I: Principles, History and Examination', short: 'Interview, History and MSE',
    summary: 'How to prepare for, open, conduct and close a first psychiatric interview, take the full history, and record the mental status examination with risk, insight, judgment and cognition.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-01b', number: '7.1b', title: 'Psychiatric Interview and Mental Status Examination II: Formulation, Techniques and Difficult Interviews', short: 'Formulation and Hard Interviews',
    summary: 'How to write a formulation, share recommendations, use helpful interview techniques, avoid obstructive ones, and handle psychosis, suicide and violence risk, deception, interpreters, recording, forensic work and video visits.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-02', number: '7.2', title: 'The Psychiatric Report and Outline for a Psychiatric Examination', short: 'Psychiatric report and outline',
    summary: 'How to write the psychiatric report: history from birth to adulthood, mental status examination, further studies, summary, diagnosis, prognosis, formulation and treatment plan.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-03', number: '7.3', title: 'Practice Guidelines in Psychiatry', short: 'Practice Guidelines',
    summary: 'How psychiatric practice guidelines began, how evidence is graded and turned into recommendations, how the APA writes and updates them, and their benefits, limits, barriers and legal standing.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-04a', number: '7.4a', title: 'Neuropsychological Assessment of Adults I: Foundations and Referral Questions', short: 'Neuropsych Testing: Foundations',
    summary: 'What neuropsychologists do, how signs map to brain systems, what makes a test score trustworthy, and how to frame referrals for head injury, early dementia, depression and surgery.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-04b', number: '7.4b', title: 'Neuropsychological Assessment of Adults II: Approaches, Domains and Feedback', short: 'Neuropsych Tests and Feedback',
    summary: 'Capacity and forensic questions, ethics, approaches to testing, mental status screens, remote testing, the main tests for each cognitive domain, validity testing, and how to give results.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-05a', number: '7.5a', title: 'Personality Assessment of Adults I: Purposes, Psychometrics and Objective Tests', short: 'Objective personality tests',
    summary: 'When to order personality testing, how to judge norms, validity and reliability, and how the MMPI-2, MMPI-3, PAI, MCMI-III, PID-5, NEO and rapid instruments compare.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-05b', number: '7.5b', title: 'Personality Assessment of Adults II: Projective Tests, Behavioral Assessment and Integrated Reports', short: 'Projective and Behavioral Tests',
    summary: 'How the Rorschach, TAT, sentence completion, rapid instruments, behavioral recording and the BPRS work, where each falls short, and how an integrated report answers a referral question.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-06a', number: '7.6a', title: 'Medical Assessment and Laboratory Testing I: Diagnostic Work-up', short: 'Medical Work-up and Lab Tests',
    summary: 'When to suspect a medical cause of psychiatric symptoms, and which examination findings and laboratory tests help you find it, from electrolytes and infection to hormones, antibodies and drug screens.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-06b', number: '7.6b', title: 'Medical Assessment and Laboratory Testing II: Drug Testing, Imaging and Treatment Monitoring', short: 'Drug Tests, Imaging, Monitoring',
    summary: 'Urine drug windows, toxins and overdose, CT, MRI and EEG, ECT clearance and the ECG, metabolic checks, and levels and safety tests for clozapine, mood stabilizers and antidepressants.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-07a', number: '7.7a', title: 'Quantitative Electroencephalography I: Methods and Diagnostic Applications', short: 'qEEG: Methods and Diagnosis',
    summary: 'How qEEG turns brain rhythms into age-based scores, maps and probable sources, what research has found in dementia, concussion, psychosis and ADHD, and why it is not accepted for psychiatric diagnosis.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-07b', number: '7.7b', title: 'Quantitative Electroencephalography II: Cognition, Treatment and Consciousness', short: 'qEEG II: Uses and Consciousness',
    summary: 'What qEEG shows in dementia, chronic pain, psychosis and anesthesia, how it is used in drug studies and neurofeedback, and a qEEG-based theory of consciousness.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-08a', number: '7.8a', title: 'Psychiatric Rating Scales I: Principles and General Scales', short: 'Rating scales I: general',
    summary: 'How to judge and choose psychiatric rating scales, with the general tools for function, side effects, diagnosis, screening and broadband testing.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-08b', number: '7.8b', title: 'Psychiatric Rating Scales II: Disorder-Specific Scales', short: 'Disorder-Specific Rating Scales',
    summary: 'Disorder-specific rating scales compared: what each measures, who rates it, how it is scored, and its limits, from the PANSS and PHQ-9 to the PCL-5, YBOCS, AUDIT, MoCA, CAM and CBCL.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-09a', number: '7.9a', title: 'Electronic Media in Psychiatry I: Communication, Telepsychiatry, the Internet and Records', short: 'Telepsychiatry, Internet, EHRs',
    summary: 'Email, phone, video visits, apps, the internet and electronic records in psychiatry: US privacy law, telepsychiatry evidence, online risks, gaming disorder, virtual reality therapy and record burden.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-09b', number: '7.9b', title: 'Electronic Media in Psychiatry II: Privacy, Clinical Use, Ethics and Problematic Internet Use', short: 'E-media: privacy, ethics, use',
    summary: 'Record sharing, HIPAA, breaches and ransomware, clinical uses and limits of email, video and virtual reality, consent and honest notes, problematic internet use, and the evidence for electronic care.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-10', number: '7.10', title: 'Cultural Competency in the Organization and Delivery of Psychiatric Care', short: 'Cultural Competency in Services',
    summary: 'How culture and social structure shape psychiatric care: disparities, training models, language access and CLAS standards, and how agencies and programs build and measure cultural competency.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch07-11', number: '7.11', title: 'Medical Error', short: 'Medical Error',
    summary: 'Types and causes of medical error in medicine and psychiatry, drug name mix-ups, restraint and suicide risk, safer handoffs, reporting without blame, disclosure, privacy and oversight.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch08-01a', number: '8a', title: 'Clinical Manifestations of Psychiatric Disorders I: Approach, Causes and Disturbances of Thinking', short: 'Approach, Causes and Thinking',
    summary: 'Why signs and symptoms need a broad clinical view: reliability, ambiguity, biologic and life-event influences, culture, and how to name disturbances in the flow, form and control of thought.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch08-01b', number: '8b', title: 'Clinical Manifestations of Psychiatric Disorders II: Thought Content, Judgment, Perception and Consciousness', short: 'Delusions, Perception, Awareness',
    summary: 'Delusions and other abnormal beliefs, judgment and insight, illusions and hallucinations, body image, levels and altered states of consciousness, and dissociation.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch08-01c', number: '8c', title: 'Clinical Manifestations of Psychiatric Disorders III: Self, Memory, Language, Will, Mood and Anxiety', short: 'Self, Memory, Mood and Anxiety',
    summary: 'How to recognize and name disturbances of the self, memory, language and will, and how to tell normal sadness, elation and anxiety from depression, mania, panic attacks and phobias.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch08-01d', number: '8d', title: 'Clinical Manifestations of Psychiatric Disorders IV: Somatic, Behavioral, Interpersonal and Motor Disturbances', short: 'Somatic, Behavior, Motor Signs',
    summary: 'Sleep, appetite, energy, sexual and appearance changes; aggression and self-injury; affect, personality, family and illness behavior; catatonia, tics, drug-induced movement disorders and compulsions.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch09-01a', number: '9.1a', title: 'Classification Systems for Mental Disorders I: History and the Making of DSM-5', short: 'Classification I: Toward DSM-5',
    summary: 'Key terms, the DSM-5 definition of mental disorder, the history of the DSM and ICD, and how DSM-5 was built, tested in field trials and changed.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch09-01b', number: '9.1b', title: 'Classification Systems for Mental Disorders II: Debates, RDoC and the Future', short: 'DSM-5 Debates and RDoC',
    summary: 'Criticism of DSM-5, conflicts of interest, brain circuits and RDoC, dimensional diagnosis in ICD-11 and the AMPD, updates up to DSM-5-TR, and lessons from the history of diagnosis.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch09-02a', number: '9.2a', title: 'ICD-11 and Mental Disorders I: History, Purpose and Comparison with DSM', short: 'ICD-11: History and DSM',
    summary: 'The WHO classification family, ICD history from causes of death to ICD-11, ICD-10 codes and versions, how ICD and DSM differ, and how clinical utility, culture and a new definition shaped the ICD-11 mental disorders chapter.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch09-02b', number: '9.2b', title: 'ICD-11 and Mental Disorders II: The Chapter, Its Disorders and Harmonization', short: 'ICD-11 Disorders and Harmonizing',
    summary: 'How ICD-11 organizes and describes mental disorders, what changed for psychotic, mood, stress, eating, addictive and personality disorders, and how far ICD and DSM can be brought together.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-01', number: '12.1', title: 'Schizophrenia and Other Psychotic Disorders: Introduction and Overview', short: 'Psychosis: introduction',
    summary: 'The course and heterogeneity of schizophrenia, what dopamine does and does not explain, symptom dimensions, and the case for early comprehensive care.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-02a', number: '12.2a', title: 'Phenomenology of Schizophrenia I: Diagnostic Criteria and Psychotic Symptoms', short: 'Criteria and Psychotic Symptoms',
    summary: 'How schizophrenia came to be defined, the current diagnostic criteria, why subtypes gave way to dimensions, and how to recognize and assess hallucinations and delusions.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-02b', number: '12.2b', title: 'Phenomenology of Schizophrenia II: Negative Symptoms, Disorganization and Associated Features', short: 'Negative and Disorganized Signs',
    summary: 'Negative symptoms and the deficit syndrome, disorganization and catatonia, depression and anxiety, trauma, obsessions, agitation, violence, suicide and insight in schizophrenia, with a full case history.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-03a', number: '12.3a', title: 'Global Burden of Schizophrenia I: Diagnosis, Frequency and Outcome across Cultures', short: 'Schizophrenia burden I',
    summary: 'Burden measures, history of the concept, diagnosis across cultures, prevalence and incidence, WHO studies, migrants, minorities, genetic isolates, and course and outcome in different countries.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-03b', number: '12.3b', title: 'Global Burden of Schizophrenia II: Comorbidity, Mortality, High Risk and Costs', short: 'Schizophrenia burden II',
    summary: 'Why outcome varies, medical and substance comorbidity, excess mortality and suicide, offending and victimization, clinical high risk, psychotic experiences, costs, and early treatment.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-04', number: '12.4', title: 'Genetics of Schizophrenia', short: 'Genetics of schizophrenia',
    summary: 'Family, twin and adoption evidence, common variants, copy number variants and sequencing in schizophrenia, how they converge on the synapse, and what to tell families.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-05a', number: '12.5a', title: 'Clinical Epidemiology of Psychosis I: Risk Factors and Early Signs', short: 'Psychosis Risk and Early Signs',
    summary: 'Genetic and environmental risks for psychosis, how to judge cause, and what birth factors, city upbringing, migration, cannabis, adversity and early signs do and do not show.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-05b', number: '12.5b', title: 'Clinical Epidemiology of Psychosis II: High-Risk Models, Course and a New Framework', short: 'Psychosis: risk, course, models',
    summary: 'How psychosis onset is studied, why outcome findings disagree, the varied course of psychosis, predictors of persistence, and neurodevelopmental, proneness-persistence-impairment and integrated models.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-06', number: '12.6', title: 'Cellular and Molecular Neuropathology of Schizophrenia', short: 'Neuropathology of Schizophrenia',
    summary: 'Postmortem and molecular findings in schizophrenia: brain regions, transmitter systems, energy use, development, epigenetics and inflammation, and what they can and cannot show.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-07', number: '12.7', title: 'Structural Brain Imaging in Schizophrenia', short: 'Structural Imaging',
    summary: 'CT, structural MRI and diffusion MRI findings in people at risk, in a first episode and with chronic schizophrenia, what they mean for patients and families, and where imaging research goes next.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-08', number: '12.8', title: 'Functional Brain Imaging in Schizophrenia', short: 'Functional Imaging',
    summary: 'How fMRI works, what can confound it, and what group studies show in schizophrenia and clinical risk: memory, emotion, connectivity, medication and genes.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-09a', number: '12.9a', title: 'Molecular Brain Imaging in Schizophrenia I: Methods and Dopamine', short: 'Imaging: Methods and Dopamine',
    summary: 'How PET and SPECT tracers measure dopamine synthesis, release, receptors and transporters, what the results show in schizophrenia, and why no scan can diagnose it.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-09b', number: '12.9b', title: 'Molecular Brain Imaging in Schizophrenia II: Other Transmitters, Drug Occupancy and Clinical Use', short: 'Other Targets and D2 Occupancy',
    summary: 'Imaging of serotonin, acetylcholine, glutamate, cannabinoid and other targets in schizophrenia, D2 occupancy and dosing, how occupancy is measured, and the links with genetics, MRI subtypes and clinical use.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-10', number: '12.10', title: 'Neurocognition in Schizophrenia', short: 'Cognition in Schizophrenia',
    summary: 'Cognitive deficits in schizophrenia: impaired domains and their tests, course from childhood to late life, links with symptoms and daily function, limited effect of medication, cognitive remediation, and choice of assessment tools.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-11', number: '12.11', title: 'Phenotypes of Psychosis', short: 'Phenotypes of Psychosis',
    summary: 'Why DSM psychosis diagnoses overlap in biology, how the B-SNIP laboratory tasks work, and how three biomarker-defined Biotypes differ from one another.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-12', number: '12.12', title: 'Schizophrenia: Pharmacologic Treatment', short: 'Schizophrenia: Drug Treatment',
    summary: 'How to choose, start, dose and monitor drugs for psychosis in schizophrenia, manage movement and metabolic side effects, use clozapine for resistant illness, and prevent relapse.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-13', number: '12.13', title: 'Psychiatric Rehabilitation', short: 'Psychiatric Rehabilitation',
    summary: 'Principles and history of psychiatric rehabilitation in schizophrenia, with Housing First, Individual Placement and Support, and technology tools such as FOCUS, SOAR and HORYZONS.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-14', number: '12.14', title: 'Medical Health in Schizophrenia', short: 'Medical Health in Schizophrenia',
    summary: 'How much earlier people with schizophrenia die, the medical illnesses and modifiable risk factors behind it, and how to prevent, monitor and treat them on antipsychotics.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-15a', number: '12.15a', title: 'Recovery in Schizophrenia I: Definitions and the Journey of Recovery', short: 'Recovery I: Definitions, Journey',
    summary: 'How recovery in schizophrenia is defined, why the recovery movement arose, the four stages of the journey, the medical and recovery models compared, and the Psychosis Triangle.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-15b', number: '12.15b', title: 'Recovery in Schizophrenia II: Services, Evidence and the Psychiatrist\'s Role', short: 'Recovery II: Services and Roles',
    summary: 'Recovery-model services, long-term outcomes, evidence-based and exemplary practices, trauma-informed care, the psychiatrist\'s role in collaborative prescribing, and peer support specialists.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-16', number: '12.16', title: 'Psychosis as a Defining Dimension in Schizophrenia', short: 'Psychosis as a Dimension',
    summary: 'How DSM-5 defines psychosis, why it cuts across diagnoses, what genetic and brain-based markers show, and how it runs as a continuum from fleeting symptoms and the prodrome to personality disorders and persistent illness.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-17a', number: '12.17a', title: 'Other Psychotic Disorders I: Brief Psychotic, Schizophreniform and Delusional Disorders', short: 'Brief and Delusional Psychoses',
    summary: 'Brief psychotic disorder, its ICD-11 acute and transient counterpart, schizophreniform disorder, and the history, causes and criteria of delusional disorder, with the durations and findings that separate them.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch12-17b', number: '12.17b', title: 'Other Psychotic Disorders II: Delusional Types, Schizoaffective, Substance-Induced and Medical Psychoses', short: 'Other Psychotic Disorders II',
    summary: 'Types, differential and course of delusional disorder; schizoaffective disorder; psychosis caused by substances, medications or medical illness; catatonia; and the other specified and unspecified categories, with attenuated psychosis and shared delusions.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-01a', number: '13.1a', title: 'Mood Disorders: Overview I: Scope, Definitions and History', short: 'Mood Disorders: Scope & History',
    summary: 'How common and disabling mood disorders are, how the main syndromes and milder states are defined, and how ideas about them grew from black bile to the unipolar-bipolar split.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-01b', number: '13.1b', title: 'Mood Disorders: Overview II: Models of Depression and Synthesis', short: 'Models of Depression & Synthesis',
    summary: 'Models of depression from Meyer, Freud, Beck and Seligman to biogenic amines, sleep, imaging and genes, and how an integrative view guides combined treatment.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-02', number: '13.2', title: 'Mood Disorders: Epidemiology', short: 'Mood Disorders: Epidemiology',
    summary: 'How common bipolar disorder and major depression are, who gets them, and how age, sex, social factors, season, stress, comorbidity and gaps in care shape their course, burden and mortality.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-03a', number: '13.3a', title: 'Mood Disorders, Clinical Features I: Moods, Depressive and Manic Syndromes', short: 'Mood: Depressive & Manic Signs',
    summary: 'From normal mood and temperament to the depressive and manic syndromes: core signs, psychosis, suicide risk, sleep and body changes, hypomania, and how mood disorders are classified.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-03b', number: '13.3b', title: 'Mood Disorders, Clinical Features II: Depressive and Bipolar Disorders', short: 'Depressive & bipolar features',
    summary: 'Mood disorder criteria from DSM-5-TR and both ICD editions side by side, then the bedside picture of chronic depression, dysthymia, mania, mixed states, hypomania, cyclothymia, rapid cycling and atypical depression.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-03c', number: '13.3c', title: 'Mood Disorders, Clinical Features III: Differential Diagnosis', short: 'Mood Differential Diagnosis',
    summary: 'How to tell mood disorders from grief, anxiety, personality problems, substance use, physical illness, dementia, schizophrenia and schizoaffective disorder.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-04', number: '13.4', title: 'Mood Disorders: Intrapsychic and Interpersonal Aspects', short: 'Mood: Psychological Theories',
    summary: 'Psychodynamic, cognitive and interpersonal theories of depression, dysthymia and mania: who proposed what, how each theory guides treatment, and where CBT, CBASP, IPT and IPSRT fit.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-05', number: '13.5', title: 'Mood Disorders: Suicidal Behavior', short: 'Suicidal Behavior',
    summary: 'How to assess and formulate suicide risk in mood disorders, talk with a person in crisis, manage acute danger, respond to suicidality on antidepressants and plan long-term prevention.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-06a', number: '13.6a', title: 'Mood Disorders, Pharmacologic Treatment I: Depression and Principles of Bipolar Care', short: 'Depression: Drug Treatment',
    summary: 'Drug treatment of major depression, from first choice and measurement-based care to switching, add-ons, ECT, ketamine and maintenance, then the first principles of bipolar care: recognition, monitoring, adherence and suicide risk.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-06b', number: '13.6b', title: 'Mood Disorders, Pharmacologic Treatment II: Acute Mania and Bipolar Depression', short: 'Mania and Bipolar Depression',
    summary: 'Suicide risk in bipolar disorder, treatment of acute mania from the emergency room to ECT, and first-line to third-line treatment of acute bipolar depression.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-06c', number: '13.6c', title: 'Mood Disorders, Pharmacologic Treatment III: Maintenance, Bipolar II and Comorbidity', short: 'Bipolar maintenance and BP II',
    summary: 'Long-term prevention in bipolar I disorder, treatment of bipolar II disorder, and safe management of comorbid anxiety, PTSD, OCD, substance use and ADHD.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-07', number: '13.7', title: 'Mood Disorders: Psychotherapy', short: 'Mood Disorders: Psychotherapy',
    summary: 'How psychotherapy for depression developed, what the trials show, how to run CBT for major depression step by step, and how to add therapy to medication in bipolar disorder.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-08a', number: '13.8a', title: 'Mood Disorders: Neurobiology I: Circuits, Stress and Neurotransmitters', short: 'Mood Neurobiology I',
    summary: 'How symptoms, genes, stress, brain networks and transmitters fit together in mood disorders, from melancholia and early adversity to monoamines, GABA, glutamate and glia.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch13-08b', number: '13.8b', title: 'Mood Disorders: Neurobiology II: Plasticity, Hormones, Sleep, Imaging and Inflammation', short: 'Mood Neurobiology: Body Systems',
    summary: 'How growth factors, cortisol, thyroid and growth hormone, sleep, brain imaging and inflammation change in mood disorders, which findings are state or trait, and what they do and do not mean for treatment.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-01', number: '14.1', title: 'Anxiety Disorders: Introduction and Overview', short: 'Anxiety Disorders: Overview',
    summary: 'Burden of the anxiety disorders, fear versus anxiety, normal versus abnormal anxiety, the DSM-5 changes, assessment tools for adults and children, and an outline of mechanisms and treatment.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-02', number: '14.2', title: 'Clinical Features of the Anxiety Disorders', short: 'Anxiety disorders: clinical',
    summary: 'How to diagnose panic disorder, agoraphobia, social anxiety, specific phobia, GAD, selective mutism, separation anxiety and secondary anxiety, with the numbers, look-alikes, course and treatment of each.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-03', number: '14.3', title: 'Epidemiology of Anxiety Disorders', short: 'Epidemiology of Anxiety',
    summary: 'How common anxiety disorders are in adults and youth, who is at risk, when each subtype begins, how they run over time, and what burden they carry.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-04', number: '14.4', title: 'Anxiety Disorders: Neurobiology and Neuroscience', short: 'Anxiety: Neurobiology',
    summary: 'Norepinephrine, cortisol, CRH, dopamine, serotonin, GABA, glutamate, neurosteroids, peptides, endocannabinoids and inflammation in fear and anxiety, with the challenge tests and drug trials tied to each.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-05a', number: '14.5a', title: 'Neuroimaging and Neurocircuits in Anxiety Disorders I: The Fear Circuits', short: 'Fear circuits in anxiety',
    summary: 'How the amygdala, prefrontal cortex and hippocampus learn, express and hold back fear, why extinguished fear returns, and how hormones and autonomic signs follow.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-05b', number: '14.5b', title: 'Neuroimaging and Neurocircuits in Anxiety Disorders II: Imaging Studies', short: 'Anxiety: Imaging Studies',
    summary: 'Imaging methods, fear learning in people, and brain findings in panic disorder, specific phobias, social anxiety and generalized anxiety, with treatment effects, development and markers of risk.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-06', number: '14.6', title: 'Anxiety Disorders: Cognitive-Behavioral Therapy', short: 'Anxiety Disorders: CBT',
    summary: 'How CBT treats anxiety disorders: core fears, emotional processing theory, the three forms of exposure, cognitive and coping techniques, and the evidence in phobias, panic, social anxiety and GAD.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch14-07', number: '14.7', title: 'Somatic Therapies for Anxiety Disorders', short: 'Somatic Therapies for Anxiety',
    summary: 'Assessment and drug choice in anxiety disorders: SSRIs and SNRIs first, then benzodiazepines, pregabalin, older and newer agents, graded by disorder, with resistant illness, novel treatments and care of anxious youth.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch31-01', number: '31.1', title: 'Suicide: Overview of Epidemiology, Risk and Protective Factors, Treatment, and Prevention', short: 'Suicide: risk, care, prevention',
    summary: 'Who is at risk of suicide, how to assess and care for a person in crisis, which treatments help, and how prevention and postvention work.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch31-02', number: '31.2', title: 'Suicide Treatment', short: 'Suicide Treatment',
    summary: 'Asking about suicide, weighing risk, safety planning and means safety, biologic and suicide-focused therapies, the role of the hospital, care after an attempt, support after a death, records and special populations.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch31-03a', number: '31.3a', title: 'Other Psychiatric Emergencies I: Evaluation, Agitation and Medication', short: 'Emergency Evaluation & Agitation',
    summary: 'Emergency psychiatry step by step: safety, medical causes and full evaluation, the main differentials, interviewing paranoid and difficult patients, consent in emergencies, medication for agitation by cause, deescalation and restraint.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch31-03b', number: '31.3b', title: 'Other Psychiatric Emergencies II: Intoxication, Withdrawal, Abuse and Legal Issues', short: 'Substances, Abuse and Law',
    summary: 'Substance intoxication and withdrawal in the emergency service, abuse and sexual assault, homelessness and high utilizers, and the legal duties that shape emergency care.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch58-01', number: '58.1', title: 'Clinical-Legal Issues in Psychiatry', short: 'Clinical-Legal Issues',
    summary: 'Informed consent, capacity and competence, commitment, confidentiality and privilege, malpractice, expert testimony, wills, criminal competencies, the insanity defense, juvenile justice, custody and child abuse, under United States law.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  },
  {
    id: 'ch58-02', number: '58.2', title: 'Ethics in Psychiatry', short: 'Ethics in Psychiatry',
    summary: 'Five ethical schools, the basic principles with clinical examples, a stepwise approach to dilemmas, and practice standards: boundaries, confidentiality, consent and capacity, dual roles, the Goldwater Rule, Tarasoff, self-care and professionalism.',
    files: ['guide', 'highyield', 'cards-diagnosis', 'cards-cases', 'cards-pharm', 'cards-foundations', 'learning']
  }
];

/* Shared data loaded with the chapters: the Boards Prep study plan, glossary and diagnostic helpers. */
KS.extraFiles = [
  'data/boards.js',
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
