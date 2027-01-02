/* Section 7.9b, Electronic Media in Psychiatry II: Privacy, Clinical Use, Ethics and Problematic Internet Use: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch07-09b", "guide", {
  "intro": "Electronic care brings people closer to treatment, but each medium loses some clinical information and adds some risk. This entry covers record sharing, privacy, breaches and ransomware, and the clinical uses and limits of email, video and virtual reality. It then turns to consent, honest records, problematic internet use and the evidence for care at a distance.",
  "objectives": [
    "Recognize copy-and-paste, autopopulate and other record errors before they cause harm",
    "Explain how HIPAA complaints are handled in the United States and when a case becomes criminal",
    "Distinguish a data breach from ransomware and from a targeted attack on one record",
    "Choose among email, video, virtual reality and in-person care, and name who may not be suited to virtual reality",
    "Obtain consent for electronic treatment that covers data storage, limits and hacking",
    "Assess problematic internet use and screen for the disorders that often come with it",
    "Summarize the evidence for telepsychiatry, online CBT, virtual reality and electronic records"
  ],
  "parts": [
    {
      "title": "Sharing, Securing and Using Electronic Care",
      "sections": [
        {
          "id": "s0709b-a1",
          "title": "Interoperability and Malpractice Risk",
          "blocks": [
            {
              "type": "p",
              "text": "Interoperability means that one record system can share patient data with another. In the United States it is one of the few issues with near-universal **political support**. **Software incompatibility** has been a major barrier."
            },
            {
              "type": "defs",
              "title": "Who and what moves the data (US)",
              "items": [
                [
                  "RHIO",
                  "Regional Health Information Organization: a statewide or local body that promotes exchange. Most states have one. Funding is adequate for now, but organizational problems still occur."
                ],
                [
                  "CHIN",
                  "A community-level exchange network, one of the voluntary associations of covered entities."
                ],
                [
                  "HIE",
                  "Health Information Exchange: another voluntary grouping of covered entities that share records."
                ],
                [
                  "NHIN",
                  "Nationwide Health Information Network: a set of standards and policies, not a central database."
                ],
                [
                  "Care Everywhere",
                  "The exchange platform built by **Epic**, which makes exchange more widely available."
                ],
                [
                  "California Trusted Exchange Network",
                  "Handles exchanges of protected health information (PHI) in California after that state's RHIO closed in 2010."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Three US laws frame these networks: **HIPAA**, **HITECH** (2009) and the **Affordable Care Act** or ACA (2010). Support for the networks rests on hopes of better quality and safety, with less overuse and **fraud**."
            },
            {
              "type": "list",
              "title": "What a 28-source literature review linked to NHIN and Care Everywhere in the emergency department",
              "items": [
                "Fewer repeat visits and faster visits.",
                "Lower charges for care.",
                "Detection of duplicated tests and of drug use.",
                "A shorter emergency department length of stay.",
                "Wider uptake of Meaningful Use, a goal of the HITECH Act."
              ]
            },
            {
              "type": "p",
              "text": "An emergency physician cannot open the NHIN and search for an unknown patient. It supplies standards and policies for exchange, not a central store of PHI."
            },
            {
              "type": "p",
              "text": "Networks also face money and structure problems. New York merged its RHIOs down to eight. Users have strongly resisted paying for RHIOs, because they see them as needless bureaucracy. Outside the networks, two clinicians who know they share a patient can still exchange information through **traditional consent**. If they send it electronically, they do so as a covered entity."
            },
            {
              "type": "p",
              "text": "The Centers for Medicare and Medicaid Services (CMS) put two interoperability rules into effect on July 1, 2021 and posted answers to common questions on September 15, 2021. Enforcement of some payer-to-payer exchange was delayed."
            },
            {
              "type": "h",
              "text": "Does an electronic record raise or lower malpractice risk?"
            },
            {
              "type": "table",
              "caption": "Two views of electronic records and malpractice",
              "head": [
                "View",
                "Reasons given"
              ],
              "rows": [
                [
                  "Some studies: risk falls",
                  "Entries are **legible** and easy to retrieve; prompts push the writer to be **complete and consistent**"
                ],
                [
                  "Law firms seeking cases: risk rises",
                  "Design flaws, **outdated information**, voice recognition and transcription errors, and user error"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Errors to watch for in your own notes",
              "items": [
                "**Copy and paste**: the last visit is carried forward and the changes are left out.",
                "**Autopopulate**: fields fill themselves with wrong information.",
                "**Typos**: a small slip can lead to a wrong diagnosis or procedure.",
                "**Screen focus**: less direct contact can harm the relationship with the patient.",
                "**Burnout**: record work can leave the doctor exhausted."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Same record, two effects",
              "text": "An electronic record may **lower** malpractice risk because it is legible and prompts complete entries. **Copied, autopopulated or mistyped** text can put the clinician at risk."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Carried-forward notes",
              "text": "Before you sign a copied note, edit what has **changed** since the last visit. A stale note can contribute to **medical negligence**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A note for clinicians only",
              "text": "New York's **state medical society** (MSSNY) advised using clinical notes only to **communicate with other clinicians**. It argued that billing use draws clinicians into fraud: they must report examinations **barely done**, or answer yes or no on **suicidality** when the picture is ambiguous."
            }
          ]
        },
        {
          "id": "s0709b-a2",
          "title": "Privacy, Security and HIPAA Enforcement",
          "blocks": [
            {
              "type": "p",
              "text": "US rules on electronic records add a heavy documentation load. A practice needs an overall plan to protect PHI, a record of **informed consent**, and its own written account of how it guards PHI in **electronic media**."
            },
            {
              "type": "p",
              "text": "Each **secondary source** of PHI makes a leak harder to trace. People who want one patient's data may include criminals and **unethical private investigators**. They may look for material on **competence, custody or divorce**, or for the content of particular emails. Paper was never safe either: burglars have broken into offices for individual charts. A computer break-in can be simple and may **leave no trace**."
            },
            {
              "type": "table",
              "caption": "Two kinds of attack on records",
              "head": [
                "Feature",
                "Targeted attack",
                "Mass attack"
              ],
              "rows": [
                [
                  "Target",
                  "**One individual's** record",
                  "A large store of EHRs"
                ],
                [
                  "Motive",
                  "Facts for an **adversarial** dispute",
                  "**Money**"
                ],
                [
                  "Comparison",
                  "One well-guarded personal medical record (PMR) is probably **safer than paper**",
                  "Large EHR collections may attract **groups**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Encryption is necessary, not perfect",
              "text": "Guidelines recommend **password protection and encryption** for stored and transmitted PHI. Do not assume that these will stop a specific, **determined** attacker."
            },
            {
              "type": "h",
              "text": "How HIPAA is enforced"
            },
            {
              "type": "p",
              "text": "The **Office for Civil Rights (OCR)**, part of the federal health department (HHS), handles complaints. Criminal penalties were rare at first: only six convictions for privacy violations from 2004 through April 2015. Complaints about this weak record led to **HITECH** breach reporting and penalties."
            },
            {
              "type": "table",
              "caption": "OCR enforcement totals since the Privacy Rule compliance date of April 2003",
              "head": [
                "Measure",
                "Number"
              ],
              "rows": [
                [
                  "Complaints received",
                  "over 272,923"
                ],
                [
                  "Compliance reviews opened",
                  "over 1,101"
                ],
                [
                  "Cases resolved",
                  "268,469 (98%)"
                ],
                [
                  "Investigated, with changes or corrective action",
                  "over 29,081"
                ],
                [
                  "Investigated, no violation found",
                  "13,294"
                ],
                [
                  "Early technical assistance, no investigation needed",
                  "49,553"
                ],
                [
                  "Not eligible for enforcement",
                  "176,541"
                ],
                [
                  "Settlement or civil money penalty",
                  "100 cases, total $130,980,482"
                ],
                [
                  "Referred to the Department of Justice (DOJ)",
                  "1,182"
                ]
              ],
              "note": "These are cumulative counts at one point in time. Those investigated ranged from national pharmacy chains, large medical centers, hospital chains and group health plans to small offices."
            },
            {
              "type": "list",
              "title": "Why a complaint may be ineligible",
              "items": [
                "OCR has **no jurisdiction**, for example when HIPAA does not cover the entity.",
                "The complaint came too **late**, or the person withdrew it.",
                "The act **broke no rule**, for example a disclosure that the Privacy Rule permits."
              ]
            },
            {
              "type": "steps",
              "title": "Most frequent alleged problems, most common first",
              "items": [
                [
                  "1",
                  "PHI used or disclosed **impermissibly**"
                ],
                [
                  "2",
                  "PHI left without **safeguards**"
                ],
                [
                  "3",
                  "Patients denied **access** to their own PHI"
                ],
                [
                  "4",
                  "No **administrative safeguards** for electronic PHI"
                ],
                [
                  "5",
                  "More than the **minimum necessary** PHI used or shared"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Covered entities most often accused, most common first",
              "items": [
                [
                  "1",
                  "**General hospitals**"
                ],
                [
                  "2",
                  "**Private practices** and physicians"
                ],
                [
                  "3",
                  "Outpatient facilities"
                ],
                [
                  "4",
                  "Pharmacies"
                ],
                [
                  "5",
                  "Community health centers"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "When it becomes criminal",
              "text": "OCR sends a case to the **Department of Justice** when someone **knowingly** obtained or disclosed PHI against the rules. Other violations usually end in corrective action."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ordinary habits matter most",
              "text": "The leading complaint is a wrong **use or disclosure**, not an exotic hack. Check who may receive the information, and send only the **minimum necessary**."
            }
          ]
        },
        {
          "id": "s0709b-a3",
          "title": "Data Breaches and Ransomware",
          "blocks": [
            {
              "type": "p",
              "text": "A **breach** exposes patient data. **Ransomware** locks a system until someone pays. Both threaten health care, but they harm patients in different ways. HHS must report breaches to **Congress every year**, and the number of people affected has been rising."
            },
            {
              "type": "table",
              "caption": "Large US health care breaches (500 or more records), from the HIPAA Journal",
              "head": [
                "Measure",
                "Figure"
              ],
              "rows": [
                [
                  "Large breaches in 2020",
                  "642"
                ],
                [
                  "Daily rate in 2020",
                  "1.76 per day"
                ],
                [
                  "Change from 2019",
                  "up 25%, and 2019 had also set a record"
                ],
                [
                  "Change since 2014",
                  "doubled"
                ],
                [
                  "Change since 2010",
                  "three times as many"
                ],
                [
                  "Records breached in 2020",
                  "more than 29 million"
                ],
                [
                  "Largest single breach in 2020",
                  "more than 10 million records"
                ],
                [
                  "Breaches above 100,000 records in 2020",
                  "63"
                ],
                [
                  "Large breaches since October 2009",
                  "3,705"
                ],
                [
                  "Share due to hacking and IT incidents",
                  "67% of breaches and 92% of breached records"
                ],
                [
                  "Records breached since October 2009",
                  "78 million"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Who reports large breaches",
              "items": [
                "**Health plans**.",
                "**Providers** of care.",
                "Claims **clearinghouses**.",
                "**Business associates** of any of these."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Hacking dominates",
              "text": "In 2020, **hacking and other IT incidents** caused most large breaches. Their share of the **breached records** was larger still."
            },
            {
              "type": "h",
              "text": "Ransomware"
            },
            {
              "type": "p",
              "text": "Criminals have learned that **paralyzing a system** can pay better than stealing and selling PHI. The system stays locked until a ransom is paid."
            },
            {
              "type": "table",
              "caption": "Breach compared with ransomware",
              "head": [
                "Feature",
                "Breach",
                "Ransomware"
              ],
              "rows": [
                [
                  "What happens",
                  "Data are **exposed or taken**",
                  "The system is **locked**"
                ],
                [
                  "How criminals profit",
                  "They **sell** the data",
                  "They collect a **ransom**"
                ],
                [
                  "Main harm",
                  "Loss of **confidentiality**",
                  "Loss of **working systems**, with possible loss of life and revenue"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Scale of ransomware",
              "items": [
                "Worldwide payments passed $400 million in 2020.",
                "Payments passed $81 million in just the first quarter of 2021.",
                "In 2020 at least 560 health care facilities were hit in 80 separate incidents.",
                "These counts leave out **lost lives and revenue**."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One attack, many sites",
              "text": "One attack on a **health system** can stop many facilities at once. Health care stayed a heavy target in 2020, when the **pandemic** had already stretched it."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not make records more valuable to thieves",
              "text": "A breached health record was priced at up to $250 in October 2021. Avoid entering data that could raise a record's **market value** without helping care."
            }
          ]
        },
        {
          "id": "s0709b-a4",
          "title": "Clinical Uses, Virtual Reality and Contraindications",
          "blocks": [
            {
              "type": "p",
              "text": "Email and telepsychiatry share some indications. Both can ease problems of **access, distance and disability**. They differ in how the contact usually starts."
            },
            {
              "type": "table",
              "caption": "Email therapy compared with telepsychiatry",
              "head": [
                "Feature",
                "Email",
                "Telepsychiatry"
              ],
              "rows": [
                [
                  "How contact starts",
                  "Patient and therapist have usually **met on their own**, in person or online",
                  "Someone at the **patient's location** arranges the referral"
                ],
                [
                  "Main use",
                  "An adjunct to therapy, including **written homework**",
                  "Mainly consultation"
                ],
                [
                  "Common reason",
                  "Wish for **more frequent contact**",
                  "Access to consultant expertise is usually the key indication"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Good uses of electronic contact",
              "items": [
                "**Between-session contact** when the pair already meets face to face.",
                "**Daily written homework** in cognitive behavioral therapy (CBT).",
                "**Home monitoring** in place of a home visit.",
                "A **first step** for someone who would not otherwise seek treatment.",
                "A cheaper and more **convenient** option than travel, as some webcam users have found."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A door, not the whole house",
              "text": "Email may bring a reluctant patient into care. Plan the next step early: move on to **telepsychiatry or face-to-face** work."
            },
            {
              "type": "h",
              "text": "Virtual reality therapy (VRT)"
            },
            {
              "type": "p",
              "text": "VRT can simulate most **phobias** and feared situations. Experiments in several forms of **situational anxiety** are convincing. Its value in PTSD, OCD and attention deficit disorder (ADD) is still under study. ADD is an older term; the current name is attention-deficit/hyperactivity disorder."
            },
            {
              "type": "case",
              "title": "A woman who practiced with virtual strangers",
              "text": "A woman with social phobia (now called social anxiety disorder) used a virtual reality program in her psychiatrist's office. Social stimuli were added or removed as she managed each one. She found that **older men** were her special difficulty, and she built skills for dealing with them.",
              "point": "**Graded** virtual exposure can treat the fear and also reveal its exact trigger."
            },
            {
              "type": "case",
              "title": "A man who did not believe in the headset",
              "text": "A man with similar social fears could not accept that virtual reality related to his problems. **Medication** helped him instead. The dose came down as he learned to handle real-life challenges.",
              "point": "VRT needs the patient's **acceptance**. Have another treatment ready."
            },
            {
              "type": "h",
              "text": "When to hold back"
            },
            {
              "type": "list",
              "items": [
                "Email and video care are less desirable when the two can meet in person. A patient may still stay in a **support or self-help group**.",
                "VRT may be contraindicated in **serious medical illness**.",
                "VRT may be contraindicated with medicines that have **significant physiologic or psychological effects**.",
                "Flicker can cause anything from **headache** to **epileptic seizures**, especially at 8 to 12 Hz. Frame replacement speeds should not come near that range."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Who may not be suited to VRT",
              "text": "Think twice in **serious medical illness** and with medicines that **strongly affect body or mind**. Flicker can provoke **headache or seizures**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Screen before the headset",
              "text": "Before VRT, ask about medical illness, **seizures** and current medicines."
            }
          ]
        },
        {
          "id": "s0709b-a5",
          "title": "Limits of Email, Online Therapy and Telepsychiatry",
          "blocks": [
            {
              "type": "p",
              "text": "The main weakness of email is **missing data**: some information is never sent. Identity is the next problem, on both sides of the screen."
            },
            {
              "type": "table",
              "caption": "Who is really there?",
              "head": [
                "Side",
                "Problem",
                "Effect"
              ],
              "rows": [
                [
                  "Therapist",
                  "Many online providers gave **no credentials**, or incomplete ones, such as an \"MS\" that may not be in counseling",
                  "The patient cannot judge **training**"
                ],
                [
                  "Patient",
                  "A **fictional name** is common and may feel protective",
                  "Help is sought, but therapy stalls without **more disclosure**"
                ],
                [
                  "Patient",
                  "A **different identity** online, not always a deliberate deception",
                  "The problems described may fit the **online self**, not real life"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Controlled studies show that patients tell facts to a computer **faster and more fully**. Most of those studies were in people with **substance use problems**, and they came before the internet and its confidentiality worries. Computer assessment has not replaced the live interview, because facts do not show how a person **thinks or feels**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Disinhibition cuts both ways",
              "text": "Unstructured email loosens emotion. This is an **indication** when defenses must be overcome. It is a **limitation** when the feeling is impulsive or barely related to the goals of therapy. Support and self-help groups share these limits."
            },
            {
              "type": "list",
              "title": "Skills a therapist needs before relying on email",
              "items": [
                "**Expressive writing** and typing.",
                "Computer and internet use, including handling **glitches**.",
                "**Encryption** and data security.",
                "Awareness of how one **seems online**.",
                "Repair of **miscommunication** in both directions.",
                "Readiness to **change modality**, for example from online to in person."
              ]
            },
            {
              "type": "list",
              "title": "Risks of online therapy and groups",
              "items": [
                "Gains online may **not generalize** to the physical world.",
                "**Cyborg theory** is used to explain blurred lines between animal and man, and between man and computer.",
                "**Predators** can find vulnerable people and draw them into private messages, sometimes with disastrous results.",
                "People addicted to **chat rooms** can take over a self-help group."
              ]
            },
            {
              "type": "p",
              "text": "Online therapists do refer patients on to in-person care. They often see this as **progress**, not as a complication."
            },
            {
              "type": "h",
              "text": "What patients prefer"
            },
            {
              "type": "list",
              "items": [
                "In 2021 US polling, 42 percent had used telemedicine and 82 percent were satisfied.",
                "Even so, 64 percent would have preferred to be seen in person, despite travel, cost and waiting.",
                "Several studies find more oxytocin, which promotes bonding and trust, when people meet in person.",
                "Some new insurance plans require the first **nonemergent** visit to be **virtual**."
              ]
            },
            {
              "type": "case",
              "title": "A journal from abroad",
              "text": "A man with repeated admissions for psychosis moved to another country. He kept a daily journal on **Google Drive**. His psychiatrist read it weekly and added notes. He became **unimpaired**.",
              "point": "Regular **email or online journaling** can keep treatment going across distance."
            },
            {
              "type": "case",
              "title": "A useful second opinion",
              "text": "A consultant seen by video drew out **new symptoms**, supported a **different diagnosis** and advised treatment that worked.",
              "point": "A video consultant can add **expertise** that changes the diagnosis and the treatment."
            },
            {
              "type": "case",
              "title": "The smile that misled the consultant",
              "text": "A woman taking **25 mg of diazepam a day** was interviewed by a well-known psychiatrist on video. She resented seeing **her own picture** on the screen. Staff covered it with paper, which also hid part of the consultant, and nobody told him. He advised a **neurologic workup** for an old head injury. She smiled, but people in the room saw **squared shoulders** and a hostile posture. At the end she glared and asked what to do the next time she felt suicidal and wanted to call no one.",
              "point": "The camera can miss **hostility and risk**. On-site staff must be able to tell the consultant what they see."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Ask the room, not only the screen",
              "text": "A smiling face is not enough. Ask on-site staff about **posture and mood** during the interview, and ask about **suicidal thoughts** before the end."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Check the picture-in-picture",
              "text": "Ask whether the patient minds seeing **their own image**. Settle it openly before you begin."
            }
          ]
        },
        {
          "id": "s0709b-a6",
          "title": "Ethics, Consent and Honest Records",
          "blocks": [
            {
              "type": "p",
              "text": "The usual rules of **medical ethics** hold for electronic care, and consensus statements exist for individual practitioners. One extra duty stands out: explain **where data are stored**, accurately but without causing needless alarm. As pandemic restrictions ease, clinicians will have more choice about when to use telepsychiatry."
            },
            {
              "type": "steps",
              "title": "Consent for electronic treatment",
              "items": [
                [
                  "Explain the procedure",
                  "Describe the treatment **in detail**."
                ],
                [
                  "Explain the data",
                  "Say how information is **stored, safeguarded and transmitted**."
                ],
                [
                  "Explain the limits",
                  "Cover the **limitations** and possible complications."
                ],
                [
                  "Warn about hacking",
                  "A **determined hacker** with enough time, money and skill can enter almost any site or message."
                ],
                [
                  "Record it twice",
                  "Keep the consent **in writing and electronically**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "What consent must now include",
              "text": "Informed consent must carry a warning that **security can fail** against a determined hacker. Promising complete confidentiality is not accurate."
            },
            {
              "type": "p",
              "text": "**Blockchain** is being explored for medical records and may prove harder to break. That holds only if the **chain of custody** stays secure as the data move."
            },
            {
              "type": "defs",
              "title": "Ethical questions to recognize",
              "items": [
                [
                  "Involuntary detention",
                  "A review in **Britain** urges that video assessments which could lead to detention be **avoided as far as possible**, with a return to the earlier prohibitions."
                ],
                [
                  "Distributive justice",
                  "Quality, cost and reach are improving, yet **not everyone in need** is reached."
                ],
                [
                  "Online support groups",
                  "A therapist who refers a patient should **stay in contact** with the group, because groups can change fast."
                ],
                [
                  "Identity and disclosure",
                  "Patients will want to know **what** is stored, **where**, and how it can be **accessed**."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Honest data entry"
            },
            {
              "type": "p",
              "text": "The daily dilemma is to enter enough to satisfy documentation rules and still leave a note that is **clinically useful**. Templates often contain everything needed for payment. They may state that a full mental status or **neurologic examination** was done when it was not. The clinician then faces an ethical choice about what to remove."
            },
            {
              "type": "table",
              "caption": "Reports of harm linked to electronic records",
              "head": [
                "Source",
                "Finding"
              ],
              "rows": [
                [
                  "Siddhartha Mukherjee, New Yorker, May 4, 2020",
                  "Clinicians noticing **clotting** in COVID-19 found that the record **could not be searched**"
                ],
                [
                  "Office of Inspector General report on Medicare chart reviews",
                  "Chart reviews led to an extra $6.75 billion in charges, while notes became bloated"
                ],
                [
                  "Kaiser Health News, December 23, 2019",
                  "Records used for **fraud**, apparently without the clinicians' knowledge"
                ],
                [
                  "Kaiser Health News, March 31, 2019",
                  "Unseen risks to **patient safety**"
                ],
                [
                  "Danielle Ofri",
                  "Mistakes from **rushing**, several open charts, typos and miscommunication; the record also harms mindset and **slows care**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Delete what you did not do",
              "text": "If the template says an examination was done and it was not, **remove the line** before you sign."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One chart at a time",
              "text": "**Several open records** and time pressure are a known route to error. Close one chart before you write in the next."
            }
          ]
        },
        {
          "id": "s0709b-a7",
          "title": "Theory: Devices, Data Selection and Reimbursement",
          "blocks": [
            {
              "type": "p",
              "text": "Ten theoretical issues surround electronic media."
            },
            {
              "type": "list",
              "title": "The ten issues",
              "items": [
                "**Electronic media** themselves.",
                "**Which data** to record.",
                "What practice is **acceptable and reimbursable**.",
                "**Identity** online.",
                "Treating **pathologic internet use**.",
                "Uses of **health information technology (HIT)**.",
                "Privacy and security.",
                "Growth of an **interconnected** information society.",
                "HIT and **change** in health care.",
                "Possible **therapeutic games**."
              ]
            },
            {
              "type": "h",
              "text": "Devices everywhere"
            },
            {
              "type": "p",
              "text": "Microprocessors stand alone among major commodities: they keep doing **more for less cost**. Moore's law predicts that the number that fit on a chip doubles every 2 years. It has held for 50 years, and a 2019 report called it still valid."
            },
            {
              "type": "list",
              "items": [
                "Links between devices keep getting quicker, cheaper and able to carry more, and technology is moving toward **constant mobile use**.",
                "**Sensors** in everyday objects are open to hacking.",
                "People use the internet as an **auxiliary thinking device**, often without noticing.",
                "Retrieving a memory from the **brain** differs greatly from retrieving it online.",
                "Media use **varies widely** between people but is rising overall."
              ]
            },
            {
              "type": "h",
              "text": "Every medium drops something"
            },
            {
              "type": "table",
              "caption": "What each medium loses",
              "head": [
                "Medium",
                "What is lost"
              ],
              "rows": [
                [
                  "Text-based e-therapy",
                  "**Tone of voice**, inflection and vocal social cues"
                ],
                [
                  "Telephone",
                  "**Facial expressions**"
                ],
                [
                  "Telepsychiatry",
                  "Cues outside the frame, such as **rigid posture** behind a smile"
                ],
                [
                  "Several cameras and observers",
                  "Less is lost, but **cost and observer time** rise and a gap remains"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The deciding question",
              "text": "Use electronic media when the **advantages outweigh the data lost**. Anything short of an in-person meeting loses some data."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Who holds the camera?",
              "text": "**Control of the camera** changes what is seen. Some narrowing helps attention, but it can also hide the key point. Too much data is a problem as well: websites, social media posts and **bloated records** compete for notice."
            },
            {
              "type": "h",
              "text": "Acceptable and paid for (US)"
            },
            {
              "type": "table",
              "caption": "Two separate tests for a practice",
              "head": [
                "Question",
                "Who mainly decides"
              ],
              "rows": [
                [
                  "Is it acceptable?",
                  "**Professional associations**, using evidence"
                ],
                [
                  "Is it reimbursable?",
                  "**CMS** for Medicare and Medicaid; most commercial insurers follow its standards"
                ]
              ]
            },
            {
              "type": "list",
              "items": [
                "CMS payment is seen as **easy to obtain** but sometimes low, so some clinicians opt out, more often from **Medicaid**.",
                "**For-profit insurers** usually pay more but may make payment hard to get. They cite quality; clinicians suspect cost saving.",
                "Disputes often concern **evaluation and management (E/M) coding** and its documentation.",
                "Many physicians find EHRs **user-unfriendly** and too dependent on templates.",
                "Medical scribes numbered more than 100,000 in 2021, with 154,000 projected by 2028."
              ]
            },
            {
              "type": "p",
              "text": "A psychiatrist's interest in electronic records depends on the **setting, visit volume and privacy concerns**. One way to avoid the burden is to refuse electronic billing and **insurance payment**. Another is to keep the note as a brief message between clinicians, separate from payment. Systems of that kind in **other countries** draw few complaints."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "One record, too many masters",
              "text": "The record serves clinicians, payers and others at once. It is uncertain whether one record can **satisfy every stakeholder**. Keep the clinical message easy to find."
            }
          ]
        }
      ]
    },
    {
      "title": "Life Online, Problematic Use and the Evidence",
      "sections": [
        {
          "id": "s0709b-b1",
          "title": "Identity Online and Virtual Presence",
          "blocks": [
            {
              "type": "p",
              "text": "People increasingly like working with computers. Many reveal more to an **impersonal medium** than to a live interviewer. One likely appeal is that no **real person's reaction** has to be faced."
            },
            {
              "type": "list",
              "title": "How the online self can differ",
              "items": [
                "Someone **shy and reserved** in person may post very personal details on Instagram, Facebook or Twitter (now X).",
                "Choices of **words and images** online often carry a sense of self, effectiveness and identity.",
                "Those choices **may or may not** matter clinically, so ask before you interpret them.",
                "Many people go online for **validation** and find support for views they already hold, not new data."
              ]
            },
            {
              "type": "p",
              "text": "**Several dozen studies** show that computer interviews draw out more detailed and accurate histories of **substance use**. They convey poorly how the patient **feels** about the substance. This is why many clinics give **forms and screening instruments** before the visit, or while a personal health record (PHR) is being built."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Use the form, then ask the feeling",
              "text": "Let the questionnaire collect the **facts** of substance use. Use the live interview to explore **what the substance means** to the patient."
            },
            {
              "type": "h",
              "text": "Inside virtual reality"
            },
            {
              "type": "p",
              "text": "Each person brings a **personal background** into the virtual scene. **Virtual presence** is the sense of being there. It **grows with time** in the scene, while the feeling of being in the real world partly fades."
            },
            {
              "type": "table",
              "caption": "Ways to explain how virtual reality therapy (VRT) works",
              "head": [
                "Model",
                "Main idea"
              ],
              "rows": [
                [
                  "Systematic desensitization",
                  "The **original pattern** for VRT, first practiced without electronics"
                ],
                [
                  "Neurophysiologic information processing",
                  "Some practitioners now **speculate** that VRT fits this theory better"
                ],
                [
                  "Accelerated integrative information processing (Shapiro)",
                  "The model linked to EMDR; also proposed for VRT"
                ],
                [
                  "Flight simulator analogy",
                  "The tool that **tests** a skill also **repairs** the deficit"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "What patients do during VRT",
              "text": "Patients typically do **not talk back** to the therapist in the room. They seem to be **reliving** their earlier anxiety-provoking experiences."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Silence is not always calm",
              "text": "A quiet patient in a headset may be **reliving fear**. Agree on a stop signal before you start, and review the experience afterward."
            },
            {
              "type": "h",
              "text": "Identity and society"
            },
            {
              "type": "p",
              "text": "Political **polarization and radicalization** have become public concerns while internet use has spread. In October 2021, revelations about social media, above all Facebook and Twitter, linked it to divisiveness, anxiety, depression, misinformation and disinformation. The news feed has been a special problem in India. How to build a more harmonious connected society is still a matter of theory."
            }
          ]
        },
        {
          "id": "s0709b-b2",
          "title": "Problematic Internet Use and Therapeutic Games",
          "blocks": [
            {
              "type": "p",
              "text": "Problematic internet use is a pattern of use that **harms life** or serves as an escape. Look for loss of control, secrecy and damage to relationships, not only for hours online."
            },
            {
              "type": "table",
              "caption": "Telephone survey of 2,513 adults",
              "head": [
                "Finding",
                "Share"
              ],
              "rows": [
                [
                  "Regular internet users",
                  "69%"
                ],
                [
                  "Felt that excessive use harmed their relationships",
                  "6%"
                ],
                [
                  "Went online to escape problems or relieve low mood",
                  "8%"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Other possible markers",
              "items": [
                "**Preoccupation** with the internet when offline.",
                "**Failed attempts** to cut back.",
                "**Hiding** nonessential use.",
                "Often staying online **longer than intended**."
              ]
            },
            {
              "type": "h",
              "text": "Look for the other disorder"
            },
            {
              "type": "p",
              "text": "A study in Taiwan interviewed 216 college students and identified 87 with internet addiction. Most were male students with major depressive disorder (MDD) or ADHD. Just 15 of them (seven men, eight women) had no other disorder."
            },
            {
              "type": "list",
              "title": "Disorders found with internet addiction",
              "items": [
                "**Major depressive disorder**.",
                "**ADHD**.",
                "**Dysthymic disorder**, now called persistent depressive disorder.",
                "**Social phobia**, now called social anxiety disorder."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Comorbidity is the rule",
              "text": "Internet addiction usually comes with **another disorder**. Screen for **depression, ADHD and social anxiety**."
            },
            {
              "type": "h",
              "text": "Treatment"
            },
            {
              "type": "p",
              "text": "When being online is itself the addiction, online therapy is not adequate."
            },
            {
              "type": "steps",
              "title": "A practical approach",
              "items": [
                [
                  "Name the escape",
                  "Ask what the patient is **fleeing from** in the real world."
                ],
                [
                  "Look for comorbidity",
                  "Assess **mood, attention and social fears**."
                ],
                [
                  "Rebuild real life",
                  "Recovery needs **reinvolvement in the real world**. The treatment itself is part of this."
                ],
                [
                  "Plan breaks",
                  "Regular breaks are a **public health** measure. One example is checking email only **a few times a day**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Hours online are not enough",
              "text": "Do not judge the problem by screen time alone. Ask about **hidden use, failed cutbacks and harm** to relationships, and plan the return to **real-world life**."
            },
            {
              "type": "h",
              "text": "Can games heal?"
            },
            {
              "type": "p",
              "text": "Intense internet gaming can come close to being a treatable diagnosis (see the update). Yet some studies find that computer games can be **therapeutic**."
            },
            {
              "type": "defs",
              "items": [
                [
                  "Wisconsin Card Sorting Test as a game",
                  "The **assessment tool becomes the rehabilitation tool**: repeated play is meant to improve performance. Results are **mixed** and somewhat disappointing."
                ],
                [
                  "Weirs et al., 2015",
                  "Linked games to improved neural circuitry in alcoholism (now alcohol use disorder). Biologic circuits appeared to synchronize with silicon-based ones."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask what the game does for the patient",
              "text": "The same activity may be an **escape** for one patient and a **training tool** for another. Judge it by its effect on daily life."
            },
            {
              "type": "update",
              "year": 2022,
              "title": "Gaming disorder: DSM and ICD still differ",
              "text": "**DSM-5-TR** (2022) keeps **Internet gaming disorder** in Section III, **conditions for further study**; it is not an official diagnosis. **Gambling disorder** remains the only behavioral addiction in the main DSM. **ICD-11** lists **gaming disorder** as an official diagnosis among **disorders due to addictive behaviours**.",
              "source": "American Psychiatric Association, Internet Gaming (patients and families page)"
            }
          ]
        },
        {
          "id": "s0709b-b3",
          "title": "Health Technology, Privacy and a Connected Society",
          "blocks": [
            {
              "type": "p",
              "text": "Health information technology (HIT) promises faster and safer care. Its results so far are **uneven**, and it raises hard questions about privacy."
            },
            {
              "type": "table",
              "caption": "Promise and limits of HIT",
              "head": [
                "Tool",
                "Promise",
                "Limit"
              ],
              "rows": [
                [
                  "Dynamic records",
                  "Draw automatically on **scientific databases**",
                  "Physicians must **adjust** to them"
                ],
                [
                  "Clinical decision support",
                  "**Real-time**, positive help at the moment of choice",
                  "Fails if it becomes a stream of **excessive warnings**"
                ],
                [
                  "Electronic prescribing",
                  "Checks **drug safety** against other medicines and patient data",
                  "Earlier efforts **sputtered**"
                ],
                [
                  "EMRs and EHRs",
                  "Better **safety and quality**",
                  "Savings depend on EHRs, yet US costs have risen with their use so far"
                ],
                [
                  "Smart cards (France and Taiwan)",
                  "Record each service and update the EHR, with no RHIO or HIE",
                  "Opens only when the patient is **present** and the card is in the reader"
                ],
                [
                  "Pooled deidentified data",
                  "Almost instant facts for **public health** and policy",
                  "Raises the question of **consent**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "The privacy debate"
            },
            {
              "type": "table",
              "caption": "Who holds which view",
              "head": [
                "Group",
                "Position"
              ],
              "rows": [
                [
                  "HIT proponents",
                  "Some privacy must be given up for the **common good**: policy, public health and research"
                ],
                [
                  "Privacy advocates",
                  "Patients should give **affirmative consent** for every piece of shared data"
                ],
                [
                  "British primary care physicians and patients",
                  "An overwhelming majority rejected government proposals"
                ]
              ],
              "note": "It is unclear how often these views will clash, or how a clash will be settled."
            },
            {
              "type": "p",
              "text": "Some say that privacy is over, and others say it can be kept. People also **value different data differently**: one person may publish a whole **genome** but guard a **bank account**. Fraud takes about 10 to 15 percent of US health care costs, and only competent auditing can reduce it. Whether clinician groups or insurers will do that auditing is unclear."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask which data matter",
              "text": "Do not assume what a patient considers private. Ask **which information** they most want protected."
            },
            {
              "type": "h",
              "text": "What to leave out of the record"
            },
            {
              "type": "p",
              "text": "Information was once hard to get. Now the task is to **sift** too much of it. **Václav Havel**, the former Czech president, described knowing more while being less wise. Clinicians should decide **on purpose** which data not to capture."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Psychotherapy notes can lose their shelter",
              "text": "US law (**HIPAA**) gives psychotherapy notes special protection. **Emails and telepsychiatry sessions** may mix that material with ordinary data that are harder to keep apart. Keep sensitive therapy content **separate**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "A medium, not a therapy",
              "text": "Electronic media are **not a new form of therapy**. They are a different way to deliver existing therapies, and some therapies suit them **better than others**."
            },
            {
              "type": "h",
              "text": "A connected society"
            },
            {
              "type": "list",
              "items": [
                "People raised with the internet use new devices with ease. They care more about **communication than privacy**.",
                "Americans spend **less time outdoors**, in the midst of an **obesity** epidemic.",
                "For-profit care has worn down privacy in favor of **marketing**: each patient is a possible customer.",
                "Cheaper electronics, with better planning, funding and **standards**, help the present push for EHRs."
              ]
            },
            {
              "type": "p",
              "text": "HIT has not yet produced the **transparency** or the policy agreement that US health reform needs. High costs, underpaid primary care and gaps in coverage have all grown worse. Profit-taking by insurers is seen elsewhere as the product of a market instead of a coherent system. Pay-for-performance bonuses are small beside those of other countries. Portable records and global telemedicine may also lead to competition through **outsourcing**. Avoid promising more than HIT can deliver."
            }
          ]
        },
        {
          "id": "s0709b-b4",
          "title": "Evidence for Telepsychiatry and Online Therapy",
          "blocks": [
            {
              "type": "p",
              "text": "Several studies of telepsychiatry find **similar outcomes** to in-person care. Little **research funding** exists. Government and professional bodies have already chosen to favor its use."
            },
            {
              "type": "table",
              "caption": "Key telepsychiatry studies",
              "head": [
                "Group studied",
                "Result"
              ],
              "rows": [
                [
                  "**28** people in New York prisons",
                  "Most services were preferred from the **on-site team**. Nobody preferred video to in-person contact, but it was **accepted**, above all for experts who would not come in"
                ],
                [
                  "**53** Native American veterans",
                  "Diagnosis with the **SCID** was comparable by video and in person, **except** for substance use in the past year, and for abuse and dependence combined"
                ],
                [
                  "**495** Canadian patients sent by family physicians",
                  "Consultation and brief follow-up gave **equivalent outcomes**, with a **10%** cost saving"
                ],
                [
                  "**119** US veterans",
                  "**No difference** in outcome, satisfaction, adherence or cost"
                ]
              ],
              "note": "SCID stands for Structured Clinical Interview for DSM. Abuse and dependence are older terms; the current diagnosis is substance use disorder."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The diagnostic weak spot",
              "text": "Video diagnosis matched in-person diagnosis except for **past-year substance use** problems. Take extra care with this history on video."
            },
            {
              "type": "h",
              "text": "The right comparison"
            },
            {
              "type": "p",
              "text": "Many sites have no psychiatrist at all. Telepsychiatry should then be compared with **no service or inexpert service**, not with an ideal face-to-face visit."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Match the tool to the gap",
              "text": "In a prison or remote clinic, video can bring an **expert who would not otherwise come**. That gain may outweigh the loss of some data."
            },
            {
              "type": "h",
              "text": "Gaps in the evidence"
            },
            {
              "type": "list",
              "items": [
                "Text-based **online therapy** leaves out body language, facial expression, eye movements and tone of voice.",
                "**Evaluative feedback**, outside therapy, works better face to face than by computer.",
                "**Video feedback** helps when it sits within an ongoing in-person relationship.",
                "Support for email **between sessions** is mostly **anecdotal**.",
                "No systematic study shows how **missing data** change outcomes.",
                "Costs in **rural areas** remain controversial."
              ]
            },
            {
              "type": "p",
              "text": "Telemedicine reports tend to be **brief**. They stress how to do it, and they play down differences from in-person care. They describe satisfied patients and savings in travel and cost. A 2010 Cochrane review found variable and inconclusive results after more than five decades of use. Later reviews found benefit in particular areas, such as **monitoring high-risk patients**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Satisfied is not the same as better",
              "text": "High **satisfaction** and saved travel do not prove a better outcome. Ask what was **measured** before you quote a study."
            },
            {
              "type": "h",
              "text": "From fashion to routine"
            },
            {
              "type": "steps",
              "title": "How interest has moved",
              "items": [
                [
                  "Early enthusiasm",
                  "New treatments often start with **zeal** and exaggerated claims, then meet disillusionment."
                ],
                [
                  "1999",
                  "Meeting reports on electronic media **peaked** at the American Psychiatric, American Psychological and World Psychiatric Associations."
                ],
                [
                  "Pandemic",
                  "Reports **rose again**."
                ],
                [
                  "Now",
                  "Fewer reports appear, because telepsychiatry is an accepted part of **everyday life**."
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Who supports telehealth",
              "items": [
                [
                  "Medicare and Medicaid",
                  "US programs that **reimburse** it."
                ],
                [
                  "Office for the Advancement of Telehealth",
                  "Part of the US Health Resources and Services Administration. It gives **grants and contracts** and lists supported projects."
                ],
                [
                  "World Health Organization (WHO)",
                  "Promotes telemedicine each year, especially for **developing countries**."
                ],
                [
                  "Journal of Telemedicine and Telecare",
                  "Began in **1995**. It covers remote settings, diagnoses such as **dementia**, and infrastructure."
                ]
              ]
            },
            {
              "type": "update",
              "year": 2023,
              "title": "Online CBT has been compared with in-person CBT",
              "text": "A **2023** meta-analysis pooled **31 randomized trials** that set **therapist-supported internet CBT** against **face-to-face CBT** in adults, across **16 conditions**. Average effects were **about the same**. The finding covers programs with a therapist behind them, not unguided apps, and some conditions have few trials. Severe illness and suicide risk still need a closer form of care.",
              "source": "Hedman-Lagerlof 2023, therapist-supported internet CBT, World Psychiatry"
            }
          ]
        },
        {
          "id": "s0709b-b5",
          "title": "Evidence for Virtual Reality and Electronic Records",
          "blocks": [
            {
              "type": "h",
              "text": "Virtual reality therapy"
            },
            {
              "type": "p",
              "text": "VRT compares well with **standard desensitization** for phobias, above all **fear of flying**, on accepted outcome scales. **Wiederhold and Wiederhold** brought together many positive studies. No study shows that VRT is superior."
            },
            {
              "type": "list",
              "items": [
                "VRT may come to attract patients who **did not improve** with standard desensitization.",
                "A few studies cover eating disorders, body image distortion and schizophrenia.",
                "Some of these include new diagnostic methods.",
                "Gains in these studies lasted up to 1 year after treatment."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Best-known use",
              "text": "Against standard desensitization for phobias, VRT has been rated **positively**. **Fear of flying** is the leading example."
            },
            {
              "type": "h",
              "text": "Electronic records: what studies show"
            },
            {
              "type": "steps",
              "title": "A usual course for physicians who adopt EMRs",
              "items": [
                [
                  "Early dip",
                  "**Productivity falls** while they learn the system."
                ],
                [
                  "New habits",
                  "They practice **differently**, with higher quality and safety."
                ],
                [
                  "Later gain",
                  "**Paperwork** and wasted communication time go down."
                ],
                [
                  "Staying with it",
                  "Only **10 percent** give up and return to paper."
                ]
              ]
            },
            {
              "type": "list",
              "title": "Uses and worries",
              "items": [
                "Databases can supply accurate facts, such as **arrests, medications and diagnoses**.",
                "Some patients **refuse** to have paper records entered. Others agree but stay **concerned**.",
                "Large studies become affordable. One looked at **7 years** of deaths related to substance abuse among **169,051** veterans."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Expect the dip",
              "text": "Falling speed soon after a new system starts is **expected**. Plan lighter clinics instead of judging the system, or yourself, too early."
            },
            {
              "type": "h",
              "text": "The case against today's systems"
            },
            {
              "type": "table",
              "caption": "Purpose of the record compared with common practice",
              "head": [
                "Aim",
                "What critics see"
              ],
              "rows": [
                [
                  "Convey **observations, assessment and plan**",
                  "Notes shaped by **billing** and level of service"
                ],
                [
                  "Show the **hospital course**",
                  "A Boston cardiologist found most notes nearly **useless** for this"
                ],
                [
                  "Follow the patient **between hospitals**",
                  "Systems too **fragmented** for the file to travel"
                ],
                [
                  "Free time for care",
                  "About one hour of documentation for each hour with patients"
                ]
              ]
            },
            {
              "type": "p",
              "text": "During the COVID-19 outbreak, clinicians turned to **Twitter (X)** to share what they were learning. This showed what costly record systems had failed to offer: **rapid clinical learning**."
            },
            {
              "type": "p",
              "text": "New York went further. At the end of March, Governor Andrew Cuomo issued an executive order that relieved providers of record keeping as far as the COVID-19 response required. It gave immunity from liability to those acting reasonably and in good faith. Critics read it as official recognition that the record had become an obstacle to care."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Agreement is not the same as comfort",
              "text": "A patient may **agree** to an electronic record and still be **worried** about it. Ask about the concern and answer it plainly."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Write for the next clinician",
              "text": "Put your **observations, assessment and plan** where a colleague can find them in seconds. Meet the billing rules after that."
            },
            {
              "type": "h",
              "text": "Who pays for research"
            },
            {
              "type": "p",
              "text": "Record **vendors** sponsor exhibits but do little research. Some money comes from the **American Medical Records Institute** and from government. Equipment makers focus on **new models** and price for the general public."
            }
          ]
        }
      ]
    }
  ]
});
