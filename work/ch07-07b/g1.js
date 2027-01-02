({
  title: "qEEG in Dementia, Pain, Psychosis, Anesthesia and Treatment",
  sections: [
    { id: "s0707b-a1", title: "Cognitive Decline and Alzheimer Disease", blocks: [
      { type: "p", text: "Quantitative EEG (qEEG) has been studied in cognitive decline for **more than three decades**. The same small group of changes keeps appearing, and they track both how severe a dementia is and how it progresses. The general theme is **slowing** of the brain's rhythms, plus a loss of normal coordination between regions." },
      { type: "table", caption: "qEEG features that follow dementia severity and progression", head: ["Feature", "Direction of change"], rows: [
        ["Slow-wave power", "**Delta and/or theta rise**"],
        ["Mean frequency of the whole spectrum", "**Falls**"],
        ["Peak of the alpha rhythm", "Moves **forward** (anteriorization)"],
        ["Dominant rhythm over the occipital area", "Becomes **slower**"],
        ["Coherence, synchronization and connectivity", "Patterns are **altered**"]
      ] },
      { type: "p", text: "Newer signal processing has added proposed markers of Alzheimer disease (AD) severity. Two examples are **canonical correlation coefficients**, which reflect synchrony among several regions, and **theta current source density**. These are proposals, not settled tests." },
      { type: "list", title: "What qEEG features have been used to tell apart", items: [
        "**Early AD** from healthy older adults",
        "Dementia from **depression** in older adults",
        "**Early-onset** from **late-onset** AD",
        "AD from **vascular dementia**",
        "Mild dementia and mild cognitive impairment (**MCI**), identified as such"
      ] },
      { type: "p", text: "Accuracy can improve when qEEG and **machine learning** are joined with other imaging, such as functional MRI, structural MRI with diffusion tensor imaging, or SPECT." },
      { type: "h", text: "Predicting decline before deficits appear" },
      { type: "p", text: "**Subjective cognitive impairment (SCI)** is the stage before MCI. The person complains of poor memory, yet **neurocognitive testing shows no deficit**. One longitudinal study followed such older adults for 7 years. The first qEEG alone predicted later decline with over 90 percent accuracy, judged against later clinical staging. Those who went on to decline already had abnormal baseline recordings; those who stayed stable did not." },
      { type: "defs", title: "Baseline findings in SCI that came before decline", items: [
        ["Theta", "Abnormal **theta power** and abnormal mean theta frequency"],
        ["Total spectrum", "Abnormal **mean frequency** overall"],
        ["Coherence", "Abnormal **intrahemispheric** coherence in every band"],
        ["Source localization", "Too much theta in **temporoparietal cortex**, **hippocampus** and **amygdala**"],
        ["sLORETA images (Figure 7.7-8)", "Theta activation compared across three SCI outcome groups of **5 people each**: no decline, decline to MCI, and conversion to dementia"]
      ] },
      { type: "table", caption: "How theta power lines up with other imaging", head: ["Other measure", "Correlation with theta", "Where"], rows: [
        ["Regional perfusion", "**Negative**", "Mainly temporoparietal and central regions"],
        ["Glucose metabolism on PET", "**Negative**", "Temporoparietal and frontal regions"],
        ["Hippocampal atrophy on MRI", "**Positive**", "Hippocampus"]
      ] },
      { type: "callout", kind: "exam", title: "The dementia pattern", text: "More **delta and theta**, a lower mean frequency, a slower occipital rhythm and an alpha peak that has moved **forward** point to cognitive decline." },
      { type: "callout", kind: "pearl", title: "Function before structure", text: "qEEG may pick up disturbed brain function **before structural abnormalities** can be seen. This is why a normal memory test does not rule out an abnormal baseline recording." },
      { type: "callout", kind: "caution", title: "Small image groups", text: "The localization images comparing the three SCI outcomes come from only **5 people per group**. They illustrate the idea; they do not give a diagnostic cutoff for one patient." }
    ] },
    { id: "s0707b-a2", title: "Chronic Pain and Thalamocortical Dysrhythmia", blocks: [
      { type: "p", text: "Chronic pain is reported in over 35 percent of adults in the United States, and it becomes far more common after age **65**. The vast majority of these patients are also reported to have depression, so the problem belongs to both neurology and psychiatry." },
      { type: "p", text: "Pain is still rated by **subjective report**. That standard adds to both **overtreatment and undertreatment**. An objective measure is therefore attractive, and qEEG has been studied for this purpose." },
      { type: "table", caption: "Imaging pain: functional imaging compared with qEEG", head: ["Point", "fMRI and PET", "qEEG source localization"], rows: [
        ["Main strength", "High **spatial** resolution", "High **temporal** resolution"],
        ["Fit with changing pain", "Less able to follow rapid change", "Better at showing how pain perception **shifts over time**"],
        ["Practical side", "Costlier, slower and harder to access", "More practical to obtain"],
        ["Findings", "Show activation of the **pain matrix**", "Agree with that map and also show the **mid and posterior cingulate**"]
      ] },
      { type: "list", title: "Pain matrix regions that qEEG shows as overactive (Figure 7.7-9)", items: [
        "**Anterior cingulate**, with the mid and posterior cingulate as additional qEEG findings",
        "**Insula**, anterior and posterior",
        "**Thalamus**",
        "Parietal lobule",
        "Primary somatosensory cortex (**S1**)",
        "Dorsolateral prefrontal cortex (**DLPFC**)"
      ] },
      { type: "h", text: "The thalamocortical dysrhythmia model" },
      { type: "p", text: "**Thalamocortical dysrhythmia (TCD)** is a proposed mechanism for **neuropathic pain**. Several studies of chronic pain find excess activity in the **theta band** in pain matrix regions, the thalamus among them. Treatment data add support: after successful **central lateral nucleus thalamotomy (CLT)**, the overactive regions became much less active." },
      { type: "steps", title: "How the evidence for TCD fits together", items: [
        ["Find the abnormality", "Source localization shows **theta** overactivation in the pain matrix, including the thalamus"],
        ["Intervene", "A surgical lesion is placed in the **central lateral nucleus** of the thalamus"],
        ["Look again", "After a successful operation the earlier overactivation is **significantly reduced**"],
        ["Infer", "The result **supports** TCD as the mechanism, though it stays a hypothesis"]
      ] },
      { type: "h", text: "Pain and depression are not the same signal" },
      { type: "p", text: "Source localization separates chronic pain patients who have clinically significant depression from those who do not. In the pain matrix, the size of the peak theta abnormality showed **no significant correlation** with **Beck depression scores**. The two disorders share sources in the **limbic system**, yet each seems to have its **own electrical profile**." },
      { type: "callout", kind: "exam", title: "TCD in one line", text: "**Theta-band** overactivity in the **thalamus** and pain matrix is the signature of thalamocortical dysrhythmia, the model proposed for **neuropathic pain**." },
      { type: "callout", kind: "pearl", title: "Treat both conditions", text: "Because pain and depression have distinct electrical profiles, a high pain signal should not be read as a measure of **mood**. Assess each one separately." },
      { type: "callout", kind: "caution", title: "Potential, not a pain meter", text: "The findings support the **potential** for a quantitative pain score built from many qEEG variables. They do not make the patient's own account unnecessary." }
    ] },
    { id: "s0707b-a3", title: "Psychosis: Subtypes, Asymmetry and Hypofrontality", blocks: [
      { type: "p", text: "EEG abnormality in schizophrenia has a very large literature. Three findings recur: more **slow activity**, mostly anterior and frontal; more **fast beta** activity; and hemispheric asymmetry, with the **right greater than the left**." },
      { type: "list", title: "Why studies disagree", items: [
        "**Medication** differs between patients, as does how long it has been taken",
        "**Length of illness** differs",
        "Patients with the same diagnosis are **electrically heterogeneous**: subtypes show different qEEG profiles and respond differently to psychotropic drugs"
      ] },
      { type: "h", text: "A subtyping study of psychosis" },
      { type: "defs", title: "Study at a glance", items: [
        ["Sample", "**390** patients from a multisite international study"],
        ["Treatment status", "On drugs, off drugs, and **first-episode, never treated**"],
        ["Diagnoses", "Schizophrenia, psychosis due to alcohol, depression with psychosis, and others, by **DSM-IV or ICD-10** (older editions)"],
        ["Method", "Multivariate **cluster analysis** of qEEG features"],
        ["Result", "**Six** clusters, which repeated and extended earlier work in schizophrenia"],
        ["Cluster size", "Uneven: from **24** to **110** patients"],
        ["Link to diagnosis", "Schizophrenia (on or off drugs), psychotic depression and first-episode drug-naive patients were each found in **four or more** of the clusters"]
      ] },
      { type: "p", text: "So the electrical subtype **cuts across** the clinical diagnosis. Two people with one label may fall in different clusters, and two people with different labels may share one." },
      { type: "table", caption: "Findings shared by the clusters, and what has been proposed", head: ["Finding", "How widespread", "Proposed meaning"], rows: [
        ["Power higher on the **right**, most of all frontally", "All clusters, in all or nearly all bands", "May suggest a general impoverishment of language"],
        ["**Hypofrontality**, mainly dorsolateral and mesial prefrontal", "Almost all clusters", "Agrees with low **frontal metabolism** on functional imaging"],
        ["Lower frontal and higher **basal ganglia** activity", "Seen on PET and on qEEG", "May reflect cortical, striatal and thalamic loops disturbed by **dopamine** imbalance"]
      ] },
      { type: "p", text: "Left-sided impairment has long been described in schizophrenia. Imaging reports repeatedly point to the left side: the **medial temporal lobe**, the **parahippocampal gyrus**, and the thalamus, where **synaptic proteins** are lost. The cluster data suggest that this left-sided deficit extends to **psychosis in general**. On this view the right hemisphere becomes dominant because **suppression between the hemispheres** is lacking." },
      { type: "callout", kind: "exam", title: "Six clusters, many diagnoses", text: "In **390** psychotic patients, cluster analysis gave **six** qEEG subtypes. Every one showed **right-sided** power dominance, and nearly all showed **hypofrontality**." },
      { type: "callout", kind: "pearl", title: "One label, several brains", text: "Different drug responses among patients with the same diagnosis may partly reflect **different electrical subtypes**." },
      { type: "callout", kind: "caution", title: "Check drugs and duration", text: "Before you compare EEG findings between patients, ask about **current medication, time on medication and length of illness**. All three can shift the results." }
    ] },
    { id: "s0707b-a4", title: "Psychosis: Disturbed Connectivity and Dysregulation", blocks: [
      { type: "p", text: "**Coherence** describes how closely activity in two regions moves together. In the six-cluster psychosis study, every cluster had severe **hypocoherence within each hemisphere**, in both short and long fiber tracts. Coherence between matching regions of the two hemispheres was also disturbed in one band or another. This strongly supports the view that psychosis disturbs **information processing**." },
      { type: "table", caption: "A possible explanation for the low coherence", head: ["Tract", "Neurons thought to be at fault", "Their normal job"], rows: [
        ["Short fibers", "GABAergic interneurons of two types, **low threshold spiking (LTS)** and **fast-spiking (FS)**; dopamine and serotonin modulate them", "Help neurons in a **local circuit** fire in step"],
        ["Long fibers", "**Long-range interneurons**", "Synchronize groups of neurons that lie **far apart**"],
        ["Between hemispheres", "A feedback loop linking matching regions", "**Homeostatic** balance between the two sides"]
      ] },
      { type: "p", text: "Thought disorder and personality change in schizophrenia have repeatedly been linked to a failure to **integrate activity across distributed circuits**. Poor results on executive, memory and learning tasks have been read as broad **fronto-limbic** dysfunction." },
      { type: "defs", title: "Terms to know", items: [
        ["Binding", "The process, studied in recent neurobiology, that treats **synchronized EEG oscillations** as central to perception and consciousness"],
        ["Gamma band", "**30 to 100 Hz**; phase-locked oscillations here have drawn repeated attention"],
        ["Phase-locking", "A number that expresses how well separate neuronal systems are **synchronized in time**"],
        ["First-episode finding", "**Decreased functional connectivity** has been reported even in patients who have never taken an antipsychotic"]
      ] },
      { type: "h", text: "Too active here, too quiet there" },
      { type: "p", text: "**VARETA** source images (Figure 7.7-10) show the most overactive and the most underactive regions in each subtype. Two kinds of fault are inferred. **Overexcitability** seems to have a different cause in each subtype. **Underactivation** may have one shared cause. Good management might then mean turning one system **up** while turning another **down**. It is also possible that the quiet regions are simply being inhibited by the overactive ones." },
      { type: "list", title: "Regions most dysregulated in all six subtypes", items: [
        "**Amygdala**", "**Caudate**", "**Cingulate**", "**DLPFC**", "**Hippocampus**", "**Thalamus**"
      ] },
      { type: "p", text: "These regions are overactive at one frequency and suppressed at another. The pattern suggests that psychotic symptoms may arise mainly from **subcortical dysregulation**." },
      { type: "table", caption: "An eLORETA connectivity study: stable medicated schizophrenia compared with healthy controls", head: ["Band", "Connectivity in schizophrenia", "Effect of illness duration"], rows: [
        ["Theta", "**Increased** (hypercoherent)", "Rises further in **frontal** regions with longer illness"],
        ["Alpha", "**Decreased** (hypocoherent) in frontal regions", "**None**"],
        ["Beta1, beta2, gamma", "Disturbed in frontal and parietotemporal regions", "Not specified"]
      ] },
      { type: "callout", kind: "exam", title: "Theta up, alpha down", text: "Functional connectivity in medicated schizophrenia: **theta increased** and growing with duration, frontal **alpha decreased** whatever the duration." },
      { type: "callout", kind: "pearl", title: "A disorder of connection", text: "These results lend support to the hypothesis that schizophrenia involves **disturbed connectivity**, not only a fault in one region." },
      { type: "callout", kind: "caution", title: "Chronicity changes the picture", text: "Some connectivity findings depend on **how long the patient has been ill**. Take duration into account before drawing a conclusion." }
    ] },
    { id: "s0707b-a5", title: "Depth of Anesthesia and Level of Consciousness", blocks: [
      { type: "p", text: "Some operating room monitors use qEEG to follow the **depth of anesthesia** in real time. They measure how far the EEG has moved from its ground state, and so give a reading of the **level of consciousness**." },
      { type: "steps", title: "What the EEG does as consciousness is lost and returns", items: [
        ["Loss of consciousness (LOC)", "**Alpha** shifts forward to cover the whole frontal cortex"],
        ["Surgical depth", "Power becomes concentrated at the border of delta and theta, **2 to 4 Hz**"],
        ["Emergence", "This slow activity **fades** as the patient passes through deep sedation to arousal"]
      ] },
      { type: "table", caption: "Front-to-back coherence around loss of consciousness", head: ["Band", "At LOC", "On recovery"], rows: [
        ["Gamma (prefrontal to posterior)", "Falls sharply with every agent studied", "Back to baseline just before consciousness returns"],
        ["Delta, theta, alpha, beta", "Also fall sharply", "May stay low until **10 to 15 minutes after** the patient can speak and follow commands"]
      ] },
      { type: "p", text: "The timing matters. Only gamma coherence recovers in step with awareness, so it **may** have a special role in maintaining consciousness." },
      { type: "p", text: "Source localization with **VARETA** shows widespread inhibition at LOC of the **thalamus, basal ganglia, hippocampus, amygdala and frontal lobes**. Before consciousness returned, the qEEG changes always reversed and these structures were released from inhibition." },
      { type: "h", text: "A theory of how general anesthesia works" },
      { type: "p", text: "These findings led to a neurophysiologic theory that is meant to apply to **any combination of agents**. ARAS stands for the ascending reticular activating system." },
      { type: "steps", title: "The anesthetic cascade", items: [
        ["1. Brainstem depressed", "The **ARAS** has less influence on the thalamus and cortex"],
        ["2. Mesolimbic to DLPFC interactions depressed", "**Memory storage** is blocked"],
        ["3. ARAS depressed further", "The **nucleus reticularis** of the thalamus is no longer held back. Its GABA output hyperpolarizes and **closes the thalamic gates**, above all in the diffuse projection system. **Theta rises**"],
        ["4. Thalamus and cortex stop reverberating", "**Perception** is blocked. **Gamma falls**"],
        ["5. Parietal and frontal areas uncoupled", "**Cognition** is blocked. Gamma coherence falls"],
        ["6. Prefrontal cortex depressed", "**Awareness** is reduced. Frontal **delta and theta rise**"]
      ] },
      { type: "list", title: "Later findings that support parts of the theory", items: [
        "Front-to-back changes in gamma coherence are central",
        "Studies of **symbolic transfer entropy** show that anesthesia inhibits **directional** traffic between the front and back of the brain",
        "Network hubs reorganize from **parietal to frontal** regions",
        "After LOC, directional connectivity drops between **frontal and parietal** and between **frontal and occipital** regions"
      ] },
      { type: "callout", kind: "exam", title: "From loss of consciousness to surgical depth", text: "At loss of consciousness, **alpha** spreads forward over the frontal cortex. Surgical depth then shows dominant power at **2 to 4 Hz**, which fades as the patient wakes." },
      { type: "callout", kind: "pearl", title: "Two links are broken", text: "The cascade comes down to two failures: **thalamocortical reverberation** is blocked, and **frontal regions are uncoupled** from parietal and occipital ones." },
      { type: "callout", kind: "caution", title: "Awake is not fully recovered", text: "A patient who talks and obeys commands may still have low coherence in the **delta to beta** bands for several minutes." }
    ] },
    { id: "s0707b-a6", title: "Pharmaco-EEG and the Key-Lock Principle", blocks: [
      { type: "p", text: "Treatment may be judged by whether it brings abnormal qEEG features back to the **ground state**. In several clinical areas, moving the EEG back toward normal has been followed by a good clinical outcome. Serial recordings may therefore serve as an **objective adjunct** for three tasks: **choosing** a treatment, **judging** whether it works, and **adjusting** the dose." },
      { type: "h", text: "Pharmaco-EEG" },
      { type: "p", text: "Work began in the **1960s**, with only a few electrodes. Researchers saw that drugs of one class changed the resting EEG in a characteristic way. **Anxiolytics**, for example, usually raise **beta** power, chiefly over prefrontal sites. Recording later became standard with the full **19 channels** of the 10/20 system." },
      { type: "list", title: "What pharmaco-EEG can contribute", items: [
        "**Dose-response curves** that link the dose, the time since it was given and the size of the qEEG change",
        "Typical **time courses** for different drugs, useful for studying pharmacodynamics and bioavailability",
        "For some drugs, an **early sign** of whether this drug at this dose will help this patient",
        "Support for the **development** of new psychotropic drugs"
      ] },
      { type: "steps", title: "The test-retest approach for one patient", items: [
        ["Record a baseline", "A normal qEEG is **highly reproducible**, so a change after a dose carries meaning"],
        ["Give the drug", "Use a single test dose"],
        ["Wait", "Allow enough time for an **effective brain concentration**"],
        ["Record again", "Look for a **decrease** in the earlier abnormalities"]
      ] },
      { type: "p", text: "In a child with ADHD who will respond well, one 10-mg dose of methylphenidate can significantly reduce the qEEG abnormalities within 45 minutes." },
      { type: "p", text: "The **International Pharmaco-EEG Society (IPEG)** formed an expert committee that has published guidelines on recording and evaluating pharmaco-EEG in humans." },
      { type: "h", text: "The key-lock principle" },
      { type: "p", text: "The patient's EEG deviation is the lock. The right key is a drug that pushes a **normal** person's EEG in the **opposite** direction. The principle appears to hold for at least **some** conditions and some drugs, and published evidence gives it substantial support." },
      { type: "table", caption: "The key-lock principle applied", head: ["Patient's baseline", "Drug effect wanted in normal people", "Example"], rows: [
        ["Theta too high, alpha too low", "Lowers **theta**, raises **alpha**", "General illustration"],
        ["Alpha too high, theta too low", "Lowers **alpha**, raises **theta**", "**SSRIs** have this effect"]
      ] },
      { type: "table", caption: "Two qEEG clusters in obsessive-compulsive disorder, all judged suitable for an SSRI (Figure 7.7-4)", head: ["Baseline", "SSRI outcome", "Why"], rows: [
        ["Excess alpha, low theta", "Responders", "The drug moves the EEG toward normal"],
        ["Excess theta", "Nonresponders", "SSRIs raise theta, so the excess is not corrected"]
      ] },
      { type: "callout", kind: "exam", title: "The key-lock rule", text: "Look for the drug that, in **normal** people, shifts the EEG in the direction **opposite** to the patient's deviation. Too much theta and too little alpha call for a drug that lowers **theta** and raises **alpha**." },
      { type: "callout", kind: "pearl", title: "Same diagnosis, different lock", text: "In this one study, all the OCD patients looked like SSRI candidates **clinically**, yet their baseline EEGs differed. One diagnosis can hide **more than one** electrical pattern." },
      { type: "callout", kind: "caution", title: "An adjunct only", text: "qEEG guidance is at most an **adjunct**, and it is worked out for only **some** drugs. It does not replace clinical judgment about treatment." }
    ] },
    { id: "s0707b-a7", title: "Neurofeedback", blocks: [
      { type: "p", text: "**Neurofeedback (NFB)** is **operant conditioning** of the brain's electrical activity. Its first use was in **epilepsy**, in the **early 1970s**. Use has spread widely in the last decade, and **ADHD** is now the most common reason for it. Common use is not proof of benefit (see the update)." },
      { type: "defs", title: "The two assumptions behind NFB", items: [
        ["Learning", "A person who sees or hears a live signal tied to a target, and is **reinforced** each time the target falls, can learn to regulate it"],
        ["Benefit", "Bringing the target signal back to **normal** will help the patient clinically"]
      ] },
      { type: "steps", title: "How a session works", items: [
        ["Choose the target", "Pick a measure that reflects an **undesirable** process"],
        ["Monitor", "Record it **continuously**"],
        ["Display", "Turn it into a sound (loudness, pitch or rhythm) or a picture (size or brightness)"],
        ["Reinforce", "When the measure moves the **therapeutic** way, up or down, the display changes: a tone softens, or a flame shrinks"]
      ] },
      { type: "table", caption: "Measures that NFB has successfully changed", head: ["Type", "Examples"], rows: [
        ["qEEG ratios", "Theta/alpha ratio at one electrode site"],
        ["Autonomic signs", "Galvanic skin response, fast heart rate, high blood pressure, dilated pupils, anxiety"],
        ["Conditions", "Anxiety, attention, obsessive behavior"],
        ["Event-related potentials (ERPs)", "**Mismatch negativity** (a \"different\" item among paired stimuli) and **P300** amplitude (a rare event in the **oddball** task)"],
        ["Localized sources", "One abnormal frequency in the **anterior cingulate**, used in a study to reduce **intractable pain**"]
      ] },
      { type: "list", title: "Where its use has been explored", items: [
        "**Neurologic**: epilepsy, migraine, and deficits after **traumatic brain injury** or **stroke**",
        "**Developmental and behavioral**: ADHD (above all, holding back unwanted movement while staying attentive), autism, learning disabilities, conduct disorder",
        "**Psychiatric**: addiction, anxiety disorders, mood disorders",
        "**Other**: autoimmune disorders, chronic fatigue syndrome",
        "**Healthy people**: better performance of **skilled actions**, the most recent area"
      ] },
      { type: "h", text: "Artistic performance" },
      { type: "p", text: "One series of well-controlled studies trained students to control the **alpha/theta ratio**. The idea was that this might bring on a deeply relaxed, **meditative** state. Music performance was scored with criteria from England's **Royal Schools of Music** (Associated Boards): instrumental competence, musicality, musical understanding, communication and overall quality. Videotapes were put in random order and rated by **outside assessors** who were **blinded** to group and order. The gains were highly significant and were **replicated**." },
      { type: "h", text: "How good is the evidence?" },
      { type: "p", text: "Many neuroscientists, neurologists, psychologists and psychiatrists first **dismissed** NFB. Supporters point to growing use, several hundred papers, and carefully designed peer-reviewed studies, with the strongest claims for ADHD and performance enhancement. For ADHD, ratings by people who probably did not know who was treated show **no benefit** (see the update). Replicated, statistically significant symptom reduction is reported in **several** of the areas above, not in all of them." },
      { type: "p", text: "Real-time processing now allows feedback from **continuous** EEG measures. The aim is to guide each patient from a personal deviation toward the values **expected for age**. This approach has shown potential for more personalized treatment in the future." },
      { type: "callout", kind: "exam", title: "Definition and origin", text: "Neurofeedback is **operant conditioning** of brain electrical activity. It was first used for **epilepsy** and is now used most for **ADHD**, although ADHD symptoms did not improve on probably blinded ratings (see the update)." },
      { type: "callout", kind: "pearl", title: "Explain it simply", text: "You could tell a patient: \"The screen shows one part of your brain's activity. When it moves the way we want, the picture changes, and with practice you learn to **bring that change about** yourself.\"" },
      { type: "callout", kind: "caution", title: "Explored is not established", text: "A long list of conditions in which NFB has been **tried** is not a list of proven indications. Ask whether the results for that condition have been **replicated**." }
    ] }
  ]
})
