/* Section 7.7a, Quantitative Electroencephalography I: Methods and Diagnostic Applications: high yield (bold text becomes a blank in "Hide key facts" mode). Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-07a", "highYield", [
  {
    "id": "hy0707a-a1",
    "topic": "History of qEEG",
    "items": [
      "**Hans Berger**, a German psychiatrist, made the first human EEG recording in **1924** and published it in **1929** (see the update).",
      "For over half a century the main clinical use of EEG was **seizure disorders**.",
      "The **International 10/20 System** places **19** electrodes on the scalp.",
      "10/20 positions are **percentages of arcs** on the head, so they do not depend on head size.",
      "The front-to-back reference points of the 10/20 system are the **nasion and inion**.",
      "Each 10/20 site lies roughly over a functional region or **Brodmann area**.",
      "Digital EEG began to replace analog machines around **1970**.",
      "The feature that defined early qEEG was the **power spectrum**.",
      "Absolute power is an **amount**; relative power is a **percentage of the total**.",
      "Relationships of activity between regions are called **connectivity**.",
      "Recent qEEG methods borrow from **genomics, proteomics and machine learning**."
    ]
  },
  {
    "id": "hy0707a-a2",
    "topic": "qEEG uses and database",
    "items": [
      "The pioneer of neurometric qEEG was **E. Roy John**.",
      "The large reference database sits at **New York University School of Medicine**.",
      "It holds over **15,000 examinations**.",
      "Its recordings were collected from **1980 to 2015**.",
      "Besides EEG it stores **event-related potentials**.",
      "Recordings are kept **unprocessed** so that new algorithms can be tested.",
      "A deviant profile may help with **diagnosis, course or treatment response**.",
      "Subtypes within one DSM diagnosis are sought with **cluster analysis**.",
      "Profiles that separate known diagnostic groups are sought with **machine learning classifiers**.",
      "Certain qEEG changes track loss of awareness and **reverse** when it returns."
    ]
  },
  {
    "id": "hy0707a-a3",
    "topic": "Ground state and norms",
    "items": [
      "Norms describe a person who is **alert, at rest, in a quiet, dim room**.",
      "In the neurometric model, the resting spectrum is regulated by a **genetically based homeostatic system**.",
      "Norms cover **6 to 90 years**, with extension to the **first year of life**.",
      "The relative power surface at Pz was built from **456** healthy people.",
      "Norm equations treat age as **continuous**, so each person is compared with norms for an **exact age**.",
      "Regulation also covers **coherence** and **power symmetry** within and between hemispheres.",
      "An abnormal DMN is postulated in **autism, schizophrenia, ADHD, posttraumatic stress and Alzheimer disease**.",
      "Visually chosen bands were later supported by **principal component analysis**.",
      "Very narrow bands are **0.39 or 1.0 Hz** wide.",
      "Modern arrays reach **256** electrodes, and the frequencies studied now go as high as **1 kHz**.",
      "The network active when attention is off the outside world is the **default mode network**.",
      "DMN regions: **medial frontal, inferior parietal, hippocampus and medial temporal, posterior cingulate**.",
      "DMN **hubs** have strong internal and weak external correlations."
    ]
  },
  {
    "id": "hy0707a-a4",
    "topic": "Neurometric steps",
    "items": [
      "Analysis needs EEG that is **free of artifact**.",
      "Log transforms make feature distributions more **Gaussian**.",
      "Expected values come from **age regression**.",
      "A **Z score** is distance from the age norm in standard deviations.",
      "The Z score approach matches how laboratories report **blood tests**.",
      "Z scores allow **parametric** statistics.",
      "The **Mahalanobis distance** corrects for correlated features.",
      "A composite of several measures is called a **brain state vector**.",
      "A pattern normal for a younger child is a **maturational lag**.",
      "A pattern abnormal at every age is a **developmental deviation**.",
      "Telling a lag from a deviation may affect **prognosis and treatment**."
    ]
  },
  {
    "id": "hy0707a-a5",
    "topic": "Reading qEEG maps",
    "items": [
      "Z of plus or minus **1.96** corresponds to **P below .05**.",
      "**Black** on the group maps means no deviation.",
      "**Red to yellow** means excess; **blue to light green** means deficit.",
      "On the maps the nose points **up** and the left side of the brain is on the **left**.",
      "For group maps, multiply the hue's Z value by the **square root of N**.",
      "**Mean frequency** divides the power in a band into equal halves.",
      "Coherence, phase and asymmetry are **connectivity** measures.",
      "Entropy and fractal dimension are **complexity** measures.",
      "Power may shift with **oxygen flow, glucose metabolism or brain edema**.",
      "Abnormality increases from **mild cognitive impairment to Alzheimer disease**.",
      "Complexity measures are especially useful in **anesthesia, TBI and PTSD**."
    ]
  },
  {
    "id": "hy0707a-a6",
    "topic": "EEG generators",
    "items": [
      "Alpha arises from **thalamic pacemaker neurons**.",
      "The **nucleus reticularis** wraps the thalamus and releases **GABA**.",
      "GABA **hyperpolarizes** the pacemakers and slows them toward **theta**.",
      "Arousal acts through **cholinergic** output of the ascending reticular activating system.",
      "Released from inhibition, pacemakers speed up toward **beta**.",
      "Delta arises from **cortical** neurons.",
      "Excess delta suggests **deafferentation, ischemia or raised intracranial pressure**.",
      "Certain drugs and substance use can **lower** delta.",
      "Beta and gamma reflect **thalamocortical and corticocortical** exchange.",
      "The dorsal striatum serves **sensorimotor integration**.",
      "The ventral striatum and amygdala serve **emotional state**.",
      "Theta carrying phase-locked **gamma** reflects memory retrieval through the **hippocampus**."
    ]
  },
  {
    "id": "hy0707a-b1",
    "topic": "Signal space",
    "items": [
      "In signal space the **origin** is the healthy value for age.",
      "Vector **length** shows **severity**.",
      "Vector **direction** shows the **type** of pathophysiology.",
      "**Discriminant analysis** is a stepwise classifier that separates diagnoses.",
      "Electrophysiologic subtypes are also called **phenotypes**.",
      "Excess synchrony between regions is **hypercoherence**.",
      "The theta band has been correlated with **cognitive decline** in older adults.",
      "**FP1** is the **left frontopolar** electrode site.",
      "**C3** is left central, **P3** left parietal and **Pz** midline parietal.",
      "A coherence map in early decline might act as a **baseline** for follow-up."
    ]
  },
  {
    "id": "hy0707a-b2",
    "topic": "Source localization",
    "items": [
      "Estimating inner sources from scalp EEG is the **inverse solution**.",
      "The reference atlas comes from the **Montreal Neurological Institute**.",
      "That atlas averages the MRI anatomy of **300** normal brains.",
      "An average atlas removes the need for an **individual MRI**.",
      "Two methods with voxel norms: **VARETA** and **sLORETA**.",
      "EEG and **MEG** have **millisecond** time resolution.",
      "qEEG imaging is **portable** and free of **radiation**.",
      "Accuracy claims rest on **coregistration** with MRI, fMRI, PET and SPECT.",
      "The **exogenous** system carries sensory input through thalamocortical relay neurons.",
      "The **endogenous** system reads out memory and emotional state.",
      "Theta has **two** origins: slowed thalamic alpha and limbic memory retrieval.",
      "GABA tends to **close** the thalamic gates; cholinergic arousal **opens** them."
    ]
  },
  {
    "id": "hy0707a-b3",
    "topic": "Regions of interest",
    "items": [
      "An ROI can be chosen by **anatomy** or by **significance**.",
      "**Talairach** is an atlas used for anatomical ROIs.",
      "A Z cutoff of **3.29** corresponds to **P below .001**.",
      "ROI severity: **sum the Z scores** or **count the voxels** above threshold.",
      "**SPM** and **SnPM** are statistical mapping methods shared with fMRI.",
      "In Alzheimer disease the peak theta excess was **hippocampal and parahippocampal**.",
      "An atlas-based ROI can be summarized by the **mean, median or percentage** of significant voxels.",
      "One imaging study began with older adults who had **subjective complaints only** and no measurable deficit.",
      "They were followed for **5 to 7 years**.",
      "The pain group of **77** showed overactivation at **5.46 to 9.36 Hz**.",
      "**MRS** measures metabolites, transmitters and ions in a region."
    ]
  },
  {
    "id": "hy0707a-b4",
    "topic": "Diagnostic biomarkers",
    "items": [
      "qEEG is **not accepted** for psychiatric diagnosis by neurology bodies (**AAN and ACNS 1997; AAN 2016**) (see the update).",
      "Roles still under research are **staging**, **treatment choice** and **measuring response**.",
      "Suspected seizures, delirium or another medical cause call for a **standard EEG**, not qEEG (see the update).",
      "Patients sharing a profile form a **swarm** in signal space.",
      "A **genetic algorithm** evolves new solutions from high performers.",
      "**SVM** stands for **support vector machine**.",
      "Classifier cutoffs come from the **ROC curve**.",
      "**AUC** summarizes how well a classifier separates groups.",
      "Concussion biomarkers rely mainly on **connectivity** features.",
      "The concussion biomarker correlates with **DTI**, a measure of **white matter** tracts."
    ]
  },
  {
    "id": "hy0707a-b5",
    "topic": "qEEG subtypes",
    "items": [
      "Variable drug response within one diagnosis suggests **heterogeneous pathophysiology**.",
      "**First-order** similarity yields the DSM diagnosis.",
      "**Second-order** differences yield subtypes.",
      "qEEG may be more useful for **subtyping** than for diagnosis.",
      "In OCD, subtypes were linked to **SSRI** response.",
      "In crack-cocaine dependence, subtypes were linked to **relapse**.",
      "In concussion, qEEG was linked to **rapid or prolonged recovery**.",
      "The psychosis study had **377** patients and **six** clusters.",
      "Psychosis clusters shared a deficit in the **mid to high alpha** band.",
      "Their excess activity was spread over **many** frequencies and regions.",
      "The psychosis images were made with **VARETA**."
    ]
  },
  {
    "id": "hy0707a-b6",
    "topic": "qEEG in ADHD",
    "items": [
      "**TBR** is the **theta/beta ratio**.",
      "TBR is **not** a reliable diagnostic trait. ADHD stays a **clinical diagnosis** (see the update).",
      "In pooled data TBR had **prognostic** value for stimulant outcome in a subgroup.",
      "**Low frontal alpha peak frequency** predicted nonresponse to **methylphenidate**.",
      "Alpha reactivity compares **eyes closed** with **eyes open**.",
      "Alpha reactivity is **reduced** in ADHD and points to altered **arousal**.",
      "Alpha-excess cluster: **11 Hz**, mainly **right parietal cortex**.",
      "Theta-excess cluster: **5.4 Hz**, **temporal cortex and hippocampus**.",
      "Neurofeedback did **not** improve ADHD symptoms on **probably blinded** ratings in **38** randomized trials (see the update).",
      "Favorable neurofeedback results come mostly from raters who **knew about the treatment** (see the update).",
      "Links between ADHD qEEG subtype and treatment response are **preliminary**.",
      "Adding **behavioral measures** to qEEG raised sensitivity for long-term response."
    ]
  }
]);
