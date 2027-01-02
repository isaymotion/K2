({
  title: "Serum Levels and Drug Safety Monitoring",
  sections: [
    { id: "s0706b-b1", title: "Why and When to Check a Drug Level", blocks: [
      { type: "p", text: "A serum drug level answers one question: is the amount in the blood **subtherapeutic**, **therapeutic** or **toxic**? The aim is twofold. Keep the patient out of toxicity, and make sure the dose is large enough to work. Levels matter most for drugs that have a defined therapeutic range." },
      { type: "list", title: "Common reasons to order a level", items: [
        "**Mental status change** soon after the dose was changed",
        "Known or suspected **overdose**",
        "A question about **adherence**"
      ] },
      { type: "callout", kind: "pearl", title: "New psychiatric symptoms can be the drug", text: "Toxic levels can produce **psychiatric symptoms**. Before raising a dose for new confusion or agitation, ask whether the drug itself is the cause, and check a level where one is useful." },
      { type: "callout", kind: "caution", title: "A level in range is not always safe", text: "**Older adults** and people with **severe medical illness** can have serious reactions while the level sits inside the usual therapeutic range. Treat the patient, not the number." },
      { type: "h", text: "What moves a level" },
      { type: "p", text: "Two organs do most of the work: the **liver** (metabolism) and the **kidneys** (clearance). In the liver, the **cytochrome P450 (CYP)** enzymes are central. Other drugs and the patient's own genes both change how fast these enzymes work." },
      { type: "table", caption: "What changes CYP activity, and what happens to the drug level", head: ["Influence", "Effect on metabolism", "Effect on the level"], rows: [
        ["CYP **inducer** added", "Speeds up", "**Falls**"],
        ["CYP **inhibitor** added", "Slows down", "May **rise**"],
        ["**Poor** metabolizer genotype", "Little enzyme activity", "May be **high** on ordinary doses"],
        ["**Ultrarapid** metabolizer genotype", "Very fast", "May be **very low**"]
      ], note: "The effect applies to drugs cleared by that particular enzyme." },
      { type: "defs", title: "The four CYP phenotypes (CYP2D6 is the usual example)", items: [
        ["Ultrarapid metabolizer", "Clears the drug so quickly that levels can be **very low**."],
        ["Extensive metabolizer", "The second phenotype in order of speed. The current term is **normal metabolizer**."],
        ["Intermediate metabolizer", "Falls **between** extensive and poor."],
        ["Poor metabolizer", "Handles **CYP2D6** drugs badly, so a usual dose can give a high level."]
      ] },
      { type: "callout", kind: "exam", title: "Induce down, inhibit up", text: "An **inducer** lowers the level of drugs that use the enzyme. An **inhibitor** raises it. A **poor metabolizer** behaves as if an inhibitor were always present; an **ultrarapid metabolizer** behaves as if an inducer were." }
    ] },
    { id: "s0706b-b2", title: "Antipsychotics: Levels and Metabolic Checks", blocks: [
      { type: "p", text: "Most antipsychotics are dosed by **clinical response**, not by blood level. Raise the dose until symptoms are reasonably controlled and side effects are still acceptable. A level is a problem-solving tool, not a routine test." },
      { type: "table", caption: "When an antipsychotic level helps", head: ["Situation", "What the level may reveal"], rows: [
        ["Suspected **nonadherence**", "Whether the drug is being taken"],
        ["**Poor response** to an adequate dose", "Possible **rapid hepatic metabolism**"]
      ] },
      { type: "h", text: "Metabolic monitoring" },
      { type: "p", text: "Atypical antipsychotics may lead to **metabolic syndrome**, so laboratory checks are scheduled from day one. Ask at baseline about **obesity** in the patient and in the family." },
      { type: "table", caption: "Metabolic schedule for a patient starting an atypical antipsychotic", head: ["Measure", "Baseline", "Early follow-up", "Long term"], wide: true, rows: [
        ["Fasting **lipid profile**", "Yes", "At 3 months", "Annually"],
        ["Fasting **glucose** or **hemoglobin A1c**", "Yes", "At 3 months", "Annually"],
        ["**Weight** and **BMI**", "Yes", "Monthly for 3 months", "Quarterly"],
        ["**Waist circumference**", "Yes", "Monthly for 3 months", "Quarterly"],
        ["Personal and family history of **obesity**", "Yes", "Not scheduled", "Not scheduled"]
      ], note: "Schedules differ. For the 2020 schedule to learn, see the update under Metabolic Monitoring." },
      { type: "callout", kind: "exam", title: "Two clocks to remember", text: "Blood tests (lipids and glucose or A1c): **baseline, 4 months after starting, then at least yearly**. Weight (BMI): **every visit for 6 months, then at least quarterly**. This is the 2020 APA schedule (see the update under Metabolic Monitoring)." },
      { type: "callout", kind: "caution", title: "Do not wait for the next due date", text: "Repeat lipids and glucose **early** if the patient gains a lot of weight or has symptoms that suggest **diabetes**." },
      { type: "h", text: "When weight climbs" },
      { type: "steps", title: "Responding to antipsychotic weight gain", items: [
        ["Measure", "Compare today's weight with the **baseline** weight."],
        ["Recognize the threshold", "A gain of **5% or more** is the point at which many clinicians act."],
        ["Consider a switch", "Many clinicians change to a **different antipsychotic**."],
        ["If a switch is unwise", "Adding **metformin** may be considered."]
      ] },
      { type: "callout", kind: "pearl", title: "Good response, rising weight", text: "When the current antipsychotic is clearly working and a change would be clinically unwise, **adjunctive metformin** is the option to discuss." }
    ] },
    { id: "s0706b-b3", title: "Clozapine: Levels and Blood Counts", blocks: [
      { type: "p", text: "Clozapine (Clozaril) needs two kinds of blood test. **Levels** help judge dose and response. **Blood counts** guard against **agranulocytosis**. Draw the level as a **trough**: in the morning, before the morning dose." },
      { type: "h", text: "Interpreting the level" },
      { type: "table", caption: "Clozapine plasma levels and what they suggest", head: ["Level (ng/mL)", "Meaning"], rows: [
        ["100", "Widely treated as the lowest level likely to work"],
        ["200 to 400", "Studies suggest the best efficacy may be reached here"],
        ["200 to 700", "May track better with response, yet some patients still do not respond"],
        ["Above 350", "In one study of **refractory schizophrenia**, responders were more likely to be at this level"]
      ], note: "No therapeutic range is formally established. Response and side effects at a given dose vary widely between patients." },
      { type: "callout", kind: "caution", title: "Seizures rise with dose", text: "Seizure risk goes up at clozapine doses of **600 mg/day or greater**." },
      { type: "h", text: "Starting and routine monitoring" },
      { type: "p", text: "**Leukopenia** in psychiatric practice is often due to clozapine, so a CBC must come before the first dose. Two sets of rules exist. The **older US rules** used the WBC together with the absolute neutrophil count (**ANC**): to start, the WBC had to be 3,500/mm3 or more and the ANC 2,000/mm3 or more, and the dispensing pharmacy had to receive each result before it released the drug. The **current US label** uses the **ANC alone**, and the registry has ended (see the update). The count limits and gap rules below are the older two-count rules." },
      { type: "steps", title: "Routine CBC schedule while counts stay normal", items: [
        ["Months 1 to 6", "**Weekly**"],
        ["Months 7 to 12", "**Every other week**"],
        ["After month 12", "**Every 4 weeks**"],
        ["After stopping with normal counts", "Usually 4 more weeks of CBC checks"]
      ] },
      { type: "table", caption: "Acting on a low count: older two-count rules (WBC and ANC per mm3)", head: ["WBC", "ANC", "Clozapine", "Next step"], wide: true, rows: [
        ["3,000 to 3,500", "1,500 to 2,000", "May continue", "Check WBC and ANC twice weekly"],
        ["2,000 to 3,000 (moderate)", "1,000 to 1,500 (moderate)", "Interrupt", "May retry after WBC reaches 3,500 and ANC reaches 2,000"],
        ["Below 2,000 (severe)", "Below 1,000 (severe)", "Stop", "No rechallenge, even if counts recover"]
      ], note: "Either count can place the patient in a row. The hold line is a WBC under 3,000 or an ANC under 1,500. Current US practice follows the ANC alone (see the update)." },
      { type: "list", title: "After an abnormal count (older rules)", items: [
        "If clozapine was stopped for a low count, severity decides whether checks are daily, twice weekly or weekly.",
        "Keep checking until the WBC is back to 3,500 and the ANC to 2,000, and for no less than 4 weeks after the stop date.",
        "After a successful restart: weekly for 1 year, then every other week for 6 months, then every 4 weeks."
      ] },
      { type: "h", text: "Gaps in treatment" },
      { type: "table", caption: "Blood count schedule after a treatment gap: older rules (earlier counts always normal)", head: ["Stage before the gap", "Gap under 1 month", "Gap over 1 month"], rows: [
        ["Weekly stage (first 6 months)", "Resume weekly; step down at 6 months of total treatment", "6 unbroken months of normal weekly checks before stepping down"],
        ["Every-other-week stage (6 to 12 months)", "Weekly for 6 weeks, then every other week", "Weekly for 6 months"],
        ["Every-4-weeks stage (over 1 year)", "Weekly for 6 weeks, then monthly", "Weekly for 6 months, then 6 months of every-other-week checks, then monthly"]
      ] },
      { type: "callout", kind: "exam", title: "Follow the ANC", text: "Current US rules use the **ANC alone**. Baseline: at least **1,500 per microliter**, or **1,000** in **benign ethnic neutropenia**. Then **weekly** for 6 months, **every 2 weeks** to month 12, and **monthly** while the ANC stays normal (see the update)." },
      { type: "callout", kind: "pearl", title: "Ask how long the gap was", text: "When a patient returns after missing clozapine, find out the **length of the gap** and the **stage of monitoring** reached before it. Then check the current local rule, because the schedule depends on both." }
    ] },
    { id: "s0706b-b4", title: "Clozapine Myocarditis and NMS", blocks: [
      { type: "p", text: "Two rare antipsychotic emergencies can look alike. Both may bring **fever**, **tachycardia** and a sick patient. The workup separates them." },
      { type: "h", text: "Clozapine myocarditis and cardiomyopathy" },
      { type: "p", text: "Clozapine can **infrequently** trigger **myocarditis** or **cardiomyopathy**. New cardiac or respiratory symptoms need a medical evaluation with specialist help. Tests may include an **ECG**, **troponin** or another cardiac biomarker, and **echocardiography**, which uses ultrasound echoes processed by computer to show the heart's structure." },
      { type: "case", title: "Ms. R, one month into clozapine", text: "Ms. R, 36, has schizophrenia and began clozapine about a month ago. She is now on the medical ward with fever, a fast pulse and shortness of breath. Her team suspects NMS. The consulting psychiatrist holds clozapine and asks for a cardiology review. Her ECG changes are nonspecific, troponins are raised, and the echocardiogram shows a weak left ventricle.", point: "The diagnosis was **clozapine-induced myocarditis**. Fever and autonomic signs soon after starting clozapine call for a cardiac workup, not only an NMS workup." },
      { type: "h", text: "Neuroleptic malignant syndrome" },
      { type: "p", text: "**NMS** is a rare reaction to neuroleptics that can kill. Sustained muscle contraction produces heat, and central **thermoregulation** fails at the same time. Muscle then breaks down." },
      { type: "list", title: "The four core features", items: [
        "**Hyperthermia**",
        "**Generalized rigidity**, often severe",
        "**Altered mental status**",
        "**Autonomic instability**"
      ] },
      { type: "steps", title: "From rigidity to renal failure", items: [
        ["Contraction", "Muscles stay contracted and generate **heat**."],
        ["Breakdown", "**Rhabdomyolysis** releases **CK** into the blood."],
        ["Myoglobin", "**Myoglobin** reaches the kidneys."],
        ["Kidney injury", "**Acute renal failure** may follow."]
      ] },
      { type: "table", caption: "Laboratory findings in NMS", head: ["Test", "Typical finding"], rows: [
        ["**CK**", "Usually **>1,000 IU/L**; moderate rise very early; can be normal or close to it before rigidity is marked"],
        ["**WBC**", "Typically **10,000 to 40,000/mm3**"],
        ["**Serum iron**", "Commonly **low**"],
        ["**Liver enzymes**", "May be raised"],
        ["**Urine myoglobin**", "Checked as part of the **urinalysis**"]
      ] },
      { type: "list", title: "Ordering the workup", items: [
        "Blood: **CBC**, electrolytes, BUN, creatinine and **CK**.",
        "Fever workup: **blood and urine cultures**.",
        "Look for serious **medical or neurologic** mimics of NMS."
      ] },
      { type: "p", text: "Treatment starts with **stopping the neuroleptic**, then **hydration** and supportive care. Options to consider are the muscle relaxant **dantrolene** and the dopamine agonist **bromocriptine**. **Amantadine**, **benzodiazepines** and **ECT** have anecdotal support. Evidence for any one of these is limited." },
      { type: "p", text: "Death may come from hyperpyrexia, **aspiration pneumonia**, kidney or liver failure, respiratory arrest or cardiovascular collapse." },
      { type: "callout", kind: "exam", title: "CK alone does not make NMS", text: "A high CK without **hyperthermia** and **rigidity** does not indicate NMS. Other causes include repeated **IM injections**, long or agitated time in **restraint**, and **dystonic reactions**." },
      { type: "callout", kind: "caution", title: "An early normal CK can mislead", text: "If rigidity has not fully developed, the CK may still be **normal or near-normal**. Do not rule out NMS on that result alone." },
      { type: "callout", kind: "pearl", title: "Hold first, then sort it out", text: "For a febrile, tachycardic patient on clozapine, **hold the drug** and test for both problems: **CK** for NMS, **troponin, ECG and echocardiogram** for the heart." }
    ] },
    { id: "s0706b-b5", title: "Carbamazepine, Oxcarbazepine and Lamotrigine", blocks: [
      { type: "h", text: "Carbamazepine" },
      { type: "p", text: "Carbamazepine (Tegretol) can change white cell and platelet counts and, rarely, red cells. **Hyponatremia** is common, above all in older adults. The dangerous reactions are rare: **aplastic anemia**, **agranulocytosis**, thrombocytopenia, **exfoliative dermatitis** and **hepatic failure**." },
      { type: "table", caption: "Carbamazepine monitoring", head: ["When", "What to check"], rows: [
        ["Before starting", "**CBC** with differential and platelets, **LFTs**, renal function; **electrolytes**, above all in older or vulnerable patients"],
        ["Before starting, by ancestry", "**HLA-B∗1502** when ancestry makes the allele more likely (see the update)"],
        ["Before starting, if pregnancy is possible", "**Urine pregnancy test**"],
        ["First 2 months", "Many clinicians repeat **CBC and LFTs** every 2 weeks"],
        ["Later, if results stay normal", "**CBC, LFTs and serum level** every 3 to 6 months"]
      ], note: "Table 7.6-2 spaces these tests differently: CBC 2 weeks after dose changes, at 2 months, then every 6 months, with LFTs every 6 months." },
      { type: "callout", kind: "exam", title: "HLA-B∗1502 and Stevens-Johnson syndrome", text: "The **HLA-B∗1502** allele raises the risk of severe skin reactions such as **Stevens-Johnson syndrome**. It is found more often in people with **Asian ancestry**, including parts of the **Philippines**, and is rare elsewhere. If the test is positive, **do not give carbamazepine or oxcarbazepine** unless benefit clearly outweighs risk. **HLA-A∗31:01** is a second risk allele for carbamazepine (see the update)." },
      { type: "callout", kind: "caution", title: "Warning signs to teach the patient", text: "Ask the patient to report **petechiae**, **fever** or other signs of infection, **pallor**, marked **weakness**, a **rash**, or signs of liver injury." },
      { type: "h", text: "Levels and toxicity" },
      { type: "p", text: "The anticonvulsant target is **4 to 12 μg/mL**. No target is established for mood disorders, but most clinicians reach this range before calling the drug a failure. Draw the level **before the morning dose**, once the total daily dose has been steady for **at least 5 days**. Toxic effects are common **above 15 μg/mL**." },
      { type: "list", title: "Signs of toxicity", items: [
        "Gut and bladder: **nausea**, vomiting, **urinary retention**",
        "Brain: **ataxia**, **nystagmus**, drowsiness, confusion, agitation",
        "Very high levels: **dysrhythmias**, **seizures**, **respiratory depression**"
      ] },
      { type: "h", text: "Interactions" },
      { type: "defs", items: [
        ["Drugs that slow its metabolism", "**Cimetidine**, **isoniazid**, valproic acid, propoxyphene, **erythromycin** and its relatives, and other CYP 3A4 inhibitors. They can raise the level."],
        ["CYP 3A4 induction", "Carbamazepine is a **strong inducer**. It lowers other drugs that use this enzyme, and may lower **hormonal contraceptive** levels."],
        ["Autoinduction", "It speeds up **its own** metabolism, usually **several weeks** after starting, so its level drops. Recheck and adjust the dose."],
        ["Protein binding", "Only the **free (unbound)** drug is active. With low protein or malnutrition, check **albumin**; the dose may need adjusting, above all if toxic signs appear."]
      ] },
      { type: "p", text: "Carbamazepine is **teratogenic**. Risks include **neural tube defects**. Advise adequate contraception, and remember that hormonal methods may be weakened." },
      { type: "h", text: "Oxcarbazepine and lamotrigine" },
      { type: "table", caption: "Carbamazepine compared with oxcarbazepine", head: ["Feature", "Carbamazepine", "Oxcarbazepine"], rows: [
        ["Established serum target", "**4 to 12 μg/mL** (seizures only)", "**None**"],
        ["Drug interactions", "Many", "**Fewer**"],
        ["Hyponatremia", "Common", "Clinically significant cases are **more frequent**"],
        ["Baseline tests", "CBC, LFTs, renal function, often electrolytes", "**Electrolytes** (many clinicians); pregnancy test"],
        ["Hormonal contraception", "May be **less effective**", "May be **less effective**"]
      ] },
      { type: "p", text: "**Lamotrigine** has no established therapeutic level either. Titrate it to **clinical response**." },
      { type: "case", title: "Mrs. L, confused after a switch", text: "Mrs. L, 58, has bipolar I disorder. She tolerated carbamazepine poorly and was moved to oxcarbazepine. A month later she and her spouse describe memory trouble and spells of confusion. In the office she is drowsy and inattentive. Her sodium is 118 mEq/L. She is admitted and oxcarbazepine is stopped.", point: "New confusion on oxcarbazepine or carbamazepine calls for a **serum sodium** to look for **hyponatremia**." },
      { type: "callout", kind: "pearl", title: "Check sodium as well as the level", text: "Any cognitive change on carbamazepine deserves a **serum sodium**. The same risk applies to its analogs **oxcarbazepine** and **eslicarbazepine**." }
    ] },
    { id: "s0706b-b6", title: "Lithium: Levels, Toxicity and Follow-Up", blocks: [
      { type: "p", text: "Lithium has a **narrow therapeutic index**: the helpful level and the harmful level are close together. Regular levels are therefore essential." },
      { type: "table", caption: "Lithium serum levels and their meaning", head: ["Level (mEq/L)", "Meaning"], rows: [
        ["**0.8 to 1.2**", "Target in **acute mania**"],
        ["**0.6 to 0.8**", "Common **maintenance** goal, above all if 0.8 or more brings side effects (see the update)"],
        ["**>1.2**", "Toxic symptoms may **begin**"],
        ["**>1.4**", "Toxic symptoms are **common**"],
        ["**>2**", "An example of a high level: consult **nephrology** or **internal medicine**"]
      ] },
      { type: "callout", kind: "caution", title: "Toxic below 1.2", text: "**Older** or seriously ill patients can be toxic at levels **under 1.2 mEq/L**. Side effects depend on dose, so the best maintenance level differs from person to person." },
      { type: "h", text: "Recognizing toxicity" },
      { type: "p", text: "Look for **tremor**, **sedation** and **confusion**. Higher levels can bring **delirium**, **seizures**, coma and death. Dialysis is the preferred way to bring down a high level, because long exposure makes **irreversible brain damage** more likely." },
      { type: "h", text: "Timing the sample" },
      { type: "steps", title: "Getting a level you can trust", items: [
        ["Wait for steady state", "**Five half-lives**, usually **5 days** after a dose change if the kidneys are normal."],
        ["Time the draw", "As near as possible to **12 hours** from the previous dose."],
        ["Draw a trough", "Usually in the morning, **before** the morning dose."],
        ["Suspected toxicity", "Do not wait: draw **sooner**."]
      ] },
      { type: "table", caption: "Lithium follow-up schedule", head: ["Test", "Baseline", "Ongoing"], rows: [
        ["**Lithium level**", "Not applicable", "Every **3 to 6 months**; more often with poor renal function, debility or toxic signs"],
        ["**BUN, creatinine, urinalysis**", "Yes", "Once or twice in the first 6 months, then every 6 to 12 months"],
        ["**TSH**", "Yes", "Same timing as the renal tests, plus whenever hypothyroid symptoms appear"],
        ["**Calcium**", "Many clinicians", "Every 6 to 12 months"],
        ["**WBC**", "Often", "Not scheduled"],
        ["**Urine pregnancy test**", "If pregnancy is possible", "Not scheduled"],
        ["**ECG**", "If **over 40** or with cardiovascular risk factors", "Many clinicians repeat it **yearly**; guidelines vary"]
      ], note: "Table 7.6-2 puts BMP, TSH and calcium on a fixed 6-month cycle." },
      { type: "defs", title: "Why each test is there", items: [
        ["Thyroid", "Lithium often affects the thyroid. Watch for **fatigue**, **cold intolerance**, and changes in skin, voice or weight."],
        ["Calcium", "Lithium is linked to **parathyroid** dysfunction and **hypercalcemia**."],
        ["White cells", "Lithium commonly causes a **mild leukocytosis**, so a pretreatment count helps later."],
        ["Interacting drugs", "**Diuretics** and certain **NSAIDs** may change the level. Monitor closely."]
      ] },
      { type: "case", title: "Mr. D, a high white count with no infection", text: "Mr. D, 48, has schizoaffective disorder and has been stable on lithium and risperidone for three years. During an admission for chest pain, his WBC stays between 12,000 and 16,000/mm3 and the team calls hematology. The psychiatrist finds that the count was normal before lithium was started.", point: "**Leukocytosis** is a common lithium effect. A **baseline WBC** makes it easy to recognize and add to the differential." },
      { type: "h", text: "Pregnancy" },
      { type: "p", text: "First-trimester exposure raises the risk of congenital heart disease, so **weigh risk and benefit** with care. Follow levels closely through pregnancy and **after labor**, when rapid **fluid shifts** can change them quickly." },
      { type: "callout", kind: "exam", title: "The lithium numbers", text: "In mEq/L, acute mania needs **0.8 to 1.2** and standard maintenance is **0.6 to 0.8** (see the update). Draw at **12 hours**, about **5 days** after a dose change." },
      { type: "callout", kind: "pearl", title: "Tired on lithium? Think thyroid", text: "Fatigue, feeling cold and weight change can look like depression. Check **thyroid studies** before changing the mood treatment." }
    ] },
    { id: "s0706b-b7", title: "Valproate: Levels, Liver, Blood and Pregnancy", blocks: [
      { type: "p", text: "Valproate comes as **valproic acid** (Depakene) and **divalproex** (Depakote). It treats **acute mania** and is used for **maintenance** in bipolar disorder." },
      { type: "table", caption: "Valproate serum levels", head: ["Level (mcg/mL)", "Meaning"], rows: [
        ["**50 to 125**", "Range thought to be therapeutic in acute mania"],
        ["**85 to 125**", "What most clinicians aim for in **acute mania**, from analysis of trial data"],
        ["**>100**", "Side effects become **more common**"]
      ], note: "For maintenance, find a dose with the patient that stays in the therapeutic range and is still tolerable." },
      { type: "callout", kind: "exam", title: "Mania target", text: "Aim for **85 to 125 mcg/mL** in acute mania. Expect more side effects once the level passes **100 mcg/mL**, so the upper half of the target has a cost." },
      { type: "h", text: "Liver, blood, ammonia and pancreas" },
      { type: "table", caption: "Valproate adverse effects: common against rare", head: ["System", "More common", "Rare"], rows: [
        ["Liver", "**Transaminase rise** without symptoms", "**Hepatic necrosis**, irreversible **hepatic failure**"],
        ["Blood", "Mild **leukopenia** or **thrombocytopenia**", "**Agranulocytosis**"],
        ["Ammonia", "Level may **rise** even when LFTs are normal", "Not applicable"],
        ["Pancreas", "Not applicable", "**Acute pancreatitis**"]
      ] },
      { type: "p", text: "Hepatic failure and agranulocytosis are **idiosyncratic**, meaning they cannot be predicted in the individual. Tell patients to come in **at once** if worrying symptoms appear. Hepatic necrosis is more likely in children **younger than 2 years** and in people on **several anticonvulsants**." },
      { type: "steps", title: "Valproate monitoring", items: [
        ["Before starting", "**LFTs** and blood counts; a **urine pregnancy test** in women who could become pregnant."],
        ["During treatment", "Most clinicians repeat **LFTs and the CBC** every 6 to 12 months. Table 7.6-2 sets them at 6 months, then yearly."],
        ["If lethargic or confused", "Check an **ammonia** level."]
      ] },
      { type: "callout", kind: "pearl", title: "Normal LFTs do not exclude high ammonia", text: "A drowsy or confused patient on valproate needs an **ammonia level**, even when the liver tests look fine." },
      { type: "h", text: "Teratogenicity" },
      { type: "list", title: "Birth defects linked to valproate", items: [
        "**Neural tube defects**, at a rate of 3% to 5%",
        "**Heart** defects",
        "**Craniofacial** abnormalities",
        "**Limb** malformations"
      ] },
      { type: "callout", kind: "caution", title: "Think ahead, pregnant or not", text: "Discuss fetal risk with every woman of childbearing age before choosing a mood stabilizer, including those not pregnant now. Advise **adequate contraception**. Many clinicians **avoid valproate altogether** in anyone who could become pregnant, and some regulators now restrict it tightly (see the update)." }
    ] },
    { id: "s0706b-b8", title: "Antidepressant Monitoring and Choosing Tests Well", blocks: [
      { type: "h", text: "Monoamine oxidase inhibitors" },
      { type: "p", text: "The vital sign to follow is **blood pressure**. MAOIs can cause **orthostasis**. Rarely, a drug or food interaction sets off a **hypertensive crisis**. Measure blood pressure before treatment and as needed afterwards. MAOI blood levels have **no clinical meaning**, so do not order them." },
      { type: "h", text: "Tricyclic and tetracyclic antidepressants" },
      { type: "p", text: "TCAs can slow or disturb **cardiac conduction**. Ask about heart disease and its risk factors first. Get a baseline **ECG** if the patient has risk factors or is **over 40**. The pulse may rise through the drug's **anticholinergic** action." },
      { type: "callout", kind: "caution", title: "Overdose: read the QRS", text: "After a TCA overdose, a QRS longer than 100 milliseconds may predict seizures and ventricular arrhythmias. A widened QRS is an indication for **bicarbonate**." },
      { type: "p", text: "Take baseline vital signs with **orthostatic** readings, above all in older adults. Orthostasis from a TCA greatly raises their risk of **hip fracture**. Repeat the readings while titrating." },
      { type: "list", title: "When a TCA level is useful", items: [
        "A therapeutic dose is needed **quickly**",
        "The patient needs the **lowest effective dose**, for example because of side effects",
        "**Adherence** is in doubt",
        "A standard dose gives a **poor response**",
        "Another drug may **alter** the TCA level",
        "Depression **returns** after an early response"
      ] },
      { type: "table", caption: "TCAs with a meaningful serum level", head: ["Drug", "Level (ng/mL)"], rows: [
        ["Nortriptyline", "50 to 150"],
        ["Desipramine", ">125"],
        ["Imipramine", ">200, counting imipramine plus its metabolite desipramine"]
      ], note: "Draw about 12 hours after a dose, usually before the morning dose, and at steady state, which takes five half-lives or more from the latest dose change." },
      { type: "table", caption: "MAOIs and TCAs: what to monitor", head: ["Feature", "MAOIs", "TCAs"], rows: [
        ["Main hazard", "Orthostasis; rare **hypertensive crisis**", "**Conduction** problems; orthostasis and falls"],
        ["Baseline check", "**Blood pressure**", "**Orthostatic** vital signs; **ECG** if over 40 or at risk"],
        ["Blood level", "**Not useful**", "Useful in selected situations"]
      ] },
      { type: "callout", kind: "exam", title: "Timing a TCA level", text: "Draw it about **12 hours** after a dose and at **steady state**, which takes **five half-lives** or more from the latest dose change. For an **MAOI**, order no level: follow the **blood pressure**." },
      { type: "h", text: "Choosing tests wisely" },
      { type: "p", text: "Two duties run through all laboratory work in psychiatry. Stay alert for **medical or neurologic conditions** that imitate psychiatric illness. Watch for **drug toxicity** by checking the right tests at regular intervals." },
      { type: "callout", kind: "pearl", title: "Will the result change what you do?", text: "Order a test when its result could **change management**. No test has perfect **sensitivity**, **specificity** or **predictive value**, and broad routine panels add cost with little benefit to care." }
    ] }
  ]
})
