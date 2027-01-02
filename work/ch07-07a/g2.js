({
title: "qEEG source imaging, biomarkers, subtypes and ADHD",
sections: [
{ id: "s0707a-b1", title: "Multivariate scores and the brain signal space", blocks: [
 { type: "p", text: "One abnormal number rarely tells the whole story. Because every neurometric feature is a **Z score**, any chosen set can be squeezed into **one estimate of total abnormality**. The **Mahalanobis distance** does this while correcting for features that move together." },
 { type: "h", text: "A patient as a point in space" },
 { type: "p", text: "The combined result can be drawn as an arrow (a **vector**) in a brain **signal space**. The arrow starts at the origin, which stands for the **healthy value for age**. Patients and healthy people then become points that can be compared." },
 { type: "table", caption: "How to read the vector", head: ["Property", "What it stands for"], rows: [
  ["**Origin**", "The norm for the person's age"],
  ["**Length**", "**How severe** the deviation is"],
  ["**Direction**", "**What kind** of abnormality it is"]
 ]},
 { type: "p", text: "Two patients can have arrows of equal length that point different ways. They are equally abnormal, but the **nature** of the abnormality differs." },
 { type: "table", caption: "Two questions the signal space can answer", head: ["Question", "Method", "Aim"], rows: [
  ["Can qEEG separate one diagnosis from another, or from health?", "**Classifier** functions, such as **discriminant analysis**", "Find **biomarkers of diagnosis**"],
  ["Are there different types of patient inside one diagnosis?", "**Cluster analysis**", "Find **subtypes (phenotypes)**"]
 ]},
 { type: "h", text: "Worked example: a theta coherence map" },
 { type: "case", title: "A 64-year-old with early cognitive decline", text: "A 64-year-old has early signs of cognitive decline. The theta coherence map (Figure 7.7-5) takes the left frontopolar site, FP1, as the reference. Its theta is too tightly synchronized with near and far sites over the left hemisphere and midline, including C3, P3 and Pz.", point: "This is **hypercoherence** between frontal and distant regions. It could serve as a **baseline** for tracking this patient over time." },
 { type: "list", title: "Reading the coherence map", items: [
  "Each small head shows one **reference region** against all the others.",
  "**Black** regions are within normal limits.",
  "**Colored** regions are significant at **P below .05**, with extremes at **P below .001**.",
  "Theta is a useful band here because it has been **linked to how far cognition has declined** in older people."
 ]},
 { type: "callout", kind: "exam", title: "Length and direction", text: "Vector **length is severity**. Vector **direction is the type** of pathophysiology." },
 { type: "callout", kind: "pearl", title: "More is not always better", text: "Too much synchrony is also abnormal. **Hypercoherence** is a deviation from the norm, just as low coherence is." },
 { type: "callout", kind: "caution", title: "One map is a baseline", text: "A single coherence map in early decline does not chart a course. The value lies in **repeat testing** of the same patient, and even that is proposed as something the map **might** do." }
]},
{ id: "s0707a-b2", title: "From scalp to brain: qEEG tomographic images", blocks: [
 { type: "p", text: "Scalp electrodes record at the surface. **Source localization** works backward from the scalp signal to the **most probable** sources inside the brain. This calculation is called the **inverse solution**. The output is a **low-resolution, three-dimensional** image." },
 { type: "steps", title: "From scalp signal to brain slice", items: [
  ["Record", "Use the **10/20** electrode positions."],
  ["Register", "Line up those positions with a **probabilistic MRI atlas** from the **Montreal Neurological Institute**, based on **300** normal brains."],
  ["Solve", "Compute the **inverse solution** from voltages or Z scores at each EEG frequency."],
  ["Compare", "Score every **voxel** against the value expected for age."],
  ["Display", "Color the voxels on **transaxial, sagittal or coronal** slices."]
 ]},
 { type: "p", text: "Because the atlas is an average brain, the patient does **not need an individual MRI**." },
 { type: "defs", title: "Two methods with voxel norms", items: [
  ["VARETA", "**Variable Resolution Electromagnetic Tomographic Analysis**."],
  ["sLORETA", "**Standardized Low-Resolution Brain Electrical Tomography**."]
 ]},
 { type: "table", caption: "qEEG source imaging compared with other functional imaging", head: ["Feature", "qEEG source imaging", "fMRI, PET, SPECT"], rows: [
  ["Time resolution", "**Milliseconds** (shared with MEG)", "Slower"],
  ["Voxel norms for age", "**Available**", "Said to be lacking"],
  ["Equipment", "Cheap and **portable**; works at the **point of care**", "Fixed scanner or camera"],
  ["Burden on the patient", "**No radiation** and no need to lie still in a machine", "Restraint of movement, radiation or both, depending on the method"],
  ["Spatial detail", "**Low resolution**, a probable source", "Used as the check on qEEG accuracy"]
 ], note: "These advantages are put forward by researchers who developed the field." },
 { type: "p", text: "Supporters cite repeated **coregistration studies** with MRI, fMRI, PET and SPECT as evidence of anatomical accuracy. **Real-time** source imaging is now possible and may open new ways to study psychiatric disorders." },
 { type: "h", text: "Two origins of theta" },
 { type: "p", text: "The circuit model in Figure 7.7-6 gives theta **two quite different origins**." },
 { type: "table", caption: "Two systems and two kinds of theta (Figure 7.7-6)", head: ["Feature", "Exogenous system", "Endogenous system"], rows: [
  ["Carries", "**Incoming sensory** information", "**Stored memories** and emotional state"],
  ["Main path", "Thalamocortical relay neurons to cortex, with a branch to the **midbrain**", "Striatum, amygdala and **limbic system**, out through thalamus and cingulate"],
  ["How theta arises", "GABA slows alpha to 6 to 7 Hz and tends to **close the thalamic gates**", "Theta at 3.5 to 7.5 Hz carries gamma during **memory retrieval**"]
 ], note: "Cholinergic arousal does the reverse of GABA: it speeds the rhythm and opens the gates." },
 { type: "p", text: "The same model gives proposed roles to **acetylcholine**, **dopamine**, **GABA** and **serotonin**, among others. Each link between regions is marked as excitatory or inhibitory. These transmitters and roles are **hypotheses**." },
 { type: "callout", kind: "exam", title: "Inverse solution", text: "The step that estimates **intracranial sources from scalp EEG** is the **inverse solution**. VARETA and sLORETA are two ways to do it with voxel norms." },
 { type: "callout", kind: "pearl", title: "Speed is the strength", text: "Only **EEG and MEG** follow brain activity in **milliseconds**. Choose them when timing matters more than fine anatomy." },
 { type: "callout", kind: "caution", title: "Probable, not certain", text: "The image shows the **mathematically most probable** source on an **average** brain. It is not a picture of this patient's own anatomy." }
]},
{ id: "s0707a-b3", title: "Regions of interest and what they show", blocks: [
 { type: "p", text: "Each voxel in a source image carries its own significance value. These values can be summed up for a **region of interest (ROI)** to show where one patient's brain is most abnormal." },
 { type: "table", caption: "Two ways to choose a region of interest", head: ["Feature", "Anatomy first", "Significance first"], rows: [
  ["Starting point", "A named region from an atlas such as **Talairach**", "A **threshold**, for example P below .05"],
  ["Method", "Gather all voxels that lie in the region", "**Delete** every voxel below the threshold, then see what is left"],
  ["Result", "**Mean, median** or percentage of significant voxels", "Region **named afterward** from a matched stereotaxic atlas"],
  ["ROI is defined by", "**Location**", "**Size of the deviation**"]
 ]},
 { type: "list", title: "Scoring and comparing", items: [
  "Severity can be scored by **adding up the Z scores** of all voxels in the ROI.",
  "It can also be scored by **counting the voxels** above threshold.",
  "Scores **before and after treatment** could then be compared to judge benefit.",
  "**Statistical probability mapping (SPM)** and **nonparametric mapping (SnPM)**, familiar from fMRI, are other options."
 ]},
 { type: "table", caption: "Source images in three groups", wide: true, head: ["Figure", "Who", "Band", "Main finding"], rows: [
  ["7.7-7", "One patient with **Alzheimer disease**; voxels with Z below **3.29** removed (P below .001)", "Theta 4.3 Hz; beta 17 Hz", "Theta **excess** in **hippocampal and parahippocampal** regions; beta deficit in frontal cortex"],
  ["7.7-8", "Older adults with **subjective complaints only** (GDS 2), three groups of **5**", "Theta 4.3 Hz", "Baseline theta excess compared by later outcome at **5 to 7 years**"],
  ["7.7-9", "**77** people with pain", "5.46 to 9.36 Hz", "**Overactivation**; no deactivation in the image"]
 ]},
 { type: "h", text: "Looking ahead from subjective complaints" },
 { type: "p", text: "In Figure 7.7-8 every older adult had complaints but **no measurable deficit** at the start. Over follow-up one group **stayed stable**, one declined to **mild cognitive impairment** and one converted to **Alzheimer disease** (GDS 4 to 6). Regions of increasing abnormality included **parietal-temporal cortex**, the **hippocampus** and the **parahippocampus**, in keeping with other imaging." },
 { type: "h", text: "Possible uses" },
 { type: "list", items: [
  "An **adjunct** to diagnosis and choice of treatment.",
  "Checks on **bioavailability** and drug effect, and a tool in **drug development**.",
  "A guide for **magnetic resonance spectroscopy (MRS)**, which measures **metabolites, transmitters and ions** in a chosen region. This pairing might one day become routine."
 ]},
 { type: "callout", kind: "exam", title: "Alzheimer pattern", text: "In the Alzheimer example the greatest **theta excess** lies in the **hippocampal and parahippocampal** regions." },
 { type: "callout", kind: "pearl", title: "EEG says where, MRS says what", text: "A qEEG source image can point to **where** function is abnormal. MRS can then ask **which chemical** has changed there." },
 { type: "callout", kind: "caution", title: "Very small groups", text: "The images that separate stable from declining older adults come from only **5 people per group**. They cannot tell one worried patient what will happen." }
]},
{ id: "s0707a-b4", title: "qEEG biomarkers of psychiatric diagnoses", blocks: [
 { type: "p", text: "A departure from the norm implies **dysregulation**, either local or across a network. Researchers report that a **high proportion** of patients in every diagnostic group show significant qEEG deviations. Many papers go further and say the profiles can suggest the **most probable DSM diagnosis**." },
 { type: "list", title: "Roles claimed for a qEEG biomarker", items: [
  "An **adjunct** to diagnosis, not a replacement.",
  "**Staging**, as in dementia, where greater abnormality goes with greater cognitive impairment.",
  "Help in **choosing** treatment and in **measuring** the response."
 ]},
 { type: "p", text: "Dementia shows the staging idea well. Moving from mild impairment to Alzheimer disease, relative **theta rises further**, relative **beta falls further** and the **mean frequency slows**." },
 { type: "h", text: "How a classifier is built" },
 { type: "p", text: "Picture each patient as a dot in signal space. If a disorder has a distinctive profile, its patients form a **swarm** in one region, and another disorder forms a swarm elsewhere (Figure 7.7-11). A classifier looks for the best way to **separate the swarms**." },
 { type: "defs", title: "Classifier tools", items: [
  ["Genetic algorithm", "An **evolutionary** search with a random element. New candidate solutions build on the **best earlier ones**."],
  ["Logistic regression", "One of the standard statistical tools used for group separation."],
  ["Support vector machine (SVM)", "A **machine learning** option for separating groups."],
  ["Neural network", "Another machine learning option."]
 ]},
 { type: "steps", title: "Genetic algorithm, start to finish", items: [
  ["Search", "Try many sets of features, with some **randomness** at each round."],
  ["Select", "Let strong performers **shape the next round**."],
  ["Weight", "Combine the final features into a **weighted score**."],
  ["Threshold", "Compare the score with a cutoff taken from the **receiver operating characteristic (ROC) curve**."],
  ["Report", "Give the **probability** that the person belongs to a group."]
 ]},
 { type: "p", text: "Published algorithms are judged by sensitivity, specificity, **area under the curve (AUC)** and predictive values. Proponents state that results **equal or exceed** accepted tests such as **CT** for stroke or traumatic brain injury and **MRI with diffusion tensor imaging (DTI)** for concussion." },
 { type: "h", text: "Concussion as a model" },
 { type: "list", items: [
  "The main contributors to the concussion biomarker are **connectivity** features. This fits what is known of the injury.",
  "The biomarker **correlates with DTI** findings, which suggests that it reflects **white matter tract** dysfunction.",
  "Links between qEEG and advanced imaging in other groups have led to the idea that qEEG could **stand in for neuroimaging**, above all at the **point of care**."
 ]},
 { type: "callout", kind: "exam", title: "Standing in psychiatric diagnosis", text: "qEEG is a **research tool** and is **not accepted for psychiatric diagnosis** by the American Academy of Neurology and the American Clinical Neurophysiology Society (**1997**). The Academy advised against using it to confirm ADHD in **2016**. Diagnosis rests on **clinical evaluation** (see the update)." },
 { type: "callout", kind: "exam", title: "Concussion biomarker", text: "Its key features are **connectivity** measures, and it correlates with **DTI** evidence of **white matter** dysfunction." },
 { type: "callout", kind: "pearl", title: "Three signs of slowing", text: "Group data in dementia show **more theta, less beta and a slower mean frequency** together." },
 { type: "callout", kind: "caution", title: "Strong claims, interested sources", text: "Claims that qEEG matches CT or MRI come from researchers who **advance the method**. Accuracy in a study sample does not make it a stand-alone test for your patient." }
]},
{ id: "s0707a-b5", title: "Subtypes inside one diagnosis", blocks: [
 { type: "p", text: "Two patients with the same DSM diagnosis often respond differently to the **same drug**. One explanation is that similar symptoms hide **different pathophysiology**. qEEG subtyping tries to expose this **heterogeneity**." },
 { type: "table", caption: "Two levels of similarity (Figure 7.7-12)", head: ["Level", "What it captures", "What it yields"], rows: [
  ["**First order**", "Shared features that produce similar overall symptoms", "The **DSM diagnosis**"],
  ["**Second order**", "Finer differences among patients in the same swarm", "**Subtypes** that may matter for treatment"]
 ], note: "The diagram shows subtypes A and B within disease Y, and C and D within disease X." },
 { type: "p", text: "A \"feature\" need not be a single measure. It can be a **composite**, such as a **ratio**. Another example is cordance, a connectivity measure that links regions." },
 { type: "p", text: "Diagnosis still rests largely on **clinical evaluation**, except where a dual diagnosis is in question. For this reason the **most useful** role of qEEG may lie in **subtyping** rather than in diagnosis." },
 { type: "table", caption: "Where qEEG subtyping has been studied", head: ["Condition", "What subtypes were linked to"], rows: [
  ["ADHD", "Good or poor response to **stimulants**; response to **nonstimulants**"],
  ["OCD", "Response to **SSRIs**"],
  ["Crack-cocaine dependence", "Likelihood of **relapse**"],
  ["Psychosis or schizophrenia", "Different **pathophysiologic profiles**"],
  ["Healthy older adults", "Future **cognitive decline**"],
  ["Depressed state", "Response to **antidepressants**"],
  ["Concussion", "**Rapid or prolonged** recovery"]
 ]},
 { type: "h", text: "Example: six clusters in psychosis" },
 { type: "p", text: "Cluster analysis of **377** patients, all psychotic, gave **six** subtypes (Figure 7.7-10). Images were made with **VARETA**. Every cluster mixed several **DSM-IV-TR or ICD-10** diagnoses: alcoholism, depression, and schizophrenia that was medicated, unmedicated or first episode and never medicated." },
 { type: "table", caption: "Excess and deficit across the six clusters", head: ["Feature", "Excess activity", "Deficient activity"], rows: [
  ["Frequencies", "**Wide** range", "**Narrow** range, in the **mid to high alpha** band"],
  ["Brain regions", "**Diverse**", "**Very consistent**"],
  ["Suggested meaning", "**Several** upregulated transmitters", "**Few, or even one**, downregulated transmitter"]
 ], note: "Cluster sizes 1 to 6: 53, 93, 65, 24, 110 and 32." },
 { type: "callout", kind: "exam", title: "Same symptoms, different brains", text: "qEEG **cluster analysis** reveals **pathophysiologic heterogeneity** within one diagnosis. This may explain variable drug response." },
 { type: "callout", kind: "pearl", title: "Clusters cross diagnoses", text: "In the psychosis study, each cluster held **more than one diagnosis**. Physiology and DSM labels did not line up one to one." },
 { type: "callout", kind: "caution", title: "Transmitters were inferred", text: "No transmitter was measured in the cluster study. The idea of a **single downregulated transmitter** is a **suggestion** drawn from EEG patterns." }
]},
{ id: "s0707a-b6", title: "qEEG in attention-deficit/hyperactivity disorder", blocks: [
 { type: "p", text: "qEEG has been studied widely as an **adjunct** in children, adolescents and young adults with attention and learning problems. Studies report high accuracy in separating ADHD from **healthy controls**, from **learning disabilities**, and medication **responders from nonresponders**. Adding **behavioral measures** improved sensitivity for long-term response." },
 { type: "defs", title: "Features used in ADHD", items: [
  ["Theta/beta ratio (TBR)", "Rises when **theta increases and beta decreases**."],
  ["Alpha peak frequency (APF)", "A **low frontal** value predicted **nonresponse to methylphenidate**."],
  ["Alpha reactivity", "The change in alpha between **eyes closed** and **eyes open**. It is **smaller in ADHD**, which supports a problem of **arousal**."],
  ["Frontal theta activity and cordance", "Further features used to tell groups apart."]
 ]},
 { type: "h", text: "What the pooled evidence says" },
 { type: "table", caption: "Meta-analyses in ADHD", head: ["Topic", "Evidence", "Finding"], rows: [
  ["TBR", "About 1,250 patients, DSM-IV-TR", "**Not a reliable diagnostic** trait. It had **prognostic** value for stimulants, neurofeedback or both in a substantial subgroup"],
  ["Neurofeedback: symptoms", "5 studies, about 300 patients", "Some aspects of ADHD improved (see the update)"],
  ["Neurofeedback: durability", "Compared with nonactive controls", "More sustained effect, for at least 6 months after treatment (see the update)"],
  ["Drug and nondrug treatments", "**Bayesian network** meta-analysis in children and adolescents", "Weak evidence for single treatments over placebo. Combinations, such as behavioral therapy with a stimulant, were superior to placebo"]
 ]},
 { type: "h", text: "Subtypes" },
 { type: "p", text: "DSM-5 describes ADHD across the life span and keeps the symptom groups of **inattention, hyperactivity and impulsivity**. Some qEEG studies report **suggestive** differences between these profiles. Cluster analysis has also found subtypes with different sources on **VARETA**." },
 { type: "table", caption: "Two ADHD clusters on source imaging", head: ["Feature", "Alpha-excess cluster", "Theta-excess cluster"], rows: [
  ["Peak abnormality", "**11 Hz** (high alpha)", "**5.4 Hz** (theta)"],
  ["Main location", "**Cortex**, most in the **right parietal** region", "**Temporal cortex and hippocampus**"]
 ]},
 { type: "p", text: "Early studies link subtype with treatment response. **Larger samples** are still needed." },
 { type: "h", text: "Neurofeedback" },
 { type: "p", text: "**Neurofeedback (NFB)** based on qEEG or qEEG sources is a growing nondrug treatment. Early work suggests that protocols could be **matched to a patient's qEEG**. Whether it can stand alone as a **first-line** treatment, and for which subtypes, is **still being studied**." },
 { type: "p", text: "In 2004 the American Academy of Pediatrics stated in a report that methods such as quantitative EEG will make the brain basis and the behavior of ADHD easier to document, and so improve understanding and treatment." },
 { type: "callout", kind: "exam", title: "Theta/beta ratio", text: "TBR is **not** a reliable **diagnostic** marker of ADHD. Its value in the pooled data was **prognostic**, in a subgroup. ADHD is a **clinical diagnosis**, and the ratio should not be used to confirm it outside research (see the update under qEEG biomarkers)." },
 { type: "callout", kind: "pearl", title: "Low frontal alpha peak", text: "A **low frontal APF** has predicted a poor response to **methylphenidate**." },
 { type: "callout", kind: "caution", title: "Who rated the outcome?", text: "The lasting benefit of neurofeedback was seen against **nonactive** controls. Ratings by people who probably **did not know who was treated** show **no improvement** in ADHD symptoms. It should **not replace** medication or behavioral treatment (see the update)." }
]}
]
})
