/* Section 7.7b, Quantitative Electroencephalography II: Cognition, Treatment and Consciousness: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-07b", "guide", {
  "intro": "Quantitative EEG (qEEG) turns the EEG into numbers that can be compared with a normal ground state. This entry looks at what those numbers show in cognitive decline, chronic pain, psychosis and anesthesia, and how they have been used to study drugs and neurofeedback. It ends with a theory in which consciousness emerges from synchronized activity across the whole brain. qEEG remains investigational for psychiatric diagnosis.",
  "objectives": [
    "Recognize the qEEG pattern that accompanies cognitive decline and relate theta power to other imaging",
    "Explain the thalamocortical dysrhythmia model of neuropathic pain and the evidence for it",
    "Describe the qEEG subtypes, asymmetry and connectivity changes reported in psychosis",
    "Trace the steps of the anesthetic cascade and the EEG changes from loss of consciousness to emergence",
    "Apply the key-lock principle and the test-retest approach of pharmaco-EEG",
    "Appraise neurofeedback, including the lack of benefit for ADHD on probably blinded ratings",
    "Summarize how the exogenous, endogenous and modulatory systems are proposed to build conscious experience"
  ],
  "parts": [
    {
      "title": "qEEG in Dementia, Pain, Psychosis, Anesthesia and Treatment",
      "sections": [
        {
          "id": "s0707b-a1",
          "title": "Cognitive Decline and Alzheimer Disease",
          "blocks": [
            {
              "type": "p",
              "text": "Quantitative EEG (qEEG) has been studied in cognitive decline for **more than three decades**. The same small group of changes keeps appearing, and they track both how severe a dementia is and how it progresses. The general theme is **slowing** of the brain's rhythms, plus a loss of normal coordination between regions."
            },
            {
              "type": "table",
              "caption": "qEEG features that follow dementia severity and progression",
              "head": [
                "Feature",
                "Direction of change"
              ],
              "rows": [
                [
                  "Slow-wave power",
                  "**Delta and/or theta rise**"
                ],
                [
                  "Mean frequency of the whole spectrum",
                  "**Falls**"
                ],
                [
                  "Peak of the alpha rhythm",
                  "Moves **forward** (anteriorization)"
                ],
                [
                  "Dominant rhythm over the occipital area",
                  "Becomes **slower**"
                ],
                [
                  "Coherence, synchronization and connectivity",
                  "Patterns are **altered**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Newer signal processing has added proposed markers of Alzheimer disease (AD) severity. Two examples are **canonical correlation coefficients**, which reflect synchrony among several regions, and **theta current source density**. These are proposals, not settled tests."
            },
            {
              "type": "list",
              "title": "What qEEG features have been used to tell apart",
              "items": [
                "**Early AD** from healthy older adults",
                "Dementia from **depression** in older adults",
                "**Early-onset** from **late-onset** AD",
                "AD from **vascular dementia**",
                "Mild dementia and mild cognitive impairment (**MCI**), identified as such"
              ]
            },
            {
              "type": "p",
              "text": "Accuracy can improve when qEEG and **machine learning** are joined with other imaging, such as functional MRI, structural MRI with diffusion tensor imaging, or SPECT."
            },
            {
              "type": "h",
              "text": "Predicting decline before deficits appear"
            },
            {
              "type": "p",
              "text": "**Subjective cognitive impairment (SCI)** is the stage before MCI. The person complains of poor memory, yet **neurocognitive testing shows no deficit**. One longitudinal study followed such older adults for 7 years. The first qEEG alone predicted later decline with over 90 percent accuracy, judged against later clinical staging. Those who went on to decline already had abnormal baseline recordings; those who stayed stable did not."
            },
            {
              "type": "defs",
              "title": "Baseline findings in SCI that came before decline",
              "items": [
                [
                  "Theta",
                  "Abnormal **theta power** and abnormal mean theta frequency"
                ],
                [
                  "Total spectrum",
                  "Abnormal **mean frequency** overall"
                ],
                [
                  "Coherence",
                  "Abnormal **intrahemispheric** coherence in every band"
                ],
                [
                  "Source localization",
                  "Too much theta in **temporoparietal cortex**, **hippocampus** and **amygdala**"
                ],
                [
                  "sLORETA images (Figure 7.7-8)",
                  "Theta activation compared across three SCI outcome groups of **5 people each**: no decline, decline to MCI, and conversion to dementia"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "How theta power lines up with other imaging",
              "head": [
                "Other measure",
                "Correlation with theta",
                "Where"
              ],
              "rows": [
                [
                  "Regional perfusion",
                  "**Negative**",
                  "Mainly temporoparietal and central regions"
                ],
                [
                  "Glucose metabolism on PET",
                  "**Negative**",
                  "Temporoparietal and frontal regions"
                ],
                [
                  "Hippocampal atrophy on MRI",
                  "**Positive**",
                  "Hippocampus"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The dementia pattern",
              "text": "More **delta and theta**, a lower mean frequency, a slower occipital rhythm and an alpha peak that has moved **forward** point to cognitive decline."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Function before structure",
              "text": "qEEG may pick up disturbed brain function **before structural abnormalities** can be seen. This is why a normal memory test does not rule out an abnormal baseline recording."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Small image groups",
              "text": "The localization images comparing the three SCI outcomes come from only **5 people per group**. They illustrate the idea; they do not give a diagnostic cutoff for one patient."
            }
          ]
        },
        {
          "id": "s0707b-a2",
          "title": "Chronic Pain and Thalamocortical Dysrhythmia",
          "blocks": [
            {
              "type": "p",
              "text": "Chronic pain is reported in over 35 percent of adults in the United States, and it becomes far more common after age **65**. The vast majority of these patients are also reported to have depression, so the problem belongs to both neurology and psychiatry."
            },
            {
              "type": "p",
              "text": "Pain is still rated by **subjective report**. That standard adds to both **overtreatment and undertreatment**. An objective measure is therefore attractive, and qEEG has been studied for this purpose."
            },
            {
              "type": "table",
              "caption": "Imaging pain: functional imaging compared with qEEG",
              "head": [
                "Point",
                "fMRI and PET",
                "qEEG source localization"
              ],
              "rows": [
                [
                  "Main strength",
                  "High **spatial** resolution",
                  "High **temporal** resolution"
                ],
                [
                  "Fit with changing pain",
                  "Less able to follow rapid change",
                  "Better at showing how pain perception **shifts over time**"
                ],
                [
                  "Practical side",
                  "Costlier, slower and harder to access",
                  "More practical to obtain"
                ],
                [
                  "Findings",
                  "Show activation of the **pain matrix**",
                  "Agree with that map and also show the **mid and posterior cingulate**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Pain matrix regions that qEEG shows as overactive (Figure 7.7-9)",
              "items": [
                "**Anterior cingulate**, with the mid and posterior cingulate as additional qEEG findings",
                "**Insula**, anterior and posterior",
                "**Thalamus**",
                "Parietal lobule",
                "Primary somatosensory cortex (**S1**)",
                "Dorsolateral prefrontal cortex (**DLPFC**)"
              ]
            },
            {
              "type": "h",
              "text": "The thalamocortical dysrhythmia model"
            },
            {
              "type": "p",
              "text": "**Thalamocortical dysrhythmia (TCD)** is a proposed mechanism for **neuropathic pain**. Several studies of chronic pain find excess activity in the **theta band** in pain matrix regions, the thalamus among them. Treatment data add support: after successful **central lateral nucleus thalamotomy (CLT)**, the overactive regions became much less active."
            },
            {
              "type": "steps",
              "title": "How the evidence for TCD fits together",
              "items": [
                [
                  "Find the abnormality",
                  "Source localization shows **theta** overactivation in the pain matrix, including the thalamus"
                ],
                [
                  "Intervene",
                  "A surgical lesion is placed in the **central lateral nucleus** of the thalamus"
                ],
                [
                  "Look again",
                  "After a successful operation the earlier overactivation is **significantly reduced**"
                ],
                [
                  "Infer",
                  "The result **supports** TCD as the mechanism, though it stays a hypothesis"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Pain and depression are not the same signal"
            },
            {
              "type": "p",
              "text": "Source localization separates chronic pain patients who have clinically significant depression from those who do not. In the pain matrix, the size of the peak theta abnormality showed **no significant correlation** with **Beck depression scores**. The two disorders share sources in the **limbic system**, yet each seems to have its **own electrical profile**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "TCD in one line",
              "text": "**Theta-band** overactivity in the **thalamus** and pain matrix is the signature of thalamocortical dysrhythmia, the model proposed for **neuropathic pain**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Treat both conditions",
              "text": "Because pain and depression have distinct electrical profiles, a high pain signal should not be read as a measure of **mood**. Assess each one separately."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Potential, not a pain meter",
              "text": "The findings support the **potential** for a quantitative pain score built from many qEEG variables. They do not make the patient's own account unnecessary."
            }
          ]
        },
        {
          "id": "s0707b-a3",
          "title": "Psychosis: Subtypes, Asymmetry and Hypofrontality",
          "blocks": [
            {
              "type": "p",
              "text": "EEG abnormality in schizophrenia has a very large literature. Three findings recur: more **slow activity**, mostly anterior and frontal; more **fast beta** activity; and hemispheric asymmetry, with the **right greater than the left**."
            },
            {
              "type": "list",
              "title": "Why studies disagree",
              "items": [
                "**Medication** differs between patients, as does how long it has been taken",
                "**Length of illness** differs",
                "Patients with the same diagnosis are **electrically heterogeneous**: subtypes show different qEEG profiles and respond differently to psychotropic drugs"
              ]
            },
            {
              "type": "h",
              "text": "A subtyping study of psychosis"
            },
            {
              "type": "defs",
              "title": "Study at a glance",
              "items": [
                [
                  "Sample",
                  "**390** patients from a multisite international study"
                ],
                [
                  "Treatment status",
                  "On drugs, off drugs, and **first-episode, never treated**"
                ],
                [
                  "Diagnoses",
                  "Schizophrenia, psychosis due to alcohol, depression with psychosis, and others, by **DSM-IV or ICD-10** (older editions)"
                ],
                [
                  "Method",
                  "Multivariate **cluster analysis** of qEEG features"
                ],
                [
                  "Result",
                  "**Six** clusters, which repeated and extended earlier work in schizophrenia"
                ],
                [
                  "Cluster size",
                  "Uneven: from **24** to **110** patients"
                ],
                [
                  "Link to diagnosis",
                  "Schizophrenia (on or off drugs), psychotic depression and first-episode drug-naive patients were each found in **four or more** of the clusters"
                ]
              ]
            },
            {
              "type": "p",
              "text": "So the electrical subtype **cuts across** the clinical diagnosis. Two people with one label may fall in different clusters, and two people with different labels may share one."
            },
            {
              "type": "table",
              "caption": "Findings shared by the clusters, and what has been proposed",
              "head": [
                "Finding",
                "How widespread",
                "Proposed meaning"
              ],
              "rows": [
                [
                  "Power higher on the **right**, most of all frontally",
                  "All clusters, in all or nearly all bands",
                  "May suggest a general impoverishment of language"
                ],
                [
                  "**Hypofrontality**, mainly dorsolateral and mesial prefrontal",
                  "Almost all clusters",
                  "Agrees with low **frontal metabolism** on functional imaging"
                ],
                [
                  "Lower frontal and higher **basal ganglia** activity",
                  "Seen on PET and on qEEG",
                  "May reflect cortical, striatal and thalamic loops disturbed by **dopamine** imbalance"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Left-sided impairment has long been described in schizophrenia. Imaging reports repeatedly point to the left side: the **medial temporal lobe**, the **parahippocampal gyrus**, and the thalamus, where **synaptic proteins** are lost. The cluster data suggest that this left-sided deficit extends to **psychosis in general**. On this view the right hemisphere becomes dominant because **suppression between the hemispheres** is lacking."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Six clusters, many diagnoses",
              "text": "In **390** psychotic patients, cluster analysis gave **six** qEEG subtypes. Every one showed **right-sided** power dominance, and nearly all showed **hypofrontality**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One label, several brains",
              "text": "Different drug responses among patients with the same diagnosis may partly reflect **different electrical subtypes**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Check drugs and duration",
              "text": "Before you compare EEG findings between patients, ask about **current medication, time on medication and length of illness**. All three can shift the results."
            }
          ]
        },
        {
          "id": "s0707b-a4",
          "title": "Psychosis: Disturbed Connectivity and Dysregulation",
          "blocks": [
            {
              "type": "p",
              "text": "**Coherence** describes how closely activity in two regions moves together. In the six-cluster psychosis study, every cluster had severe **hypocoherence within each hemisphere**, in both short and long fiber tracts. Coherence between matching regions of the two hemispheres was also disturbed in one band or another. This strongly supports the view that psychosis disturbs **information processing**."
            },
            {
              "type": "table",
              "caption": "A possible explanation for the low coherence",
              "head": [
                "Tract",
                "Neurons thought to be at fault",
                "Their normal job"
              ],
              "rows": [
                [
                  "Short fibers",
                  "GABAergic interneurons of two types, **low threshold spiking (LTS)** and **fast-spiking (FS)**; dopamine and serotonin modulate them",
                  "Help neurons in a **local circuit** fire in step"
                ],
                [
                  "Long fibers",
                  "**Long-range interneurons**",
                  "Synchronize groups of neurons that lie **far apart**"
                ],
                [
                  "Between hemispheres",
                  "A feedback loop linking matching regions",
                  "**Homeostatic** balance between the two sides"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Thought disorder and personality change in schizophrenia have repeatedly been linked to a failure to **integrate activity across distributed circuits**. Poor results on executive, memory and learning tasks have been read as broad **fronto-limbic** dysfunction."
            },
            {
              "type": "defs",
              "title": "Terms to know",
              "items": [
                [
                  "Binding",
                  "The process, studied in recent neurobiology, that treats **synchronized EEG oscillations** as central to perception and consciousness"
                ],
                [
                  "Gamma band",
                  "**30 to 100 Hz**; phase-locked oscillations here have drawn repeated attention"
                ],
                [
                  "Phase-locking",
                  "A number that expresses how well separate neuronal systems are **synchronized in time**"
                ],
                [
                  "First-episode finding",
                  "**Decreased functional connectivity** has been reported even in patients who have never taken an antipsychotic"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Too active here, too quiet there"
            },
            {
              "type": "p",
              "text": "**VARETA** source images (Figure 7.7-10) show the most overactive and the most underactive regions in each subtype. Two kinds of fault are inferred. **Overexcitability** seems to have a different cause in each subtype. **Underactivation** may have one shared cause. Good management might then mean turning one system **up** while turning another **down**. It is also possible that the quiet regions are simply being inhibited by the overactive ones."
            },
            {
              "type": "list",
              "title": "Regions most dysregulated in all six subtypes",
              "items": [
                "**Amygdala**",
                "**Caudate**",
                "**Cingulate**",
                "**DLPFC**",
                "**Hippocampus**",
                "**Thalamus**"
              ]
            },
            {
              "type": "p",
              "text": "These regions are overactive at one frequency and suppressed at another. The pattern suggests that psychotic symptoms may arise mainly from **subcortical dysregulation**."
            },
            {
              "type": "table",
              "caption": "An eLORETA connectivity study: stable medicated schizophrenia compared with healthy controls",
              "head": [
                "Band",
                "Connectivity in schizophrenia",
                "Effect of illness duration"
              ],
              "rows": [
                [
                  "Theta",
                  "**Increased** (hypercoherent)",
                  "Rises further in **frontal** regions with longer illness"
                ],
                [
                  "Alpha",
                  "**Decreased** (hypocoherent) in frontal regions",
                  "**None**"
                ],
                [
                  "Beta1, beta2, gamma",
                  "Disturbed in frontal and parietotemporal regions",
                  "Not specified"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Theta up, alpha down",
              "text": "Functional connectivity in medicated schizophrenia: **theta increased** and growing with duration, frontal **alpha decreased** whatever the duration."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A disorder of connection",
              "text": "These results lend support to the hypothesis that schizophrenia involves **disturbed connectivity**, not only a fault in one region."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Chronicity changes the picture",
              "text": "Some connectivity findings depend on **how long the patient has been ill**. Take duration into account before drawing a conclusion."
            }
          ]
        },
        {
          "id": "s0707b-a5",
          "title": "Depth of Anesthesia and Level of Consciousness",
          "blocks": [
            {
              "type": "p",
              "text": "Some operating room monitors use qEEG to follow the **depth of anesthesia** in real time. They measure how far the EEG has moved from its ground state, and so give a reading of the **level of consciousness**."
            },
            {
              "type": "steps",
              "title": "What the EEG does as consciousness is lost and returns",
              "items": [
                [
                  "Loss of consciousness (LOC)",
                  "**Alpha** shifts forward to cover the whole frontal cortex"
                ],
                [
                  "Surgical depth",
                  "Power becomes concentrated at the border of delta and theta, **2 to 4 Hz**"
                ],
                [
                  "Emergence",
                  "This slow activity **fades** as the patient passes through deep sedation to arousal"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Front-to-back coherence around loss of consciousness",
              "head": [
                "Band",
                "At LOC",
                "On recovery"
              ],
              "rows": [
                [
                  "Gamma (prefrontal to posterior)",
                  "Falls sharply with every agent studied",
                  "Back to baseline just before consciousness returns"
                ],
                [
                  "Delta, theta, alpha, beta",
                  "Also fall sharply",
                  "May stay low until **10 to 15 minutes after** the patient can speak and follow commands"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The timing matters. Only gamma coherence recovers in step with awareness, so it **may** have a special role in maintaining consciousness."
            },
            {
              "type": "p",
              "text": "Source localization with **VARETA** shows widespread inhibition at LOC of the **thalamus, basal ganglia, hippocampus, amygdala and frontal lobes**. Before consciousness returned, the qEEG changes always reversed and these structures were released from inhibition."
            },
            {
              "type": "h",
              "text": "A theory of how general anesthesia works"
            },
            {
              "type": "p",
              "text": "These findings led to a neurophysiologic theory that is meant to apply to **any combination of agents**. ARAS stands for the ascending reticular activating system."
            },
            {
              "type": "steps",
              "title": "The anesthetic cascade",
              "items": [
                [
                  "1. Brainstem depressed",
                  "The **ARAS** has less influence on the thalamus and cortex"
                ],
                [
                  "2. Mesolimbic to DLPFC interactions depressed",
                  "**Memory storage** is blocked"
                ],
                [
                  "3. ARAS depressed further",
                  "The **nucleus reticularis** of the thalamus is no longer held back. Its GABA output hyperpolarizes and **closes the thalamic gates**, above all in the diffuse projection system. **Theta rises**"
                ],
                [
                  "4. Thalamus and cortex stop reverberating",
                  "**Perception** is blocked. **Gamma falls**"
                ],
                [
                  "5. Parietal and frontal areas uncoupled",
                  "**Cognition** is blocked. Gamma coherence falls"
                ],
                [
                  "6. Prefrontal cortex depressed",
                  "**Awareness** is reduced. Frontal **delta and theta rise**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Later findings that support parts of the theory",
              "items": [
                "Front-to-back changes in gamma coherence are central",
                "Studies of **symbolic transfer entropy** show that anesthesia inhibits **directional** traffic between the front and back of the brain",
                "Network hubs reorganize from **parietal to frontal** regions",
                "After LOC, directional connectivity drops between **frontal and parietal** and between **frontal and occipital** regions"
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "From loss of consciousness to surgical depth",
              "text": "At loss of consciousness, **alpha** spreads forward over the frontal cortex. Surgical depth then shows dominant power at **2 to 4 Hz**, which fades as the patient wakes."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Two links are broken",
              "text": "The cascade comes down to two failures: **thalamocortical reverberation** is blocked, and **frontal regions are uncoupled** from parietal and occipital ones."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Awake is not fully recovered",
              "text": "A patient who talks and obeys commands may still have low coherence in the **delta to beta** bands for several minutes."
            }
          ]
        },
        {
          "id": "s0707b-a6",
          "title": "Pharmaco-EEG and the Key-Lock Principle",
          "blocks": [
            {
              "type": "p",
              "text": "Treatment may be judged by whether it brings abnormal qEEG features back to the **ground state**. In several clinical areas, moving the EEG back toward normal has been followed by a good clinical outcome. Serial recordings may therefore serve as an **objective adjunct** for three tasks: **choosing** a treatment, **judging** whether it works, and **adjusting** the dose."
            },
            {
              "type": "h",
              "text": "Pharmaco-EEG"
            },
            {
              "type": "p",
              "text": "Work began in the **1960s**, with only a few electrodes. Researchers saw that drugs of one class changed the resting EEG in a characteristic way. **Anxiolytics**, for example, usually raise **beta** power, chiefly over prefrontal sites. Recording later became standard with the full **19 channels** of the 10/20 system."
            },
            {
              "type": "list",
              "title": "What pharmaco-EEG can contribute",
              "items": [
                "**Dose-response curves** that link the dose, the time since it was given and the size of the qEEG change",
                "Typical **time courses** for different drugs, useful for studying pharmacodynamics and bioavailability",
                "For some drugs, an **early sign** of whether this drug at this dose will help this patient",
                "Support for the **development** of new psychotropic drugs"
              ]
            },
            {
              "type": "steps",
              "title": "The test-retest approach for one patient",
              "items": [
                [
                  "Record a baseline",
                  "A normal qEEG is **highly reproducible**, so a change after a dose carries meaning"
                ],
                [
                  "Give the drug",
                  "Use a single test dose"
                ],
                [
                  "Wait",
                  "Allow enough time for an **effective brain concentration**"
                ],
                [
                  "Record again",
                  "Look for a **decrease** in the earlier abnormalities"
                ]
              ]
            },
            {
              "type": "p",
              "text": "In a child with ADHD who will respond well, one 10-mg dose of methylphenidate can significantly reduce the qEEG abnormalities within 45 minutes."
            },
            {
              "type": "p",
              "text": "The **International Pharmaco-EEG Society (IPEG)** formed an expert committee that has published guidelines on recording and evaluating pharmaco-EEG in humans."
            },
            {
              "type": "h",
              "text": "The key-lock principle"
            },
            {
              "type": "p",
              "text": "The patient's EEG deviation is the lock. The right key is a drug that pushes a **normal** person's EEG in the **opposite** direction. The principle appears to hold for at least **some** conditions and some drugs, and published evidence gives it substantial support."
            },
            {
              "type": "table",
              "caption": "The key-lock principle applied",
              "head": [
                "Patient's baseline",
                "Drug effect wanted in normal people",
                "Example"
              ],
              "rows": [
                [
                  "Theta too high, alpha too low",
                  "Lowers **theta**, raises **alpha**",
                  "General illustration"
                ],
                [
                  "Alpha too high, theta too low",
                  "Lowers **alpha**, raises **theta**",
                  "**SSRIs** have this effect"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Two qEEG clusters in obsessive-compulsive disorder, all judged suitable for an SSRI (Figure 7.7-4)",
              "head": [
                "Baseline",
                "SSRI outcome",
                "Why"
              ],
              "rows": [
                [
                  "Excess alpha, low theta",
                  "Responders",
                  "The drug moves the EEG toward normal"
                ],
                [
                  "Excess theta",
                  "Nonresponders",
                  "SSRIs raise theta, so the excess is not corrected"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The key-lock rule",
              "text": "Look for the drug that, in **normal** people, shifts the EEG in the direction **opposite** to the patient's deviation. Too much theta and too little alpha call for a drug that lowers **theta** and raises **alpha**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Same diagnosis, different lock",
              "text": "In this one study, all the OCD patients looked like SSRI candidates **clinically**, yet their baseline EEGs differed. One diagnosis can hide **more than one** electrical pattern."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "An adjunct only",
              "text": "qEEG guidance is at most an **adjunct**, and it is worked out for only **some** drugs. It does not replace clinical judgment about treatment."
            }
          ]
        },
        {
          "id": "s0707b-a7",
          "title": "Neurofeedback",
          "blocks": [
            {
              "type": "p",
              "text": "**Neurofeedback (NFB)** is **operant conditioning** of the brain's electrical activity. Its first use was in **epilepsy**, in the **early 1970s**. Use has spread widely in the last decade, and **ADHD** is now the most common reason for it. Common use is not proof of benefit (see the update)."
            },
            {
              "type": "defs",
              "title": "The two assumptions behind NFB",
              "items": [
                [
                  "Learning",
                  "A person who sees or hears a live signal tied to a target, and is **reinforced** each time the target falls, can learn to regulate it"
                ],
                [
                  "Benefit",
                  "Bringing the target signal back to **normal** will help the patient clinically"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "How a session works",
              "items": [
                [
                  "Choose the target",
                  "Pick a measure that reflects an **undesirable** process"
                ],
                [
                  "Monitor",
                  "Record it **continuously**"
                ],
                [
                  "Display",
                  "Turn it into a sound (loudness, pitch or rhythm) or a picture (size or brightness)"
                ],
                [
                  "Reinforce",
                  "When the measure moves the **therapeutic** way, up or down, the display changes: a tone softens, or a flame shrinks"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Measures that NFB has successfully changed",
              "head": [
                "Type",
                "Examples"
              ],
              "rows": [
                [
                  "qEEG ratios",
                  "Theta/alpha ratio at one electrode site"
                ],
                [
                  "Autonomic signs",
                  "Galvanic skin response, fast heart rate, high blood pressure, dilated pupils, anxiety"
                ],
                [
                  "Conditions",
                  "Anxiety, attention, obsessive behavior"
                ],
                [
                  "Event-related potentials (ERPs)",
                  "**Mismatch negativity** (a \"different\" item among paired stimuli) and **P300** amplitude (a rare event in the **oddball** task)"
                ],
                [
                  "Localized sources",
                  "One abnormal frequency in the **anterior cingulate**, used in a study to reduce **intractable pain**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Where its use has been explored",
              "items": [
                "**Neurologic**: epilepsy, migraine, and deficits after **traumatic brain injury** or **stroke**",
                "**Developmental and behavioral**: ADHD (above all, holding back unwanted movement while staying attentive), autism, learning disabilities, conduct disorder",
                "**Psychiatric**: addiction, anxiety disorders, mood disorders",
                "**Other**: autoimmune disorders, chronic fatigue syndrome",
                "**Healthy people**: better performance of **skilled actions**, the most recent area"
              ]
            },
            {
              "type": "h",
              "text": "Artistic performance"
            },
            {
              "type": "p",
              "text": "One series of well-controlled studies trained students to control the **alpha/theta ratio**. The idea was that this might bring on a deeply relaxed, **meditative** state. Music performance was scored with criteria from England's **Royal Schools of Music** (Associated Boards): instrumental competence, musicality, musical understanding, communication and overall quality. Videotapes were put in random order and rated by **outside assessors** who were **blinded** to group and order. The gains were highly significant and were **replicated**."
            },
            {
              "type": "h",
              "text": "How good is the evidence?"
            },
            {
              "type": "p",
              "text": "Many neuroscientists, neurologists, psychologists and psychiatrists first **dismissed** NFB. Supporters point to growing use, several hundred papers, and carefully designed peer-reviewed studies, with the strongest claims for ADHD and performance enhancement. For ADHD, ratings by people who probably did not know who was treated show **no benefit** (see the update). Replicated, statistically significant symptom reduction is reported in **several** of the areas above, not in all of them."
            },
            {
              "type": "p",
              "text": "Real-time processing now allows feedback from **continuous** EEG measures. The aim is to guide each patient from a personal deviation toward the values **expected for age**. This approach has shown potential for more personalized treatment in the future."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Definition and origin",
              "text": "Neurofeedback is **operant conditioning** of brain electrical activity. It was first used for **epilepsy** and is now used most for **ADHD**, although ADHD symptoms did not improve on probably blinded ratings (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Explain it simply",
              "text": "You could tell a patient: \"The screen shows one part of your brain's activity. When it moves the way we want, the picture changes, and with practice you learn to **bring that change about** yourself.\""
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Explored is not established",
              "text": "A long list of conditions in which NFB has been **tried** is not a list of proven indications. Ask whether the results for that condition have been **replicated**."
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
    },
    {
      "title": "A qEEG-Based Theory of Consciousness",
      "sections": [
        {
          "id": "s0707b-b1",
          "title": "Defining Consciousness and Information",
          "blocks": [
            {
              "type": "p",
              "text": "Webster's dictionary defines **consciousness** by awareness, and awareness by being conscious. That definition is **circular**. It also reflects how little scientific attention the question had for much of the last century, when the way in which **subjective experience** arises from brain tissue was not thought a proper subject for neurobiology. Better functional imaging and methods for studying whole systems changed this."
            },
            {
              "type": "p",
              "text": "The view below is a **theory** that grew out of qEEG research. It treats consciousness as subjective experience produced by **three influences** that interact without a break."
            },
            {
              "type": "table",
              "caption": "Three influences that make up conscious experience",
              "head": [
                "Influence",
                "What it brings",
                "Plain question"
              ],
              "rows": [
                [
                  "**Incoming information**",
                  "News from the outside world and from the body",
                  "What is happening now?"
                ],
                [
                  "**Retrieved memory**",
                  "Stored working memories and episodes that are **most relevant** to the moment",
                  "What does this remind me of?"
                ],
                [
                  "**State factors**",
                  "**Arousal, emotional state and mood**, which color both perception and reaction",
                  "How do I feel as it happens?"
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Two words with a special meaning here",
              "items": [
                [
                  "Relevant",
                  "Describes past experiences that present input evokes most strongly, because they are **salient**, fit the situation, or **resemble** it across several senses"
                ],
                [
                  "Modulated",
                  "Describes perception and memory choice being **biased** by wider influences, such as **humoral** factors, that change how excitable the systems are"
                ]
              ]
            },
            {
              "type": "h",
              "text": "What an EEG voltage means"
            },
            {
              "type": "p",
              "text": "Suppose billions of neurons under an electrode fired completely at **random**. Their effects would cancel, and the electrode would record **no net voltage**. A measurable voltage therefore means that many more neurons are firing **together** than chance predicts. Functional MRI works on a similar logic: it maps blood oxygen changes that follow the energy demands of large, synchronized groups of cells."
            },
            {
              "type": "h",
              "text": "Ground state and information"
            },
            {
              "type": "p",
              "text": "The **ground state** is the brain's resting electrical pattern. Its power spectrum, coherence and symmetry stay remarkably stable, even though single neurons vary. **Positive and negative feedback** hold it within set limits, a form of **homeostasis**. This stability is seen as a basic property of large-scale brain organization, and it fits the idea of the **default mode network (DMN)**."
            },
            {
              "type": "steps",
              "title": "From background to information",
              "items": [
                [
                  "Predictable background",
                  "Ground state activity carries **no information**, because information is what **cannot be predicted**"
                ],
                [
                  "Synchronous deviation",
                  "Many neurons fire together beyond the normal limits"
                ],
                [
                  "Information",
                  "This **departure from the ground state** is the content of that moment of perception"
                ],
                [
                  "Spread",
                  "The pattern is a **timing code** across very large groups of neurons in many places, not a message held by one cell"
                ]
              ]
            },
            {
              "type": "p",
              "text": "One speculation is that small, brief swings around the baseline are the **passing thoughts** of a person at rest. Unless they are sustained, they soon settle back to the ground state."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Key definition",
              "text": "In this theory, **information** is a **synchronous, nonrandom deviation** from the brain's homeostatically regulated **ground state**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Use the three questions",
              "text": "When you explore an odd experience, ask about the **event**, the **memory** it stirred, and the **mood or arousal** at the time. These match the three influences."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A working theory",
              "text": "This is **one proposal** about consciousness, not an agreed definition. Do not present it to patients or examiners as settled fact."
            }
          ]
        },
        {
          "id": "s0707b-b2",
          "title": "Perceptual Frames, Microstates and Parallel Channels",
          "blocks": [
            {
              "type": "p",
              "text": "Consciousness feels **seamless**. Experiments suggest that it is built from separate pieces. Perception seems to be cut into short **perceptual frames**. In controlled conditions, two stimuli that come only **80 to 100 milliseconds** apart merge into **one event**."
            },
            {
              "type": "defs",
              "title": "Terms for a brain that works in steps",
              "items": [
                [
                  "Perceptual frame",
                  "One moment of subjective experience, about **80 to 100 milliseconds** long"
                ],
                [
                  "Global field power (GFP)",
                  "How much local voltages **vary** around the average for the whole scalp. Its pattern is **discontinuous**, although each EEG channel looks continuous"
                ],
                [
                  "Microstate",
                  "A scalp pattern that holds briefly and then gives way to another; also called an **atom of thought**"
                ],
                [
                  "Magnetoencephalography (MEG)",
                  "Shows **similar** breaks in brain activity"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The average microstate lasts about 82 milliseconds (plus or minus 2). That figure comes from 500 healthy people aged 6 to 90. It falls inside the length of a perceptual frame, so the smooth flow of subjective time may be an **illusion** made by the brain."
            },
            {
              "type": "h",
              "text": "Four basic scalp patterns"
            },
            {
              "type": "p",
              "text": "On average, four patterns explain 94 percent of the variance in the scalp EEG. Each **may** serve a different purpose."
            },
            {
              "type": "table",
              "caption": "The four microstate patterns and their possible roles",
              "head": [
                "Area activated",
                "Possible role"
              ],
              "rows": [
                [
                  "Right anterior hemisphere",
                  "Encodes the spatial layout of the surroundings"
                ],
                [
                  "Left anterior hemisphere",
                  "Puts that information into words"
                ],
                [
                  "Frontal cortex",
                  "Interprets and evaluates it against relevant memories, mostly recent ones"
                ],
                [
                  "Motor cortex",
                  "Organizes a fitting response in speech and movement"
                ]
              ]
            },
            {
              "type": "p",
              "text": "In healthy people the patterns tend to follow each other in a **particular order**. In some psychiatric disorders the order is **different**."
            },
            {
              "type": "h",
              "text": "Many channels at once"
            },
            {
              "type": "p",
              "text": "There is a puzzle. Frames last 80 to 100 milliseconds, yet people can tell apart events separated by **tens of milliseconds or less**. A proposed answer is **multiplexing**: each sense may use many parallel channels whose frames start at slightly different times. While one channel is in mid-frame, another is just starting."
            },
            {
              "type": "steps",
              "title": "How averaging pulls out one channel",
              "items": [
                [
                  "Repeat the stimulus",
                  "Record the EEG each time, lined up to **stimulus onset**"
                ],
                [
                  "Average",
                  "Activity tied to the stimulus adds up; activity from other channels is at **random phase** and shrinks toward **zero**"
                ],
                [
                  "Read the result",
                  "What remains is the **event-related potential (ERP)**, the signal from one channel"
                ],
                [
                  "Improve it",
                  "The signal-to-noise ratio rises with the **square root** of how many samples are averaged"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The same structures handle many other tasks during the recording, and averaging hides that work. If continuity depends on such channels, consciousness must be a **steady state** of a large system, kept up by statistics rather than by any **individual neuron**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Frames and channels",
              "text": "A perceptual frame lasts **80 to 100 milliseconds**. **Multiplexing**, many parallel channels with offset frames, is the proposed reason why much shorter gaps can still be detected."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Four times the samples",
              "text": "Because of the square root rule, you need **four times** as many samples to **double** the signal-to-noise ratio of an ERP."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Noise is not idle brain",
              "text": "In an averaged ERP, noise means activity **not time-locked** to the stimulus. It is still real brain work."
            }
          ]
        },
        {
          "id": "s0707b-b3",
          "title": "Building the Remembered Present",
          "blocks": [
            {
              "type": "p",
              "text": "The brain gives each important moment an **emotional and personal label**. An outside stimulus sets off a network that runs from the sense organs through the **brainstem and thalamus** to primary sensory and association cortex. At this point the present is held in **fragments**."
            },
            {
              "type": "p",
              "text": "The same volleys travel in parallel to two other groups of structures. The **limbic system** (amygdala, entorhinal cortex, hippocampus and septum) adds what is recalled from the past. The **basal ganglia and hypothalamus** reflect the internal state. Together they supply **emotional valence, motivation and motor organization**. When all these regions become phase-locked, present and past join in one instant: the **remembered present**."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Three interacting systems",
              "head": [
                "System",
                "What it carries",
                "Where it acts",
                "How it works"
              ],
              "rows": [
                [
                  "**Exogenous**",
                  "The **environment**, encoded by several senses",
                  "**Basal** dendrites of pyramidal neurons across the neocortex",
                  "Splits an event into features for separate analysis, then recombination"
                ],
                [
                  "**Endogenous**",
                  "**Memories** that are most relevant and salient",
                  "**Apical** dendrites",
                  "**Auto-associative** readout: a likeness between now and then brings back a copy of the stored experience"
                ],
                [
                  "**State modulation**",
                  "**Autonomic balance**, endocrine and adrenal activity",
                  "Both dendrite levels, through **interneurons**",
                  "Weighs \"reality\" against \"the past\" by shifting firing thresholds"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Memory copies come from the limbic system, basal ganglia and association cortex. Signals from different senses travel different distances at different speeds. A frame that **persists** for a while may give them time to join in one multimodal percept."
            },
            {
              "type": "h",
              "text": "Mental chronometry"
            },
            {
              "type": "p",
              "text": "**Mental chronometry** is the timing of mental steps. Successive ERP peaks are thought to mark them. The steps are **postulated** to run at the same time in many parallel channels (Figure 7.7-13)."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "ERP peaks and the mental steps linked with them (Figure 7.7-13)",
              "head": [
                "Peak",
                "Approximate time",
                "Mental step",
                "Pathway in brief"
              ],
              "rows": [
                [
                  "P1 (**P50**)",
                  "50 ms",
                  "**Sensation**",
                  "Thalamic relay nuclei to basal dendrites in cortical layer 5; the reticular formation is alerted too"
                ],
                [
                  "N1 (**N150**)",
                  "130 ms",
                  "**Attention**",
                  "Cortex directs the nucleus reticularis to quiet selected thalamic neurons, so the relevant signal stands out"
                ],
                [
                  "P2 (**P200**)",
                  "210 ms",
                  "**Perception**",
                  "Intralaminar nuclei to apical dendrites in posterior and association cortex; dorsomedial thalamus to prefrontal and entorhinal cortex"
                ],
                [
                  "P3 (**P300**)",
                  "300 ms",
                  "**Cognition**, or meaning",
                  "Recalled memories pass through the entorhinal cortex and anterior cingulate to prefrontal, then posterior cortex"
                ],
                [
                  "**N400**",
                  "Late",
                  "**Semantic** encoding",
                  "No pathway given"
                ]
              ],
              "note": "N1 and P2 are also grouped as the N1P2 complex, which is tied to attending to the input."
            },
            {
              "type": "p",
              "text": "During the attention step, the ascending reticular system also signals the intralaminar and raphe nuclei, hypothalamus and septum. Between perception and meaning, activity circulates through the **hippocampus** and related limbic structures and calls up the most relevant memories."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "ERP order",
              "text": "**P1** sensation, **N1** attention, **P2** perception, **P3** meaning, **N400** semantic encoding."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Basal is now, apical is then",
              "text": "**Basal** dendrites receive the outside world. **Apical** dendrites receive memory. Pyramidal neurons compare the two."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Peaks are not separate proven stages",
              "text": "The steps are **postulated**, and N1 and P2 are also grouped as one complex tied to **attending**. Do not read each peak as a sealed-off mental stage."
            }
          ]
        },
        {
          "id": "s0707b-b4",
          "title": "Interneurons: Tuning the Present and the Past",
          "blocks": [
            {
              "type": "p",
              "text": "Pyramidal neurons act as **coincidence detectors**: they respond when elements of the past and present arrive together. **Interneurons** set how easily that happens. One interneuron may contact **tens of thousands** of pyramidal neurons, so it can synchronize whole **theta and gamma** networks that serve thinking and emotion."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Three groups of interneurons (Figure 7.7-14)",
              "head": [
                "Type",
                "Location or reach",
                "Input it controls",
                "Possible effect"
              ],
              "rows": [
                [
                  "**Fast-spiking (FS)** basket cells",
                  "Around the **basal** region",
                  "**Exogenous**, the outside world",
                  "Changes attention, arousal and the salience of input"
                ],
                [
                  "**Low threshold spiking (LTS)** basket cells",
                  "**Apical** dendrites",
                  "**Endogenous**, memory",
                  "May affect **mood and recollection**, with relevance to depression and schizophrenia"
                ],
                [
                  "**Long-range** interneurons",
                  "Between regions",
                  "All types of cells",
                  "Allow **rapid synchronization** of distant groups"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Interneurons work in two ways: through ordinary **synapses**, and by **nonsynaptic** shifts of membrane threshold. Either way they can bias huge populations of neurons. They can make the exogenous system more or less sensitive to certain input. They can also make old experiences seem **more or less important**."
            },
            {
              "type": "h",
              "text": "Chemical control"
            },
            {
              "type": "list",
              "title": "How transmitters are thought to shift the balance",
              "items": [
                "**Serotonin and dopamine** can reduce GABA release from **FS** cells. This modulates attention, arousal and the salience of outside input at the basal dendrites",
                "At the same time, LTS input to the **apical** dendrites is inhibited",
                "Changing the excitability of **LTS** cells can selectively block GABA. This frees **thalamic neurons** from the inhibitory hold of the **nucleus reticularis**",
                "In Figure 7.7-14, FS cells reflect activity of the ventral tegmental area, and LTS cells reflect activity of the nucleus basalis of Meynert, which is paired with acetylcholine"
              ]
            },
            {
              "type": "h",
              "text": "When LTS cells silence themselves"
            },
            {
              "type": "steps",
              "title": "Slow self-inhibition (SSI)",
              "items": [
                [
                  "Strong activation",
                  "**LTS** interneurons are driven hard"
                ],
                [
                  "Self-inhibition",
                  "**Endocannabinoids** mediate a slow, long-lasting inhibition of the LTS cells themselves"
                ],
                [
                  "Release",
                  "The pyramidal **apical dendrites** lose their brake and become more excitable"
                ],
                [
                  "Result",
                  "**Positive feedback** builds like an avalanche, and the **endogenous** system, memory, gains influence"
                ]
              ]
            },
            {
              "type": "p",
              "text": "An imbalance in one transmitter **might** switch on a subset of GABAergic interneurons. Distant groups of pyramidal neurons would then fall into tight, phase-locked rhythm. This could strengthen or weaken the impact of events and memories, and so change the **flavor** of the remembered present."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "FS versus LTS",
              "text": "**FS** cells surround **basal** regions and govern **exogenous** input. **LTS** cells modulate **apical** dendrites and govern **endogenous** input."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A way to think about symptoms",
              "text": "Ask whether the patient seems ruled by the **outside scene** or by **inner memories**. The model describes that balance as a matter of interneuron tuning."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Possible, not proven",
              "text": "The links from LTS cells to **depression and schizophrenia** are potential mechanisms. They do not support a laboratory test or a drug choice."
            }
          ]
        },
        {
          "id": "s0707b-b5",
          "title": "Coincidence Detection, Binding and Resonance",
          "blocks": [
            {
              "type": "p",
              "text": "The **binding problem** asks how scattered fragments of sight, sound and touch become **one whole moment**, complete with feeling and motivation. This theory answers in three stages: sensation, perception and cognition (Figure 7.7-15)."
            },
            {
              "type": "steps",
              "title": "Three stages of conscious awareness",
              "items": [
                [
                  "Sensation",
                  "**Single-sense** signals go from specific thalamic relay nuclei to their own cortical areas. The reticular formation also passes activity to nonspecific thalamic and limbic parts of the endogenous system"
                ],
                [
                  "Perception",
                  "**Exogenous** input to basal dendrites and **endogenous** input to apical dendrites must **coincide** in association and frontal cortex"
                ],
                [
                  "Cognition",
                  "Active cortical regions and thalamic nuclei are **bound** in one phase-locked, reverberating **gamma** oscillation"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Relay nuclei deliver sensory input to cortical layers four and five, where pyramidal neurons detect specific features. Endogenous input reaches the apical dendrites by way of the reticular activating system and the **diffuse projection system**. It reflects recent events and the body's internal state. A sensation becomes a perception only when the two streams **converge**."
            },
            {
              "type": "h",
              "text": "From coincidence to resonance"
            },
            {
              "type": "steps",
              "title": "How binding is thought to happen",
              "items": [
                [
                  "Matching patterns arrive",
                  "Similar timing patterns reach the **basal and apical** synapses of the same neurons"
                ],
                [
                  "Synchronized discharge",
                  "These neurons fire in a coherent volley between cortex and thalamus, with a back-propagated **gamma** oscillation near **40 Hz**"
                ],
                [
                  "Local departure",
                  "The region leaves its ground state and forms a fragment of **local negative entropy**"
                ],
                [
                  "Memory joins",
                  "Retrieved memories appear as gamma activity locked in phase to **theta** waves that reach prefrontal and association cortex"
                ],
                [
                  "Phase alignment",
                  "Cortex, thalamus, subcortex and limbic system come into phase, perhaps through **gap junctions and glial cells**"
                ],
                [
                  "Resonance",
                  "The whole system resonates as one network and reaches **global negative entropy**"
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Terms",
              "items": [
                [
                  "Local negative entropy",
                  "A very **improbable** pattern of synchronized activity in one place; an element of perception"
                ],
                [
                  "Global negative entropy",
                  "The same kind of improbable order across the **whole** resonating system"
                ],
                [
                  "Coincidence detector",
                  "A pyramidal neuron that **registers present and past together**"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "What the resonance joins",
              "head": [
                "Part of the brain",
                "Areas",
                "Main input"
              ],
              "rows": [
                [
                  "**Posterior**",
                  "Sensory-specific, association and motor cortices",
                  "The **present state**: exogenous, autonomic and musculoskeletal"
                ],
                [
                  "**Anterior**",
                  "Precentral and frontal cortices",
                  "The **endogenous** readout of emotion, motivation, motor state and memory from the limbic system, thalamus, hypothalamus and basal ganglia"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Coherent gamma activity between **prefrontal and parieto-occipital** cortex is held to be essential for consciousness. The argument rests on anesthesia studies, where it vanishes and returns along with consciousness. The network is always **updating**, and it does not depend on any dedicated neuron or fixed set of neurons."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The binding rhythm",
              "text": "**Gamma** oscillations near **40 Hz**, phase-locked across distant regions, are proposed to **bind** the fragments of perception."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Sensation is not yet perception",
              "text": "A signal can reach sensory cortex without being perceived. In this model, perception also needs a **matching endogenous input**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Mechanism still open",
              "text": "The physical coupling is only **perhaps** due to gap junctions and glia. Negative entropy is a **theoretical** description of improbable order."
            }
          ]
        },
        {
          "id": "s0707b-b6",
          "title": "From Theory to Psychiatric Symptoms and qEEG Use",
          "blocks": [
            {
              "type": "p",
              "text": "The theory **postulates** that consciousness is a physical property of an organized field, the **global negative entropy** of the resonating system. Neurons **generate** it, yet it is not a neuronal process in itself. It **emerges** from the mass action of enormous numbers of cells. An analogy is a nuclear explosion, which is not a property of **one atom** splitting."
            },
            {
              "type": "table",
              "caption": "Two ways to picture consciousness",
              "head": [
                "Question",
                "Local view",
                "This theory"
              ],
              "rows": [
                [
                  "Where is it?",
                  "In one place",
                  "Across a **spatially extensive** system"
                ],
                [
                  "What produces it?",
                  "Separate neuronal transactions",
                  "**Mass action** of very many neurons"
                ],
                [
                  "Does it need special cells?",
                  "Yes",
                  "**No** dedicated neuron or set"
                ],
                [
                  "What is it?",
                  "A neuronal process",
                  "An **emergent property** of the whole"
                ]
              ]
            },
            {
              "type": "h",
              "text": "How symptoms might arise"
            },
            {
              "type": "p",
              "text": "If conscious experience depends on this balance, a disturbance in any part could distort it. The result may be **misperceptions** and **maladaptive behavior**."
            },
            {
              "type": "defs",
              "title": "Four places where the system could fail",
              "items": [
                [
                  "Exogenous encoding",
                  "The **present** is taken in wrongly"
                ],
                [
                  "Endogenous retrieval",
                  "The auto-associative process brings back **memories** wrongly"
                ],
                [
                  "Modulation",
                  "Interneuron networks **bias thresholds**, in brief (phasic) or lasting (tonic) swings"
                ],
                [
                  "Binding",
                  "Each part may work, but the **integration** itself is disturbed"
                ]
              ]
            },
            {
              "type": "p",
              "text": "In many psychiatric disorders, symptoms **may** reflect a breakdown of the integration that depends on binding."
            },
            {
              "type": "h",
              "text": "What qEEG may offer psychiatry"
            },
            {
              "type": "list",
              "title": "Claims made for qEEG by its developers (see the update for its accepted status)",
              "items": [
                "It detects **pathophysiology** in a range of psychiatric disorders",
                "It identifies subtypes within a disorder that relate to **treatment response and outcome**; **machine learning** has helped to define these profiles",
                "**Source localization** shows the mathematically **most probable** origin of scalp signals on a **normal MRI template**",
                "It correlates with other neuroimaging and may act as a **surrogate** for it",
                "It is easier to obtain, **free of radiation**, cost-effective and usable at the **point of care**"
              ]
            },
            {
              "type": "steps",
              "title": "How qEEG could guide care, as proposed",
              "items": [
                [
                  "Listen",
                  "Take in the symptoms the patient **experiences**"
                ],
                [
                  "Observe",
                  "Add the **psychiatrist's** own observations"
                ],
                [
                  "Measure",
                  "Compare qEEG and source images with **normative data**"
                ],
                [
                  "Form a hypothesis",
                  "Link the disturbed balance to a possible **treatment or target**"
                ],
                [
                  "Repeat",
                  "Reassess **both** the brain measures and the psychiatric state to judge whether treatment is suitable and working"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Emergent property",
              "text": "In this theory, consciousness **emerges** from mass neuronal action. It is **not localized** to any one structure or set of neurons."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Data alongside the person",
              "text": "The proposed workflow starts with **symptoms and observation**. The recording helps to form a hypothesis; it does not replace the interview."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Most probable is not certain",
              "text": "Source images are a **mathematical estimate** drawn on a standard brain. They are not a picture of the patient's own anatomy, and qEEG remains **investigational** for psychiatric diagnosis (see the update)."
            },
            {
              "type": "update",
              "year": 2016,
              "title": "What professional bodies say about qEEG in psychiatry",
              "text": "Professional bodies have not accepted qEEG for psychiatric diagnosis. The **American Academy of Neurology and the American Clinical Neurophysiology Society (1997)** called it investigational for psychiatric disorders; qEEG groups disputed that report. In **2013** the FDA cleared a device that measures the **theta/beta ratio** only as an **aid** beside a full clinical evaluation at ages 6 to 17. In **2016** the AAN advised against using the ratio to confirm ADHD outside research, because early group differences did not replicate. ADHD stays a **clinical diagnosis**. Use a standard EEG when you suspect seizures, delirium or another medical cause.",
              "source": "Nuwer M, Assessment of digital EEG, quantitative EEG, and EEG brain mapping (AAN and ACNS), Neurology 1997; Nuwer MR, Buchhalter J, Shepard KM, Quantitative EEG in attention-deficit/hyperactivity disorder: a companion payment policy review, Neurol Clin Pract 2016"
            }
          ]
        }
      ]
    }
  ]
});
