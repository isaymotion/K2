/* Chapter 7.7a learning layer: wrong-answer explanations (aligned with each case's choices; "" for the correct one), end-of-section checks, pre-test, board-domain overrides and visual summaries.
   Source: Kaplan & Sadock's Synopsis of Psychiatry, 12th ed., Chapter 7.7a, and the post-publication updates in this chapter. */
KS.add("ch07-07a", "learning", {
 "pretest": [
  "c0707a-aa02",
  "c0707a-aa15",
  "c0707a-aa20",
  "c0707a-aa25",
  "c0707a-bb01",
  "c0707a-bb08",
  "c0707a-bb20",
  "c0707a-bb24"
 ],
 "domains": {},
 "whyNot": {
  "c0707a-aa01": [
   "A seizure focus does not dictate where the 10/20 electrodes go. The layout is standard, with each site fixed by proportions of the head.",
   "Fixed centimeter spacing would put electrodes over different regions in her small head and his large one. The system uses percentages of measured arcs for that reason.",
   "",
   "The standard layout keeps 19 electrodes for both people. What scales with head size is the distance between sites.",
   "The 10/20 system covers the scalp as a whole, along arcs from ear to ear and from nasion to inion, and is not confined to the frontal lobes."
  ],
  "c0707a-aa02": [
   "",
   "Coherence describes how activity at two sites is related. It says nothing about theta as a share of total power at one site.",
   "Fractal dimension is a nonlinear complexity measure. A band's proportion of total power is a frequency measure.",
   "Absolute power is the amount in microvolts squared, and the stem says that amount is normal.",
   "Phase is a connectivity measure between electrode pairs, not a band's share of total power."
  ],
  "c0707a-aa03": [
   "Total spectral power sums activity across the spectrum. By itself it does not compare the left side with the right.",
   "Narrow band resolution concerns how finely frequencies are divided. The report here compares two mirror-image regions in the alpha band.",
   "Entropy measures the complexity of a signal, not a difference between hemispheres.",
   "",
   "Mean frequency is the point that splits a band's power in half. It does not express a left-right difference in amount of alpha."
  ],
  "c0707a-aa04": [
   "",
   "qEEG is computed from the ordinary scalp recording, so the electrodes are still needed.",
   "Numbers from qEEG can support an assessment but cannot prove a DSM diagnosis, which rests on clinical evaluation.",
   "The electrodes still record at the surface. Deep sources can only be estimated mathematically, not recorded directly.",
   "The analysis adds to visual reading and does not stand in for the history, which remains central to interpretation."
  ],
  "c0707a-aa05": [
   "Changing electrode placement alters how signals are recorded, but it does not sort patients into subgroups.",
   "Reading analog tracings by eye gives a visual judgment and is poorly suited to finding hidden physiological groups among 120 people.",
   "A log transform only brings feature values closer to a normal distribution. It prepares data and forms no groups.",
   "Age regression sets the value expected for each person's age. It does not search for subtypes within the diagnosis.",
   ""
  ],
  "c0707a-aa06": [
   "Spread to every band is not what happens on waking. The deviations tied to loss of awareness go back once awareness returns.",
   "",
   "The changes linked to unconsciousness are not fixed. They disappear as consciousness comes back.",
   "Nothing in this monitoring pattern indicates a seizure. The expected course on waking is a return toward the earlier state.",
   "A transient pattern under anesthesia is not a dementia marker. It tracks the level of awareness."
  ],
  "c0707a-aa07": [
   "No seizure is in question. The aim of this study is to forecast who will improve on a drug.",
   "",
   "Staging applies to conditions such as dementia, where abnormality grows with impairment. The question here is response to an SSRI.",
   "Depth of anesthesia concerns loss of awareness during sedation, whereas this is an awake, drug-free baseline before treatment.",
   "Maturational lag is a developmental pattern that would be normal in a younger child. It does not address SSRI response in an adult."
  ],
  "c0707a-aa08": [
   "Anesthesia recordings are one part of the database and would not let an algorithm be run on old stroke tracings.",
   "Yearly updating of diagnoses is not what makes reanalysis possible, and a new algorithm needs the signal itself.",
   "Printed maps are finished outputs. A new algorithm cannot be run on a picture.",
   "Z scores are summaries already computed by older methods, so new features could not be extracted from them.",
   ""
  ],
  "c0707a-aa09": [
   "Norms cover ages 6 to 90 years and reach into infancy, so a 28-year-old is well within range.",
   "Beta can be measured in an awake person and is part of the standard neurometric bands.",
   "Nothing limits resting norms to women. The expected values are set by age.",
   "",
   "The standard neurometric recording uses the 19 electrodes of the 10/20 system. A 256-electrode array is not a requirement."
  ],
  "c0707a-aa10": [
   "Finer frequency steps do not make an interview unnecessary. Diagnosis still rests on clinical evaluation.",
   "EEG records electrical activity at any bandwidth. It does not measure neurotransmitters directly.",
   "Narrow band values are still judged against what is expected for age, so the norms remain necessary.",
   "",
   "Electrodes are still needed to record the signal. The finer analysis changes only how that signal is divided."
  ],
  "c0707a-aa11": [
   "The primary visual network handles incoming visual input. With no task and a wandering mind, attention is not on the outside world.",
   "A cerebellar motor loop serves movement and coordination, which this resting task does not call for.",
   "",
   "The primary motor network is engaged by movement. Lying still and daydreaming does not recruit it in particular.",
   "The auditory network processes sound. The state described is inward mental activity."
  ],
  "c0707a-aa12": [
   "",
   "Primary auditory cortex is a sensory area and is not among the default mode regions.",
   "The cerebellar vermis serves posture and coordination and is not one of the main default mode hubs.",
   "The substantia nigra is a midbrain nucleus tied to movement, not a default mode region.",
   "Primary motor cortex drives voluntary movement and is not part of the default mode network."
  ],
  "c0707a-aa13": [
   "Norms start well below 18, covering ages 6 to 90 years and extending into infancy, so a boy of 9 and a half can be assessed.",
   "",
   "A single pooled child norm would ignore maturation. The regression equations give an expected value for his precise age.",
   "Repeat testing can track change, but a first recording can already be compared with the age-predicted norm.",
   "Adult values would make normal immaturity look abnormal. His comparison is with what is expected at his own age."
  ],
  "c0707a-aa14": [
   "A group average map summarizes many people and is not a step in cleaning one man's recording.",
   "The Mahalanobis distance is computed last, from Z scores. Contaminated data would carry the blink and muscle artifact into it.",
   "Turning values into percentages gives relative power but leaves the blink and muscle activity in the signal.",
   "",
   "Age regression is applied to features after they have been extracted from a clean sample."
  ],
  "c0707a-aa15": [
   "Deafferentation is loss of input to cortex, linked to excess delta. The stem describes a pattern that is healthy at a younger age.",
   "",
   "A regression artifact would be a statistical error. It is not the name for a pattern that matches a younger child's normal brain activity.",
   "Hypercoherence is excess synchrony between regions. The stem is about the age at which a pattern would be normal.",
   "A developmental deviation would not be normal at any age, whereas this pattern is typical of a healthy 5-year-old."
  ],
  "c0707a-aa16": [
   "Alpha reactivity is the change in alpha between eyes closed and eyes open, not a pattern defined by its absence in healthy children.",
   "An age-appropriate variant would be found in healthy children of some matching age, and this pattern is not seen at any.",
   "",
   "A maturational lag would be normal in a younger child. This pattern has no healthy counterpart at any age.",
   "The default mode network is a normal resting brain system, not a label for an abnormal developmental pattern."
  ],
  "c0707a-aa17": [
   "Mean frequency is the point dividing a band's power in half. It does not combine Z scores or adjust for their correlation.",
   "A log transform normalizes the distribution of each feature before Z scoring. It does not remove overlap between features.",
   "Relative power is one feature, a band's share of the total, and cannot correct a sum of correlated abnormalities.",
   "",
   "Interhemispheric phase is a connectivity measure between paired sites, not a way to merge correlated scores."
  ],
  "c0707a-aa18": [
   "Cluster analysis looks for subtypes after features have been scored. It does not fix a skewed distribution.",
   "Removing delta would discard information. Skew is handled by transforming the values, not by deleting them.",
   "Mixing a patient's values with controls would dilute the very difference being measured and leaves the skew in place.",
   "",
   "A color map is an output drawn from Z values, so it comes after normalization and age regression."
  ],
  "c0707a-aa19": [
   "A Z score is not a frequency in hertz. It states how far a value lies from the age norm.",
   "The score of 3 refers to distance from the expected value for frontal theta, not to a count of electrodes.",
   "Three standard deviations is not three times the normal amount. The Z scale measures distance relative to the spread in healthy people.",
   "A Z score does not give a risk of dementia. It reflects how unlikely the value would be in a healthy person of that age.",
   ""
  ],
  "c0707a-aa20": [
   "No departure from the age norm is shown as black, not light green.",
   "",
   "The color scale encodes Z values and does not mark eye movement. Artifact should be removed before maps are made.",
   "An excess would appear red, orange or yellow. Green lies on the deficit side of the scale.",
   "The color shows the direction of deviation for the measure mapped, here posterior alpha, and light green means less than expected rather than an increase."
  ],
  "c0707a-aa21": [
   "Z scores can be negative, which simply means the value falls below the expected mean.",
   "",
   "The expected range at P of .05 lies within plus or minus 1.96, and minus 2.1 falls outside it.",
   "An excess would carry a positive Z score. The minus sign places this value below the norm.",
   "The square root of N adjustment applies to group average maps. One woman's score is read directly."
  ],
  "c0707a-aa22": [
   "Theta does not vanish with progression. Relative theta rises further as Alzheimer disease develops.",
   "The changes are not confined to gamma. They are clearest in theta, beta and mean frequency.",
   "Black means no deviation from the norm, so a return to black would suggest improvement rather than progression.",
   "",
   "Group maps do separate the two stages, with milder abnormality in mild cognitive impairment than in Alzheimer disease."
  ],
  "c0707a-aa23": [
   "Relative beta power at one site describes local frequency content, not how two regions communicate.",
   "Absolute delta at a single electrode measures amount of slow activity in one place and gives no information about links.",
   "Mean frequency of alpha shows where the band's power is centered. It is not a connectivity measure.",
   "",
   "Total spectral power is an overall amount of activity and does not relate one region to another."
  ],
  "c0707a-aa24": [
   "",
   "Mean frequency is a spectral measure that splits band power in half, not a nonlinear index of disorganization.",
   "Relative alpha power is a band's share of total power and comes from ordinary frequency analysis.",
   "Power asymmetry compares amounts between paired sites. It is not a complexity measure.",
   "Absolute theta power is the amount of activity in one band, a frequency measure rather than a nonlinear one."
  ],
  "c0707a-aa25": [
   "Attention goes with faster rhythms and does not explain excess delta in a drowsy man with headache and vomiting.",
   "A resting, alert adult is dominated by alpha, not excess delta, and this man is becoming drowsy.",
   "",
   "Memory retrieval is linked to theta carrying gamma, not to an excess of delta.",
   "Cholinergic arousal depolarizes thalamic pacemakers and speeds the rhythm toward beta, the opposite of slowing."
  ],
  "c0707a-aa26": [
   "The model places alpha pacemakers in the thalamus, and extra GABA slows them rather than moving alpha generation to the cerebellum.",
   "",
   "Depolarization and a shift to beta follow cholinergic arousal, which opposes the GABA brake.",
   "Gamma is a fast rhythm attributed to thalamocortical and corticocortical exchange. Inhibiting the pacemakers pushes frequency down.",
   "The nucleus reticularis acts on the pacemakers by releasing GABA and is the target of cholinergic input, so an effect is expected."
  ],
  "c0707a-aa27": [
   "Limbic outflow through the cingulate carries theta tied to memory and emotion, not the speeding that comes with arousal.",
   "",
   "Inhibiting sensory relay nuclei would hinder incoming information. Hearing her name arouses the thalamus instead.",
   "Deafferentation is a loss of cortical input associated with delta slowing, the reverse of alerting.",
   "GABA from the nucleus reticularis is the brake that slows alpha toward theta. Arousal opposes it."
  ],
  "c0707a-aa28": [
   "",
   "Ischemia is linked to excess delta, not to theta with phase-locked gamma during recall.",
   "Sleep onset is not what this pattern marks. The volunteer is actively recalling an event.",
   "The dorsal striatum takes part in sensorimotor integration, whereas this task is recall of a memory.",
   "Inhibition of the thalamus can slow alpha toward theta, but theta coupled to gamma during recall is read as a sign of memory retrieval."
  ],
  "c0707a-aa29": [
   "Delta from 0.5 to 3.5 Hz is a standard scalp EEG rhythm and can be measured.",
   "",
   "A low delta value is not a sign of focused attention, and in this setting substance use may be the reason.",
   "Delta is attributed mainly to cortical neurons, not generated only in the thalamus.",
   "A lower than expected value may be due to substance use, so it cannot exclude injury."
  ],
  "c0707a-bb01": [
   "Nothing suggests artifact. Two vectors sharing a direction and differing in length can be interpreted directly.",
   "This reverses the comparison. The longer vector is hers, so the greater severity is hers.",
   "The origin stands for the age norm. A vector with length has moved away from it.",
   "",
   "Different types of abnormality would show as different directions, and these two vectors point the same way."
  ],
  "c0707a-bb02": [
   "Maturational lag is a developmental pattern that would be normal in a younger child, not a name for excess synchrony in a 64-year-old.",
   "A relative power deficit concerns a band's share of total power, not synchrony between sites.",
   "The finding involves theta synchronization, not a shortage of beta activity.",
   "Alpha reactivity is the change in alpha between eyes closed and eyes open.",
   ""
  ],
  "c0707a-bb03": [
   "",
   "Magnetic resonance spectroscopy measures metabolites and transmitters in a brain region. It is not a classification function.",
   "Neurofeedback is a nondrug treatment, not a method for assigning patients to diagnostic groups.",
   "Visual reading of one channel gives no rule for separating two known groups.",
   "Cluster analysis without labels searches for unknown subgroups. Here the two diagnoses are already known."
  ],
  "c0707a-bb04": [
   "An abnormal coherence finding cannot rule out decline, and if anything it is a departure from the norm.",
   "A coherence map shows how activity at different sites is related. It does not measure the volume of the hippocampus.",
   "",
   "The map carries no dosing information for any medicine.",
   "One map with increased synchrony cannot prove Alzheimer disease, which needs clinical evaluation."
  ],
  "c0707a-bb05": [
   "",
   "CT shows structure rather than function, uses radiation and needs a scanner.",
   "PET needs a fixed scanner and exposes the patient to radiation from a tracer.",
   "fMRI avoids ionizing radiation but requires lying still inside a fixed scanner, which this clinic lacks.",
   "SPECT requires a camera and a radioactive tracer, so it fails on both portability and radiation."
  ],
  "c0707a-bb06": [
   "fMRI follows activity more slowly and cannot order responses within a few hundred milliseconds.",
   "SPECT is far too slow to resolve events on a millisecond scale.",
   "Structural MRI shows anatomy and does not record the timing of responses.",
   "",
   "PET builds its image over a much longer period than the 200 milliseconds of interest."
  ],
  "c0707a-bb07": [
   "Brodmann areas are a naming scheme. The image is displayed on slices of an MRI atlas, not on a drawing alone.",
   "Another patient's CT is not used as the template for source images.",
   "A skull film shows bone and is not the anatomy onto which sources are registered.",
   "The stem gives no fMRI and she has never had an MRI. The method does not depend on her own scans.",
   ""
  ],
  "c0707a-bb08": [
   "",
   "Age regression supplies the expected value for age but does not estimate where inside the brain a signal arose.",
   "qEEG source imaging uses no contrast injection. It is calculated from the scalp recording.",
   "A log transform normalizes the distribution of values and gives no location in depth.",
   "Opening the eyes changes the recording condition. It does not convert scalp signals into inner sources."
  ],
  "c0707a-bb09": [
   "A same-day MRI is not needed, and an anatomical scan would not say whether activity departs from the norm for age.",
   "Scalp qEEG does not record directly from deep nuclei. Deep activity is estimated.",
   "Source images have low spatial resolution, well short of MRI.",
   "Tracers are used in PET and SPECT. qEEG source imaging involves no injection.",
   ""
  ],
  "c0707a-bb10": [
   "P below .01 is a looser threshold than the one set here, so it would not require a Z as high as 3.29.",
   "",
   "P below .5 would be an extremely loose threshold, far below a Z of 3.29.",
   "P below .05 corresponds to a Z of 1.96. A cutoff of 3.29 is much stricter.",
   "P below .1 is looser still than .05 and would not require a Z as high as 3.29."
  ],
  "c0707a-bb11": [
   "Primary visual cortex was not the site of greatest theta excess in the Alzheimer example.",
   "Primary motor cortex is not where the example placed the maximum theta excess.",
   "",
   "The cerebellar hemispheres were not the focus of theta excess in this example.",
   "The brainstem was not the reported site. The excess centered on medial temporal memory structures."
  ],
  "c0707a-bb12": [
   "A genetic algorithm searches for feature sets that classify patients. It does not define a region of interest.",
   "A threshold approach first removes voxels below a significance cutoff, while this clinician wants all voxels regardless of significance.",
   "Cluster analysis groups patients into subtypes. Here a named structure in one patient is being summarized.",
   "",
   "Spectroscopy measures chemicals in a region and is not a way of selecting voxels in a qEEG image."
  ],
  "c0707a-bb13": [
   "The image is not a proven predictor. The comparison behind it was a small research sample.",
   "",
   "Theta excess cannot be called always benign, since higher baseline theta was studied in relation to later decline.",
   "Source imaging can display theta. Theta at 4.3 Hz is what the published images show.",
   "An image cannot replace follow-up of cognition, which is how decline is actually observed."
  ],
  "c0707a-bb14": [
   "CT shows structure and uses radiation. It does not measure neurotransmitters.",
   "Diffusion tensor imaging assesses white matter tracts, not neurotransmitter levels.",
   "Repeating the scalp EEG gives more electrical data but no chemical measurement.",
   "Structural MRI shows anatomy in the region, not its chemistry.",
   ""
  ],
  "c0707a-bb15": [
   "The number of electrodes is a recording detail and provides no cutoff for group membership.",
   "",
   "Alpha peak height is a single EEG feature, not a decision threshold for a combined weighted score.",
   "Relatives' scores do not define the cutoff. It comes from how well the score separates the study groups.",
   "Age is handled earlier, when features are compared with norms. The weighted score is not judged against his age in years."
  ],
  "c0707a-bb16": [
   "",
   "Alpha peak frequency has been studied in ADHD and is not the main contributor to the concussion biomarker.",
   "The theta/beta ratio is an ADHD feature, not the core of the concussion measure.",
   "Delta at one site is a local power value and would not capture disrupted links between regions.",
   "Total spectral power is an overall amount and does not reflect how regions are connected."
  ],
  "c0707a-bb17": [
   "Dopamine transporter SPECT assesses dopamine nerve terminals, not the white matter tracts linking regions.",
   "Cerebral angiography shows blood vessels, not white matter integrity.",
   "CT of the sinuses examines the paranasal sinuses and says nothing about brain tracts.",
   "",
   "A skull radiograph shows bone and cannot assess brain tissue."
  ],
  "c0707a-bb18": [
   "",
   "Logistic regression is a standard statistical method for separating groups. It does not evolve feature sets through rounds of random variation and inheritance.",
   "Statistical probability mapping tests voxels in images and is not an evolutionary search for features.",
   "Age regression predicts the mean and spread expected at a given age. It does not choose feature sets for a classifier.",
   "Principal component analysis finds independent sources of variance in data. It does not breed new candidate sets from the best earlier ones."
  ],
  "c0707a-bb19": [
   "A classifier result cannot be accepted without an interview, because it is at most an aid to clinical assessment.",
   "CT shows brain structure and cannot take the place of the interview in assessing low mood.",
   "No age cutoff makes a qEEG classifier sufficient for psychiatric diagnosis.",
   "Repeating a test until it reads normal is not a diagnostic method and would mislead.",
   ""
  ],
  "c0707a-bb20": [
   "Both meet the criteria with similar symptoms, and a difference in drug response alone does not show misdiagnosis.",
   "The two men are 25 and 28, and subtyping does not explain their different response by age.",
   "One of them did respond to the SSRI, so the claim that these drugs do not act on the brain cannot account for the case.",
   "qEEG subtyping starts from the view that there are physiological differences, the opposite of saying OCD has no biological basis.",
   ""
  ],
  "c0707a-bb21": [
   "",
   "The shared deficit was in the mid to high alpha range, not in beta limited to the cerebellum.",
   "Delta was not the shared deficit across the six clusters. The consistent one lay within alpha.",
   "Gamma was not the narrow band of deficiency common to the clusters.",
   "Theta was not the consistent deficit. Deficient activity fell mainly in mid to high alpha."
  ],
  "c0707a-bb22": [
   "The deficit was in fact very consistent across clusters. It was the excess activity that differed widely.",
   "No lumbar puncture was part of the analysis, which rested on EEG and VARETA images.",
   "The six clusters showed excesses and deficits, so they were not normal.",
   "All 377 people in the analysis were psychotic patients, not healthy volunteers.",
   ""
  ],
  "c0707a-bb23": [
   "",
   "Response to stimulants is a subtyping question studied in ADHD, not in crack-cocaine dependence.",
   "Need for a pacemaker is a cardiac decision and is not something qEEG subtyping has addressed.",
   "Age at first use is a matter of history, not an outcome that subtypes were used to predict.",
   "Stroke risk is not among the outcomes linked to subtypes in cocaine dependence."
  ],
  "c0707a-bb24": [
   "A high ratio cannot confirm ADHD, and the assessment is still incomplete.",
   "The ratio does not prove that medication will fail. In pooled data it had some prognostic value only in a subgroup.",
   "The result cannot rule the disorder out either, since the diagnosis is made clinically.",
   "",
   "A high theta/beta ratio does not establish a learning disability."
  ],
  "c0707a-bb25": [
   "",
   "Alpha peak frequency has not been offered here as a predictor of epilepsy.",
   "This reverses the reported direction. A low frontal value went with poor response to methylphenidate.",
   "The finding was not reported to forecast recovery without treatment.",
   "The reported link concerns methylphenidate, not response to behavioral therapy."
  ],
  "c0707a-bb26": [
   "Reduced change in alpha between eye conditions is not a measure of hippocampal size.",
   "He can be tested with eyes open and closed, and smaller alpha change in ADHD is not read as loss of primary vision.",
   "White matter shearing belongs to head injury and is studied with connectivity features, not alpha reactivity in ADHD.",
   "Raised intracranial pressure is linked to excess delta, not to reduced alpha reactivity.",
   ""
  ],
  "c0707a-bb27": [
   "The occipital pole was not the main site in the theta-excess cluster.",
   "Right parietal cortex was where the alpha-excess cluster, peaking at 11 Hz, was most abnormal.",
   "The cerebellar vermis was not the reported location for either ADHD cluster.",
   "Primary motor cortex was not the location linked to the 5.4 Hz cluster.",
   ""
  ],
  "c0707a-bb28": [
   "Proof in adults cannot be claimed, and in trials of people with ADHD probably blinded ratings showed no symptom benefit.",
   "",
   "The evidence does not support dropping behavioral treatment in favor of neurofeedback.",
   "A high theta/beta ratio has not been shown to guarantee that neurofeedback will work, and it does not justify stopping medication.",
   "Neurofeedback is not a proven first-line treatment. Its standalone role is unsettled and blinded ratings are unfavorable."
  ],
  "c0707a-bb29": [
   "Skull radiographs show bone and add nothing to the prediction of treatment response.",
   "Removing age norms would lose the adjustment for development that makes the features interpretable in children.",
   "A tracer injection belongs to nuclear imaging and was not what improved sensitivity.",
   "Fewer electrodes would give less information, not a more sensitive prediction.",
   ""
  ]
 },
 "checks": {
  "s0707a-a1": [
   {
    "q": "Who recorded the first human EEG, and when was it done and published?",
    "a": "**Hans Berger**, a German psychiatrist, recorded it in **1924** and published in **1929**."
   },
   {
    "q": "How does absolute power differ from relative power, and why does the difference matter?",
    "a": "Absolute power is the amount in a band at one electrode; relative power is that band's **percentage of total power**. Relative power can rise **just because other bands fall**."
   },
   {
    "q": "Why does the International 10/20 System work for any head size?",
    "a": "Electrodes sit at **10 or 20 percent** steps of head circumference and of arcs across the head, so placement is **proportional** rather than fixed in centimeters."
   }
  ],
  "s0707a-a2": [
   {
    "q": "What is the difference between a machine learning classifier and cluster analysis in qEEG research?",
    "a": "A classifier looks for a distinctive profile in patients who **share a known DSM diagnosis**. Cluster analysis searches for **hidden subtypes within one diagnosis**."
   },
   {
    "q": "How large is the New York University qEEG database, and why are its files kept unprocessed?",
    "a": "It holds **more than 15,000 examinations** gathered from 1980 to 2015. Unprocessed files let **new algorithms and hypotheses** be tested on old recordings."
   },
   {
    "q": "What three uses have been proposed for an abnormal qEEG profile?",
    "a": "**Diagnostic**, **prognostic** (how the condition evolves) and **treatment response**."
   }
  ],
  "s0707a-a3": [
   {
    "q": "Under what conditions is the neurometric ground state defined?",
    "a": "The person is **awake and resting** in a calm room with **low light**."
   },
   {
    "q": "What ages do the qEEG norms cover, and how is age handled?",
    "a": "Norms span **6 to 90 years** and now reach into the **first year of life**. Age is treated as **continuous**, so the patient is compared at their exact age."
   },
   {
    "q": "Name the main regions of the default mode network.",
    "a": "The **posterior cingulate**, **medial frontal** areas, the **hippocampus** with the medial temporal lobe, and the **inferior parietal lobule**."
   }
  ],
  "s0707a-a4": [
   {
    "q": "After artifact removal and feature extraction, what are the three analytic steps of neurometrics?",
    "a": "**Log transform** to approach a Gaussian distribution, **age regression with Z scoring**, then **combination** into a multivariate measure such as a Mahalanobis distance."
   },
   {
    "q": "What does a Mahalanobis distance correct for?",
    "a": "It removes **overlap among correlated features**, so one abnormality is not counted twice."
   },
   {
    "q": "How do maturational lag and developmental deviation differ?",
    "a": "A lag would be **normal in a younger child**; a deviation is **not normal at any age**."
   }
  ],
  "s0707a-a5": [
   {
    "q": "On qEEG color maps, what do black, hot colors and cool colors mean?",
    "a": "**Black** is no departure from the age norm, **red, orange and yellow** are significant excess, and **blue to light green** are significant deficit."
   },
   {
    "q": "How do you estimate the significance of a color on a group average map?",
    "a": "Multiply the Z value the color stands for by the **square root of the number of people** in the group."
   },
   {
    "q": "What does Z of plus or minus 1.96 signify, and how are the head maps oriented?",
    "a": "It corresponds to **P below .05**. Maps are drawn **nose up**, with the **left hemisphere on the left**."
   }
  ],
  "s0707a-a6": [
   {
    "q": "How does cortical input slow alpha toward theta?",
    "a": "The cortex signals the **nucleus reticularis**, which releases **GABA** onto thalamic pacemakers, **hyperpolarizing** them so they fire more slowly."
   },
   {
    "q": "What speeds the thalamic pacemakers toward beta during arousal?",
    "a": "The **ascending reticular activating system** sends **cholinergic** output that opposes the GABA brake, so pacemaker neurons **depolarize**."
   },
   {
    "q": "What should excess delta make you think of?",
    "a": "**Deafferentation, ischemia or raised intracranial pressure**, so look for a structural or medical cause."
   }
  ],
  "s0707a-b1": [
   {
    "q": "In the brain signal space, what do the length and direction of a patient's vector represent?",
    "a": "**Length** is the severity of deviation; **direction** is the kind of abnormality. The origin is the norm for age."
   },
   {
    "q": "On a theta coherence map in early cognitive decline, theta is abnormally tightly synchronized between FP1 and distant sites. What is this called, and is it abnormal?",
    "a": "It is **hypercoherence**, which is a **deviation from the norm** just as low coherence is. It could serve as a baseline for repeat testing."
   },
   {
    "q": "Which method separates one diagnosis from another, and which finds subtypes inside a diagnosis?",
    "a": "**Classifier functions** such as discriminant analysis separate diagnoses; **cluster analysis** finds subtypes."
   }
  ],
  "s0707a-b2": [
   {
    "q": "What is the inverse solution, and which two methods apply it with voxel norms?",
    "a": "It works backward from scalp signals to the **most probable intracranial sources**. The two methods are **VARETA** and **sLORETA**."
   },
   {
    "q": "What advantage do EEG and MEG have over fMRI, PET and SPECT, and what is the trade-off for qEEG source images?",
    "a": "They resolve activity in **milliseconds**, but qEEG source images have **low spatial resolution**."
   },
   {
    "q": "Does a patient need an individual MRI for qEEG source imaging?",
    "a": "**No**. Electrode positions are registered to a probabilistic **Montreal Neurological Institute atlas** built from **300 normal brains**."
   }
  ],
  "s0707a-b3": [
   {
    "q": "What are the two ways of choosing a region of interest in a source image?",
    "a": "**Anatomy first** takes a named atlas region; **significance first** applies a threshold such as P below .05 and names what remains."
   },
   {
    "q": "In the single Alzheimer disease example, where was the theta excess and what was deficient?",
    "a": "Theta excess lay in **hippocampal and parahippocampal regions**, with a **beta deficit in frontal cortex**."
   },
   {
    "q": "Why can the images of older adults with subjective complaints not predict an individual's course?",
    "a": "They come from groups of only **5 people** each: stable, declined to mild cognitive impairment, and converted to Alzheimer disease."
   }
  ],
  "s0707a-b4": [
   {
    "q": "Is qEEG accepted for psychiatric diagnosis?",
    "a": "**No**. Professional bodies have not accepted it; the AAN and American Clinical Neurophysiology Society called it **investigational** in 1997, and qEEG groups disputed that. Diagnosis rests on clinical evaluation."
   },
   {
    "q": "What did the AAN advise in 2016 about the theta/beta ratio in ADHD?",
    "a": "Not to use it to **confirm ADHD** outside research, because early group differences **did not replicate**."
   },
   {
    "q": "What features mainly drive the qEEG concussion biomarker, and what does it correlate with?",
    "a": "Mainly **connectivity** features; it correlates with **DTI** findings, suggesting white matter tract dysfunction."
   }
  ],
  "s0707a-b5": [
   {
    "q": "Why might qEEG be more useful for subtyping than for diagnosis?",
    "a": "Diagnosis still rests largely on **clinical evaluation**, while subtyping may expose **different pathophysiology** behind similar symptoms and explain variable drug response."
   },
   {
    "q": "What did cluster analysis of 377 psychotic patients show?",
    "a": "It gave **six subtypes**, and every cluster **mixed several diagnoses**."
   },
   {
    "q": "In the psychosis clusters, how did deficient activity differ from excess activity, and what is the caveat?",
    "a": "Deficits fell in a **narrow mid to high alpha range** in very consistent regions, suggesting few or one downregulated transmitter. **No transmitter was measured**."
   }
  ],
  "s0707a-b6": [
   {
    "q": "What did pooled data show about the theta/beta ratio in ADHD?",
    "a": "It is **not a reliable diagnostic trait**; it had **prognostic value** for stimulants, neurofeedback or both in a substantial subgroup."
   },
   {
    "q": "What did a 2025 meta-analysis find for neurofeedback in ADHD when raters probably did not know who was treated?",
    "a": "**No improvement in ADHD symptoms** (standardized mean difference **0.04**); only processing speed improved slightly. It should not replace medication or behavioral treatment."
   },
   {
    "q": "Which qEEG finding predicted nonresponse to methylphenidate?",
    "a": "A **low frontal alpha peak frequency**."
   }
  ]
 },
 "visuals": [
  {
   "sec": "s0707a-a1",
   "block": {
    "type": "chronology",
    "title": "From the first human EEG to today's evidence on qEEG",
    "events": [
     {
      "year": 1924,
      "label": "Hans Berger makes the first human EEG recording"
     },
     {
      "year": 1929,
      "label": "Berger publishes the recording"
     },
     {
      "year": 1970,
      "label": "Around this year, computers begin to record and analyze EEG"
     },
     {
      "year": 1980,
      "label": "The New York University qEEG database begins; it runs to 2015"
     },
     {
      "year": 1997,
      "label": "Neurology and neurophysiology bodies call qEEG investigational for psychiatric disorders"
     },
     {
      "year": 2013,
      "label": "FDA clears a theta/beta ratio device as an aid beside a full ADHD evaluation"
     },
     {
      "year": 2016,
      "label": "American Academy of Neurology advises against using the ratio to confirm ADHD outside research"
     },
     {
      "year": 2025,
      "label": "Meta-analysis of 38 trials finds no neurofeedback benefit on probably blinded ratings"
     }
    ],
    "note": "Dates from 1924, 1929, 1997, 2013, 2016 and 2025 are in the update boxes of this entry."
   }
  }
 ]
});
