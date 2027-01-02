/* Section 7.8a, Psychiatric Rating Scales I: Principles and General Scales: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-08a", "guide", {
  "intro": "Rating scales standardize what clinicians collect, so that scores can be compared across visits and raters. This entry explains what scales measure, how to judge their reliability and validity, and how to choose one. It then covers the general tools: scales for function, side effects, diagnosis, screening and broad psychological testing.",
  "objectives": [
    "State what rating scales add to care and how they can mislead",
    "Match a scale to its goal: diagnosis, severity, functioning, outcome or screening",
    "Choose the right statistic for internal consistency, interrater and test-retest reliability",
    "Explain face, content, criterion and construct validity, and predict how threshold and prevalence change accuracy",
    "Compare WHODAS 2.0, BASIS-24 and SF-36 as measures of function and outcome",
    "Use SAFTEE, AIMS and Simpson-Angus to look for medication side effects",
    "Select among the SCID, MINI, PHQ, DSM-5 Level 1 measures, MMPI and PAI for a given patient and setting"
  ],
  "parts": [
    {
      "title": "Principles of Rating Scales",
      "sections": [
        {
          "id": "s0708a-a1",
          "title": "Why Use Rating Scales: Benefits and Limits",
          "blocks": [
            {
              "type": "p",
              "text": "**Psychiatric rating scales** is an umbrella term. It takes in questionnaires, interviews, checklists and outcome measures used in practice, research and administration. They inform care and supply numbers that can be followed over time."
            },
            {
              "type": "p",
              "text": "The field changes slowly. New tools and shorter, **self-report** or **telephone** versions appear often. They aim to work faster and better, to match revised diagnostic criteria, or to capture newly described constructs. Clinicians take them up only as evidence of usefulness builds, and dated tools fade as better ones replace them."
            },
            {
              "type": "defs",
              "title": "Three reasons to know the major scales",
              "items": [
                [
                  "Patient care",
                  "Many scales help **monitor patients over time**. They can also gather fuller information than a routine interview usually does."
                ],
                [
                  "Administration",
                  "Health administrators and **payors** increasingly ask for standard measures as proof that services work and that **quality of care** is good."
                ],
                [
                  "Research",
                  "Studies report their results as scale scores. Knowing the scales helps you judge what a result means and **how far it applies** to your own patients."
                ]
              ]
            },
            {
              "type": "h",
              "text": "What DSM-5 recommends"
            },
            {
              "type": "p",
              "text": "The American Psychiatric Association (APA) supports psychometric tools in everyday practice as a way to raise quality of care. DSM-5 places its **\"emerging measures\"** in **Section III**, with versions for **adults and children**. The current edition is **DSM-5-TR** (see the update)."
            },
            {
              "type": "table",
              "caption": "Two levels of DSM-5 emerging measures",
              "head": [
                "Level",
                "What it does",
                "How it is used"
              ],
              "rows": [
                [
                  "Broad measures",
                  "Survey **many clinical domains** at once, such as depression, anxiety and mania",
                  "Point to possible problem areas and **steer the evaluation**"
                ],
                [
                  "In-depth measures",
                  "Examine **one domain** closely, such as depression, mania or substance use",
                  "**Follow the symptom profile** over time"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Advantages the APA describes",
              "items": [
                "More **precise** clinical judgment and decisions at the **first evaluation**.",
                "One **standard yardstick** for judging whether treatment is working over time.",
                "A framework for following **patient-reported outcomes (PROs)** more widely."
              ]
            },
            {
              "type": "h",
              "text": "What scales add"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Standardization",
                  "The **key role** of a scale. The same information is collected across **time and observers**. This supports diagnosis, a full symptom review, detection of **comorbid conditions**, and a look at other factors that shape treatment response."
                ],
                [
                  "Baseline",
                  "A first score lets you follow the illness or its response to a specific treatment. This helps most when care is shared by **several clinicians**, as on a ward, in a group practice or in a study."
                ],
                [
                  "Known performance",
                  "Most scales come with data on **reliability** (are results reproducible?) and **validity** (how does the tool compare with more established measures of the same construct?)."
                ],
                [
                  "Saved time",
                  "The wording is careful and already tested. Patients can fill in a form while they **wait**, or a **nurse or technician** can interview them before the physician does."
                ],
                [
                  "Sensitive topics",
                  "A scale may open subjects that feel intrusive when asked directly, such as **failing memory** or the **sexual side effects** of a drug."
                ]
              ]
            },
            {
              "type": "h",
              "text": "What can go wrong"
            },
            {
              "type": "list",
              "title": "Three sources of wrong scores",
              "items": [
                "Problems in **administration**.",
                "**Measurement error**, also called statistical imprecision.",
                "Weaknesses in the **underlying construct** itself."
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A number is not certainty",
              "text": "Clinical assessments have the same sources of error. The special danger of a scale is that it **looks more definitive**, which can give a **false sense of security**. Scales also take time that other clinical work may need more."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "The question to ask first",
              "text": "Before you add a scale, ask whether, on balance, it gives **useful information efficiently**. The answer depends on your **setting and goal**, the scale's **practical features** and its **psychometric properties**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Key role",
              "text": "The central purpose of a rating scale is to **standardize information** across time and raters. Reliability tells you about **reproducibility**; validity tells you about **accuracy**."
            },
            {
              "type": "update",
              "year": 2022,
              "title": "DSM-5-TR is the current edition",
              "text": "DSM-5 is described here as the latest release. The text revision, **DSM-5-TR**, was published in **March 2022**. Instruments named for DSM-5 (the SCID-5, the cross-cutting symptom measures, the PCL-5 and CAPS-5) still apply, because the text revision changed few criteria. When a scale is tied to a DSM edition, check that the version in hand matches the edition in use.",
              "source": "Psychiatric News, Facts About DSM-5-TR"
            }
          ]
        },
        {
          "id": "s0708a-a2",
          "title": "What Scales Measure: Goals and Constructs",
          "blocks": [
            {
              "type": "p",
              "text": "Start with the **purpose**. Most psychiatric scales serve one or more of the goals below. Choose a scale whose goal matches yours."
            },
            {
              "type": "table",
              "caption": "Measurement goals and example scales",
              "head": [
                "Goal",
                "Question it answers",
                "Examples"
              ],
              "rows": [
                [
                  "Make a diagnosis",
                  "Which disorder is present?",
                  "**SCID** (Structured Clinical Interview for DSM-5); **DISC** (Diagnostic Interview Schedule for Children)"
                ],
                [
                  "Track specific symptoms",
                  "How severe are they, and are they changing?",
                  "**HAM-A** (Hamilton Anxiety Rating Scale); **MMSE** (Mini-Mental State Examination)"
                ],
                [
                  "Track general functioning",
                  "How well is the person functioning?",
                  "**SF-36** (Short-Form 36)"
                ],
                [
                  "Track overall outcome",
                  "How is the person doing as a whole?",
                  "**BASIS-24** (a measure of symptoms and functioning)"
                ],
                [
                  "Screen",
                  "Could a condition be present?",
                  "**CAGE**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Constructs, domains and dimensions"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Construct",
                  "Any area a scale sets out to assess. The word is a reminder that these areas are **ideas we define**, not plain facts we observe directly. Examples are diagnoses, symptoms, severity, impairment and **quality of life**."
                ],
                [
                  "Domain",
                  "One part of a complex construct. Schizophrenia has **positive and negative** symptoms. Major depressive disorder has **mood and neurovegetative** symptoms."
                ],
                [
                  "Subscale",
                  "A **separate score for each domain**. Many scales report several."
                ],
                [
                  "Dimension",
                  "A domain treated as **substantially independent** of the others. The **hybrid dimensional-categorical model** in DSM-5 Section III is an example."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Categorical, ordinal and continuous"
            },
            {
              "type": "table",
              "caption": "Three ways to classify a construct",
              "head": [
                "Type",
                "What it records",
                "Example"
              ],
              "rows": [
                [
                  "Categorical",
                  "**Presence or absence** of an attribute, or the best fit from a **finite set** of options",
                  "Meets criteria for depression or not; assigning a diagnosis"
                ],
                [
                  "Ordinal",
                  "A finite set of categories **in order**; it sits **between** the other two",
                  "Unaffected, mild, moderate, severe"
                ],
                [
                  "Continuous",
                  "An **amount** of intensity, frequency or severity",
                  "How depressed a person is"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Usually measured continuously",
              "items": [
                "**Symptom severity** and **functional status**.",
                "**Personality traits** seen as several dimensions.",
                "**Cognitive status**.",
                "**Social support**, among many other attributes."
              ]
            },
            {
              "type": "h",
              "text": "Cutoffs turn scores into categories"
            },
            {
              "type": "p",
              "text": "The line between categorical and continuous is not absolute. A **cutoff** marks the score at which a person counts as a member of a category. It can be used with continuous or ordinal scales."
            },
            {
              "type": "table",
              "caption": "Two cutoff examples",
              "head": [
                "Scale",
                "Cutoff",
                "Category it may suggest"
              ],
              "rows": [
                [
                  "MMSE",
                  "Below 24",
                  "**Dementia** (DSM-5 uses the term major neurocognitive disorder)"
                ],
                [
                  "HAM-D (Hamilton Rating Scale for Depression)",
                  "Above 8",
                  "An episode of **major depression**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Ordinal sits in the middle",
              "text": "**Mild, moderate, severe** is an **ordinal** classification. Yes or no is **categorical**. A score along a continuum is **continuous**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A cutoff is not a diagnosis",
              "text": "A score past a cutoff only **suggests** the condition. It supports a diagnosis; **clinical evaluation** still has to make it."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Look past the total",
              "text": "When a construct has several domains, read the **subscale scores**. A patient whose positive symptoms have cleared may still have marked **negative symptoms** that a single total can hide."
            }
          ]
        },
        {
          "id": "s0708a-a3",
          "title": "How Scales Work: Format, Raters, Informants",
          "blocks": [
            {
              "type": "p",
              "text": "Scales differ in method as well as content. Check three things: the **format**, the **rater** and the **source of information**."
            },
            {
              "type": "h",
              "text": "Format"
            },
            {
              "type": "table",
              "caption": "Formats of rating scales",
              "head": [
                "Format",
                "What it is"
              ],
              "rows": [
                [
                  "Checklist or observation guide",
                  "Helps the **clinician** reach a standard rating"
                ],
                [
                  "Self-administered questionnaire or test",
                  "The **patient** completes it"
                ],
                [
                  "Fully structured interview",
                  "The **exact wording** of every question is fixed"
                ],
                [
                  "Semi-structured interview",
                  "**Some** wording is fixed; extra questions and **probes** are suggested"
                ]
              ],
              "note": "With any degree of structure, a tool may ask every question each time or use skip-outs."
            },
            {
              "type": "defs",
              "title": "Terms for items and layout",
              "items": [
                [
                  "Skip-out section",
                  "A built-in point where the rater can pass over questions that do not apply. It **limits administration time**."
                ],
                [
                  "Yes-no and multiple-choice items",
                  "The **most common** response options."
                ],
                [
                  "Likert scale",
                  "Graded answers in **ordinal** form, with **three to seven points**. It rates severity, intensity, frequency or another attribute."
                ],
                [
                  "Anchors",
                  "Meanings attached to the **numeric levels**. Most Likert scales are partly or fully anchored. One set may serve all items, or **each item** may have its own."
                ],
                [
                  "Open-ended questions",
                  "Used only **occasionally**, mostly at the start, to help build **rapport**. In semi-structured and unstructured interviews they also guide later questions and help form a **clinical impression**."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Raters"
            },
            {
              "type": "table",
              "caption": "Who can give the scale",
              "head": [
                "Rater",
                "Typical use"
              ],
              "rows": [
                [
                  "Doctoral-level clinician",
                  "Some instruments are meant for this group **only**"
                ],
                [
                  "Psychiatric nurse or social worker",
                  "Other instruments allow raters with **more limited clinical experience**"
                ],
                [
                  "Lay rater",
                  "Some instruments are made for people with **little or no** knowledge of psychopathology"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Training rules",
              "items": [
                "The **less structured** the scale, the **more training** the rater generally needs.",
                "Some scales demand extensive training **even for experienced clinicians**.",
                "Nearly all scales perform better when the rater **knows the format and content**."
              ]
            },
            {
              "type": "h",
              "text": "Source of information"
            },
            {
              "type": "p",
              "text": "The **patient** generally knows the most about the condition, and some tools rely on the patient alone. Others take some or all of their information from a **knowledgeable informant**. Some also allow or require **medical records** or direct **observation**."
            },
            {
              "type": "table",
              "caption": "When to seek an informant",
              "head": [
                "Problem",
                "Examples"
              ],
              "rows": [
                [
                  "**Limited insight**",
                  "Cognitive disorders, mania"
                ],
                [
                  "**Social undesirability**",
                  "Antisocial personality, substance abuse (DSM-5 uses the term substance use disorder)"
                ],
                [
                  "**Limited recall or reporting**",
                  "Delirium, dementia, any disorder in young children"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Structure and training",
              "text": "**Fully structured** interviews fix the wording, so lay raters can often be used. **Less structured** interviews depend on judgment, so they need **more training**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask someone who knows the patient",
              "text": "A patient with **mania** may report no problem at all. A family member's account may be the better source when **insight is poor** or the topic carries **shame or penalty**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not use a scale cold",
              "text": "Read the instructions and the items before you rate a patient. An **unfamiliar rater** is a likely source of a poor score, even with a good instrument."
            }
          ]
        },
        {
          "id": "s0708a-a4",
          "title": "Judging and Choosing a Scale",
          "blocks": [
            {
              "type": "p",
              "text": "Clinical research **cannot do without** rating scales. They make results interpretable and may allow them to be generalized. In clinical practice, a scale has to earn its place."
            },
            {
              "type": "table",
              "caption": "What to weigh when choosing a scale",
              "head": [
                "Factor",
                "What to check"
              ],
              "rows": [
                [
                  "Coverage",
                  "Does it assess the **constructs you need**?"
                ],
                [
                  "Expense",
                  "What do the **raters**, the **purchase price** and the **training** cost?"
                ],
                [
                  "Length",
                  "How long does it take to give?"
                ],
                [
                  "Comprehensibility",
                  "Will the **intended audience** understand it?"
                ],
                [
                  "Quality of ratings",
                  "How good are its **psychometric properties**?"
                ],
                [
                  "Added value (clinical practice)",
                  "Does it give **more or better information** than usual care, or get the same information **more efficiently**?"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Psychometric** means **mind-measuring**. The two principal psychometric properties are **reliability** and **validity**. Everyday speech treats the words as near synonyms. In the assessment of scales they mean different things."
            },
            {
              "type": "table",
              "caption": "Reliability versus validity",
              "head": [
                "Feature",
                "Reliability",
                "Validity"
              ],
              "rows": [
                [
                  "Core idea",
                  "**Consistent, repeatable**",
                  "**Accurate**, true to the real state"
                ],
                [
                  "Question",
                  "Would another rater, time or condition give the same result?",
                  "Does the score represent the truth?"
                ],
                [
                  "Nature",
                  "Largely **empirical**",
                  "**Partly theoretical**, since many psychiatric constructs have no absolute truth behind them"
                ],
                [
                  "Categorical measure",
                  "Agreement on how each person is **classified**",
                  "Classification is **correct**"
                ],
                [
                  "Continuous measure",
                  "Agreement on the **score given**",
                  "The score is **accurate**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "How the two relate"
            },
            {
              "type": "list",
              "items": [
                "Reliability is generally established **first**. Valid judgments are hard to reach without consistency.",
                "**Combining several assessments** can partly make up for poor reliability.",
                "Better reliability **does not guarantee** better validity.",
                "Some steps that raise reliability may **limit validity**."
              ]
            },
            {
              "type": "case",
              "title": "A tidy scale that misses the person",
              "text": "A team designs an interview for personality disorders. Raters disagree about patients' inner feelings, so the team drops those items and scores only **visible behavior**. Agreement between raters improves.",
              "point": "Reliability rose, but the scale lost much of its **most valid content** about personality."
            },
            {
              "type": "p",
              "text": "Items that rest on **subjective clinical judgment** are hard to rate reliably, even for trained clinicians. One example is the **feeling a patient evokes in the examiner**. In experienced hands, such items may still add a great deal to a valid diagnosis."
            },
            {
              "type": "h",
              "text": "Finding the right instrument"
            },
            {
              "type": "list",
              "items": [
                "Begin with the **area** you want to measure: general topics (diagnosis, functioning, severity, side effects) or a specific **DSM-5 diagnostic group**.",
                "Favor tools in **common use**, and check those **recommended in DSM-5**.",
                "Look up the key reference for the measure (Table 7.8-1). It gives more psychometric detail and may include the tool or say **how to obtain it**.",
                "**Search the internet** by the scale's name to find a site for purchase or download and a current reference list. Web addresses change quickly."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Reliable but not valid",
              "text": "A scale can be **reliable without being valid**: it gives the same wrong answer each time. Without reliability, **validity is hard to achieve**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Agreement can be bought too cheaply",
              "text": "Cutting every item that needs judgment may raise agreement between raters while **stripping out clinical meaning**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Practice asks one more question",
              "text": "Research needs a scale by default. At the bedside, also ask whether the scale **beats ordinary clinical practice** in information or efficiency."
            }
          ]
        },
        {
          "id": "s0708a-a5",
          "title": "Reliability: Alpha, Kappa and ICC",
          "blocks": [
            {
              "type": "p",
              "text": "**Reliability** is the consistency of ratings. Another way to see it is **precision**: does the tool give a rough estimate or a finely graded score? Reliability is more likely when the instructions and questions are **clear and simple** and the format is easy to follow and score."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Three standard ways to assess reliability",
              "head": [
                "Type",
                "What is compared",
                "Usual statistic",
                "Watch for"
              ],
              "rows": [
                [
                  "Internal consistency",
                  "**Items within one measure**",
                  "**Coefficient alpha** (Cronbach)",
                  "Lower when a construct has **several independent domains**"
                ],
                [
                  "Interrater (interjudge, joint)",
                  "**Two or more observers** rating the same people from the same information",
                  "**Kappa** (categorical) or **ICC** (continuous)",
                  "**Videotaped** interviews tend to give higher estimates than interviews run by one of the raters"
                ],
                [
                  "Test-retest",
                  "**Two points in time**",
                  "**Kappa** (categorical) or **ICC** (continuous)",
                  "Assumes the person's **true condition is stable**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Internal consistency"
            },
            {
              "type": "p",
              "text": "Each item counts as one measurement of the same construct. If the items hang together, they are probably measuring **the same thing**. Alpha runs from 0 to 1."
            },
            {
              "type": "table",
              "caption": "Suggested alpha values",
              "head": [
                "Use",
                "Alpha"
              ],
              "rows": [
                [
                  "Decisions about **groups**",
                  "**0.70**"
                ],
                [
                  "Evaluating **individuals**",
                  "Usually above **0.85 or 0.90**"
                ]
              ],
              "note": "For a multidimensional construct, work out alpha for each subscale."
            },
            {
              "type": "h",
              "text": "Interrater and test-retest"
            },
            {
              "type": "p",
              "text": "**Interrater** figures tend to be **higher** than **test-retest** figures. Two separate meetings can yield different information because of the **interviewer's skill or mood**, the **room**, or the **subject's attitude**."
            },
            {
              "type": "p",
              "text": "Real change is the other problem. Many conditions shift between visits, and for quickly changing states such as **state anxiety** a stable interval is virtually impossible. Yet test-retest is closer to real care, where several clinicians see a patient in turn. If true change can be ruled out, it is generally the **more useful guide** to reliability in practice."
            },
            {
              "type": "h",
              "text": "Kappa and ICC"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Kappa (κ)",
                  "Agreement on **categorical** constructs."
                ],
                [
                  "Weighted kappa",
                  "Penalizes **large disagreements** more than small ones; also suits **ordinal** measures. Schizophrenia versus **psychotic depression** is a larger disagreement than schizophrenia versus **schizoaffective disorder**."
                ],
                [
                  "Intraclass correlation coefficient (ICC)",
                  "Agreement on **continuous** constructs."
                ],
                [
                  "Shared feature",
                  "Both correct for **chance agreement**, and each runs from 0 to 1."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "One common rule of thumb for kappa or ICC",
              "head": [
                "Value",
                "Rating"
              ],
              "rows": [
                [
                  "Above 0.8",
                  "Excellent"
                ],
                [
                  "0.7 to 0.8",
                  "Good"
                ],
                [
                  "0.6 to 0.7",
                  "Fair"
                ]
              ],
              "note": "The reliability you need depends on the clinical purpose."
            },
            {
              "type": "table",
              "caption": "How much reliability do you need?",
              "head": [
                "Need",
                "Situations"
              ],
              "rows": [
                [
                  "**Extremely high**",
                  "Small changes in critical values: a **small effect** in a trial, or the point at which a **possibly toxic treatment must stop**"
                ],
                [
                  "**More modest**",
                  "A **large effect** in a trial, or an estimate of **population means or rates**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Reading published figures"
            },
            {
              "type": "list",
              "items": [
                "Published estimates **may not carry over** to your setting. Check the **sample**, the raters' **training and experience**, and the **test conditions**.",
                "The sample matters especially. Reliability tends to be higher when people **differ widely**.",
                "For continuous measures, that means a **wide range of scores**. For categorical ones, it means a prevalence **near 50 percent**.",
                "Many **difficult cases** lower the observed figure. Examples are people **near a diagnostic threshold** and those who resist being interviewed."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Match the statistic",
              "text": "**Alpha**: items within a scale. **Kappa**: categories. **ICC**: continuous scores. **Weighted kappa**: ordinal ratings, or when some disagreements matter more."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A low alpha may be honest",
              "text": "A scale that spans **relatively independent domains** will show a lower overall alpha. Check alpha **for each subscale** before you call it poor."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Change or error?",
              "text": "Two different scores may mean a poor scale, or a patient who **truly changed**. Test-retest figures cannot separate the two unless the condition was **stable**."
            }
          ]
        },
        {
          "id": "s0708a-a6",
          "title": "Validity I: Face, Content, Criterion, Accuracy",
          "blocks": [
            {
              "type": "p",
              "text": "**Validity** means agreement with the truth, or with a **gold standard** that can stand in for it. Validity has three main groups: **face and content**, **criterion**, and **construct**."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Types of validity",
              "head": [
                "Type",
                "Question",
                "How it is judged",
                "Note"
              ],
              "rows": [
                [
                  "Face",
                  "Do the items **look as if** they measure the construct?",
                  "Read the items",
                  "The items may reveal a **different idea** of the construct"
                ],
                [
                  "Content",
                  "Is coverage of the construct **good and balanced**?",
                  "**Expert consensus** or factor analysis",
                  "Less concerned with appearance"
                ],
                [
                  "Criterion (sometimes called predictive or concurrent)",
                  "Does it agree with a **gold standard**?",
                  "**Correlation** for continuous measures; **sensitivity and specificity** for categories",
                  "Needs a suitable standard"
                ],
                [
                  "Construct",
                  "Does it behave as the construct should?",
                  "**External validators**",
                  "Used when the gold standard is missing or more evidence is wanted"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Face validity has a catch"
            },
            {
              "type": "p",
              "text": "Two scales with the same label can measure different things. An **insight** scale may use the **psychoanalytic** meaning or the **neurologic** one. Obvious items can also backfire: when a trait is socially undesirable, such as **substance abuse** or **malingering**, people can see what is being asked and hide it."
            },
            {
              "type": "h",
              "text": "Gold standards"
            },
            {
              "type": "table",
              "caption": "Matching a new measure to a standard",
              "head": [
                "New measure",
                "Suitable gold standard"
              ],
              "rows": [
                [
                  "A **short version**",
                  "The **long form** of the established tool"
                ],
                [
                  "A **self-report** form",
                  "A **clinician-rated** measure"
                ],
                [
                  "A measure of **drug use**",
                  "**Blood or urine** tests"
                ],
                [
                  "A **diagnostic interview**",
                  "The **LEAD** standard"
                ]
              ]
            },
            {
              "type": "defs",
              "items": [
                [
                  "LEAD standard",
                  "**L**ongitudinal, **E**xpert, **A**ll **D**ata. It draws on expert clinical evaluation, observation **over time**, medical records, **family history** and every other source available."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Diagnostic efficiency statistics"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Sensitivity",
                  "How well a test **finds true cases**: the **true-positive rate**."
                ],
                [
                  "Specificity",
                  "How well it **recognizes noncases**: **1 minus the false-positive rate**."
                ],
                [
                  "Predictive value positive",
                  "Of all **positive** results in a given population, the share that is **correct**."
                ],
                [
                  "Predictive value negative",
                  "Of all **negative** results in a given population, the share that is **correct**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Moving the threshold for diagnosis",
              "head": [
                "Change",
                "Gain",
                "Cost"
              ],
              "rows": [
                [
                  "**Lower** it",
                  "**More cases** detected",
                  "Some **false positives**"
                ],
                [
                  "**Raise** it",
                  "Fewer false positives",
                  "**Missed** true cases"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Sensitivity and specificity usually **trade off**. No threshold is best for every purpose. Weigh the **harm of a false positive** against the **harm of a false negative**; predictive values may help you decide."
            },
            {
              "type": "list",
              "title": "Predictive values depend on prevalence",
              "items": [
                "When a disorder is **rare**, predictive value positive can be **low** even if specificity is excellent. Testing the **general population** for **psychotic disorders** is an example.",
                "Low **sensitivity** may reduce predictive value negative, but **less so** when prevalence is also low."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Rare disorder, positive screen",
              "text": "In a **low-prevalence** population, many positive screens are **false positives**, even with excellent specificity. The value that falls is the **predictive value positive**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Obvious items suit willing patients",
              "text": "Transparent questions work best when the person has **no reason to hide** the answer. When substance use or malingering is the question, add an **informant** or a **laboratory test**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Same name, different construct",
              "text": "Read the items before you trust a scale's title. What it **claims** to measure and what its items **actually cover** may differ."
            }
          ]
        },
        {
          "id": "s0708a-a7",
          "title": "Validity II: Construct Validity",
          "blocks": [
            {
              "type": "p",
              "text": "Psychiatry **often lacks an adequate gold standard**. When there is none, or when more evidence is wanted, test **construct validity**: see whether the measure relates to other facts in the way the construct predicts."
            },
            {
              "type": "defs",
              "items": [
                [
                  "External validator",
                  "An attribute with a **well-known relationship** to the construct that the instrument **does not measure directly**."
                ],
                [
                  "Validators for psychiatric diagnoses",
                  "**Illness course**, **treatment response** and **family history**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Example: people picked out by a mania measure, compared with a schizophrenia measure",
              "head": [
                "Validator",
                "Expected finding in the mania group"
              ],
              "rows": [
                [
                  "Course",
                  "More people with a **remitting** course"
                ],
                [
                  "Family history",
                  "More relatives with **major mood disorders**"
                ],
                [
                  "Treatment response",
                  "More people who respond well to **lithium**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Two special cases"
            },
            {
              "type": "table",
              "caption": "Discriminant validity and sensitivity to change",
              "head": [
                "Test",
                "What it asks",
                "Example"
              ],
              "rows": [
                [
                  "Discriminant validity",
                  "Can the measure **separate populations** that should differ on the construct?",
                  "Does a sociopathy measure tell people in **jail** from people in the **community**?"
                ],
                [
                  "Sensitivity to change",
                  "Do scores **move as expected**?",
                  "Scores **improve** with a treatment that works, or **worsen** as a progressive disease advances"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Easy contrasts prove little. The real test is telling people apart **at the margins**. A study is more relevant when it includes the hard cases seen in practice."
            },
            {
              "type": "table",
              "caption": "Easy and hard comparisons",
              "head": [
                "Comparison",
                "What it tells you"
              ],
              "rows": [
                [
                  "**Psychotic depression versus normal**",
                  "An easy contrast, with **less clinical relevance**"
                ],
                [
                  "**Psychotic depression versus schizoaffective disorder**",
                  "A hard contrast, **close to real practice**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "When the construct itself is uncertain"
            },
            {
              "type": "p",
              "text": "Some areas have few established measures and no criterion of accuracy. There, a measure **can be only as valid as the construct** behind it. Progress comes from working on three fronts together."
            },
            {
              "type": "steps",
              "title": "Triangulating toward better validity",
              "items": [
                [
                  "Define",
                  "Sharpen the **definition** of the construct."
                ],
                [
                  "Measure",
                  "Build **better ways to measure** it."
                ],
                [
                  "Explore",
                  "Study **how it behaves** in clinical practice and research."
                ]
              ]
            },
            {
              "type": "defs",
              "items": [
                [
                  "Cronbach and Meehl (1955)",
                  "Gave this process its name: defining the **nomological net**."
                ],
                [
                  "Nomological net",
                  "The set of constructs to be measured and the **ways they are thought to relate**. It gives a framework for setting up and judging **construct validity**."
                ]
              ]
            },
            {
              "type": "case",
              "title": "An impressive result with a weak comparison",
              "text": "A company markets a new psychosis scale. Its study shows near-perfect separation of inpatients with **psychotic depression** from **healthy volunteers**. A ward team wants to use it to tell psychotic depression from **schizoaffective disorder**.",
              "point": "The study does not answer the team's question. They need evidence from the **hard comparison** they face on the ward."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Three external validators",
              "text": "**Course, family history and treatment response** help validate diagnostic criteria in psychiatry, and the interviews that apply them."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Change is evidence",
              "text": "If scores improve when an **effective treatment** is given, that is a **strong validator**. It matters most for a scale you plan to use for follow-up."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Look at the comparison group",
              "text": "Ask **who was compared with whom**. Separating very ill patients from healthy people does not show that a scale can settle a **close differential diagnosis**."
            }
          ]
        },
        {
          "id": "s0708a-a8",
          "title": "General Function: WHODAS 2.0 and BASIS-24",
          "blocks": [
            {
              "type": "p",
              "text": "Some scales cut across diagnoses. They grade **functional status** or **overall severity** without tying the score to one disorder. Most lean toward **mental health**, and many ask about psychiatric symptoms too."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "WHODAS 2.0 and BASIS-24 compared",
              "head": [
                "Feature",
                "WHODAS 2.0",
                "BASIS-24"
              ],
              "rows": [
                [
                  "Full name",
                  "World Health Organization **Disability Assessment Schedule**",
                  "**Behavior and Symptom Identification Scale**"
                ],
                [
                  "Released",
                  "**2010**, by the WHO",
                  "**2004**, as a revision of the BASIS-32 (early 1990s)"
                ],
                [
                  "Measures",
                  "**Disability** in six domains",
                  "**Symptoms and functional status** as the patient sees them"
                ],
                [
                  "Rater",
                  "**Self**; a **proxy** (informant) version exists",
                  "**Self**, on paper or with questions **read aloud**"
                ],
                [
                  "Items",
                  "**36**, each on a **five-point** scale",
                  "Each on a five-point scale of difficulty over the **past week**"
                ],
                [
                  "Score",
                  "**0 to 100**; higher is worse",
                  "**Overall score** and five subscales, by **computer**"
                ],
                [
                  "Main use",
                  "Level of functioning or impairment",
                  "**Outcome** of psychiatric treatment"
                ]
              ]
            },
            {
              "type": "h",
              "text": "WHODAS 2.0"
            },
            {
              "type": "list",
              "title": "Six domains",
              "items": [
                "**Cognition and communication**: understanding others and being understood.",
                "**Mobility**: moving about.",
                "**Self-care**.",
                "**Relationships**: getting on with others.",
                "**Life activities**: the household, work or school.",
                "**Participation** in society."
              ]
            },
            {
              "type": "steps",
              "title": "Scoring",
              "items": [
                [
                  "Rate",
                  "Score each item from **1 (none)** through 2 (mild), 3 (moderate) and 4 (severe) to **5 (extreme)**."
                ],
                [
                  "Add",
                  "Sum the items **within each domain**."
                ],
                [
                  "Convert",
                  "A linear conversion gives a 0 to 100 score: **0 is no disability** and **100 is maximum disability**."
                ]
              ]
            },
            {
              "type": "p",
              "text": "The APA recommends another method, based on **DSM-5 field trials in adults**: use the **average score for each domain**. The average maps straight back to the five levels, from no disability to extreme disability. This method was **reliable** and **clinically useful**, with **promising validity**."
            },
            {
              "type": "p",
              "text": "WHODAS 2.0 also fills a gap. The **Global Assessment of Functioning (GAF)** of DSM-IV was **not kept in DSM-5**, so clinicians needed another way to put a number on impairment related to psychiatric symptoms."
            },
            {
              "type": "h",
              "text": "BASIS-24"
            },
            {
              "type": "p",
              "text": "The BASIS-32 was designed as a **broad but brief** overview for judging treatment outcome. The 2004 revision made it **shorter** and suited it to more demographic groups, diagnoses and **treatment settings** (Table 7.8-2). It asks about family and work relationships, regular tasks, anxiety, depression, psychosis and substance abuse."
            },
            {
              "type": "list",
              "title": "Five subscales",
              "items": [
                "Depression and anxiety.",
                "Psychosis.",
                "Impulsive and addictive behavior.",
                "Relationships: how the person relates to self and to others.",
                "Role functioning and daily living."
              ]
            },
            {
              "type": "table",
              "caption": "Two ways to give the BASIS-24",
              "head": [
                "Method",
                "Time"
              ],
              "rows": [
                [
                  "Paper and pencil",
                  "**5 to 20 minutes**"
                ],
                [
                  "Read aloud; the patient picks answers from a **laminated card**",
                  "**15 to 20 minutes**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Good reliability and validity** have been shown, at **many levels** of psychiatric impairment. It is often given **before, during and after** treatment to follow progress. It is not suitable for children younger than 14."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "An alternative to the GAF",
              "text": "DSM-5 **dropped the GAF**. **WHODAS 2.0** offers an alternative: **36 items, six domains**, with scores from **0 to 100**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Who should not get the BASIS-24",
              "text": "It is not generally suitable for people with **substantial cognitive impairment**. Check the **age range** as well before you hand it to a young patient."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Mind the direction",
              "text": "On the WHODAS 2.0, a **high score is bad news**: 100 means maximum disability. Check the direction of any scale before you report that a patient has improved."
            },
            {
              "type": "update",
              "year": 2004,
              "title": "Correction: the BASIS-24 has six subscales",
              "text": "The five areas listed belong to the older **BASIS-32**. The **BASIS-24** (Eisen and colleagues, 2004) has **24 items in six domains**: **depression and functioning, relationships, self-harm, emotional lability, psychosis, and substance abuse**. Look at the **self-harm** score first when you read a result.",
              "source": "Eisen 2004, BASIS-24 reliability and validity; Center for Deployment Psychology, BASIS metrics sheet"
            }
          ]
        }
      ]
    },
    {
      "title": "Choosing and Using General Scales",
      "sections": [
        {
          "id": "s0708a-b1",
          "title": "Which Scale for Which Problem",
          "blocks": [
            {
              "type": "p",
              "text": "Start with the clinical question, then pick the instrument. Most scales belong to **one** diagnostic area. Others work **across** diagnoses: they rate function, side effects, diagnosis or broad psychopathology. The tables below group the common instruments by purpose (see Table 7.8-1)."
            },
            {
              "type": "table",
              "caption": "Scales that cut across diagnoses (see Table 7.8-1)",
              "head": [
                "Purpose",
                "Scales",
                "Key source"
              ],
              "rows": [
                [
                  "Function, impairment, general severity",
                  "**WHODAS 2.0**, **BASIS-24**, **SF-36**",
                  "WHO manual 2010; Eisen and colleagues 2004; McHorney and colleagues 1993"
                ],
                [
                  "Side effects",
                  "**SAFTEE**, **AIMS**, **Simpson-Angus**",
                  "Levine and Schooler 1986; Lane and colleagues 1985; Simpson and Angus 1970"
                ],
                [
                  "Diagnosis and screening",
                  "**SCID**, **MINI**, **PHQ**, DSM-5 **Level 1** cross-cutting measures",
                  "First and colleagues 2016; Sheehan and colleagues 1998; Spitzer and colleagues 1999; APA 2013"
                ],
                [
                  "Broadband psychological testing",
                  "**MMPI-2**, **MMPI-3**, **PAI**, **Spectra**",
                  "Butcher and colleagues 1989; Ben-Porath and Tellegen 2020; Morey 2007; Blais and Sinclair 2018"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Scales for one diagnostic area (see Table 7.8-1)",
              "head": [
                "Area",
                "Scales",
                "Key source"
              ],
              "rows": [
                [
                  "Psychotic disorders",
                  "**BPRS**, **PANSS**, **SAPS/SANS**",
                  "Overall and Gorham 1991; Kay 1987; Andreasen 1995"
                ],
                [
                  "Depressive disorders",
                  "**HAM-D**, **MADRS**, **BDI-II**, **PHQ-9**, **IDS**",
                  "Hamilton 1960; Montgomery and Asberg 1979; Beck 1996; Kroenke and Spitzer 2002; Rush 1996"
                ],
                [
                  "Bipolar disorders (mania)",
                  "**YMRS**, **ASRM**",
                  "Young 1978; Altman 1997"
                ],
                [
                  "Anxiety disorders",
                  "**HAM-A**, **GAD-7**, **PROMIS** anxiety short form, **PDSS**",
                  "Hamilton 1959; Spitzer 2006; PROMIS website; Shear 1997"
                ],
                [
                  "Trauma-related disorders",
                  "**CAPS**, **PCL-5**",
                  "Blake 1990; Blevins 2015"
                ],
                [
                  "Obsessive-compulsive disorders",
                  "**YBOCS**, **RTBS**",
                  "Goodman 1989; Goodman and Storch 1994"
                ],
                [
                  "Substance use",
                  "**CAGE**, **AUDIT**, **DAST**, **ASI**, DSM-5 **Level 2** substance module",
                  "Ewing 1984; Saunders 1993; Skinner 1982; McLellan 1992; NIDA"
                ],
                [
                  "Eating disorders",
                  "**EDE**, **EDA-5**",
                  "Cooper and Fairburn 1987; Sysko 2015"
                ],
                [
                  "Cognitive disorders",
                  "**MMSE**, **MoCA**, **CDR**, **NPI**, **CAM**",
                  "Folstein 1975; Nasreddine 2005; Morris 1993; Cummings 1994; Inouye 1990"
                ],
                [
                  "Personality disorders",
                  "**SCID-5-PD**, **PDQ**, **PID-5**",
                  "First 2015; Hyler 1988; Krueger 2012"
                ],
                [
                  "Childhood disorders",
                  "**CBCL**, **DISC**, **Conners** scales, **ADI-R**",
                  "Achenbach 1991; King 1997; Conners 1997; Lord 1994"
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Easily confused names",
              "items": [
                [
                  "HAM-D and HAM-A",
                  "Both by **Hamilton**. HAM-D rates **depression** (1960). HAM-A rates **anxiety** (1959)."
                ],
                [
                  "PHQ and PHQ-9",
                  "PHQ screens for **several** disorders. PHQ-9 covers **depression** only."
                ],
                [
                  "CAM and CDR",
                  "CAM detects **delirium**. CDR rates **dementia**."
                ],
                [
                  "NPI",
                  "Rates **psychopathology in dementia**."
                ],
                [
                  "MoCA",
                  "Brief screen for **mild cognitive impairment**."
                ],
                [
                  "AUDIT and DAST",
                  "AUDIT is for **alcohol**. DAST is for **drugs**."
                ],
                [
                  "RTBS",
                  "Repetitive thoughts and behaviors. An adult DSM-5 **Level 2** measure, derived from a **Florida** obsessive-compulsive inventory (FOCI)."
                ],
                [
                  "ADI-R",
                  "Interview with **caregivers** about possible autism."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Match by area",
              "text": "Mania: **YMRS** and **ASRM**. Delirium: **CAM**. Panic: **PDSS**. PTSD: **CAPS** and **PCL-5**. Schizophrenia: **BPRS**, **PANSS**, **SAPS/SANS**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Free online forms",
              "text": "The DSM-5 cross-cutting measures, the PROMIS anxiety short form and the Level 2 substance module are posted on the **American Psychiatric Association** website."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Check the version",
              "text": "Several instruments have been revised. Before you use one, confirm that the edition matches **current diagnostic criteria** and your patient's **age group**."
            }
          ]
        },
        {
          "id": "s0708a-b2",
          "title": "SF-36: General Health Status",
          "blocks": [
            {
              "type": "p",
              "text": "The **Short-Form 36 (SF-36)** dates from 1993. It measures general health **as the patient sees it**. It is not tied to any disease, so it suits **medical** patients, **psychiatric** patients and the **general population** alike. It belongs to a larger family of related instruments."
            },
            {
              "type": "table",
              "caption": "SF-36 at a glance",
              "head": [
                "Feature",
                "Detail"
              ],
              "rows": [
                [
                  "Measures",
                  "**Functional status** as affected by pain, physical illness and emotional distress"
                ],
                [
                  "Rater",
                  "**Self-report**; an interviewer can also read it out, face to face or by **telephone**"
                ],
                [
                  "Items",
                  "**36**: some yes or no, some short Likert scales"
                ],
                [
                  "Time frame",
                  "Past **4 weeks**; the acute version covers the past **week**"
                ],
                [
                  "Time to complete",
                  "**10 to 15 minutes**"
                ],
                [
                  "Other lengths",
                  "**8-item** and **12-item** versions"
                ],
                [
                  "Scoring",
                  "**Eight** subscales; computer programs can give and score it"
                ],
                [
                  "Reliability",
                  "**High** internal consistency in all eight subscales; **good** test-retest reliability over **2 weeks**"
                ],
                [
                  "Validity",
                  "Correlates with other functional scales and with measures of **illness severity** and **burden of care**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The most used form is the **36-item, 4-week** version. It has been tested widely in clinical and community samples, and **extensive norms** exist. Norms let you compare your patient with the population."
            },
            {
              "type": "list",
              "title": "The eight subscales",
              "items": [
                "**Physical function** and **physical role function**",
                "**Mental health** and **emotional role function**",
                "**Social function**",
                "**Vitality**",
                "**Pain**",
                "**General health**"
              ]
            },
            {
              "type": "table",
              "caption": "SF-36 compared with BASIS-24",
              "head": [
                "Feature",
                "SF-36",
                "BASIS-24"
              ],
              "rows": [
                [
                  "Main focus",
                  "General **health status**",
                  "**Psychiatric** symptoms and functioning"
                ],
                [
                  "Window",
                  "Past **4 weeks**",
                  "Past **week**"
                ],
                [
                  "Subscales",
                  "**Eight**",
                  "Five, plus an overall score"
                ],
                [
                  "Time",
                  "10 to 15 minutes",
                  "5 to 20 minutes on paper"
                ],
                [
                  "Best use",
                  "Comparing outcomes across **different illnesses**",
                  "Following progress in **psychiatric treatment**"
                ]
              ],
              "note": "The BASIS-24 form is in Table 7.8-2. Background questions on such things as housing, work and schooling follow the 24 rated items. Giving it requires a **license**."
            },
            {
              "type": "list",
              "title": "Where the SF-36 is used",
              "items": [
                "**Health services research** worldwide",
                "Comparing health outcomes between **very different diagnostic groups**",
                "Tracking outcomes for **one patient** or a whole **health system**",
                "Judging treatment and its effect from a **patient-centered** view"
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Numbers to know",
              "text": "SF-36: **36** items, **8** subscales, past **4 weeks**, **10 to 15** minutes, **self-report**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One yardstick for many illnesses",
              "text": "Because it is **not disease-specific**, the SF-36 can set the burden of depression beside that of a medical illness on the same scale."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Not a diagnostic test",
              "text": "The SF-36 rates **health status and function**. It does not tell you **which psychiatric disorder** the patient has."
            }
          ]
        },
        {
          "id": "s0708a-b3",
          "title": "SAFTEE: Asking About Any Side Effect",
          "blocks": [
            {
              "type": "p",
              "text": "Three instruments detect and measure medication side effects. **SAFTEE** is a general interview that fits **any drug**. The **AIMS** and the **Simpson-Angus** scale look at the **motor** effects often seen with antipsychotics, so they add a short **physical examination** to the questions."
            },
            {
              "type": "p",
              "text": "**SAFTEE** stands for Systematic Assessment of Treatment-Emergent Events. It was developed in **1986** for **clinical trials**. It comes in two forms."
            },
            {
              "type": "table",
              "caption": "The two forms of SAFTEE",
              "head": [
                "Feature",
                "SAFTEE-GI",
                "SAFTEE-SI"
              ],
              "rows": [
                [
                  "Name",
                  "**General** inquiry",
                  "**Specific** inquiry"
                ],
                [
                  "Method",
                  "**Three open-ended** questions",
                  "Formal, detailed **review of symptoms**"
                ],
                [
                  "Sensitivity to side effects",
                  "**Higher** than usual clinical practice",
                  "**Highest** of all"
                ],
                [
                  "Setting",
                  "Research, and possibly **clinical practice** with a new drug",
                  "**Research only**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "With few symptoms, allow **5 to 10 minutes** for the SAFTEE-GI. It can take much longer. Its questions look back over the **past week**. They touch on physical health, appearance and any drop in usual activity."
            },
            {
              "type": "p",
              "text": "The questions ask whether a symptom is **new**. They do not ask whether the **drug** caused it. This guards against **bias** in both patient and examiner. Answers are recorded in set terms, listed by **organ system**."
            },
            {
              "type": "steps",
              "title": "Following up a positive answer",
              "items": [
                [
                  "Describe the event",
                  "Record **duration**, **time pattern**, **severity** and **functional impairment**."
                ],
                [
                  "Look for other causes",
                  "Ask about other **medication changes** and **intercurrent illness**."
                ],
                [
                  "Consider the drug",
                  "Note any suspected link, such as a **dose response** or the same event in other participants."
                ],
                [
                  "Observe",
                  "Record changes you can see in behavior or appearance, such as **rash** or **shortness of breath**."
                ]
              ]
            },
            {
              "type": "defs",
              "title": "How well SAFTEE-GI performs",
              "items": [
                [
                  "Reliability",
                  "**Fair to good**. Better for whether a symptom is **present** than for details such as **severity**."
                ],
                [
                  "Validity",
                  "**Good**. It agrees with similar measures and picks up **expected** side effects."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "GI or SI?",
              "text": "**GI** is the general form: three open questions. **SI** is the specific form: a full symptom review, more sensitive, and for **research only**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Use it at the bedside",
              "text": "When you start a new drug, open questions in the SAFTEE-GI style can **complement** your direct questions about that drug's known side effects. They do not replace them."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not lead the patient",
              "text": "Asking first whether the medicine caused a symptom invites **bias**. Ask **what is new**, then work out the cause."
            }
          ]
        },
        {
          "id": "s0708a-b4",
          "title": "AIMS and Simpson-Angus: Movement Side Effects",
          "blocks": [
            {
              "type": "p",
              "text": "The **Abnormal Involuntary Movement Scale (AIMS)** dates from the **1970s**. It is both an **examination** and a **rating scale**. It measures **dyskinesia** in people who take antipsychotic drugs. The **Simpson-Angus** scale looks mainly for **parkinsonism**."
            },
            {
              "type": "table",
              "caption": "AIMS compared with Simpson-Angus",
              "head": [
                "Feature",
                "AIMS",
                "Simpson-Angus"
              ],
              "rows": [
                [
                  "Target",
                  "**Dyskinesia**, especially tardive dyskinesia",
                  "**Parkinsonism**, above all **rigidity**; one item on akathisia"
                ],
                [
                  "Items",
                  "12: **ten** on movements, **two** on **dental** factors",
                  "**10**"
                ],
                [
                  "Item scale",
                  "0 to 4",
                  "**0 to 4**"
                ],
                [
                  "How scores are used",
                  "Total **not usually reported**; follow global severity and each body area",
                  "**Mean** of the ten items; **0.3** is the upper limit of normal"
                ],
                [
                  "Rater",
                  "Clinician, or a **trained lay rater**",
                  "Clinician, or a **trained lay rater**"
                ],
                [
                  "Time",
                  "**Under 10 minutes**",
                  "About **10 minutes**"
                ],
                [
                  "Reliability",
                  "**Excellent**, especially with experienced raters",
                  "**Good**"
                ],
                [
                  "Validity",
                  "Appears **valid**",
                  "Scores correlate with antipsychotic **dose**"
                ],
                [
                  "Main use",
                  "Detect tardive dyskinesia and follow it over time",
                  "Monitor parkinsonian effects and the response to **treating** them"
                ]
              ]
            },
            {
              "type": "list",
              "title": "When AIMS findings suggest tardive dyskinesia",
              "items": [
                "The patient has had **extended antipsychotic exposure**, and",
                "no **other condition** explains the dyskinesia, and",
                "movements are at least **mild in two areas**, or reach **moderate in a single area**."
              ]
            },
            {
              "type": "list",
              "title": "What the AIMS examination involves (see Table 7.8-3)",
              "items": [
                "**Unnoticed observation** at rest, for example in the waiting room, before or after the formal part.",
                "A **firm chair without arms** and an **empty mouth**.",
                "Questions about **teeth and dentures**, and about any movements the patient has noticed and how much they interfere.",
                "A look at the **whole body** and the **tongue**, in sitting, standing and walking.",
                "**Rapid finger tapping**, 10 to 15 seconds per hand, while you watch the **face and legs**.",
                "**Activated movements**, seen with the arms outstretched and during walking."
              ]
            },
            {
              "type": "p",
              "text": "A **higher** rating means more severe movement. The dental items matter because mouth and denture problems can **complicate the diagnosis**. \"Neuroleptic\" is an older word for antipsychotic."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The tardive dyskinesia rule",
              "text": "**Two** body areas with **mild** movements, or **one** with **moderate** movements, after extended antipsychotic exposure and with other causes excluded, suggest **tardive dyskinesia**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Distract to reveal",
              "text": "During finger tapping, look away from the hands. The task is there so you can watch the **face and legs**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Long-term antipsychotics need an AIMS",
              "text": "The AIMS is **standard practice** in many clinics for patients on long-term antipsychotics. A single examination is not enough: **repeat** it to find new dyskinesia and track change."
            },
            {
              "type": "update",
              "year": 2019,
              "title": "When an AIMS total is reported",
              "text": "Clinics usually follow each body area and the global severity item. Drug trials do report a total: the sum of **items 1 to 7** (face and mouth, limbs, trunk), from **0 to 28**. Items 8 to 10 are global judgments and items 11 and 12 concern the teeth; they are **not** added.",
              "source": "AIMS and Simpson-Angus scoring, trial analysis plan NCT02970929"
            }
          ]
        },
        {
          "id": "s0708a-b5",
          "title": "SCID and MINI: Structured Diagnostic Interviews",
          "blocks": [
            {
              "type": "p",
              "text": "Diagnostic instruments are **central to research** and can also help in the clinic. Their main drawback is **length**. Patients with many symptoms need many follow-up questions."
            },
            {
              "type": "list",
              "title": "Check before you choose one",
              "items": [
                "Does it apply **current diagnostic criteria**?",
                "Does it cover the **disorders you care about**?",
                "Few cover **personality disorders**; some include only **antisocial** personality.",
                "Not all cover disorders that usually begin in **childhood**."
              ]
            },
            {
              "type": "table",
              "caption": "SCID compared with MINI",
              "head": [
                "Feature",
                "SCID",
                "MINI"
              ],
              "rows": [
                [
                  "Full name",
                  "**Structured Clinical Interview for DSM**",
                  "**Mini International Neuropsychiatric Interview**"
                ],
                [
                  "Format",
                  "**Semi-structured**",
                  "**Structured**; like the SCID, it uses **branching logic**"
                ],
                [
                  "Origin",
                  "Early 1990s, for DSM-III-R Axis I",
                  "1990, by United States and European researchers, for DSM-III-R and **ICD-10**"
                ],
                [
                  "Updates",
                  "DSM-IV in 1994, DSM-5 in 2015",
                  "DSM-IV and DSM-5"
                ],
                [
                  "Coverage",
                  "Eight diagnostic modules",
                  "The **17** most common disorders (prevalence **0.5%** or more)"
                ],
                [
                  "Rater",
                  "**Experienced clinician** with formal training; not lay interviewers",
                  "Training recommended; **license** needed"
                ],
                [
                  "Time",
                  "About **1 hour** without symptoms, up to **3 hours** with many",
                  "**Much shorter** than the SCID"
                ],
                [
                  "Psychometrics",
                  "Better for **severe** disorders; often the **gold standard**",
                  "Reliability and validity **similar** to the SCID"
                ]
              ]
            },
            {
              "type": "h",
              "text": "More on the SCID"
            },
            {
              "type": "p",
              "text": "It opens with **demographics and clinical background**. Required and optional probes follow, with **skip points** when more questions are not needed. Rate it from **all available information**: hospital records, informants and your own observation."
            },
            {
              "type": "list",
              "title": "The eight SCID modules",
              "items": [
                "**Mood** disorders",
                "**Anxiety** disorders",
                "**Psychotic** disorders",
                "**Trauma** and stressor-related disorders",
                "**Obsessive-compulsive** and related disorders",
                "**Substance** abuse",
                "**Externalizing** disorders",
                "**Feeding and eating** disorders"
              ]
            },
            {
              "type": "defs",
              "title": "Versions",
              "items": [
                [
                  "SCID-I and SCID-II",
                  "SCID-I is the older name for the main interview. **SCID-II** was the similar tool for **personality disorders**. Its DSM-5 form is the **SCID-5-PD**."
                ],
                [
                  "Nonpatient SCID",
                  "Makes no reference to a **chief complaint**."
                ],
                [
                  "Clinical SCID",
                  "Has **less detailed subtyping**."
                ],
                [
                  "MINI research versions",
                  "Separate forms for general screening, psychotic disorders, attention-deficit hyperactivity, eating disorders, tobacco use, **suicidality** and **tracking**."
                ],
                [
                  "MINI KID",
                  "Covers the **30** most common **pediatric** psychiatric disorders. Shorter screening forms exist by domain."
                ]
              ]
            },
            {
              "type": "p",
              "text": "The SCID is the usual interview for confirming diagnosis in **clinical trials**. It is too long for routine care, but it can help at **inpatient admission** or **outpatient intake**. **Forensic** examiners use it for a formal, reproducible assessment. Validated translations of the MINI exist in **more than 70 languages**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Severe is easier",
              "text": "SCID reliability is better for more severe conditions, such as **bipolar disorder** or **alcohol withdrawal**, than for milder ones, such as **persistent depressive disorder**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Short of time?",
              "text": "The **MINI** gives psychometrics similar to the SCID in far less time."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Gold standard, thin proof",
              "text": "Validity data for the SCID are **limited**, because it is usually the yardstick used to judge **other** instruments."
            }
          ]
        },
        {
          "id": "s0708a-b6",
          "title": "PHQ and DSM-5 Cross-Cutting Screens",
          "blocks": [
            {
              "type": "p",
              "text": "Screening tools are short and filled in by the patient. They tell you **where to look next**. The **Patient Health Questionnaire (PHQ)** was built for **primary care**. The **DSM-5 Level 1** measures were built for the **first evaluation** and for tracking symptoms across diagnoses."
            },
            {
              "type": "h",
              "text": "Patient Health Questionnaire"
            },
            {
              "type": "table",
              "caption": "PHQ at a glance",
              "head": [
                "Feature",
                "Detail"
              ],
              "rows": [
                [
                  "Origin",
                  "**1999**, from the earlier **PRIME-MD**"
                ],
                [
                  "Rater",
                  "**Self-administered**"
                ],
                [
                  "Length",
                  "54 questions, **5 to 10 minutes**; fits the waiting room"
                ],
                [
                  "Clinician time",
                  "**1 to 5 minutes** to review positive answers with a checklist and reach diagnoses"
                ],
                [
                  "Covers",
                  "**Major depression**, **panic**, **somatoform** disorder, **binge-eating**, **alcohol** abuse, and depression or anxiety that is **subthreshold**"
                ],
                [
                  "Reliability",
                  "**Fair to good**; strongest when illness is severe"
                ],
                [
                  "Validity",
                  "**Quite good** against psychiatrists' evaluations"
                ],
                [
                  "Limit",
                  "Misses much of the range seen in **psychiatric settings**"
                ]
              ],
              "note": "Somatoform disorder and alcohol abuse are older labels. DSM-5 uses somatic symptom disorder and alcohol use disorder."
            },
            {
              "type": "p",
              "text": "Get trained, or read the **manual** closely, before you use the PHQ. The **PHQ-9** and **PHQ-2** are shorter versions that screen primary care patients for **depression** only."
            },
            {
              "type": "h",
              "text": "DSM-5 Level 1 cross-cutting measures"
            },
            {
              "type": "table",
              "caption": "Level 1 forms",
              "head": [
                "Feature",
                "Adult form",
                "Child form"
              ],
              "rows": [
                [
                  "Items",
                  "**23**",
                  "**25**"
                ],
                [
                  "Domains",
                  "**13**",
                  "**12**"
                ],
                [
                  "Who fills it in",
                  "The adult patient",
                  "The young person aged **11 to 17**; a **parent or guardian** version covers ages **6 to 17**"
                ],
                [
                  "Domains in both",
                  "Depression, mania, anxiety, anger, psychosis, suicidal ideation, sleep, somatic symptoms, repetitive thoughts and behaviors, substance use",
                  "The same ten"
                ],
                [
                  "Domains in one only",
                  "**Memory**, **dissociation**, **personality functioning**",
                  "**Inattention**, **irritability**"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Scoring and acting on Level 1",
              "items": [
                [
                  "Rate each item",
                  "Every item uses the same **five-point** severity scale."
                ],
                [
                  "Score each domain",
                  "Take the **highest** item score in the domain."
                ],
                [
                  "Apply the threshold",
                  "**2 (mild) or more** calls for further evaluation."
                ],
                [
                  "Use the lower threshold",
                  "**1 or more** is enough for **psychosis**, **suicidal ideation** and **substance use**."
                ],
                [
                  "Look deeper",
                  "Use a more detailed **Level 2** scale, for example."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Some items come from **existing validated measures**: the two depression items are from the **PHQ-2**. The DSM-5 working group wrote others, such as the two **personality functioning** items and the one on **dissociation**. There is **no norm-based scoring** so far."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Adult form: three domains with a cutoff of 1",
              "text": "On the adult form, **suicidal ideation**, **substance use** and **psychosis** need follow-up at a score of **1**. The other domains need **2**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Use the highest item",
              "text": "Do not average the items in a domain. On the adult form, one **mild** answer is enough to make a domain positive."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A screen is not a diagnosis",
              "text": "A positive Level 1 domain means **evaluate further**. It does not establish a disorder."
            }
          ]
        },
        {
          "id": "s0708a-b7",
          "title": "Broadband Tests and the Dimensions of Psychopathology",
          "blocks": [
            {
              "type": "p",
              "text": "**Broadband measures** test many areas of psychological functioning at once. They grew out of about **50 years** of progress in psychometrics. They are robust, and they strongly predict important clinical **outcomes**. The best known are the **MMPI**, the **PAI** and the newer **Spectra: Indices of Psychopathology**."
            },
            {
              "type": "list",
              "title": "What they add beyond symptom scores",
              "items": [
                "**Test validity**: were answers inconsistent or idiosyncratic?",
                "**Response style**: is the person painting too good or too bad a picture?",
                "**Interpersonal style**",
                "Risk of **suicide** and **violence**"
              ]
            },
            {
              "type": "table",
              "caption": "Broadband test or brief targeted scale?",
              "head": [
                "Question",
                "Broadband test",
                "Brief targeted scale"
              ],
              "rows": [
                [
                  "Scope",
                  "**Many** clinical domains, covered systematically",
                  "**One** problem or a few"
                ],
                [
                  "Good moment",
                  "**First evaluation**, or a complex or unclear diagnosis",
                  "**Acute** settings"
                ],
                [
                  "Burden",
                  "Time-consuming, can **overtax** the patient",
                  "**Low**"
                ],
                [
                  "Main risk",
                  "Patient may lack the **cognitive or emotional reserves** to finish",
                  "May miss problems **outside** its focus"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Decide **in advance** whether a broadband test will help, and under what conditions. On an acute ward, effort is often better spent on **shorter, focused** measures."
            },
            {
              "type": "p",
              "text": "For example, a stable outpatient has depression, bodily complaints and suspicious ideas, and colleagues disagree on the diagnosis. A broadband test can map **all** these areas and show whether the answers can be **trusted**."
            },
            {
              "type": "h",
              "text": "Higher-order domains"
            },
            {
              "type": "p",
              "text": "Psychiatric disorders often occur together. Research over the last decade suggests that a few **higher-order dimensions** may explain this **comorbidity**, also called covariance."
            },
            {
              "type": "table",
              "caption": "Three higher-order dimensions",
              "head": [
                "Dimension",
                "What falls under it"
              ],
              "rows": [
                [
                  "**Internalizing**",
                  "**Panic** disorder, posttraumatic stress, social phobia, generalized anxiety, unipolar depression"
                ],
                [
                  "**Externalizing**",
                  "Alcohol and drug abuse, **impulsivity**, aggression, adult antisocial behavior"
                ],
                [
                  "**Reality-impairing**",
                  "Psychotic experiences, paranoid or grandiose ideas, **manic activation**"
                ]
              ],
              "note": "Social phobia is now called social anxiety disorder."
            },
            {
              "type": "p",
              "text": "This is a **hierarchical-dimensional model**. Specific problems sit under broader dimensions. Newer broadband tests, including the **Spectra** (see Table 7.8-4), measure psychopathology at **several levels** of that hierarchy."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Where does mania sit?",
              "text": "**Manic activation** and **grandiose ideation** belong to the **reality-impairing** dimension. Unipolar depression is **internalizing**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Comorbidity has a pattern",
              "text": "Panic with depression, or drug use with aggression, may reflect **one shared dimension** and not two unrelated illnesses."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Too sick for a long test",
              "text": "An acutely ill patient may not manage hundreds of items. Use a **brief, targeted** measure instead."
            }
          ]
        },
        {
          "id": "s0708a-b8",
          "title": "MMPI and PAI",
          "blocks": [
            {
              "type": "p",
              "text": "The **Minnesota Multiphasic Personality Inventory (MMPI)** and the **Personality Assessment Inventory (PAI)** are long **self-report** tests. Both cover far more than personality. Both check **how** the person answered as well as what was said."
            },
            {
              "type": "table",
              "caption": "MMPI-2, MMPI-3 and PAI compared",
              "wide": true,
              "head": [
                "Feature",
                "MMPI-2",
                "MMPI-3",
                "PAI"
              ],
              "rows": [
                [
                  "Published",
                  "**1989**",
                  "**2020**",
                  "**1991**"
                ],
                [
                  "Items and time",
                  "**567**, in about 45 to 60 minutes",
                  "**335**, in about **25 to 30 minutes** per the publisher",
                  "**344**"
                ],
                [
                  "Answer format",
                  "**True or false**",
                  "**True or false**",
                  "**Four-point** scale from false to very true"
                ],
                [
                  "Main content",
                  "**10** clinical scales plus validity scales",
                  "**Updated** items, coverage and norms",
                  "**11** clinical scales, **4** validity indices, and scales for risk, treatment and interpersonal style"
                ],
                [
                  "Comparison group",
                  "Population norms",
                  "**1,620** English-speaking United States adults (age **18 and over**) matched to the census; **550** Spanish speakers",
                  "United States population **and** a large **clinical sample**"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "The MMPI family over time",
              "items": [
                [
                  "Original MMPI",
                  "Developed in the early **1940s**."
                ],
                [
                  "MMPI-2",
                  "The **1989** restandardization, now the standard form."
                ],
                [
                  "MMPI-A",
                  "The version for **adolescents**."
                ],
                [
                  "MMPI-2-RF",
                  "A **shorter**, reformatted version built with more modern psychometric methods."
                ],
                [
                  "MMPI-3",
                  "A **2020** revision of the **MMPI-2-RF**, with updated items and new norms. Given on **paper** or **electronically**. Spanish, French and Canadian versions exist."
                ]
              ]
            },
            {
              "type": "list",
              "title": "The ten MMPI-2 clinical scales (grouped only as a memory aid)",
              "items": [
                "Mood and energy: **Depression**, **Hypomania**",
                "Bodily and anxious: **Hypochondriasis**, **Hysteria**, **Psychasthenia**",
                "Psychotic: **Paranoia**, **Schizophrenia**",
                "Social and personal: **Social Introversion**, **Psychopathic Deviate**, **Masculinity/Femininity**"
              ]
            },
            {
              "type": "p",
              "text": "A **computer program** scores the MMPI-2 and draws a **profile**, which the clinician reads against population norms. Validity scales pick up inconsistent, idiosyncratic, overly negative and overly positive answering. Many **extra scales** were added later. The MMPI is among the **most researched** broadband tests, and its reliability and validity are well established in clinical and nonclinical settings."
            },
            {
              "type": "defs",
              "title": "PAI validity indices",
              "items": [
                [
                  "INC",
                  "**Inconsistent** answering"
                ],
                [
                  "INF",
                  "**Idiosyncratic** answering"
                ],
                [
                  "NIM",
                  "**Negative** response style: looking worse"
                ],
                [
                  "PIM",
                  "**Positive** response style: looking better"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Other PAI scales",
              "items": [
                "Emotional and bodily: Depression (**DEP**), Anxiety (**ANX**), Anxiety-Related Disorders (**ARD**), Somatic Complaints (**SOM**)",
                "Mania and psychosis: Mania (**MAN**), Paranoia (**PAR**), Schizophrenia (**SCZ**)",
                "Personality: Borderline Features (**BOR**), Antisocial Features (**ANT**)",
                "Substances: Alcohol Problems (**ALC**), Drug Problems (**DRG**)",
                "**Five** scales on suicide risk and factors that may affect treatment, such as **openness to treatment** and **social support**",
                "Interpersonal style: **dominance** and **warmth**"
              ]
            },
            {
              "type": "p",
              "text": "PAI item scores are summed by scale and turned into **T scores**. The test was refined through several rounds of psychometric work and has strong **construct validity**. It also serves as a fuller **screen** outside psychiatry, for example in **fertility clinics** and **employee evaluations**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Count the items",
              "text": "MMPI-2: **567**. PAI: **344**. MMPI-3: **335**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Two yardsticks on the PAI",
              "text": "The PAI plots scores against the public **and** against a **clinical sample**. You can see whether a high score is unusual even among **psychiatric patients**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Read validity first",
              "text": "Check the **validity indices** before the clinical scales. A raised **NIM** or **PIM** changes how you read the whole profile. A scale name such as Schizophrenia is **not a diagnosis**."
            }
          ]
        }
      ]
    }
  ]
});
