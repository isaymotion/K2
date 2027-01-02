/* Section 7.11, Medical Error: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-11", "guide", {
  "intro": "Medical error is common and hard to reduce, and psychiatry has its own risks: locked units, look-alike drug names, restraint, and suicide on the ward. Most causes lie in systems such as handoffs, records and workload, not only in one person. Prevention depends on clear orders, structured handoffs, easy reporting without blame, and honest disclosure to the patient. US rules on privacy, work hours and hospital oversight are labelled as such.",
  "objectives": [
    "Distinguish a medical error from an adverse event and from negligence.",
    "Classify errors in general medicine and on inpatient psychiatry units.",
    "Identify the main causes of medication, handoff and record-keeping errors.",
    "Write safe orders, including as-needed orders, without dangerous abbreviations.",
    "Apply the safeguards for restraint, seclusion and the suicidal inpatient.",
    "Use I-PASS and medication reconciliation to make transitions of care safer.",
    "Disclose an error to a patient with an explanation and a genuine apology."
  ],
  "parts": [
    {
      "title": "Types and causes of medical error",
      "sections": [
        {
          "id": "s0711-a1",
          "title": "Scale and meaning of medical error",
          "blocks": [
            {
              "type": "p",
              "text": "Clinicians aim for flawless care, but people and technology both fail. Medical error is common, costly in lives, and has proved hard to reduce. The 2013 estimate is far above the 1999 one, which suggests there is still much room to improve."
            },
            {
              "type": "table",
              "caption": "Published estimates of harm",
              "head": [
                "Year",
                "Who reported it",
                "Estimate"
              ],
              "rows": [
                [
                  "1991",
                  "**Harvard Medical Practice Study**",
                  "Up to **1.3 million** people injured across the US while in hospital care"
                ],
                [
                  "1999",
                  "**Institute of Medicine (IOM)**",
                  "**44,000 to 98,000** possible US deaths a year from medical error"
                ],
                [
                  "2013",
                  "**John T. James**, Journal of Patient Safety",
                  "More than 400,000 premature hospital deaths a year tied to preventable harm, drawn from studies published 2008 to 2011"
                ],
                [
                  "2016",
                  "British Medical Journal",
                  "Medical error ranked as the third leading cause of US deaths"
                ],
                [
                  "2019",
                  "**World Health Organization (WHO)**",
                  "A 1 in 300 chance that a patient is harmed during care"
                ]
              ],
              "note": "The IOM is now called the National Academy of Medicine."
            },
            {
              "type": "p",
              "text": "Risk is not shared evenly. Inherent bias affects who is harmed. It can relate to race or ethnicity, to gender or sexuality, and to socioeconomic status. In 2018, an article (International Journal for Equity in Health) concluded that the heaviest burden fell on women and African-Americans."
            },
            {
              "type": "h",
              "text": "Reporting and safety programs"
            },
            {
              "type": "list",
              "items": [
                "US congressional action has led to laws that make hospitals report errors to **national or state** bodies, yet few such reports have appeared.",
                "Two worries slow reporting: **frivolous lawsuits** after public disclosure, and loss of **patient confidentiality**.",
                "More hospitals now run safety programs, but these lowered error risk only minimally in a 2021 study (Journal of Patient Safety)."
              ]
            },
            {
              "type": "h",
              "text": "Sorting out the terms"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Error of execution (IOM)",
                  "The plan was sound, but it was **not carried out** as meant."
                ],
                [
                  "Error of planning (IOM)",
                  "The **plan itself was wrong** for the goal."
                ],
                [
                  "Adverse event",
                  "Linked to a particular disease process. Usually predictable, or at least a known risk (see the update)."
                ],
                [
                  "Medical error",
                  "Usually leads to an adverse event (see the update). It can cause **temporary or permanent** harm, slow recovery, or cause death."
                ],
                [
                  "Medical mistake (**Johns Hopkins University**)",
                  "Something done or left undone that could harm the patient and that **skilled peers** would have judged wrong **at the time**, whether or not harm followed."
                ]
              ]
            },
            {
              "type": "p",
              "text": "By the IOM categories, every medical error carries some element of negligence (see the update). Finding the reason for an event means asking three things. Did the doctor leave the accepted **standard of treatment**? Could it have been avoided, or did poor **training** cause it? Or was it an unintended accident, better called a **close call** or borderline case?"
            },
            {
              "type": "list",
              "title": "What the Johns Hopkins definition leaves out",
              "items": [
                "The **natural course** of a disease that fails to respond to treatment",
                "**Foreseeable complications** of a procedure that was done correctly",
                "Cases where there is **reasonable disagreement** about whether a mistake was made"
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Error and adverse event can come apart",
              "text": "An **adverse event** is an injury caused by **medical care**, and it can happen with **no error**. Most errors cause **no injury**. **Negligence** is a smaller, legal category (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Judge the act, not the outcome",
              "text": "The Johns Hopkins term rests on what peers would have thought **when the act happened**. A lucky outcome does not erase a mistake."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Watch for bias",
              "text": "Inherent bias changes who gets hurt. Check your own assumptions when a patient belongs to a group that carries **more than its share** of error."
            },
            {
              "type": "update",
              "year": 2019,
              "title": "Correction: what an adverse event is",
              "text": "An **adverse event** is an **injury caused by medical care**, not by the underlying disease. It does not by itself mean that anyone made an **error** or was **negligent**: a first allergic reaction to penicillin is an adverse event without error. A **preventable** adverse event is one that follows an error. Most errors, in turn, cause **no injury**; those are near misses or harmless errors. **Negligence** is the smaller, legal category: care below the expected standard.",
              "source": "AHRQ PSNet, Adverse Events, Near Misses, and Errors; AHRQ PSNet glossary, adverse event"
            }
          ]
        },
        {
          "id": "s0711-a2",
          "title": "Types of error in general medicine",
          "blocks": [
            {
              "type": "p",
              "text": "Medical errors fall into **five** main types. They can also be split by where the fault lies: in the **system** or in an **individual**."
            },
            {
              "type": "table",
              "caption": "Five main types of medical error",
              "head": [
                "Type",
                "What goes wrong",
                "Illustration"
              ],
              "rows": [
                [
                  "**Commission**",
                  "A team member's action harms the patient. The act was wrong, or it was right but **badly performed**",
                  "A correct procedure done with poor technique"
                ],
                [
                  "**Omission**",
                  "A step the patient **clearly needed** for healing was left out",
                  "A needed treatment is never started"
                ],
                [
                  "**Communication**",
                  "Information does not get across between **two or more providers**, or between provider and **patient**",
                  "A key result is not passed to the next team"
                ],
                [
                  "**Contextual**",
                  "The team misses **social factors** that will block treatment after discharge",
                  "A plan that needs transport the patient does not have"
                ],
                [
                  "**Diagnostic**",
                  "The **wrong diagnosis** is made, which can lead to unsuitable or **delayed** treatment",
                  "One illness is labelled as another"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Systematic and individual errors compared",
              "head": [
                "Feature",
                "Systematic error",
                "Individual error"
              ],
              "rows": [
                [
                  "Source",
                  "A faulty **hospital system**, or poor passing of information between units or groups of doctors",
                  "A **particular physician** or team member"
                ],
                [
                  "Who is to blame",
                  "Usually **no single person**",
                  "The **physician**, even when someone they **supervise** made the error"
                ],
                [
                  "Examples",
                  "**Medical records** missing or not retrievable; a **mismatched blood transfusion**",
                  "Prescribing the **wrong medicine**; operating on the **wrong leg**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Diagnostic error leads the list"
            },
            {
              "type": "p",
              "text": "A Johns Hopkins team reviewed **25 years** of US malpractice payouts, from **1986 to 2010**. Diagnostic errors came first. A **2020** report from the Agency for Healthcare Research and Quality (**AHRQ**) suggests they are still prominent."
            },
            {
              "type": "p",
              "text": "Most recent safety work has gone into **medication and surgical** errors. Lowering the rate of diagnostic error matters just as much."
            },
            {
              "type": "steps",
              "title": "Classifying an event",
              "items": [
                [
                  "Ask what happened",
                  "Was something **done**, **left undone**, **not conveyed**, **overlooked** in the patient's social life, or **misdiagnosed**?"
                ],
                [
                  "Ask where the fault sits",
                  "Decide between a flaw in the **delivery system** and the act of an **individual**."
                ],
                [
                  "Ask what followed",
                  "Look for effects such as harm, **delayed treatment**, or a discharge plan that could not work."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Commission or omission",
              "text": "**Commission** is a harmful act, including a correct act done badly. **Omission** is a clearly needed act that was never done."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask about life after discharge",
              "text": "A plan can be medically right and still fail. Asking about the patient's **social situation** before discharge helps prevent a **contextual error**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Supervision carries responsibility",
              "text": "In an individual error, the physician answers for mistakes made by people **under supervision**. Check delegated work."
            }
          ]
        },
        {
          "id": "s0711-a3",
          "title": "Types of error specific to psychiatry",
          "blocks": [
            {
              "type": "p",
              "text": "Interest in medical error has grown, but patients whose main diagnosis is **psychiatric** are often left out of the research. **S.W. Cullen** and colleagues sorted errors on inpatient psychiatry units into **four** categories. Preventive errors were the most common."
            },
            {
              "type": "table",
              "caption": "Cullen categories of inpatient psychiatric error",
              "head": [
                "Category",
                "Meaning",
                "Examples"
              ],
              "rows": [
                [
                  "**Treatment**",
                  "A suitable treatment or procedure is badly **planned** or badly **delivered**",
                  "An intervention is given incorrectly"
                ],
                [
                  "**Diagnostic**",
                  "The psychiatric diagnosis is wrong, or **physical and psychiatric illness are confused** in either direction",
                  "A medical illness is taken for a psychiatric one"
                ],
                [
                  "**Preventive**",
                  "Needed **preventive care** is not offered, or treatment already started is **poorly monitored**",
                  "**Safety protocols** are missing or interrupted"
                ],
                [
                  "**Other**",
                  "Problems outside the first three groups",
                  "Problem **transfers** and **discharges**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The four Cullen categories",
              "text": "Inpatient psychiatric errors are **treatment**, **diagnostic**, **preventive** or **other**. A lapse in a **safety protocol** is a **preventive** error."
            },
            {
              "type": "list",
              "title": "Safety measures whose failure counts as a preventive error",
              "items": [
                "**Fall precautions**",
                "**Locked unit doors**",
                "**Breakaway closet fittings**, which lower ligature risk",
                "**15-minute checks** when a patient has suicidal ideation"
              ]
            },
            {
              "type": "h",
              "text": "Why psychiatric patients get less safe medical care"
            },
            {
              "type": "list",
              "items": [
                "Staff outside psychiatry felt **ill-prepared** for patients who had past psychiatric treatment or admission, or who were in **emotional distress**.",
                "Patients who were **disruptive or uncooperative** often had a **hurried or incomplete medical examination**.",
                "**Adherence problems** in people who also have a medical illness can make a safe, fitting **discharge plan** hard to carry out."
              ]
            },
            {
              "type": "p",
              "text": "Two changes are needed to bring the error rate down. **Stigma** about mental illness must fall. **All health care providers** must learn how complex a patient with active symptoms, such as **psychosis**, can look."
            },
            {
              "type": "case",
              "title": "Mr. D, too agitated to examine",
              "text": "Mr. D, 46, has schizophrenia and is confused and shouting in the emergency room. Staff skip most of the physical examination because he will not cooperate, and they refer him to psychiatry. The next day he is found to have a medical illness that explains his confusion.",
              "point": "This is a **diagnostic error**: physical illness was mistaken for a psychiatric condition. A **cursory examination** of a disruptive patient set it up. (Teaching example.)"
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Go back and finish the examination",
              "text": "If agitation cuts the medical examination short, treat it as **incomplete**, not normal. Return to it when the patient is calmer."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Mistakes run both ways",
              "text": "Diagnostic error includes calling a **physical illness psychiatric** and calling a **psychiatric illness physical**. Keep both in mind."
            }
          ]
        },
        {
          "id": "s0711-a4",
          "title": "Causes in general medicine: drugs, hours, and handoffs",
          "blocks": [
            {
              "type": "p",
              "text": "Medical errors have many causes at once. In most settings they track with **inexperience**: **first-year** house officers err more than second- and third-year residents, and **junior** attendings err more than senior ones. Experience helps, but it is not the whole story."
            },
            {
              "type": "h",
              "text": "Medication error in numbers"
            },
            {
              "type": "list",
              "items": [
                "IOM figures for the US link medication error to 1 in 131 outpatient deaths and 1 in 854 inpatient deaths.",
                "The US Food and Drug Administration (FDA) counts over 770,000 patients injured each year.",
                "In France, a **2007** inpatient study traced **50 percent** of serious adverse events to medication error.",
                "In one study, nearly **50 percent** of patients left an inpatient unit with one or more medication errors at **discharge**."
              ]
            },
            {
              "type": "table",
              "caption": "Mayo Clinic groups of medication error causes",
              "head": [
                "Group",
                "Contributors"
              ],
              "rows": [
                [
                  "**Medication factors**",
                  "Names that **sound similar**; a **low therapeutic index**"
                ],
                [
                  "**Patient factors**",
                  "Poor **liver or kidney** function; **cognitive status**; **polypharmacy**"
                ],
                [
                  "**Health care professional factors**",
                  "**Poor handwriting**; **abbreviations** in prescriptions and notes"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Several studies add two more possible contributors: **interruptions** during rounds and **pressure to finish** rounds. On the protective side, a **2019** study from **Sao Paulo, Brazil** tied electronic records in the emergency room to fewer medical errors."
            },
            {
              "type": "h",
              "text": "Working hours"
            },
            {
              "type": "p",
              "text": "The **ACGME** (Accreditation Council for Graduate Medical Education) brought in new US duty-hour rules in **July 2011**. They capped a first-year resident's shift at 16 hours (since changed; see the update on resident hours in the work hours topic). The reason was research showing that long hours harm **both patients and residents**."
            },
            {
              "type": "table",
              "caption": "What shorter intern shifts did and did not do",
              "head": [
                "Question",
                "Finding"
              ],
              "rows": [
                [
                  "Serious errors in intensive care units",
                  "**Fell** when interns worked shorter shifts"
                ],
                [
                  "Sleep",
                  "House staff did **not** sleep more, in longitudinal studies"
                ],
                [
                  "Burnout",
                  "**No drop** in longitudinal studies"
                ],
                [
                  "Stress",
                  "May have **risen**: the same work in less time (**work compression**)"
                ],
                [
                  "Effects of work compression",
                  "Linked to **poorer clinical performance** and **lower satisfaction**"
                ],
                [
                  "Handoffs",
                  "**More** of them, and more handoffs go with **more errors**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Handoff error"
            },
            {
              "type": "p",
              "text": "A **handoff** is the exchange of patient information from staff going off shift to staff coming on. Methods differ between hospitals, and even between departments in one hospital. Some pair **verbal and paper** sign-out. Others use an **electronic document** that is updated all the time. One study counted 24 different handoff mnemonics in one hospital, and many doctors have had **no formal training** in the skill."
            },
            {
              "type": "p",
              "text": "There are growing calls for one **systematic algorithm** used by every department in every hospital. Some US hospitals now train **medical students and residents** in handoff communication."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The duty-hour trade-off",
              "text": "Shorter shifts cut **serious intensive care errors**, but they also brought **more handoffs** and **work compression**, without more sleep or less burnout."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Hand off the same way every time",
              "text": "A shared, fixed format guards against gaps. Learn your unit's method, and ask for **training** if you never had any."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Discharge is a danger point",
              "text": "Close to **half** of patients in one study left an inpatient unit with a medication error. Recheck the drug list at every **transition of care**."
            }
          ]
        },
        {
          "id": "s0711-a5",
          "title": "Causes in general medicine: records, aging, and burnout",
          "blocks": [
            {
              "type": "h",
              "text": "Electronic medical records"
            },
            {
              "type": "p",
              "text": "Electronic medical records (EMRs) are mostly welcomed because they remove errors caused by **illegible handwriting**. Some physicians fear the opposite effect, because the record has taken the place of **face-to-face and phone** conversation. **James Bernat** was one of the first to describe the ethical and quality problems."
            },
            {
              "type": "list",
              "title": "EMR hazards named by Bernat",
              "items": [
                "**Copying and pasting** another clinician's data",
                "Doubt about **who wrote** an entry",
                "**Templates** that record findings nobody actually obtained",
                "Misleading **histories and physical examinations**",
                "**Prefilled data** that no one checks",
                "Poor **discharge summaries**",
                "Weaker **patient-physician communication**",
                "A record that turns into a **billing document**"
              ]
            },
            {
              "type": "p",
              "text": "In one study, medical interns gave patients only **12 percent** of their time, and computers **40 percent**. A doctor who is ticking boxes on a screen may lose **eye contact**, miss parts of the **history**, and overlook **nonverbal signs** that point to the diagnosis."
            },
            {
              "type": "h",
              "text": "An aging population"
            },
            {
              "type": "table",
              "caption": "Growth of the older population",
              "head": [
                "Country and age group",
                "Count",
                "Projection"
              ],
              "rows": [
                [
                  "US, 65 and older",
                  "55.9 million in 2021",
                  "About **73 million** by 2030"
                ],
                [
                  "UK, 75 and older",
                  "5.9 million in 2020",
                  "8.7 million by 2033"
                ]
              ]
            },
            {
              "type": "p",
              "text": "People live longer, often because drugs slow or stop several diseases at once. The price is **polypharmacy**, meaning several medications every day. It raises the risk of **drug-drug interactions**, and some drugs must be given at set times to avoid them. A UK study of **13** long-term residential homes found that the average resident took **seven or more** medications. Aging also changes **metabolism**, so clinicians need better teaching on **renal and hepatic dosing**."
            },
            {
              "type": "h",
              "text": "Overload, fatigue, and burnout"
            },
            {
              "type": "table",
              "caption": "How job overload builds up",
              "head": [
                "Setting or pressure",
                "Effect"
              ],
              "rows": [
                [
                  "Hospital",
                  "Interns carry **too many patients**, and **supervisors are too few**"
                ],
                [
                  "Outpatient care",
                  "**Too few doctors** for the number of patients"
                ],
                [
                  "Managed care pay for **productivity**",
                  "Large caseloads and **overwork** in private practice"
                ],
                [
                  "Rewards for ordering **few laboratory tests**",
                  "Lower cost, but possible **misdiagnosis**, mainly in complex cases that present atypically"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Reported burnout rates",
              "head": [
                "Group",
                "Rate"
              ],
              "rows": [
                [
                  "Medical students",
                  "31% to 49.6%"
                ],
                [
                  "Residents",
                  "Higher than students; as high as 76% in internal medicine"
                ],
                [
                  "Emergency physicians",
                  "51%"
                ],
                [
                  "Psychiatrists",
                  "33%, toward the low end"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Fatigue and burnout cloud **judgment**, and mistakes follow. In 2018 the ACGME added **wellness initiatives** to medical education and US residency programs to bring burnout down."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Why older adults are at risk",
              "text": "**Polypharmacy** brings **drug-drug interactions**, and aging changes **metabolism**. Check **renal and hepatic** dosing in every older patient."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Patient first, screen second",
              "text": "**Meet the patient before** you enter data. Nonverbal clues are easy to lose behind a checklist."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Copied notes can mislead",
              "text": "Copied or prefilled text can record an examination that **never happened**. Review every line before you sign."
            }
          ]
        },
        {
          "id": "s0711-a6",
          "title": "Causes in psychiatry: locked units and medication",
          "blocks": [
            {
              "type": "p",
              "text": "Error in psychiatry also has many causes. Four areas deserve study: the **inpatient setting**, **medication**, **suicide**, and **restraint and seclusion**."
            },
            {
              "type": "h",
              "text": "The locked unit"
            },
            {
              "type": "table",
              "caption": "Safety features that can slow emergency care",
              "head": [
                "Feature",
                "Why it exists",
                "Possible cost"
              ],
              "rows": [
                [
                  "**Locked doors**",
                  "Protects patients and the people around them",
                  "**Emergency treatment** is harder to organize"
                ],
                [
                  "**No sharps** on most units",
                  "Safety. Very small **blood-draw needles** are the exception and are often stored elsewhere",
                  "A patient who needs an **IV** must first be moved to a secure place, so **delay** is inevitable"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Such delays may raise the error rate. Overall, **hospitalized** psychiatric patients have **more medication errors** than psychiatric **outpatients**."
            },
            {
              "type": "h",
              "text": "Medication error"
            },
            {
              "type": "p",
              "text": "Medication is where most psychiatric mistakes occur. The prescription may be miswritten, the drug may not suit the disorder, or the dose may be wrong. **Poor handwriting**, misread by a pharmacist or nurse, is a common cause. One remedy is to type every prescription and send it by computer, known as **electronic prescribing**. Most US practices increasingly do this, and studies increasingly show that computerized orders reduce drug errors."
            },
            {
              "type": "list",
              "title": "Patterns to know",
              "items": [
                "The most common medication error is **wrong drug administration**: a drug meant for someone else, or the right drug at the **wrong dose**.",
                "It happens more on units with **fewer registered nurses**.",
                "It also happens more when two or more patients have the **same or similar names**.",
                "Psychiatric prescription errors involve **antipsychotics** most, then **anxiolytics and antidepressants**."
              ]
            },
            {
              "type": "table",
              "caption": "Drug names that get confused (see Table 7.11-1)",
              "head": [
                "Intended drug",
                "Mistaken for"
              ],
              "rows": [
                [
                  "**Celexa** (citalopram)",
                  "**Celebrex** (celecoxib), for arthritis"
                ],
                [
                  "**Lamictal** (lamotrigine)",
                  "**Lamisil** (terbinafine), an antifungal for nails"
                ],
                [
                  "**Levoxine** (levothyroxine), a thyroid drug",
                  "**Lanoxin** (digoxin)"
                ],
                [
                  "**Metadate CD** (methylphenidate)",
                  "**Methadone** (Dolophine)"
                ],
                [
                  "**Serzone** (nefazodone)",
                  "**Seroquel** (quetiapine)"
                ],
                [
                  "**Zyprexa** (olanzapine)",
                  "**Zyrtec** (cetirizine), for allergies"
                ]
              ],
              "note": "Levoxine was renamed **Levoxyl** after a 1994 FDA report. **Buspirone (BuSpar)** and **bupropion (Wellbutrin)** are another confused pair. Shared sounds cause trouble in both speech and writing."
            },
            {
              "type": "h",
              "text": "As-needed (PRN) orders"
            },
            {
              "type": "p",
              "text": "A growing consensus wants PRN dispensing **re-examined**. In one study, error risk rose by 15 percent with each PRN drug given on a medication round. PRN orders are often vague about when, how often, and how much. Doctors write them, but **nurses** often decide when to give them, and some lack enough training to assess **interactions**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Three parts of every PRN order",
              "text": "State the **indication**, the **frequency**, and the **dosage**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Say it and spell it",
              "text": "Names that share sounds fail over the phone as well as on paper. Giving the **generic name and the reason** for the drug adds a check."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Plan for medical emergencies",
              "text": "On a unit without sharps, IV access means a **transfer**. Recognize medical distress early so the built-in delay does less harm."
            }
          ]
        },
        {
          "id": "s0711-a7",
          "title": "Suicide, liability, and the psychiatrist",
          "blocks": [
            {
              "type": "p",
              "text": "Most psychiatrists **rarely** face a patient's death. **Geriatric** and **consultation-liaison** psychiatrists see it more, but there it is often expected as part of a disease. Suicide is different: it is **unexpected**, and many people see it as **preventable**. That belief is why families may sue for **malpractice**."
            },
            {
              "type": "p",
              "text": "Suicide is **not always preventable**. Some people with a strong wish to die will do so despite real advances in treating suicidal patients."
            },
            {
              "type": "table",
              "caption": "Where mistakes usually arise",
              "head": [
                "Step",
                "What fails"
              ],
              "rows": [
                [
                  "**Assessment**",
                  "The psychiatrist **underestimates** the risk"
                ],
                [
                  "**Protection**",
                  "The risk is judged correctly, but nurses and attendants **do not take the safety steps**, such as **constant observation**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Suicide in hospital",
              "items": [
                "About 5 percent of US suicides occur during a hospital stay (see the update).",
                "Lawsuits are **more common** after suicide in hospital than after suicide in outpatient care.",
                "The likely reason: an actively suicidal inpatient is owed **one-to-one coverage** as the standard of care.",
                "Most cases involve lax use of safety protocols, such as **15-minute checks or one-to-one monitoring**.",
                "Prevention on the unit includes limiting access to **means** and reducing **ligature risk**."
              ]
            },
            {
              "type": "h",
              "text": "How courts see it"
            },
            {
              "type": "p",
              "text": "Courts have not punished psychiatrists for **honest errors of judgment**. One court held that dangerous acts, above all suicide and homicide, can almost never be predicted accurately. A failed prediction, or even a poor judgment, therefore does **not by itself prove negligence**."
            },
            {
              "type": "steps",
              "title": "What is still expected of the psychiatrist",
              "items": [
                [
                  "Evaluate",
                  "Assess the patient properly for **suicide risk**."
                ],
                [
                  "Plan",
                  "Set out a **rational treatment plan** that keeps the risk as low as possible."
                ],
                [
                  "Protect",
                  "See that the chosen level of **observation** is really carried out."
                ]
              ]
            },
            {
              "type": "h",
              "text": "After a patient dies by suicide"
            },
            {
              "type": "table",
              "caption": "How the loss can affect the treating psychiatrist",
              "head": [
                "Stage or response",
                "What it looks like"
              ],
              "rows": [
                [
                  "First reaction",
                  "**Disbelief and shock**"
                ],
                [
                  "Next",
                  "**Guilt**, often with questions: what was missed, could it have been stopped, what else could have been done"
                ],
                [
                  "Severe response in some",
                  "**Leaving practice**, or never again treating suicidal patients"
                ],
                [
                  "More common response",
                  "**Talking with other clinicians**, especially those who have also lost a patient to suicide"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Talking in this way can be very helpful. The psychiatrist learns that they are **not alone**, that not every illness is curable, and that some suicides can be neither **predicted nor prevented** even with exceptional care."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Bad outcome is not proof of negligence",
              "text": "An **honest error of judgment** has not been penalized by courts. The duty is a proper **risk evaluation** and a **rational plan**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Support the colleague",
              "text": "After losing a patient to suicide, a clinician gains most from peers who have **been through it**. Offer that contact early."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "An order is not observation",
              "text": "Correct risk assessment fails if the checks are not done. Confirm that **one-to-one** or **15-minute** monitoring is happening."
            },
            {
              "type": "update",
              "year": 2018,
              "title": "Correction: suicide in hospital is rarer than was taught",
              "text": "The old US estimate of about 1,500 inpatient suicides a year was a guess. A **2018** analysis of national data found **48.5 to 64.9 a year**, of which **31 to 52** were in psychiatric inpatients. Prevention on the ward centers on a room **free of ligature points** and close observation. The **period after discharge** is also one of high risk, so plan follow-up before the patient leaves.",
              "source": "Williams 2018, incidence of suicide in US hospitals"
            }
          ]
        }
      ]
    },
    {
      "title": "Preventing, Reporting and Disclosing Error",
      "sections": [
        {
          "id": "s0711-b1",
          "title": "Restraint and seclusion safety",
          "blocks": [
            {
              "type": "p",
              "text": "Restraint and seclusion can both kill. The harm comes from devices applied wrongly or from a patient left without enough watching. In either setting the core safeguard is the same: **constant vigilance**."
            },
            {
              "type": "table",
              "caption": "How each intervention causes harm",
              "head": [
                "Intervention",
                "What goes wrong",
                "Possible result"
              ],
              "rows": [
                [
                  "**Restraint**",
                  "The device is **used incorrectly**",
                  "Physical injury; at worst, fatal **strangulation** or **cardiac arrest**"
                ],
                [
                  "**Seclusion**",
                  "The patient strikes the head against the wall",
                  "**Self-injury**"
                ],
                [
                  "**Seclusion**",
                  "Agitation goes on until the patient is exhausted",
                  "**Dehydration** and death"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Rules and hospital policies (United States)"
            },
            {
              "type": "defs",
              "items": [
                [
                  "CMS training mandate",
                  "**CMS** (the US Centers for Medicare and for Medicaid Services) required **more staff training** in restraint and seclusion in **2006**. The aims were safer practice and better respect for **patients' rights**."
                ],
                [
                  "CMS face-to-face rule",
                  "A revised set of guidelines added an in-person examination **within 1 hour** of the start of restraint or seclusion. A physician, nurse or physician assistant can do it (see the update)."
                ],
                [
                  "Stricter local policies",
                  "Some hospitals add **one-to-one constant observation**, **vital signs every hour**, and physician review of the need for restraint **every 4 hours**."
                ],
                [
                  "Room design",
                  "A seclusion room must protect the person inside it, for example with **padded walls** and **ventilation**."
                ]
              ]
            },
            {
              "type": "steps",
              "title": "A safe episode, from start to review",
              "items": [
                [
                  "Apply correctly",
                  "Trained staff use the device **as intended**."
                ],
                [
                  "Watch",
                  "Keep the patient under **constant** observation, one to one where policy asks for it."
                ],
                [
                  "Examine",
                  "A physician, nurse or physician assistant sees the patient in person within **1 hour** (see the update)."
                ],
                [
                  "Monitor the body",
                  "Where local policy sets it, check vital signs **hourly**. Think about **dehydration** in a patient who stays agitated."
                ],
                [
                  "Review the need",
                  "Where local policy sets it, a physician asks every **4 hours** whether restraint is still necessary."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Restraint can be reduced. In **New York State nursing homes**, physical restraint use fell from **6.14 percent in 2011** to **1.86 percent in 2014** after efforts to cut it back."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The 1-hour examination",
              "text": "Under US federal rules, a patient restrained or secluded for violent or self-destructive behavior must be seen **face to face within 1 hour** by a **physician, another licensed practitioner or a specially trained nurse** (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Two clocks",
              "text": "The **1-hour** clock is for the face-to-face examination. The **4-hour** clock is the longest a single US order may last for a violent **adult**; younger patients have shorter limits (see the update). Hourly vital signs are a policy of some hospitals."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A locked room is not a safe room",
              "text": "A secluded patient can still be injured against the walls or become fatally **dehydrated** from prolonged agitation. Seclusion **does not replace** observation."
            },
            {
              "type": "update",
              "year": 2006,
              "title": "Time limits on restraint orders, United States and Philippines",
              "text": "For violent or self-destructive behavior, US federal rules limit each order to **4 hours** for adults, **2 hours** for ages **9 to 17** and **1 hour** under **9**, with renewal up to **24 hours**. A physician, another licensed practitioner or a specially trained nurse must see the patient **face to face within 1 hour**. **Standing and as-needed orders are not allowed.** In the Philippines, the **Mental Health Act (RA 11036)** requires informed consent for physical or chemical restraint and allows restraint without it only under the conditions of **Section 13**.",
              "source": "US Code of Federal Regulations, 42 CFR 482.13(e), Condition of participation: patient's rights (restraint or seclusion)"
            }
          ]
        },
        {
          "id": "s0711-b2",
          "title": "Practice guidelines",
          "blocks": [
            {
              "type": "p",
              "text": "The **American Psychiatric Association (APA)** publishes practice guidelines: sets of care strategies that help physicians make clinical decisions. They cover **delirium** and **dementia**, **schizophrenia**, **depressive disorder** and **panic disorder**, **substance use disorder**, **borderline personality disorder** and **suicide**, with more planned. (DSM-5-TR places dementia under major neurocognitive disorder.)"
            },
            {
              "type": "h",
              "text": "A guideline is not a standard of care"
            },
            {
              "type": "table",
              "caption": "Guideline versus standard of care, as the APA separates them",
              "head": [
                "Feature",
                "Practice guideline",
                "Standard of care"
              ],
              "rows": [
                [
                  "Basis",
                  "General strategies for a **disorder**",
                  "**All the clinical data** for one individual case"
                ],
                [
                  "Role",
                  "**Supports** a decision",
                  "Defines what care this patient should have"
                ],
                [
                  "Change over time",
                  "Needs **revision** as new treatments appear",
                  "Shifts as **science, technology** and practice patterns move on"
                ],
                [
                  "Limits",
                  "Following it does **not guarantee** a good outcome, and it does not list every acceptable method",
                  "Depends on the case, so no single document fixes it"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The final judgment belongs to the **psychiatrist**. It rests on the patient's clinical picture, the diagnosis and the treatments available."
            },
            {
              "type": "h",
              "text": "Benefits and risks"
            },
            {
              "type": "list",
              "title": "What to weigh",
              "items": [
                "**Likely benefit:** better quality of care and fewer errors. This is mostly **common sense**, because **few studies** have tested it.",
                "**Going stale:** a guideline that is not updated becomes **irrelevant**.",
                "**Misuse by third parties:** **health maintenance organizations (HMOs)** and other managed care companies may use guidelines for their own ends.",
                "**Conflict of interest:** many guidelines are written by **third-party payers**, who must balance **cost against quality**.",
                "**Bonuses:** some HMOs pay doctors more for **close adherence**. This can sway which therapy is chosen and how long a patient stays in hospital.",
                "**No room for doubt:** APA guidelines leave out **ambiguity, controversy and dissent**. Look to a comprehensive textbook for those debates."
              ]
            },
            {
              "type": "h",
              "text": "Guidelines in court"
            },
            {
              "type": "p",
              "text": "There is **no sign** that malpractice suits against psychiatrists have risen since guidelines appeared. Even so, lawyers often present published guidelines **as if they were standards of care**. Psychiatrists need not be intimidated. Departing from a guideline can be both **legal and ethical**."
            },
            {
              "type": "steps",
              "title": "When you depart from a guideline",
              "items": [
                [
                  "Judge",
                  "Base the choice on **this patient's** data, diagnosis and options."
                ],
                [
                  "Decide",
                  "Choose the care that fits, even if it differs from the guideline."
                ],
                [
                  "Document",
                  "Write both the **decision** and its **rationale** in the chart."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Deviation is allowed, with a reason on file",
              "text": "A psychiatrist may **legally and ethically** deviate from a practice guideline. The key step is to **document the decision and the rationale** in the chart."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask who wrote it",
              "text": "Before you lean on a guideline, check its **author** and **date**. One written by a payer may favor **cost** over quality."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Adherence is not proof of good care",
              "text": "Following every line does **not ensure** a good outcome. A bonus tied to adherence can pull treatment away from what the **patient** needs."
            }
          ]
        },
        {
          "id": "s0711-b3",
          "title": "Electronic records and medication reconciliation",
          "blocks": [
            {
              "type": "p",
              "text": "Three linked tools aim to cut error: the **electronic medical record (EMR)**, **medication reconciliation** and **electronic prescribing**. Each fixes one weak point, and each leaves gaps."
            },
            {
              "type": "table",
              "caption": "Three tools and the problem each one targets",
              "head": [
                "Tool",
                "What it does",
                "Error it targets",
                "Limit"
              ],
              "wide": true,
              "rows": [
                [
                  "**EMR**",
                  "Lets providers **share** patient information",
                  "Duplicated work and missing information",
                  "Different hospitals often run **different systems**"
                ],
                [
                  "**Medication reconciliation**",
                  "Builds the **most accurate list** of what the patient takes and prescribes from it",
                  "Omitted, repeated or wrong drugs when care moves",
                  "Needs **close communication** and extra watching of high-risk patients"
                ],
                [
                  "**E-prescribing**",
                  "Sends prescriptions **straight to the pharmacy**",
                  "**Illegible handwriting**",
                  "Aimed mainly at handwriting errors"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Electronic medical records"
            },
            {
              "type": "p",
              "text": "**Dr. Michael Houston** lists the gains over paper: easier sharing, **less redundancy**, **simpler billing**, and better **quality and safety**. Two US laws sped up adoption by paying bonuses to sites that took part."
            },
            {
              "type": "defs",
              "items": [
                [
                  "HITECH Act, 2009",
                  "The **Health Information Technology for Economic and Clinical Health Act**. It sat inside the larger **American Recovery and Reinvestment Act**."
                ],
                [
                  "Patient Protection and Affordable Care Act, 2010",
                  "The second national law linked to the spread of EMRs."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Sharing works both ways. Mismatched systems make it hard to pass information on, which can lead to **more** errors. Hospitals on one **shared** system could, in theory, have **fewer**. More research is needed, because universal EMR use dates only from 2016."
            },
            {
              "type": "h",
              "text": "Medication reconciliation"
            },
            {
              "type": "p",
              "text": "The **Institute for Healthcare Improvement** defines this process. The list must hold four details for every drug: **name, dosage, frequency** and **route**. It then guides prescribing **anywhere** in the health care system."
            },
            {
              "type": "list",
              "items": [
                "In one study of inpatients about to go home, **27.9 percent** could **not list** their discharge medications. Even fewer patients understood what the drugs were **for**.",
                "The **Joint Commission** made reconciliation a **National Patient Safety Goal** in 2005. Its 2021 goals include reducing wrong-site surgery, medication errors and patient misidentification.",
                "**Stephanie Mueller** and colleagues found it works best under two conditions: **physicians and pharmacists communicate closely**, and **high-risk patients** are watched more closely.",
                "The high-risk groups are **older adults**, people taking **multiple medications**, and people with **multiple medical comorbidities**."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Four items for every drug",
              "text": "A reconciled list records the **name, dosage, frequency and route** of every medication the patient takes. The list then guides **prescribing** wherever the patient goes."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask what each drug is for",
              "text": "Do not stop at the names. At discharge, have the patient tell you what each medication **treats**, because that is the part patients know least."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "The record may stop at the hospital door",
              "text": "An EMR at one hospital may **not show** care given at another. When a patient comes from elsewhere, **seek out** the outside information."
            }
          ]
        },
        {
          "id": "s0711-b4",
          "title": "Blame and error reporting",
          "blocks": [
            {
              "type": "p",
              "text": "Errors cannot be fixed if nobody reports them, and people stay quiet when they expect to be blamed. The psychiatrists' college for Australia and New Zealand (**RANZCP**, a Royal College) argued that medical culture must change in a basic way: stop asking **who** failed and start asking how the **system** failed."
            },
            {
              "type": "table",
              "caption": "Two ways to respond to an error",
              "head": [
                "Question",
                "Individual blame model",
                "Systems model"
              ],
              "rows": [
                [
                  "Where is the fault sought?",
                  "In **one person**",
                  "In the **system** around the person"
                ],
                [
                  "What happens to reporting?",
                  "Fear discourages it",
                  "Staff report **voluntarily**"
                ],
                [
                  "How is the event studied?",
                  "As a search for a culprit",
                  "With calm, **dispassionate analysis**"
                ],
                [
                  "What is the result?",
                  "The system fault may remain",
                  "The **system failure is corrected**"
                ],
                [
                  "Is anyone accountable?",
                  "The person blamed",
                  "**Everyone**: blame is spread, accountability is **not**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "No blame still means accountable"
            },
            {
              "type": "p",
              "text": "A **no-blame culture** does not let people off. Every member of the medical community owes it to **colleagues and patients** to help tell the story of what went wrong. That account is the **first step** toward stopping a repeat."
            },
            {
              "type": "h",
              "text": "What makes people report"
            },
            {
              "type": "p",
              "text": "Two factors matter most: **assured confidentiality** and **ease of reporting**. One study asked clinicians and other hospital staff how they would tell the error report team about an error. They strongly preferred to **talk to a person**."
            },
            {
              "type": "table",
              "caption": "Preferred route for reporting an error, one hospital staff study",
              "head": [
                "Route",
                "Share"
              ],
              "rows": [
                [
                  "**In person**",
                  "**53%**"
                ],
                [
                  "**Telephone**",
                  "**35%**"
                ],
                [
                  "Online data system",
                  "**6%**"
                ],
                [
                  "Written form",
                  "**4%**"
                ],
                [
                  "Email",
                  "**2%**"
                ]
              ],
              "note": "The two spoken routes together make up 88%."
            },
            {
              "type": "steps",
              "title": "From event to fix",
              "items": [
                [
                  "Report",
                  "Tell the error team through an **easy, confidential** route."
                ],
                [
                  "Tell the story",
                  "Everyone involved adds what they **saw and did**."
                ],
                [
                  "Analyze",
                  "Look for the **system failure** without hunting for a culprit."
                ],
                [
                  "Correct",
                  "Change the system so the error is **not repeated**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Blame versus accountability",
              "text": "In a **no-blame culture** blame is diffused but **accountability remains**. The shift is from **individual blame** to **systems failures**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Give staff someone to talk to",
              "text": "Most staff would report **in person** (**53 percent**) or **by phone** (**35 percent**). A unit that offers only forms and email is relying on the routes people choose **least**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Silence hides system faults",
              "text": "If reporting is **hard** or **not confidential**, errors stay hidden. A low number of reports does not by itself show that care is safe."
            }
          ]
        },
        {
          "id": "s0711-b5",
          "title": "Work hours, fatigue and trainee roles",
          "blocks": [
            {
              "type": "p",
              "text": "Teaching hospitals lean on interns and residents, often for work that **ancillary staff** should do: drawing blood, **intravenous (IV) therapy**, carrying messages and moving patients. Long hours add to this, and **sleep deprivation** impairs both **judgment** and **clinical skill**. On average, residents work over 80 hours a week, with a 30-hour shift every third or fourth night."
            },
            {
              "type": "h",
              "text": "Limits on hours (United States)"
            },
            {
              "type": "table",
              "caption": "Resident work limits set by CMS (see the update)",
              "head": [
                "Area",
                "Limit"
              ],
              "rows": [
                [
                  "Emergency services",
                  "At most 12 consecutive hours per assignment"
                ],
                [
                  "Weekly total",
                  "At most **80 hours** a week over a **4-week** period"
                ],
                [
                  "Continuous duty",
                  "At most **24 consecutive hours** scheduled"
                ],
                [
                  "Rest between rotations",
                  "At least 8 hours of nonworking time, meaning time away from both training and patient care"
                ]
              ]
            },
            {
              "type": "defs",
              "items": [
                [
                  "Bell Commission Report",
                  "Enacted by the **New York** legislature after a patient died in a New York hospital in 1989. It implied that **resident hours** played a part in the death. The state then set an **80-hour** week and a **24-hour** limit on consecutive call."
                ],
                [
                  "ACGME citations, 2000",
                  "The accrediting body for US residencies (**ACGME**, Accreditation Council for Graduate Medical Education) cited 8 percent of programs nationwide for breaking the work hour requirements."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Are the limits enough?"
            },
            {
              "type": "p",
              "text": "Many medical educators think the rules **do not go far enough**. A cardiac surgery resident may help with a **14-hour** operation and then stay **10 more hours**. A pediatric resident may spend **24 hours** awake in the emergency room. Both schedules are **allowed**, yet fatigue at that point leaves little room for learning. Others worry that shorter shifts mean **more handoffs**, and so more chances for error. The effect on continuity and quality of care is **not settled**."
            },
            {
              "type": "list",
              "title": "Costs of chronic sleep loss",
              "items": [
                "It may raise the risk of **motor vehicle crashes**, **medication errors** and reduced **mental clarity**.",
                "Work schedules strain **relationships** and **child-rearing**, above all for residents who are parents. That added stress also lowers performance.",
                "**Emergency physicians** often lose sleep because of evening and late-night shifts. **Job stress** and traditional shift scheduling make it worse."
              ]
            },
            {
              "type": "list",
              "title": "Ways to limit sleep loss in shift workers",
              "items": [
                "Build schedules that disturb normal **sleep patterns** and **circadian rhythms** as little as possible.",
                "**Caffeine** or another **alertness-enhancing agent**.",
                "**Sleep-promoting agents**, which may help with **daytime** sleep.",
                "The possible payoff is **less burnout** and a **longer career**."
              ]
            },
            {
              "type": "h",
              "text": "What medical students may do (CMS, United States)"
            },
            {
              "type": "table",
              "caption": "Student activity and the condition attached",
              "head": [
                "Activity",
                "Condition"
              ],
              "rows": [
                [
                  "History and physical examination",
                  "Approval of the patient's attending physician"
                ],
                [
                  "Chart entries",
                  "Every entry countersigned by the attending"
                ],
                [
                  "Medical or surgical procedures",
                  "Direct inpatient supervision"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "80, 24 and 4",
              "text": "US residents may work up to **80** hours a week and up to **24** hours in a row, plus up to **4** hours for handoff. The **ACGME** sets these limits (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Legal hours can still be unsafe hours",
              "text": "A schedule can meet every rule and still leave a resident awake for 24 hours. Judge **fatigue**, not just the **timesheet**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Shorter shifts have a cost",
              "text": "Cutting hours adds **handoffs**, and each handoff is a chance to lose information. Work hour reform needs **handoff training** beside it."
            },
            {
              "type": "update",
              "year": 2017,
              "title": "US resident hours since 2017",
              "text": "The **16-hour** limit for first-year residents (2011) was dropped on **July 1, 2017**. All residents may now work up to **24 hours** in a row plus up to **4 hours** for handoff. The **80-hour** week, one day off in seven, and call no more often than every third night stay. The rules come from the **ACGME**, the US body that accredits residencies. Philippine programs follow their own rules.",
              "source": "ACGME, March 10, 2017 (revised Common Program Requirements, Section VI)"
            }
          ]
        },
        {
          "id": "s0711-b6",
          "title": "Safer handoffs and I-PASS",
          "blocks": [
            {
              "type": "p",
              "text": "A handoff passes responsibility for a patient from one clinician to the next. It is a common place for information to get lost. The **Joint Commission** counts communication and handoff failures among the root causes of **nearly two-thirds** of **sentinel events**: serious, preventable and often fatal adverse events in hospitals."
            },
            {
              "type": "list",
              "title": "The training gap",
              "items": [
                "The **ACGME** (Accreditation Council for Graduate Medical Education) requires every residency program to **teach** handoffs formally.",
                "Faculty must also **directly observe** residents and make sure their skills are adequate.",
                "Many programs still do **not** train residents **consistently**.",
                "In one study, about **half** of residents thought **critical** patient information was lost at shift change."
              ]
            },
            {
              "type": "h",
              "text": "The I-PASS curriculum"
            },
            {
              "type": "p",
              "text": "**I-PASS** is a full handoff curriculum named for its mnemonic. It was piloted in **nine pediatric residency programs** in the United States from June 2010 through February 2014."
            },
            {
              "type": "steps",
              "title": "I-PASS, letter by letter",
              "items": [
                [
                  "I: Illness severity",
                  "Say **how sick** the patient is."
                ],
                [
                  "P: Patient summary",
                  "Give the **story** and the current state in brief."
                ],
                [
                  "A: Action list",
                  "Name the **tasks** still to be done."
                ],
                [
                  "S: Situation awareness and contingency plans",
                  "Say what **could happen** and what to do **if** it does."
                ],
                [
                  "S: Synthesis by receiver",
                  "The **receiver** sums up what was heard."
                ]
              ]
            },
            {
              "type": "list",
              "title": "What an effective handoff needs",
              "items": [
                "**Protected time** for a **spoken** exchange.",
                "A place that meets **HIPAA** privacy rules.",
                "**Templates** that are actively used to find and record information.",
                "The **sickest patients** discussed first.",
                "**Action items** made to stand out."
              ]
            },
            {
              "type": "table",
              "caption": "Results across the nine I-PASS sites",
              "head": [
                "Outcome",
                "Change"
              ],
              "rows": [
                [
                  "Medical error rate",
                  "**23%** relative reduction"
                ],
                [
                  "Preventable adverse events",
                  "**30%** relative reduction"
                ],
                [
                  "Length of the handoff",
                  "**No increase**"
                ],
                [
                  "Resident time with patients",
                  "**No decrease**"
                ]
              ],
              "note": "A 2020 review in Pediatric Quality & Safety also found I-PASS effective in reducing medical errors."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "I-PASS in one line",
              "text": "**How sick**, **the story**, **the tasks**, **what might happen and what to do**, then **the receiver sums up**. Its use was linked to **23 percent** fewer errors and **30 percent** fewer preventable adverse events (relative reductions)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Let the receiver finish",
              "text": "The last letter belongs to the **receiver**. Hearing your colleague sum up the plan is your chance to catch what was **missed**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Lack of time is a weak excuse",
              "text": "A structured handoff did **not** take longer or cut bedside time in the nine-site study. Skipping the structure puts information at risk for **no proven gain**."
            }
          ]
        },
        {
          "id": "s0711-b7",
          "title": "Learning from adverse events",
          "blocks": [
            {
              "type": "p",
              "text": "Medicine has a long habit of studying its own bad outcomes. Hospitals do this through case conferences, **risk management** teams and **quality assurance** offices. Good **documentation** supports all three."
            },
            {
              "type": "table",
              "caption": "Who does what after an adverse event",
              "head": [
                "Forum or office",
                "Main job"
              ],
              "rows": [
                [
                  "**CPC** (clinicopathologic conference), also called **MMC** (morbidity and mortality conference)",
                  "**Group review** of diagnosis, treatment and outcome by clinicians, researchers, educators and students"
                ],
                [
                  "**Risk management** team",
                  "Finds actual or potential **malpractice** in the facility, then talks with the patient **openly and honestly**"
                ],
                [
                  "**Quality assurance** office",
                  "Assesses and prevents **risks to patients**, aiming to end adverse effects"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Making the conference work"
            },
            {
              "type": "list",
              "items": [
                "The ideal conference **does not blame** a practitioner. If there was **negligence**, open discussion makes it evident.",
                "A **2012** study found that conferences without **structure** seldom ended with clear **action plans** and firm **timelines**.",
                "People seem **less comfortable** spending conference time on the **emotional impact** of making an error.",
                "Believing they have made an error can cause residents significant **personal distress** and **lower empathy**. This is a reason to build **self-care and coping strategies** into the conference.",
                "In **2020**, a **Western Journal of Emergency Medicine** article proposed a new name, **case-based error reduction conference (CBERC)**. The change may take away the **blame game** and bring real system improvement."
              ]
            },
            {
              "type": "h",
              "text": "Documenting a significant adverse event"
            },
            {
              "type": "p",
              "text": "One hospital standard, from **NYU Langone Health**, calls an event significant if it is **unplanned or unexpected** and does any of these: causes **death**, causes **temporary or permanent harm**, or greatly **lengthens the planned hospital stay**."
            },
            {
              "type": "table",
              "caption": "What the record needs after an adverse event (see Table 7.11-2)",
              "head": [
                "Point",
                "Requirement"
              ],
              "rows": [
                [
                  "Who writes",
                  "The **responsible attending**, or the **covering** attending"
                ],
                [
                  "First note",
                  "As soon as possible, and no later than **24 hours**"
                ],
                [
                  "Later notes",
                  "An attending note **every day** for as long as the patient's condition calls for it; most vital in the **first few days**"
                ],
                [
                  "Each note",
                  "**Dated, timed and signed**"
                ],
                [
                  "Content",
                  "The attending's **active part** in care, an **objective** analysis of events, an assessment of **status**, and a **plan**"
                ],
                [
                  "Tone",
                  "No stated or **implied blame** of another caregiver"
                ],
                [
                  "Approach",
                  "**Open disclosure**"
                ],
                [
                  "Purpose",
                  "Patient **care and safety**, not fault-finding"
                ]
              ],
              "note": "These notes add to the usual Medical Board documentation. The same habits suit every medical note."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The 24-hour note",
              "text": "After a significant adverse event, the **attending** writes a note **within 24 hours** and then **daily** while the patient's status requires it. Every note is **dated, timed and signed**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Close with a plan and a date",
              "text": "A review that ends in discussion alone changes little. Give each conference a **structure**, and leave with an **action plan** and a **timeline**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not blame a colleague in the chart",
              "text": "Describe **events, status and plan** objectively. Wording that hints at another caregiver's fault does not belong in the note."
            }
          ]
        },
        {
          "id": "s0711-b8",
          "title": "Disclosure and the patient-doctor relationship",
          "blocks": [
            {
              "type": "p",
              "text": "Physicians have an **ethical duty** to tell patients about **medical errors, accidents, injuries and bad results**. The patient has an **absolute right** to understand what happened during treatment."
            },
            {
              "type": "table",
              "caption": "What to offer after a bad outcome",
              "head": [
                "Response",
                "When"
              ],
              "rows": [
                [
                  "**Explanation**",
                  "**Always**; it is mandatory"
                ],
                [
                  "**Apology**",
                  "Appropriate when **an error was made**"
                ],
                [
                  "**Compensation**",
                  "A **legal right** of the patient when **malpractice** caused harm"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The **American Academy of Pediatrics** sees **openness and honesty** as the root of **quality** and **safety**. Disclosure may still be followed by legal proceedings. If so, the physician has the chance to **explain**, and the patient keeps the right to fair compensation for harm from malpractice."
            },
            {
              "type": "h",
              "text": "Why the relationship matters"
            },
            {
              "type": "p",
              "text": "A good patient-doctor relationship rests on **trust, respect and honesty**. The stronger it is, the less room there is for the **misunderstanding** that leads to lawsuits. Build it from the **first visit**, before anything has gone wrong."
            },
            {
              "type": "table",
              "caption": "Error and litigation, with and without a good relationship",
              "head": [
                "Relationship",
                "Litigation after an error or adverse event"
              ],
              "rows": [
                [
                  "**Good**",
                  "**Rare**"
                ],
                [
                  "**Not good**",
                  "Likely, in up to 70% of error cases, especially after a **major** mistake, **whether or not the patient dies**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "What patients want",
              "items": [
                "In surveys, **almost 100 percent** of patients want doctors to **report and discuss** errors with them.",
                "Admitting an error, **minor or major**, may **lower** the risk of a malpractice action."
              ]
            },
            {
              "type": "steps",
              "title": "A disclosure conversation",
              "items": [
                [
                  "Tell",
                  "Say plainly that an error or bad outcome **occurred**."
                ],
                [
                  "Explain",
                  "Describe **what happened** in words the patient can follow."
                ],
                [
                  "Apologize",
                  "Say sorry if there **was an error**. For example: \"We gave you the wrong tablet this morning. I am sorry.\""
                ],
                [
                  "Stay",
                  "Answer questions honestly and **keep the relationship** going."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Explain always, apologize for error",
              "text": "An **explanation** is mandatory after any bad result. An **apology** is appropriate when an **error** was made."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Honesty may protect you too",
              "text": "Silence feels safer, but acknowledging an error may make a malpractice action **less likely**. With a **good relationship**, litigation is **rare**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Small errors count",
              "text": "Nearly all patients want errors discussed with them. Do not keep quiet because a mistake was **minor**."
            }
          ]
        }
      ]
    },
    {
      "title": "Disclosure Debates, Privacy and Oversight",
      "sections": [
        {
          "id": "s0711-c1",
          "title": "Therapeutic privilege and the duty to disclose",
          "blocks": [
            {
              "type": "p",
              "text": "Telling patients about errors is the rule. Two questions test it. When may a physician **hold back**? And should the **law** force disclosure?"
            },
            {
              "type": "h",
              "text": "When information may be withheld"
            },
            {
              "type": "table",
              "caption": "Two situations in which a patient may not be told",
              "head": [
                "Situation",
                "Whose choice it is",
                "Basis"
              ],
              "rows": [
                [
                  "**Therapeutic privilege**",
                  "The **physician's**",
                  "In the physician's opinion, telling would cause **irreparable harm**"
                ],
                [
                  "**Patient does not wish to know**",
                  "The **patient's**",
                  "The wish not to learn about one's own illness is a **right** and deserves respect"
                ]
              ]
            },
            {
              "type": "p",
              "text": "In patients who **panic** or become very **anxious** easily, a mere hint of an error could endanger their sense of wellbeing. The case for holding back is stronger when the error had **no adverse outcome**."
            },
            {
              "type": "h",
              "text": "Ethical duty or legal duty?"
            },
            {
              "type": "p",
              "text": "Disclosure is an **ethical** obligation, not a legal one (United States). A **patient-consumer movement**, backed by some lawyers, wants a law that makes physicians report their errors. Such a law would also cover **witnesses**, such as nurses and other members of the treatment team."
            },
            {
              "type": "table",
              "caption": "Should the law require disclosure?",
              "head": [
                "Issue",
                "Supporters say",
                "Opponents say"
              ],
              "rows": [
                [
                  "Policing the profession",
                  "**Self-policing** is inefficient",
                  "**Quality assurance** and **risk management** already expose negligence"
                ],
                [
                  "Effect of a law",
                  "It would offer a **remedy** for undisclosed malpractice",
                  "More enforcement is **unnecessary**"
                ],
                [
                  "Witnesses",
                  "They should have to report **too**",
                  "Colleagues become **informants**, which weakens **trust and teamwork**"
                ],
                [
                  "Patients and the public",
                  "Patients would learn of malpractice",
                  "It hurts the **patient-doctor relationship** and hints that doctors **cannot be trusted**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Most experts** hold that the final decision belongs to the **physician**, guided by professional and ethical beliefs."
            },
            {
              "type": "p",
              "text": "Keep the two situations apart. A patient who says \"please treat me, but do not tell me what it is\" is using a **right**. A physician who decides alone to withhold an error is using **therapeutic privilege**, which rests on a feared **irreparable harm**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Therapeutic privilege",
              "text": "**Therapeutic privilege** lets a physician withhold information when, in the physician's opinion, disclosure would cause the patient **irreparable harm**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask how much the patient wants to know",
              "text": "An early question such as \"How much detail would you like from me?\" helps you respect a wish **not to know** without guessing."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Harm to the patient, not to you",
              "text": "The privilege exists to protect the **patient**. Fear of a complaint or an awkward talk is **not** irreparable harm."
            }
          ]
        },
        {
          "id": "s0711-c2",
          "title": "Barriers to speaking up and the role of apology",
          "blocks": [
            {
              "type": "p",
              "text": "Some argue that the ethical-or-legal debate misses the larger question: why are people so often **afraid to speak up** after an error?"
            },
            {
              "type": "h",
              "text": "Why trainees stay silent"
            },
            {
              "type": "table",
              "caption": "Barriers for students and residents",
              "head": [
                "Barrier",
                "What it looks like"
              ],
              "rows": [
                [
                  "**Retaliation**",
                  "Worry about **poor grades** and evaluations"
                ],
                [
                  "**Hierarchy**",
                  "Challenging an **attending physician** feels intimidating"
                ],
                [
                  "**Hidden curriculum**",
                  "Influences within the organization's **structure and culture** that may teach trainees to keep quiet"
                ],
                [
                  "**Training gap**",
                  "Too little teaching on **how to report**"
                ],
                [
                  "**Support gap**",
                  "Too little **emotional support** during and after reporting"
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Studies to know",
              "items": [
                [
                  "Minnesota study, 2013",
                  "Described fear of **retaliation**, intimidation and the **hidden curriculum** among students and residents."
                ],
                [
                  "Academic Medicine study, 2019",
                  "Medical students feel **distress** and are **unsure what to do** when they meet or make an error."
                ]
              ]
            },
            {
              "type": "p",
              "text": "A culture with **nonjudgmental** reporting systems may be critical to preventing errors in the first place."
            },
            {
              "type": "h",
              "text": "Apology that works"
            },
            {
              "type": "p",
              "text": "Apologizing is becoming **standard practice** when a physician discloses an unexpected outcome that counts as a medical error. The words alone are not enough. The patient or family must sense **real regret**."
            },
            {
              "type": "table",
              "caption": "An empty apology and a real one",
              "head": [
                "Feature",
                "Pro forma",
                "Genuine"
              ],
              "rows": [
                [
                  "Regret",
                  "Stated as a **formality**",
                  "**Felt** and conveyed"
                ],
                [
                  "Concern",
                  "Missing",
                  "Shown with **empathy**"
                ],
                [
                  "Responsibility",
                  "Avoided",
                  "Taken **personally**"
                ],
                [
                  "Example",
                  "\"Sorry about that.\"",
                  "\"I ordered the wrong drug, and you were ill because of it. I regret that, and I want to put it right.\""
                ]
              ]
            },
            {
              "type": "h",
              "text": "Apology in court"
            },
            {
              "type": "p",
              "text": "Courts have **generally not admitted** apologies as evidence in malpractice suits (United States). There are two reasons. Admitting them would have a **chilling effect**, so that doctors would stop apologizing. A jury might also take \"sorry\" to mean **guilty** and then weigh facts that favor the doctor **less objectively**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Three parts of a real apology",
              "text": "An effective apology conveys **regret**, **empathic concern** and **personal responsibility**. A routine \"I am sorry\" is **not sufficient**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Make it safe for juniors",
              "text": "If you supervise, ask out loud: \"Is there anything I have missed?\" It works against the **hidden curriculum** that rewards silence."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Generally is not always",
              "text": "Apologies are **generally** kept out of evidence, which is not a promise. Know the rule where you **practice**."
            }
          ]
        },
        {
          "id": "s0711-c3",
          "title": "HIPAA: rules, practice duties and enforcement",
          "blocks": [
            {
              "type": "p",
              "text": "The **Health Insurance Portability and Accountability Act (HIPAA)** passed in **1996** (United States). Care delivery was growing more complex and leaned more on **electronic communication**. The act told **HHS** (the federal Department of Health and Human Services) to write rules that protect how patient information is sent and kept private. Everyone covered by the act must follow them."
            },
            {
              "type": "table",
              "caption": "The two HIPAA rules",
              "head": [
                "Feature",
                "Transaction Rule",
                "Privacy Rule"
              ],
              "rows": [
                [
                  "Purpose",
                  "Moves health information **efficiently**",
                  "Protects **confidentiality**"
                ],
                [
                  "How",
                  "The same **formats**, **data requirements** and **code sets** for all",
                  "Gives patients **statutory rights** and sets duties for practices"
                ],
                [
                  "Put into effect",
                  "2002",
                  "2003"
                ],
                [
                  "Run by",
                  "Rules created by **HHS**",
                  "The **Office of Civil Rights (OCR)**, part of HHS"
                ]
              ],
              "note": "Both rules were finalized in February 2003."
            },
            {
              "type": "h",
              "text": "What the Transaction Rule covers"
            },
            {
              "type": "list",
              "title": "Types of electronic transaction (see Table 7.11-3)",
              "items": [
                "**Claims**, or the equivalent record of a visit, and questions about a claim's **status**",
                "**Eligibility** questions, and **referral** certification and authorization",
                "**Enrollment** in a plan and leaving it, and **premium** payments",
                "**Payment** and remittance advice, and **coordination of benefits**"
              ]
            },
            {
              "type": "table",
              "caption": "Code sets needed for Medicare claims (see Table 7.11-3)",
              "head": [
                "What is coded",
                "Code set"
              ],
              "rows": [
                [
                  "**Procedures**",
                  "**Current Procedural Terminology** (American Medical Association); **Healthcare Common Procedure Coding System**"
                ],
                [
                  "**Diagnoses**",
                  "**International Classification of Disease**"
                ],
                [
                  "**Drugs and biologics**",
                  "**National Drug Codes**"
                ],
                [
                  "**Dental care**",
                  "Code on dental procedures; dental services nomenclature"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Five duties of every practice under the Privacy Rule",
              "items": [
                [
                  "Write procedures",
                  "Set out **administrative, physical and technical** safeguards: who sees information, how it is used, and when it is shared."
                ],
                [
                  "Check partners",
                  "Make sure **business associates** protect records too."
                ],
                [
                  "Train",
                  "Teach **employees** to comply."
                ],
                [
                  "Name a privacy officer",
                  "One person is responsible. In a solo practice this can be the **physician**."
                ],
                [
                  "Open a complaint route",
                  "Give patients a way to **ask questions or complain** about how their records are protected."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Enforcement and later laws"
            },
            {
              "type": "p",
              "text": "Enforcement is **complaint-driven**. The OCR responds when patients report a **breach of confidentiality** or a **refusal of access** to records. It may then **audit** the practice."
            },
            {
              "type": "defs",
              "items": [
                [
                  "HITECH, 2009",
                  "Used **Medicare and Medicaid incentive payments** to promote **meaningful use** of health information technology. Examples are e-prescribing, electronic medication reconciliation and updating **vaccination** records. It also tightened **breach notification**."
                ],
                [
                  "HIPAA Omnibus Rule, 2013",
                  "Raised penalties. One violation can cost up to $1.5 million."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Transaction versus Privacy",
              "text": "**Transaction Rule**: standard formats and codes for sending data. **Privacy Rule**: confidentiality and patient rights, enforced by the **OCR** at HHS."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Solo practice still needs an officer",
              "text": "No practice is too small for the **privacy officer** duty. In a one-doctor office, the **doctor** can fill the role."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "One complaint can open an audit",
              "text": "A refused records request is enough to bring in the **OCR**. Answer requests for records **promptly**."
            }
          ]
        },
        {
          "id": "s0711-c4",
          "title": "Patient rights, access to notes and health IT safety",
          "blocks": [
            {
              "type": "p",
              "text": "Under the Privacy Rule, medical information **belongs to the patient**, who has the right to see it. The rule turns that idea into specific rights (United States)."
            },
            {
              "type": "table",
              "caption": "Patient rights under the Privacy Rule (see Table 7.11-4)",
              "head": [
                "Right",
                "What it means for you"
              ],
              "rows": [
                [
                  "**Notice**",
                  "Give **written** notice of privacy rights, practice policies, and how information is used, kept and shared. Get a **written acknowledgment**."
                ],
                [
                  "**Copies and corrections**",
                  "Patients can get **copies** and ask for **revisions** within a set time, usually 30 days. There is no right to see psychotherapy notes."
                ],
                [
                  "**History of disclosures**",
                  "On request, list **most** of the disclosures made. Some exceptions apply."
                ],
                [
                  "**Authorization**",
                  "Needed for uses **other than** treatment, payment and health care operations"
                ],
                [
                  "**Choice of contact**",
                  "Patients may ask to be reached at a certain **phone number or address**."
                ],
                [
                  "**Treatment not tied to authorization**",
                  "In general, do **not** make treatment depend on a patient agreeing to **nonroutine** disclosure."
                ],
                [
                  "**Complaint**",
                  "Patients may complain to the **physician**, the **health plan** or the **Secretary of HHS**."
                ]
              ],
              "note": "The APA Committee on Confidentiality has model documents for the disclosure history and the authorization. The APA also offers a HIPAA education packet."
            },
            {
              "type": "table",
              "caption": "Does this disclosure need the patient's authorization?",
              "head": [
                "Use",
                "Authorization"
              ],
              "rows": [
                [
                  "**Treatment**",
                  "Not required (routine)"
                ],
                [
                  "**Payment**",
                  "Not required (routine)"
                ],
                [
                  "**Health care operations**",
                  "Not required (routine)"
                ],
                [
                  "Anything else",
                  "**Required**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Psychotherapy notes and open notes"
            },
            {
              "type": "p",
              "text": "Since **April 5, 2021**, rules under the **21st Century Cures Act** have opened most clinical notes to patients, for the sake of **transparency**. Hospitals are putting this into effect at **different speeds**. Separately kept **psychotherapy notes** remain an exception; see the update below."
            },
            {
              "type": "p",
              "text": "The hope is that patients who know more about their history will take a **more active role** in care, and that errors will fall as a result. This is a **hope**, not a proven effect."
            },
            {
              "type": "h",
              "text": "When vendors limit safety information"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Committee on Patient Safety and Health Information Technology, 2010",
                  "Set up by the **Institute of Medicine (IOM)** to study how health information technology affects **patient safety**."
                ],
                [
                  "Health IT and Patient Safety, 2012",
                  "The committee's report. It found that some **vendors** of electronic record systems may cite **confidentiality clauses** to limit release of safety problems. This may hide where the faults are and so slow improvement."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Three routine uses",
              "text": "**Treatment, payment** and **health care operations** need no patient authorization. Any **other** disclosure does."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Write as if the patient will read it",
              "text": "With open notes, the patient may well see your words. Use **plain, respectful** language and describe what you **observed**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Ask before you release or refuse notes",
              "text": "Hospitals are changing access to notes at **different speeds**. Ask your **privacy officer** what applies, above all for psychotherapy notes, before you answer a request."
            },
            {
              "type": "update",
              "year": 2026,
              "title": "Correction: psychotherapy notes are still an exception",
              "text": "Open notes do not reach everything. **Psychotherapy notes** that a therapist keeps **apart from the chart** are left out of the rules that give patients electronic access to their notes, and under HIPAA patients have **no right of access** to them. Releasing them generally needs the patient's **written authorization**. Progress notes, diagnoses, medicines and test results in the ordinary chart are **not** psychotherapy notes, so patients can see them.",
              "source": "HHS, Summary of the HIPAA Privacy Rule; HIPAA Journal, HIPAA updates and changes in 2026"
            }
          ]
        },
        {
          "id": "s0711-c5",
          "title": "Safer abbreviations and drug names",
          "blocks": [
            {
              "type": "p",
              "text": "A few pen strokes can cause a tenfold overdose. The **JCAHO** (the hospital accrediting body now called the **Joint Commission**) lists **symbols, acronyms and abbreviations** that are **banned** in the organizations it accredits. The list is part of its National Patient Safety Goals. It covers patient-specific communication in **handwritten and electronic** form."
            },
            {
              "type": "table",
              "wide": false,
              "caption": "Notations to avoid (see Table 7.11-5)",
              "head": [
                "Do not write",
                "How it is misread",
                "Write instead"
              ],
              "rows": [
                [
                  "**U**",
                  "As **0** or **4**, so 4 U looks like 40 or 44: a **10-fold** or larger overdose",
                  "**unit**"
                ],
                [
                  "**IU**",
                  "As **IV** (intravenous) or **10**",
                  "**international unit**, in full"
                ],
                [
                  "**Q.D.** and **Q.O.D.**",
                  "As **each other**; the period after Q, or the O, can look like an **I**",
                  "**daily** or **every other day**"
                ],
                [
                  "**X.0 mg** (trailing zero)",
                  "The **decimal point** is missed",
                  "**X mg**"
                ],
                [
                  "**.X mg** (no leading zero)",
                  "The **decimal point** is missed",
                  "**0.X mg**"
                ],
                [
                  "**MS, MSO4, MgSO4**",
                  "As one another: **morphine** or **magnesium**",
                  "**morphine sulfate** or **magnesium sulfate**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Drug names that look or sound alike"
            },
            {
              "type": "p",
              "text": "The **ISMP** (Institute for Safe Medication Practices) updated its list of confused drug names in **February 2019**. The ISMP and the **Food and Drug Administration (FDA)** both support **tall man letters**: mixed case that makes the **different** part of each name stand out."
            },
            {
              "type": "table",
              "caption": "Confused pairs in tall man letters (see Table 7.11-6)",
              "head": [
                "Drug",
                "Confused with"
              ],
              "rows": [
                [
                  "Lamotrigine, **LaMICtal**",
                  "Terbinafine, **LamISIL** (nail infection)"
                ],
                [
                  "Olanzapine, **ZyPREXA**",
                  "Cetirizine, **ZyrTEC** (allergies)"
                ],
                [
                  "Citalopram, **CeleXA**",
                  "Celecoxib, **CeleBREX** (arthritis)"
                ],
                [
                  "Nefazodone, **Serzone**",
                  "Quetiapine, **SEROquel**"
                ],
                [
                  "Methylphenidate, **MetaDATE CD**",
                  "**methaDONE**, brand name Dolophine"
                ],
                [
                  "**LEVOTHYroxine**",
                  "Digoxin, **LANoxin**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "ISMP ways to prevent a mix-up",
              "items": [
                "Put both the **brand** and the **generic** name on prescriptions and labels.",
                "State the **purpose** of the drug on the prescription.",
                "Set up computer menus so that look-alike names are **not next to each other**.",
                "Change how look-alike names **appear**, to stress what differs."
              ]
            },
            {
              "type": "p",
              "text": "The FDA also works with **drug companies** so that new product names differ clearly from names already in use."
            },
            {
              "type": "h",
              "text": "The same idea in surgery"
            },
            {
              "type": "p",
              "text": "The JCAHO's **Universal Protocol** aims to prevent surgery at the **wrong site**, by the **wrong procedure** or on the **wrong person**. It covers **checking documents** and **marking the operative site**, among other safety steps."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Zeros: lead, never trail",
              "text": "Always **lead** with a zero (**0.X mg**). Never **trail** one after the point (write **X mg**, not X.0 mg)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Purpose catches the wrong drug",
              "text": "Writing \"for bipolar disorder\" beside **lamotrigine** makes it hard for anyone to supply **terbinafine**, a nail infection drug."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Typing does not make it safe",
              "text": "The abbreviation ban covers **electronic** messages and orders as well as handwriting. \"10 U\" is just as unsafe on a **screen**."
            }
          ]
        },
        {
          "id": "s0711-c6",
          "title": "Accreditation and review organizations",
          "blocks": [
            {
              "type": "p",
              "text": "Several bodies check whether hospitals give care that is **good, needed** and **fairly priced** (United States). Some work inside the hospital and some outside it. Hospitals must also follow **city and state** health rules."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Who accredits what",
              "head": [
                "Body",
                "What it accredits",
                "How often",
                "Voluntary?"
              ],
              "rows": [
                [
                  "**JCAHO** (now the Joint Commission)",
                  "**Hospitals**",
                  "At least every 39 months",
                  "**Yes**, but Medicare and Medicaid payment depends on meeting the standards"
                ],
                [
                  "**Liaison Committee on Medical Education (LCME)**",
                  "**Medical schools**",
                  "Every 4 years",
                  "**Yes**"
                ],
                [
                  "Liaison Committee on Graduate Education",
                  "Residency programs",
                  "Every 4 years",
                  "**Yes**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Inside the hospital: utilization review"
            },
            {
              "type": "p",
              "text": "A committee of **administrators, physicians and nurses** reads each chart within a **set number of days** after admission. It asks whether the admission was **really indicated**, whether treatment is appropriate, and whether the stay is **too long**. The aim is efficient care that meets patients' needs and a smooth **discharge**. A hospital needs utilization review to be **eligible** for JCAHO accreditation."
            },
            {
              "type": "h",
              "text": "Outside the hospital: three federal programs in turn"
            },
            {
              "type": "steps",
              "title": "From PSRO to PRO to QIO",
              "items": [
                [
                  "Professional Standards Review Organization (PSRO)",
                  "A federal program to review care paid for with **government funds**. Its members were **physicians** elected by local medical societies."
                ],
                [
                  "Peer review organization (PRO)",
                  "Took over in the **early 1980s** for hospitals receiving **Medicare** funds, with **more authority**."
                ],
                [
                  "Quality improvement organization (QIO)",
                  "Took over in **May 2002**. State-based and federally funded through **CMS**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "What each program could do",
              "head": [
                "Program",
                "Main work",
                "Power"
              ],
              "rows": [
                [
                  "**PSRO**",
                  "Quality, cost control, **maximum lengths of stay**, utilization review, and **medical audit** (a look back through charts)",
                  "**Censure** physicians who ignore guidelines"
                ],
                [
                  "**PRO**",
                  "Independent utilization and quality studies, checking **diagnosis-related group (DRG)** assignments, review of admissions and **readmissions**",
                  "**Sanction** hospitals, **adjust or refuse payment**, recommend **ending federal funds**"
                ],
                [
                  "**QIO**",
                  "**Safer, more effective** care, better overall **health**, more **affordable** care",
                  "Supports hospitals and practices toward these **three aims**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**IPRO** is New York's QIO. Its report for **2011 to 2014** described success in helping practices **coordinate care** better and adopt **health information technology** for meaningful use. CMS then gave IPRO, in **2019**, a **4-year** contract to help **smaller hospitals**, with patient safety among the goals."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The order of the three",
              "text": "**PSRO**, then **PRO** (early 1980s), then **QIO** (May 2002). The PRO could **refuse payment** and recommend **ending federal funding**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Chart why the patient is still here",
              "text": "Utilization review looks at the **reason for admission** and the **length of stay**. A daily line on why hospital care is still needed answers both."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Voluntary in name",
              "text": "Accreditation is **voluntary**, yet **Medicare and Medicaid** payments depend on meeting the standards. Losing it is a serious financial risk."
            }
          ]
        },
        {
          "id": "s0711-c7",
          "title": "Never events and nonpayment",
          "blocks": [
            {
              "type": "p",
              "text": "Payers also try to make care safer with **money**. **Medicare** no longer pays for some **hospital-acquired conditions** (United States). The aims are safer care and fewer complications. In some states, including **New York**, **Medicaid** stopped paying for **never events**."
            },
            {
              "type": "defs",
              "items": [
                [
                  "Hospital-acquired condition",
                  "A complication that arises during the hospital stay. Medicare will not pay for some of them."
                ],
                [
                  "Never event",
                  "An event that should **never** happen. Richard Gaines, a former New York State health commissioner, explained the phrase this way."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Examples on each list",
              "head": [
                "Payer",
                "Examples"
              ],
              "rows": [
                [
                  "**Medicare**: some hospital-acquired conditions",
                  "**Object left** in the body at surgery; **blood incompatibility**; **decubiti** (pressure sores); **air embolism**; others"
                ],
                [
                  "**New York State**: never events",
                  "**Medication errors**; disability from **restraints or bedrails**; surgery on the **wrong body part**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Does it work, and is it fair?"
            },
            {
              "type": "table",
              "caption": "Two views of nonpayment",
              "head": [
                "Who",
                "View"
              ],
              "rows": [
                [
                  "**CMS**",
                  "**Financial disincentives** will push hospitals toward more aggressive **quality reviews** and a better response to problems"
                ],
                [
                  "**Critics**",
                  "Some listed errors are really **adverse events**. **Bed sores** cannot always be avoided, even with highly **skilled nursing**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "What this means in psychiatry"
            },
            {
              "type": "list",
              "items": [
                "**Restraint injury** is on the New York list, so a psychiatric unit is directly involved.",
                "**Medication errors** are on it too. Clear drug names and orders protect the patient and the hospital's payment.",
                "**Pressure sores** can develop on any ward. Record skin checks and **preventive care**, because not every sore is avoidable."
              ]
            },
            {
              "type": "steps",
              "title": "From event to reform, as CMS sees it",
              "items": [
                [
                  "Event",
                  "A listed complication occurs in hospital."
                ],
                [
                  "No payment",
                  "The payer **does not reimburse** the hospital for it."
                ],
                [
                  "Review",
                  "The loss drives a harder **quality review**."
                ],
                [
                  "Change",
                  "The hospital deals with the cause **more effectively**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Restraint harm is a never event",
              "text": "Three items on the list in **New York State**: **disability from restraints or bedrails**, **medication errors**, and **wrong body part** surgery."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Error and adverse event are not the same",
              "text": "An **error** is a mistake in care. An **adverse event** can follow even good care. A **bed sore** despite skilled nursing is the critics' example."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A belief, not a proven result",
              "text": "That nonpayment makes hospitals safer is what **CMS believes**. Critics **dispute** how the list is drawn."
            }
          ]
        }
      ]
    }
  ]
});
