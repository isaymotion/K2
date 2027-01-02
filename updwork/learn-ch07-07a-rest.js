({
 "domains": {},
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
})
