({
  title: "Psychosis Biotypes",
  sections: [
    { id: "s1211-b1", title: "Why and How the Biotypes Were Built", blocks: [
      { type: "p", text: "Idiopathic psychosis is usually sorted by symptoms into three DSM diagnoses: schizophrenia, psychotic bipolar disorder, and schizoaffective disorder. Scientists in **B-SNIP** (Bipolar-Schizophrenia Network for Intermediate Phenotypes) came to doubt that these DSM labels mark separate biologic diseases. They proposed a different starting point: let **biomarkers**, not symptoms, draw the lines." },
      { type: "h", text: "The alternative hypothesis" },
      { type: "p", text: "B-SNIP proposed that the true disease entities are **orthogonal** to DSM categories. Orthogonal here means that the two systems cut the same patients along unrelated lines, so knowing one tells you little about the other. The proposal was seen as risky when it was first raised in **2015**." },
      { type: "list", title: "The reasoning behind it", items: [
        "In other fields of medicine, a clinical diagnosis by itself does not pick out diseases with distinct **causes**.",
        "Patients who look nearly the same at the bedside can be regrouped into **different diseases** once biomarkers are measured.",
        "Nothing suggests that idiopathic psychosis would be an **exception**.",
        "So the only clinical entry requirement should be that **psychosis is present**. The DSM subtype can be set aside."
      ] },
      { type: "callout", kind: "pearl", title: "Psychosis as fever", text: "**Fischer and Carpenter (2009)** compared psychosis in mental illness with **fever** in infection. Each tells you that something is wrong. Neither tells you which disease is causing it." },
      { type: "h", text: "How the groups were formed" },
      { type: "steps", title: "From biomarkers to Biotypes", items: [
        ["Start with the biofactors", "**Nine biofactors** summarize the cognitive, eye movement, and EEG measures in the biomarker panel."],
        ["Keep psychosis cases only", "Healthy people are **left out** of the grouping step. The biofactors already separate psychosis from health, so the open question is how cases differ from one another."],
        ["Cluster the cases", "**K-means clustering**, a form of numerical taxonomy, builds groups around centroids. A centroid is the center of mass of a group in nine-biofactor space. Each case sits as near as possible to its own centroid."],
        ["Choose the number of groups", "A quantitative test showed that **three** subgroups best captured the variance."],
        ["Repeat in a second sample", "Clustering was run **separately** in the B-SNIP1 sample and the replication sample."],
        ["Assign and name", "Every person joins one subgroup according to biofactor scores. The subgroups are called **Biotypes**, short for biologically distinctive types."]
      ] },
      { type: "h", text: "What the grouping showed" },
      { type: "table", caption: "Same subjects, two ways of grouping (see Figure 12.11-2)", head: ["Question", "Grouped by DSM diagnosis", "Grouped by Biotype"], rows: [
        ["Do all nine biofactors separate the groups?", "No", "**Yes**, every one contributes"],
        ["Is the pattern reproducible?", "Yes", "**Yes**, B-SNIP1 and replication patterns are very alike"],
        ["Correlation between the two samples", "r = .97", "r = .95"],
        ["Kind of pattern", "Mostly a severity gradient", "A **specific profile** for each group"]
      ] },
      { type: "callout", kind: "exam", title: "Method in one line", text: "Biotypes come from **k-means clustering** of **nine biofactors** in **psychosis cases only**, which gave **three** groups." },
      { type: "callout", kind: "caution", title: "Separation is partly built in", text: "Clustering is designed to make groups that are uniform inside and different from each other. Finding that biofactors separate the Biotypes is therefore **partly expected**. Stronger support comes from **replication** and from laboratory measures that were **not used** to create the groups." },
      { type: "callout", kind: "pearl", title: "A lesson about samples", text: "The measures were chosen because earlier studies linked them to DSM diagnoses, yet many separated DSM groups poorly here. Conclusions drawn from **small, unrepresentative samples** can mislead. **Large and representative** samples are needed." }
    ] },
    { id: "s1211-b2", title: "The Three Biotype Profiles", blocks: [
      { type: "p", text: "Each Biotype has its own laboratory pattern. Put simply, **Biotype-1** responds too little, **Biotype-2** is overactive and poorly inhibited, and **Biotype-3** looks close to healthy. Biotype-1 and Biotype-2 share one major problem: a **general cognitive deficit** on the **BACS** (Brief Assessment of Cognition in Schizophrenia)." },
      { type: "table", wide: true, caption: "Biofactor profiles of the three Biotypes (see Figure 12.11-2B)", head: ["Measure", "Biotype-1", "Biotype-2", "Biotype-3"], rows: [
        ["General cognition (BACS)", "**Impaired**", "**Impaired**", "Modest deviation"],
        ["Inhibitory control (antisaccade and Stop Signal Task, SST)", "Not its defining problem", "**Most deviant**", "Like healthy people"],
        ["Saccade response speed", "**Slowed**", "Not a defining feature", "Like healthy people"],
        ["N100 and P300 responses", "**Low**", "Not a defining feature", "Like healthy people"],
        ["P200 response", "Not a defining feature", "**Accentuated**", "Modest deviation"],
        ["Ongoing EEG neural activity", "**Low**", "**Excessive**", "Like healthy people"],
        ["Second paired stimulus response (PS S2)", "**Low amplitude**", "Not a defining feature", "Modestly larger"]
      ], note: "PS S2 is the brain response to the repeated sound in the paired-stimuli test. ERP means event-related potential." },
      { type: "h", text: "What each pattern means" },
      { type: "defs", items: [
        ["Biotype-1: deficient neural activity", "Low **N100** and **P300** point to trouble detecting which stimuli are **salient**. Background EEG activity is low, repeated sounds evoke small responses, and eye movements start late. This picture fits the cognitive and physiologic failure long thought to mark **chronic unremitting psychosis**."],
        ["Biotype-2: excess activity and poor inhibition", "The **antisaccade** and **SST** tasks ask a person to hold back an action, and this group deviates most on them. EEG activity is high but **not clearly tied** to registering a stimulus. The **P200** is accentuated as well. Too much neural activity and trouble stopping behavior describe the group."],
        ["Biotype-3: near-normal physiology", "Cognition and P200 deviate only **modestly**, and responses to repeated sounds are slightly large. Otherwise the biofactors resemble those of healthy people. Of the three groups, this one functions **best socially** and has the **mildest symptoms**."]
      ] },
      { type: "callout", kind: "exam", title: "Tell Biotype-1 from Biotype-2", text: "Poor BACS scores do **not** separate them. Ongoing EEG activity does: **low in Biotype-1**, **high in Biotype-2**. Failed inhibition on antisaccade and SST also points to **Biotype-2**." },
      { type: "h", text: "How solid are the profiles?" },
      { type: "p", text: "The group patterns **cross-validate**, show promising **construct validity**, and predict results on laboratory measures that played no part in building them. This is an encouraging start, not a finished classification." },
      { type: "case", title: "The anatomy professor: which Biotype?", text: "The anatomy professor with late-onset, unremitting psychosis still reasons at a high level. His team wonders which Biotype he would belong to.", point: "His **chronic course** might suggest Biotype-1, but his **preserved cognition** argues firmly against that physiology. Under an hour of laboratory testing could show where he falls in biofactor space. Whether this would improve his treatment choice or outcome prediction is still an **open question**." },
      { type: "callout", kind: "pearl", title: "One treatment may not fit all", text: "An underactive brain and an overactive, disinhibited one are very different targets. It seems **unlikely** that the same treatment would correct the core problem in every Biotype." },
      { type: "callout", kind: "caution", title: "Near-normal is not illness-free", text: "Biotype-3 cases **do have psychosis**. Their tests look close to healthy and their symptoms are the mildest of the three groups, but all Biotypes were formed from people with a psychotic illness." }
    ] },
    { id: "s1211-b3", title: "Two Dimensions and Clinical Features", blocks: [
      { type: "p", text: "When all biofactors are analyzed together, DSM psychosis groups spread along **one** dimension of severity. Biotypes need **two** dimensions. This matters because two dimensions can show differences in the type of problem, not only in its amount." },
      { type: "table", caption: "The two laboratory dimensions (see Figure 12.11-3B)", head: ["Feature", "Neural response magnitude", "Neural disinhibition"], rows: [
        ["Position on the plot", "Horizontal axis", "Vertical axis"],
        ["Main contributors", "BACS, N100, **P300**, ongoing activity", "**Antisaccade**, SST, P200, ongoing activity"],
        ["Biotype it captures", "**Biotype-1**", "**Biotype-2**"],
        ["What it shows", "Too little neural activation", "Neural overactivity and failed motor inhibition"]
      ], note: "Ongoing neural activity contributes to both dimensions. The first is also called neural magnitude response." },
      { type: "table", caption: "Distance between groups in the two-dimensional space", head: ["Comparison", "Separation in standard deviations"], rows: [
        ["Biotype-1 and Biotype-2", "**2.07**"],
        ["Biotype-1 and Biotype-3", "**2.43**"],
        ["Biotype-2 and Biotype-3", "**2.64**"],
        ["Biotype-3 and healthy people", "**No significant difference**"]
      ], note: "B-SNIP1 and replication samples were pooled: 540 Biotype-1, 430 Biotype-2, 458 Biotype-3, and 472 healthy people." },
      { type: "h", text: "Symptoms that track the Biotypes" },
      { type: "p", text: "The same approach was applied to symptoms. Two clinical dimensions separated the Biotypes best." },
      { type: "table", caption: "The two clinical dimensions (see Figure 12.11-4)", head: ["Feature", "Cognitive deficit psychosis", "Neuro-affective dysregulation"], rows: [
        ["Top five features", "Occupational deficit, prosocial deficit, recreation deficit, conceptual disorganization, **blunted affect**", "**Anxiety**, disorientation, uncooperativeness, stereotyped thinking, mannerisms and posturing"],
        ["Pattern", "**Biotype-1** worst, **Biotype-3** best", "**Biotype-2** stands apart from the other two"]
      ], note: "The occupational and social deficit scores come from the Birchwood scales." },
      { type: "callout", kind: "exam", title: "Not the positive symptoms", text: "**Hallucinations and delusions** do little to separate Biotypes. They do help separate DSM diagnoses. Like fever, headache, or fatigue, they may be poor guides to the **differential diagnosis**." },
      { type: "callout", kind: "pearl", title: "Symptoms that match the biology", text: "Biotype-2 has excess neural activity and weak motor inhibition. Its clinical picture also suggests **dysregulation**. Working **from the bottom up**, from biology to symptoms, may reveal signs typical of each type. DSM framers worked **from the top down**. A related approach shows promise in **22q11 deletion syndrome**." },
      { type: "h", text: "Overlap with DSM diagnoses" },
      { type: "table", caption: "Which DSM diagnoses stand out in each Biotype?", head: ["Biotype", "Diagnoses highlighted", "Percentages given"], rows: [
        ["Biotype-1", "Schizophrenia and **schizoaffective disorder**", "40.7% and 42.3%"],
        ["Biotype-2", "More **schizophrenia**, less bipolar disorder", "36.9% and 21.8%"],
        ["Biotype-3", "Disproportionately **bipolar disorder**", "48.6%"]
      ], note: "The direction of these percentages is unclear: each could be a share of the Biotype or a share of the diagnosis. Learn the pattern, not the figures." },
      { type: "callout", kind: "caution", title: "Do not translate one system into the other", text: "**Every DSM psychosis diagnosis appears in every Biotype.** A patient with schizophrenia can be in Biotype-3, and a patient with psychotic bipolar disorder can be in Biotype-1. The diagnosis does not reveal the Biotype." }
    ] },
    { id: "s1211-b4", title: "Differences in Kind, Limits, and Care", blocks: [
      { type: "p", text: "Do psychosis syndromes differ in **kind** or only in **degree**? For DSM diagnoses, B-SNIP finds mainly differences in degree: **clinical symptoms alone** do not capture biologic reality. Biotypes offer early evidence that biologically distinct subtypes can be found when DSM categories are set aside." },
      { type: "h", text: "Symptom or disease?" },
      { type: "p", text: "Positive symptoms may signal that a disease is present without being the disease. Psychiatry may sometimes mistake the **signal** for the **process** behind it. This does not make symptoms unimportant." },
      { type: "table", caption: "The fever comparison", head: ["Question", "Fever", "Positive psychotic symptoms"], rows: [
        ["What does it signal?", "An underlying illness", "An underlying **disease process**"],
        ["Should it be relieved?", "Yes, with antipyretics", "Yes, with **palliative** symptom treatment"],
        ["Does it name the cause?", "No", "**No**"]
      ] },
      { type: "callout", kind: "caution", title: "Still treat the symptoms", text: "Calling psychosis a sign, like fever, is **not** a reason to withhold care. Distressing positive symptoms still need **relief** while the search for causes goes on." },
      { type: "h", text: "The debate over classification" },
      { type: "defs", items: [
        ["Critics of the descriptive approach", "**Carpenter, Casey, Hyman, Insel, and Jablensky** object to the field's dependence on clinical description. They argue that it slows the discovery of **causal mechanisms** in distinct diseases, and so slows the treatments that could follow."],
        ["The usual objection", "There are **too few biologic data** to support a new classification. B-SNIP accepts this as a fair concern."],
        ["The reply: circularity", "Biologic measures have been judged by how well they match **DSM-type definitions**. If those definitions do not line up with biology, a useful marker will look useless and distinct subtypes will stay hidden."],
        ["What B-SNIP adds", "**Proof of concept** that distinct subtypes can be identified when DSM-type psychosis diagnoses are not used as the standard."]
      ] },
      { type: "callout", kind: "exam", title: "The circularity problem", text: "Using DSM diagnosis as the **gold standard** limits what biomarkers can show. When the standard does not match the biology, the test of the marker is **flawed from the start**." },
      { type: "h", text: "Limits of the Biotypes" },
      { type: "list", items: [
        "The subtypes depend on **which biomarkers** were used to find them.",
        "Their course **over time** is uncertain.",
        "The true number of physiologic classes is probably **more than three**.",
        "Several external measures support them, but validation must extend to **pharmacologic profiles** and **molecular foundations**.",
        "B-SNIP is running **clinical trials** that aim specific treatments at specific neurobiologic deviations.",
        "Whether this or any other neuroscience approach helps psychiatric care in practice (**clinical utility**) is **still unknown**."
      ] },
      { type: "callout", kind: "pearl", title: "Laboratory tests do not replace listening", text: "Even if laboratory testing becomes **central to psychiatry**, patients still need staff who hear and understand their troubles. The aim is a better **standard of care**, not less humanity. At the least, the DSM approach should be **tested against alternatives** to see whether it is better." }
    ] }
  ]
})
