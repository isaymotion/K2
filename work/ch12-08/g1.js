({
  title: "fMRI Methods, Confounds and Cognition",
  sections: [
    { id: "s1208-a1", title: "Why fMRI, and How Perfusion Imaging Differs", blocks: [
      { type: "p", text: "Functional imaging watches the brain while a person thinks, feels or rests. In schizophrenia it lets researchers break a complex mental process into parts and ask which **brain circuit** behaves abnormally. The aim is to connect symptoms and behavior with brain function, and then with **genomics**. Adding a **drug probe** to imaging can also join laboratory neuroscience to clinical work and may point toward treatment." },
      { type: "p", text: "Two uses of **functional magnetic resonance imaging (fMRI)** have grown most: mapping **activation** during tasks, and mapping **resting-state connectivity**." },
      { type: "h", text: "fMRI compared with PET" },
      { type: "table", caption: "Strengths and limits of fMRI, set against positron emission tomography (PET)", head: ["Strengths of fMRI", "Limits of fMRI"], rows: [
        ["Finer **spatial** detail", "Loud **gradient noise** in the scanner"],
        ["Finer **temporal** detail", "Hard to show stimuli or run tasks inside the **bore**"],
        ["Noninvasive, with **no ionizing radiation**", "**Claustrophobia**"],
        ["Lines up directly with **anatomical** images", "Low **signal-to-noise ratio** for most methods"],
        ["Easier to **repeat**, and cheaper", "Most methods give **no physiologic units**"]
      ], note: "MRI-compatible equipment, such as a fiber-optic response pad, overcomes many of the limits (see Figure 12.8-1)." },
      { type: "p", text: "Cost, benefit and access have split the work between the two tools. In schizophrenia, most PET studies now look at **receptor function**, while studies linking brain and behavior use **fMRI**." },
      { type: "h", text: "Arterial spin labeling" },
      { type: "p", text: "Two fMRI methods are used most. One is **BOLD** imaging, short for **blood oxygenation level-dependent**. The other is **arterial spin labeling (ASL)**. ASL measures **perfusion**. It uses the patient's own arterial water as the tracer, so nothing is injected." },
      { type: "steps", title: "How ASL measures blood flow", items: [
        ["Label", "Water in the feeding arteries is **magnetically tagged**"],
        ["Deliver", "**Arterial flow** carries the tagged spins into brain tissue"],
        ["Decay", "The tag fades at the **T1 relaxation rate**"],
        ["Compare", "Images **with and without** labeling are compared to work out perfusion"]
      ] },
      { type: "table", caption: "BOLD and ASL side by side", head: ["Feature", "BOLD", "ASL"], rows: [
        ["What is measured", "Signal shifts due to **deoxyhemoglobin**", "**Perfusion** of brain tissue"],
        ["Units", "Percentage **signal change**", "**mL/100 g/min**"],
        ["Motion", "May be **more** sensitive", "May be **less** sensitive"]
      ], note: "ASL resembles the steady-state methods used in PET. Figure 12.8-4 shows an ASL flow map from a healthy person." },
      { type: "p", text: "Because ASL reads flow in the **parenchyma** itself, it is better localized than methods that rely on an **intravascular tracer**, which mostly pick up effects of **venous outflow**." },
      { type: "callout", kind: "exam", title: "The quantitative one", text: "**ASL** gives cerebral blood flow in real units, **mL/100 g/min**. Most other fMRI methods give only relative change." },
      { type: "callout", kind: "pearl", title: "Match the tool to the question", text: "A question about **receptors** points to **PET**. A question about which regions work during a **task** points to **fMRI**." },
      { type: "callout", kind: "caution", title: "Prepare the patient", text: "fMRI has no radiation, but it is **loud and confined**. Ask about **claustrophobia** before a patient agrees to a research scan." }
    ] },

    { id: "s1208-a2", title: "The BOLD Signal, Block and Event-Related Designs", blocks: [
      { type: "p", text: "BOLD imaging uses blood as its own marker. **Deoxyhemoglobin** disturbs the local magnetic field and **lowers** the signal on susceptibility-sensitive sequences, such as **echoplanar** or routine gradient echo." },
      { type: "steps", title: "From task to brighter image", items: [
        ["Task begins", "A brain region becomes active"],
        ["Flow rises", "Regional **blood flow** increases more than **oxygen use** does, as PET measurements show"],
        ["Deoxyhemoglobin falls", "Its local amount **drops**, so there is less signal loss"],
        ["Signal rises", "The region looks **brighter**, usually over **3 to 8 seconds**"]
      ] },
      { type: "table", caption: "Size of the BOLD signal change", head: ["Setting", "Reported change"], rows: [
        ["Typical response", "1% to 25% of regional image intensity"],
        ["**1.5 T** scanner", "About 0.25% to 5%"],
        ["**3 T** and **7 T** scanners", "Changes above 25% have been seen"]
      ], note: "The effect depends on field strength, so stronger magnets record larger changes." },
      { type: "p", text: "Newer ultrafast imaging, above all **multiband parallel acquisition**, can follow the signal over time and still cover many slices in a reasonable scan time." },
      { type: "h", text: "Two ways to arrange the stimuli" },
      { type: "table", caption: "Block and event-related designs", wide: true, head: ["Feature", "Block design", "Event-related design"], rows: [
        ["Layout", "Trials of one condition run **together**", "Stimulus types are **mixed**"],
        ["Signal used", "Summed over **20 seconds to minutes**", "Response **time-locked** to each stimulus"],
        ["Question", "Which regions serve this **task**?", "Which regions respond to this **stimulus**?"],
        ["Errors", "Mixed in with correct trials", "**Correct and incorrect** trials can be separated"]
      ], note: "**Hybrid designs** space the stimuli so that one study can be analyzed both ways." },
      { type: "h", text: "Worked example: naming facial emotions" },
      { type: "p", text: "In one study, **17 healthy people** saw a stream of faces broken up by a control stimulus. The faces stayed the same, but the instruction changed by block: press for **happy, sad, anger or fear**. Comparing all face trials with the control stimulus shows the regions used to **identify emotion**. Comparing blocks with each other shows what is particular to one **target emotion** (see Figure 12.8-2)." },
      { type: "list", title: "What each analysis found in healthy people", items: [
        "**Block analysis**: a circuit with **sensory, limbic and evaluative** parts",
        "**Event-related analysis**: more **limbic** activation when **fearful and angry** faces were named correctly (see Figure 12.8-3)"
      ] },
      { type: "callout", kind: "exam", title: "Less deoxyhemoglobin, more signal", text: "Active tissue gets brighter on BOLD because **blood flow rises more than oxygen use**, so local **deoxyhemoglobin falls**." },
      { type: "callout", kind: "pearl", title: "Two questions, one task", text: "A block design asks what the brain does while **searching** for fear. An event-related design asks what it does **each time a fearful face appears**." },
      { type: "callout", kind: "caution", title: "BOLD is a relative measure", text: "BOLD tracks a **blood oxygen effect** and gives **relative change**, not an absolute amount of brain activity. When you read a report, check the **field strength** before comparing signal sizes across studies." }
    ] },

    { id: "s1208-a3", title: "Processing and Statistics", blocks: [
      { type: "p", text: "Raw fMRI data need cleaning, alignment and statistics before any map can be drawn. These methods have become more **standardized**." },
      { type: "steps", title: "Preparing the images", items: [
        ["Clean", "Correct for **motion**, apply a **high-pass filter**, **smooth** the images and scale them"],
        ["Check motion", "Review the **translational motion** values to rule out excessive movement"],
        ["Strip", "Remove areas that are **not brain**"],
        ["Coregister", "Line up functional images with the person's own **structural** scan"],
        ["Normalize", "Work out the move into a **standard anatomical space**, then apply it to the statistical maps made in the person's own space"]
      ] },
      { type: "p", text: "A more advanced form of **spatial normalization** borrows **high-dimensional deformations** from the anatomical images. It lines people up more accurately and may make activation easier to detect. It also lets **brain volume** and activity be correlated **voxel by voxel**, since both image types go through the same transformation." },
      { type: "h", text: "Two levels of statistics" },
      { type: "table", caption: "Subject-level and group-level analysis", head: ["Level", "What is done"], rows: [
        ["**Subject-level time series**", "Each condition is fitted to a **canonical hemodynamic response**, sometimes with its **temporal derivative**. **Linear contrasts** give a map for each person"],
        ["**Group-level random effects**", "Maps are compared **within and between groups**. Thresholds use cluster **extent (k)** and **peak height (u)**"]
      ] },
      { type: "p", text: "A common threshold pairs an **uncorrected** P of .005 for height with a **cluster** P of .05 or less. Under **Gaussian field** theory this gives a corrected probability of P < .05 (see the update)." },
      { type: "h", text: "Beyond the whole-brain map" },
      { type: "defs", title: "Other ways to read the data", items: [
        ["Region-of-interest analysis", "Unlike a **whole-brain** search, it takes the **percentage signal change** from chosen nodes of a **hypothesized network**"],
        ["Lagged stimulus indicators", "Mark the stimulus type for each scan, so no assumed response shape is **needed**"],
        ["Beta (β) parameters", "Regression coefficients that estimate the response at each time point, from stimulus onset to **16 seconds** after it"],
        ["Pattern analysis and classification", "**High-dimensional** methods that pick up structural and functional patterns **spread across** the brain"]
      ] },
      { type: "p", text: "Pattern methods fill a real gap. Testing one voxel or one region at a time **misses correlations** between measurements at **different locations**." },
      { type: "callout", kind: "exam", title: "Cluster results can mislead", text: "**Cluster-size** testing with a **lenient first threshold** can give many **false positives**. Voxel-by-voxel testing is safer (see the update)." },
      { type: "callout", kind: "pearl", title: "Read the threshold first", text: "Ask whether the P value is **corrected or uncorrected**, and what **cluster** rule was used. A colored map means little without these." },
      { type: "callout", kind: "caution", title: "Movement", text: "Motion correction does **not** end the matter. The **motion values** still need to be checked before the map is trusted." }
    ] },

    { id: "s1208-a4", title: "Connectivity and Graph Theory", blocks: [
      { type: "p", text: "Most fMRI studies ask which regions light up during a task. **Connectivity analysis** asks a different question: which regions **rise and fall together**? In patients, it can test whether a deficit goes with **weaker links** between regions. The result is a picture of **networks** spread across the brain, with a number for how strongly their parts interact." },
      { type: "defs", title: "Key terms", items: [
        ["Functional connectivity", "The **correlation over time** of neural activity in different brain regions"],
        ["Time series correlation", "Correlates regions **within one person** across the whole experiment"],
        ["Default mode", "The **resting** state in which this method has worked well; it also works across many cognitive and physiologic states"]
      ] },
      { type: "p", text: "Several approaches exist. Which one is **best has not been settled**." },
      { type: "h", text: "Graph theory" },
      { type: "p", text: "Graph theory treats the brain as a set of points joined by lines. It can size up communication both **inside** a network and **between** networks." },
      { type: "table", caption: "Graph theory vocabulary", head: ["Term", "Meaning in brain imaging"], rows: [
        ["**Node (vertex)**", "A brain region that communicates with others"],
        ["**Edge**", "The link between two nodes, valued by **connection strength**"],
        ["**Edge value**", "Any measure of relatedness, such as **BOLD signals that fluctuate together**"],
        ["**Community structure**", "How nodes group together, including **modularity** and **cohesiveness**"]
      ] },
      { type: "list", title: "A node may be in step with", items: [
        "**Adjacent** nodes",
        "Nodes in the **homotopic** region, the matching area on the other side",
        "Nodes in an entirely **different** region"
      ] },
      { type: "list", title: "Networks that graph theory has helped to identify", items: [
        "**Default mode**",
        "**Salience**",
        "**Cognitive control**"
      ] },
      { type: "h", text: "What this offers schizophrenia research" },
      { type: "p", text: "Academic centers across the world have MR scanners, so the literature is large. Its converging results may supply **biomarkers** for studying psychosis as a **continuum** with several **dimensions**, rather than as one fixed category. These are research aims, and none of the measures here is offered as a test for one patient." },
      { type: "callout", kind: "exam", title: "Definition to know", text: "**Functional connectivity** is a **temporal correlation** of activity between regions. It is a statistical link, not proof of a direct wire between them." },
      { type: "callout", kind: "pearl", title: "Activation and connection are separate", text: "A region can activate during a task while its **links** with other regions are altered. One finding does not tell you the other." },
      { type: "callout", kind: "caution", title: "Potential biomarkers only", text: "Imaging results in schizophrenia are only **potential** biomarkers. They come from **group comparisons**." }
    ] },

    { id: "s1208-a5", title: "Clinical Confounds in Patient Studies", blocks: [
      { type: "p", text: "fMRI studies have found abnormal activity in schizophrenia across many areas: **movement, attention, working memory, emotion processing** and **word fluency**, as well as effects of **medication**. They suggest that poor performance and abnormal activation are **linked**. Newer work also looks at people **early in psychosis** and at **other psychotic disorders**." },
      { type: "p", text: "Before accepting a finding, ask who was scanned. The problems below are **not unique** to imaging, but they shape what a result means and to whom it applies." },
      { type: "table", caption: "Clinical variables that can distort an fMRI result", wide: true, head: ["Variable", "Problem", "What helps"], rows: [
        ["**Sample size**", "Most samples are **small** and lack power for clinical questions", "A **large** patient sample"],
        ["**Age**", "Controls are often **undergraduates**; patients are likely to be **older**", "Controls balanced on **sociodemographic** factors"],
        ["**Gender**", "Men have an **earlier onset**, with worse **premorbid functioning** and outcome", "Enough men and women to study the effect"],
        ["**Diagnostic mix**", "Some **subcategories** may be poorly represented", "Describe the sample clearly"],
        ["**Medication**", "Drugs act on the brain, and their effect on BOLD is **unclear**", "**Document** treatment and test whether it explains the difference"],
        ["**Symptom severity**", "Men tend to have more prominent **negative symptoms**", "Adequate **power** to sort out the effect"]
      ] },
      { type: "h", text: "What a small sample can and cannot show" },
      { type: "list", items: [
        "In healthy people, it has enough power to detect a task effect",
        "With patients added, it may be **barely adequate** to show a patient-control difference",
        "It is **not informative** about links with clinical variables",
        "It is **not informative** for comparing patients with **another clinical group**"
      ] },
      { type: "h", text: "Medication" },
      { type: "p", text: "Most patients are on psychoactive drugs unless they are scanned at **first presentation**, when they may be **neuroleptic-naive** (never treated with antipsychotics). Outside a **controlled clinical trial**, there is no simple and ethical way to study or control for drug effects." },
      { type: "h", text: "Who is left out" },
      { type: "p", text: "How ill a patient is affects whether a scan is **feasible** at all. Leaving out **acutely ill** patients may mean that the results apply only to those who are **clinically stable** or have more **negative symptoms**." },
      { type: "callout", kind: "exam", title: "The undergraduate control", text: "Comparing middle-aged patients with college students mixes **age** with illness. The control group must be **sociodemographically balanced** with the patients." },
      { type: "callout", kind: "pearl", title: "Why first-episode samples matter", text: "People scanned at first presentation may be **neuroleptic-naive** and have had **little time ill**. This weakens two rival explanations, **drug effects** and **chronicity**." },
      { type: "callout", kind: "caution", title: "Do not stop treatment for a scan", text: "Drug effects are a real confound, but there is **no simple, ethically acceptable** fix outside a controlled trial. **Record** the medication and analyze its effect." }
    ] },

    { id: "s1208-a6", title: "The Performance Problem", blocks: [
      { type: "p", text: "Suppose patients do worse on a task and also show less activation. Did the circuit fail, or did they simply **do the task less well**? This question is critical and **often overlooked**." },
      { type: "p", text: "In healthy people the usual goal is to switch on one circuit. Performance is kept **near perfect** or treated as a **nuisance variable**. A hard task adds **individual differences** that weaken the effect. It may also recruit unrelated regions tied to **frustration, anxiety or motivation**. But when the goal is to study a **deficit**, a task that everyone passes hides the very thing of interest." },
      { type: "table", caption: "Ways to handle unequal performance", head: ["Approach", "Drawback"], rows: [
        ["Give patients an **easier version**, titrated to match difficulty", "The groups have then done **different tasks**"],
        ["Change **prescan training** to lift patients' performance", "Group differences may reflect **habituation**"],
        ["Use an **event-related** design and split correct from incorrect trials", "Helps only **to some extent**"]
      ] },
      { type: "steps", title: "A two-stage research plan", items: [
        ["Stage 1: easy task", "Patients and controls both perform **near perfection**. If patients still fail to activate a region, they are **not recruiting** the needed circuit"],
        ["Stage 2: harder task", "Scores now vary, so **activation can be correlated with performance** in both groups"]
      ] },
      { type: "h", text: "Example: naming emotions in schizophrenia" },
      { type: "p", text: "The same facial emotion task was given to patients and controls. The two analyses told different stories." },
      { type: "table", caption: "One task, two analyses (see Figures 12.8-5 and 12.8-6)", wide: true, head: ["Analysis", "Controls", "People with schizophrenia"], rows: [
        ["**Block**", "Activated the emotion circuit", "Activated the **same regions**, but **less**"],
        ["**Event-related, correct answers**", "Reference pattern", "**Similar** to controls"],
        ["**Event-related, angry and fearful faces**", "More limbic activation went with **correct** answers", "More limbic activation went with **incorrect** answers"]
      ], note: "In the block analysis, no region was significantly more active in patients than in controls after correction. The event-related maps show the amygdala response." },
      { type: "p", text: "So in patients, the limbic response to **threat** is not simply weak. It is tied to **getting the face wrong**." },
      { type: "callout", kind: "exam", title: "Limbic response to threat faces", text: "For **angry and fearful** faces, greater limbic activation goes with **correct** naming in controls and **incorrect** naming in people with schizophrenia." },
      { type: "callout", kind: "pearl", title: "Level the field", text: "An event-related design can compare **correct trials with correct trials**. That makes group differences easier to interpret when patients make more errors." },
      { type: "callout", kind: "caution", title: "Less activation is not one thing", text: "Reduced activation may reflect a **circuit problem**, a **harder task**, **poor performance** or **habituation**. Check how the study dealt with performance." }
    ] },

    { id: "s1208-a7", title: "Memory and Frontotemporal Connectivity", blocks: [
      { type: "p", text: "Cognitive deficits in schizophrenia are **diffuse**. **Executive functions**, **learning** and **memory** are hit relatively harder. The deficits have been tied to **frontotemporal systems**." },
      { type: "list", title: "Why these deficits count as core features", items: [
        "They are prominent at **first presentation**",
        "They improve only a **little** when symptoms do",
        "They are linked to **functional outcome**",
        "They can serve as **endophenotypes** or biomarkers, meaning **intermediate** traits that can be measured"
      ] },
      { type: "p", text: "Memory and executive tasks have shown abnormal activation in the **temporal lobe** (ventromedial and superior parts), the **prefrontal cortex** and **limbic** structures. These failures could partly be **downstream effects** of poor **sensory integration**." },
      { type: "h", text: "Learning and remembering words" },
      { type: "table", caption: "Activation in schizophrenia during memory tasks", head: ["Region", "Finding", "Consistency"], rows: [
        ["**Inferior prefrontal** cortex", "**Decreased**", "Most studies agree"],
        ["**Hippocampus** and **parahippocampal gyrus**", "**Decreased** in most studies, **increased** in others", "Less consistent; task difficulty may explain some of it"]
      ], note: "fMRI can examine **encoding** apart from **retrieval**. The frontotemporal abnormality appears during **learning**." },
      { type: "p", text: "Event-related studies also show weak **cognitive control** and **working memory**. **Hippocampal** dysfunction often comes together with **prefrontal** dysfunction, which suggests that the link between the two is disrupted." },
      { type: "p", text: "Part of the verbal memory problem is **inefficient organization**. When patients are given a **semantic strategy** while learning words, their later **recognition accuracy** becomes normal. This fits a widely held view: in schizophrenia, both brain and mental processes are poorly **integrated**." },
      { type: "h", text: "Evidence of a disturbed frontal-temporal link" },
      { type: "defs", items: [
        ["Earlier PET studies, healthy people", "Verbal tasks **activated** prefrontal areas and **deactivated** the superior temporal gyrus"],
        ["Earlier PET studies, schizophrenia", "**Less deactivation** of the superior temporal gyrus, and a **positive correlation** between the two regions"],
        ["fMRI studies", "**Left frontal** and **left temporal** areas change in opposite ways in word fluency, encoding and recognition"]
      ] },
      { type: "table", caption: "Prefrontal links with the temporal lobe during word encoding (see Figure 12.8-7)", wide: true, head: ["Prefrontal area", "Link in schizophrenia", "Relation to recognition accuracy", "Suggested meaning"], rows: [
        ["**Dorsolateral (DLPFC)**", "**Reduced**", "Stronger link, better accuracy in **controls only**", "Could underlie the **encoding deficit**"],
        ["**Ventrolateral (VLPFC)**", "**Increased**", "**None** in either group", "May be **ineffective compensation**"]
      ], note: "The temporal areas were the parahippocampus and the superior temporal gyrus." },
      { type: "callout", kind: "exam", title: "Dorsal down, ventral up", text: "During verbal encoding, temporal connectivity is **reduced with the DLPFC** and **increased with the VLPFC** in schizophrenia." },
      { type: "callout", kind: "pearl", title: "Give the patient a structure", text: "**Grouping words by meaning** at learning brought patients' recognition to normal. Organized information may be easier for a patient to keep." },
      { type: "callout", kind: "caution", title: "Hippocampal findings conflict", text: "Studies report **both lower and higher** hippocampal activation. Differences in **task difficulty** and handling of performance may contribute." }
    ] },

    { id: "s1208-a8", title: "Early Sensory Processing and Oddball Tasks", blocks: [
      { type: "p", text: "There are **fewer data** on the early steps of information processing. The pattern so far is that **simple** sensory responses look normal, while tasks that need **integration** look abnormal." },
      { type: "table", caption: "Studies of early information processing in schizophrenia", wide: true, head: ["Task", "Who was studied", "Finding"], rows: [
        ["**Flashing checkerboard** with a motor response", "Patients", "**Normal** activation in motor, supplementary motor, visual and somatosensory regions"],
        ["**Simultaneous sights and sounds** (block design)", "**Neuroleptic-naive** patients in a first episode", "**Reduced** activation in prefrontal cortex, parietal lobes and **right thalamus**"],
        ["**No-go** condition (inhibitory P300)", "Patients", "Reduced activation in prefrontal regions that regulate inhibition"],
        ["**Three-stimulus auditory oddball**", "Patients", "**Diffuse** cortical and subcortical **hypofunction** to targets and novel sounds"],
        ["Relevant and irrelevant stimuli", "People with **prodromal** symptoms", "**Smaller** frontal difference between the two"],
        ["**Visual oddball**", "Patients and healthy people", "Target and novelty circuits **underactive**, other circuits **overactive**"]
      ], note: "The regions underactive with combined sights and sounds are implicated in the **dorsal visual** pathway." },
      { type: "h", text: "The visual oddball study in detail" },
      { type: "p", text: "An oddball task hides rare **targets** and unexpected **novel** items in a run of common stimuli. Both groups showed separate patterns for targets and novels. Stronger activation of either system went with **faster responses**. In patients, the expected regions were less active while circuits for **elaborated processing** were more active (see Figure 12.8-8)." },
      { type: "table", caption: "Targets and novel stimuli in patients", wide: true, head: ["Stimulus", "Abnormal activation in", "Reduced evoked potential may reflect"], rows: [
        ["**Target**", "Regions for **ideational** and **visual association**", "Too little **top-down** activation of the target circuit"],
        ["**Novel distractor**", "**Sensory** and **frontal** areas for visual-spatial processing and working memory", "**Overprocessing** of **bottom-up** events"]
      ] },
      { type: "p", text: "The brain wave findings in **event-related potential** studies can therefore look alike for two different reasons. The response to targets may be small because **control from above** is weak. The response to distractors may be small because incoming events are **processed too much**." },
      { type: "p", text: "Abnormal activation was linked to **more severe symptoms**." },
      { type: "callout", kind: "exam", title: "Top-down and bottom-up", text: "**Targets**: insufficient **top-down** activation. **Novel distractors**: overprocessing of **bottom-up** events." },
      { type: "callout", kind: "pearl", title: "Distraction at the bedside", text: "A patient who is drawn to every noise yet misses your question may be showing this pattern: **too much processing of irrelevant events** and too little of relevant ones." },
      { type: "callout", kind: "caution", title: "Not all sensation is abnormal", text: "A plain **checkerboard** task gave **normal** activation. The abnormality was reported with **complex** input, mainly when senses had to be **combined**." }
    ] }
  ]
})
