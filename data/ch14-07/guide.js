/* Entry 14.7: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch14-07", "guide", {
  "intro": "Many anxious patients need no medicine, yet anxiety disorders are often missed and undertreated. Learn how to assess, choose and monitor treatment, then compare the drug classes: SSRIs and SNRIs first, older and newer drugs after them. The second half matches treatment to each anxiety disorder, including anxiety in children and adolescents.",
  "objectives": [
    "Decide which anxious patients need treatment, and plan it using illness, patient and medication factors.",
    "Start, titrate, judge and stop an SSRI or SNRI safely, and manage sexual and discontinuation effects.",
    "Compare TCAs, MAOIs, RIMAs and the newer antidepressants by mechanism, place in treatment and main risks.",
    "Select a benzodiazepine by role, half-life and liver function, and name the patients who should usually avoid one.",
    "Grade the main drug classes for social anxiety disorder, generalized anxiety disorder and panic disorder.",
    "Work through nonresponse step by step before adding an augmenting drug.",
    "Explain the boxed warning on suicidal thoughts and behavior, and weigh treatment for an anxious young person."
  ],
  "parts": [
    {
      "title": "Principles, Drug Classes and Resistant Anxiety",
      "sections": [
        {
          "id": "s1407-a1",
          "title": "Who Needs Treatment and How to Plan It",
          "blocks": [
            {
              "type": "p",
              "text": "Anxiety disorders carry a heavy burden for the patient and for society. Even so, **not every anxious patient needs a somatic treatment**. Many have symptoms that are **transient and subsyndromal**, and these can settle without a drug."
            },
            {
              "type": "h",
              "text": "Overdiagnosis or underdiagnosis?"
            },
            {
              "type": "p",
              "text": "Some critics worry about **medicalization**: turning ordinary worry or shyness into an illness and then prescribing for it. Studies show the opposite problem is larger. Overdiagnosis is fairly low, while anxiety disorders are often **missed and left untreated**, above all in **primary care**."
            },
            {
              "type": "list",
              "title": "Why anxiety is missed or poorly treated",
              "items": [
                "People do not realize that their symptoms matter, and **stigma** keeps them from psychiatric help.",
                "Patients tend to bring **physical complaints** rather than psychological ones.",
                "They hold back when it comes to emotional symptoms.",
                "Clinicians **do not ask** about psychological problems."
              ]
            },
            {
              "type": "defs",
              "title": "Detection in primary care",
              "items": [
                [
                  "Detection rate",
                  "For anxiety and depression, estimated at **less than half** of cases."
                ],
                [
                  "Right care once detected",
                  "Only **a quarter** of detected patients get suitable evidence-based care."
                ],
                [
                  "What raises detection",
                  "**More severe symptoms** and **repeated visits**."
                ],
                [
                  "GAD-7",
                  "The **Generalized Anxiety Disorder Scale**, a questionnaire validated for **primary care**. Systematic screening with tools like this improves diagnosis and care."
                ],
                [
                  "Groups to teach clinicians about",
                  "People with **chronic physical illness** and people with **adverse social determinants** of health are more vulnerable."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Where most patients can be treated",
              "text": "Once the disorder is found and named correctly, **primary care** can manage most patients well. The weak link is detection."
            },
            {
              "type": "h",
              "text": "Assess first"
            },
            {
              "type": "table",
              "caption": "Key principles of drug treatment for anxiety disorders (see Table 14.7-1)",
              "head": [
                "Stage",
                "What to do"
              ],
              "rows": [
                [
                  "Diagnostic assessment",
                  "Fix the **primary diagnosis** using standard criteria. Look for medical and psychiatric **comorbidity**, including medicines in use. Record the part played by life stressors. Rate **baseline** severity and frequency. Examine the patient and send laboratory tests."
                ],
                [
                  "Psychoeducation",
                  "Explain the illness, the treatment and the likely side effects."
                ],
                [
                  "Choosing the drug",
                  "Weigh the **evidence**, family history, **past response**, interactions, cost and access."
                ],
                [
                  "Monitoring",
                  "Track progress with **validated tools**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Teach about side effects before the first dose",
              "text": "Anxious patients are **more prone to adverse events**. Many also doubt that medicine will work, especially those with **somatic symptoms**, and this doubt leads to **poor adherence**."
            },
            {
              "type": "h",
              "text": "Choose the treatment"
            },
            {
              "type": "p",
              "text": "After assessment, start with **medication**, a psychotherapy with **research support** (cognitive-behavioral therapy, **CBT**, is one), or both. Add psychoeducation and regular monitoring to whichever is chosen."
            },
            {
              "type": "table",
              "caption": "Factors that shape the choice of treatment (see Figure 14.7-1)",
              "head": [
                "Illness",
                "Patient",
                "Medication"
              ],
              "rows": [
                [
                  "Medical and psychiatric comorbidity",
                  "**Preference**",
                  "**Past and family history** of response"
                ],
                [
                  "How severe and how frequent symptoms are",
                  "**Insight** and adherence",
                  "Other medicines and **interactions**"
                ],
                [
                  "**Duration** of illness",
                  "**Psychological-mindedness**",
                  "**Access and cost**"
                ],
                [
                  "**Situation-specific** or generalized symptoms",
                  "",
                  ""
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Drugs, therapy or both",
              "text": "In the **acute phase**, medication and psychological therapy give **similar benefit**. Good **long-term comparisons** are scarce. It seems natural that combining them would be better, but the evidence is **inconclusive** because **long-term data are lacking**."
            }
          ]
        },
        {
          "id": "s1407-a2",
          "title": "SSRIs and SNRIs: Starting, Dosing and Agents",
          "blocks": [
            {
              "type": "p",
              "text": "Drug options include antidepressants, benzodiazepines, anticonvulsants, antipsychotics and a few others. Efficacy and tolerability differ **between classes and within a class**. So do the amount of relief and the point in the illness when benefit peaks."
            },
            {
              "type": "table",
              "caption": "Antidepressants by line of treatment",
              "head": [
                "Line",
                "Classes"
              ],
              "rows": [
                [
                  "First line",
                  "**SSRIs** (selective serotonin reuptake inhibitors) and **SNRIs** (serotonin-norepinephrine reuptake inhibitors)"
                ],
                [
                  "Second line, for chosen subgroups",
                  "Several **novel agents**, tricyclics (**TCAs**), the irreversible monoamine oxidase inhibitors (**MAOIs**), and the reversible MAO-A inhibitors (**RIMAs**)"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "First antidepressant",
              "text": "Most guidelines start with an **SSRI or venlafaxine**. SSRIs work across a broad range of anxiety disorders and are often the very first drug tried."
            },
            {
              "type": "defs",
              "title": "Members of each class",
              "items": [
                [
                  "SSRIs",
                  "**Fluoxetine, sertraline, paroxetine, fluvoxamine, citalopram, escitalopram**."
                ],
                [
                  "SNRIs",
                  "**Venlafaxine, desvenlafaxine, duloxetine, levomilnacipran**. Milnacipran belongs here too and is described with the newer agents."
                ]
              ]
            },
            {
              "type": "steps",
              "title": "A treatment course with an SSRI or SNRI",
              "items": [
                [
                  "Start low",
                  "A low dose limits the early **anxiogenic effect**, and in nearly all patients this passes quickly."
                ],
                [
                  "Go slow",
                  "Raise the dose gradually to the optimal range."
                ],
                [
                  "Look for early change",
                  "Some response may show at **2 to 4 weeks**."
                ],
                [
                  "Give a full trial",
                  "At a **therapeutic dose**, allow up to **8 to 12 weeks** before judging efficacy."
                ],
                [
                  "Be patient with slow responders",
                  "Response and remission can take as long as **6 months** in some patients."
                ],
                [
                  "Aim for remission",
                  "Partial responders with residual symptoms stay impaired and are **more likely to relapse**."
                ],
                [
                  "Plan the ending",
                  "Relapse after stopping is not uncommon, even from full remission, so long-term use is common. **Gradual tapering** and added **CBT** may lower the risk."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Why these replaced older drugs",
              "text": "SSRIs and SNRIs win over TCAs and MAOIs on **tolerability** and on their **low likelihood of abuse and overdose**."
            },
            {
              "type": "h",
              "text": "Comparing the SNRIs"
            },
            {
              "type": "table",
              "caption": "SNRIs in anxiety disorders",
              "head": [
                "Drug",
                "What sets it apart",
                "Cautions and evidence"
              ],
              "rows": [
                [
                  "Venlafaxine",
                  "Its extended-release form is the **most prescribed SNRI worldwide**. Below **150 mg** it is said to act mainly on **serotonin**, so higher doses are needed for dual action.",
                  "**Dry mouth, sweating, constipation**; also headache, insomnia, diarrhea and sexual problems. Most get worse as the dose rises. Dose-related **hypertension** affects fewer than 5%."
                ],
                [
                  "Duloxetine",
                  "Efficacy and tolerability like venlafaxine, including discontinuation symptoms.",
                  "Not recommended in **liver dysfunction**."
                ],
                [
                  "Desvenlafaxine",
                  "The **major metabolite of venlafaxine**. Thought to give **dual inhibition even at lower doses**.",
                  "Studied mainly in major depression. Use in generalized anxiety, social anxiety and panic disorder is **off-label**. Tolerability reports so far compare well with venlafaxine."
                ],
                [
                  "Levomilnacipran",
                  "Said to have the **highest share of norepinephrine** reuptake inhibition, relative to serotonin, of all SNRIs.",
                  "Mild **nausea, sweating, agitation**. Monitor **blood pressure**. No published evidence in pure anxiety; people with anxiety **plus depression** are known to benefit."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Check blood pressure",
              "text": "Measure blood pressure routinely at the top of the venlafaxine range, for example **225 mg or higher**. Watch for a rise after starting levomilnacipran as well."
            }
          ]
        },
        {
          "id": "s1407-a3",
          "title": "SSRI and SNRI Safety: Side Effects, Stopping and Suicidality",
          "blocks": [
            {
              "type": "p",
              "text": "These drugs are usually well tolerated. Many early side effects **fade with continued use**. If they last beyond **a few weeks**, switch the drug, or lower the dose and add an augmenting agent."
            },
            {
              "type": "table",
              "caption": "Adverse effects of SSRIs, with most also relevant to SNRIs",
              "head": [
                "Group",
                "Effects"
              ],
              "rows": [
                [
                  "Early and common",
                  "Nervousness, **insomnia**, gastrointestinal upset, agitation, tremor, headache, dizziness"
                ],
                [
                  "Rare but dangerous",
                  "**Seizures** and **induction of mania**"
                ],
                [
                  "Uncommon and serious, linked to long-term SSRI use",
                  "Serotonin syndrome and neuroleptic malignant syndrome"
                ],
                [
                  "Reported in a small subgroup",
                  "**Hyponatremia**, **osteoporosis**, agranulocytosis, and broken bones in older adults"
                ],
                [
                  "Bleeding",
                  "**Gastrointestinal bleeding**, particularly with **NSAIDs**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "SSRI plus NSAID",
              "text": "Ask about painkillers. The pairing of an SSRI with an **NSAID** raises the risk of **gastrointestinal bleeding**, a well-documented serious harm."
            },
            {
              "type": "h",
              "text": "Sexual dysfunction"
            },
            {
              "type": "p",
              "text": "Desire, arousal, erection, ejaculation and orgasm can all be affected. Rates vary somewhat among SSRIs, are **slightly lower with SNRIs**, and differ widely between antidepressant classes."
            },
            {
              "type": "table",
              "caption": "How often common anxiety drugs cause sexual dysfunction (see Table 14.7-2)",
              "head": [
                "Frequency",
                "Drugs"
              ],
              "rows": [
                [
                  "Under 10%",
                  "**Moclobemide, agomelatine, buspirone, mirtazapine**; also desvenlafaxine (an SNRI) and reboxetine"
                ],
                [
                  "10% to 30%",
                  "**Citalopram, escitalopram**, duloxetine, levomilnacipran, **venlafaxine**, quetiapine, pregabalin"
                ],
                [
                  "Over 30%",
                  "**Fluoxetine, fluvoxamine, paroxetine, sertraline**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Do not wait for it to pass",
              "text": "**Tolerance rarely develops** to SSRI sexual side effects. Options are to **switch class**, **lower the dose**, or add **sildenafil** or a similar drug. Agents less likely to cause the problem are **bupropion, mirtazapine, agomelatine and moclobemide**; the last two are not sold in the United States."
            },
            {
              "type": "h",
              "text": "Discontinuation syndrome"
            },
            {
              "type": "p",
              "text": "Stopping an SSRI or SNRI suddenly can bring on symptoms, typically **2 to 4 days** after the last dose. Look for more anxiety, irritability, tearfulness, dizziness, lightheadedness, malaise, poor sleep and poor concentration. Any drug in either class can do this, but **short half-life** agents such as **paroxetine and venlafaxine** do it more often."
            },
            {
              "type": "steps",
              "title": "Stopping safely",
              "items": [
                [
                  "Supervise",
                  "The patient stops only under a physician's care."
                ],
                [
                  "Taper",
                  "Reduce the dose gradually."
                ],
                [
                  "If symptoms appear",
                  "**Raise the dose** until they stop."
                ],
                [
                  "Restart the taper",
                  "Go down again at a **slower rate**."
                ],
                [
                  "Alternative",
                  "Use **fluoxetine** as a bridge, because its plasma half-life is **long**."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Suicidality and the black box warning"
            },
            {
              "type": "defs",
              "items": [
                [
                  "FDA warning",
                  "A **black box warning** covers **all antidepressants**. It concerns suicidality in the first few months of treatment and urges caution in **children and young adults** (see the update)."
                ],
                [
                  "Age 24 and above",
                  "Later reviews found **no clear evidence** of higher short-term risk. In adults and older people the drugs may even be somewhat **protective**."
                ],
                [
                  "Children and young adults",
                  "With newer antidepressants, suicidal **thoughts and behaviors** rise **1.5- to 2-fold** in meta-analyses, but **no rise in completed suicides**. The absolute increase is **very small**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Should young people still be treated?",
              "text": "Yes. Absolute risk is low, and anxiety disorders begin at this age and do real harm. Drug treatment is **warranted**, above all when the illness is **severe**. The boxed warning asks for **close observation**; it is not a ban (see the update)."
            },
            {
              "type": "update",
              "year": 2026,
              "title": "The boxed warning in exact terms",
              "text": "The US boxed warning concerns suicidal **thoughts and behavior**, covers **every antidepressant**, not only SSRIs, and applies to **children, adolescents and young adults**. It asks for close observation at the start and at dose changes. It does not say to withhold treatment from a young person who needs it.",
              "source": "Nardil prescribing information (Pfizer)"
            }
          ]
        },
        {
          "id": "s1407-a4",
          "title": "TCAs, MAOIs and RIMAs",
          "blocks": [
            {
              "type": "p",
              "text": "These older classes work, but their risks have moved them behind SSRIs and SNRIs."
            },
            {
              "type": "h",
              "text": "Tricyclic and heterocyclic antidepressants"
            },
            {
              "type": "p",
              "text": "TCAs were the **first proven drugs** for anxiety disorders. Those used are **desipramine, nortriptyline, clomipramine, amitriptyline and doxepin**. They block the reuptake of several monoamines, including **norepinephrine and serotonin**."
            },
            {
              "type": "table",
              "caption": "TCA effects and what follows from them",
              "head": [
                "Issue",
                "Details"
              ],
              "rows": [
                [
                  "Extra receptor blockade",
                  "**Histaminic, cholinergic and alpha-1 adrenergic** receptors"
                ],
                [
                  "Resulting side effects",
                  "Sedation, **hypotension**, weight gain, constipation, dry mouth, blurred vision"
                ],
                [
                  "Early **jitteriness**",
                  "Seen in some patients. Prevent it with a **low starting dose** and slow increases."
                ],
                [
                  "Serious risks",
                  "Lower **seizure threshold**, and **cardiotoxicity**, specifically in overdose"
                ],
                [
                  "Other drawbacks",
                  "Drug interactions and a discontinuation syndrome. Suggested to be **less effective** than SSRIs and SNRIs in anxiety."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Think about overdose",
              "text": "A TCA taken in excess can damage the **heart**. This is a major reason to favor an SSRI or SNRI."
            },
            {
              "type": "h",
              "text": "Monoamine oxidase inhibitors"
            },
            {
              "type": "p",
              "text": "**Phenelzine and tranylcypromine** are the two MAOIs most used in North America. They are effective, but equally effective and much safer SSRIs and SNRIs have pushed them to **second line**. Phenelzine has well-documented benefit in **social anxiety disorder and panic disorder**."
            },
            {
              "type": "steps",
              "title": "From enzyme block to hypertensive crisis",
              "items": [
                [
                  "Irreversible block",
                  "The drug permanently inactivates both **MAO-A and MAO-B**."
                ],
                [
                  "Monoamines rise",
                  "Serotonin, norepinephrine and dopamine increase in the synaptic cleft."
                ],
                [
                  "Tyramine is not cleared",
                  "The enzyme normally breaks down this dietary monoamine too."
                ],
                [
                  "Tyramine-rich food is eaten",
                  "A **hypertensive crisis** can follow. It is rare."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The two-week rules for MAOIs",
              "text": "Allow at least **2 weeks of washout** after an MAOI before starting a drug from another antidepressant class **or a second MAOI**. Keep to the **low-tyramine diet** throughout treatment, then for **2 more weeks** after stopping."
            },
            {
              "type": "p",
              "text": "Milder and more frequent MAOI effects are **postural hypotension, insomnia and weight gain**. As with TCAs, watch closely for interactions and overdose."
            },
            {
              "type": "h",
              "text": "Reversible inhibitors of MAO-A"
            },
            {
              "type": "p",
              "text": "No RIMA is available in the United States. **Moclobemide** is sold in **Canada** and several other countries. Randomized trials show that it reduces depression and several anxiety disorders, **social anxiety disorder in particular**."
            },
            {
              "type": "table",
              "caption": "MAOI compared with RIMA",
              "head": [
                "Feature",
                "MAOI",
                "RIMA"
              ],
              "rows": [
                [
                  "Examples",
                  "Phenelzine, tranylcypromine",
                  "**Moclobemide**"
                ],
                [
                  "Enzyme action",
                  "**Irreversible**, MAO-A and MAO-B",
                  "**Reversible**, MAO-A"
                ],
                [
                  "Diet",
                  "Low-tyramine diet needed",
                  "**Less strict**, but still advised at **higher doses**"
                ],
                [
                  "Efficacy",
                  "Effective",
                  "May be **less effective** than MAOIs, on anecdotal reports"
                ],
                [
                  "Common effects",
                  "Postural hypotension, insomnia, weight gain",
                  "Insomnia, dizziness, agitation, dry mouth; mostly **transient**"
                ],
                [
                  "Watch for",
                  "Tyramine reaction, interactions, overdose",
                  "**Tolerance** in some patients, with rising dose needs; close monitoring in **hypertension**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A place for moclobemide",
              "text": "Where it is sold, a RIMA is an alternative for a patient with **social anxiety disorder** who had significant side effects on an SSRI or SNRI."
            }
          ]
        },
        {
          "id": "s1407-a5",
          "title": "Newer Antidepressants",
          "blocks": [
            {
              "type": "p",
              "text": "Several newer drugs are used second line or as add-ons. For most, evidence in anxiety disorders is **limited or preliminary**. Know each one by its mechanism, its best use and its main drawback."
            },
            {
              "type": "table",
              "caption": "Newer antidepressants in anxiety",
              "wide": true,
              "head": [
                "Drug",
                "Mechanism",
                "Evidence and use in anxiety",
                "Side effects and notes"
              ],
              "rows": [
                [
                  "Mirtazapine",
                  "Noradrenergic and specific serotonergic antidepressant (**NaSSA**)",
                  "Not studied extensively. Claimed to help **panic disorder**, generalized anxiety disorder (**GAD**) and anxiety in **older adults**.",
                  "**Sedation**, dry mouth and dizziness, mostly early and brief. **More appetite and weight gain**. Few sexual effects."
                ],
                [
                  "Bupropion",
                  "**Norepinephrine-dopamine** reuptake inhibitor",
                  "Seldom first line. Used as an **add-on** for residual symptoms and **sexual dysfunction**.",
                  "Clinical impression that it can cause **agitation** and worsen anxiety, at least early on."
                ],
                [
                  "Vortioxetine",
                  "**Multimodal** serotonin drug: **5-HT1A agonist**, 5-HT1B partial agonist, antagonist at **5-HT1D, 5-HT3 and 5-HT7** (see the update)",
                  "Few trials, mostly in **GAD**, with preliminary results. Anxiety fell in patients with major depression.",
                  "Its receptor profile suggests benefit in anxiety."
                ],
                [
                  "Agomelatine",
                  "Agonist at melatonin **MT1 and MT2**; antagonist at **5-HT2C**",
                  "Preliminary overall, but promising for **treating and preventing GAD**.",
                  "Mild gut symptoms and **fatigue**. Check **liver function** early. Not sold in the United States."
                ],
                [
                  "Vilazodone",
                  "Serotonin reuptake inhibitor plus **5-HT1A partial agonist**",
                  "Approved for **depression**. At a flexible **20 to 40 mg/day** it beat placebo in a **GAD** trial.",
                  "More studies needed, including on long-term effects."
                ],
                [
                  "Milnacipran",
                  "**SNRI**",
                  "Two small **open trials** suggest use in GAD and panic disorder. **Controlled trials** are needed.",
                  "Sold in several countries; not currently approved in North America."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Match the drug to its receptors",
              "text": "**MT1/MT2 agonist and 5-HT2C antagonist** is agomelatine. **Reuptake inhibition plus 5-HT1A partial agonism** is vilazodone. **Norepinephrine and dopamine reuptake inhibition** is bupropion. **NaSSA** is mirtazapine."
            },
            {
              "type": "h",
              "text": "Using side effects to choose"
            },
            {
              "type": "list",
              "title": "Match the drug to the patient",
              "items": [
                "**Poor sleep:** mirtazapine is a useful add-on because it helps sleep.",
                "**Sexual side effects on an SSRI:** bupropion can be added. Mirtazapine and agomelatine also carry a low risk.",
                "**Worried about weight:** agomelatine has a low risk of weight gain. Mirtazapine is a poor fit.",
                "**Previous trouble stopping drugs:** agomelatine **does not cause discontinuation symptoms**."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Mirtazapine cuts both ways",
              "text": "**Sedation and appetite** can help a thin patient who cannot sleep. The same effects are a burden for someone who already struggles with weight."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Two drugs to start with care",
              "text": "**Bupropion** may stir up agitation in the first phase of treatment. **Agomelatine** calls for regular **liver function** tests early on."
            },
            {
              "type": "h",
              "text": "How strong is the evidence?"
            },
            {
              "type": "p",
              "text": "Milnacipran has only small **open trials**, which need **controlled trials** to confirm them. Vilazodone did better than **placebo** in one GAD trial, yet more studies are needed to settle its role and its long-term effects. Vortioxetine eased anxiety symptoms **within major depression**. That hints at a use in anxiety disorders, but the GAD results are still preliminary."
            },
            {
              "type": "update",
              "year": 2013,
              "title": "Correction: vortioxetine's receptors",
              "text": "Vortioxetine blocks the **serotonin transporter**. It is an **agonist at 5-HT1A**, a **partial agonist at 5-HT1B** and an **antagonist at 5-HT3, 5-HT1D and 5-HT7**. It is approved for depression, not for an anxiety disorder.",
              "source": "FDA pharmacology review of vortioxetine (2013)"
            }
          ]
        },
        {
          "id": "s1407-a6",
          "title": "Benzodiazepines",
          "blocks": [
            {
              "type": "p",
              "text": "Benzodiazepines (BZDs) have treated anxiety for several decades. They **enhance GABA transmission**, specifically in the **fear circuits** run by the **amygdala**. Besides calming anxiety they are **sedative, anticonvulsant and muscle relaxant**."
            },
            {
              "type": "h",
              "text": "Metabolism and half-life"
            },
            {
              "type": "table",
              "caption": "Two ways the liver handles benzodiazepines",
              "head": [
                "Route",
                "Drugs",
                "Clinical meaning"
              ],
              "rows": [
                [
                  "**CYP-mediated oxidation**",
                  "Most BZDs, for example **clonazepam**",
                  "Less suitable when the liver is impaired"
                ],
                [
                  "**Conjugation**",
                  "**Lorazepam, oxazepam, temazepam**",
                  "**Preferred in liver impairment**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Liver disease and benzodiazepines",
              "text": "Choose **lorazepam, oxazepam or temazepam**. They are cleared by **conjugation**, not by oxidation."
            },
            {
              "type": "table",
              "caption": "Half-life and pattern of use",
              "head": [
                "Half-life",
                "Examples",
                "Usual role"
              ],
              "rows": [
                [
                  "Short or intermediate",
                  "**Alprazolam, lorazepam**",
                  "The most common choice for **as-needed** use; also taken regularly"
                ],
                [
                  "Long",
                  "**Clonazepam**",
                  "Often preferred for **regular** use"
                ]
              ]
            },
            {
              "type": "h",
              "text": "When to use them"
            },
            {
              "type": "list",
              "title": "Roles in practice",
              "items": [
                "**Bridge:** given for about **3 to 4 weeks** while an antidepressant is started. They cover a slow or partial response and ease early **insomnia or jitteriness**.",
                "**Add-on:** when an antidepressant helps but not enough.",
                "**As needed:** for **occasional panic attacks** or **performance anxiety**.",
                "**Monotherapy:** is reasonable if other treatments **failed or were not tolerated** and the anxiety is **persistent, severe and disabling**."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Prevent panic, do not chase it",
              "text": "As-needed dosing is discouraged when panic attacks are **frequent**. **Regular medication** that prevents attacks is better than trying to stop one that has already begun."
            },
            {
              "type": "h",
              "text": "Benefits and harms"
            },
            {
              "type": "table",
              "caption": "Weighing a benzodiazepine",
              "head": [
                "In favor",
                "Against or needing care"
              ],
              "rows": [
                [
                  "**Rapid onset**",
                  "Mild **dizziness and sedation**, which ease with time or a lower dose"
                ],
                [
                  "Effective, **even in chronic use**",
                  "Possible **abuse**, and **tolerance** to the therapeutic effect (see the update for the boxed warning)"
                ],
                [
                  "Well tolerated under medical supervision",
                  "**Alcohol** strengthens the effects and should be avoided"
                ],
                [
                  "Some patients stay well for **many years** with no sign of tolerance or abuse",
                  "Driving and heavy machinery are risky, mainly **at the start and after a dose increase**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Past alcohol or substance abuse",
              "text": "Best avoided in this group unless there is a **compelling reason**, such as **nonresponse to other agents**. If one is used, a **psychiatrist** should supervise."
            },
            {
              "type": "steps",
              "title": "A safe start",
              "items": [
                [
                  "Ask",
                  "Check for past alcohol or substance abuse and for liver disease."
                ],
                [
                  "Define the role",
                  "Decide whether it is a bridge, an add-on, as-needed relief or the sole treatment."
                ],
                [
                  "Pick by half-life and route",
                  "Long-acting for regular use; a **conjugated** drug if the liver is impaired."
                ],
                [
                  "Warn",
                  "No alcohol. Take care with driving and machines."
                ],
                [
                  "Review",
                  "If sedation or dizziness persists, **lower the dose**."
                ]
              ]
            },
            {
              "type": "update",
              "year": 2025,
              "title": "Benzodiazepines: boxed warning and tapering",
              "text": "On **September 23, 2020** the US FDA required an updated **boxed warning** on **all benzodiazepines**: **abuse, misuse, addiction, physical dependence and withdrawal reactions**, even at prescribed doses. Combining them with **opioids** or alcohol can be fatal. Assess the risk before prescribing and during treatment. The **2025 joint guideline** of ten US societies, led by the American Society of Addiction Medicine, says to review the need **at least every 3 months**, to **taper** rather than stop in anyone likely to be dependent, to start with cuts of **5 to 10 percent every 2 to 4 weeks**, and not to exceed **25 percent every 2 weeks**. A full taper can take months or longer. CBT alongside helps.",
              "source": "FDA, benzodiazepine boxed warning updated (September 23, 2020); Joint Clinical Practice Guideline on Benzodiazepine Tapering (2025)"
            }
          ]
        },
        {
          "id": "s1407-a7",
          "title": "Anticonvulsants, Antipsychotics and Other Agents",
          "blocks": [
            {
              "type": "h",
              "text": "Anticonvulsants"
            },
            {
              "type": "p",
              "text": "Support for antiepileptic drugs in anxiety is still **mostly anecdotal**. **Pregabalin** is the exception. This structural **analog of GABA** has good-quality randomized trials behind it, both **alone and as an add-on**, for acute treatment and for prevention. Controlled studies support it particularly in **social anxiety disorder, GAD and panic disorder**. Its grade as a single drug in panic disorder is still \"too little evidence\" (Table 14.7-3)."
            },
            {
              "type": "defs",
              "title": "Pregabalin at a glance",
              "items": [
                [
                  "Best fit",
                  "Comorbid **pain** or prominent **insomnia**."
                ],
                [
                  "Side effects",
                  "**Dizziness and drowsiness** are common. A minority **gain weight**."
                ],
                [
                  "Liver disease",
                  "**Safe** to use."
                ],
                [
                  "Kidney disease",
                  "Best avoided in renal impairment."
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Gabapentin, levetiracetam, topiramate, tiagabine and lamotrigine** are sometimes added to an antidepressant in refractory cases, judged **case by case**. For most of them, trial evidence is **lacking or inconclusive**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Choosing a drug when the liver is impaired",
              "text": "**Pregabalin** can be used safely. **Duloxetine** is not recommended. If a benzodiazepine is needed, pick a **conjugated** one: lorazepam, oxazepam or temazepam."
            },
            {
              "type": "h",
              "text": "Antipsychotics"
            },
            {
              "type": "p",
              "text": "**Typical** antipsychotics have little place here because of **tardive dyskinesia** and **extrapyramidal symptoms**. The **atypical** group includes quetiapine, olanzapine, aripiprazole, risperidone, lurasidone and ziprasidone. Their effect is mostly mediated by the serotonin system, and they cause **fewer extrapyramidal problems**."
            },
            {
              "type": "p",
              "text": "Several atypicals work as add-ons in depression. In anxiety the evidence is **weaker**, with the possible exception of **quetiapine**, shown to be effective in **GAD**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "The price of atypicals",
              "text": "**Weight gain and metabolic syndrome** limit their use."
            },
            {
              "type": "h",
              "text": "Beta-blockers, buspirone and hydroxyzine"
            },
            {
              "type": "table",
              "caption": "Three other antianxiety options",
              "wide": true,
              "head": [
                "Drug",
                "Main use",
                "How it is used",
                "Side effects and limits"
              ],
              "rows": [
                [
                  "Beta-blockers (**propranolol, atenolol**)",
                  "**Performance anxiety**, as needed",
                  "Propranolol usually **20 to 40 mg**; atenolol **25 to 50 mg**",
                  "Occasional **dizziness, vertigo, poor sleep**. Not for **asthma** or certain **heart** diseases. Care in **diabetes**, because warning signs of low blood sugar can be masked."
                ],
                [
                  "**Buspirone**, an **azapirone**",
                  "Chronic anxiety, mainly **GAD**",
                  "**20 to 60 mg** in **two or three divided doses**",
                  "**Slow onset**, with a time course like that of antidepressants"
                ],
                [
                  "**Hydroxyzine**, an **antihistamine**",
                  "GAD, on preliminary evidence; short- or long-term symptoms",
                  "First relief in **15 to 20 minutes**; optimal effect can take several weeks",
                  "**Dry mouth, sedation, tremor**. **Tolerance** to the calming effect may come quickly."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Beta-blockers stop adrenaline and noradrenaline from acting in the **periphery**, so they reduce **tachycardia and tremor**. One suggested way to find the dose is to aim for a heart rate **10 beats/minute** lower and ask the patient how the performance felt."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Papers and practice differ",
              "text": "Published studies describe a **marked** drop in somatic anxiety with beta-blockers. Clinical impression suggests a **more modest** effect."
            },
            {
              "type": "p",
              "text": "Hydroxyzine may suit some patients as an **alternative to a benzodiazepine**. Buspirone does not suit a patient who needs relief today, because its full benefit takes time."
            },
            {
              "type": "update",
              "year": 2026,
              "title": "Correction: beta-blockers and glaucoma",
              "text": "Angle-closure glaucoma is **not** a contraindication to beta-blockers, which **lower** eye pressure. The US propranolol label lists four contraindications: **cardiogenic shock**, **slow sinus rhythm or heart block above first degree**, **bronchial asthma** and **known hypersensitivity**. Propranolol can interfere with a **glaucoma screening test**, and eye pressure may rise again when it is stopped. **Diabetes** calls for caution, because the drug can **mask the early signs of low blood sugar**. In angle closure, the drugs to worry about in this section are the **tricyclics**.",
              "source": "Propranolol hydrochloride tablets, US prescribing information (revised July 2026)"
            }
          ]
        },
        {
          "id": "s1407-a8",
          "title": "Treatment-Resistant Anxiety and Novel Therapeutics",
          "blocks": [
            {
              "type": "p",
              "text": "Partial response or no response is **not uncommon** in anxiety disorders. It can happen even when medication is combined with **CBT**. Good trials are few, so much of practice rests on thin evidence."
            },
            {
              "type": "steps",
              "title": "Before calling it resistance",
              "items": [
                [
                  "Confirm the diagnosis",
                  "Rule out medical contributors such as **thyroid disorders**."
                ],
                [
                  "Look for comorbidity",
                  "Ask about **substance use** in particular."
                ],
                [
                  "Check interactions",
                  "Consider **pharmacokinetic** effects of other drugs."
                ],
                [
                  "Validate past trials",
                  "Were **dose and duration** adequate?"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "First step in nonresponse",
              "text": "**Recheck the diagnosis and the adequacy of the trial** before adding anything. Then consider an add-on."
            },
            {
              "type": "table",
              "caption": "Augmentation in resistant anxiety",
              "head": [
                "Setting",
                "Strategy",
                "Evidence"
              ],
              "rows": [
                [
                  "Resistant GAD",
                  "SSRI plus **pregabalin** or a **benzodiazepine**",
                  "Common strategy in practice"
                ],
                [
                  "Resistant panic disorder, CBT not accepted or not suitable",
                  "SSRI plus **clonazepam**",
                  "Evidence supports it"
                ],
                [
                  "Refractory GAD or panic disorder, mainly with **alcohol use disorder**",
                  "Add **gabapentin**",
                  "Often used; **no controlled trials** and mixed evidence"
                ],
                [
                  "Refractory anxiety",
                  "Add **olanzapine or aripiprazole**",
                  "Small case series and open trials suggest use"
                ],
                [
                  "Refractory anxiety",
                  "Add **quetiapine**",
                  "**Mixed** results"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Any atypical antipsychotic",
              "text": "Weigh the **metabolic risk** first and keep monitoring over the **long term**."
            },
            {
              "type": "h",
              "text": "Neurostimulation"
            },
            {
              "type": "table",
              "caption": "Brain stimulation in anxiety disorders",
              "head": [
                "Method",
                "What it is",
                "Findings"
              ],
              "rows": [
                [
                  "**rTMS**",
                  "Repetitive transcranial magnetic stimulation",
                  "Promising for depression, with or without anxiety. Sparse data in pure anxiety. Case reports favor it in social anxiety and panic disorder, but a **double-blind panic trial did not beat placebo**. A small **fMRI-guided GAD** trial was positive, with gains mostly held at **6 months**."
                ],
                [
                  "**tDCS**",
                  "Low-intensity **direct** current applied to chosen brain areas",
                  "Early benefit in resistant depression. Reports of efficacy in GAD and panic disorder need systematic study."
                ],
                [
                  "**Cranial electrotherapy stimulation**",
                  "Noninvasive low-intensity **alternating** current",
                  "Early signals of benefit only"
                ]
              ]
            },
            {
              "type": "h",
              "text": "New compounds"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Neurosteroids",
                  "They act **rapidly** on the central nervous system. Nasal **PH94B** beat placebo for **social anxiety disorder** in three good-quality trials. It is still investigational, and later phase 3 trials were negative (see the update)."
                ],
                [
                  "Ketamine and analogs",
                  "Promising in **treatment-resistant depression**, where anxiety also falls. Small studies of **intravenous** ketamine show marked gains in **social anxiety disorder and GAD**. High-quality data are lacking. **Intranasal esketamine** is approved for depression, not for an anxiety disorder."
                ],
                [
                  "Cannabinoids",
                  "Few systematic trials. The **one meta-analysis** suggests some use in **social anxiety disorder and GAD**. Mixed designs and preparations, varied duration, no long-term efficacy studies and **publication bias** prevent firm conclusions."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Complementary and alternative therapies"
            },
            {
              "type": "list",
              "items": [
                "**Kava:** two meta-analyses found benefit in **mild to moderate anxiety**. Its value in specific disorders is unclear. Risks are possible **hepatotoxicity** and **cytochrome P450** interactions.",
                "**Not enough clinical data:** St. John wort, valerian root, inositol, passion flower (passiflora), hawthorn, gotu kola (Centella asiatica), lemon balm, California poppy, sour date seed and Ginkgo biloba.",
                "**Aerobic exercise:** some supportive data and many other health benefits, so **recommend it routinely**.",
                "**Yoga:** preliminary benefit in **performance anxiety** and some other forms.",
                "**Acupuncture and biofeedback** are also used."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask about herbs every time",
              "text": "Patients with mood and anxiety disorders increasingly treat themselves. Many herbal products cause **drug interactions**, so ask **routinely**."
            },
            {
              "type": "update",
              "year": 2026,
              "title": "Lysergide for GAD: two positive phase 3 trials",
              "text": "**DT120 (lysergide, a form of LSD; earlier MM120)**, one supervised **100-microgram** dose, beat placebo in two phase 3 trials in generalized anxiety disorder. In **Voyage** (214 adults, August 2026) the Hamilton anxiety score fell by **11.6 against 6.2 points at week 12**, with response in **43 against 16 percent**. **Panorama** (September 2026) was also positive. These are **company topline results**; patients can often tell which treatment they had. The drug is **not approved**. Nor is ketamine for any anxiety disorder: esketamine's approvals are for **depression**.",
              "source": "Psychiatric Times, Voyage phase 3 trial of DT120 (August 12, 2026); Psychiatric Times, Panorama phase 3 trial of DT120 (September 14, 2026); Johnson & Johnson 2025, Spravato approved as monotherapy for treatment-resistant depression; Drugs.com, Spravato FDA approval history"
            },
            {
              "type": "update",
              "year": 2026,
              "title": "Fasedienol: two negative phase 3 trials",
              "text": "Two phase 3 trials did not confirm the early results. **Fasedienol (PH94B)** beat placebo before a public-speaking test in **PALISADE-2** (2023), but missed its endpoints in **PALISADE-3** (December 2025) and **PALISADE-4** (2026). It is **not approved**. It is a nasal spray classed as a pherine: it acts on receptors in the nose.",
              "source": "Psychiatric Times, PALISADE-2 trial of fasedienol (2023); Psychiatric Times, PALISADE-3 trial of fasedienol (December 17, 2025); Epocrates, PALISADE-4 trial of fasedienol (July 2026)"
            }
          ]
        }
      ]
    },
    {
      "title": "Treatment Choices by Anxiety Disorder and in Youth",
      "sections": [
        {
          "id": "s1407-b1",
          "title": "Treatment Response, Duration and Course",
          "blocks": [
            {
              "type": "p",
              "text": "The first-line drugs for anxiety are thought to work **equally well**. The choice between them rests mostly on tolerability, so **SSRIs** are often tried before SNRIs."
            },
            {
              "type": "steps",
              "title": "From first drug to next step",
              "items": [
                [
                  "Start low, go up slowly",
                  "Begin with a **low dose** and raise it in stages. This may help both benefit and tolerability."
                ],
                [
                  "Cover the early weeks",
                  "A **short course of a benzodiazepine** alongside the antidepressant may also help."
                ],
                [
                  "Give a fair trial",
                  "Once the dose is therapeutic, many patients need at least **8 to 12 weeks** before you can judge the result."
                ],
                [
                  "If the response is partial or absent",
                  "Options are a switch to another first-line or second-line drug from a **different class**, or augmentation with a **benzodiazepine or pregabalin**."
                ],
                [
                  "Bring in psychological treatment",
                  "Guidelines support **adding psychotherapy** to the drug as a first-line move when medication alone falls short."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Drugs, CBT or both"
            },
            {
              "type": "p",
              "text": "Medication and CBT each work on their own. Combining them has **not been studied extensively**, and the results so far are **inconsistent**."
            },
            {
              "type": "list",
              "title": "Why an added benefit is hard to show",
              "items": [
                "One treatment alone may already work so well that only **large samples** could reveal a gain.",
                "An early advantage of the combination may **not last** into the long term."
              ]
            },
            {
              "type": "p",
              "text": "CBT is often scarce or costly. Where it is available, some advise starting both **together**. For many patients who do poorly on a drug, adding CBT **in sequence** is the practical route."
            },
            {
              "type": "table",
              "caption": "How often drug treatment works, by disorder",
              "head": [
                "Disorder",
                "Patients who do well",
                "Comment"
              ],
              "rows": [
                [
                  "Panic disorder",
                  "**60% to 70%**",
                  "Among the **most responsive** anxiety disorders"
                ],
                [
                  "Panic disorder with agoraphobia",
                  "May be **lower**",
                  "Some need **higher doses** or added CBT"
                ],
                [
                  "GAD",
                  "**50% to 60%**",
                  "Slightly below panic disorder"
                ],
                [
                  "Social anxiety disorder",
                  "**50% to 60%**",
                  "Slightly below panic disorder"
                ]
              ]
            },
            {
              "type": "h",
              "text": "How long to treat"
            },
            {
              "type": "p",
              "text": "Evidence on the ideal length of treatment is thin for most anxiety disorders. Yet in several RCTs, **20 to 50 percent** of people with long-standing anxiety relapsed **within months** of stopping an antidepressant."
            },
            {
              "type": "list",
              "title": "Maintenance and stopping",
              "items": [
                "Chronic illness: keep treatment going for **1 to 2 years or more** before any thought of lowering or stopping the dose.",
                "Taper: cut by **10 to 25 percent** every **1 to 2 months**.",
                "Watch throughout for **recurrence** and for **withdrawal** signs."
              ]
            },
            {
              "type": "table",
              "caption": "Ways to get the most from drug treatment (see Table 14.7-4)",
              "head": [
                "Goal or habit",
                "In practice"
              ],
              "rows": [
                [
                  "Target",
                  "Aim for **remission**, not just improvement"
                ],
                [
                  "Drug",
                  "Choose a **first-line** agent"
                ],
                [
                  "Benzodiazepine",
                  "Short-term add-on for **selected patients** only"
                ],
                [
                  "Dose",
                  "No **rapid increases** and no high-dose use"
                ],
                [
                  "Teaching",
                  "Explain likely **adverse effects**"
                ],
                [
                  "Trial",
                  "**8 to 12 weeks** at the best dose"
                ],
                [
                  "Maintenance",
                  "**One year** is advised"
                ]
              ]
            },
            {
              "type": "h",
              "text": "The prescriber's wider role"
            },
            {
              "type": "list",
              "items": [
                "Weigh personal and **family history**, published evidence, **access** and **cost**.",
                "Mild to moderate side effects are common early on. Explain them, and set expectations about **how long a response takes**.",
                "Primary care clinicians should **ask about psychological symptoms**. Teaching patients can improve help-seeking and adherence.",
                "Tell patients about evidence-based therapies such as **CBT** and refer them."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Response rates",
              "text": "Panic disorder: **60 to 70 percent**. GAD and social anxiety disorder: **50 to 60 percent**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Trial patients are not clinic patients",
              "text": "Most drug trials enrolled people with a **pure** anxiety disorder and often left out **major depression**. Results may not reflect real patients. Studies of comorbid groups, of **drug combinations** in resistant illness and of new **biologic** treatments are still needed."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not stop early or fast",
              "text": "Feeling well is not a reason to stop at a few months. Relapse is common after stopping, so finish the maintenance period and then taper **gradually**."
            }
          ]
        },
        {
          "id": "s1407-b2",
          "title": "First-Line and Second-Line Drugs Compared",
          "blocks": [
            {
              "type": "p",
              "text": "The grades below are for a **single drug used alone** in social anxiety disorder (SAD), generalized anxiety disorder (GAD) and panic disorder (PD). Learn the pattern by class, then the exceptions."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Strength of evidence for monotherapy (see Table 14.7-3)",
              "head": [
                "Class or drug",
                "SAD",
                "GAD",
                "PD"
              ],
              "rows": [
                [
                  "SSRI drugs",
                  "**First-line**",
                  "**First-line**",
                  "**First-line**"
                ],
                [
                  "SNRI drugs",
                  "**First-line**",
                  "**First-line**",
                  "**First-line**"
                ],
                [
                  "TCA drugs",
                  "**Not advised**",
                  "Second-line",
                  "Second-line"
                ],
                [
                  "MAOI drugs",
                  "Second-line",
                  "**Too little evidence**",
                  "Second-line"
                ],
                [
                  "RIMA",
                  "**Second-line**",
                  "Too little evidence",
                  "Too little evidence"
                ],
                [
                  "Buspirone",
                  "Second-line (see the caution below)",
                  "Second-line",
                  "Second-line"
                ],
                [
                  "Agomelatine",
                  "More study needed",
                  "**Preliminary evidence**",
                  "More study needed"
                ],
                [
                  "Bupropion",
                  "More study needed",
                  "More study needed",
                  "More study needed"
                ],
                [
                  "Mirtazapine",
                  "More study needed",
                  "Preliminary evidence",
                  "Preliminary evidence"
                ],
                [
                  "Vortioxetine",
                  "More study needed",
                  "**Preliminary evidence**",
                  "More study needed"
                ],
                [
                  "Vilazodone",
                  "More study needed",
                  "**Preliminary evidence**",
                  "More study needed"
                ],
                [
                  "Milnacipran",
                  "More study needed",
                  "Preliminary evidence",
                  "Preliminary evidence"
                ],
                [
                  "Benzodiazepine class",
                  "Second-line",
                  "Second-line",
                  "Second-line"
                ],
                [
                  "Antipsychotic: quetiapine",
                  "**Not advised**",
                  "**Second-line**",
                  "Too little evidence"
                ],
                [
                  "Pregabalin",
                  "**First-line**",
                  "**Second-line**",
                  "**Too little evidence**"
                ]
              ],
              "note": "Specific phobia: an SSRI may serve as second-line treatment when psychotherapy fails. Beta-blockers: for performance anxiety only."
            },
            {
              "type": "defs",
              "title": "Patterns worth memorizing",
              "items": [
                [
                  "First-line in all three disorders",
                  "**SSRIs and SNRIs**."
                ],
                [
                  "Second-line in all three disorders",
                  "**Benzodiazepines**, as a class."
                ],
                [
                  "The drug that changes grade most",
                  "**Pregabalin**: first-line in SAD, second-line in GAD, too little evidence in panic disorder."
                ],
                [
                  "The antipsychotic with one clear role",
                  "**Quetiapine**: second-line in GAD only."
                ],
                [
                  "The antidepressant class to avoid in SAD",
                  "**TCAs**."
                ],
                [
                  "The disorder where a RIMA has a graded role",
                  "**Social anxiety disorder**."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Where single drugs differ from the class grade"
            },
            {
              "type": "list",
              "items": [
                "**Clonazepam** has strong evidence in SAD and is counted among its first-line drugs, although benzodiazepines as a class are second-line.",
                "**Mirtazapine** is named as a second-line option in both SAD and panic disorder, although its grade as a single drug is weaker.",
                "**Bupropion** is likewise listed among second-line drugs for panic disorder, although its grade as a single drug is \"more study needed\"."
              ]
            },
            {
              "type": "p",
              "text": "Overall, **SSRIs and SNRIs** stay first. Most other drugs, including the newer antidepressants, are held back for second-line use. Pregabalin is usually placed there too, with **SAD** as the exception."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Same drug, three grades",
              "text": "**Pregabalin**: SAD first-line, GAD second-line, panic disorder insufficient evidence. **Quetiapine**: SAD not recommended, GAD second-line, panic disorder insufficient evidence."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Untested is not the same as ineffective",
              "text": "\"Too little evidence\" and \"more study needed\" mean the question is **open**. \"Not advised\" means the results point **against** use, as with TCAs and quetiapine in SAD."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Buspirone in social anxiety disorder",
              "text": "Recommendations conflict. Buspirone carries a second-line grade in SAD, yet it is also among the drugs not recommended there because of **negative findings**. Choose a drug with **firmer support** in SAD."
            }
          ]
        },
        {
          "id": "s1407-b3",
          "title": "Generalized Anxiety Disorder",
          "blocks": [
            {
              "type": "p",
              "text": "GAD is **frequent, excessive worry** about many areas of life, with both psychic and somatic anxiety. Patients often come to **primary care** with body complaints."
            },
            {
              "type": "list",
              "title": "Recognizing it",
              "items": [
                "Common physical complaints: **fatigue, muscle tension and poor sleep**.",
                "Common companions: **depression**, other anxiety disorders and **substance use**.",
                "Course: usually **chronic and fluctuating**, though remissions can occur."
              ]
            },
            {
              "type": "table",
              "caption": "Drug choices in GAD",
              "head": [
                "Place",
                "Drugs",
                "Comment"
              ],
              "rows": [
                [
                  "First-line SSRIs",
                  "**Fluoxetine, citalopram, escitalopram, paroxetine, sertraline**",
                  "Usual starting choice; backed by large RCTs and meta-analyses"
                ],
                [
                  "First-line SNRIs",
                  "**Venlafaxine and duloxetine**",
                  "Same level of support"
                ],
                [
                  "Usual next choice",
                  "**Pregabalin**",
                  "Often follows an SSRI"
                ],
                [
                  "Other alternatives",
                  "Agomelatine, mirtazapine, buspirone, quetiapine, vortioxetine",
                  "Strength of evidence varies"
                ],
                [
                  "Second-line TCA",
                  "**Imipramine**",
                  "Works, but **adverse effects** hold it back"
                ],
                [
                  "Benzodiazepines",
                  "Alprazolam, lorazepam, diazepam, bromazepam",
                  "Strong evidence; mostly **short-term** because of tolerance and dependence"
                ],
                [
                  "Adjuncts",
                  "**Olanzapine, risperidone, aripiprazole, bupropion**",
                  "Weaker evidence"
                ],
                [
                  "Not effective",
                  "**Propranolol, tiagabine, ziprasidone**",
                  "Trials did not show benefit"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Why some effective drugs are not first"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Quetiapine",
                  "Clearly works in GAD. It stays second-line because of **metabolic effects** and poor acceptability and tolerability."
                ],
                [
                  "Buspirone",
                  "Used in a similar place because it lacks **head-to-head data against antidepressants**."
                ],
                [
                  "Benzodiazepines",
                  "Widely prescribed and effective. **Tolerance and dependence** limit how long they are used."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Newer antidepressants"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Agomelatine",
                  "**Two double-blind trials**, plus **one trial of prevention**, found better response and remission and a **lower relapse rate**."
                ],
                [
                  "Vilazodone",
                  "Promising in acute GAD, but **two meta-analyses disagree** and no study compares it with another active drug."
                ],
                [
                  "Vortioxetine",
                  "Study results are **inconsistent**."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Preventing relapse"
            },
            {
              "type": "list",
              "items": [
                "Good evidence supports staying on an **SSRI or SNRI**.",
                "**Pregabalin** and **quetiapine** have also prevented relapse.",
                "The gain from maintenance drugs may last **at least 6 months**.",
                "**CBT** may protect about as well."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Three drugs that fail in GAD",
              "text": "**Propranolol** (beta-blocker), **tiagabine** (anticonvulsant) and **ziprasidone** (atypical antipsychotic) have not been shown to work."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Look behind the tiredness",
              "text": "When a primary care patient keeps returning with fatigue, tight muscles and bad sleep, ask about **worry across several areas of life**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Benzodiazepines",
              "text": "Good short-term relief is not a reason for open-ended use. Plan the stop date when you write the first prescription, because **tolerance and dependence** are the main risks."
            }
          ]
        },
        {
          "id": "s1407-b4",
          "title": "Panic Disorder and Agoraphobia",
          "blocks": [
            {
              "type": "p",
              "text": "Panic disorder means **recurrent, unexpected panic attacks**. Patients feel fairly well between attacks, yet many keep worrying about the next one and begin to **avoid** things."
            },
            {
              "type": "table",
              "caption": "Drug choices in panic disorder",
              "head": [
                "Place",
                "Drugs",
                "Comment"
              ],
              "rows": [
                [
                  "First",
                  "SSRIs: **citalopram, escitalopram, fluoxetine, paroxetine, sertraline**",
                  "Usually preferred"
                ],
                [
                  "First",
                  "SNRI: **venlafaxine**",
                  "Also a recommended starting drug"
                ],
                [
                  "Second or third",
                  "TCAs: **clomipramine, imipramine**",
                  "**As effective** as first-line drugs; adverse effects hold them back"
                ],
                [
                  "Second or third",
                  "MAOIs: **phenelzine, tranylcypromine**",
                  "Same reason"
                ],
                [
                  "Second",
                  "Mirtazapine, bupropion, **reboxetine**",
                  "Reboxetine is not currently sold in **North America**"
                ],
                [
                  "Second",
                  "Benzodiazepines: **alprazolam, clonazepam, diazepam, lorazepam**",
                  "**Fast onset**; risk of dependence and withdrawal"
                ],
                [
                  "Third, add-on only",
                  "**Atypical antipsychotics**",
                  "Preliminary evidence; for poor response to first-line or second-line drugs"
                ],
                [
                  "Negative studies",
                  "**Propranolol, tiagabine, carbamazepine**, gabapentin",
                  "Did not help"
                ],
                [
                  "Too early to say",
                  "**Pregabalin**",
                  "Only preliminary reports"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Using a benzodiazepine well"
            },
            {
              "type": "p",
              "text": "A benzodiazepine works best as a **short-term partner** to another drug. It can cut or prevent attacks and ease **anticipatory anxiety** while the slower drug takes hold."
            },
            {
              "type": "h",
              "text": "Maintenance"
            },
            {
              "type": "list",
              "items": [
                "Many responders **keep improving** as treatment goes on.",
                "Antidepressants prevent relapse, with data out to **3 years**.",
                "**Alprazolam and clonazepam** may also keep working in maintenance **without tolerance**.",
                "Most patients should stay on treatment for **at least a year**.",
                "Then taper slowly, above all with a **benzodiazepine**."
              ]
            },
            {
              "type": "h",
              "text": "Agoraphobia"
            },
            {
              "type": "p",
              "text": "Agoraphobia is fear or anxiety about places where **getting away or getting help** would be hard. Most patients also have panic attacks or panic disorder."
            },
            {
              "type": "table",
              "caption": "Agoraphobia with and without panic",
              "head": [
                "Feature",
                "With panic",
                "\"Pure\" agoraphobia"
              ],
              "rows": [
                [
                  "Treatment",
                  "Treat the **panic disorder**",
                  "**CBT centered on exposure**"
                ],
                [
                  "What to expect",
                  "Agoraphobia improves **in parallel** with panic",
                  "Drug benefit has **not been well tested**"
                ],
                [
                  "Drug data",
                  "As for panic disorder",
                  "Early studies of **alprazolam, diazepam, imipramine and phenelzine** were negative; little research since"
                ],
                [
                  "Why data are scarce",
                  "Not applicable",
                  "Patients are often **housebound** and avoid care, so true prevalence is probably underestimated"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Overlap and comorbidity",
              "items": [
                "Symptoms can overlap with **GAD, avoidant personality disorder and social anxiety disorder**.",
                "Drug treatment of comorbid **depression** or another anxiety disorder often eases the agoraphobia too."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Equal efficacy, later place",
              "text": "**Clomipramine, imipramine, phenelzine and tranylcypromine** match first-line drugs in panic disorder. Their **adverse effects**, not weak efficacy, move them down the list."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask who never leaves home",
              "text": "People with pure agoraphobia may never reach a clinic. A relative's report that someone is **housebound** can be the first clue."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Beta-blockers do not treat panic",
              "text": "A racing heart during attacks makes **propranolol** tempting, but its studies in panic disorder were negative."
            }
          ]
        },
        {
          "id": "s1407-b5",
          "title": "Social Anxiety Disorder and Specific Phobia",
          "blocks": [
            {
              "type": "p",
              "text": "These two disorders are common and both lead to avoidance. They differ sharply in treatment: **drugs have a strong role** in social anxiety disorder (SAD) and **very little** in specific phobia."
            },
            {
              "type": "table",
              "caption": "Social anxiety disorder and specific phobia compared",
              "head": [
                "Feature",
                "Social anxiety disorder",
                "Specific phobia"
              ],
              "rows": [
                [
                  "Core fear",
                  "**Embarrassment** or being judged badly by others",
                  "One **object or situation**, such as flying, insects or heights"
                ],
                [
                  "Lifetime prevalence",
                  "**8% to 12%**",
                  "**10% to 13%**; many have several fears"
                ],
                [
                  "Why patients come",
                  "Discomfort and avoidance in social settings",
                  "Usually for **comorbid depression or anxiety**, rarely for the phobia"
                ],
                [
                  "Best-supported treatment",
                  "First-line drugs; CBT also works",
                  "**Exposure-based therapy**"
                ],
                [
                  "Role of benzodiazepines",
                  "Clonazepam has strong evidence",
                  "No benefit found so far; may **weaken exposure**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Drugs for social anxiety disorder"
            },
            {
              "type": "table",
              "caption": "Drug choices in social anxiety disorder",
              "head": [
                "Place",
                "Drugs"
              ],
              "rows": [
                [
                  "First-line",
                  "All **SSRIs**; **venlafaxine and duloxetine**; **pregabalin**; **clonazepam**"
                ],
                [
                  "Second-line, refractory illness",
                  "**Phenelzine**: very effective, but poorly tolerated"
                ],
                [
                  "Other second-line options",
                  "Mirtazapine, **moclobemide**, bromazepam, alprazolam, gabapentin"
                ],
                [
                  "Not recommended",
                  "**TCAs, quetiapine**, buspirone (negative findings)"
                ],
                [
                  "Performance anxiety only",
                  "**Propranolol, atenolol**"
                ],
                [
                  "Very limited positive evidence",
                  "**Ketamine**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "When social anxiety persists"
            },
            {
              "type": "list",
              "items": [
                "Routine **high-dose** antidepressants are not advised, but a **subgroup** may need them to reach and keep remission.",
                "Many patients do not remit even with the best treatment, and **few systematic studies** guide the next step.",
                "Common strategies: **switch** to another first-line drug or to phenelzine, **add** pregabalin or clonazepam, or **combine** with CBT."
              ]
            },
            {
              "type": "p",
              "text": "Many patients go on improving after the acute phase, so the response rate rises with time. **SSRIs, pregabalin and clonazepam** all prevented relapse over **6 months** in RCTs. CBT and **mindfulness-based stress reduction** also reduce symptoms."
            },
            {
              "type": "h",
              "text": "Managing specific phobia"
            },
            {
              "type": "p",
              "text": "Milder, **subsyndromal** fears are common. Drug treatment has hardly been studied."
            },
            {
              "type": "steps",
              "title": "Order of treatment",
              "items": [
                [
                  "Start with exposure",
                  "**Exposure-based psychotherapy** has the best evidence."
                ],
                [
                  "If psychotherapy fails",
                  "An SSRI, **escitalopram or paroxetine**, may help as second-line treatment. The evidence is very limited."
                ],
                [
                  "Check for comorbidity",
                  "If **depression** or another anxiety disorder is present, treat it with its own first-line drug."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Negative in SAD",
              "text": "**TCAs and quetiapine** are not recommended for social anxiety disorder."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One stage or every room?",
              "text": "Ask whether fear appears only when **performing**. A beta-blocker can help performance anxiety, but it does not seem to help the **generalized** type."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "No benzodiazepine cover for exposure",
              "text": "Giving a benzodiazepine alongside exposure for a specific phobia may **reduce the effect of the therapy**."
            }
          ]
        },
        {
          "id": "s1407-b6",
          "title": "Separation Anxiety, Selective Mutism and Youth",
          "blocks": [
            {
              "type": "p",
              "text": "Anxiety disorders are the **most common psychiatric problem** of young people. Untreated, they can lead to lasting impairment, poorer treatment results and more psychiatric comorbidity in later life."
            },
            {
              "type": "table",
              "caption": "Separation anxiety disorder and selective mutism compared",
              "head": [
                "Feature",
                "Separation anxiety disorder",
                "Selective mutism"
              ],
              "rows": [
                [
                  "Core feature",
                  "Extreme fear of being apart from **attachment figures**, often with worry that they will be harmed",
                  "**Able to speak and understand**, but silent in certain settings such as school"
                ],
                [
                  "Behavior",
                  "Avoids leaving home or loved ones",
                  "Talks freely where comfortable, such as **at home**"
                ],
                [
                  "Age",
                  "Long seen as a childhood disorder; **under-recognized in adults**",
                  "Typically **childhood**"
                ],
                [
                  "Frequency",
                  "Lifetime **4% to 8%**",
                  "**0.02% to 1.9%**; fairly rare"
                ],
                [
                  "Links",
                  "More common when relatives have **panic disorder or agoraphobia**; wide comorbidity",
                  "Increasingly seen as an **early form of social anxiety disorder**"
                ]
              ],
              "note": "DSM-5 placed separation anxiety disorder among the anxiety disorders."
            },
            {
              "type": "h",
              "text": "Drug evidence in separation anxiety disorder"
            },
            {
              "type": "list",
              "items": [
                "Most data come from **children and adolescents**.",
                "**SSRIs** showed good benefit in mixed groups of youth with GAD, social anxiety disorder and separation anxiety disorder.",
                "Trials of **imipramine** and **clonazepam** were negative.",
                "In adults, a small RCT of **vilazodone** found no advantage over placebo after **12 weeks**.",
                "In children, early data suggest that **medication plus CBT** beats either one alone."
              ]
            },
            {
              "type": "h",
              "text": "Selective mutism"
            },
            {
              "type": "p",
              "text": "**Psychosocial treatment** is preferred. Case reports, open trials and pilot studies suggest that **fluoxetine and fluvoxamine** may help, mostly in more severe cases."
            },
            {
              "type": "h",
              "text": "SSRIs, SNRIs and safety in young people"
            },
            {
              "type": "p",
              "text": "Several RCTs give conclusive evidence that **SSRIs and SNRIs** help youth with **GAD, social anxiety disorder and separation anxiety disorder**."
            },
            {
              "type": "table",
              "caption": "Weighing an SSRI in a young person",
              "head": [
                "Reasons for care",
                "Reasons not to withhold it"
              ],
              "rows": [
                [
                  "The FDA **black box warning** describes more suicidality with SSRIs in children and adolescents (see the update)",
                  "Meta-analyses find that the rise in **absolute risk** is very small"
                ],
                [
                  "SSRIs are now generally kept for those who do not respond to psychological treatment (see the update for trial results)",
                  "Long-lasting anxiety and avoidance cause **serious functional harm**"
                ],
                [
                  "**Monitoring** is part of the treatment",
                  "Consider a drug whenever it may be **both helpful and safe**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Speech is intact",
              "text": "A child who chats at home but says nothing at school, with normal language, has **selective mutism**. It may come before **social anxiety disorder**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Adults have it too",
              "text": "Ask adults who cannot travel or sleep away from a partner or parent what they fear might happen. **Separation anxiety disorder** is often missed after childhood."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "The warning calls for monitoring, not refusal",
              "text": "Discuss the warning on suicidal **thoughts and behavior** openly and **follow the young person closely**. It covers every antidepressant and is not a reason to leave disabling anxiety untreated (see the update)."
            },
            {
              "type": "update",
              "year": 2023,
              "title": "Treating anxious children: trial and approvals",
              "text": "In **CAMS**, 488 children and adolescents with separation, generalized or social anxiety disorder were randomized. **CBT (59.7 percent improved) and sertraline each beat placebo, and the combination did best.** Two drugs are US-approved for **generalized anxiety disorder from age 7**: **duloxetine** (2014) and **escitalopram** (May 2023). Watch for suicidal thoughts when any antidepressant is started.",
              "source": "Child/Adolescent Anxiety Multimodal Study (CAMS); FDA 2023, escitalopram for generalized anxiety disorder from age 7; NEI 2023, escitalopram and duloxetine in pediatric generalized anxiety disorder"
            }
          ]
        }
      ]
    }
  ]
});
