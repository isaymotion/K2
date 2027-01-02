/* Section 7.7a, Quantitative Electroencephalography I: Methods and Diagnostic Applications: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-07a", "guide", {
  "intro": "Quantitative EEG (qEEG) measures the power and connectivity of brain rhythms and compares them with norms for age. Researchers use it to map probable sources, look for patterns linked to diagnoses and search for subtypes that respond differently to treatment. It remains a research tool in psychiatry: diagnosis, including that of ADHD, rests on clinical evaluation.",
  "objectives": [
    "Explain what qEEG adds to visual reading of the EEG",
    "Describe the steps that turn a clean EEG into Z scores and multivariate scores",
    "Read a qEEG color map and its main measure sets",
    "Explain how the thalamus, cortex and limbic system produce and change EEG rhythms",
    "Describe source localization and its limits",
    "Distinguish classifiers from cluster analysis",
    "Judge the evidence for the theta/beta ratio and neurofeedback in ADHD"
  ],
  "parts": [
    {
      "title": "qEEG methods and how brain rhythms arise",
      "sections": [
        {
          "id": "s0707a-a1",
          "title": "From EEG to qEEG: history and basic measures",
          "blocks": [
            {
              "type": "p",
              "text": "Quantitative electroencephalography (**qEEG**) turns the raw EEG into numbers. A computer extracts features from the signal, compares them with norms, and displays them as tables, maps or source images. Classification programs can then use the same numbers to look for patterns of abnormal brain function."
            },
            {
              "type": "table",
              "caption": "Milestones from paper tracings to qEEG",
              "head": [
                "When",
                "What changed"
              ],
              "rows": [
                [
                  "1928",
                  "**Hans Berger**, a German psychiatrist, makes the first human EEG recording (see the update for the date). He expects it to explain mental illness and cognition."
                ],
                [
                  "1938",
                  "An international federation of EEG specialists settles on one standard way to place **19** electrodes: the **International 10/20 System**."
                ],
                [
                  "Next decades",
                  "Readers inspect analog tracings by eye. The main clinical use is **seizure disorders**, along with other neurologic disease."
                ],
                [
                  "Around **1970**",
                  "Computer recording begins. Digital EEG (**DEEG**) slowly replaces analog machines and bulky paper."
                ],
                [
                  "The following decade",
                  "**qEEG** arrives. It adds the **power spectrum** to what the eye can see."
                ],
                [
                  "The **35 years** after that",
                  "Psychiatrists and psychologists apply the power spectrum to psychiatric disorders and brain function."
                ],
                [
                  "Most recent decade",
                  "Tools from **genomics**, **proteomics** and **machine learning** add new kinds of features."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Berger's hope was not met at first. Reading tracings by eye gave little insight into the causes of psychiatric illness or how to treat it. The same method quickly proved useful in **neurology**, where readers linked wave shapes and their location to clinical experience."
            },
            {
              "type": "h",
              "text": "The 10/20 system"
            },
            {
              "type": "p",
              "text": "Each electrode sits at a **percentage** of an arc measured on the head, not at a fixed distance in centimeters. The steps are **10 or 20 percent** of the head circumference and of arcs across the head, either ear to ear or **nasion to inion** (Figure 7.7-1). Because the method is proportional, it works for any head size. Each site lies roughly over a known functional region or **Brodmann area**."
            },
            {
              "type": "defs",
              "title": "Four basic qEEG measures",
              "items": [
                [
                  "Absolute power",
                  "The **amount of power** in a frequency band at one electrode."
                ],
                [
                  "Relative power",
                  "The **percentage of total power** that falls in that band."
                ],
                [
                  "Symmetry and synchronization",
                  "How well a measure matches between **homologous** (mirror-image) regions of the two hemispheres."
                ],
                [
                  "Connectivity",
                  "How electrical activity in different regions is related, both **within** and **between** hemispheres."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Conventional EEG reading compared with qEEG",
              "head": [
                "Feature",
                "Visual EEG",
                "qEEG"
              ],
              "rows": [
                [
                  "What is examined",
                  "**Wave shapes** and their spatial pattern",
                  "**Power at each frequency**, region by region"
                ],
                [
                  "Form of the result",
                  "An expert's visual judgment",
                  "An **objective set of numbers**"
                ],
                [
                  "Traditional strength",
                  "Seizures and other neurologic disease",
                  "Psychiatric and neuropsychiatric research, cognition, drug effects"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Who and why",
              "text": "The human EEG began with a **psychiatrist**, Hans Berger, who first recorded it in **1924** and published it in **1929** (see the update). For more than half a century its chief clinical role was nonetheless **epilepsy**, not psychiatry."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "qEEG adds to the eye",
              "text": "qEEG **augments** visual review. It was built on top of the ordinary scalp recording, using the same electrodes and the same signal."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Absolute is not relative",
              "text": "A band can rise in **relative** power simply because other bands fall. Check which of the two measures a report is quoting before you interpret it."
            },
            {
              "type": "update",
              "year": 2024,
              "title": "Correction: the first human EEG was in 1924",
              "text": "**Hans Berger** made the first human EEG recording on **July 6, 1924**, in Jena, and published it in **1929**. He gave the method its name.",
              "source": "1924-2024: First centennial of EEG, Clinical Neurophysiology"
            }
          ]
        },
        {
          "id": "s0707a-a2",
          "title": "Research base and where qEEG has been studied",
          "blocks": [
            {
              "type": "p",
              "text": "qEEG has been used to study information processing, aging, childhood cognitive problems, sleep, anesthesia and psychiatric illness. Different **classes of psychotropic drugs** also leave distinct qEEG effects. Researchers compare this with the **ECG**, where particular rhythms carry clinical meaning."
            },
            {
              "type": "h",
              "text": "The New York University database"
            },
            {
              "type": "p",
              "text": "Some of the neurometric evidence comes from one very large database, held at the **Brain Research Laboratories** in psychiatry at **New York University** School of Medicine. **E. Roy John, Ph.D.** was the pioneer whose ideas underlie this work."
            },
            {
              "type": "list",
              "title": "What the database holds",
              "items": [
                "More than **15,000 examinations** of patients and healthy people.",
                "Recordings gathered from **1980 to 2015**.",
                "Raw EEG, **event-related potentials (ERPs)**, extracted features and clinical data.",
                "Files kept in their **original unprocessed form**, so new algorithms and new hypotheses can be tested on old recordings.",
                "Growth through joint projects with research groups in **many countries**."
              ]
            },
            {
              "type": "table",
              "caption": "Groups represented in the database",
              "head": [
                "Group",
                "Examples"
              ],
              "rows": [
                [
                  "Developmental",
                  "**ADHD**, autism spectrum disorder, Asperger syndrome, learning disabilities"
                ],
                [
                  "Psychiatric",
                  "Depression, **OCD**, schizophrenia, alcoholism, drug dependence"
                ],
                [
                  "Cognitive decline",
                  "Older adults ranging from mild impairment to severe **Alzheimer-type dementia**"
                ],
                [
                  "Neurologic and pain",
                  "Stroke, **traumatic brain injury**, tinnitus, intractable chronic pain"
                ],
                [
                  "Altered consciousness",
                  "**Coma**, persistent vegetative state, and anesthesia for neurosurgical and cardiovascular operations"
                ],
                [
                  "Comparison group",
                  "Healthy children and adults"
                ]
              ],
              "note": "Asperger syndrome is an older label. DSM-5-TR places it within autism spectrum disorder."
            },
            {
              "type": "h",
              "text": "What a deviant profile might tell you"
            },
            {
              "type": "p",
              "text": "For several disorders, researchers report abnormal qEEG profiles that do one of three jobs."
            },
            {
              "type": "defs",
              "title": "Three possible uses of a profile",
              "items": [
                [
                  "Diagnostic",
                  "The pattern is **distinctive** for people with a given DSM disorder."
                ],
                [
                  "Prognostic",
                  "The pattern **predicts how the condition evolves**."
                ],
                [
                  "Treatment response",
                  "The pattern points to a **different response to treatment**."
                ]
              ]
            },
            {
              "type": "p",
              "text": "A separate finding concerns awareness. Certain deviations appear every time consciousness is lost under **anesthesia** or in **coma**, and they **reverse** when awareness returns. This gives clues to how the brain produces and maintains consciousness."
            },
            {
              "type": "defs",
              "title": "Ways of analyzing groups",
              "items": [
                [
                  "Machine learning classifiers",
                  "Statistical programs that look for a **distinctive profile** in patients who share a DSM diagnosis."
                ],
                [
                  "Cluster analysis",
                  "Methods that search for **subtypes** inside one DSM diagnosis, where patients look alike clinically but differ in physiology."
                ],
                [
                  "Source localization",
                  "Methods that estimate **where in the brain** the abnormal activity arises."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Classifier or cluster",
              "text": "A **classifier** separates groups whose diagnoses are already known. **Cluster analysis** looks for hidden subtypes within a single diagnosis."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Why raw data matter",
              "text": "Keeping unprocessed recordings means a **new algorithm** can be tried on decades of old cases without calling patients back."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Mind the edition",
              "text": "Patients were diagnosed with whichever **DSM edition** was current when they were tested. Groups collected over 35 years may not match today's criteria."
            }
          ]
        },
        {
          "id": "s0707a-a3",
          "title": "The resting ground state and its norms",
          "blocks": [
            {
              "type": "p",
              "text": "Neurometric qEEG rests on one central idea. When someone is **awake and resting** in a calm room with low light, the brain's electrical activity is held steady by a widespread, **genetically based homeostatic system**. Its resting pattern is called the **ground state**."
            },
            {
              "type": "list",
              "title": "Properties claimed for the resting power spectrum",
              "items": [
                "Very **stable** within a person, with high **test-retest reliability**.",
                "**Distinct for each brain region** in healthy people.",
                "**Predictable from age** across the life span.",
                "Reported to be independent of culture, ethnicity and race, based on replications in several countries.",
                "Interactions are regulated too, including **coherence** and **power symmetry** within and between hemispheres."
              ]
            },
            {
              "type": "p",
              "text": "Because the healthy pattern is predictable, it can act as a **normative baseline**. Norms cover ages **6 to 90 years** and now reach down into **infancy** (the first year). Figure 7.7-2 plots relative power at the midline parietal electrode (**Pz**) in **456** healthy people, for frequencies from **1.5 to 50 Hz** in steps of 0.39 Hz. The equations treat age as **continuous**, so the comparison is with the patient's **exact age**, not an age group."
            },
            {
              "type": "table",
              "caption": "Wide frequency bands used in neurometric qEEG",
              "head": [
                "Band",
                "From",
                "Up to"
              ],
              "rows": [
                [
                  "**Delta**",
                  "1.5 Hz",
                  "3.5 Hz"
                ],
                [
                  "**Theta**",
                  "3.5 Hz",
                  "7.5 Hz"
                ],
                [
                  "**Alpha-1** (slower alpha)",
                  "7.5 Hz",
                  "10 Hz"
                ],
                [
                  "**Alpha-2** (faster alpha)",
                  "10 Hz",
                  "12.5 Hz"
                ],
                [
                  "**Beta**",
                  "12.5 Hz",
                  "25 Hz"
                ],
                [
                  "**Gamma**",
                  "30 Hz",
                  "50 Hz"
                ]
              ],
              "note": "Alpha, beta, gamma and other bands can be split further. For delta generated in the cortex, a lower starting point of 0.5 Hz is used."
            },
            {
              "type": "p",
              "text": "These limits look arbitrary because early readers set them by eye. Later, **principal component analysis** of digital EEG found independent sources of variance that matched them. Practice is now moving to **very narrow bands** of **0.39 or 1.0 Hz**, up to **256 electrodes**, and frequencies as high as **1 kHz**. Narrow bands made **source localization** possible."
            },
            {
              "type": "p",
              "text": "The ground state is thought to reflect local activity and interactions among many regions. It shows in **local field potentials** and in the spontaneous EEG. Many neurotransmitters mediate it, and their synthesis and breakdown are regulated as well."
            },
            {
              "type": "h",
              "text": "Link to the default mode network"
            },
            {
              "type": "p",
              "text": "The **default mode network (DMN)** is the brain system that is active when a person is **not attending to the outside world**. The ground state idea fits with current DMN hypotheses. The network is organized as **hubs**: subsystems whose parts correlate strongly with each other and weakly with the other subsystems."
            },
            {
              "type": "list",
              "title": "Main DMN regions",
              "items": [
                "**Medial frontal** regions",
                "**Inferior parietal lobule**",
                "**Hippocampus** and medial temporal lobe",
                "**Posterior cingulate cortex**"
              ]
            },
            {
              "type": "p",
              "text": "An abnormal DMN has been **postulated** in **autism, schizophrenia, ADHD, posttraumatic stress and Alzheimer disease**. All of these involve cognitive problems in domains tied to the network."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Conditions for a valid baseline",
              "text": "Norms apply to a person who is **awake, at rest, in quiet, dim surroundings**. Resting state and **exact age** are both part of the comparison."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One unit for everything",
              "text": "Once features become standard scores they share the **same unit**. That lets you combine power, symmetry and coherence into one multivariate description."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Deviation is a signal, not a diagnosis",
              "text": "As with an ECG, departure from the norm points to a disturbed process and **may** have diagnostic value. It does not name the disorder by itself."
            }
          ]
        },
        {
          "id": "s0707a-a4",
          "title": "Neurometric analysis, step by step",
          "blocks": [
            {
              "type": "p",
              "text": "**Neurometric** analysis starts with EEG from the **19** scalp electrodes of the 10/20 system. Artifact is removed by eye or by computer. The program then extracts many **univariate** features, each describing one attribute of brain activity, and compares each with the value expected for age."
            },
            {
              "type": "steps",
              "title": "From clean EEG to a multivariate score (Figure 7.7-3)",
              "items": [
                [
                  "Edit",
                  "Obtain a sample that is **free of artifact**."
                ],
                [
                  "Extract",
                  "Compute a large set of **univariate features** at each electrode."
                ],
                [
                  "Step A: transform",
                  "Apply a **logarithmic** transform so that the values follow a **Gaussian** (normal) distribution."
                ],
                [
                  "Step B: regress on age",
                  "Use regression equations to find the **mean and standard deviation** expected at the patient's exact age."
                ],
                [
                  "Step B, continued: Z score",
                  "Express the gap between observed and expected values in **standard deviations**."
                ],
                [
                  "Step C: combine",
                  "Merge chosen Z scores into one multivariate measure, such as a **Mahalanobis distance**."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Some investigators have proposed other transforms. These may bring the data closer to Gaussian, but they do **not** change feature values in a significant way."
            },
            {
              "type": "h",
              "text": "What the Z score means"
            },
            {
              "type": "p",
              "text": "A **Z score** estimates how likely it is that a **healthy person of the same age** would show this value by chance. Clinical laboratories use the same logic when they report blood tests. Using Z scores throughout also justifies **parametric statistics** in later analysis."
            },
            {
              "type": "h",
              "text": "Why combine features"
            },
            {
              "type": "p",
              "text": "Raw features carry different units: absolute power in **microvolts**, relative power as a **percent** and coherence as a **correlation**. Converting them all to probability lets them join in a single **brain state vector**. This gives an estimate of overall severity in one region, across several, or in the links between them."
            },
            {
              "type": "defs",
              "title": "Key terms",
              "items": [
                [
                  "Univariate feature",
                  "A **single** measure, such as relative theta power at one site."
                ],
                [
                  "Multivariate feature",
                  "**Several** measures merged into one score."
                ],
                [
                  "Mahalanobis distance",
                  "A combined score that **removes overlap from features that correlate with each other**, so the same abnormality is not counted twice."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Maturational lag and developmental deviation"
            },
            {
              "type": "p",
              "text": "In developmental disorders, multivariate scores can show which of two kinds of abnormality is present. This may affect prognosis and treatment."
            },
            {
              "type": "table",
              "caption": "Two patterns of abnormal development",
              "head": [
                "Feature",
                "Maturational lag",
                "Developmental deviation"
              ],
              "rows": [
                [
                  "Would it be normal at another age?",
                  "**Yes, in a younger child**",
                  "**No, at any age**"
                ],
                [
                  "Nature of the activity",
                  "Seen in normal brains but **late for age**",
                  "**Not part of normal** function"
                ],
                [
                  "Unpublished observation",
                  "Likely to normalize with time without drug treatment",
                  "More common among those who responded to medication"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Order of operations",
              "text": "**Transform**, then **age-regress and compute Z**, then **combine**. The Mahalanobis distance comes last because it is built from Z scores."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Lag or deviation",
              "text": "Ask whether the pattern would look normal in a **younger** child. If so, it is a **lag**. If it fits no age, it is a **deviation**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Unpublished evidence",
              "text": "The link between these two patterns and drug response comes from **unpublished findings**. Do not use it alone to start or withhold medication."
            }
          ]
        },
        {
          "id": "s0707a-a5",
          "title": "Reading a qEEG report",
          "blocks": [
            {
              "type": "p",
              "text": "A report on one person lists each feature as its **deviation from the norm for age**. Results come as **tables**, with significant values highlighted, or as **color maps** of the head."
            },
            {
              "type": "table",
              "caption": "Measure sets in a neurometric report",
              "head": [
                "Measure",
                "What it describes"
              ],
              "rows": [
                [
                  "Absolute power (microvolts squared)",
                  "Amount of power in each band and in the **total** spectrum"
                ],
                [
                  "Relative power (percent)",
                  "Each band's **share** of the total"
                ],
                [
                  "Mean frequency",
                  "The point that **splits a band's power in half**"
                ],
                [
                  "Coherence, phase, asymmetry",
                  "**Connectivity** for electrode pairs within and between hemispheres"
                ],
                [
                  "Complexity: entropy, fractal dimension and others",
                  "Disruption of **neural networks**"
                ]
              ],
              "note": "Power measures are computed for the 19 monopolar derivations. Bipolar pairs within each hemisphere are analyzed too. Here alpha is treated as one band, 7.5 to 12.5 Hz."
            },
            {
              "type": "list",
              "title": "What a change may reflect",
              "items": [
                "**Power**: **brain edema**, or shifts in neurochemistry, glucose metabolism or oxygen flow, among other causes.",
                "**Connectivity**: disrupted **neuronal transmission** between regions.",
                "**Complexity**: **disorganized networks**. These are nonlinear measures that go beyond frequency analysis."
              ]
            },
            {
              "type": "h",
              "text": "Reading the color maps"
            },
            {
              "type": "p",
              "text": "Maps are drawn **nose up, with the left hemisphere on the left**. Color stands for a Z value, and each Z value has a known probability. **Z of plus or minus 1.96 means P below .05**."
            },
            {
              "type": "table",
              "caption": "Color code used in the group maps (Figure 7.7-4)",
              "head": [
                "Color",
                "Meaning"
              ],
              "rows": [
                [
                  "**Black**",
                  "No departure from the age norm"
                ],
                [
                  "**Red, orange, yellow**",
                  "Significant **excess**"
                ],
                [
                  "**Blue to light green**",
                  "Significant **deficit**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "For a **group average** map, take the Z value that the color stands for and multiply it by the **square root of the number of people**. This estimates significance for the group."
            },
            {
              "type": "table",
              "caption": "Groups shown in the maps (Figure 7.7-4)",
              "head": [
                "Group",
                "Number",
                "Point to notice"
              ],
              "rows": [
                [
                  "Healthy people not used to build the norms",
                  "181",
                  "Maps are **dark**: no deviation"
                ],
                [
                  "Unipolar depression",
                  "89",
                  "Tested while depressed"
                ],
                [
                  "Bipolar depression",
                  "38",
                  "Tested while depressed"
                ],
                [
                  "Chronic schizophrenia, off medication over 3 months",
                  "26",
                  "Looks similar to the medicated group"
                ],
                [
                  "Chronic schizophrenia, on medication",
                  "93",
                  "Looks similar to the unmedicated group"
                ],
                [
                  "OCD, later SSRI **responders**",
                  "37",
                  "Recorded **drug free**, before treatment"
                ],
                [
                  "OCD, later SSRI **nonresponders**",
                  "18",
                  "Recorded drug free, before treatment"
                ],
                [
                  "Mild cognitive impairment, GDS stage 3",
                  "64",
                  "**Milder** abnormality than Alzheimer disease"
                ],
                [
                  "Alzheimer disease, GDS stages 4 to 6",
                  "108",
                  "**Greater** abnormality in theta, beta and mean frequency"
                ],
                [
                  "Children with ADHD",
                  "100",
                  "Shows both excesses and deficits"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Connectivity and complexity in practice"
            },
            {
              "type": "list",
              "items": [
                "Connectivity measures are increasingly used to describe **mild traumatic brain injury**, concussion, postconcussive syndrome, **PTSD**, autism and Alzheimer disease.",
                "One example is a **64-year-old with early cognitive decline**. A **theta coherence** map codes each electrode pair as too low (**hypocoherent**) or too high (**hypercoherent**) (Figure 7.7-5).",
                "Complexity measures, including chaos-based measures, entropy and mutual information, have been especially useful in **anesthesia**, **traumatic brain injury** and PTSD."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Map reading in one line",
              "text": "**Black is normal, hot is excess, cool is deficit.** Z of plus or minus 1.96 marks P below .05."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A graded change",
              "text": "From **mild cognitive impairment to Alzheimer disease** the abnormality grows, most clearly in relative **theta**, relative **beta** and **mean frequency** of the whole spectrum."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Group maps are not patient maps",
              "text": "An average of 100 people can be highly significant while the hue looks modest. Do not read one patient's map as if the **square root of N** rule applied."
            }
          ]
        },
        {
          "id": "s0707a-a6",
          "title": "How the brain generates and regulates EEG rhythms",
          "blocks": [
            {
              "type": "p",
              "text": "EEG rhythms come from loops linking the **thalamus**, **cortex**, **brainstem** and **limbic system**, as drawn in Figure 7.7-6. Alpha is the starting point. Inhibition slows it toward theta, and arousal speeds it toward beta."
            },
            {
              "type": "table",
              "caption": "Rhythms and their proposed sources",
              "wide": true,
              "head": [
                "Rhythm",
                "Frequency",
                "Source",
                "Linked to"
              ],
              "rows": [
                [
                  "Delta",
                  "0.5 to 3.5 Hz",
                  "**Cortical** neurons",
                  "**Deafferentation**, ischemia, raised intracranial pressure"
                ],
                [
                  "Theta",
                  "About 3.5 to 7.5 Hz",
                  "**Slowed thalamic pacemakers**; also limbic outflow through thalamus and cingulate",
                  "Inhibition of the pacemakers; **memory retrieval**"
                ],
                [
                  "Alpha",
                  "About 7.5 to 12.5 Hz",
                  "**Thalamic pacemaker** neurons",
                  "The intrinsic resting rhythm"
                ],
                [
                  "Beta",
                  "12.5 to 25 Hz",
                  "**Thalamocortical and corticocortical** exchange",
                  "Information processing and consciousness"
                ],
                [
                  "Gamma",
                  "30 to 50 Hz",
                  "Thalamocortical and corticocortical exchange",
                  "Information processing and consciousness; **rides on theta** in memory retrieval"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Slowing: alpha to theta",
              "items": [
                [
                  "Cortex",
                  "Signals the **nucleus reticularis**, a shell that wraps much of the thalamus."
                ],
                [
                  "Nucleus reticularis",
                  "Releases **GABA** onto the thalamic pacemakers."
                ],
                [
                  "Pacemaker neurons",
                  "Become **hyperpolarized** and fire more slowly."
                ],
                [
                  "EEG",
                  "Frequency can drop to 5 or 6 Hz, which counts as **theta**."
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Speeding: arousal to beta",
              "items": [
                [
                  "Arousing input",
                  "Arrives at the **midbrain reticular formation** and the specific sensory **thalamocortical relay** nuclei."
                ],
                [
                  "Ascending reticular activating system",
                  "Sends **cholinergic** output to the nonspecific (diffuse projection) thalamic nuclei and to the nucleus reticularis."
                ],
                [
                  "GABA effect",
                  "Is **opposed**, so the brake comes off."
                ],
                [
                  "Pacemaker neurons",
                  "**Depolarize** and speed up, even to 12 to 15 Hz, usually called **beta**."
                ],
                [
                  "Result",
                  "Relay gates change their excitability, which can help to **focus attention**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "The two controls on the thalamic pacemaker",
              "head": [
                "Feature",
                "Brake",
                "Accelerator"
              ],
              "rows": [
                [
                  "Driven by",
                  "**Cortex**, through the nucleus reticularis",
                  "**Arousal**, through the reticular activating system"
                ],
                [
                  "Transmitter",
                  "**GABA**",
                  "**Acetylcholine**"
                ],
                [
                  "Effect on the membrane",
                  "**Hyperpolarizes**",
                  "**Depolarizes**"
                ],
                [
                  "EEG shift",
                  "Alpha down to **theta**",
                  "Up to **beta**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Striatal and limbic rhythms"
            },
            {
              "type": "defs",
              "title": "Other contributors",
              "items": [
                [
                  "Dorsal striatum",
                  "Takes part in **sensorimotor integration**."
                ],
                [
                  "Ventral striatum and amygdala",
                  "Carry **emotional state and affect**."
                ],
                [
                  "Limbic system",
                  "Works with these regions to **store and retrieve memories**."
                ],
                [
                  "Medialis dorsalis nucleus and cingulate cortices",
                  "The **exit route**. Theta leaves through this thalamic nucleus and the anterior and posterior cingulate."
                ],
                [
                  "Theta with phase-locked gamma",
                  "Slow theta waves carry fast gamma. This is taken to reflect **memory retrieval through the hippocampus**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Where alpha comes from",
              "text": "Alpha is set by **pacemaker neurons in the thalamus**, which synchronize neurons across the neocortex. **Delta** comes from the **cortex**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Slow waves and the medical differential",
              "text": "Excess delta often reflects **deafferentation, ischemia or raised intracranial pressure**. Think of a structural or medical cause when it appears."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Delta can be hidden",
              "text": "Certain **medicines** and **substance use** can lower delta. Record what the patient has taken before you call a low value reassuring. Several of the roles given to regions in this model remain **hypothetical**."
            }
          ]
        }
      ]
    },
    {
      "title": "qEEG source imaging, biomarkers, subtypes and ADHD",
      "sections": [
        {
          "id": "s0707a-b1",
          "title": "Multivariate scores and the brain signal space",
          "blocks": [
            {
              "type": "p",
              "text": "One abnormal number rarely tells the whole story. Because every neurometric feature is a **Z score**, any chosen set can be squeezed into **one estimate of total abnormality**. The **Mahalanobis distance** does this while correcting for features that move together."
            },
            {
              "type": "h",
              "text": "A patient as a point in space"
            },
            {
              "type": "p",
              "text": "The combined result can be drawn as an arrow (a **vector**) in a brain **signal space**. The arrow starts at the origin, which stands for the **healthy value for age**. Patients and healthy people then become points that can be compared."
            },
            {
              "type": "table",
              "caption": "How to read the vector",
              "head": [
                "Property",
                "What it stands for"
              ],
              "rows": [
                [
                  "**Origin**",
                  "The norm for the person's age"
                ],
                [
                  "**Length**",
                  "**How severe** the deviation is"
                ],
                [
                  "**Direction**",
                  "**What kind** of abnormality it is"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Two patients can have arrows of equal length that point different ways. They are equally abnormal, but the **nature** of the abnormality differs."
            },
            {
              "type": "table",
              "caption": "Two questions the signal space can answer",
              "head": [
                "Question",
                "Method",
                "Aim"
              ],
              "rows": [
                [
                  "Can qEEG separate one diagnosis from another, or from health?",
                  "**Classifier** functions, such as **discriminant analysis**",
                  "Find **biomarkers of diagnosis**"
                ],
                [
                  "Are there different types of patient inside one diagnosis?",
                  "**Cluster analysis**",
                  "Find **subtypes (phenotypes)**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Worked example: a theta coherence map"
            },
            {
              "type": "case",
              "title": "A 64-year-old with early cognitive decline",
              "text": "A 64-year-old has early signs of cognitive decline. The theta coherence map (Figure 7.7-5) takes the left frontopolar site, FP1, as the reference. Its theta is too tightly synchronized with near and far sites over the left hemisphere and midline, including C3, P3 and Pz.",
              "point": "This is **hypercoherence** between frontal and distant regions. It could serve as a **baseline** for tracking this patient over time."
            },
            {
              "type": "list",
              "title": "Reading the coherence map",
              "items": [
                "Each small head shows one **reference region** against all the others.",
                "**Black** regions are within normal limits.",
                "**Colored** regions are significant at **P below .05**, with extremes at **P below .001**.",
                "Theta is a useful band here because it has been **linked to how far cognition has declined** in older people."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Length and direction",
              "text": "Vector **length is severity**. Vector **direction is the type** of pathophysiology."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "More is not always better",
              "text": "Too much synchrony is also abnormal. **Hypercoherence** is a deviation from the norm, just as low coherence is."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "One map is a baseline",
              "text": "A single coherence map in early decline does not chart a course. The value lies in **repeat testing** of the same patient, and even that is proposed as something the map **might** do."
            }
          ]
        },
        {
          "id": "s0707a-b2",
          "title": "From scalp to brain: qEEG tomographic images",
          "blocks": [
            {
              "type": "p",
              "text": "Scalp electrodes record at the surface. **Source localization** works backward from the scalp signal to the **most probable** sources inside the brain. This calculation is called the **inverse solution**. The output is a **low-resolution, three-dimensional** image."
            },
            {
              "type": "steps",
              "title": "From scalp signal to brain slice",
              "items": [
                [
                  "Record",
                  "Use the **10/20** electrode positions."
                ],
                [
                  "Register",
                  "Line up those positions with a **probabilistic MRI atlas** from the **Montreal Neurological Institute**, based on **300** normal brains."
                ],
                [
                  "Solve",
                  "Compute the **inverse solution** from voltages or Z scores at each EEG frequency."
                ],
                [
                  "Compare",
                  "Score every **voxel** against the value expected for age."
                ],
                [
                  "Display",
                  "Color the voxels on **transaxial, sagittal or coronal** slices."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Because the atlas is an average brain, the patient does **not need an individual MRI**."
            },
            {
              "type": "defs",
              "title": "Two methods with voxel norms",
              "items": [
                [
                  "VARETA",
                  "**Variable Resolution Electromagnetic Tomographic Analysis**."
                ],
                [
                  "sLORETA",
                  "**Standardized Low-Resolution Brain Electrical Tomography**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "qEEG source imaging compared with other functional imaging",
              "head": [
                "Feature",
                "qEEG source imaging",
                "fMRI, PET, SPECT"
              ],
              "rows": [
                [
                  "Time resolution",
                  "**Milliseconds** (shared with MEG)",
                  "Slower"
                ],
                [
                  "Voxel norms for age",
                  "**Available**",
                  "Said to be lacking"
                ],
                [
                  "Equipment",
                  "Cheap and **portable**; works at the **point of care**",
                  "Fixed scanner or camera"
                ],
                [
                  "Burden on the patient",
                  "**No radiation** and no need to lie still in a machine",
                  "Restraint of movement, radiation or both, depending on the method"
                ],
                [
                  "Spatial detail",
                  "**Low resolution**, a probable source",
                  "Used as the check on qEEG accuracy"
                ]
              ],
              "note": "These advantages are put forward by researchers who developed the field."
            },
            {
              "type": "p",
              "text": "Supporters cite repeated **coregistration studies** with MRI, fMRI, PET and SPECT as evidence of anatomical accuracy. **Real-time** source imaging is now possible and may open new ways to study psychiatric disorders."
            },
            {
              "type": "h",
              "text": "Two origins of theta"
            },
            {
              "type": "p",
              "text": "The circuit model in Figure 7.7-6 gives theta **two quite different origins**."
            },
            {
              "type": "table",
              "caption": "Two systems and two kinds of theta (Figure 7.7-6)",
              "head": [
                "Feature",
                "Exogenous system",
                "Endogenous system"
              ],
              "rows": [
                [
                  "Carries",
                  "**Incoming sensory** information",
                  "**Stored memories** and emotional state"
                ],
                [
                  "Main path",
                  "Thalamocortical relay neurons to cortex, with a branch to the **midbrain**",
                  "Striatum, amygdala and **limbic system**, out through thalamus and cingulate"
                ],
                [
                  "How theta arises",
                  "GABA slows alpha to 6 to 7 Hz and tends to **close the thalamic gates**",
                  "Theta at 3.5 to 7.5 Hz carries gamma during **memory retrieval**"
                ]
              ],
              "note": "Cholinergic arousal does the reverse of GABA: it speeds the rhythm and opens the gates."
            },
            {
              "type": "p",
              "text": "The same model gives proposed roles to **acetylcholine**, **dopamine**, **GABA** and **serotonin**, among others. Each link between regions is marked as excitatory or inhibitory. These transmitters and roles are **hypotheses**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Inverse solution",
              "text": "The step that estimates **intracranial sources from scalp EEG** is the **inverse solution**. VARETA and sLORETA are two ways to do it with voxel norms."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Speed is the strength",
              "text": "Only **EEG and MEG** follow brain activity in **milliseconds**. Choose them when timing matters more than fine anatomy."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Probable, not certain",
              "text": "The image shows the **mathematically most probable** source on an **average** brain. It is not a picture of this patient's own anatomy."
            }
          ]
        },
        {
          "id": "s0707a-b3",
          "title": "Regions of interest and what they show",
          "blocks": [
            {
              "type": "p",
              "text": "Each voxel in a source image carries its own significance value. These values can be summed up for a **region of interest (ROI)** to show where one patient's brain is most abnormal."
            },
            {
              "type": "table",
              "caption": "Two ways to choose a region of interest",
              "head": [
                "Feature",
                "Anatomy first",
                "Significance first"
              ],
              "rows": [
                [
                  "Starting point",
                  "A named region from an atlas such as **Talairach**",
                  "A **threshold**, for example P below .05"
                ],
                [
                  "Method",
                  "Gather all voxels that lie in the region",
                  "**Delete** every voxel below the threshold, then see what is left"
                ],
                [
                  "Result",
                  "**Mean, median** or percentage of significant voxels",
                  "Region **named afterward** from a matched stereotaxic atlas"
                ],
                [
                  "ROI is defined by",
                  "**Location**",
                  "**Size of the deviation**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Scoring and comparing",
              "items": [
                "Severity can be scored by **adding up the Z scores** of all voxels in the ROI.",
                "It can also be scored by **counting the voxels** above threshold.",
                "Scores **before and after treatment** could then be compared to judge benefit.",
                "**Statistical probability mapping (SPM)** and **nonparametric mapping (SnPM)**, familiar from fMRI, are other options."
              ]
            },
            {
              "type": "table",
              "caption": "Source images in three groups",
              "wide": true,
              "head": [
                "Figure",
                "Who",
                "Band",
                "Main finding"
              ],
              "rows": [
                [
                  "7.7-7",
                  "One patient with **Alzheimer disease**; voxels with Z below **3.29** removed (P below .001)",
                  "Theta 4.3 Hz; beta 17 Hz",
                  "Theta **excess** in **hippocampal and parahippocampal** regions; beta deficit in frontal cortex"
                ],
                [
                  "7.7-8",
                  "Older adults with **subjective complaints only** (GDS 2), three groups of **5**",
                  "Theta 4.3 Hz",
                  "Baseline theta excess compared by later outcome at **5 to 7 years**"
                ],
                [
                  "7.7-9",
                  "**77** people with pain",
                  "5.46 to 9.36 Hz",
                  "**Overactivation**; no deactivation in the image"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Looking ahead from subjective complaints"
            },
            {
              "type": "p",
              "text": "In Figure 7.7-8 every older adult had complaints but **no measurable deficit** at the start. Over follow-up one group **stayed stable**, one declined to **mild cognitive impairment** and one converted to **Alzheimer disease** (GDS 4 to 6). Regions of increasing abnormality included **parietal-temporal cortex**, the **hippocampus** and the **parahippocampus**, in keeping with other imaging."
            },
            {
              "type": "h",
              "text": "Possible uses"
            },
            {
              "type": "list",
              "items": [
                "An **adjunct** to diagnosis and choice of treatment.",
                "Checks on **bioavailability** and drug effect, and a tool in **drug development**.",
                "A guide for **magnetic resonance spectroscopy (MRS)**, which measures **metabolites, transmitters and ions** in a chosen region. This pairing might one day become routine."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Alzheimer pattern",
              "text": "In the Alzheimer example the greatest **theta excess** lies in the **hippocampal and parahippocampal** regions."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "EEG says where, MRS says what",
              "text": "A qEEG source image can point to **where** function is abnormal. MRS can then ask **which chemical** has changed there."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Very small groups",
              "text": "The images that separate stable from declining older adults come from only **5 people per group**. They cannot tell one worried patient what will happen."
            }
          ]
        },
        {
          "id": "s0707a-b4",
          "title": "qEEG biomarkers of psychiatric diagnoses",
          "blocks": [
            {
              "type": "p",
              "text": "A departure from the norm implies **dysregulation**, either local or across a network. Researchers report that a **high proportion** of patients in every diagnostic group show significant qEEG deviations. Many papers go further and say the profiles can suggest the **most probable DSM diagnosis**."
            },
            {
              "type": "list",
              "title": "Roles claimed for a qEEG biomarker",
              "items": [
                "An **adjunct** to diagnosis, not a replacement.",
                "**Staging**, as in dementia, where greater abnormality goes with greater cognitive impairment.",
                "Help in **choosing** treatment and in **measuring** the response."
              ]
            },
            {
              "type": "p",
              "text": "Dementia shows the staging idea well. Moving from mild impairment to Alzheimer disease, relative **theta rises further**, relative **beta falls further** and the **mean frequency slows**."
            },
            {
              "type": "h",
              "text": "How a classifier is built"
            },
            {
              "type": "p",
              "text": "Picture each patient as a dot in signal space. If a disorder has a distinctive profile, its patients form a **swarm** in one region, and another disorder forms a swarm elsewhere (Figure 7.7-11). A classifier looks for the best way to **separate the swarms**."
            },
            {
              "type": "defs",
              "title": "Classifier tools",
              "items": [
                [
                  "Genetic algorithm",
                  "An **evolutionary** search with a random element. New candidate solutions build on the **best earlier ones**."
                ],
                [
                  "Logistic regression",
                  "One of the standard statistical tools used for group separation."
                ],
                [
                  "Support vector machine (SVM)",
                  "A **machine learning** option for separating groups."
                ],
                [
                  "Neural network",
                  "Another machine learning option."
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Genetic algorithm, start to finish",
              "items": [
                [
                  "Search",
                  "Try many sets of features, with some **randomness** at each round."
                ],
                [
                  "Select",
                  "Let strong performers **shape the next round**."
                ],
                [
                  "Weight",
                  "Combine the final features into a **weighted score**."
                ],
                [
                  "Threshold",
                  "Compare the score with a cutoff taken from the **receiver operating characteristic (ROC) curve**."
                ],
                [
                  "Report",
                  "Give the **probability** that the person belongs to a group."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Published algorithms are judged by sensitivity, specificity, **area under the curve (AUC)** and predictive values. Proponents state that results **equal or exceed** accepted tests such as **CT** for stroke or traumatic brain injury and **MRI with diffusion tensor imaging (DTI)** for concussion."
            },
            {
              "type": "h",
              "text": "Concussion as a model"
            },
            {
              "type": "list",
              "items": [
                "The main contributors to the concussion biomarker are **connectivity** features. This fits what is known of the injury.",
                "The biomarker **correlates with DTI** findings, which suggests that it reflects **white matter tract** dysfunction.",
                "Links between qEEG and advanced imaging in other groups have led to the idea that qEEG could **stand in for neuroimaging**, above all at the **point of care**."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Standing in psychiatric diagnosis",
              "text": "qEEG is a **research tool** and is **not accepted for psychiatric diagnosis** by the American Academy of Neurology and the American Clinical Neurophysiology Society (**1997**). The Academy advised against using it to confirm ADHD in **2016**. Diagnosis rests on **clinical evaluation** (see the update)."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Concussion biomarker",
              "text": "Its key features are **connectivity** measures, and it correlates with **DTI** evidence of **white matter** dysfunction."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Three signs of slowing",
              "text": "Group data in dementia show **more theta, less beta and a slower mean frequency** together."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Strong claims, interested sources",
              "text": "Claims that qEEG matches CT or MRI come from researchers who **advance the method**. Accuracy in a study sample does not make it a stand-alone test for your patient."
            },
            {
              "type": "update",
              "year": 2016,
              "title": "What professional bodies say about qEEG in psychiatry",
              "text": "Professional bodies have not accepted qEEG for psychiatric diagnosis. The **American Academy of Neurology and the American Clinical Neurophysiology Society (1997)** called it investigational for psychiatric disorders; qEEG groups disputed that report. In **2013** the FDA cleared a device that measures the **theta/beta ratio** only as an **aid** beside a full clinical evaluation at ages 6 to 17. In **2016** the AAN advised against using the ratio to confirm ADHD outside research, because early group differences did not replicate. ADHD stays a **clinical diagnosis**. Use a standard EEG when you suspect seizures, delirium or another medical cause.",
              "source": "Nuwer M, Assessment of digital EEG, quantitative EEG, and EEG brain mapping (AAN and ACNS), Neurology 1997; Nuwer MR, Buchhalter J, Shepard KM, Quantitative EEG in attention-deficit/hyperactivity disorder: a companion payment policy review, Neurol Clin Pract 2016"
            },
            {
              "type": "update",
              "year": 2019,
              "title": "What the concussion measure is cleared for",
              "text": "The US FDA cleared the **Concussion Index** in **September 2019** as an **aid**, beside a standard neurological assessment, for people aged **13 to 25** with a **Glasgow Coma Scale score of 15** within **3 days** of a head injury. It is not EEG alone: the score combines **EEG features, cognitive test results and selected symptoms**. No cleared device is a stand-alone test for traumatic brain injury. Concussion remains a **clinical diagnosis**.",
              "source": "FDA 510(k) K190815, BrainScope TBI (September 2019); Department of Defense, medical devices for assessment of TBI (2025)"
            }
          ]
        },
        {
          "id": "s0707a-b5",
          "title": "Subtypes inside one diagnosis",
          "blocks": [
            {
              "type": "p",
              "text": "Two patients with the same DSM diagnosis often respond differently to the **same drug**. One explanation is that similar symptoms hide **different pathophysiology**. qEEG subtyping tries to expose this **heterogeneity**."
            },
            {
              "type": "table",
              "caption": "Two levels of similarity (Figure 7.7-12)",
              "head": [
                "Level",
                "What it captures",
                "What it yields"
              ],
              "rows": [
                [
                  "**First order**",
                  "Shared features that produce similar overall symptoms",
                  "The **DSM diagnosis**"
                ],
                [
                  "**Second order**",
                  "Finer differences among patients in the same swarm",
                  "**Subtypes** that may matter for treatment"
                ]
              ],
              "note": "The diagram shows subtypes A and B within disease Y, and C and D within disease X."
            },
            {
              "type": "p",
              "text": "A \"feature\" need not be a single measure. It can be a **composite**, such as a **ratio**. Another example is cordance, a connectivity measure that links regions."
            },
            {
              "type": "p",
              "text": "Diagnosis still rests largely on **clinical evaluation**, except where a dual diagnosis is in question. For this reason the **most useful** role of qEEG may lie in **subtyping** rather than in diagnosis."
            },
            {
              "type": "table",
              "caption": "Where qEEG subtyping has been studied",
              "head": [
                "Condition",
                "What subtypes were linked to"
              ],
              "rows": [
                [
                  "ADHD",
                  "Good or poor response to **stimulants**; response to **nonstimulants**"
                ],
                [
                  "OCD",
                  "Response to **SSRIs**"
                ],
                [
                  "Crack-cocaine dependence",
                  "Likelihood of **relapse**"
                ],
                [
                  "Psychosis or schizophrenia",
                  "Different **pathophysiologic profiles**"
                ],
                [
                  "Healthy older adults",
                  "Future **cognitive decline**"
                ],
                [
                  "Depressed state",
                  "Response to **antidepressants**"
                ],
                [
                  "Concussion",
                  "**Rapid or prolonged** recovery"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Example: six clusters in psychosis"
            },
            {
              "type": "p",
              "text": "Cluster analysis of **377** patients, all psychotic, gave **six** subtypes (Figure 7.7-10). Images were made with **VARETA**. Every cluster mixed several **DSM-IV-TR or ICD-10** diagnoses: alcoholism, depression, and schizophrenia that was medicated, unmedicated or first episode and never medicated."
            },
            {
              "type": "table",
              "caption": "Excess and deficit across the six clusters",
              "head": [
                "Feature",
                "Excess activity",
                "Deficient activity"
              ],
              "rows": [
                [
                  "Frequencies",
                  "**Wide** range",
                  "**Narrow** range, in the **mid to high alpha** band"
                ],
                [
                  "Brain regions",
                  "**Diverse**",
                  "**Very consistent**"
                ],
                [
                  "Suggested meaning",
                  "**Several** upregulated transmitters",
                  "**Few, or even one**, downregulated transmitter"
                ]
              ],
              "note": "Cluster sizes 1 to 6: 53, 93, 65, 24, 110 and 32."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Same symptoms, different brains",
              "text": "qEEG **cluster analysis** reveals **pathophysiologic heterogeneity** within one diagnosis. This may explain variable drug response."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Clusters cross diagnoses",
              "text": "In the psychosis study, each cluster held **more than one diagnosis**. Physiology and DSM labels did not line up one to one."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Transmitters were inferred",
              "text": "No transmitter was measured in the cluster study. The idea of a **single downregulated transmitter** is a **suggestion** drawn from EEG patterns."
            }
          ]
        },
        {
          "id": "s0707a-b6",
          "title": "qEEG in attention-deficit/hyperactivity disorder",
          "blocks": [
            {
              "type": "p",
              "text": "qEEG has been studied widely as an **adjunct** in children, adolescents and young adults with attention and learning problems. Studies report high accuracy in separating ADHD from **healthy controls**, from **learning disabilities**, and medication **responders from nonresponders**. Adding **behavioral measures** improved sensitivity for long-term response."
            },
            {
              "type": "defs",
              "title": "Features used in ADHD",
              "items": [
                [
                  "Theta/beta ratio (TBR)",
                  "Rises when **theta increases and beta decreases**."
                ],
                [
                  "Alpha peak frequency (APF)",
                  "A **low frontal** value predicted **nonresponse to methylphenidate**."
                ],
                [
                  "Alpha reactivity",
                  "The change in alpha between **eyes closed** and **eyes open**. It is **smaller in ADHD**, which supports a problem of **arousal**."
                ],
                [
                  "Frontal theta activity and cordance",
                  "Further features used to tell groups apart."
                ]
              ]
            },
            {
              "type": "h",
              "text": "What the pooled evidence says"
            },
            {
              "type": "table",
              "caption": "Meta-analyses in ADHD",
              "head": [
                "Topic",
                "Evidence",
                "Finding"
              ],
              "rows": [
                [
                  "TBR",
                  "About 1,250 patients, DSM-IV-TR",
                  "**Not a reliable diagnostic** trait. It had **prognostic** value for stimulants, neurofeedback or both in a substantial subgroup"
                ],
                [
                  "Neurofeedback: symptoms",
                  "5 studies, about 300 patients",
                  "Some aspects of ADHD improved (see the update)"
                ],
                [
                  "Neurofeedback: durability",
                  "Compared with nonactive controls",
                  "More sustained effect, for at least 6 months after treatment (see the update)"
                ],
                [
                  "Drug and nondrug treatments",
                  "**Bayesian network** meta-analysis in children and adolescents",
                  "Weak evidence for single treatments over placebo. Combinations, such as behavioral therapy with a stimulant, were superior to placebo"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Subtypes"
            },
            {
              "type": "p",
              "text": "DSM-5 describes ADHD across the life span and keeps the symptom groups of **inattention, hyperactivity and impulsivity**. Some qEEG studies report **suggestive** differences between these profiles. Cluster analysis has also found subtypes with different sources on **VARETA**."
            },
            {
              "type": "table",
              "caption": "Two ADHD clusters on source imaging",
              "head": [
                "Feature",
                "Alpha-excess cluster",
                "Theta-excess cluster"
              ],
              "rows": [
                [
                  "Peak abnormality",
                  "**11 Hz** (high alpha)",
                  "**5.4 Hz** (theta)"
                ],
                [
                  "Main location",
                  "**Cortex**, most in the **right parietal** region",
                  "**Temporal cortex and hippocampus**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Early studies link subtype with treatment response. **Larger samples** are still needed."
            },
            {
              "type": "h",
              "text": "Neurofeedback"
            },
            {
              "type": "p",
              "text": "**Neurofeedback (NFB)** based on qEEG or qEEG sources is a growing nondrug treatment. Early work suggests that protocols could be **matched to a patient's qEEG**. Whether it can stand alone as a **first-line** treatment, and for which subtypes, is **still being studied**."
            },
            {
              "type": "p",
              "text": "In 2004 the American Academy of Pediatrics stated in a report that methods such as quantitative EEG will make the brain basis and the behavior of ADHD easier to document, and so improve understanding and treatment."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Theta/beta ratio",
              "text": "TBR is **not** a reliable **diagnostic** marker of ADHD. Its value in the pooled data was **prognostic**, in a subgroup. ADHD is a **clinical diagnosis**, and the ratio should not be used to confirm it outside research (see the update under qEEG biomarkers)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Low frontal alpha peak",
              "text": "A **low frontal APF** has predicted a poor response to **methylphenidate**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Who rated the outcome?",
              "text": "The lasting benefit of neurofeedback was seen against **nonactive** controls. Ratings by people who probably **did not know who was treated** show **no improvement** in ADHD symptoms. It should **not replace** medication or behavioral treatment (see the update)."
            },
            {
              "type": "update",
              "year": 2025,
              "title": "Neurofeedback for ADHD: no benefit when raters are blinded",
              "text": "A **2025** meta-analysis of **38 randomized trials** (2,472 people with ADHD) looked at ratings by people who probably did not know who was treated. **Neurofeedback did not improve ADHD symptoms** (standardized mean difference 0.04). Among cognitive tests only processing speed improved, slightly. Favorable results come mostly from raters who knew about the treatment. It should not replace medication or behavioral treatment.",
              "source": "Westwood 2025, neurofeedback for ADHD, JAMA Psychiatry"
            }
          ]
        }
      ]
    }
  ]
});
