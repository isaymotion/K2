({
  title: "White Matter on Diffusion MRI, and Where Imaging Goes Next",
  sections: [
    { id: "s1207-c1", title: "Why White Matter, and What Diffusion MRI Measures", blocks: [
      { type: "p", text: "Interest in white matter in schizophrenia has grown since the **early 2000s**. **Diffusion MRI (dMRI)** made this possible. It shows the major axon connections of the living brain and puts numbers on them. It is the **leading method** for studying white matter structure in living people." },
      { type: "defs", title: "Four reasons to suspect white matter", items: [
        ["Gray matter pattern", "The number and layout of gray matter changes fit a problem of **connectivity**, both inside regions and between them."],
        ["Better tools", "Imaging methods aimed at **white matter** became available, dMRI above all."],
        ["Timing", "Psychosis tends to begin in **early adulthood**. Most white matter tracts mature quickly in that same window, while **gray matter** matures earlier."],
        ["Cells and genes", "Neuropathology and genetic studies point to **oligodendrocytes**. These cells make **myelin**, protect axons and help brain areas communicate."]
      ] },
      { type: "p", text: "These lines of evidence justify more research. They do not settle how much white matter changes contribute to the illness." },
      { type: "h", text: "From dMRI to DTI" },
      { type: "steps", title: "How the method entered schizophrenia research", items: [
        ["Early 1980s", "**dMRI** is introduced."],
        ["1994", "**Diffusion tensor imaging (DTI)** arrives as the first fully quantitative way to estimate white matter microstructure."],
        ["First schizophrenia studies", "Whole-brain DTI in small samples of **20 or fewer** people. Even so, **lower FA** appears in several regions."],
        ["Last 20 years", "The number of studies rises sharply, and many datasets are shared **publicly** for collaborative big data work."],
        ["Pooled analyses", "New methods combine data across sites and give far more **statistical power** than single-site studies."]
      ] },
      { type: "h", text: "Reading the DTI measures" },
      { type: "table", caption: "DTI indices and their direction in the large pooled comparison of schizophrenia with controls", head: ["Index", "Full name", "Finding in schizophrenia"], rows: [
        ["**FA**", "Fractional anisotropy, the main DTI measure", "**Lower**, with the largest effects of any index"],
        ["**MD**", "Mean diffusivity", "**Higher**, smaller effect than FA"],
        ["**RD**", "Radial diffusivity", "**Higher**, smaller effect than FA"],
        ["**AD**", "Axial diffusivity", "Smaller effect than FA"]
      ] },
      { type: "list", title: "Tissue features that can change FA", items: [
        "**Myelin** thickness",
        "**Number** of axons",
        "**Density** of axons",
        "**Coherence** of the fibers",
        "Water content **outside the cells**"
      ] },
      { type: "callout", kind: "exam", title: "FA is sensitive, not specific", text: "Low **FA** is the classic DTI finding in schizophrenia. FA responds to **several** microscopic features at once, so it cannot name the cause by itself." },
      { type: "callout", kind: "pearl", title: "Timing links the two", text: "White matter is still maturing at the age when psychosis usually begins. This overlap is one reason researchers look for a **developmental** problem in the tracts." },
      { type: "callout", kind: "caution", title: "Do not translate FA straight into myelin loss", text: "A report of reduced FA does **not** prove demyelination. Extra **extracellular water** or fewer axons could also lower the value." }
    ] },

    { id: "s1207-c2", title: "Pooled Diffusion Studies: ENIGMA and Harmonization", blocks: [
      { type: "p", text: "Two large projects anchor the field. One combined **results** from many sites. The other combined the **raw images** after removing scanner differences. Both found widespread low FA in schizophrenia." },
      { type: "table", caption: "Two ways of pooling diffusion data in schizophrenia", wide: true, head: ["Study", "Approach", "Sample", "Main result"], rows: [
        ["**Kelly** and colleagues, ENIGMA Consortium (2018)", "**Meta-analysis** across **29** international sites", "**1,963** patients and **2,359** controls", "FA lower in **20 of 25** regions"],
        ["**Cetin-Karayumak** and coauthors", "**Harmonization** of the diffusion signal, then one joint analysis", "**600** patients and **492** controls, aged **14 to 65**", "Whole-brain FA lower at **every age**, with tract-specific patterns"]
      ] },
      { type: "h", text: "ENIGMA results" },
      { type: "list", items: [
        "Average **whole-brain FA** had the largest effect: Cohen's d = **-0.42**.",
        "The **anterior corona radiata** followed at d = **-0.40**.",
        "The **corpus callosum** was also at d = -0.40.",
        "**MD** and **RD** were significantly higher in schizophrenia, but FA gave bigger effects than any other index.",
        "No associations were found for two clinical variables, current medication dose and age of onset.",
        "The pattern agrees with smaller studies that showed broad FA loss plus key **frontal, temporal and commissural** tract changes."
      ] },
      { type: "h", text: "What harmonization does" },
      { type: "p", text: "No two scanners behave alike. Differences remain even with the same hardware, software and sequence. Adding site as a **covariate** does not fully remove them. Harmonization works on the **raw diffusion signal** and strips out effects of **site, scanner and sequence**. The images can then be studied as though one scanner had made them all." },
      { type: "h", text: "FA across the illness course" },
      { type: "list", items: [
        "The gap was widest in **more chronic** patients, at up to 7 percent.",
        "The gap was smaller early in the illness, with a minimum of 1.5 percent.",
        "FA peaked **earlier** in patients (at about 27 years) than in controls (about 33 years).",
        "Peak FA is a **putative** marker of white matter maturity."
      ] },
      { type: "table", caption: "Three tract patterns in the harmonized sample", head: ["Tract group", "Example", "Pattern", "Suggested process"], wide: true, rows: [
        ["**Limbic**", "**Cingulum bundle**", "Small to medium FA gap, **stable** at all ages", "**Neurodevelopmental** abnormality"],
        ["**Long-range association**", "**Superior longitudinal fasciculus**", "**Earlier peak**, plus moderate evidence of faster aging", "**Abnormal maturation** and accelerated aging"],
        ["**Commissural**", "**Corpus callosum**", "Marked decline **from illness onset**", "**Deterioration** after onset"]
      ] },
      { type: "callout", kind: "exam", title: "Match the tract to the pattern", text: "Limbic = **stable** gap. Association = **early peak**. Commissural = **decline from onset**." },
      { type: "callout", kind: "pearl", title: "Why age range matters", text: "Most studies recruit people at one stage of illness. Harmonized data span **14 to 65 years**, so the course of each tract can be modeled. The results suggest both **developmental** and **progressive** change." },
      { type: "callout", kind: "caution", title: "Group effect, not a personal result", text: "These are **average** differences between large groups. An effect size near -0.4 does not let you **diagnose** one person from one scan." }
    ] },

    { id: "s1207-c3", title: "White Matter in Chronic Schizophrenia: Aging and Medication", blocks: [
      { type: "p", text: "Early dMRI work mostly studied people in the **chronic** stage, and **FA** was the usual measure. The main themes are frontotemporal tract loss, faster aging of white matter, and an open question about antipsychotics." },
      { type: "list", title: "Most consistent tracts (Wheeler and colleagues, 2014 review)", items: [
        "FA is lower in the **prefrontal** and **temporal** lobes.",
        "**Uncinate fasciculus**",
        "**Cingulum bundle**",
        "**Corpus callosum**",
        "**Internal capsule**"
      ] },
      { type: "h", text: "Accelerated aging: Cropley and colleagues, 2017" },
      { type: "p", text: "This study looked at gray and white matter together. FA fell faster with age in schizophrenia. The age slope was **60 percent** steeper than in controls." },
      { type: "steps", title: "How the white matter gap unfolds with age", items: [
        ["About 35 years", "Significant FA loss first appears. Early sites are the **superior longitudinal fasciculus** and the **corpus callosum** (body and genu)."],
        ["Middle age", "The gap widens and takes in **more regions**."],
        ["Early 60s", "The gap stops growing at a maximum of 3 percent. By later life almost all regions are involved, including the **cerebellum**."]
      ] },
      { type: "table", caption: "Two readings of the finding that gray matter changes came first", head: ["Reading", "Argument"], rows: [
        ["White matter change is **secondary**", "Gray matter loss showed up **earlier**, so it may drive the later white matter change."],
        ["Both tissues are affected **independently**", "Gray matter normally develops **younger**, while white matter keeps developing into the third decade. Faulty development, maturation and aging of both is just as likely."]
      ] },
      { type: "h", text: "Do antipsychotics harm or help white matter?" },
      { type: "p", text: "Studies **disagree**. Some argue for harm and others find improvement. White matter is still developing when many people take their first antipsychotic, which makes the question harder. People with long illness who were **never treated** are rare, but they help separate disease effects from drug effects." },
      { type: "table", caption: "Xiao and others (2018): FA in treated and never-treated chronic schizophrenia", head: ["Group", "Size", "FA finding"], rows: [
        ["**Never treated**", "**31** (mean illness duration **21.3 years**)", "**Greatest** reduction and the **fastest** decline with age, mainly in the **corpus callosum**"],
        ["**Treated**, matched for duration", "**46**", "Reduced, but **less** than the never-treated group"],
        ["**Healthy controls**", "**58**", "Reference group"]
      ], note: "Sites where never-treated patients had lower FA than treated patients: corpus callosum (splenium, genu); on the left, the superior longitudinal fasciculus, anterior thalamic radiation and cingulum-hippocampal pathway; on the right, the uncinate fasciculus." },
      { type: "list", title: "Other factors future studies must measure", items: [
        "Long-term **substance abuse**",
        "**Social isolation**",
        "Medical illness, including **metabolic syndrome**, which is common in schizophrenia"
      ] },
      { type: "callout", kind: "exam", title: "Opposite signals for gray and white matter", text: "Antipsychotics, **clozapine** in particular, were linked to more **gray matter loss** in one structural MRI study. In the never-treated comparison, treatment went with **better** white matter FA. Each result comes from a single study, so neither settles the question." },
      { type: "callout", kind: "pearl", title: "Where decline begins", text: "The exaggerated age-related fall in FA starts in the **commissural** tracts and later spreads through the brain." },
      { type: "callout", kind: "caution", title: "Keep the hedge on medication", text: "Long-term medication **may** improve white matter in later illness. This is still **under study**, so do not promise it to a patient or family." }
    ] },

    { id: "s1207-c4", title: "White Matter in the First Episode: Free Water and Two Processes", blocks: [
      { type: "p", text: "White matter changes early in the illness are also **widespread**, but they are **less pronounced** than in chronic illness. Early studies, from the 2000s, were small and had low power. Larger multisite **mega-analyses** have taken their place." },
      { type: "table", caption: "Meta-analysis versus mega-analysis", head: ["Method", "What is pooled"], rows: [
        ["**Meta-analysis**", "**Summary statistics** from each study"],
        ["**Mega-analysis**", "**Raw data** from studies run under comparable conditions"]
      ] },
      { type: "list", title: "What the Wheeler review found in early illness", items: [
        "**Frontotemporal** and **interhemispheric** connections are involved, as in chronic illness.",
        "Results are **less consistent** between studies than in chronic illness.",
        "Medication is **probably not the direct cause**, because people who have never taken it also show lower FA."
      ] },
      { type: "h", text: "From myelin to immune activation" },
      { type: "p", text: "The leading idea was that **myelin** is abnormal. Attention has moved toward an **immune response** in the brain, above all in early illness. Immune activation is thought to harm white matter and to lead to **neurodegenerative or progressive** change later. **Free water (FW) imaging** was developed to test ideas like this." },
      { type: "defs", title: "The two parts of the free water model", items: [
        ["Free water (FW)", "Water that moves **without restriction** in the **extracellular** space. A rise may relate to immune activation."],
        ["Tissue FA (FAt)", "The amount and direction of **restricted** water movement close to cell processes. A fall may reflect damage to the **white matter tissue** itself, possibly myelin."]
      ] },
      { type: "h", text: "Lyall and colleagues: one dataset, two models" },
      { type: "p", text: "The sample was **63** people in a first episode and **70** matched controls." },
      { type: "table", caption: "What each model showed in first-episode patients", head: ["Measure", "Result", "Extent"], rows: [
        ["**FA** (standard DTI)", "**Lower**", "Most white matter areas"],
        ["**FW**", "**Higher**", "**Widespread**, and largely in the same places as the low FA"],
        ["**FAt**", "**Lower**", "**Small and localized**: corpus callosum (genu, body), left superior longitudinal fasciculus, parts of the corona radiata"]
      ] },
      { type: "steps", title: "The two co-occurring processes suggested by these data", items: [
        ["Widespread process", "**Extracellular water** rises across the brain, possibly because of **immune activation**."],
        ["Focal process", "**Tissue** changes appear in a few tracts, possibly from **myelin degeneration**."]
      ] },
      { type: "callout", kind: "exam", title: "First-episode signature", text: "Recent-onset psychosis: **FW up widely**, **FAt down in a few places**. Much of the low FA on standard DTI overlaps with the extra water." },
      { type: "callout", kind: "pearl", title: "Why this could matter for treatment", text: "If early psychosis has a biologic marker, treatment might one day be aimed at **biology** and not only at symptoms. That is a **hope**, not current practice." },
      { type: "callout", kind: "caution", title: "High free water is not proof of inflammation", text: "The link between FW and immune activation is a **hypothesis**. The **timing** and **clinical correlates** of these changes still need study." }
    ] },

    { id: "s1207-c5", title: "White Matter at Clinical High Risk: Before Psychosis Begins", blocks: [
      { type: "p", text: "Research has shifted toward people who are at risk but not yet ill. The aims are to understand the move into psychosis and, in the end, to **prevent** it. Brain features might also help with diagnosis, grouping of patients, prognosis, symptom relief and treatment choice." },
      { type: "table", caption: "Two kinds of high-risk group", head: ["Group", "Who is included", "What it helps to isolate"], rows: [
        ["**Clinical high risk (CHR)**", "People with **subthreshold** psychotic symptoms", "**State**-related features"],
        ["**Genetic or familial high risk**", "People with a **first-degree relative** who has confirmed schizophrenia", "**Trait**-related, inherited features"]
      ] },
      { type: "p", text: "dMRI findings in CHR groups are **inconsistent**. A likely reason is that the group is very **heterogeneous**. Newer models are being tried in the search for objective markers of **transition**, functional or cognitive decline and other poor outcomes." },
      { type: "h", text: "Tang and colleagues" },
      { type: "list", items: [
        "**50** CHR participants, **40** of them unmedicated, and **50** matched controls.",
        "The scans were **multishell** dMRI, an advanced acquisition that supports more complex models of water movement.",
        "**FAt** was lower in the CHR group.",
        "**FW** did not differ from controls.",
        "Lower FAt went with a lower **Global Assessment of Function (GAF)** score."
      ] },
      { type: "p", text: "The absence of raised FW was unexpected. It led to the view that extra water may appear only **at the onset** of psychosis. Low FAt was read as a possible **neurodevelopmental** change that predisposes people to subthreshold symptoms." },
      { type: "h", text: "Di Biase and coauthors, NAPLS-3" },
      { type: "p", text: "This longitudinal study scanned **286** people aged **12 to 32** between **one and five times** in a year." },
      { type: "table", caption: "Groups in the NAPLS-3 diffusion study", head: ["Group", "Number", "FAt across age"], rows: [
        ["**CHR-P** (moved to psychosis)", "**25**", "Higher at first, then the **fastest** fall"],
        ["**CHR-U** (did not)", "**205**", "Higher at first, then a **slower** fall"],
        ["**Healthy controls**", "**56**", "Overtook both CHR groups by about **30 years**"]
      ], note: "At baseline the three groups did not differ on FAt or FW." },
      { type: "table", caption: "Gray and white matter around the transition to psychosis", head: ["Tissue", "Pattern"], rows: [
        ["**Gray matter**", "Significant **loss after** the transition"],
        ["**White matter**", "**Subtle developmental** differences, with no dramatic change at the transition itself"]
      ] },
      { type: "callout", kind: "exam", title: "At risk versus first episode", text: "CHR in the Tang study: **FAt low, FW normal**. First episode: **FW high** widely, FAt low in a few areas. Raised FW may mark the **onset** of psychosis." },
      { type: "callout", kind: "pearl", title: "Follow the slope", text: "One baseline scan did not separate the NAPLS-3 groups. The **rate of change with age** did. This is why well-powered **longitudinal, multimodal** studies are needed." },
      { type: "callout", kind: "caution", title: "No scan predicts conversion yet", text: "Only **25** people in the sample moved to psychosis, and baseline values did **not** differ. Do not tell a worried family that a diffusion scan can **forecast** psychosis." }
    ] },

    { id: "s1207-c6", title: "Familial Risk, NODDI and the Diffusion Summary", blocks: [
      { type: "p", text: "Studies of **unaffected relatives** look for inherited white matter traits. Relatives are usually compared with controls and with their **affected** family members. A feature shared within families is more likely to be **trait** related than state related." },
      { type: "h", text: "de Leeuw and colleagues: adolescents with an affected parent" },
      { type: "list", items: [
        "**27** offspring of a parent with schizophrenia and **32** matched healthy adolescents, aged **10 to 18 years**.",
        "The team studied **frontostriatal** tracts only, not the whole brain.",
        "Their earlier work had found weak structural connectivity in schizophrenia between two left-sided regions, the **dorsolateral prefrontal cortex** and the **nucleus accumbens**.",
        "FA in the tract was **higher** in the at-risk adolescents.",
        "FA rose with age in controls but **not** in the at-risk group."
      ] },
      { type: "p", text: "The suggested explanation is **early or accelerated maturation** of white matter in people at raised risk. It also points to a probable **genetic** contribution to these developmental differences." },
      { type: "h", text: "NODDI: a more detailed model" },
      { type: "defs", items: [
        ["NODDI", "**Neurite orientation dispersion and density imaging**. It models **several water compartments** thought to stand for different biologic processes."],
        ["NDI", "**Neurite density index**. It reflects how densely nerve fibers are packed."],
        ["ODI", "Orientation distribution index. It reflects how the fibers are **arranged**."],
        ["Data needed", "**Multishell** scans. Older **legacy** datasets cannot be used."]
      ] },
      { type: "p", text: "**Rae** and colleagues used DTI and NODDI in **35** people in a first episode of psychosis and **19** matched controls. FA was lower in the **corticospinal** tracts and in several commissural and association tracts. The low FA sat in the same places as low **NDI**, not changed ODI. This suggests a problem with axon **number, density or myelination**, and not with how the tracts are laid out." },
      { type: "h", text: "Putting the diffusion findings together" },
      { type: "table", caption: "White matter findings by stage", head: ["Stage", "Typical finding", "Suggested meaning"], rows: [
        ["**Familial risk**", "**Higher** frontostriatal FA in adolescence, without the normal rise with age", "Accelerated maturation; healthy relatives may also carry some resilience"],
        ["**Clinical high risk**", "Subtle **FAt** differences, FW not raised", "**Neurodevelopmental** change before onset"],
        ["**First episode**", "**FW** raised widely, FAt low in a few tracts", "Possible **neuroinflammation** plus focal tissue change"],
        ["**Chronic**", "**Widespread** low FA with faster age-related decline", "**Progressive** change; long-term medication does not seem harmful to white matter, but this is still under study"]
      ] },
      { type: "callout", kind: "exam", title: "The familial finding goes the other way", text: "In adolescents with an affected parent, frontostriatal FA was **higher**, not lower. The normal **age-related rise** was missing." },
      { type: "callout", kind: "pearl", title: "What NODDI adds", text: "Low FA can come from **fewer or thinner-coated fibers** or from **disordered layout**. NODDI can separate the two. In first-episode psychosis the evidence favored **density**." },
      { type: "callout", kind: "caution", title: "Possible biomarker, not a proven one", text: "Tissue changes seem to come **before** onset and **might** become a marker of conversion in clinical high risk. They are not ready for clinical use." }
    ] },

    { id: "s1207-c7", title: "Future Directions: Biotypes, Big Data and Lifespan Studies", blocks: [
      { type: "p", text: "Imaging has strengthened the view of schizophrenia as a **brain disorder** and lets researchers follow its biology in living people. Yet it has **not** produced a biomarker that is useful in the clinic. Psychiatry still depends on **observed or reported symptoms and history**, which vary between people and over time." },
      { type: "list", title: "Why biomarkers remain out of reach", items: [
        "Many studies are **case-control** comparisons of group averages.",
        "Many are **underpowered**, so results may not generalize.",
        "No imaging feature, or set of features, gives enough diagnostic information about **one individual**."
      ] },
      { type: "h", text: "Classifying by biology" },
      { type: "p", text: "Schizophrenia may be a **collection of subtle biologic changes** along a spectrum, not one discrete disease. Illnesses may share overlapping biology." },
      { type: "defs", items: [
        ["RDoC", "**Research Domain Criteria**, a framework from the **National Institute of Mental Health**. It calls for more biologically based study of psychiatric illness."],
        ["Biotypes", "Subgroups along the **psychosis spectrum** defined by **imaging and electrophysiology** (Clementz and colleagues, **2016**)."]
      ] },
      { type: "h", text: "Big data and machine learning" },
      { type: "p", text: "Recruiting people with psychosis is hard. **Small samples** reduce power and probably add to **replication** problems. Meta-analysis and harmonization raise sample size. Shared resources include **fBIRN, NAPLS, PRONIA, the Australian Schizophrenia Research Bank, BSNIP and the Human Connectome Project**; several are free to the public." },
      { type: "table", caption: "Two classes of machine learning", head: ["Class", "Example", "Best use"], rows: [
        ["**Supervised**", "**Support vector machine**", "**Prediction**"],
        ["**Unsupervised**", "**Principal component analysis**", "**Clustering**, with groups found without prior labels, as with biotypes"]
      ] },
      { type: "table", caption: "Big data versus precision medicine", wide: true, head: ["Feature", "Big data", "Precision medicine"], rows: [
        ["Role of the person", "One **data point** among many", "The **individual** is the focus"],
        ["Typical design", "Very large pooled samples, **data driven**", "Small, **hypothesis-driven**, patient-centered studies"],
        ["Information used", "Imaging, physiology and genetics across groups", "Illness, family and medication history, **trauma**, genetics, **nutrition**"],
        ["Strength", "**Power** and general trends", "Easier to bring to the **clinic**"],
        ["Limit", "Individual nature of illness is lost", "Poor **generalizability**"]
      ] },
      { type: "p", text: "The two approaches can work **together**. A model is trained on a large dataset and then tested on a **new person's** data. This suits patient **stratification** and matching people to treatments. Ideas from small groups can also be tested in large samples, and the reverse." },
      { type: "h", text: "A lifespan view" },
      { type: "p", text: "Schizophrenia is lifelong, probably **neurodevelopmental** in origin, and its pathology changes over time. Studies should be **longitudinal**, well powered and **multimodal**: structural and functional imaging with electrophysiology, blood, genetics and behavioral measures." },
      { type: "list", title: "Time points worth comparing", items: [
        "Before and after **illness onset**",
        "Before and after **starting or changing medication**",
        "Times of **high** and **low** symptom burden"
      ] },
      { type: "callout", kind: "exam", title: "Supervised or unsupervised?", text: "**Supervised** learning is best for **prediction**. **Unsupervised** learning finds groups with **no prior labels**. Biotypes illustrate the second." },
      { type: "callout", kind: "pearl", title: "Explaining the gap to families", text: "You can say that scans have taught us a great deal about schizophrenia in **groups**. Diagnosis still rests on **symptoms and history**." },
      { type: "callout", kind: "caution", title: "Bigger is not always more personal", text: "A large sample gives power, but it treats each person as **one data point**. A small precision study fits the person, but may not **generalize**." }
    ] }
  ]
})
