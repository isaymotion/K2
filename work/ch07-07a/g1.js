({
title: "qEEG methods and how brain rhythms arise",
sections: [
{ id: "s0707a-a1", title: "From EEG to qEEG: history and basic measures", blocks: [
 { type: "p", text: "Quantitative electroencephalography (**qEEG**) turns the raw EEG into numbers. A computer extracts features from the signal, compares them with norms, and displays them as tables, maps or source images. Classification programs can then use the same numbers to look for patterns of abnormal brain function." },
 { type: "table", caption: "Milestones from paper tracings to qEEG", head: ["When", "What changed"], rows: [
  ["1928", "**Hans Berger**, a German psychiatrist, makes the first human EEG recording (see the update for the date). He expects it to explain mental illness and cognition."],
  ["1938", "An international federation of EEG specialists settles on one standard way to place **19** electrodes: the **International 10/20 System**."],
  ["Next decades", "Readers inspect analog tracings by eye. The main clinical use is **seizure disorders**, along with other neurologic disease."],
  ["Around **1970**", "Computer recording begins. Digital EEG (**DEEG**) slowly replaces analog machines and bulky paper."],
  ["The following decade", "**qEEG** arrives. It adds the **power spectrum** to what the eye can see."],
  ["The **35 years** after that", "Psychiatrists and psychologists apply the power spectrum to psychiatric disorders and brain function."],
  ["Most recent decade", "Tools from **genomics**, **proteomics** and **machine learning** add new kinds of features."]
 ]},
 { type: "p", text: "Berger's hope was not met at first. Reading tracings by eye gave little insight into the causes of psychiatric illness or how to treat it. The same method quickly proved useful in **neurology**, where readers linked wave shapes and their location to clinical experience." },
 { type: "h", text: "The 10/20 system" },
 { type: "p", text: "Each electrode sits at a **percentage** of an arc measured on the head, not at a fixed distance in centimeters. The steps are **10 or 20 percent** of the head circumference and of arcs across the head, either ear to ear or **nasion to inion** (Figure 7.7-1). Because the method is proportional, it works for any head size. Each site lies roughly over a known functional region or **Brodmann area**." },
 { type: "defs", title: "Four basic qEEG measures", items: [
  ["Absolute power", "The **amount of power** in a frequency band at one electrode."],
  ["Relative power", "The **percentage of total power** that falls in that band."],
  ["Symmetry and synchronization", "How well a measure matches between **homologous** (mirror-image) regions of the two hemispheres."],
  ["Connectivity", "How electrical activity in different regions is related, both **within** and **between** hemispheres."]
 ]},
 { type: "table", caption: "Conventional EEG reading compared with qEEG", head: ["Feature", "Visual EEG", "qEEG"], rows: [
  ["What is examined", "**Wave shapes** and their spatial pattern", "**Power at each frequency**, region by region"],
  ["Form of the result", "An expert's visual judgment", "An **objective set of numbers**"],
  ["Traditional strength", "Seizures and other neurologic disease", "Psychiatric and neuropsychiatric research, cognition, drug effects"]
 ]},
 { type: "callout", kind: "exam", title: "Who and why", text: "The human EEG began with a **psychiatrist**, Hans Berger, who first recorded it in **1924** and published it in **1929** (see the update). For more than half a century its chief clinical role was nonetheless **epilepsy**, not psychiatry." },
 { type: "callout", kind: "pearl", title: "qEEG adds to the eye", text: "qEEG **augments** visual review. It was built on top of the ordinary scalp recording, using the same electrodes and the same signal." },
 { type: "callout", kind: "caution", title: "Absolute is not relative", text: "A band can rise in **relative** power simply because other bands fall. Check which of the two measures a report is quoting before you interpret it." }
]},
{ id: "s0707a-a2", title: "Research base and where qEEG has been studied", blocks: [
 { type: "p", text: "qEEG has been used to study information processing, aging, childhood cognitive problems, sleep, anesthesia and psychiatric illness. Different **classes of psychotropic drugs** also leave distinct qEEG effects. Researchers compare this with the **ECG**, where particular rhythms carry clinical meaning." },
 { type: "h", text: "The New York University database" },
 { type: "p", text: "Some of the neurometric evidence comes from one very large database, held at the **Brain Research Laboratories** in psychiatry at **New York University** School of Medicine. **E. Roy John, Ph.D.** was the pioneer whose ideas underlie this work." },
 { type: "list", title: "What the database holds", items: [
  "More than **15,000 examinations** of patients and healthy people.",
  "Recordings gathered from **1980 to 2015**.",
  "Raw EEG, **event-related potentials (ERPs)**, extracted features and clinical data.",
  "Files kept in their **original unprocessed form**, so new algorithms and new hypotheses can be tested on old recordings.",
  "Growth through joint projects with research groups in **many countries**."
 ]},
 { type: "table", caption: "Groups represented in the database", head: ["Group", "Examples"], rows: [
  ["Developmental", "**ADHD**, autism spectrum disorder, Asperger syndrome, learning disabilities"],
  ["Psychiatric", "Depression, **OCD**, schizophrenia, alcoholism, drug dependence"],
  ["Cognitive decline", "Older adults ranging from mild impairment to severe **Alzheimer-type dementia**"],
  ["Neurologic and pain", "Stroke, **traumatic brain injury**, tinnitus, intractable chronic pain"],
  ["Altered consciousness", "**Coma**, persistent vegetative state, and anesthesia for neurosurgical and cardiovascular operations"],
  ["Comparison group", "Healthy children and adults"]
 ], note: "Asperger syndrome is an older label. DSM-5-TR places it within autism spectrum disorder." },
 { type: "h", text: "What a deviant profile might tell you" },
 { type: "p", text: "For several disorders, researchers report abnormal qEEG profiles that do one of three jobs." },
 { type: "defs", title: "Three possible uses of a profile", items: [
  ["Diagnostic", "The pattern is **distinctive** for people with a given DSM disorder."],
  ["Prognostic", "The pattern **predicts how the condition evolves**."],
  ["Treatment response", "The pattern points to a **different response to treatment**."]
 ]},
 { type: "p", text: "A separate finding concerns awareness. Certain deviations appear every time consciousness is lost under **anesthesia** or in **coma**, and they **reverse** when awareness returns. This gives clues to how the brain produces and maintains consciousness." },
 { type: "defs", title: "Ways of analyzing groups", items: [
  ["Machine learning classifiers", "Statistical programs that look for a **distinctive profile** in patients who share a DSM diagnosis."],
  ["Cluster analysis", "Methods that search for **subtypes** inside one DSM diagnosis, where patients look alike clinically but differ in physiology."],
  ["Source localization", "Methods that estimate **where in the brain** the abnormal activity arises."]
 ]},
 { type: "callout", kind: "exam", title: "Classifier or cluster", text: "A **classifier** separates groups whose diagnoses are already known. **Cluster analysis** looks for hidden subtypes within a single diagnosis." },
 { type: "callout", kind: "pearl", title: "Why raw data matter", text: "Keeping unprocessed recordings means a **new algorithm** can be tried on decades of old cases without calling patients back." },
 { type: "callout", kind: "caution", title: "Mind the edition", text: "Patients were diagnosed with whichever **DSM edition** was current when they were tested. Groups collected over 35 years may not match today's criteria." }
]},
{ id: "s0707a-a3", title: "The resting ground state and its norms", blocks: [
 { type: "p", text: "Neurometric qEEG rests on one central idea. When someone is **awake and resting** in a calm room with low light, the brain's electrical activity is held steady by a widespread, **genetically based homeostatic system**. Its resting pattern is called the **ground state**." },
 { type: "list", title: "Properties claimed for the resting power spectrum", items: [
  "Very **stable** within a person, with high **test-retest reliability**.",
  "**Distinct for each brain region** in healthy people.",
  "**Predictable from age** across the life span.",
  "Reported to be independent of culture, ethnicity and race, based on replications in several countries.",
  "Interactions are regulated too, including **coherence** and **power symmetry** within and between hemispheres."
 ]},
 { type: "p", text: "Because the healthy pattern is predictable, it can act as a **normative baseline**. Norms cover ages **6 to 90 years** and now reach down into **infancy** (the first year). Figure 7.7-2 plots relative power at the midline parietal electrode (**Pz**) in **456** healthy people, for frequencies from **1.5 to 50 Hz** in steps of 0.39 Hz. The equations treat age as **continuous**, so the comparison is with the patient's **exact age**, not an age group." },
 { type: "table", caption: "Wide frequency bands used in neurometric qEEG", head: ["Band", "From", "Up to"], rows: [
  ["**Delta**", "1.5 Hz", "3.5 Hz"],
  ["**Theta**", "3.5 Hz", "7.5 Hz"],
  ["**Alpha-1** (slower alpha)", "7.5 Hz", "10 Hz"],
  ["**Alpha-2** (faster alpha)", "10 Hz", "12.5 Hz"],
  ["**Beta**", "12.5 Hz", "25 Hz"],
  ["**Gamma**", "30 Hz", "50 Hz"]
 ], note: "Alpha, beta, gamma and other bands can be split further. For delta generated in the cortex, a lower starting point of 0.5 Hz is used." },
 { type: "p", text: "These limits look arbitrary because early readers set them by eye. Later, **principal component analysis** of digital EEG found independent sources of variance that matched them. Practice is now moving to **very narrow bands** of **0.39 or 1.0 Hz**, up to **256 electrodes**, and frequencies as high as **1 kHz**. Narrow bands made **source localization** possible." },
 { type: "p", text: "The ground state is thought to reflect local activity and interactions among many regions. It shows in **local field potentials** and in the spontaneous EEG. Many neurotransmitters mediate it, and their synthesis and breakdown are regulated as well." },
 { type: "h", text: "Link to the default mode network" },
 { type: "p", text: "The **default mode network (DMN)** is the brain system that is active when a person is **not attending to the outside world**. The ground state idea fits with current DMN hypotheses. The network is organized as **hubs**: subsystems whose parts correlate strongly with each other and weakly with the other subsystems." },
 { type: "list", title: "Main DMN regions", items: [
  "**Medial frontal** regions",
  "**Inferior parietal lobule**",
  "**Hippocampus** and medial temporal lobe",
  "**Posterior cingulate cortex**"
 ]},
 { type: "p", text: "An abnormal DMN has been **postulated** in **autism, schizophrenia, ADHD, posttraumatic stress and Alzheimer disease**. All of these involve cognitive problems in domains tied to the network." },
 { type: "callout", kind: "exam", title: "Conditions for a valid baseline", text: "Norms apply to a person who is **awake, at rest, in quiet, dim surroundings**. Resting state and **exact age** are both part of the comparison." },
 { type: "callout", kind: "pearl", title: "One unit for everything", text: "Once features become standard scores they share the **same unit**. That lets you combine power, symmetry and coherence into one multivariate description." },
 { type: "callout", kind: "caution", title: "Deviation is a signal, not a diagnosis", text: "As with an ECG, departure from the norm points to a disturbed process and **may** have diagnostic value. It does not name the disorder by itself." }
]},
{ id: "s0707a-a4", title: "Neurometric analysis, step by step", blocks: [
 { type: "p", text: "**Neurometric** analysis starts with EEG from the **19** scalp electrodes of the 10/20 system. Artifact is removed by eye or by computer. The program then extracts many **univariate** features, each describing one attribute of brain activity, and compares each with the value expected for age." },
 { type: "steps", title: "From clean EEG to a multivariate score (Figure 7.7-3)", items: [
  ["Edit", "Obtain a sample that is **free of artifact**."],
  ["Extract", "Compute a large set of **univariate features** at each electrode."],
  ["Step A: transform", "Apply a **logarithmic** transform so that the values follow a **Gaussian** (normal) distribution."],
  ["Step B: regress on age", "Use regression equations to find the **mean and standard deviation** expected at the patient's exact age."],
  ["Step B, continued: Z score", "Express the gap between observed and expected values in **standard deviations**."],
  ["Step C: combine", "Merge chosen Z scores into one multivariate measure, such as a **Mahalanobis distance**."]
 ]},
 { type: "p", text: "Some investigators have proposed other transforms. These may bring the data closer to Gaussian, but they do **not** change feature values in a significant way." },
 { type: "h", text: "What the Z score means" },
 { type: "p", text: "A **Z score** estimates how likely it is that a **healthy person of the same age** would show this value by chance. Clinical laboratories use the same logic when they report blood tests. Using Z scores throughout also justifies **parametric statistics** in later analysis." },
 { type: "h", text: "Why combine features" },
 { type: "p", text: "Raw features carry different units: absolute power in **microvolts**, relative power as a **percent** and coherence as a **correlation**. Converting them all to probability lets them join in a single **brain state vector**. This gives an estimate of overall severity in one region, across several, or in the links between them." },
 { type: "defs", title: "Key terms", items: [
  ["Univariate feature", "A **single** measure, such as relative theta power at one site."],
  ["Multivariate feature", "**Several** measures merged into one score."],
  ["Mahalanobis distance", "A combined score that **removes overlap from features that correlate with each other**, so the same abnormality is not counted twice."]
 ]},
 { type: "h", text: "Maturational lag and developmental deviation" },
 { type: "p", text: "In developmental disorders, multivariate scores can show which of two kinds of abnormality is present. This may affect prognosis and treatment." },
 { type: "table", caption: "Two patterns of abnormal development", head: ["Feature", "Maturational lag", "Developmental deviation"], rows: [
  ["Would it be normal at another age?", "**Yes, in a younger child**", "**No, at any age**"],
  ["Nature of the activity", "Seen in normal brains but **late for age**", "**Not part of normal** function"],
  ["Unpublished observation", "Likely to normalize with time without drug treatment", "More common among those who responded to medication"]
 ]},
 { type: "callout", kind: "exam", title: "Order of operations", text: "**Transform**, then **age-regress and compute Z**, then **combine**. The Mahalanobis distance comes last because it is built from Z scores." },
 { type: "callout", kind: "pearl", title: "Lag or deviation", text: "Ask whether the pattern would look normal in a **younger** child. If so, it is a **lag**. If it fits no age, it is a **deviation**." },
 { type: "callout", kind: "caution", title: "Unpublished evidence", text: "The link between these two patterns and drug response comes from **unpublished findings**. Do not use it alone to start or withhold medication." }
]},
{ id: "s0707a-a5", title: "Reading a qEEG report", blocks: [
 { type: "p", text: "A report on one person lists each feature as its **deviation from the norm for age**. Results come as **tables**, with significant values highlighted, or as **color maps** of the head." },
 { type: "table", caption: "Measure sets in a neurometric report", head: ["Measure", "What it describes"], rows: [
  ["Absolute power (microvolts squared)", "Amount of power in each band and in the **total** spectrum"],
  ["Relative power (percent)", "Each band's **share** of the total"],
  ["Mean frequency", "The point that **splits a band's power in half**"],
  ["Coherence, phase, asymmetry", "**Connectivity** for electrode pairs within and between hemispheres"],
  ["Complexity: entropy, fractal dimension and others", "Disruption of **neural networks**"]
 ], note: "Power measures are computed for the 19 monopolar derivations. Bipolar pairs within each hemisphere are analyzed too. Here alpha is treated as one band, 7.5 to 12.5 Hz." },
 { type: "list", title: "What a change may reflect", items: [
  "**Power**: **brain edema**, or shifts in neurochemistry, glucose metabolism or oxygen flow, among other causes.",
  "**Connectivity**: disrupted **neuronal transmission** between regions.",
  "**Complexity**: **disorganized networks**. These are nonlinear measures that go beyond frequency analysis."
 ]},
 { type: "h", text: "Reading the color maps" },
 { type: "p", text: "Maps are drawn **nose up, with the left hemisphere on the left**. Color stands for a Z value, and each Z value has a known probability. **Z of plus or minus 1.96 means P below .05**." },
 { type: "table", caption: "Color code used in the group maps (Figure 7.7-4)", head: ["Color", "Meaning"], rows: [
  ["**Black**", "No departure from the age norm"],
  ["**Red, orange, yellow**", "Significant **excess**"],
  ["**Blue to light green**", "Significant **deficit**"]
 ]},
 { type: "p", text: "For a **group average** map, take the Z value that the color stands for and multiply it by the **square root of the number of people**. This estimates significance for the group." },
 { type: "table", caption: "Groups shown in the maps (Figure 7.7-4)", head: ["Group", "Number", "Point to notice"], rows: [
  ["Healthy people not used to build the norms", "181", "Maps are **dark**: no deviation"],
  ["Unipolar depression", "89", "Tested while depressed"],
  ["Bipolar depression", "38", "Tested while depressed"],
  ["Chronic schizophrenia, off medication over 3 months", "26", "Looks similar to the medicated group"],
  ["Chronic schizophrenia, on medication", "93", "Looks similar to the unmedicated group"],
  ["OCD, later SSRI **responders**", "37", "Recorded **drug free**, before treatment"],
  ["OCD, later SSRI **nonresponders**", "18", "Recorded drug free, before treatment"],
  ["Mild cognitive impairment, GDS stage 3", "64", "**Milder** abnormality than Alzheimer disease"],
  ["Alzheimer disease, GDS stages 4 to 6", "108", "**Greater** abnormality in theta, beta and mean frequency"],
  ["Children with ADHD", "100", "Shows both excesses and deficits"]
 ]},
 { type: "h", text: "Connectivity and complexity in practice" },
 { type: "list", items: [
  "Connectivity measures are increasingly used to describe **mild traumatic brain injury**, concussion, postconcussive syndrome, **PTSD**, autism and Alzheimer disease.",
  "One example is a **64-year-old with early cognitive decline**. A **theta coherence** map codes each electrode pair as too low (**hypocoherent**) or too high (**hypercoherent**) (Figure 7.7-5).",
  "Complexity measures, including chaos-based measures, entropy and mutual information, have been especially useful in **anesthesia**, **traumatic brain injury** and PTSD."
 ]},
 { type: "callout", kind: "exam", title: "Map reading in one line", text: "**Black is normal, hot is excess, cool is deficit.** Z of plus or minus 1.96 marks P below .05." },
 { type: "callout", kind: "pearl", title: "A graded change", text: "From **mild cognitive impairment to Alzheimer disease** the abnormality grows, most clearly in relative **theta**, relative **beta** and **mean frequency** of the whole spectrum." },
 { type: "callout", kind: "caution", title: "Group maps are not patient maps", text: "An average of 100 people can be highly significant while the hue looks modest. Do not read one patient's map as if the **square root of N** rule applied." }
]},
{ id: "s0707a-a6", title: "How the brain generates and regulates EEG rhythms", blocks: [
 { type: "p", text: "EEG rhythms come from loops linking the **thalamus**, **cortex**, **brainstem** and **limbic system**, as drawn in Figure 7.7-6. Alpha is the starting point. Inhibition slows it toward theta, and arousal speeds it toward beta." },
 { type: "table", caption: "Rhythms and their proposed sources", wide: true, head: ["Rhythm", "Frequency", "Source", "Linked to"], rows: [
  ["Delta", "0.5 to 3.5 Hz", "**Cortical** neurons", "**Deafferentation**, ischemia, raised intracranial pressure"],
  ["Theta", "About 3.5 to 7.5 Hz", "**Slowed thalamic pacemakers**; also limbic outflow through thalamus and cingulate", "Inhibition of the pacemakers; **memory retrieval**"],
  ["Alpha", "About 7.5 to 12.5 Hz", "**Thalamic pacemaker** neurons", "The intrinsic resting rhythm"],
  ["Beta", "12.5 to 25 Hz", "**Thalamocortical and corticocortical** exchange", "Information processing and consciousness"],
  ["Gamma", "30 to 50 Hz", "Thalamocortical and corticocortical exchange", "Information processing and consciousness; **rides on theta** in memory retrieval"]
 ]},
 { type: "steps", title: "Slowing: alpha to theta", items: [
  ["Cortex", "Signals the **nucleus reticularis**, a shell that wraps much of the thalamus."],
  ["Nucleus reticularis", "Releases **GABA** onto the thalamic pacemakers."],
  ["Pacemaker neurons", "Become **hyperpolarized** and fire more slowly."],
  ["EEG", "Frequency can drop to 5 or 6 Hz, which counts as **theta**."]
 ]},
 { type: "steps", title: "Speeding: arousal to beta", items: [
  ["Arousing input", "Arrives at the **midbrain reticular formation** and the specific sensory **thalamocortical relay** nuclei."],
  ["Ascending reticular activating system", "Sends **cholinergic** output to the nonspecific (diffuse projection) thalamic nuclei and to the nucleus reticularis."],
  ["GABA effect", "Is **opposed**, so the brake comes off."],
  ["Pacemaker neurons", "**Depolarize** and speed up, even to 12 to 15 Hz, usually called **beta**."],
  ["Result", "Relay gates change their excitability, which can help to **focus attention**."]
 ]},
 { type: "table", caption: "The two controls on the thalamic pacemaker", head: ["Feature", "Brake", "Accelerator"], rows: [
  ["Driven by", "**Cortex**, through the nucleus reticularis", "**Arousal**, through the reticular activating system"],
  ["Transmitter", "**GABA**", "**Acetylcholine**"],
  ["Effect on the membrane", "**Hyperpolarizes**", "**Depolarizes**"],
  ["EEG shift", "Alpha down to **theta**", "Up to **beta**"]
 ]},
 { type: "h", text: "Striatal and limbic rhythms" },
 { type: "defs", title: "Other contributors", items: [
  ["Dorsal striatum", "Takes part in **sensorimotor integration**."],
  ["Ventral striatum and amygdala", "Carry **emotional state and affect**."],
  ["Limbic system", "Works with these regions to **store and retrieve memories**."],
  ["Medialis dorsalis nucleus and cingulate cortices", "The **exit route**. Theta leaves through this thalamic nucleus and the anterior and posterior cingulate."],
  ["Theta with phase-locked gamma", "Slow theta waves carry fast gamma. This is taken to reflect **memory retrieval through the hippocampus**."]
 ]},
 { type: "callout", kind: "exam", title: "Where alpha comes from", text: "Alpha is set by **pacemaker neurons in the thalamus**, which synchronize neurons across the neocortex. **Delta** comes from the **cortex**." },
 { type: "callout", kind: "pearl", title: "Slow waves and the medical differential", text: "Excess delta often reflects **deafferentation, ischemia or raised intracranial pressure**. Think of a structural or medical cause when it appears." },
 { type: "callout", kind: "caution", title: "Delta can be hidden", text: "Certain **medicines** and **substance use** can lower delta. Record what the patient has taken before you call a low value reassuring. Several of the roles given to regions in this model remain **hypothetical**." }
]}
]
})
