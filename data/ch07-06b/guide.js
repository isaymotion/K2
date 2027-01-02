/* Section 7.6b, Medical Assessment and Laboratory Testing II: Drug Testing, Imaging and Treatment Monitoring: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-06b", "guide", {
  "intro": "Tests in psychiatry do two jobs: they find a medical cause behind the symptoms, and they keep treatment safe. This entry starts with urine drug windows, toxins and overdose, then covers CT, MRI, EEG and sleep studies. It ends with ECT clearance, the ECG, metabolic checks, and the levels and blood tests that each major psychotropic needs.",
  "objectives": [
    "Interpret a urine drug screen against the detection window of each drug",
    "Recognize common toxic exposures and time the blood level after an acetaminophen overdose",
    "Choose between CT, MRI and EEG from the clinical question, and state the limits of each",
    "Prepare a patient for ECT and identify the risk factors that make a long QTc dangerous",
    "Plan baseline and follow-up metabolic monitoring for a patient on an antipsychotic",
    "Monitor clozapine safely and tell myocarditis from neuroleptic malignant syndrome",
    "Apply serum targets and safety tests for lithium, valproate, carbamazepine and antidepressants"
  ],
  "parts": [
    {
      "title": "Drug Testing, Brain Imaging, EEG and Safety Monitoring",
      "sections": [
        {
          "id": "s0706b-a1",
          "title": "Urine Drug Windows and the Alcohol Workup",
          "blocks": [
            {
              "type": "p",
              "text": "A urine screen only answers the question if the sample is taken inside the drug's detection window. The window is only **6 to 8 hours** for cocaine itself but **3 weeks** for a long-acting barbiturate."
            },
            {
              "type": "table",
              "caption": "How long drugs stay detectable in urine (Table 7.6-1)",
              "head": [
                "Drug",
                "Detection window",
                "Group"
              ],
              "rows": [
                [
                  "Alcohol",
                  "7 to 12 hours",
                  "Under a day"
                ],
                [
                  "Cocaine (parent drug)",
                  "**6 to 8 hours**",
                  "Under a day"
                ],
                [
                  "Cocaine metabolites",
                  "**2 to 4 days**",
                  "Days"
                ],
                [
                  "Barbiturate, short-acting",
                  "**24 hours**",
                  "About a day"
                ],
                [
                  "Barbiturate, long-acting",
                  "**3 weeks**",
                  "Weeks"
                ],
                [
                  "Codeine",
                  "**48 hours**",
                  "Days"
                ],
                [
                  "Heroin",
                  "**36 to 72 hours**",
                  "Days"
                ],
                [
                  "Morphine",
                  "**48 to 72 hours**",
                  "Days"
                ],
                [
                  "Amphetamine",
                  "**48 to 72 hours**",
                  "Days"
                ],
                [
                  "Benzodiazepine",
                  "3 days",
                  "Days"
                ],
                [
                  "Methadone",
                  "**3 days**",
                  "Days"
                ],
                [
                  "Marijuana",
                  "2 to 7 days",
                  "Up to a week"
                ],
                [
                  "Methaqualone",
                  "**7 days**",
                  "A week"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Two windows for cocaine",
              "text": "Cocaine itself is gone in **6 to 8 hours**, but its **metabolites** persist for **2 to 4 days**. Look for the metabolite when use was yesterday or the day before."
            },
            {
              "type": "h",
              "text": "Withdrawal depends on the fall, not on zero"
            },
            {
              "type": "p",
              "text": "Many people expect alcohol withdrawal only when the blood alcohol level (BAL) is almost zero. In chronic users it can start at a **much higher BAL**, because both the **size and the speed of the drop** matter. Someone who lives every day at **250 mg/dL** may begin to withdraw at **150 mg/dL**."
            },
            {
              "type": "list",
              "title": "Recognizing and treating withdrawal",
              "items": [
                "Signs are raised **blood pressure**, raised **pulse** and a **tremor**.",
                "They are common when the serum alcohol level is **low or falling fast**.",
                "**Benzodiazepines** may be needed to stop progression to **alcohol withdrawal delirium**, a medical emergency that can kill.",
                "Heavy drinkers may need **correspondingly large** benzodiazepine doses.",
                "If the BAL is probably low or undetectable, **reassess often** so that symptoms are caught before they build."
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A positive BAL does not exclude withdrawal",
              "text": "Do not be reassured by a measurable alcohol level in a tremulous, hypertensive, tachycardic drinker. Withdrawal can begin while the BAL is **still well above zero**."
            },
            {
              "type": "table",
              "caption": "Common tests in alcohol use disorder",
              "head": [
                "Test",
                "What it shows"
              ],
              "rows": [
                [
                  "CBC",
                  "**MCV** and **RDW** (the spread of red cell size), looking for a **macrocytic** pattern"
                ],
                [
                  "Electrolytes",
                  "**Magnesium** and **potassium**, which are often low"
                ],
                [
                  "GGT",
                  "Sensitive for acute alcohol misuse; may also be high in alcoholic liver disease"
                ],
                [
                  "AST and ALT",
                  "Both rise in alcoholic liver disease, usually with an AST to ALT ratio of **2:1 or more**"
                ],
                [
                  "Carbohydrate-deficient transferrin (CDT)",
                  "May help to identify **chronic heavy** drinking"
                ],
                [
                  "Total protein, albumin, PT",
                  "**Nutrition** and **liver function**"
                ],
                [
                  "Folate and thiamine",
                  "**Deficiency** is frequent"
                ],
                [
                  "Urine toxicology",
                  "**Other drugs** that complete the clinical picture"
                ]
              ],
              "note": "Alcohol abuse and alcohol dependence are older labels; the current DSM term is alcohol use disorder."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Read the liver enzymes as a pattern",
              "text": "An AST that is at least **twice** the ALT points toward **alcoholic liver disease**. A high GGT and a macrocytic blood count add weight."
            }
          ]
        },
        {
          "id": "s0706b-a2",
          "title": "Environmental Toxins and Volatile Solvents",
          "blocks": [
            {
              "type": "p",
              "text": "Toxins can look like a psychiatric illness. Ask about **occupation** and **hobbies**, two common settings for exposure, and then pick the sample that fits the suspected toxin."
            },
            {
              "type": "table",
              "caption": "Metals: presentation and sample",
              "head": [
                "Metal",
                "Presentation",
                "Where to find it"
              ],
              "rows": [
                [
                  "Aluminum",
                  "A **dementia-like** state",
                  "Urine or blood"
                ],
                [
                  "Arsenic",
                  "Fatigue, loss of consciousness, **anemia**, **hair loss**",
                  "Urine, blood, hair"
                ],
                [
                  "Manganese",
                  "Delirium, confusion, **parkinsonian** syndrome",
                  "Urine, blood, hair"
                ],
                [
                  "Mercury",
                  "Apathy, **poor memory**, **lability**, headache, fatigue",
                  "Urine, blood, hair"
                ],
                [
                  "Lead",
                  "**Encephalopathy**, irritability, apathy, anorexia",
                  "**Blood lead level**; free erythrocyte protoporphyrin"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Two lead tests, two time frames",
              "text": "The **blood lead level** detects toxicity within a window of **a few weeks**. For a longer view, **free erythrocyte protoporphyrin** looks back over the **past 3 months**."
            },
            {
              "type": "h",
              "text": "Organic compounds"
            },
            {
              "type": "p",
              "text": "Heavy contact with organic compounds such as **insecticides** may change behavior. As printed, many insecticides are strongly anticholinergic, the clue is a cluster of blurred vision, a dry mouth, urinary retention and constipation, and no laboratory test is readily available. **Do not use that description for organophosphate and carbamate insecticides**: they inhibit cholinesterase and cause **cholinergic** toxicity, the opposite picture (see the update). A **poison control center** can help to find a facility that does the testing."
            },
            {
              "type": "h",
              "text": "Inhaled volatile substances"
            },
            {
              "type": "defs",
              "title": "What is inhaled",
              "items": [
                [
                  "Volatile solvents",
                  "**Glue, gasoline, correction fluid** and **paint thinner** are the ones most often misused."
                ],
                [
                  "Aerosol propellants",
                  "From **whipped cream** cans, **deodorant** and **cleaning** sprays."
                ],
                [
                  "Nitrites",
                  "**Amyl nitrite** (street name **poppers**) and **butyl nitrite** (street name **rush**)."
                ],
                [
                  "Anesthetic gases",
                  "**Chloroform, ether** and **nitrous oxide**."
                ]
              ]
            },
            {
              "type": "list",
              "title": "Harms of solvent misuse",
              "items": [
                "Long-term use is linked to injury of the **brain, liver, kidneys, lungs, heart, bone marrow** and **blood**.",
                "**Hypoxia** or **anoxia** may occur.",
                "Look for **tremor**, slurred or **scanning** speech, poor **short-term memory** and other cognitive loss.",
                "**Cardiac arrhythmias** are possible.",
                "**Toluene**, found in many glues, paints and cleaners, has been linked on MRI to **brain atrophy** and a blurred **gray-white matter** boundary.",
                "**Butyl nitrite** has caused **methemoglobinemia**.",
                "Chronic use is linked to **panic attacks**, an **organic personality disorder**, and weaker **working memory** and **executive function**."
              ]
            },
            {
              "type": "steps",
              "title": "Managing solvent inhalation",
              "items": [
                [
                  "Remove",
                  "**Cut off access** to the substance."
                ],
                [
                  "Clear",
                  "Let the chemical leave through the **lungs**."
                ],
                [
                  "Oxygenate",
                  "Give **supplemental oxygen** for hypoxia. It also speeds **clearance** of the inhaled chemical."
                ],
                [
                  "Protect the heart",
                  "An **antiarrhythmic** may be needed."
                ],
                [
                  "Prevent relapse",
                  "Refer to a **sobriety program** for long-term benefit."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Oxygen does two jobs",
              "text": "In solvent inhalation, oxygen corrects the **hypoxia** and also helps the patient **breathe off** the chemical."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Check the rhythm",
              "text": "Solvent misuse can trigger **arrhythmias** as well as hypoxia. A drowsy teenager who smells of glue needs **heart and oxygen** checks, not only a drug talk."
            },
            {
              "type": "update",
              "year": 2025,
              "title": "Correction: organophosphate and carbamate insecticides cause cholinergic toxicity",
              "text": "These insecticides **inhibit cholinesterase**, so acetylcholine builds up. The picture is **cholinergic**, the opposite of anticholinergic: a muscarinic toxidrome with **bronchorrhea and bronchospasm, pinpoint pupils and sweating**, plus nicotinic signs such as **muscle cramps, fasciculations and weakness**, and confusion, seizures or coma in severe cases. Diagnosis is clinical, supported by the response to atropine; **red cell cholinesterase activity** can be measured by some laboratories and reflects severity with organophosphates (it can be misleadingly normal with carbamates). Treatment is **atropine**, titrated to dry the airways, and **pralidoxime** for neuromuscular toxicity, with decontamination. An anticholinergic picture (dry skin, dilated pupils, urinary retention, delirium) points to a different cause.",
              "source": "MSD Manual Professional Edition, Organophosphate poisoning and carbamate poisoning; EPA, Recognition and Management of Pesticide Poisonings, 6th ed."
            }
          ]
        },
        {
          "id": "s0706b-a3",
          "title": "Acetaminophen and Salicylate Overdose",
          "blocks": [
            {
              "type": "p",
              "text": "Overdose with acetaminophen or a salicylate, deliberate or accidental, needs a medical and laboratory workup. Send **ingestion labs** in any patient with altered mental status, above all when there is a history of **suicide attempts** or **suicidal ideation**."
            },
            {
              "type": "h",
              "text": "Acetaminophen"
            },
            {
              "type": "p",
              "text": "Acetaminophen is among the drugs most often taken in deliberate overdose, and it is a common cause of overdose death. The main danger is **liver injury** and **acute hepatic failure**; some patients also develop **acute renal failure**. A dose of 4 g can lead to acute hepatic failure (see the update for the usual toxic dose). People with **chronic alcohol misuse** may be especially vulnerable."
            },
            {
              "type": "steps",
              "title": "How the liver is injured and rescued",
              "items": [
                [
                  "Saturation",
                  "The usual routes, **sulfate** and **glucuronide** conjugation, are overwhelmed."
                ],
                [
                  "Toxic metabolite",
                  "Large amounts of a **toxic metabolite** build up."
                ],
                [
                  "Detoxification",
                  "**Glutathione** can inactivate it."
                ],
                [
                  "Rescue",
                  "**Acetylcysteine** (Mucomyst) keeps **glutathione** at a useful level and so protects the liver. It has to be given **promptly**."
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Laboratory sequence after acetaminophen",
              "items": [
                [
                  "Bind the drug",
                  "**Activated charcoal** binds acetaminophen well and is often given together with acetylcysteine."
                ],
                [
                  "Time the level",
                  "Draw the plasma level **at least 4 hours** after ingestion."
                ],
                [
                  "High level",
                  "Give the **full course** of acetylcysteine."
                ],
                [
                  "Low level",
                  "Acetylcysteine need not be started or continued. This holds only after a **single** overdose at a **known time** (see the update)."
                ],
                [
                  "Follow the liver",
                  "If the level suggests risk to the liver, check **AST, ALT, PT and bilirubin** every **24 hours** until at least **96 hours** after ingestion."
                ],
                [
                  "Stop",
                  "Normal results through **96 hours** mean no more testing is needed."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The 4-hour rule",
              "text": "An acetaminophen level is drawn **no earlier than 4 hours** after the overdose. The antidote is **acetylcysteine**, which works by maintaining **glutathione**. A low level is reassuring only after a **single** overdose at a **known time**; if the time is unknown or the doses were staggered, do not withhold the antidote because of it (see the update)."
            },
            {
              "type": "h",
              "text": "Salicylates"
            },
            {
              "type": "p",
              "text": "Aspirin overdose is **less common** than acetaminophen overdose but can be fatal. In adults, **10 to 30 g** may kill. Not every case is a suicide attempt: patients with **chronic inflammation** or **chronic pain** may take large amounts for relief."
            },
            {
              "type": "table",
              "caption": "Acetaminophen and salicylate overdose compared",
              "head": [
                "Feature",
                "Acetaminophen",
                "Salicylate"
              ],
              "rows": [
                [
                  "Frequency in overdose",
                  "**Very common**",
                  "Less common"
                ],
                [
                  "Main organ threat",
                  "**Liver**, sometimes kidney",
                  "**Acid-base balance**, brain and lungs"
                ],
                [
                  "Key level",
                  "Plasma level at **4 hours or later**",
                  "Symptoms in most above **40 mg/dL**, which equals **2.9 mmol/L**"
                ],
                [
                  "Common signs",
                  "Liver injury is tracked with **AST, ALT, PT and bilirubin**",
                  "**Tachypnea, tinnitus**, nausea, vomiting"
                ],
                [
                  "Severe picture",
                  "Acute **hepatic failure**",
                  "**Hyperthermia**, altered mental status, **pulmonary edema**, death"
                ],
                [
                  "Treatment",
                  "**Acetylcysteine**, often with activated charcoal",
                  "**Multiple-dose** activated charcoal and **sodium bicarbonate** to alkalinize"
                ],
                [
                  "Escalation",
                  "Serial liver tests to **96 hours**",
                  "**Hemodialysis**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Indications for hemodialysis in salicylate overdose",
              "items": [
                "A level above 7.2 mmol/L",
                "**Renal failure**",
                "**Altered mental status**",
                "**Pulmonary edema**"
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ringing ears and fast breathing",
              "text": "**Tinnitus** plus **tachypnea** in a patient with chronic pain should make you ask about **aspirin**, even when there was no wish to die."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Watch the units",
              "text": "Salicylate results may be reported in mg/dL or mmol/L. Toxic symptoms are expected above **40 mg/dL**, which is **2.9 mmol/L**. Read the unit before you read the number."
            },
            {
              "type": "update",
              "year": 2023,
              "title": "Acetaminophen: the toxic dose and how to read a level",
              "text": "**4 g a day is the usual maximum therapeutic dose**, not the toxic threshold. Acute toxicity generally needs about **150 mg/kg (roughly 7.5 to 10 g in an adult) within 24 hours**, though some toxicologists treat at lower amounts. A level is read on the **Rumack-Matthew nomogram**, which needs a level drawn **at least 4 hours after a single acute ingestion** with a **known time**. If the time is unknown, or the overdose was repeated or staggered, **the nomogram cannot be used**, and a low level does not rule out the need for treatment: suspected repeated overdose should get **acetylcysteine as soon as possible**. Acetylcysteine works best when started **within 8 hours**. A 2023 United States and Canada consensus statement revised the nomogram and defined acute ingestion as presentation 4 to 24 hours after the overdose began. Because acetaminophen overdose is often silent at first, check a level in **every intentional ingestion**, and involve the poison center or toxicology service.",
              "source": "MSD Manual Professional Edition, Acetaminophen poisoning; 2023 US and Canada consensus statement on acetaminophen poisoning (JAMA Netw Open); StatPearls, Acetaminophen toxicity"
            }
          ]
        },
        {
          "id": "s0706b-a4",
          "title": "Brain Imaging: When to Scan and Why",
          "blocks": [
            {
              "type": "p",
              "text": "Brain imaging comes in two kinds. **Structural** imaging shows the shape of the brain without an invasive procedure. **Functional** imaging maps where particular **biochemical processes** are taking place."
            },
            {
              "type": "table",
              "caption": "Structural and functional imaging",
              "head": [
                "Feature",
                "Structural",
                "Functional"
              ],
              "rows": [
                [
                  "What it shows",
                  "**Morphology**",
                  "Spatial pattern of **biochemical activity**"
                ],
                [
                  "Methods",
                  "**X-ray, CT, MRI**",
                  "**PET, SPECT, fMRI, MRS**"
                ],
                [
                  "Clinical status",
                  "Used to find or exclude **nonpsychiatric** disease",
                  "Mostly **research** tools; PET is a limited exception"
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Functional abbreviations",
              "items": [
                [
                  "PET",
                  "Positron emission tomography, the one with limited routine clinical use."
                ],
                [
                  "SPECT",
                  "**Single-photon** emission computed tomography."
                ],
                [
                  "fMRI",
                  "**Functional** MRI. It measures **blood oxygenation** while the person does a task in the scanner."
                ],
                [
                  "MRS",
                  "Magnetic resonance **spectroscopy**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Scans do not make psychiatric diagnoses",
              "text": "Structural imaging is used to **find or rule out nonpsychiatric disease**. Attempts to sort psychiatric illnesses into subtypes by structural scan have **not** given clinically useful data."
            },
            {
              "type": "h",
              "text": "Choosing between CT and MRI"
            },
            {
              "type": "p",
              "text": "CT is usually **cheaper** and **easier to get**, which makes it a fair screening test. Even so, most clinicians start from a **hypothesis**: the clinical question decides which scan to order."
            },
            {
              "type": "h",
              "text": "Dementia"
            },
            {
              "type": "p",
              "text": "Scanning in dementia is debated, because many scans show nothing of clinical importance. Possible findings are **white matter lesions** and **atrophy**, which may be focal or generalized, and both are **nonspecific**."
            },
            {
              "type": "table",
              "caption": "Two views on imaging in dementia",
              "head": [
                "Position",
                "Who should be scanned"
              ],
              "rows": [
                [
                  "Screen everyone",
                  "All patients at first diagnosis, with a noncontrast MRI or CT"
                ],
                [
                  "Scan selectively",
                  "Those with a higher chance of a finding: under 60 years, focal neurologic signs, or recent onset"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Delirium"
            },
            {
              "type": "list",
              "items": [
                "Imaging is **unlikely to change management**, especially with no **head trauma**, no **loss of consciousness** and no **focal signs**.",
                "It may be done if the patient **does not improve with treatment** or is poorly **alert or responsive**.",
                "A scan may show factors that **predispose** to delirium. Finding the actual **cause** this way is less common."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Predisposing is not causing",
              "text": "An abnormal scan in a delirious patient may explain **vulnerability** only. Keep looking for the **cause**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Functional scans are not ready for routine use",
              "text": "fMRI work has found **possible biomarkers** of treatment response, which might one day help to **personalize** care when combined with other measures. Other work suggests imaging may support a **bottom-up**, neurophysiologic definition of mental illness in place of the present **symptom-based** one. These remain **research** ideas."
            }
          ]
        },
        {
          "id": "s0706b-a5",
          "title": "MRI and CT: Strengths, Limits and Contraindications",
          "blocks": [
            {
              "type": "p",
              "text": "Both scans look for structural lesions behind a change in behavior. They differ in what they see best and in who can safely have them."
            },
            {
              "type": "table",
              "caption": "MRI and CT compared",
              "head": [
                "Feature",
                "MRI",
                "CT"
              ],
              "rows": [
                [
                  "Method",
                  "Anatomical views in **cross-sectional, coronal or oblique** planes; **no ionizing radiation**",
                  "Cross-sectional **x-ray** images"
                ],
                [
                  "Best regions",
                  "**Temporal lobes, cerebellum, deep subcortical** structures",
                  "Cortical and subcortical lesions; **skull fractures**"
                ],
                [
                  "Weak spots",
                  "Cannot be used with certain **metal or devices**",
                  "**Posterior fossa** and **inferior temporal** surface (skull artifact); less able to show **focal gliosis**"
                ],
                [
                  "Favored for",
                  "**Nonmeningeal** neoplasm, vascular malformation, **seizure focus**, demyelination, neurodegeneration, infarction",
                  "Meningeal tumor, **calcified** lesion, acute **subarachnoid or parenchymal hemorrhage**, acute parenchymal infarction"
                ],
                [
                  "Contrast",
                  "**Gadolinium**, a rare earth metal; allergy is unusual",
                  "Intravenous contrast; **anaphylaxis** can occur"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "What only MRI shows",
              "text": "MRI is unique in showing **periventricular white matter hyperintensities**. It is also the better look at the **temporal lobes**, **cerebellum** and deep structures."
            },
            {
              "type": "table",
              "caption": "T1 and T2 weighting",
              "head": [
                "Sequence",
                "Edema looks",
                "Best for"
              ],
              "rows": [
                [
                  "T1-weighted",
                  "**Dark**",
                  "Detailed **anatomy**"
                ],
                [
                  "T2-weighted",
                  "**White**",
                  "**White matter** disease"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The radiology team sets the scan up to suit the question asked. Give a **clear, concise indication** on the request so that the right sequences are chosen."
            },
            {
              "type": "list",
              "title": "MRI contraindications",
              "items": [
                "A pacemaker",
                "Aneurysm clips",
                "**Ferromagnetic** foreign bodies"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Ask about metal before the magnet",
              "text": "Ask about **implanted devices**, **clips** and **metal fragments** before you request an MRI, and tell the radiology team what you find."
            },
            {
              "type": "h",
              "text": "CT contrast"
            },
            {
              "type": "p",
              "text": "Contrast makes lesions that disturb the **blood-brain barrier** stand out: tumors, strokes, abscesses and other infections. Reactions range up to **anaphylaxis with cardiovascular collapse**, and occur most often in people with asthma or a seafood allergy."
            },
            {
              "type": "h",
              "text": "When to order a CT"
            },
            {
              "type": "p",
              "text": "CT is useful when you suspect a **tumor, abscess, stroke or subdural hematoma**. There is no full agreement on the indications."
            },
            {
              "type": "table",
              "caption": "Indications for CT by level of agreement",
              "head": [
                "Level",
                "Indications"
              ],
              "rows": [
                [
                  "Less controversial",
                  "**Focal** neurologic findings; abnormal **EEG**"
                ],
                [
                  "Somewhat more controversial",
                  "**Cognitive impairment** on mental status examination; **first-episode psychosis**, mainly if atypical; **delirium**; personality disorder, psychosis or affective illness starting **after age 50**"
                ],
                [
                  "Also possible",
                  "**Prolonged catatonia**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Match the scan to the suspicion",
              "text": "Fresh blood, calcium or a skull fracture points to **CT**. Demyelination, a temporal lobe seizure focus or a cerebellar lesion points to **MRI**."
            },
            {
              "type": "update",
              "year": 2010,
              "title": "Correction: seafood allergy is not a special risk for contrast reactions",
              "text": "A seafood or shellfish allergy does **not** single out patients at risk from iodinated contrast. Seafood allergy is a reaction to fish or shellfish **proteins**, not to iodine. The risk with a seafood allergy is about the same as with any other food allergy or asthma. The factor that matters most is a **previous reaction to contrast itself**: those patients get a low- or iso-osmolar agent and may be premedicated. Do not withhold a needed scan, or premedicate, because of seafood allergy alone.",
              "source": "AAFP Choosing Wisely collection, contrast media and seafood allergy; J Emerg Med 2010 review of radiocontrast, iodine and seafood allergy"
            },
            {
              "type": "update",
              "year": 2010,
              "title": "Correction: for a fresh ischemic stroke, diffusion MRI sees more",
              "text": "CT is listed as favored for an acute infarct, but it often misses one in the first hours. In a head-to-head study of emergency patients, MRI detected acute stroke in **83 percent** and CT in **26 percent**; the two were alike for **acute bleeding**. The American Academy of Neurology (2010) rates **diffusion-weighted MRI** as more useful than plain CT for ischemic stroke within **12 hours** of onset. CT is still usually done **first**, because it is fast, widely available and good at **ruling out hemorrhage**. A normal early CT does not exclude a stroke.",
              "source": "Chalela 2007, MRI and CT in emergency assessment of acute stroke; AAN guideline 2010, diffusion and perfusion MRI in acute ischemic stroke"
            }
          ]
        },
        {
          "id": "s0706b-a6",
          "title": "EEG: Seizures, Delirium and Limits",
          "blocks": [
            {
              "type": "p",
              "text": "The EEG records regional **electrical activity** of the cerebral cortex. In psychiatry its main job is to **exclude nonpsychiatric causes**, such as a **seizure disorder** or **delirium**. It has **no clear role** in diagnosing psychiatric disorders, although it is being studied as a **biomarker**."
            },
            {
              "type": "defs",
              "title": "Ways of using the EEG",
              "items": [
                [
                  "Conventional EEG",
                  "Activity shown as **paper tracings**."
                ],
                [
                  "Topographic mapping",
                  "Digitized data turned into **color-coded** maps of regional activity."
                ],
                [
                  "Video telemetry",
                  "**Long recording plus video** in epilepsy, used to match **behavior** with brain activity."
                ],
                [
                  "Sleep EEG (polysomnography)",
                  "Long recording in **sleep** with **facial muscle** activity and a limited lead ECG."
                ],
                [
                  "ECT monitoring",
                  "Many clinicians follow **ECT** treatments with the EEG."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "When EEG helps and when imaging helps more",
              "head": [
                "Situation",
                "Better test"
              ],
              "rows": [
                [
                  "Locating a **seizure focus**",
                  "**EEG**"
                ],
                [
                  "Evaluating **delirium**",
                  "**EEG**"
                ],
                [
                  "Stroke, tumor, subdural hematoma, dementia",
                  "Usually **imaging**"
                ],
                [
                  "Abnormal CT or MRI",
                  "**EEG** is commonly added"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Features that raise the EEG yield",
              "items": [
                "A known **seizure disorder**, or a story that strongly points to a recent seizure or another organic illness",
                "**Altered consciousness**",
                "**Atypical hallucinations**, such as **olfactory** ones",
                "**Head injury**",
                "**Automatism**"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A normal EEG does not exclude epilepsy",
              "text": "Seizures are a **clinical diagnosis**. When the history fits, a normal tracing should lead to **further testing**, not to dismissal."
            },
            {
              "type": "h",
              "text": "Raising the sensitivity"
            },
            {
              "type": "p",
              "text": "Seizure-related **dysrhythmia** means abnormal bursts of **spikes, sharp waves or slow activity**. If the routine tracing misses it, these methods may bring it out."
            },
            {
              "type": "table",
              "caption": "Activation methods and extra techniques",
              "head": [
                "Method",
                "How it helps"
              ],
              "rows": [
                [
                  "Sleep deprivation",
                  "Makes **falling asleep** likelier; spikes and sharp waves show more often as consciousness shifts between **sleep stages**"
                ],
                [
                  "Hyperventilation",
                  "About **3 minutes**; may bring out **slow waves** or **spike waves**"
                ],
                [
                  "Photic stimulation",
                  "A **strobe light**; abnormal waves **not in step** with the flashes are pathologic"
                ],
                [
                  "Nasopharyngeal leads",
                  "Uncomfortable, but may raise the yield in suspected **temporal lobe epilepsy**"
                ],
                [
                  "Computer-transformed recordings and evoked potentials",
                  "Further ways to improve **detection**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Altered consciousness"
            },
            {
              "type": "table",
              "caption": "EEG clues in altered consciousness",
              "head": [
                "Condition",
                "EEG or clinical clue"
              ],
              "rows": [
                [
                  "Nonconvulsive seizure or status epilepticus",
                  "Impaired consciousness **without motor signs**"
                ],
                [
                  "Metabolic encephalopathy",
                  "**Diffuse bilateral slowing** of the background with moderate or high wave amplitude"
                ],
                [
                  "Hepatic encephalopathy",
                  "**Triphasic waves**"
                ],
                [
                  "Creutzfeldt-Jakob disease",
                  "**Periodic sharp wave complexes**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Two signature patterns",
              "text": "**Triphasic waves** suggest **hepatic encephalopathy**. **Periodic sharp wave complexes** suggest **Creutzfeldt-Jakob disease**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Unresponsive without jerking",
              "text": "A patient in **nonconvulsive status epilepticus** may only look confused or dull. The **EEG** can uncover it."
            }
          ]
        },
        {
          "id": "s0706b-a7",
          "title": "Evoked Potentials and Polysomnography",
          "blocks": [
            {
              "type": "p",
              "text": "Two tests build on the EEG. **Evoked potentials** (EPs) time the brain's response to a stimulus. **Polysomnography** records the whole body during sleep."
            },
            {
              "type": "table",
              "caption": "Types of evoked potential",
              "head": [
                "Type",
                "Stimulus"
              ],
              "rows": [
                [
                  "Visual",
                  "**Flashing lights** or a **checkerboard** pattern"
                ],
                [
                  "Auditory",
                  "A specific **tone**"
                ],
                [
                  "Somatosensory",
                  "An **electrical** stimulus to a limb"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "How an EP is recorded",
              "items": [
                [
                  "Record",
                  "The patient has a **routine EEG**."
                ],
                [
                  "Stimulate",
                  "The same stimulus is given **again and again**."
                ],
                [
                  "Average",
                  "A computer records and **averages** the responses."
                ],
                [
                  "Measure",
                  "Timing is read in **milliseconds**."
                ]
              ]
            },
            {
              "type": "p",
              "text": "EPs are established in **neurology and neurosurgery**, for example in **demyelinating** disease such as **multiple sclerosis**. In psychiatry they may help to separate **organic** from **functional** impairment. The classic use is suspected **functional blindness**. Their place in psychiatry is **still being studied**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Classic EP question",
              "text": "A patient reports blindness that may be functional. The test to think of is a **visual evoked potential**."
            },
            {
              "type": "h",
              "text": "Polysomnography"
            },
            {
              "type": "list",
              "title": "Signals recorded together",
              "items": [
                "**EEG** for brain activity",
                "**ECG** for the heart",
                "**Respiration**",
                "Blood **oxygen saturation**",
                "Body **temperature**",
                "**Electromyogram** for muscle",
                "**Electrooculogram** for eye movement"
              ]
            },
            {
              "type": "table",
              "caption": "REM sleep in major depression",
              "head": [
                "Measure",
                "Change"
              ],
              "rows": [
                [
                  "Total REM sleep",
                  "**Increased**"
                ],
                [
                  "REM latency (time to the first REM period)",
                  "**Shortened**"
                ]
              ]
            },
            {
              "type": "case",
              "title": "Mr. R, still tired on treatment",
              "text": "An obese man in his late 50s with recurrent major depressive disorder returns with lower mood, more fatigue and sleepiness by day. His wife says he snores loudly every night. A sleep study shows obstructive sleep apnea. With continuous positive airway pressure (CPAP), his fatigue and sleepiness improve.",
              "point": "Worsening fatigue in depression may be a **sleep disorder**. Loud snoring, obesity and daytime sleepiness are reasons to order **polysomnography**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask the bed partner",
              "text": "A partner's report of **loud nightly snoring** can turn apparent treatment failure into a treatable diagnosis of **obstructive sleep apnea**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not overread EPs in psychiatry",
              "text": "EPs may support a distinction between organic and functional loss, but their usefulness in psychiatry is **still under study**. Weigh the result with the **clinical picture**."
            }
          ]
        },
        {
          "id": "s0706b-a8",
          "title": "ECT Clearance and the ECG",
          "blocks": [
            {
              "type": "p",
              "text": "Testing does not end with the diagnosis. Some treatments need a **safety check first**, some need **routine monitoring** of drug levels or physical health, and a **suspected complication** is a reason to test again."
            },
            {
              "type": "h",
              "text": "Before electroconvulsive therapy"
            },
            {
              "type": "p",
              "text": "ECT is mostly used for **severe or treatment-resistant depression**, **psychotic depression**, **catatonia**, and some **treatment-refractory psychosis**."
            },
            {
              "type": "table",
              "caption": "Pre-ECT evaluation",
              "head": [
                "Item",
                "Status"
              ],
              "rows": [
                [
                  "Full medical **history** and **physical examination**",
                  "The core screen for conditions that could complicate treatment"
                ],
                [
                  "CBC, electrolytes, urinalysis, LFTs",
                  "**Typical**, but no specific laboratory test is **required**"
                ],
                [
                  "ECG",
                  "**Usually** obtained"
                ],
                [
                  "Spinal x-ray series",
                  "**No longer routine**; paralyzing agents make spinal injury unlikely"
                ],
                [
                  "Consultation",
                  "For a **complex or worrying** history, from consultants who assess risk under **anesthesia**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "No mandatory lab before ECT",
              "text": "**No specific laboratory test is required** before ECT. Routine **spinal films** are out of date because modern technique uses **paralyzing agents**."
            },
            {
              "type": "h",
              "text": "QT prolongation"
            },
            {
              "type": "p",
              "text": "The ECG is used in psychiatry mostly to look for **drug side effects**. Many psychotropics, including **antipsychotics** and **antidepressants**, are linked to a longer QT interval. A longer corrected QT (**QTc**) is associated with **torsades de pointes**, an arrhythmia that can be fatal. The QTc **alone** is not a strong predictor, but above 450 msec the risk rises when **other risk factors** are present."
            },
            {
              "type": "list",
              "title": "Factors that add to arrhythmia risk",
              "items": [
                "Age **over 65**, and especially **over 75**",
                "**Female** sex",
                "Past **arrhythmia**, **congestive heart failure** or a **conduction defect**",
                "**Bradycardia**",
                "**Hypokalemia** or **hypomagnesemia**",
                "Other **arrhythmogenic** or **QT-prolonging** drugs"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "QT already long?",
              "text": "Choose an agent with **low or no** QT risk when you can, after a careful **risk and benefit** analysis. Consider a **baseline ECG** before any QT-prolonging drug, mainly in patients with risk factors."
            },
            {
              "type": "table",
              "caption": "ECG effects by drug or condition",
              "head": [
                "Drug or condition",
                "ECG change",
                "When to get an ECG"
              ],
              "rows": [
                [
                  "Tricyclic and tetracyclic antidepressants (TCAs)",
                  "Faster rate (**anticholinergic**); longer **PR, QRS and QT**; ST-segment and T-wave changes; new or worse **AV or bundle branch block**",
                  "Many clinicians: before starting if **over 40** or with known **cardiovascular disease**"
                ],
                [
                  "Lithium",
                  "**Benign, reversible T-wave** changes; rarely impaired **sinoatrial node** function or **heart block**",
                  "Often before starting if there are **coronary** risk factors; always in **toxicity or overdose**"
                ],
                [
                  "Eating disorders with low potassium",
                  "**Flat or inverted T waves**; **U waves** may appear",
                  "Reasonable, because **hypokalemia** is common"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Flat T plus U",
              "text": "In a patient with an eating disorder, **flattened T waves** and **U waves** suggest a low **potassium**."
            },
            {
              "type": "update",
              "year": 2013,
              "title": "QTc: the numbers used at the bedside",
              "text": "Upper limits of normal differ by sex: the 99th percentile of the QTc is about **470 msec in men** and **480 msec in women**, and lower cut-offs of 450 and 460 are also in use. Two thresholds should prompt action whatever the sex: a QTc of **500 msec or more**, or a rise of **60 msec or more** from the pretreatment value. At those points, review or stop the offending drug where possible, correct **potassium and magnesium**, and monitor. Each 10 msec of added QTc raises the risk of torsades de pointes by roughly **5% to 7%**.",
              "source": "J Gen Intern Med review of the QT interval and torsades de pointes (PMC); Curr Med Res Opin 2013, QT interval prolongation and the risk of torsades de pointes"
            }
          ]
        },
        {
          "id": "s0706b-a9",
          "title": "Laboratory Monitoring by Drug",
          "blocks": [
            {
              "type": "p",
              "text": "Each drug has a **baseline** set of tests and a **follow-up** schedule. Learn what each drug threatens, and the tests follow."
            },
            {
              "type": "table",
              "caption": "Baseline tests by drug (see Table 7.6-2)",
              "head": [
                "Drug",
                "Baseline tests",
                "Extra points"
              ],
              "rows": [
                [
                  "Atypical antipsychotics",
                  "**Hemoglobin A1c** or fasting glucose; fasting **lipids**",
                  "**ECG** if there are QT risk factors"
                ],
                [
                  "Clozapine",
                  "**CBC with differential**, on top of the atypical antipsychotic set",
                  "Follow the **ANC** (absolute neutrophil count); the older US rules also used the WBC (see the update under Clozapine)"
                ],
                [
                  "Lithium",
                  "**TSH, calcium, BMP, CBC**, pregnancy test",
                  "**ECG** if over **40** or with cardiac risk factors"
                ],
                [
                  "Valproate",
                  "**LFTs, CBC**, pregnancy test",
                  "**Avoid** in women who could become pregnant (see the update under Valproate)"
                ],
                [
                  "Carbamazepine",
                  "**CBC, LFTs, BMP**, pregnancy test",
                  "Asian ancestry: avoid, or test for the HLA-B∗1502 **allele** first"
                ],
                [
                  "Oxcarbazepine",
                  "**BMP** and pregnancy test",
                  "Later tests only when there is a clinical reason"
                ],
                [
                  "TCAs",
                  "**ECG** if over **40** or with cardiac risk factors or known heart disease",
                  "Blood levels when there is a **clinical reason**"
                ]
              ],
              "note": "BMP = basic metabolic panel; LFT = liver function test; TSH = thyroid-stimulating hormone."
            },
            {
              "type": "table",
              "caption": "Follow-up schedule by drug (see Table 7.6-2)",
              "head": [
                "Drug",
                "Blood level",
                "Other tests"
              ],
              "rows": [
                [
                  "Atypical antipsychotics",
                  "Not routine",
                  "Lipids and glucose or A1c at **12 weeks**, at **1 year**, then **yearly**"
                ],
                [
                  "Clozapine",
                  "Not routine",
                  "**Weekly** CBC with differential for **6 months**, then **every 2 weeks for 6 months**, then **every 4 weeks** if the counts stay normal"
                ],
                [
                  "Lithium",
                  "Trough **weekly** during titration until stable, then every **3 to 6 months**",
                  "**BMP, TSH and calcium** every 6 months"
                ],
                [
                  "Valproate",
                  "Trough **1 to 2 weeks** after starting and after each dose change, then as indicated",
                  "**CBC and LFTs** at 6 months, then yearly"
                ],
                [
                  "Carbamazepine",
                  "**Weekly** until stable, then every **3 to 6 months**",
                  "**CBC** 2 weeks after a dose change, 2 months after starting, then every 6 months; **BMP and LFTs** at the same 6-month interval"
                ]
              ],
              "note": "Intervals vary between schedules. Many clinicians use a different rhythm for lithium, valproate and carbamazepine; each drug's own section gives it. For the current antipsychotic schedule, see the update under Metabolic Monitoring."
            },
            {
              "type": "table",
              "caption": "Therapeutic serum levels (see Table 7.6-2)",
              "head": [
                "Drug",
                "Level",
                "Note"
              ],
              "rows": [
                [
                  "Lithium",
                  "0.6 to 1.2 mEq/L",
                  "Acute mania: aim for **0.8 to 1.2**. Maintenance: aim for **0.6 to 0.8** (see the update under Lithium)"
                ],
                [
                  "Valproate",
                  "**50 to 125 μg/mL**",
                  "Acute mania: **85 to 125 μg/mL**"
                ],
                [
                  "Carbamazepine",
                  "**4 to 12 μg/mL**",
                  "Range comes from **seizure** disorders"
                ],
                [
                  "Nortriptyline",
                  "50 to 150 ng/mL",
                  "Serious side effects may rise over 300 ng/mL"
                ],
                [
                  "Desipramine",
                  "Over 125 ng/mL",
                  "Serious side effects may rise over 300 ng/mL"
                ],
                [
                  "Imipramine",
                  "Over 200 ng/mL",
                  "Add **imipramine and desipramine** together"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Clozapine CBC rhythm",
              "text": "**Weekly** for the first 6 months, **every 2 weeks** for the next 6 months, then **monthly**, as long as the **ANC** is normal. Current US rules use the ANC alone (see the update under Clozapine)."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Before valproate or carbamazepine",
              "text": "Get a **pregnancy test** before either one, and avoid **valproate** in women with childbearing potential. In patients of **Asian ancestry**, avoid carbamazepine or test for the **HLA-B∗1502** allele first. The same allele matters for **oxcarbazepine** (see the update under Carbamazepine)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Levels are troughs",
              "text": "Draw lithium and valproate as **trough** levels. With imipramine, count the metabolite **desipramine** in the total."
            }
          ]
        },
        {
          "id": "s0706b-a10",
          "title": "Metabolic Monitoring",
          "blocks": [
            {
              "type": "p",
              "text": "**Metabolic syndrome** is an important complication of several antipsychotics. The risk **differs between second-generation agents**, so weigh it when you choose the drug. Assess **before** the first dose."
            },
            {
              "type": "list",
              "title": "Baseline assessment before an antipsychotic",
              "items": [
                "**Blood pressure**",
                "**Weight**",
                "**Fasting glucose** or **hemoglobin A1c**",
                "**Fasting lipid** profile"
              ]
            },
            {
              "type": "h",
              "text": "Weight, waist and BMI"
            },
            {
              "type": "p",
              "text": "Antidepressants, mood stabilizers and antipsychotics can all add weight. Obesity raises the risk of **stroke, coronary artery disease, hypertension, dyslipidemia, type II diabetes** and **osteoarthritis**. Weight gain also hurts **self-image** and **adherence**."
            },
            {
              "type": "table",
              "caption": "Antipsychotics and weight",
              "head": [
                "Risk",
                "Agents"
              ],
              "rows": [
                [
                  "Highest",
                  "**Clozapine, olanzapine**"
                ],
                [
                  "Much lower",
                  "**Aripiprazole, ziprasidone, lurasidone**"
                ],
                [
                  "First-generation agents",
                  "Also linked to **obesity**; risk varies widely by agent"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Body measures that signal risk",
              "head": [
                "Measure",
                "Cutoff",
                "Use"
              ],
              "rows": [
                [
                  "Waist, women",
                  "Over 35 in",
                  "Higher health risk"
                ],
                [
                  "Waist, men",
                  "Over 40 in",
                  "Higher health risk"
                ],
                [
                  "BMI",
                  "Over 25",
                  "Higher risk of obesity-related illness"
                ],
                [
                  "BMI change",
                  "Up by **1 unit**",
                  "Some clinicians step in with **nutrition counseling, exercise** or a **change of antipsychotic**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Monitor weight in **everyone with schizophrenia**, in everyone on an **atypical antipsychotic**, and in patients with mood or anxiety disorders whose antidepressant or mood stabilizer can add weight. Some clinicians want **patient and clinician** both to track BMI. Psychiatric illness itself can change **appetite** and weight, so weight may also show **response and recovery**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Prevent rather than treat",
              "text": "Preventing weight gain is **easier** than losing it, and many proposed weight-loss methods do not work. Start **diet and exercise** teaching early. If weight climbs, consider **switching** to a drug with less weight gain (see the update for drug treatment of weight gain)."
            },
            {
              "type": "h",
              "text": "Glucose"
            },
            {
              "type": "p",
              "text": "Atypical antipsychotics are linked to abnormal glucose, including new **diabetes mellitus**. Many clinicians check fasting glucose and A1c every 3 months or every 6 months. Table 7.6-2 gives a less frequent schedule: 12 weeks, 1 year, then yearly. Learn the 2020 schedule in the update. Very high or low glucose has also been linked to **delirium**. Evaluation of abnormal glucose is usually best left to **specialists**."
            },
            {
              "type": "p",
              "text": "Glucose passes into red cells and binds **permanently** to hemoglobin in proportion to its serum concentration. **Hemoglobin A1c** therefore reflects the mean glucose of the past **8 to 12 weeks**."
            },
            {
              "type": "table",
              "caption": "Reading hemoglobin A1c",
              "head": [
                "A1c",
                "Meaning"
              ],
              "rows": [
                [
                  "Below **5.7%**",
                  "**Normal**"
                ],
                [
                  "**5.7 to 6.4%**",
                  "**Increased risk** of diabetes"
                ],
                [
                  "**6.5%** or above",
                  "**Diabetes mellitus**"
                ],
                [
                  "**7%** or less",
                  "Common **treatment target** in known diabetes"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Know the A1c cutoffs",
              "text": "Normal is below **5.7%**. Diabetes starts at **6.5%**. The value covers the past **8 to 12 weeks**."
            },
            {
              "type": "h",
              "text": "Lipids"
            },
            {
              "type": "p",
              "text": "High cholesterol and triglycerides are linked to **cardiovascular** and **cerebrovascular** disease. **Clozapine** and some other second-generation agents are associated with them. Check a **fasting lipid panel** before treatment, at 12 weeks, and every year after that (the 2020 schedule in the update uses 4 months)."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not stop at the scale",
              "text": "Weight alone misses part of the risk. Add **waist**, **blood pressure**, **glucose or A1c** and **lipids**."
            },
            {
              "type": "update",
              "year": 2020,
              "title": "Metabolic monitoring: the current schedule",
              "text": "The schedules given here do not agree with each other. The **2020 APA schizophrenia guideline** sets one schedule for anyone on an antipsychotic: **fasting glucose or HbA1c and a lipid panel at baseline, again 4 months after starting a new antipsychotic, then at least yearly**; **weight (BMI) at every visit for the first 6 months, then at least quarterly**. Learn this schedule. Entry 12.14 covers it in full, with the newer advice on metformin and GLP-1 drugs for antipsychotic weight gain.",
              "source": "APA 2020, Practice guideline for schizophrenia: assessment table"
            }
          ]
        }
      ]
    },
    {
      "title": "Serum Levels and Drug Safety Monitoring",
      "sections": [
        {
          "id": "s0706b-b1",
          "title": "Why and When to Check a Drug Level",
          "blocks": [
            {
              "type": "p",
              "text": "A serum drug level answers one question: is the amount in the blood **subtherapeutic**, **therapeutic** or **toxic**? The aim is twofold. Keep the patient out of toxicity, and make sure the dose is large enough to work. Levels matter most for drugs that have a defined therapeutic range."
            },
            {
              "type": "list",
              "title": "Common reasons to order a level",
              "items": [
                "**Mental status change** soon after the dose was changed",
                "Known or suspected **overdose**",
                "A question about **adherence**"
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "New psychiatric symptoms can be the drug",
              "text": "Toxic levels can produce **psychiatric symptoms**. Before raising a dose for new confusion or agitation, ask whether the drug itself is the cause, and check a level where one is useful."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A level in range is not always safe",
              "text": "**Older adults** and people with **severe medical illness** can have serious reactions while the level sits inside the usual therapeutic range. Treat the patient, not the number."
            },
            {
              "type": "h",
              "text": "What moves a level"
            },
            {
              "type": "p",
              "text": "Two organs do most of the work: the **liver** (metabolism) and the **kidneys** (clearance). In the liver, the **cytochrome P450 (CYP)** enzymes are central. Other drugs and the patient's own genes both change how fast these enzymes work."
            },
            {
              "type": "table",
              "caption": "What changes CYP activity, and what happens to the drug level",
              "head": [
                "Influence",
                "Effect on metabolism",
                "Effect on the level"
              ],
              "rows": [
                [
                  "CYP **inducer** added",
                  "Speeds up",
                  "**Falls**"
                ],
                [
                  "CYP **inhibitor** added",
                  "Slows down",
                  "May **rise**"
                ],
                [
                  "**Poor** metabolizer genotype",
                  "Little enzyme activity",
                  "May be **high** on ordinary doses"
                ],
                [
                  "**Ultrarapid** metabolizer genotype",
                  "Very fast",
                  "May be **very low**"
                ]
              ],
              "note": "The effect applies to drugs cleared by that particular enzyme."
            },
            {
              "type": "defs",
              "title": "The four CYP phenotypes (CYP2D6 is the usual example)",
              "items": [
                [
                  "Ultrarapid metabolizer",
                  "Clears the drug so quickly that levels can be **very low**."
                ],
                [
                  "Extensive metabolizer",
                  "The second phenotype in order of speed. The current term is **normal metabolizer**."
                ],
                [
                  "Intermediate metabolizer",
                  "Falls **between** extensive and poor."
                ],
                [
                  "Poor metabolizer",
                  "Handles **CYP2D6** drugs badly, so a usual dose can give a high level."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Induce down, inhibit up",
              "text": "An **inducer** lowers the level of drugs that use the enzyme. An **inhibitor** raises it. A **poor metabolizer** behaves as if an inhibitor were always present; an **ultrarapid metabolizer** behaves as if an inducer were."
            }
          ]
        },
        {
          "id": "s0706b-b2",
          "title": "Antipsychotics: Levels and Metabolic Checks",
          "blocks": [
            {
              "type": "p",
              "text": "Most antipsychotics are dosed by **clinical response**, not by blood level. Raise the dose until symptoms are reasonably controlled and side effects are still acceptable. A level is a problem-solving tool, not a routine test."
            },
            {
              "type": "table",
              "caption": "When an antipsychotic level helps",
              "head": [
                "Situation",
                "What the level may reveal"
              ],
              "rows": [
                [
                  "Suspected **nonadherence**",
                  "Whether the drug is being taken"
                ],
                [
                  "**Poor response** to an adequate dose",
                  "Possible **rapid hepatic metabolism**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Metabolic monitoring"
            },
            {
              "type": "p",
              "text": "Atypical antipsychotics may lead to **metabolic syndrome**, so laboratory checks are scheduled from day one. Ask at baseline about **obesity** in the patient and in the family."
            },
            {
              "type": "table",
              "caption": "Metabolic schedule for a patient starting an atypical antipsychotic",
              "head": [
                "Measure",
                "Baseline",
                "Early follow-up",
                "Long term"
              ],
              "wide": true,
              "rows": [
                [
                  "Fasting **lipid profile**",
                  "Yes",
                  "At 3 months",
                  "Annually"
                ],
                [
                  "Fasting **glucose** or **hemoglobin A1c**",
                  "Yes",
                  "At 3 months",
                  "Annually"
                ],
                [
                  "**Weight** and **BMI**",
                  "Yes",
                  "Monthly for 3 months",
                  "Quarterly"
                ],
                [
                  "**Waist circumference**",
                  "Yes",
                  "Monthly for 3 months",
                  "Quarterly"
                ],
                [
                  "Personal and family history of **obesity**",
                  "Yes",
                  "Not scheduled",
                  "Not scheduled"
                ]
              ],
              "note": "Schedules differ. For the 2020 schedule to learn, see the update under Metabolic Monitoring."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Two clocks to remember",
              "text": "Blood tests (lipids and glucose or A1c): **baseline, 4 months after starting, then at least yearly**. Weight (BMI): **every visit for 6 months, then at least quarterly**. This is the 2020 APA schedule (see the update under Metabolic Monitoring)."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not wait for the next due date",
              "text": "Repeat lipids and glucose **early** if the patient gains a lot of weight or has symptoms that suggest **diabetes**."
            },
            {
              "type": "h",
              "text": "When weight climbs"
            },
            {
              "type": "steps",
              "title": "Responding to antipsychotic weight gain",
              "items": [
                [
                  "Measure",
                  "Compare today's weight with the **baseline** weight."
                ],
                [
                  "Recognize the threshold",
                  "A gain of **5% or more** is the point at which many clinicians act."
                ],
                [
                  "Consider a switch",
                  "Many clinicians change to a **different antipsychotic**."
                ],
                [
                  "If a switch is unwise",
                  "Adding **metformin** may be considered."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Good response, rising weight",
              "text": "When the current antipsychotic is clearly working and a change would be clinically unwise, **adjunctive metformin** is the option to discuss."
            },
            {
              "type": "update",
              "year": 2020,
              "title": "Metabolic checks on antipsychotics: learn the 2020 schedule",
              "text": "The table gives the first repeat blood tests at 3 months. The **2020 APA schizophrenia guideline** asks for **fasting glucose or HbA1c and lipids at baseline, 4 months after a new antipsychotic, then at least yearly**, with **weight at every visit for 6 months, then at least quarterly**. Blood pressure belongs in the same review. See the update under Metabolic Monitoring and entry 12.14.",
              "source": "APA 2020, Practice guideline for schizophrenia: assessment table"
            }
          ]
        },
        {
          "id": "s0706b-b3",
          "title": "Clozapine: Levels and Blood Counts",
          "blocks": [
            {
              "type": "p",
              "text": "Clozapine (Clozaril) needs two kinds of blood test. **Levels** help judge dose and response. **Blood counts** guard against **agranulocytosis**. Draw the level as a **trough**: in the morning, before the morning dose."
            },
            {
              "type": "h",
              "text": "Interpreting the level"
            },
            {
              "type": "table",
              "caption": "Clozapine plasma levels and what they suggest",
              "head": [
                "Level (ng/mL)",
                "Meaning"
              ],
              "rows": [
                [
                  "100",
                  "Widely treated as the lowest level likely to work"
                ],
                [
                  "200 to 400",
                  "Studies suggest the best efficacy may be reached here"
                ],
                [
                  "200 to 700",
                  "May track better with response, yet some patients still do not respond"
                ],
                [
                  "Above 350",
                  "In one study of **refractory schizophrenia**, responders were more likely to be at this level"
                ]
              ],
              "note": "No therapeutic range is formally established. Response and side effects at a given dose vary widely between patients."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Seizures rise with dose",
              "text": "Seizure risk goes up at clozapine doses of **600 mg/day or greater**."
            },
            {
              "type": "h",
              "text": "Starting and routine monitoring"
            },
            {
              "type": "p",
              "text": "**Leukopenia** in psychiatric practice is often due to clozapine, so a CBC must come before the first dose. Two sets of rules exist. The **older US rules** used the WBC together with the absolute neutrophil count (**ANC**): to start, the WBC had to be 3,500/mm3 or more and the ANC 2,000/mm3 or more, and the dispensing pharmacy had to receive each result before it released the drug. The **current US label** uses the **ANC alone**, and the registry has ended (see the update). The count limits and gap rules below are the older two-count rules."
            },
            {
              "type": "steps",
              "title": "Routine CBC schedule while counts stay normal",
              "items": [
                [
                  "Months 1 to 6",
                  "**Weekly**"
                ],
                [
                  "Months 7 to 12",
                  "**Every other week**"
                ],
                [
                  "After month 12",
                  "**Every 4 weeks**"
                ],
                [
                  "After stopping with normal counts",
                  "Usually 4 more weeks of CBC checks"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Acting on a low count: older two-count rules (WBC and ANC per mm3)",
              "head": [
                "WBC",
                "ANC",
                "Clozapine",
                "Next step"
              ],
              "wide": true,
              "rows": [
                [
                  "3,000 to 3,500",
                  "1,500 to 2,000",
                  "May continue",
                  "Check WBC and ANC twice weekly"
                ],
                [
                  "2,000 to 3,000 (moderate)",
                  "1,000 to 1,500 (moderate)",
                  "Interrupt",
                  "May retry after WBC reaches 3,500 and ANC reaches 2,000"
                ],
                [
                  "Below 2,000 (severe)",
                  "Below 1,000 (severe)",
                  "Stop",
                  "No rechallenge, even if counts recover"
                ]
              ],
              "note": "Either count can place the patient in a row. The hold line is a WBC under 3,000 or an ANC under 1,500. Current US practice follows the ANC alone (see the update)."
            },
            {
              "type": "list",
              "title": "After an abnormal count (older rules)",
              "items": [
                "If clozapine was stopped for a low count, severity decides whether checks are daily, twice weekly or weekly.",
                "Keep checking until the WBC is back to 3,500 and the ANC to 2,000, and for no less than 4 weeks after the stop date.",
                "After a successful restart: weekly for 1 year, then every other week for 6 months, then every 4 weeks."
              ]
            },
            {
              "type": "h",
              "text": "Gaps in treatment"
            },
            {
              "type": "table",
              "caption": "Blood count schedule after a treatment gap: older rules (earlier counts always normal)",
              "head": [
                "Stage before the gap",
                "Gap under 1 month",
                "Gap over 1 month"
              ],
              "rows": [
                [
                  "Weekly stage (first 6 months)",
                  "Resume weekly; step down at 6 months of total treatment",
                  "6 unbroken months of normal weekly checks before stepping down"
                ],
                [
                  "Every-other-week stage (6 to 12 months)",
                  "Weekly for 6 weeks, then every other week",
                  "Weekly for 6 months"
                ],
                [
                  "Every-4-weeks stage (over 1 year)",
                  "Weekly for 6 weeks, then monthly",
                  "Weekly for 6 months, then 6 months of every-other-week checks, then monthly"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Follow the ANC",
              "text": "Current US rules use the **ANC alone**. Baseline: at least **1,500 per microliter**, or **1,000** in **benign ethnic neutropenia**. Then **weekly** for 6 months, **every 2 weeks** to month 12, and **monthly** while the ANC stays normal (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask how long the gap was",
              "text": "When a patient returns after missing clozapine, find out the **length of the gap** and the **stage of monitoring** reached before it. Then check the current local rule, because the schedule depends on both."
            },
            {
              "type": "update",
              "year": 2025,
              "title": "Clozapine counts: ANC only, and the US registry has ended",
              "text": "The white-count-plus-neutrophil rules describe the older US system. The current US label uses the **absolute neutrophil count (ANC) alone**: a baseline ANC of at least **1,500 per microliter** (**1,000** in benign ethnic neutropenia), then **weekly for the first 6 months**, **every 2 weeks for months 7 to 12**, and **monthly** after that while the ANC stays normal. The FDA removed the clozapine **REMS** program in **2025**, so a US pharmacy no longer needs registry confirmation of the count before dispensing; the monitoring itself still stands. Rules and schedules differ between countries. Check current local rules.",
              "source": "FDA, Information on clozapine; Clozaril prescribing information, revised 6/2025"
            },
            {
              "type": "update",
              "year": 2025,
              "title": "Current US thresholds for holding clozapine",
              "text": "The US label now uses the **ANC alone**. **Start** only with an ANC of **1,500/μL or more** (1,000 or more in benign ethnic neutropenia, also called Duffy-null associated neutrophil count). **1,000 to 1,499**: **continue**, and check the ANC three times a week until it is back to 1,500. **500 to 999**: **interrupt** treatment, ask hematology, check daily until 1,000 and **resume at 1,000 or more**. **Below 500**: **interrupt**, and rechallenge only if the prescriber judges that the benefit outweighs the risk. Confirm any low value with a repeat count within 24 hours. In **benign ethnic neutropenia**, treatment **continues** at 500 to 999 and is interrupted only **below 500**. Routine monitoring is weekly for 6 months, every 2 weeks to 12 months, then monthly. The US REMS program has ended, but the label monitoring still applies; follow local rules where they differ.",
              "source": "Clozapine treatment recommendations by ANC (tables in a 2022 CNS Drugs review, PMC); Clozapine prescribing information"
            }
          ]
        },
        {
          "id": "s0706b-b4",
          "title": "Clozapine Myocarditis and NMS",
          "blocks": [
            {
              "type": "p",
              "text": "Two rare antipsychotic emergencies can look alike. Both may bring **fever**, **tachycardia** and a sick patient. The workup separates them."
            },
            {
              "type": "h",
              "text": "Clozapine myocarditis and cardiomyopathy"
            },
            {
              "type": "p",
              "text": "Clozapine can **infrequently** trigger **myocarditis** or **cardiomyopathy**. New cardiac or respiratory symptoms need a medical evaluation with specialist help. Tests may include an **ECG**, **troponin** or another cardiac biomarker, and **echocardiography**, which uses ultrasound echoes processed by computer to show the heart's structure."
            },
            {
              "type": "case",
              "title": "Ms. R, one month into clozapine",
              "text": "Ms. R, 36, has schizophrenia and began clozapine about a month ago. She is now on the medical ward with fever, a fast pulse and shortness of breath. Her team suspects NMS. The consulting psychiatrist holds clozapine and asks for a cardiology review. Her ECG changes are nonspecific, troponins are raised, and the echocardiogram shows a weak left ventricle.",
              "point": "The diagnosis was **clozapine-induced myocarditis**. Fever and autonomic signs soon after starting clozapine call for a cardiac workup, not only an NMS workup."
            },
            {
              "type": "h",
              "text": "Neuroleptic malignant syndrome"
            },
            {
              "type": "p",
              "text": "**NMS** is a rare reaction to neuroleptics that can kill. Sustained muscle contraction produces heat, and central **thermoregulation** fails at the same time. Muscle then breaks down."
            },
            {
              "type": "list",
              "title": "The four core features",
              "items": [
                "**Hyperthermia**",
                "**Generalized rigidity**, often severe",
                "**Altered mental status**",
                "**Autonomic instability**"
              ]
            },
            {
              "type": "steps",
              "title": "From rigidity to renal failure",
              "items": [
                [
                  "Contraction",
                  "Muscles stay contracted and generate **heat**."
                ],
                [
                  "Breakdown",
                  "**Rhabdomyolysis** releases **CK** into the blood."
                ],
                [
                  "Myoglobin",
                  "**Myoglobin** reaches the kidneys."
                ],
                [
                  "Kidney injury",
                  "**Acute renal failure** may follow."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Laboratory findings in NMS",
              "head": [
                "Test",
                "Typical finding"
              ],
              "rows": [
                [
                  "**CK**",
                  "Usually **>1,000 IU/L**; moderate rise very early; can be normal or close to it before rigidity is marked"
                ],
                [
                  "**WBC**",
                  "Typically **10,000 to 40,000/mm3**"
                ],
                [
                  "**Serum iron**",
                  "Commonly **low**"
                ],
                [
                  "**Liver enzymes**",
                  "May be raised"
                ],
                [
                  "**Urine myoglobin**",
                  "Checked as part of the **urinalysis**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Ordering the workup",
              "items": [
                "Blood: **CBC**, electrolytes, BUN, creatinine and **CK**.",
                "Fever workup: **blood and urine cultures**.",
                "Look for serious **medical or neurologic** mimics of NMS."
              ]
            },
            {
              "type": "p",
              "text": "Treatment starts with **stopping the neuroleptic**, then **hydration** and supportive care. Options to consider are the muscle relaxant **dantrolene** and the dopamine agonist **bromocriptine**. **Amantadine**, **benzodiazepines** and **ECT** have anecdotal support. Evidence for any one of these is limited."
            },
            {
              "type": "p",
              "text": "Death may come from hyperpyrexia, **aspiration pneumonia**, kidney or liver failure, respiratory arrest or cardiovascular collapse."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "CK alone does not make NMS",
              "text": "A high CK without **hyperthermia** and **rigidity** does not indicate NMS. Other causes include repeated **IM injections**, long or agitated time in **restraint**, and **dystonic reactions**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "An early normal CK can mislead",
              "text": "If rigidity has not fully developed, the CK may still be **normal or near-normal**. Do not rule out NMS on that result alone."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Hold first, then sort it out",
              "text": "For a febrile, tachycardic patient on clozapine, **hold the drug** and test for both problems: **CK** for NMS, **troponin, ECG and echocardiogram** for the heart."
            }
          ]
        },
        {
          "id": "s0706b-b5",
          "title": "Carbamazepine, Oxcarbazepine and Lamotrigine",
          "blocks": [
            {
              "type": "h",
              "text": "Carbamazepine"
            },
            {
              "type": "p",
              "text": "Carbamazepine (Tegretol) can change white cell and platelet counts and, rarely, red cells. **Hyponatremia** is common, above all in older adults. The dangerous reactions are rare: **aplastic anemia**, **agranulocytosis**, thrombocytopenia, **exfoliative dermatitis** and **hepatic failure**."
            },
            {
              "type": "table",
              "caption": "Carbamazepine monitoring",
              "head": [
                "When",
                "What to check"
              ],
              "rows": [
                [
                  "Before starting",
                  "**CBC** with differential and platelets, **LFTs**, renal function; **electrolytes**, above all in older or vulnerable patients"
                ],
                [
                  "Before starting, by ancestry",
                  "**HLA-B∗1502** when ancestry makes the allele more likely (see the update)"
                ],
                [
                  "Before starting, if pregnancy is possible",
                  "**Urine pregnancy test**"
                ],
                [
                  "First 2 months",
                  "Many clinicians repeat **CBC and LFTs** every 2 weeks"
                ],
                [
                  "Later, if results stay normal",
                  "**CBC, LFTs and serum level** every 3 to 6 months"
                ]
              ],
              "note": "Table 7.6-2 spaces these tests differently: CBC 2 weeks after dose changes, at 2 months, then every 6 months, with LFTs every 6 months."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "HLA-B∗1502 and Stevens-Johnson syndrome",
              "text": "The **HLA-B∗1502** allele raises the risk of severe skin reactions such as **Stevens-Johnson syndrome**. It is found more often in people with **Asian ancestry**, including parts of the **Philippines**, and is rare elsewhere. If the test is positive, **do not give carbamazepine or oxcarbazepine** unless benefit clearly outweighs risk. **HLA-A∗31:01** is a second risk allele for carbamazepine (see the update)."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Warning signs to teach the patient",
              "text": "Ask the patient to report **petechiae**, **fever** or other signs of infection, **pallor**, marked **weakness**, a **rash**, or signs of liver injury."
            },
            {
              "type": "h",
              "text": "Levels and toxicity"
            },
            {
              "type": "p",
              "text": "The anticonvulsant target is **4 to 12 μg/mL**. No target is established for mood disorders, but most clinicians reach this range before calling the drug a failure. Draw the level **before the morning dose**, once the total daily dose has been steady for **at least 5 days**. Toxic effects are common **above 15 μg/mL**."
            },
            {
              "type": "list",
              "title": "Signs of toxicity",
              "items": [
                "Gut and bladder: **nausea**, vomiting, **urinary retention**",
                "Brain: **ataxia**, **nystagmus**, drowsiness, confusion, agitation",
                "Very high levels: **dysrhythmias**, **seizures**, **respiratory depression**"
              ]
            },
            {
              "type": "h",
              "text": "Interactions"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Drugs that slow its metabolism",
                  "**Cimetidine**, **isoniazid**, valproic acid, propoxyphene, **erythromycin** and its relatives, and other CYP 3A4 inhibitors. They can raise the level."
                ],
                [
                  "CYP 3A4 induction",
                  "Carbamazepine is a **strong inducer**. It lowers other drugs that use this enzyme, and may lower **hormonal contraceptive** levels."
                ],
                [
                  "Autoinduction",
                  "It speeds up **its own** metabolism, usually **several weeks** after starting, so its level drops. Recheck and adjust the dose."
                ],
                [
                  "Protein binding",
                  "Only the **free (unbound)** drug is active. With low protein or malnutrition, check **albumin**; the dose may need adjusting, above all if toxic signs appear."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Carbamazepine is **teratogenic**. Risks include **neural tube defects**. Advise adequate contraception, and remember that hormonal methods may be weakened."
            },
            {
              "type": "h",
              "text": "Oxcarbazepine and lamotrigine"
            },
            {
              "type": "table",
              "caption": "Carbamazepine compared with oxcarbazepine",
              "head": [
                "Feature",
                "Carbamazepine",
                "Oxcarbazepine"
              ],
              "rows": [
                [
                  "Established serum target",
                  "**4 to 12 μg/mL** (seizures only)",
                  "**None**"
                ],
                [
                  "Drug interactions",
                  "Many",
                  "**Fewer**"
                ],
                [
                  "Hyponatremia",
                  "Common",
                  "Clinically significant cases are **more frequent**"
                ],
                [
                  "Baseline tests",
                  "CBC, LFTs, renal function, often electrolytes",
                  "**Electrolytes** (many clinicians); pregnancy test"
                ],
                [
                  "Hormonal contraception",
                  "May be **less effective**",
                  "May be **less effective**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Lamotrigine** has no established therapeutic level either. Titrate it to **clinical response**."
            },
            {
              "type": "case",
              "title": "Mrs. L, confused after a switch",
              "text": "Mrs. L, 58, has bipolar I disorder. She tolerated carbamazepine poorly and was moved to oxcarbazepine. A month later she and her spouse describe memory trouble and spells of confusion. In the office she is drowsy and inattentive. Her sodium is 118 mEq/L. She is admitted and oxcarbazepine is stopped.",
              "point": "New confusion on oxcarbazepine or carbamazepine calls for a **serum sodium** to look for **hyponatremia**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Check sodium as well as the level",
              "text": "Any cognitive change on carbamazepine deserves a **serum sodium**. The same risk applies to its analogs **oxcarbazepine** and **eslicarbazepine**."
            },
            {
              "type": "update",
              "year": 2018,
              "title": "HLA testing: carbamazepine and oxcarbazepine, and a second allele",
              "text": "The allele is now written **HLA-B∗15:02**. It is strongly linked to Stevens-Johnson syndrome and toxic epidermal necrolysis with **carbamazepine and also oxcarbazepine**. The US label says to test patients with ancestry in at-risk populations **before starting carbamazepine** and not to use it in those who test positive unless benefit clearly outweighs risk; it reports the allele in **more than 15 percent** of people in Hong Kong, Thailand, Malaysia and **parts of the Philippines**. The 2017 CPIC guideline advises that a positive patient who has never taken either drug should receive **neither**. A second allele, **HLA-A∗31:01**, also raises the risk of carbamazepine hypersensitivity; the label asks for risk and benefit to be weighed in known carriers. Ancestry is often mixed or unknown, so a low threshold for testing is sensible.",
              "source": "Phillips 2018, CPIC guideline for HLA genotype and use of carbamazepine and oxcarbazepine (2017 update); Dean, Carbamazepine therapy and HLA genotype (Medical Genetics Summaries)"
            }
          ]
        },
        {
          "id": "s0706b-b6",
          "title": "Lithium: Levels, Toxicity and Follow-Up",
          "blocks": [
            {
              "type": "p",
              "text": "Lithium has a **narrow therapeutic index**: the helpful level and the harmful level are close together. Regular levels are therefore essential."
            },
            {
              "type": "table",
              "caption": "Lithium serum levels and their meaning",
              "head": [
                "Level (mEq/L)",
                "Meaning"
              ],
              "rows": [
                [
                  "**0.8 to 1.2**",
                  "Target in **acute mania**"
                ],
                [
                  "**0.6 to 0.8**",
                  "Common **maintenance** goal, above all if 0.8 or more brings side effects (see the update)"
                ],
                [
                  "**>1.2**",
                  "Toxic symptoms may **begin**"
                ],
                [
                  "**>1.4**",
                  "Toxic symptoms are **common**"
                ],
                [
                  "**>2**",
                  "An example of a high level: consult **nephrology** or **internal medicine**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Toxic below 1.2",
              "text": "**Older** or seriously ill patients can be toxic at levels **under 1.2 mEq/L**. Side effects depend on dose, so the best maintenance level differs from person to person."
            },
            {
              "type": "h",
              "text": "Recognizing toxicity"
            },
            {
              "type": "p",
              "text": "Look for **tremor**, **sedation** and **confusion**. Higher levels can bring **delirium**, **seizures**, coma and death. Dialysis is the preferred way to bring down a high level, because long exposure makes **irreversible brain damage** more likely."
            },
            {
              "type": "h",
              "text": "Timing the sample"
            },
            {
              "type": "steps",
              "title": "Getting a level you can trust",
              "items": [
                [
                  "Wait for steady state",
                  "**Five half-lives**, usually **5 days** after a dose change if the kidneys are normal."
                ],
                [
                  "Time the draw",
                  "As near as possible to **12 hours** from the previous dose."
                ],
                [
                  "Draw a trough",
                  "Usually in the morning, **before** the morning dose."
                ],
                [
                  "Suspected toxicity",
                  "Do not wait: draw **sooner**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Lithium follow-up schedule",
              "head": [
                "Test",
                "Baseline",
                "Ongoing"
              ],
              "rows": [
                [
                  "**Lithium level**",
                  "Not applicable",
                  "Every **3 to 6 months**; more often with poor renal function, debility or toxic signs"
                ],
                [
                  "**BUN, creatinine, urinalysis**",
                  "Yes",
                  "Once or twice in the first 6 months, then every 6 to 12 months"
                ],
                [
                  "**TSH**",
                  "Yes",
                  "Same timing as the renal tests, plus whenever hypothyroid symptoms appear"
                ],
                [
                  "**Calcium**",
                  "Many clinicians",
                  "Every 6 to 12 months"
                ],
                [
                  "**WBC**",
                  "Often",
                  "Not scheduled"
                ],
                [
                  "**Urine pregnancy test**",
                  "If pregnancy is possible",
                  "Not scheduled"
                ],
                [
                  "**ECG**",
                  "If **over 40** or with cardiovascular risk factors",
                  "Many clinicians repeat it **yearly**; guidelines vary"
                ]
              ],
              "note": "Table 7.6-2 puts BMP, TSH and calcium on a fixed 6-month cycle."
            },
            {
              "type": "defs",
              "title": "Why each test is there",
              "items": [
                [
                  "Thyroid",
                  "Lithium often affects the thyroid. Watch for **fatigue**, **cold intolerance**, and changes in skin, voice or weight."
                ],
                [
                  "Calcium",
                  "Lithium is linked to **parathyroid** dysfunction and **hypercalcemia**."
                ],
                [
                  "White cells",
                  "Lithium commonly causes a **mild leukocytosis**, so a pretreatment count helps later."
                ],
                [
                  "Interacting drugs",
                  "**Diuretics** and certain **NSAIDs** may change the level. Monitor closely."
                ]
              ]
            },
            {
              "type": "case",
              "title": "Mr. D, a high white count with no infection",
              "text": "Mr. D, 48, has schizoaffective disorder and has been stable on lithium and risperidone for three years. During an admission for chest pain, his WBC stays between 12,000 and 16,000/mm3 and the team calls hematology. The psychiatrist finds that the count was normal before lithium was started.",
              "point": "**Leukocytosis** is a common lithium effect. A **baseline WBC** makes it easy to recognize and add to the differential."
            },
            {
              "type": "h",
              "text": "Pregnancy"
            },
            {
              "type": "p",
              "text": "First-trimester exposure raises the risk of congenital heart disease, so **weigh risk and benefit** with care. Follow levels closely through pregnancy and **after labor**, when rapid **fluid shifts** can change them quickly."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The lithium numbers",
              "text": "In mEq/L, acute mania needs **0.8 to 1.2** and standard maintenance is **0.6 to 0.8** (see the update). Draw at **12 hours**, about **5 days** after a dose change."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Tired on lithium? Think thyroid",
              "text": "Fatigue, feeling cold and weight change can look like depression. Check **thyroid studies** before changing the mood treatment."
            },
            {
              "type": "update",
              "year": 2019,
              "title": "Lithium: which maintenance level to aim for",
              "text": "A general range of 0.6 to 1.2 mEq/L and a maintenance range of 0.6 to 0.8 both appear in this section. For maintenance, a 2019 task force of the ISBD and IGSLi agreed on a **standard level of 0.60 to 0.80 mmol/L** in adults, lowered to **0.40 to 0.60** when response is good but tolerance poor, or raised to **0.80 to 1.00** when response is insufficient and tolerance good. Lower targets were favored for older adults. The top of the 0.6 to 1.2 range belongs to acute mania, not to long-term treatment. For lithium, mEq/L and mmol/L are the same number. Entry 13.6c has the details.",
              "source": "Nolen 2019, ISBD/IGSLi Task Force on lithium serum levels (Bipolar Disord)"
            },
            {
              "type": "update",
              "year": 2015,
              "title": "When to dialyze in lithium poisoning",
              "text": "An international toxicology and nephrology workgroup (**EXTRIP, 2015**) **recommends** extracorporeal treatment when the lithium level is **above 4.0 mEq/L with impaired kidney function**, or when there is **decreased consciousness, seizures or a life-threatening dysrhythmia at any level**. It **suggests** it when the level is **above 5.0 mEq/L**, when there is **significant confusion**, or when the level is expected to take **more than 36 hours** to fall below 1.0 mEq/L. **Intermittent hemodialysis** is preferred. Continue until the level is **below 1.0 mEq/L** or the patient is clearly better, and recheck levels over the next **12 hours**, because lithium rebounds from the tissues. The evidence is very low quality (mostly case reports), so the decision is clinical and belongs with toxicology and nephrology; call a poison center.",
              "source": "EXTRIP Workgroup 2015, extracorporeal treatment for lithium poisoning (PMC)"
            }
          ]
        },
        {
          "id": "s0706b-b7",
          "title": "Valproate: Levels, Liver, Blood and Pregnancy",
          "blocks": [
            {
              "type": "p",
              "text": "Valproate comes as **valproic acid** (Depakene) and **divalproex** (Depakote). It treats **acute mania** and is used for **maintenance** in bipolar disorder."
            },
            {
              "type": "table",
              "caption": "Valproate serum levels",
              "head": [
                "Level (mcg/mL)",
                "Meaning"
              ],
              "rows": [
                [
                  "**50 to 125**",
                  "Range thought to be therapeutic in acute mania"
                ],
                [
                  "**85 to 125**",
                  "What most clinicians aim for in **acute mania**, from analysis of trial data"
                ],
                [
                  "**>100**",
                  "Side effects become **more common**"
                ]
              ],
              "note": "For maintenance, find a dose with the patient that stays in the therapeutic range and is still tolerable."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Mania target",
              "text": "Aim for **85 to 125 mcg/mL** in acute mania. Expect more side effects once the level passes **100 mcg/mL**, so the upper half of the target has a cost."
            },
            {
              "type": "h",
              "text": "Liver, blood, ammonia and pancreas"
            },
            {
              "type": "table",
              "caption": "Valproate adverse effects: common against rare",
              "head": [
                "System",
                "More common",
                "Rare"
              ],
              "rows": [
                [
                  "Liver",
                  "**Transaminase rise** without symptoms",
                  "**Hepatic necrosis**, irreversible **hepatic failure**"
                ],
                [
                  "Blood",
                  "Mild **leukopenia** or **thrombocytopenia**",
                  "**Agranulocytosis**"
                ],
                [
                  "Ammonia",
                  "Level may **rise** even when LFTs are normal",
                  "Not applicable"
                ],
                [
                  "Pancreas",
                  "Not applicable",
                  "**Acute pancreatitis**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Hepatic failure and agranulocytosis are **idiosyncratic**, meaning they cannot be predicted in the individual. Tell patients to come in **at once** if worrying symptoms appear. Hepatic necrosis is more likely in children **younger than 2 years** and in people on **several anticonvulsants**."
            },
            {
              "type": "steps",
              "title": "Valproate monitoring",
              "items": [
                [
                  "Before starting",
                  "**LFTs** and blood counts; a **urine pregnancy test** in women who could become pregnant."
                ],
                [
                  "During treatment",
                  "Most clinicians repeat **LFTs and the CBC** every 6 to 12 months. Table 7.6-2 sets them at 6 months, then yearly."
                ],
                [
                  "If lethargic or confused",
                  "Check an **ammonia** level."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Normal LFTs do not exclude high ammonia",
              "text": "A drowsy or confused patient on valproate needs an **ammonia level**, even when the liver tests look fine."
            },
            {
              "type": "h",
              "text": "Teratogenicity"
            },
            {
              "type": "list",
              "title": "Birth defects linked to valproate",
              "items": [
                "**Neural tube defects**, at a rate of 3% to 5%",
                "**Heart** defects",
                "**Craniofacial** abnormalities",
                "**Limb** malformations"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Think ahead, pregnant or not",
              "text": "Discuss fetal risk with every woman of childbearing age before choosing a mood stabilizer, including those not pregnant now. Advise **adequate contraception**. Many clinicians **avoid valproate altogether** in anyone who could become pregnant, and some regulators now restrict it tightly (see the update)."
            },
            {
              "type": "update",
              "year": 2024,
              "title": "Valproate and reproduction: rules have tightened",
              "text": "Valproate taken in pregnancy harms far more than the neural tube. UK regulator figures: about **1 in 9 babies (11 percent)** has a birth defect, and about **3 or 4 in 10** children have problems with early development. In the United Kingdom valproate has been contraindicated since 2018 in women and girls able to have children unless a **pregnancy prevention programme** is followed. From **January 31, 2024** it must not be started in **any new patient under 55, male or female**, unless **two specialists independently** document that no other treatment is effective or tolerated, or that the reproductive risks do not apply. The regulator also reports a possible risk through fathers (about 5 in 100 children with neurodevelopmental conditions when the father took valproate in the 3 months before conception) and, since September 2024, advises men on valproate and their partners to use effective contraception. These are UK rules; check local rules and labels. In practice: avoid valproate in anyone who could become pregnant when an alternative exists, and never stop it abruptly without a plan.",
              "source": "MHRA, Valproate: reproductive risks and the January 2024 safety measures"
            }
          ]
        },
        {
          "id": "s0706b-b8",
          "title": "Antidepressant Monitoring and Choosing Tests Well",
          "blocks": [
            {
              "type": "h",
              "text": "Monoamine oxidase inhibitors"
            },
            {
              "type": "p",
              "text": "The vital sign to follow is **blood pressure**. MAOIs can cause **orthostasis**. Rarely, a drug or food interaction sets off a **hypertensive crisis**. Measure blood pressure before treatment and as needed afterwards. MAOI blood levels have **no clinical meaning**, so do not order them."
            },
            {
              "type": "h",
              "text": "Tricyclic and tetracyclic antidepressants"
            },
            {
              "type": "p",
              "text": "TCAs can slow or disturb **cardiac conduction**. Ask about heart disease and its risk factors first. Get a baseline **ECG** if the patient has risk factors or is **over 40**. The pulse may rise through the drug's **anticholinergic** action."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Overdose: read the QRS",
              "text": "After a TCA overdose, a QRS longer than 100 milliseconds may predict seizures and ventricular arrhythmias. A widened QRS is an indication for **bicarbonate**."
            },
            {
              "type": "p",
              "text": "Take baseline vital signs with **orthostatic** readings, above all in older adults. Orthostasis from a TCA greatly raises their risk of **hip fracture**. Repeat the readings while titrating."
            },
            {
              "type": "list",
              "title": "When a TCA level is useful",
              "items": [
                "A therapeutic dose is needed **quickly**",
                "The patient needs the **lowest effective dose**, for example because of side effects",
                "**Adherence** is in doubt",
                "A standard dose gives a **poor response**",
                "Another drug may **alter** the TCA level",
                "Depression **returns** after an early response"
              ]
            },
            {
              "type": "table",
              "caption": "TCAs with a meaningful serum level",
              "head": [
                "Drug",
                "Level (ng/mL)"
              ],
              "rows": [
                [
                  "Nortriptyline",
                  "50 to 150"
                ],
                [
                  "Desipramine",
                  ">125"
                ],
                [
                  "Imipramine",
                  ">200, counting imipramine plus its metabolite desipramine"
                ]
              ],
              "note": "Draw about 12 hours after a dose, usually before the morning dose, and at steady state, which takes five half-lives or more from the latest dose change."
            },
            {
              "type": "table",
              "caption": "MAOIs and TCAs: what to monitor",
              "head": [
                "Feature",
                "MAOIs",
                "TCAs"
              ],
              "rows": [
                [
                  "Main hazard",
                  "Orthostasis; rare **hypertensive crisis**",
                  "**Conduction** problems; orthostasis and falls"
                ],
                [
                  "Baseline check",
                  "**Blood pressure**",
                  "**Orthostatic** vital signs; **ECG** if over 40 or at risk"
                ],
                [
                  "Blood level",
                  "**Not useful**",
                  "Useful in selected situations"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Timing a TCA level",
              "text": "Draw it about **12 hours** after a dose and at **steady state**, which takes **five half-lives** or more from the latest dose change. For an **MAOI**, order no level: follow the **blood pressure**."
            },
            {
              "type": "h",
              "text": "Choosing tests wisely"
            },
            {
              "type": "p",
              "text": "Two duties run through all laboratory work in psychiatry. Stay alert for **medical or neurologic conditions** that imitate psychiatric illness. Watch for **drug toxicity** by checking the right tests at regular intervals."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Will the result change what you do?",
              "text": "Order a test when its result could **change management**. No test has perfect **sensitivity**, **specificity** or **predictive value**, and broad routine panels add cost with little benefit to care."
            }
          ]
        }
      ]
    }
  ]
});
