/* Section 12.8, Functional Brain Imaging in Schizophrenia: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch12-08", "guide", {
  "intro": "Functional MRI shows which brain circuits work differently in groups of people with schizophrenia. This entry starts with the BOLD signal, perfusion imaging, study designs and statistics, and then the confounds that can mislead a reader. It goes on to findings in memory, sensory processing, emotion, medication, genetics and clinical risk. All of the results are group differences, and none is a test for one patient.",
  "objectives": [
    "Explain how the BOLD signal arises and how arterial spin labeling differs from it",
    "Compare block and event-related designs and choose the one that fits a clinical question",
    "Judge an fMRI report by its motion checks, statistical threshold, sample, medication and task performance",
    "Describe the changes in frontotemporal activation and connectivity during memory tasks in schizophrenia",
    "Contrast top-down and bottom-up limbic activation and link them to errors with threat faces",
    "Discuss the limits of medication and candidate-gene imaging studies",
    "Counsel families on what fMRI can and cannot show about the risk of psychosis"
  ],
  "parts": [
    {
      "title": "fMRI Methods, Confounds and Cognition",
      "sections": [
        {
          "id": "s1208-a1",
          "title": "Why fMRI, and How Perfusion Imaging Differs",
          "blocks": [
            {
              "type": "p",
              "text": "Functional imaging watches the brain while a person thinks, feels or rests. In schizophrenia it lets researchers break a complex mental process into parts and ask which **brain circuit** behaves abnormally. The aim is to connect symptoms and behavior with brain function, and then with **genomics**. Adding a **drug probe** to imaging can also join laboratory neuroscience to clinical work and may point toward treatment."
            },
            {
              "type": "p",
              "text": "Two uses of **functional magnetic resonance imaging (fMRI)** have grown most: mapping **activation** during tasks, and mapping **resting-state connectivity**."
            },
            {
              "type": "h",
              "text": "fMRI compared with PET"
            },
            {
              "type": "table",
              "caption": "Strengths and limits of fMRI, set against positron emission tomography (PET)",
              "head": [
                "Strengths of fMRI",
                "Limits of fMRI"
              ],
              "rows": [
                [
                  "Finer **spatial** detail",
                  "Loud **gradient noise** in the scanner"
                ],
                [
                  "Finer **temporal** detail",
                  "Hard to show stimuli or run tasks inside the **bore**"
                ],
                [
                  "Noninvasive, with **no ionizing radiation**",
                  "**Claustrophobia**"
                ],
                [
                  "Lines up directly with **anatomical** images",
                  "Low **signal-to-noise ratio** for most methods"
                ],
                [
                  "Easier to **repeat**, and cheaper",
                  "Most methods give **no physiologic units**"
                ]
              ],
              "note": "MRI-compatible equipment, such as a fiber-optic response pad, overcomes many of the limits (see Figure 12.8-1)."
            },
            {
              "type": "p",
              "text": "Cost, benefit and access have split the work between the two tools. In schizophrenia, most PET studies now look at **receptor function**, while studies linking brain and behavior use **fMRI**."
            },
            {
              "type": "h",
              "text": "Arterial spin labeling"
            },
            {
              "type": "p",
              "text": "Two fMRI methods are used most. One is **BOLD** imaging, short for **blood oxygenation level-dependent**. The other is **arterial spin labeling (ASL)**. ASL measures **perfusion**. It uses the patient's own arterial water as the tracer, so nothing is injected."
            },
            {
              "type": "steps",
              "title": "How ASL measures blood flow",
              "items": [
                [
                  "Label",
                  "Water in the feeding arteries is **magnetically tagged**"
                ],
                [
                  "Deliver",
                  "**Arterial flow** carries the tagged spins into brain tissue"
                ],
                [
                  "Decay",
                  "The tag fades at the **T1 relaxation rate**"
                ],
                [
                  "Compare",
                  "Images **with and without** labeling are compared to work out perfusion"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "BOLD and ASL side by side",
              "head": [
                "Feature",
                "BOLD",
                "ASL"
              ],
              "rows": [
                [
                  "What is measured",
                  "Signal shifts due to **deoxyhemoglobin**",
                  "**Perfusion** of brain tissue"
                ],
                [
                  "Units",
                  "Percentage **signal change**",
                  "**mL/100 g/min**"
                ],
                [
                  "Motion",
                  "May be **more** sensitive",
                  "May be **less** sensitive"
                ]
              ],
              "note": "ASL resembles the steady-state methods used in PET. Figure 12.8-4 shows an ASL flow map from a healthy person."
            },
            {
              "type": "p",
              "text": "Because ASL reads flow in the **parenchyma** itself, it is better localized than methods that rely on an **intravascular tracer**, which mostly pick up effects of **venous outflow**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The quantitative one",
              "text": "**ASL** gives cerebral blood flow in real units, **mL/100 g/min**. Most other fMRI methods give only relative change."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Match the tool to the question",
              "text": "A question about **receptors** points to **PET**. A question about which regions work during a **task** points to **fMRI**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Prepare the patient",
              "text": "fMRI has no radiation, but it is **loud and confined**. Ask about **claustrophobia** before a patient agrees to a research scan."
            }
          ]
        },
        {
          "id": "s1208-a2",
          "title": "The BOLD Signal, Block and Event-Related Designs",
          "blocks": [
            {
              "type": "p",
              "text": "BOLD imaging uses blood as its own marker. **Deoxyhemoglobin** disturbs the local magnetic field and **lowers** the signal on susceptibility-sensitive sequences, such as **echoplanar** or routine gradient echo."
            },
            {
              "type": "steps",
              "title": "From task to brighter image",
              "items": [
                [
                  "Task begins",
                  "A brain region becomes active"
                ],
                [
                  "Flow rises",
                  "Regional **blood flow** increases more than **oxygen use** does, as PET measurements show"
                ],
                [
                  "Deoxyhemoglobin falls",
                  "Its local amount **drops**, so there is less signal loss"
                ],
                [
                  "Signal rises",
                  "The region looks **brighter**, usually over **3 to 8 seconds**"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Size of the BOLD signal change",
              "head": [
                "Setting",
                "Reported change"
              ],
              "rows": [
                [
                  "Typical response",
                  "1% to 25% of regional image intensity"
                ],
                [
                  "**1.5 T** scanner",
                  "About 0.25% to 5%"
                ],
                [
                  "**3 T** and **7 T** scanners",
                  "Changes above 25% have been seen"
                ]
              ],
              "note": "The effect depends on field strength, so stronger magnets record larger changes."
            },
            {
              "type": "p",
              "text": "Newer ultrafast imaging, above all **multiband parallel acquisition**, can follow the signal over time and still cover many slices in a reasonable scan time."
            },
            {
              "type": "h",
              "text": "Two ways to arrange the stimuli"
            },
            {
              "type": "table",
              "caption": "Block and event-related designs",
              "wide": true,
              "head": [
                "Feature",
                "Block design",
                "Event-related design"
              ],
              "rows": [
                [
                  "Layout",
                  "Trials of one condition run **together**",
                  "Stimulus types are **mixed**"
                ],
                [
                  "Signal used",
                  "Summed over **20 seconds to minutes**",
                  "Response **time-locked** to each stimulus"
                ],
                [
                  "Question",
                  "Which regions serve this **task**?",
                  "Which regions respond to this **stimulus**?"
                ],
                [
                  "Errors",
                  "Mixed in with correct trials",
                  "**Correct and incorrect** trials can be separated"
                ]
              ],
              "note": "**Hybrid designs** space the stimuli so that one study can be analyzed both ways."
            },
            {
              "type": "h",
              "text": "Worked example: naming facial emotions"
            },
            {
              "type": "p",
              "text": "In one study, **17 healthy people** saw a stream of faces broken up by a control stimulus. The faces stayed the same, but the instruction changed by block: press for **happy, sad, anger or fear**. Comparing all face trials with the control stimulus shows the regions used to **identify emotion**. Comparing blocks with each other shows what is particular to one **target emotion** (see Figure 12.8-2)."
            },
            {
              "type": "list",
              "title": "What each analysis found in healthy people",
              "items": [
                "**Block analysis**: a circuit with **sensory, limbic and evaluative** parts",
                "**Event-related analysis**: more **limbic** activation when **fearful and angry** faces were named correctly (see Figure 12.8-3)"
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Less deoxyhemoglobin, more signal",
              "text": "Active tissue gets brighter on BOLD because **blood flow rises more than oxygen use**, so local **deoxyhemoglobin falls**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Two questions, one task",
              "text": "A block design asks what the brain does while **searching** for fear. An event-related design asks what it does **each time a fearful face appears**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "BOLD is a relative measure",
              "text": "BOLD tracks a **blood oxygen effect** and gives **relative change**, not an absolute amount of brain activity. When you read a report, check the **field strength** before comparing signal sizes across studies."
            }
          ]
        },
        {
          "id": "s1208-a3",
          "title": "Processing and Statistics",
          "blocks": [
            {
              "type": "p",
              "text": "Raw fMRI data need cleaning, alignment and statistics before any map can be drawn. These methods have become more **standardized**."
            },
            {
              "type": "steps",
              "title": "Preparing the images",
              "items": [
                [
                  "Clean",
                  "Correct for **motion**, apply a **high-pass filter**, **smooth** the images and scale them"
                ],
                [
                  "Check motion",
                  "Review the **translational motion** values to rule out excessive movement"
                ],
                [
                  "Strip",
                  "Remove areas that are **not brain**"
                ],
                [
                  "Coregister",
                  "Line up functional images with the person's own **structural** scan"
                ],
                [
                  "Normalize",
                  "Work out the move into a **standard anatomical space**, then apply it to the statistical maps made in the person's own space"
                ]
              ]
            },
            {
              "type": "p",
              "text": "A more advanced form of **spatial normalization** borrows **high-dimensional deformations** from the anatomical images. It lines people up more accurately and may make activation easier to detect. It also lets **brain volume** and activity be correlated **voxel by voxel**, since both image types go through the same transformation."
            },
            {
              "type": "h",
              "text": "Two levels of statistics"
            },
            {
              "type": "table",
              "caption": "Subject-level and group-level analysis",
              "head": [
                "Level",
                "What is done"
              ],
              "rows": [
                [
                  "**Subject-level time series**",
                  "Each condition is fitted to a **canonical hemodynamic response**, sometimes with its **temporal derivative**. **Linear contrasts** give a map for each person"
                ],
                [
                  "**Group-level random effects**",
                  "Maps are compared **within and between groups**. Thresholds use cluster **extent (k)** and **peak height (u)**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "A common threshold pairs an **uncorrected** P of .005 for height with a **cluster** P of .05 or less. Under **Gaussian field** theory this gives a corrected probability of P < .05 (see the update)."
            },
            {
              "type": "h",
              "text": "Beyond the whole-brain map"
            },
            {
              "type": "defs",
              "title": "Other ways to read the data",
              "items": [
                [
                  "Region-of-interest analysis",
                  "Unlike a **whole-brain** search, it takes the **percentage signal change** from chosen nodes of a **hypothesized network**"
                ],
                [
                  "Lagged stimulus indicators",
                  "Mark the stimulus type for each scan, so no assumed response shape is **needed**"
                ],
                [
                  "Beta (β) parameters",
                  "Regression coefficients that estimate the response at each time point, from stimulus onset to **16 seconds** after it"
                ],
                [
                  "Pattern analysis and classification",
                  "**High-dimensional** methods that pick up structural and functional patterns **spread across** the brain"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Pattern methods fill a real gap. Testing one voxel or one region at a time **misses correlations** between measurements at **different locations**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Cluster results can mislead",
              "text": "**Cluster-size** testing with a **lenient first threshold** can give many **false positives**. Voxel-by-voxel testing is safer (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Read the threshold first",
              "text": "Ask whether the P value is **corrected or uncorrected**, and what **cluster** rule was used. A colored map means little without these."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Movement",
              "text": "Motion correction does **not** end the matter. The **motion values** still need to be checked before the map is trusted."
            },
            {
              "type": "update",
              "year": 2016,
              "title": "Cluster statistics and false positives",
              "text": "**Eklund, Nichols and Knutsson (2016)** ran about 3 million analyses on resting scans in which no real effect could exist. Common software should have been wrong 5 percent of the time; with **cluster-size** testing it was wrong in up to **70 percent** of runs, worst with a **lenient first threshold**. Voxel-by-voxel testing was safe, and **permutation** testing did better. Read older fMRI papers that rest on weak cluster results with care.",
              "source": "Eklund 2016, Cluster failure, PNAS"
            }
          ]
        },
        {
          "id": "s1208-a4",
          "title": "Connectivity and Graph Theory",
          "blocks": [
            {
              "type": "p",
              "text": "Most fMRI studies ask which regions light up during a task. **Connectivity analysis** asks a different question: which regions **rise and fall together**? In patients, it can test whether a deficit goes with **weaker links** between regions. The result is a picture of **networks** spread across the brain, with a number for how strongly their parts interact."
            },
            {
              "type": "defs",
              "title": "Key terms",
              "items": [
                [
                  "Functional connectivity",
                  "The **correlation over time** of neural activity in different brain regions"
                ],
                [
                  "Time series correlation",
                  "Correlates regions **within one person** across the whole experiment"
                ],
                [
                  "Default mode",
                  "The **resting** state in which this method has worked well; it also works across many cognitive and physiologic states"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Several approaches exist. Which one is **best has not been settled**."
            },
            {
              "type": "h",
              "text": "Graph theory"
            },
            {
              "type": "p",
              "text": "Graph theory treats the brain as a set of points joined by lines. It can size up communication both **inside** a network and **between** networks."
            },
            {
              "type": "table",
              "caption": "Graph theory vocabulary",
              "head": [
                "Term",
                "Meaning in brain imaging"
              ],
              "rows": [
                [
                  "**Node (vertex)**",
                  "A brain region that communicates with others"
                ],
                [
                  "**Edge**",
                  "The link between two nodes, valued by **connection strength**"
                ],
                [
                  "**Edge value**",
                  "Any measure of relatedness, such as **BOLD signals that fluctuate together**"
                ],
                [
                  "**Community structure**",
                  "How nodes group together, including **modularity** and **cohesiveness**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "A node may be in step with",
              "items": [
                "**Adjacent** nodes",
                "Nodes in the **homotopic** region, the matching area on the other side",
                "Nodes in an entirely **different** region"
              ]
            },
            {
              "type": "list",
              "title": "Networks that graph theory has helped to identify",
              "items": [
                "**Default mode**",
                "**Salience**",
                "**Cognitive control**"
              ]
            },
            {
              "type": "h",
              "text": "What this offers schizophrenia research"
            },
            {
              "type": "p",
              "text": "Academic centers across the world have MR scanners, so the literature is large. Its converging results may supply **biomarkers** for studying psychosis as a **continuum** with several **dimensions**, rather than as one fixed category. These are research aims, and none of the measures here is offered as a test for one patient."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Definition to know",
              "text": "**Functional connectivity** is a **temporal correlation** of activity between regions. It is a statistical link, not proof of a direct wire between them."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Activation and connection are separate",
              "text": "A region can activate during a task while its **links** with other regions are altered. One finding does not tell you the other."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Potential biomarkers only",
              "text": "Imaging results in schizophrenia are only **potential** biomarkers. They come from **group comparisons**."
            }
          ]
        },
        {
          "id": "s1208-a5",
          "title": "Clinical Confounds in Patient Studies",
          "blocks": [
            {
              "type": "p",
              "text": "fMRI studies have found abnormal activity in schizophrenia across many areas: **movement, attention, working memory, emotion processing** and **word fluency**, as well as effects of **medication**. They suggest that poor performance and abnormal activation are **linked**. Newer work also looks at people **early in psychosis** and at **other psychotic disorders**."
            },
            {
              "type": "p",
              "text": "Before accepting a finding, ask who was scanned. The problems below are **not unique** to imaging, but they shape what a result means and to whom it applies."
            },
            {
              "type": "table",
              "caption": "Clinical variables that can distort an fMRI result",
              "wide": true,
              "head": [
                "Variable",
                "Problem",
                "What helps"
              ],
              "rows": [
                [
                  "**Sample size**",
                  "Most samples are **small** and lack power for clinical questions",
                  "A **large** patient sample"
                ],
                [
                  "**Age**",
                  "Controls are often **undergraduates**; patients are likely to be **older**",
                  "Controls balanced on **sociodemographic** factors"
                ],
                [
                  "**Gender**",
                  "Men have an **earlier onset**, with worse **premorbid functioning** and outcome",
                  "Enough men and women to study the effect"
                ],
                [
                  "**Diagnostic mix**",
                  "Some **subcategories** may be poorly represented",
                  "Describe the sample clearly"
                ],
                [
                  "**Medication**",
                  "Drugs act on the brain, and their effect on BOLD is **unclear**",
                  "**Document** treatment and test whether it explains the difference"
                ],
                [
                  "**Symptom severity**",
                  "Men tend to have more prominent **negative symptoms**",
                  "Adequate **power** to sort out the effect"
                ]
              ]
            },
            {
              "type": "h",
              "text": "What a small sample can and cannot show"
            },
            {
              "type": "list",
              "items": [
                "In healthy people, it has enough power to detect a task effect",
                "With patients added, it may be **barely adequate** to show a patient-control difference",
                "It is **not informative** about links with clinical variables",
                "It is **not informative** for comparing patients with **another clinical group**"
              ]
            },
            {
              "type": "h",
              "text": "Medication"
            },
            {
              "type": "p",
              "text": "Most patients are on psychoactive drugs unless they are scanned at **first presentation**, when they may be **neuroleptic-naive** (never treated with antipsychotics). Outside a **controlled clinical trial**, there is no simple and ethical way to study or control for drug effects."
            },
            {
              "type": "h",
              "text": "Who is left out"
            },
            {
              "type": "p",
              "text": "How ill a patient is affects whether a scan is **feasible** at all. Leaving out **acutely ill** patients may mean that the results apply only to those who are **clinically stable** or have more **negative symptoms**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The undergraduate control",
              "text": "Comparing middle-aged patients with college students mixes **age** with illness. The control group must be **sociodemographically balanced** with the patients."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Why first-episode samples matter",
              "text": "People scanned at first presentation may be **neuroleptic-naive** and have had **little time ill**. This weakens two rival explanations, **drug effects** and **chronicity**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not stop treatment for a scan",
              "text": "Drug effects are a real confound, but there is **no simple, ethically acceptable** fix outside a controlled trial. **Record** the medication and analyze its effect."
            }
          ]
        },
        {
          "id": "s1208-a6",
          "title": "The Performance Problem",
          "blocks": [
            {
              "type": "p",
              "text": "Suppose patients do worse on a task and also show less activation. Did the circuit fail, or did they simply **do the task less well**? This question is critical and **often overlooked**."
            },
            {
              "type": "p",
              "text": "In healthy people the usual goal is to switch on one circuit. Performance is kept **near perfect** or treated as a **nuisance variable**. A hard task adds **individual differences** that weaken the effect. It may also recruit unrelated regions tied to **frustration, anxiety or motivation**. But when the goal is to study a **deficit**, a task that everyone passes hides the very thing of interest."
            },
            {
              "type": "table",
              "caption": "Ways to handle unequal performance",
              "head": [
                "Approach",
                "Drawback"
              ],
              "rows": [
                [
                  "Give patients an **easier version**, titrated to match difficulty",
                  "The groups have then done **different tasks**"
                ],
                [
                  "Change **prescan training** to lift patients' performance",
                  "Group differences may reflect **habituation**"
                ],
                [
                  "Use an **event-related** design and split correct from incorrect trials",
                  "Helps only **to some extent**"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "A two-stage research plan",
              "items": [
                [
                  "Stage 1: easy task",
                  "Patients and controls both perform **near perfection**. If patients still fail to activate a region, they are **not recruiting** the needed circuit"
                ],
                [
                  "Stage 2: harder task",
                  "Scores now vary, so **activation can be correlated with performance** in both groups"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Example: naming emotions in schizophrenia"
            },
            {
              "type": "p",
              "text": "The same facial emotion task was given to patients and controls. The two analyses told different stories."
            },
            {
              "type": "table",
              "caption": "One task, two analyses (see Figures 12.8-5 and 12.8-6)",
              "wide": true,
              "head": [
                "Analysis",
                "Controls",
                "People with schizophrenia"
              ],
              "rows": [
                [
                  "**Block**",
                  "Activated the emotion circuit",
                  "Activated the **same regions**, but **less**"
                ],
                [
                  "**Event-related, correct answers**",
                  "Reference pattern",
                  "**Similar** to controls"
                ],
                [
                  "**Event-related, angry and fearful faces**",
                  "More limbic activation went with **correct** answers",
                  "More limbic activation went with **incorrect** answers"
                ]
              ],
              "note": "In the block analysis, no region was significantly more active in patients than in controls after correction. The event-related maps show the amygdala response."
            },
            {
              "type": "p",
              "text": "So in patients, the limbic response to **threat** is not simply weak. It is tied to **getting the face wrong**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Limbic response to threat faces",
              "text": "For **angry and fearful** faces, greater limbic activation goes with **correct** naming in controls and **incorrect** naming in people with schizophrenia."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Level the field",
              "text": "An event-related design can compare **correct trials with correct trials**. That makes group differences easier to interpret when patients make more errors."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Less activation is not one thing",
              "text": "Reduced activation may reflect a **circuit problem**, a **harder task**, **poor performance** or **habituation**. Check how the study dealt with performance."
            }
          ]
        },
        {
          "id": "s1208-a7",
          "title": "Memory and Frontotemporal Connectivity",
          "blocks": [
            {
              "type": "p",
              "text": "Cognitive deficits in schizophrenia are **diffuse**. **Executive functions**, **learning** and **memory** are hit relatively harder. The deficits have been tied to **frontotemporal systems**."
            },
            {
              "type": "list",
              "title": "Why these deficits count as core features",
              "items": [
                "They are prominent at **first presentation**",
                "They improve only a **little** when symptoms do",
                "They are linked to **functional outcome**",
                "They can serve as **endophenotypes** or biomarkers, meaning **intermediate** traits that can be measured"
              ]
            },
            {
              "type": "p",
              "text": "Memory and executive tasks have shown abnormal activation in the **temporal lobe** (ventromedial and superior parts), the **prefrontal cortex** and **limbic** structures. These failures could partly be **downstream effects** of poor **sensory integration**."
            },
            {
              "type": "h",
              "text": "Learning and remembering words"
            },
            {
              "type": "table",
              "caption": "Activation in schizophrenia during memory tasks",
              "head": [
                "Region",
                "Finding",
                "Consistency"
              ],
              "rows": [
                [
                  "**Inferior prefrontal** cortex",
                  "**Decreased**",
                  "Most studies agree"
                ],
                [
                  "**Hippocampus** and **parahippocampal gyrus**",
                  "**Decreased** in most studies, **increased** in others",
                  "Less consistent; task difficulty may explain some of it"
                ]
              ],
              "note": "fMRI can examine **encoding** apart from **retrieval**. The frontotemporal abnormality appears during **learning**."
            },
            {
              "type": "p",
              "text": "Event-related studies also show weak **cognitive control** and **working memory**. **Hippocampal** dysfunction often comes together with **prefrontal** dysfunction, which suggests that the link between the two is disrupted."
            },
            {
              "type": "p",
              "text": "Part of the verbal memory problem is **inefficient organization**. When patients are given a **semantic strategy** while learning words, their later **recognition accuracy** becomes normal. This fits a widely held view: in schizophrenia, both brain and mental processes are poorly **integrated**."
            },
            {
              "type": "h",
              "text": "Evidence of a disturbed frontal-temporal link"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Earlier PET studies, healthy people",
                  "Verbal tasks **activated** prefrontal areas and **deactivated** the superior temporal gyrus"
                ],
                [
                  "Earlier PET studies, schizophrenia",
                  "**Less deactivation** of the superior temporal gyrus, and a **positive correlation** between the two regions"
                ],
                [
                  "fMRI studies",
                  "**Left frontal** and **left temporal** areas change in opposite ways in word fluency, encoding and recognition"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Prefrontal links with the temporal lobe during word encoding (see Figure 12.8-7)",
              "wide": true,
              "head": [
                "Prefrontal area",
                "Link in schizophrenia",
                "Relation to recognition accuracy",
                "Suggested meaning"
              ],
              "rows": [
                [
                  "**Dorsolateral (DLPFC)**",
                  "**Reduced**",
                  "Stronger link, better accuracy in **controls only**",
                  "Could underlie the **encoding deficit**"
                ],
                [
                  "**Ventrolateral (VLPFC)**",
                  "**Increased**",
                  "**None** in either group",
                  "May be **ineffective compensation**"
                ]
              ],
              "note": "The temporal areas were the parahippocampus and the superior temporal gyrus."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Dorsal down, ventral up",
              "text": "During verbal encoding, temporal connectivity is **reduced with the DLPFC** and **increased with the VLPFC** in schizophrenia."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Give the patient a structure",
              "text": "**Grouping words by meaning** at learning brought patients' recognition to normal. Organized information may be easier for a patient to keep."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Hippocampal findings conflict",
              "text": "Studies report **both lower and higher** hippocampal activation. Differences in **task difficulty** and handling of performance may contribute."
            }
          ]
        },
        {
          "id": "s1208-a8",
          "title": "Early Sensory Processing and Oddball Tasks",
          "blocks": [
            {
              "type": "p",
              "text": "There are **fewer data** on the early steps of information processing. The pattern so far is that **simple** sensory responses look normal, while tasks that need **integration** look abnormal."
            },
            {
              "type": "table",
              "caption": "Studies of early information processing in schizophrenia",
              "wide": true,
              "head": [
                "Task",
                "Who was studied",
                "Finding"
              ],
              "rows": [
                [
                  "**Flashing checkerboard** with a motor response",
                  "Patients",
                  "**Normal** activation in motor, supplementary motor, visual and somatosensory regions"
                ],
                [
                  "**Simultaneous sights and sounds** (block design)",
                  "**Neuroleptic-naive** patients in a first episode",
                  "**Reduced** activation in prefrontal cortex, parietal lobes and **right thalamus**"
                ],
                [
                  "**No-go** condition (inhibitory P300)",
                  "Patients",
                  "Reduced activation in prefrontal regions that regulate inhibition"
                ],
                [
                  "**Three-stimulus auditory oddball**",
                  "Patients",
                  "**Diffuse** cortical and subcortical **hypofunction** to targets and novel sounds"
                ],
                [
                  "Relevant and irrelevant stimuli",
                  "People with **prodromal** symptoms",
                  "**Smaller** frontal difference between the two"
                ],
                [
                  "**Visual oddball**",
                  "Patients and healthy people",
                  "Target and novelty circuits **underactive**, other circuits **overactive**"
                ]
              ],
              "note": "The regions underactive with combined sights and sounds are implicated in the **dorsal visual** pathway."
            },
            {
              "type": "h",
              "text": "The visual oddball study in detail"
            },
            {
              "type": "p",
              "text": "An oddball task hides rare **targets** and unexpected **novel** items in a run of common stimuli. Both groups showed separate patterns for targets and novels. Stronger activation of either system went with **faster responses**. In patients, the expected regions were less active while circuits for **elaborated processing** were more active (see Figure 12.8-8)."
            },
            {
              "type": "table",
              "caption": "Targets and novel stimuli in patients",
              "wide": true,
              "head": [
                "Stimulus",
                "Abnormal activation in",
                "Reduced evoked potential may reflect"
              ],
              "rows": [
                [
                  "**Target**",
                  "Regions for **ideational** and **visual association**",
                  "Too little **top-down** activation of the target circuit"
                ],
                [
                  "**Novel distractor**",
                  "**Sensory** and **frontal** areas for visual-spatial processing and working memory",
                  "**Overprocessing** of **bottom-up** events"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The brain wave findings in **event-related potential** studies can therefore look alike for two different reasons. The response to targets may be small because **control from above** is weak. The response to distractors may be small because incoming events are **processed too much**."
            },
            {
              "type": "p",
              "text": "Abnormal activation was linked to **more severe symptoms**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Top-down and bottom-up",
              "text": "**Targets**: insufficient **top-down** activation. **Novel distractors**: overprocessing of **bottom-up** events."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Distraction at the bedside",
              "text": "A patient who is drawn to every noise yet misses your question may be showing this pattern: **too much processing of irrelevant events** and too little of relevant ones."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Not all sensation is abnormal",
              "text": "A plain **checkerboard** task gave **normal** activation. The abnormality was reported with **complex** input, mainly when senses had to be **combined**."
            }
          ]
        }
      ]
    },
    {
      "title": "Emotion, Medication, Genes and Risk",
      "sections": [
        {
          "id": "s1208-b1",
          "title": "Social Cognition and Emotion Studies",
          "blocks": [
            {
              "type": "p",
              "text": "**Social cognition** is the set of mental processes used to perceive, interpret and respond to **social information**. It is increasingly seen as a **core area of deficit** in schizophrenia. Several brain regions must work together: some register the social signal, and others **evaluate** it later."
            },
            {
              "type": "p",
              "text": "Emotion tasks matter because they may help explain two stubborn problems, **negative symptoms** and **poor social functioning**. Positive symptoms have drawn more attention and treatment. Yet **flat affect** and the other negative symptoms are now seen as more **disabling** and harder to treat. Early studies showed that patients have trouble **identifying facial emotion**, but said little about how this relates to clinical features or cognition."
            },
            {
              "type": "h",
              "text": "What fMRI studies report"
            },
            {
              "type": "table",
              "caption": "fMRI studies of emotion in schizophrenia",
              "wide": true,
              "head": [
                "Task",
                "Finding in patients",
                "Note"
              ],
              "rows": [
                [
                  "Sad **mood induction** (block design)",
                  "**No** amygdala activation",
                  "Also seen in **unaffected siblings**"
                ],
                [
                  "Naming fear, anger and disgust",
                  "**Lower** activation and accuracy, unlike mild happiness",
                  "Especially in nonparanoid patients"
                ],
                [
                  "Fearful and neutral faces",
                  "Higher **arousal** went with **lower** amygdala and medial prefrontal activity",
                  "In paranoid patients"
                ],
                [
                  "Judging **emotion** versus **age**",
                  "Lower in the **left amygdala** and **both hippocampi** for emotion",
                  "Block design"
                ],
                [
                  "Rating **intensity**",
                  "Negative faces activated the amygdala on **both sides**",
                  "Controls: **right** side only. Positive faces: right side in both groups"
                ],
                [
                  "Sorting pictures as pleasant, unpleasant or neutral",
                  "**Less** amygdala-hippocampal activity",
                  "Also less in the **cortical-basal ganglia-thalamic** circuit"
                ]
              ],
              "note": "Paranoid and nonparanoid are older subtype labels. DSM-5 no longer uses schizophrenia subtypes."
            },
            {
              "type": "h",
              "text": "What PET blood flow studies report"
            },
            {
              "type": "table",
              "caption": "PET studies of emotion in schizophrenia",
              "head": [
                "Material",
                "Finding"
              ],
              "rows": [
                [
                  "**Aversive** pictures",
                  "Right **insula** active in both groups, as with nonaversive pictures; **medial prefrontal** cortex more active in patients"
                ],
                [
                  "**Nonaversive** pictures",
                  "Controls: amygdala and orbitofrontal cortex on both sides. Patients: **left orbitofrontal** cortex only"
                ],
                [
                  "**Emotionally salient** pictures",
                  "Abnormal **ventral striatum** and amygdala response, with raised **tonic** amygdala activation"
                ],
                [
                  "**Unpleasant** pictures, rated for valence",
                  "**No** amygdala activation in patients"
                ]
              ],
              "note": "Blood flow was also lower in the prefrontal cortex, thalamus and cerebellum."
            },
            {
              "type": "h",
              "text": "Making sense of the mix"
            },
            {
              "type": "p",
              "text": "Methods vary, yet the evidence largely **converges** on abnormal activation in the **amygdala** and linked regions. The abnormality seems greater for **negative** material. It has **not** been tied to one specific emotion. Where performance was checked, it did **not explain** the group difference."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The region to remember",
              "text": "Emotion studies in schizophrenia converge on **abnormal** activation of the **amygdala** and linked regions, more so for **negative** material."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Siblings share some findings",
              "text": "**Unaffected siblings** also lacked the amygdala response to sad mood induction. This hints at a **vulnerability** trait and not only an effect of illness."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Lower is not the whole story",
              "text": "Emotional pictures, faces and odors usually bring **reduced** limbic activation. Some tasks show an **exaggerated** amygdala response, such as the two-sided response to **negative faces**. The direction depends on the **task and analysis**."
            }
          ]
        },
        {
          "id": "s1208-b2",
          "title": "Threat, Bottom-Up Interference and Symptoms",
          "blocks": [
            {
              "type": "p",
              "text": "How can the amygdala look underactive in one analysis and overactive in another? The answer lies in **what triggers** the activity."
            },
            {
              "type": "table",
              "caption": "Two kinds of limbic activation in schizophrenia",
              "head": [
                "Kind",
                "Trigger",
                "In patients"
              ],
              "rows": [
                [
                  "**Top-down**",
                  "The **task**, such as naming an emotion",
                  "**Reduced**"
                ],
                [
                  "**Bottom-up**",
                  "The **stimulus**, such as an angry or fearful face",
                  "**Increased**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "A proposed chain from threat to error"
            },
            {
              "type": "steps",
              "title": "How bottom-up activity may disrupt thinking",
              "items": [
                [
                  "Threat appears",
                  "An angry or fearful face sets off **excess amygdala** activity"
                ],
                [
                  "Connectivity surges",
                  "Links driven by the **threat stimulus** become abnormally high"
                ],
                [
                  "Control weakens",
                  "Regions serving the **top-down** task lose coordination"
                ],
                [
                  "Other regions join",
                  "Extra areas, some **cortical**, are recruited and add further disruption"
                ],
                [
                  "Errors follow",
                  "Sorting and responding fail, which shows up as a **cognitive deficit**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Support comes from **structural equation modeling**. This method tests whether a **causal model** linking regions is **rejected** by the data. Controls have strong, specific connectivity for the **task** and for stimulus-driven activity that leads to **correct** answers. In patients, connectivity is abnormally high for **threat** stimuli and goes with **wrong** answers."
            },
            {
              "type": "h",
              "text": "Links with symptoms"
            },
            {
              "type": "p",
              "text": "An imaging abnormality matters more if it relates to the **illness**. This has been studied less, and the results **diverge**."
            },
            {
              "type": "list",
              "title": "What raised amygdala activation has been linked to",
              "items": [
                "More severe **positive** symptoms",
                "More severe **positive and negative** symptoms",
                "**Less** severe symptoms, in other work",
                "More severe flat affect, when the trigger was a **fearful face** (see Figure 12.8-9)"
              ]
            },
            {
              "type": "p",
              "text": "The direction may depend on whether the change is **over- or underactivation**. It may also depend on whether the activity **worsens** symptoms or **compensates** for them. Most correlations are **small or moderate**. The one between fear-driven amygdala activity and affective flattening was high. In one PET study, left amygdala activity correlated with **positive** symptoms; in a later one, greater abnormality went with **milder** symptoms."
            },
            {
              "type": "h",
              "text": "A cost to memory"
            },
            {
              "type": "p",
              "text": "The amygdala works closely with the **hippocampus** to form **episodic memories**, even when emotion is not prominent. Excess amygdala activity is therefore likely to **disrupt memory**. This still needs more study."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Task down, threat up",
              "text": "In schizophrenia, **top-down** (task-driven) limbic activation is **reduced**, while **bottom-up** activation to **threat** faces is **increased** and goes with errors."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Flat does not mean unfeeling",
              "text": "A patient with a blank face may still have a strong **limbic response to threat**. Keep your own face and voice **calm and clear**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A correlation is not a cause",
              "text": "Structural equation modeling shows that a causal model is **not rejected**. That is weaker than proof that one region **drives** another."
            }
          ]
        },
        {
          "id": "s1208-b3",
          "title": "What Changes the Amygdala Response",
          "blocks": [
            {
              "type": "p",
              "text": "If the amygdala helps to drive disability in schizophrenia, it is worth knowing what turns its response **up or down**. Most of this work comes from **healthy people**."
            },
            {
              "type": "p",
              "text": "Meta-analyses support a fear-specific amygdala response. They give only partial support to the laterality hypothesis, with more left amygdala activation across tasks. Learning, extinction, attention, habituation, and arousal or anxiety can all shape the response to fear. None of them fully **explains or abolishes** it."
            },
            {
              "type": "h",
              "text": "Two visual routes to the amygdala"
            },
            {
              "type": "table",
              "caption": "Proposed fast and slow pathways",
              "head": [
                "Feature",
                "Fast route",
                "Slow route"
              ],
              "rows": [
                [
                  "Path",
                  "Subcortical, through the thalamus",
                  "Geniculostriate"
                ],
                [
                  "Job",
                  "Early alarm for threat",
                  "Detailed evaluation"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The slow route could explain a puzzle. In **passive viewing**, the amygdala response **fades quickly**. When the task makes emotion relevant, it shows **no sign of fading**."
            },
            {
              "type": "h",
              "text": "Features of the face"
            },
            {
              "type": "p",
              "text": "Researchers alter faces to see which part carries the signal. Methods include changing the **gaze direction** or spatial frequency, **chimeric faces**, **binocular suppression**, and showing only the masked **whites of fearful eyes**."
            },
            {
              "type": "table",
              "caption": "Facial features and the amygdala response",
              "head": [
                "Feature",
                "Stronger response to"
              ],
              "rows": [
                [
                  "**Spatial frequency**",
                  "**Low** rather than high"
                ],
                [
                  "**Part of the face**",
                  "The **upper** part when fear is shown, presumably the eyes"
                ],
                [
                  "**Gaze with fear**",
                  "Fear looking **directly** at the viewer"
                ],
                [
                  "**Gaze with anger**",
                  "Anger looking **away**"
                ]
              ],
              "note": "One reading is that the amygdala is tuned to **ambiguous** threat."
            },
            {
              "type": "h",
              "text": "The eyes, amygdala damage and schizophrenia"
            },
            {
              "type": "list",
              "items": [
                "Damage to **both amygdalae** impairs the use of fear cues from the **eye region**",
                "Telling the patient to **look at the eyes** reversed the deficit for a time, which gives some hope for **rehabilitation**",
                "The eyes help to tell **anger from fear**",
                "**Poor eye contact** is a major social problem in schizophrenia",
                "**Scan path** studies show restricted looking at happy, sad and neutral faces, with **no eye-mouth difference**",
                "Those studies did **not** use fear or anger"
              ]
            },
            {
              "type": "p",
              "text": "This leads to a hypothesis. Patients may miss fear because they do not pick up **changes around the eyes**, so the amygdala responds less to them. If so, a worse deficit should go with **poorer eye contact** and more **flat affect**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "When the amygdala tires",
              "text": "The amygdala response fades fast in **passive viewing**. It shows **no habituation** when the task makes emotion relevant."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Point to the eyes",
              "text": "A simple cue to **look at the eyes** helped in **amygdala damage**, but only **temporarily**. It suggests an idea for training, not a proven treatment in schizophrenia."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Borrowed evidence",
              "text": "Most of these findings come from **healthy people** or from amygdala lesions. The eye-region account of schizophrenia is still a **hypothesis**."
            }
          ]
        },
        {
          "id": "s1208-b4",
          "title": "Medication Effects on fMRI",
          "blocks": [
            {
              "type": "p",
              "text": "Research on how antipsychotics change the BOLD signal is **limited**. Few studies include **neuroleptic-naive** (never treated) patients, and fewer still scan the same people **again** after treatment. Samples are small. Interest has grown because **cognitive impairment** is central to schizophrenia and fMRI can show the systems behind it."
            },
            {
              "type": "table",
              "caption": "Reported medication effects on brain activity and related measures",
              "wide": true,
              "head": [
                "Treatment compared",
                "Measure",
                "Reported result"
              ],
              "rows": [
                [
                  "Switch from **first-** to **second-generation** antipsychotics",
                  "**n-back** working memory task",
                  "More dorsolateral prefrontal and parietal activity"
                ],
                [
                  "**Long-acting risperidone** (Risperdal) versus conventional depot drugs",
                  "**n-back** task",
                  "Brain activity moved toward normal"
                ],
                [
                  "**Olanzapine** (Zyprexa) and **risperidone** versus first-generation drugs",
                  "**Prepulse inhibition** (impaired in schizophrenia)",
                  "Normalized"
                ],
                [
                  "**Second-** versus **first-generation** drugs",
                  "**Motor control** tasks",
                  "Improved brain activity"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Drug challenge in relatives"
            },
            {
              "type": "p",
              "text": "Some brain measures are **heritable** and appear in relatives who are well and take no medication. Relatives therefore let researchers study a drug effect **without** the effects of illness or treatment."
            },
            {
              "type": "table",
              "caption": "Effect of alprazolam on amygdala and hippocampal activation",
              "head": [
                "Task",
                "First-degree relatives versus controls"
              ],
              "rows": [
                [
                  "**Emotion identification**",
                  "**Stronger** reduction in relatives"
                ],
                [
                  "**Emotion memory**",
                  "**Equal** reduction in both groups"
                ]
              ],
              "note": "The unusual response may unmask hidden problems in the amygdala and the **GABA** system."
            },
            {
              "type": "p",
              "text": "Drug challenge studies of this kind could help to develop medicines aimed at **specific circuits**. The logic is simple: give a drug with a known action, then watch which circuit responds in an unusual way."
            },
            {
              "type": "h",
              "text": "How far to trust these results"
            },
            {
              "type": "list",
              "title": "Reasons for caution",
              "items": [
                "**Double-blind** studies are lacking",
                "Most reports are **cross-sectional**",
                "Patients may simply have become **clinically stable**",
                "**Practice** on the task may improve results",
                "BOLD shows **relative** change, with no absolute measure of activity"
              ]
            },
            {
              "type": "p",
              "text": "The evidence is **not conclusive**. Well-designed drug trials combined with fMRI could be powerful."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Not conclusive",
              "text": "Medication effects on fMRI are **unproven**. **Double-blind** studies are lacking, and **clinical stabilization** or **practice** could explain a change."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Why study well relatives",
              "text": "**Unmedicated relatives** share some of the inherited brain traits but not the treatment. This makes a **drug challenge** easier to interpret."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not choose a drug from a scan",
              "text": "These are **small group studies**. They do not show which antipsychotic will help **one patient's** thinking."
            }
          ]
        },
        {
          "id": "s1208-b5",
          "title": "Imaging Genetics",
          "blocks": [
            {
              "type": "p",
              "text": "Schizophrenia is **heritable** and **heterogeneous**. It does not come from a few shared genes. Instead, a growing list of sites in the genome is linked to it, each with a **small effect**. Large genetic samples have mostly used the **clinical diagnosis**; some now add **endophenotypes**."
            },
            {
              "type": "p",
              "text": "fMRI has been used in genetic work **less often** than structural MRI. There are two broad approaches."
            },
            {
              "type": "table",
              "caption": "Two ways to link genes with brain activity",
              "head": [
                "Approach",
                "Groups compared",
                "What it offers"
              ],
              "rows": [
                [
                  "**Indirect (family)**",
                  "Patients, **unaffected siblings**, and healthy people with no family history",
                  "Siblings show **milder** abnormalities than patients, which supports fMRI as a **quantitative marker**"
                ],
                [
                  "**Direct (genotype)**",
                  "People grouped by a **functional polymorphism**",
                  "Tests the effect of a **known variant** on activation"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Two genes studied"
            },
            {
              "type": "defs",
              "items": [
                [
                  "COMT",
                  "Codes for **catechol-O-methyltransferase**, an enzyme that breaks down **dopamine**"
                ],
                [
                  "Val108/158Met",
                  "A common **COMT** variant. The Met form has lower enzyme activity and has been linked to lower prefrontal activity"
                ],
                [
                  "GRM3",
                  "Codes for a **metabotropic glutamate receptor**"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Genotype and brain activation",
              "wide": true,
              "head": [
                "Gene",
                "Task",
                "Finding"
              ],
              "rows": [
                [
                  "**COMT**, Met/Met versus Val/Val",
                  "**Episodic memory** encoding and retrieval",
                  "Less prefrontal and hippocampal engagement in Met/Met"
                ],
                [
                  "**COMT**, meta-analysis",
                  "**Working memory** fMRI, patients and controls",
                  "**No evidence** of an effect on activation"
                ],
                [
                  "**GRM3** risk haplotype",
                  "**Verbal memory**",
                  "Reduced prefrontal function and impaired hippocampal activation"
                ],
                [
                  "**GRM3** promoter risk allele",
                  "Not stated",
                  "Less prefrontal and temporal activation"
                ]
              ],
              "note": "Mixed COMT results may reflect small samples and different analysis methods."
            },
            {
              "type": "h",
              "text": "Design rules"
            },
            {
              "type": "list",
              "title": "What a sound imaging genetics study needs",
              "items": [
                "**Large samples**, since one variant has a small effect",
                "**Well-characterized** tasks",
                "Control of **age, gender, basic abilities, performance** and **clinical status**",
                "Often **several sites**, which adds variation from **scanners** and image acquisition"
              ]
            },
            {
              "type": "p",
              "text": "The hope is to build **mechanistic models** that lead from gene to circuit to symptom, and then to new treatments."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "COMT in one line",
              "text": "**COMT** breaks down dopamine. A **meta-analysis** of working memory fMRI found **no effect** of its genotype on activation, and it is **not supported** as a risk gene (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Siblings sit in between",
              "text": "Activation in **unaffected siblings** was abnormal but **less so** than in patients. That gradient is what makes a measure useful as an **endophenotype**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "One gene explains little",
              "text": "Do not use a **COMT** or **GRM3** result to explain a patient's illness to a family. The effect of any **single variant** is small, and older candidate-gene findings are weak evidence (see the update)."
            },
            {
              "type": "update",
              "year": 2022,
              "title": "Candidate genes and the genome-wide findings",
              "text": "The largest study to date (Psychiatric Genomics Consortium, **2022**) compared about **76,800** people with schizophrenia and **243,600** controls and found common-variant signals at **287** loci, up from 108 in 2014. They cluster in genes active in **neurons** and at the **synapse**. A locus is a stretch of DNA, not a proven gene. Polygenic scores stay research tools and are **not** used to diagnose. The older candidate genes (**COMT, DISC1, dysbindin, NRG1**) were not supported when re-examined against genome-wide data in 2015.",
              "source": "Trubetskoy V et al., Mapping genomic loci implicates genes and synaptic biology in schizophrenia, Nature 2022; Farrell MS et al., Evaluating historical candidate genes for schizophrenia, Mol Psychiatry 2015"
            }
          ]
        },
        {
          "id": "s1208-b6",
          "title": "People at Clinical Risk for Psychosis",
          "blocks": [
            {
              "type": "p",
              "text": "Brain studies of schizophrenia began with **chronic** patients. Younger patients came next, and abnormalities were already present in the **first episode**. Two shifts followed."
            },
            {
              "type": "list",
              "title": "Two shifts in psychosis research",
              "items": [
                "From established illness to the **clinical risk stage**",
                "From yes-or-no symptom categories to **quantitative endophenotypes** that cut across psychosis"
              ]
            },
            {
              "type": "p",
              "text": "The second shift helps **genetic** studies too. These measures are **heritable trait markers** related to illness."
            },
            {
              "type": "h",
              "text": "Who is studied"
            },
            {
              "type": "p",
              "text": "Samples are usually **small**. They include people at **genetic risk** through family history, and **help-seeking** people with **attenuated** psychotic symptoms. The tasks are those that already separate patients from controls."
            },
            {
              "type": "table",
              "caption": "fMRI findings in people at risk for psychosis (see Figure 12.8-10)",
              "wide": true,
              "head": [
                "Task",
                "Finding",
                "Compared with schizophrenia"
              ],
              "rows": [
                [
                  "**n-back** working memory",
                  "Less activation in dorsolateral and medial prefrontal areas",
                  "Same pattern, milder"
                ],
                [
                  "Naming **threat** expressions",
                  "**More** amygdala activation",
                  "**Similar**"
                ]
              ],
              "note": "In the youth study shown in the figure, a 2-back task was set against a 0-back task. The psychosis spectrum group had less activation in the dorsal anterior cingulate and dorsolateral prefrontal cortex."
            },
            {
              "type": "h",
              "text": "Resting connectivity"
            },
            {
              "type": "p",
              "text": "Adults with schizophrenia show altered resting connectivity in several networks, including the **default mode** and **cingulo-opercular** networks. Youth at risk show a matching pattern."
            },
            {
              "type": "table",
              "caption": "Resting connectivity in youth at risk",
              "head": [
                "Connection",
                "Change"
              ],
              "rows": [
                [
                  "Within the **default mode** network",
                  "**Increased**"
                ],
                [
                  "Within the **cingulo-opercular** network",
                  "**Decreased**"
                ],
                [
                  "Between **frontal** and default mode regions",
                  "**Decreased**"
                ]
              ],
              "note": "Regions implicated: both anterior cingulates, right orbitofrontal cortex, medial temporal lobe, frontal pole and opercular cortex."
            },
            {
              "type": "h",
              "text": "Does a scan show who will become psychotic?"
            },
            {
              "type": "p",
              "text": "**Longitudinal** studies are needed, and there are few. They suggest that people who **convert** to psychosis differ from people who stay well. In those who do not convert, brain activity normalizes. This is promising for research into the underlying circuits."
            },
            {
              "type": "p",
              "text": "Most risk studies compare **groups** only and are too small to study **symptom dimensions**. Samples are chosen for **positive** symptoms. It is unclear how far the findings reflect these, or the **negative symptoms** and **cognitive deficits** that probably coexist."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Connectivity in youth at risk",
              "text": "Resting connectivity is **higher** within the **default mode** network and **lower** within the **cingulo-opercular** network, as a group finding."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Risk is not destiny",
              "text": "Some at-risk people develop psychosis and others **do not**. Tell families that imaging differences are **group** findings, and that they do not settle what will happen to their child."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "No scan predicts conversion",
              "text": "The longitudinal literature is **small**. Do not offer fMRI as a way to tell whether **one young person** will develop psychosis."
            }
          ]
        },
        {
          "id": "s1208-b7",
          "title": "Challenges and the Road Ahead",
          "blocks": [
            {
              "type": "p",
              "text": "fMRI is now the **dominant** tool for studying brain systems in schizophrenia. It is **noninvasive**, shows anatomy well and is becoming more reliable at **quantitation**. It has found abnormalities in **many systems** and at many levels of processing. That breadth is also the main puzzle."
            },
            {
              "type": "h",
              "text": "Puzzle 1: early origin, late onset"
            },
            {
              "type": "p",
              "text": "The widespread changes point to altered **neurodevelopment**. Yet the disorder is not fully expressed until brain maturation is **largely complete**."
            },
            {
              "type": "h",
              "text": "Puzzle 2: global, yet uneven"
            },
            {
              "type": "p",
              "text": "Changes across the whole **central nervous system** suggest a core fault in **neurotransmission** that limits how neurons respond to stimuli. Even so, some systems suffer more than others. **Plasticity** may be the reason."
            },
            {
              "type": "table",
              "caption": "Plasticity and vulnerability in schizophrenia",
              "head": [
                "Systems",
                "Plasticity",
                "Effect of illness"
              ],
              "rows": [
                [
                  "**Hippocampus, prefrontal cortex, olfactory system**",
                  "**High**, during maturation and after",
                  "**More** vulnerable"
                ],
                [
                  "**Motor** and **autonomic** functions, and sensation",
                  "Less needed",
                  "Subtle changes, **relatively spared**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Neuronal plasticity** is the ability of neurons to change with activity. The change may be **molecular, chemical, morphologic or physiologic**. It is **abnormal** in schizophrenia and may contribute to the wide range of features."
            },
            {
              "type": "h",
              "text": "Puzzle 3: no good animal model"
            },
            {
              "type": "p",
              "text": "No suitable **animal model** exists for schizophrenia as it is clinically defined. One answer is to study **endophenotypes** that can be measured in both people and rodents."
            },
            {
              "type": "list",
              "title": "Behaviors that can be studied in both",
              "items": [
                "**Sensorimotor gating**",
                "**Encoding**",
                "**Fear conditioning**",
                "**Affiliative** behavior"
              ]
            },
            {
              "type": "steps",
              "title": "The exchange between clinic and laboratory",
              "items": [
                [
                  "Find a human measure",
                  "Choose a **quantitative trait** that is altered in schizophrenia"
                ],
                [
                  "Match it in rodents",
                  "Study its **genetic, molecular and physiologic** basis in ways not possible in people"
                ],
                [
                  "Test changes",
                  "Alter **genes, drugs or behavior** in the animal"
                ],
                [
                  "Return to people",
                  "Follow up the leads in **human** studies"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Functional imaging can be the **bridge** between the **molecular** level and the level of whole brain **systems**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "High plasticity, high vulnerability",
              "text": "The **olfactory system**, **hippocampus** and **prefrontal cortex** stay highly plastic and are **more vulnerable** in schizophrenia."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Explaining it to families",
              "text": "The changes are spread over **many brain systems**. This helps to explain why one illness can affect **thinking, emotion and social life** together."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Rodents do not have schizophrenia",
              "text": "Animal work models a **measurable trait**, such as sensorimotor gating. It does **not** reproduce the disorder itself."
            }
          ]
        }
      ]
    }
  ]
});
