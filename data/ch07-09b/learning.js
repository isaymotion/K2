/* Chapter 7.9b learning layer: wrong-answer explanations (aligned with each case's choices; "" for the correct one), end-of-section checks, pre-test, board-domain overrides and visual summaries.
   Source: Kaplan & Sadock's Synopsis of Psychiatry, 12th ed., Chapter 7.9b, and the post-publication updates in this chapter. */
KS.add("ch07-09b", "learning", {
 "pretest": [
  "c0709b-aa02",
  "c0709b-aa10",
  "c0709b-aa17",
  "c0709b-aa22",
  "c0709b-aa24",
  "c0709b-aa29",
  "c0709b-bb05",
  "c0709b-bb13"
 ],
 "domains": {},
 "whyNot": {
  "c0709b-aa01": [
   "",
   "A voice recognition error comes from speech being transcribed wrongly. Nobody spoke this entry, because the software filled the field by itself.",
   "A consent form concerns agreement to care and data handling. The problem here is an allergy entry that no one asked about or typed.",
   "A typing slip needs someone to type, and nobody entered this field. The software produced the content on its own.",
   "A copied note carries forward an earlier entry, but this is a first visit with no earlier note. The field was populated automatically."
  ],
  "c0709b-aa02": [
   "An impermissible disclosure means PHI reached someone it should not have. The fault here is outdated content inside the record, caused by reusing a note.",
   "",
   "A failed data exchange involves records not moving between systems. The resident reused an earlier note and left the new insomnia out.",
   "Ransomware locks a system until payment is made. Nothing is locked here, and the note simply carries old findings forward.",
   "A voice recognition fault arises when dictation is transcribed wrongly. The stem describes reuse of a previous note, not dictation."
  ],
  "c0709b-aa03": [
   "OCR handles privacy complaints and enforcement. It does not grant permission for two treating clinicians to share information.",
   "",
   "An insurer is not the route for two clinicians who already know they share this patient. They can exchange information directly with traditional consent.",
   "No one can search NHIN for a patient, since it only lays down rules for exchange and holds no central records. Consent between the two clinicians does the job.",
   "No exchange network is needed for clinicians who know they share a patient. Waiting would only delay information that consent allows them to share now."
  ],
  "c0709b-aa04": [
   "A ransom demand follows an attack that locks a system. Forcing a yes or no answer on suicidality is a documentation problem, not a security one.",
   "Legibility is usually a strength of electronic records. The problem here is that the form cannot express an ambiguous answer.",
   "",
   "A yes or no field does not block hospitals from exchanging data. Its flaw is that it records certainty the interview did not provide.",
   "Billing fields do not remove the need for consent. The concern is being made to attest to a clear answer when the picture is unclear."
  ],
  "c0709b-aa05": [
   "",
   "Inflating charges is a billing abuse by someone using records for payment. Opening only one patient's emails during a custody dispute points to a search for facts about that patient.",
   "Ransom attacks paralyze a system to extract payment. Here someone read one person's emails and locked nothing.",
   "Selling records is the money motive of a mass attack on a large store of data. This intruder opened only one patient's emails.",
   "Software testing does not explain picking out one patient's emails in the middle of a custody dispute. The pattern is a targeted attack for adversarial use."
  ],
  "c0709b-aa06": [
   "A state medical society is a professional body with no power to investigate crimes. Criminal referrals from OCR go to the Department of Justice.",
   "The Office of Inspector General appears here in connection with Medicare chart reviews. OCR sends knowing misuse of PHI to the Department of Justice.",
   "CMS decides matters such as Medicare and Medicaid reimbursement. It is not where OCR sends criminal privacy cases.",
   "An RHIO promotes health information exchange and has no criminal enforcement role. The referral goes to the Department of Justice.",
   ""
  ],
  "c0709b-aa07": [
   "Referral is for cases such as knowingly obtaining or disclosing PHI against the rules. This disclosure was permitted.",
   "Breach reporting to Congress concerns exposed data, and large breaches involve 500 or more records. One permitted disclosure is not a breach.",
   "A civil money penalty requires a violation. The review found that the Privacy Rule allowed what the clinic did.",
   "",
   "Corrective action follows a finding that something needs to change. No rule was broken, and OCR has no reason to make the clinic change software."
  ],
  "c0709b-aa08": [
   "Timeliness concerns when a complaint is filed. The problem in this stem is how much information the clerk sent.",
   "Lack of access means patients cannot get their own PHI. Here an insurer received far more than it asked for.",
   "",
   "Secondary data sources concern extra places where PHI sits and can leak. The complaint category here turns on sending the whole chart when one date was needed.",
   "An exchange agreement is not what is at fault. A visit date could properly be sent for payment, but the whole chart goes well beyond that."
  ],
  "c0709b-aa09": [
   "",
   "Encryption is recommended, but it cannot be promised to stop every attack. A specific and determined attacker may still succeed.",
   "Adding a password is sound practice, yet the two together still do not make theft impossible.",
   "Paper is not always safer, since burglars have broken into offices for individual charts. A well-guarded personal record may well be safer than paper.",
   "A computer break-in may leave no trace at all. Hacking cannot be counted on to reveal itself."
  ],
  "c0709b-aa10": [
   "An impermissible disclosure means PHI was used or shared against the rules. Here the defining events are locked computers and a demand for payment.",
   "A lost device exposes whatever is stored on it. Nothing is reported missing, and every computer is locked with a ransom message.",
   "An autopopulate error fills a field with wrong information. It does not lock computers or demand money.",
   "",
   "A payer-to-payer exchange failure concerns data moving between insurers. It would not produce a demand for payment to restore the system."
  ],
  "c0709b-aa11": [
   "",
   "Improper disposal can expose records, but it was not the leading cause in 2020. Hacking and IT incidents accounted for most large breaches.",
   "Misdirected mail can breach privacy, yet it is far from the largest source of exposed records. Hacking and IT incidents come first.",
   "Unauthorized viewing by staff is a real violation, but on the 2020 figures it is not what exposed most records. Hacking and IT incidents did.",
   "Theft of paper charts affects comparatively limited sets of records. Electronic attacks and IT incidents drove most of the exposure in 2020."
  ],
  "c0709b-aa12": [
   "An attack on 12 clinics at once gives no reason to think small clinics are spared. It shows how one incident can spread across sites.",
   "Paper loss is not ransomware and does not stop work across a shared system. The example concerns one attack reaching many facilities.",
   "",
   "The stem describes a single attack and says nothing about separate payments. Its point is that facility counts can far exceed incident counts.",
   "Ransomware works by locking systems for payment, and selling data is the usual aim of a breach. Nothing here shows a sale, let alone within a day."
  ],
  "c0709b-aa13": [
   "Bank details can be typed as clearly as anything else. The danger is what they are worth to someone who steals the record.",
   "Adding financial details does not take away a patient's right to see the record. It does make a breached record more attractive.",
   "Extra data do not stop a note from being copied. They would travel with every copy and every breach.",
   "",
   "Bank details that have no bearing on care do not lower the level of service billed. The concern is their value to thieves."
  ],
  "c0709b-aa14": [
   "A support group offers peer contact but no graded exposure to flying. Virtual reality can simulate the feared situation itself.",
   "Email journaling is an adjunct for writing between sessions. It cannot recreate a flight for exposure.",
   "",
   "A computer-based assessment gathers facts about the problem. It does not treat the phobia.",
   "Home health monitoring follows a patient at home in place of visits. It provides no exposure to the feared situation."
  ],
  "c0709b-aa15": [
   "A dislike of video calls may affect preference, but it is not a recognized medical hazard of virtual reality. Seizures are, because flicker can provoke them.",
   "Past use of email homework does not bear on the safety of virtual reality. A seizure history does.",
   "A fear of public speaking is another anxiety problem, and virtual reality can simulate many feared situations. It is far less concerning than epilepsy.",
   "",
   "Living far from the clinic affects access, not the safety of the treatment. The serious caution is a history of epileptic seizures."
  ],
  "c0709b-aa16": [
   "",
   "An open chat room is a group setting and not a private channel to the therapist. Email suits daily written homework between sessions.",
   "Virtual reality therapy is used for graded exposure to feared situations. It is not a way to hand in written homework.",
   "A computer-based assessment collects set facts. It is not built for sending daily CBT homework to the therapist.",
   "A second-opinion video consultation brings in outside expertise. The therapist here only needs to receive the patient's daily writing."
  ],
  "c0709b-aa17": [
   "Keeping to email alone leaves out much clinical information and cannot confirm identity well. Email works as a way into fuller care.",
   "",
   "A chat room would move him away from one-to-one psychiatric care. He now feels understood, so the next step is video or an in-person visit.",
   "A questionnaire can gather facts but would lose the rapport that has formed. It does not move him toward fuller care.",
   "Ending contact would discard the opening that email created for a man too ashamed to visit. The aim is to build on it."
  ],
  "c0709b-aa18": [
   "A faster flicker does not make the program more relevant to him, and flicker carries risks such as headache and seizures.",
   "A self-help chat room does not answer the problem of treatment acceptance and adds online risks. Medication with work on real challenges is the better plan.",
   "Stronger scenes will not persuade someone who rejects the method. Another treatment should be offered instead.",
   "",
   "Rejecting one method is not a reason to stop care. Social anxiety can still be treated with medication and practice in real situations."
  ],
  "c0709b-aa19": [
   "Ending the call silently would lose the consultation and hide what staff observed. The consultant needs to hear it.",
   "",
   "Covering the camera would block even more of what the consultant can see. The gap is closed by reporting the observations.",
   "A later chart note comes too late for the consultant to explore the hostility or risk during the interview. Staff should speak up then.",
   "Asking her to stop smiling does not convey the posture that the camera misses. Staff should describe what they see to the consultant."
  ],
  "c0709b-aa20": [
   "Loss of data security concerns others reaching the exchanges. Nothing suggests that his messages were exposed.",
   "A false name is a problem of identity online. The stem concerns skills shown in e-therapy that do not appear at work.",
   "Excess disinhibition would show as impulsive or off-target emotional writing. He handles conflict well online but not in daily life.",
   "Missing credentials is a weakness on the therapist's side. This limit lies in gains not reaching the patient's physical world.",
   ""
  ],
  "c0709b-aa21": [
   "A short credential listing does not suggest that the counselor is a computer program. The doubt is about what training the letters stand for.",
   "The letters after a name say nothing about the ability to use encryption. They raise a question about the counselor's degree.",
   "",
   "An unclear credential does not show predatory intent. Predators are a separate risk, mainly when someone draws a vulnerable person into private messages.",
   "Listing only MS is not shown to break the Privacy Rule, which governs use and disclosure of PHI. The concern is whether the training fits counseling."
  ],
  "c0709b-aa22": [
   "Writing more openly than speaking does not prove a false identity. His emails concern grief, which is the focus of therapy.",
   "Nothing here shows compulsive chat room use. He is writing to his therapist about the problem being treated.",
   "Stopping email would close a route that helps a guarded man express on-topic feeling. It would be a concern if the writing were impulsive or unrelated.",
   "His open emails add to therapy and do not make live sessions useless. Live contact still shows how a person thinks and feels in ways text misses.",
   ""
  ],
  "c0709b-aa23": [
   "Insurance cover has no bearing on a member seeking secret private contact. The urgent issue is her safety from a possible predator.",
   "Cyborg theory is used to discuss blurred lines between man and computer. It does not describe the danger of someone asking for secrecy.",
   "",
   "An incomplete credential listing concerns online therapists. This approach comes from a group member who wants private, hidden contact.",
   "A typing error in a log is a minor record problem. A secret private correspondence is a warning sign of predation."
  ],
  "c0709b-aa24": [
   "No system can honestly be promised to be unhackable. The consent discussion should say that a determined hacker might get in.",
   "Explaining how data are stored, safeguarded and sent is part of consent. Telling him it is not his concern does the opposite.",
   "Consent should cover the limitations and possible complications of online treatment. Claiming there are none is inaccurate.",
   "Video therapy still requires informed consent, kept in writing and electronically.",
   ""
  ],
  "c0709b-aa25": [
   "Patient approval cannot make an examination real. The statement is false and has to come out.",
   "Standard templates often claim work that was not done. Leaving the line in would make the resident's note dishonest.",
   "",
   "Keeping a false finding to support billing puts the clinician at ethical and legal risk. The note must reflect what was done.",
   "Attributing the finding to a scribe does not change the fact that no examination took place. The statement should be removed."
  ],
  "c0709b-aa26": [
   "Referral to a group does not require ending individual therapy. The added duty is to stay aware of what happens in the group.",
   "The therapist does not become the group's legal owner by referring a patient. Staying in contact with the group is what is asked.",
   "Referral carries no duty to pay for the group. It carries a duty to keep some sense of events there.",
   "Online groups do not have to be reported to OCR each year because a patient was referred. The therapist's task is ongoing contact with the group.",
   ""
  ],
  "c0709b-aa27": [
   "A computer questionnaire conveys facts but not how a person thinks and feels, so it is a poor basis for possible detention. Travel is possible, so see him in person.",
   "Giving the patient camera control would change what the assessor sees and does not solve the problem. The review favors avoiding video here.",
   "A recording is still a video assessment and removes live interaction. Where possible the psychiatrist should go in person.",
   "Email loses even more information than video, including voice and appearance. It is less suited to a decision about detention.",
   ""
  ],
  "c0709b-aa28": [
   "",
   "The topic of the exchange can still be carried in text. What cannot be heard is whether the words are joking or angry.",
   "The therapist knows who the patient is here. The missing piece is the vocal cue that would show how the message was meant.",
   "The written words are exactly what arrived. It is the sound of the voice that has gone.",
   "A text message usually carries its date, and that would not reveal mood. Tone and inflection are what is lost."
  ],
  "c0709b-aa29": [
   "Inflection travels over a telephone line, since the voice can be heard. Facial expression is what video would add.",
   "Tone of voice is still available by telephone. The visual cues of the face are missing.",
   "Spoken content is the part the telephone carries most directly. It cannot show the face.",
   "Speech rate can be judged by ear on the telephone. Facial expression cannot.",
   ""
  ],
  "c0709b-aa30": [
   "The Department of Justice receives criminal referrals such as knowing misuse of PHI. It does not decide Medicare payment.",
   "",
   "OCR enforces privacy rules and handles complaints. Reimbursement decisions for Medicare rest with CMS.",
   "A software vendor can supply billing tools but does not decide what Medicare pays for. CMS does.",
   "An RHIO promotes exchange of health information in a region. It has no authority over Medicare reimbursement."
  ],
  "c0709b-bb01": [
   "Typing speed has no clinical value for understanding his alcohol use. The interview should explore what drinking means to him.",
   "The brand of questionnaire does not add to the assessment of this man. His feelings about alcohol still need to be heard.",
   "The computer history already gives detailed and accurate facts about use. Repeating the count spends the interview on what is known.",
   "His reasons for owning a computer are unrelated to the drinking history. The gap lies in how he feels about alcohol.",
   ""
  ],
  "c0709b-bb02": [
   "Gripping the chair and looking terrified show intense engagement, not loss of interest. She is likely reliving an earlier fear.",
   "Silence in the headset is usual and is not a refusal. Her body shows that she is still immersed in the scene.",
   "Saying little during a virtual scene is not an attempt to conceal identity. Patients usually do not talk back while they relive fearful experiences.",
   "",
   "Fear during a virtual flight fits her reaction to the scene and gives no sign of psychosis. It points to reliving an anxiety-provoking experience."
  ],
  "c0709b-bb03": [
   "Online validation means going online to find support for views already held. The stem describes a growing sense of being inside the scene.",
   "Extracorporeal processing is not the term for this experience. The sense of being there is called virtual presence.",
   "Decision support is a health technology tool that assists clinicians as they make choices. It does not describe what a patient feels in a virtual scene.",
   "",
   "Flight simulation is an analogy for how virtual reality therapy may work by testing and repairing a skill. The feeling of being there has its own name, virtual presence."
  ],
  "c0709b-bb04": [
   "A contrast between quiet speech and open posting is no reason to stop. It is something to ask about.",
   "Sharing private life in public posts while being reserved in person is common and does not by itself suggest psychosis.",
   "Being quiet at intake is not lying. Many shy people express far more online than face to face.",
   "",
   "Detailed posting alone does not show loss of control, secrecy or harm. Internet addiction cannot be inferred from it."
  ],
  "c0709b-bb05": [
   "A smart card is a way of holding access to a health record. It has nothing to do with his loss of control over internet use.",
   "Consent to data pooling is a public health and research matter. The clinical priority is to look for an accompanying disorder.",
   "A preference for email therapy does not assess the problem, and online therapy is not adequate when being online is the addiction.",
   "",
   "Skill with virtual reality is irrelevant to hidden, uncontrolled use. Mood and attention disorders should be screened next."
  ],
  "c0709b-bb06": [
   "",
   "More online friends would keep him inside the setting he has fled to. Treatment aims to rebuild life offline.",
   "A public profile under his own name does not restore work, sport or friendships. Real-world activity does.",
   "Faster access at home would make heavy use easier. The goal is to return to activities away from the screen.",
   "More gaming practice adds screen time to an addiction to being online. He needs reinvolvement in real life."
  ],
  "c0709b-bb07": [
   "Online validation means seeking support for views one already holds. She has no special topic and is avoiding thoughts of her marriage.",
   "Preoccupation means thinking about the internet while offline. Her statement is about using it to avoid a problem.",
   "",
   "Concealed use would mean hiding the browsing from others. The stem gives no sign of secrecy.",
   "Failed attempts to cut back would require that she had tried to reduce use. No such attempt is mentioned."
  ],
  "c0709b-bb08": [
   "A cognitive training game adds more screen time and addresses no problem in this man. A simple break from email fits.",
   "There is no disorder and no harm from internet use, so treatment for addiction is not indicated. Fatigue from constant checking calls for breaks.",
   "",
   "Moving all contact to video does not reduce how much time he spends checking messages. Fewer email checks do.",
   "Giving up the internet for good is far more than this situation needs. Regular breaks are enough."
  ],
  "c0709b-bb09": [
   "More and louder warnings would deepen the habit of clicking past them. Support works when it helps without flooding the prescriber.",
   "",
   "Removing all drug safety checks would throw away a real benefit of electronic prescribing. The alerts need to be fewer and more helpful.",
   "Paper copies add work and do not make alerts more relevant. Real-time, positive support is what is needed.",
   "A delay until the next day takes the help away from the moment of prescribing. Decision support should act in real time."
  ],
  "c0709b-bb10": [
   "Email keeps a written copy and does not erase therapy content. The concern is that sensitive material sits alongside routine scheduling.",
   "",
   "HIPAA does not forbid all email contact. It gives psychotherapy notes special protection, which mixed threads make harder to apply.",
   "Using one thread for two purposes does not take away any right to treatment. It affects how well sensitive content can be protected.",
   "A smart card record is a separate system that opens with a card in a reader. An email thread does not become one."
  ],
  "c0709b-bb11": [
   "Posting a genome once and objecting to a clerk seeing bank details shows no loss of control or harm from internet use.",
   "The stem gives no sign that she misunderstands what a genome is. It shows that she guards some data more than others.",
   "Having different privacy priorities is not a sign of incapacity to consent.",
   "",
   "Her anger about the bank details shows that she does care about privacy. She weighs different kinds of data differently."
  ],
  "c0709b-bb12": [
   "",
   "A telehealth grant is funding for services. It is not something placed in a reader to open a record.",
   "A virtual reality program simulates scenes for treatment. It does not control access to a medical record.",
   "A health information exchange moves records between organizations through a network. She describes a card that had to be present in a reader.",
   "A personal genome file holds genetic data. It is not the device that opens a health record when the patient attends."
  ],
  "c0709b-bb13": [
   "Lifetime mood disorder was not singled out as differing between video and in-person SCID interviews. Past-year substance use was.",
   "Past psychotic disorder was not among the exceptions to comparable diagnosis by video. The weak point was recent substance use.",
   "",
   "Lifetime panic disorder was not identified as a problem for video diagnosis. Extra care belongs with past-year substance use.",
   "Current anxiety disorder was not named as an exception. The SCID comparison flagged substance use in the past year."
  ],
  "c0709b-bb14": [
   "",
   "Video psychiatry has been tested in several studies with outcomes similar to in-person care. Saying that none exist is false.",
   "Video does miss some clinical data, such as cues outside the frame. The better argument is that it beats having no expert.",
   "The studies support similar outcomes, not superiority in every case. Claiming video is always better overstates the evidence.",
   "Patients do not always prefer video, and many would rather be seen in person. The case for it here rests on the lack of any alternative."
  ],
  "c0709b-bb15": [
   "Nobody in the prison study preferred video to in-person contact. Acceptance is a different thing from preference.",
   "",
   "Video brought in expertise that was not otherwise available, and most services were still preferred from the on-site team. Dismissing that team is unsupported.",
   "Video was studied with prison inmates and was tolerated. It can be used in that setting.",
   "Disliking video does not mean refusing it, especially when the expert will not come in. Inmates in the study accepted it."
  ],
  "c0709b-bb16": [
   "A computer-generated report delivers feedback by machine, which works less well than a meeting in person.",
   "An email after hours loses tone and facial expression and allows no immediate repair of misunderstanding. Meet face to face.",
   "",
   "An automated text message strips out nearly all the cues that help critical feedback land. In person is better supported.",
   "A posted online score gives a number with no discussion. Evaluative feedback is more effective face to face."
  ],
  "c0709b-bb17": [
   "The evidence is not limited to email. Virtual reality therapy has been compared with standard desensitization, including for fear of flying.",
   "Flying studies have not shown uniform failure. Results on accepted outcome scales have been positive.",
   "Accepted outcome scales have been used to test it. Fear of flying is the leading example.",
   "",
   "Psychosis is only one of the other areas touched by a few studies, with schizophrenia among them. Phobias are the main area studied."
  ],
  "c0709b-bb18": [
   "An early drop in productivity does not mean a steady fall in quality. Quality and safety tend to rise as new habits form.",
   "Only 10 percent of physicians give up and go back to paper, so most users do not return to it.",
   "Physicians who adopt an EMR usually do practice differently after the learning period. The early dip is not the end point.",
   "",
   "The loss of productivity is typically an early dip while the system is learned. A lasting loss of half the patients is not expected."
  ],
  "c0709b-bb19": [
   "Consent for pooled data concerns use of deidentified information for policy and research. It would not explain the hospital course.",
   "A list of covered entities is a privacy law matter. It tells the resident nothing about what happened to this patient.",
   "Insurance status does not describe the clinical course. The notes lack what the clinician observed, concluded and planned.",
   "",
   "A higher service code would serve billing, which is already crowding out clinical meaning. The resident needs observations, assessment and plan."
  ],
  "c0709b-bb20": [
   "Concern about electronic records is not rare and deserves a plain answer. Ignoring it would be a mistake.",
   "Agreeing to the change while voicing worry does not show a wish to leave care.",
   "",
   "Worry about who may see a record is a reasonable concern. It is not by itself a sign of paranoid illness.",
   "He agreed to the change, and saying that it worries him does not withdraw that agreement."
  ]
 },
 "checks": {
  "s0709b-a1": [
   {
    "q": "What is the NHIN, and what is it not?",
    "a": "It supplies **standards and policies** that govern exchange. It is **not a central database** that can be searched for a patient."
   },
   {
    "q": "Why might an electronic record lower malpractice risk?",
    "a": "Entries are **legible and easy to retrieve**, and **prompts** push the writer toward complete, consistent notes."
   },
   {
    "q": "What must you do before signing a note copied forward from the last visit?",
    "a": "**Edit whatever has changed**; a stale note can contribute to **medical negligence**."
   }
  ],
  "s0709b-a2": [
   {
    "q": "Which US office handles HIPAA complaints, and when does it refer a case to the Department of Justice?",
    "a": "The **Office for Civil Rights** of HHS. It refers cases where someone **knowingly obtained or disclosed PHI** against the rules."
   },
   {
    "q": "What is the most frequent alleged HIPAA problem?",
    "a": "**Impermissible use or disclosure** of PHI."
   },
   {
    "q": "How do targeted and mass attacks on records differ in motive?",
    "a": "A targeted attack seeks **facts for an adversarial dispute** about one person. A mass attack on large EHR stores is for **money**."
   }
  ],
  "s0709b-a3": [
   {
    "q": "How does ransomware differ from a data breach?",
    "a": "A breach **exposes or takes data**, losing confidentiality. Ransomware **locks the system** until payment, risking loss of life and revenue."
   },
   {
    "q": "What caused most large US health care breaches, according to HIPAA Journal totals since October 2009?",
    "a": "**Hacking and IT incidents**: **67%** of breaches and **92%** of breached records."
   },
   {
    "q": "What counts as a large health care breach in these figures?",
    "a": "One involving **500 or more records**."
   }
  ],
  "s0709b-a4": [
   {
    "q": "What is usually the key indication for telepsychiatry, and how is email therapy mainly used?",
    "a": "Telepsychiatry is mainly for consultation, driven by **access to consultant expertise**. Email is mainly an **adjunct to therapy**, including written homework."
   },
   {
    "q": "Which situations may contraindicate virtual reality therapy?",
    "a": "**Serious medical illness** and **medicines with significant physiologic or psychological effects**."
   },
   {
    "q": "What risk does screen flicker pose, and at which frequency especially?",
    "a": "Anything from **headache to epileptic seizures**, especially at **8 to 12 Hz**."
   }
  ],
  "s0709b-a5": [
   {
    "q": "When is the emotional loosening of unstructured email useful, and when is it a limitation?",
    "a": "It helps when **defenses must be overcome**. It is a limitation when the feeling is **impulsive or barely related to therapy goals**."
   },
   {
    "q": "Why has computer assessment not replaced the live interview, even though patients disclose facts more readily?",
    "a": "Facts do not show **how a person thinks or feels**."
   },
   {
    "q": "During a video consultation the patient smiles. What should you still do?",
    "a": "**Ask on-site staff about posture and mood**, since the camera can miss hostility, and **ask about suicidal thoughts** before ending."
   }
  ],
  "s0709b-a6": [
   {
    "q": "What warning about security belongs in consent for electronic treatment?",
    "a": "A **determined hacker** with enough time, money and skill can get in, so **complete confidentiality cannot be promised**."
   },
   {
    "q": "A template states that a full mental status examination was done, but it was not. What should you do?",
    "a": "**Remove the line before signing**."
   },
   {
    "q": "What should a therapist do after referring a patient to an online support group?",
    "a": "**Stay in contact with the group**, because groups can change quickly."
   }
  ],
  "s0709b-a7": [
   {
    "q": "What is lost in each of text-based therapy, telephone and telepsychiatry?",
    "a": "Text loses **tone, inflection and vocal social cues**; the telephone loses **facial expressions**; video loses **cues outside the frame**."
   },
   {
    "q": "Who mainly decides whether a practice is acceptable, and who decides whether it is reimbursable?",
    "a": "**Professional associations**, using evidence, judge acceptability. **CMS** decides payment for Medicare and Medicaid, and most commercial insurers follow it."
   },
   {
    "q": "What does Moore's law predict?",
    "a": "The number of microprocessors fitting on a chip **doubles every 2 years**."
   }
  ],
  "s0709b-b1": [
   {
    "q": "What do computer interviews do well and poorly when taking a substance use history?",
    "a": "They draw out **more detailed and accurate facts** but convey **poorly how the patient feels** about the substance."
   },
   {
    "q": "What is virtual presence, and how does it change with time?",
    "a": "The **sense of being there** in the virtual scene. It **grows with time**, while the sense of the real world partly fades."
   },
   {
    "q": "Which safety steps suit a patient who may relive fear silently in a headset?",
    "a": "Agree on a **stop signal** beforehand and **review the experience** afterward."
   }
  ],
  "s0709b-b2": [
   {
    "q": "Apart from hours online, what signs point to problematic internet use?",
    "a": "**Loss of control**, **secrecy** and **damage to relationships**, or use as an escape."
   },
   {
    "q": "Which disorders should you screen for in a patient with internet addiction?",
    "a": "**Major depressive disorder**, **ADHD**, **persistent depressive disorder** (dysthymia) and **social anxiety disorder**."
   },
   {
    "q": "Is online therapy enough when being online is itself the addiction?",
    "a": "**No**. Recovery needs **reinvolvement in the real world**."
   }
  ],
  "s0709b-b3": [
   {
    "q": "Are electronic media a new form of therapy?",
    "a": "**No**. They are a **different way to deliver existing therapies**, some of which suit them better than others."
   },
   {
    "q": "Where do HIT proponents and privacy advocates disagree?",
    "a": "Proponents hold that **some privacy must be yielded for the common good**. Advocates want **affirmative consent for every piece of shared data**."
   },
   {
    "q": "When can clinical decision support fail?",
    "a": "When it turns into a **stream of excessive warnings** instead of real-time, positive help."
   }
  ],
  "s0709b-b4": [
   {
    "q": "In the study of 53 Native American veterans, where did video diagnosis with the SCID differ from in-person diagnosis?",
    "a": "For **past-year substance use**, and for abuse and dependence combined; otherwise it was comparable."
   },
   {
    "q": "At a site with no psychiatrist, what should telepsychiatry be compared with?",
    "a": "With **no service or inexpert service**, not with an ideal face-to-face visit."
   },
   {
    "q": "What did a 2023 meta-analysis find about therapist-supported internet CBT in adults?",
    "a": "Across **31 randomized trials** and 16 conditions, average effects were **about the same** as face-to-face CBT. This does not extend to unguided apps."
   }
  ],
  "s0709b-b5": [
   {
    "q": "How does VR therapy compare with standard desensitization for phobias?",
    "a": "It **compares well**, notably for **fear of flying**, but no study shows it is **superior**."
   },
   {
    "q": "What usually happens to productivity when physicians adopt an EMR?",
    "a": "It **dips early** while they learn; later paperwork and wasted communication time fall. Only **10 percent** return to paper."
   },
   {
    "q": "How much documentation do critics report for each hour spent with patients?",
    "a": "About **one hour**."
   }
  ]
 },
 "visuals": [
  {
   "sec": "s0709b-a7",
   "block": {
    "type": "heatmap",
    "title": "How much each medium carries",
    "cols": [
     "Words",
     "Tone of voice",
     "Facial expression",
     "Posture"
    ],
    "rows": [
     {
      "label": "Text-based e-therapy",
      "v": [
       3,
       0,
       0,
       0
      ]
     },
     {
      "label": "Telephone",
      "v": [
       3,
       3,
       0,
       0
      ]
     },
     {
      "label": "Telepsychiatry, one camera",
      "v": [
       3,
       3,
       3,
       1
      ]
     },
     {
      "label": "Several cameras and observers",
      "v": [
       3,
       3,
       3,
       2
      ]
     },
     {
      "label": "In person",
      "v": [
       3,
       3,
       3,
       3
      ]
     }
    ],
    "legend": [
     "Lost",
     "Often missed",
     "Mostly carried",
     "Carried"
    ],
    "note": "A teaching summary of what each medium loses, not measured values."
   }
  }
 ]
});
