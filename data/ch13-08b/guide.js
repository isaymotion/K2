/* Section 13.8b, Mood Disorders: Neurobiology II: Plasticity, Hormones, Sleep, Imaging and Inflammation: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch13-08b", "guide", {
  "intro": "Depression leaves traces in growth factors, hormones, sleep, brain images and the immune system. This entry sorts those findings into ones that clear with recovery, ones that behave like inherited traits and ones that are acquired and persist. It then follows inflammation from the blood to the brain circuits for reward and threat. It ends with the limits of anti-inflammatory treatment, which is not approved for depression.",
  "objectives": [
    "Compare BDNF and GDNF findings in major depressive disorder, bipolar depression and mania",
    "Interpret cortisol, dexamethasone suppression and TRH stimulation results in depression, including their limits as diagnostic tests",
    "Describe the sleep changes of depression and separate trait-like from state-like findings",
    "Relate structural and functional brain imaging findings to symptoms and course",
    "Explain why inflammation matters in a subgroup of depressed people and which symptoms it favors",
    "Trace how inflammatory signals reach the brain and disturb dopamine, kynurenine and glutamate pathways",
    "Appraise the evidence on anti-inflammatory drugs and CRP in depression"
  ],
  "parts": [
    {
      "title": "Plasticity, Hormones, Sleep, Imaging and the Inflammation Link",
      "sections": [
        {
          "id": "s1308b-a1",
          "title": "Neurotrophic Factors: BDNF and GDNF",
          "blocks": [
            {
              "type": "p",
              "text": "Neurotrophic factors keep neurons alive, connected and adaptable. Several of them change in mood disorders. The one studied most is **brain-derived neurotrophic factor (BDNF)**. The second to know is **glia-derived neurotrophic factor (GDNF)**."
            },
            {
              "type": "table",
              "caption": "What the two factors normally support",
              "head": [
                "Factor",
                "Cells and circuits",
                "Wider roles"
              ],
              "rows": [
                [
                  "**BDNF**",
                  "Maturing, differentiation and survival of neurons; **synaptic plasticity**; release of serotonin, glutamate and GABA",
                  "Consolidating **long-term memory**, regulating the HPA axis, modulating **slow-wave sleep**"
                ],
                [
                  "**GDNF**",
                  "Neuronal health, neuroplasticity and **microglia** function",
                  "GABA and **monoamine** transmission; cognition"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Five influences in major depressive disorder (MDD) that hold back BDNF synthesis and signaling",
              "items": [
                "An unfavorable **genetic polymorphism**",
                "**Epigenetic methylation** at the BDNF promoter",
                "Loss of the **daily rhythm of cortisol** release",
                "Raised **inflammatory signals**",
                "Poorly working **astroglia**"
              ]
            },
            {
              "type": "h",
              "text": "BDNF in depression"
            },
            {
              "type": "list",
              "items": [
                "**Cerebrospinal fluid (CSF)**: BDNF is lower in MDD than in controls, and CSF levels are linked to **suicidal ideation**.",
                "**Peripheral blood**: most studies, though not all, find lower levels in MDD, above all in **suicidal** patients and in **persistent** depression.",
                "**Severity and recurrence**: the link with peripheral BDNF has been **inconsistent**.",
                "**After remission**: even when an antidepressant works, peripheral BDNF usually stays **below** the level of healthy controls."
              ]
            },
            {
              "type": "p",
              "text": "Peripheral BDNF has been studied alongside many treatments: several antidepressant classes (SSRIs, SNRIs, norepinephrine uptake inhibitors, MAOIs, tricyclics and heterocyclics), **ketamine**, ECT, rTMS (repetitive transcranial magnetic stimulation), psychotherapy and exercise. The level **may** indicate how well an antidepressant is working."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "An early response signal",
              "text": "In one study, two changes after **one week** of antidepressant treatment were combined: serum BDNF at 126% of baseline and a 50% fall in the HAMD-17 score. Together they predicted eventual response with 100% specificity. This is a single research result, not a routine test."
            },
            {
              "type": "h",
              "text": "Bipolar disorder and GDNF"
            },
            {
              "type": "table",
              "caption": "Peripheral findings by mood state",
              "head": [
                "State",
                "BDNF",
                "GDNF"
              ],
              "rows": [
                [
                  "MDD",
                  "**Lower** in most studies",
                  "**Lower** in serum; rises significantly after **8 weeks** of antidepressant treatment"
                ],
                [
                  "Bipolar depression",
                  "**Lower**; low levels track clinical severity",
                  "**No meaningful change**"
                ],
                [
                  "Mania",
                  "**Lower**; low levels track clinical severity",
                  "**Both high and low** levels reported; antipsychotics and mood stabilizers seem to normalize it"
                ]
              ]
            },
            {
              "type": "p",
              "text": "One bipolar study found that BDNF returned to normal when treatment succeeded. In bipolar disorder, BDNF and inflammatory mediators also move in **opposite directions**, and this pairing marks **illness progression**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "BDNF versus GDNF in bipolar disorder",
              "text": "BDNF is reduced in **both poles** of bipolar disorder. GDNF is **essentially unchanged** in bipolar depression, which sets it apart from MDD, and it gives **mixed results** in mania."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not read BDNF as a severity score",
              "text": "A low blood BDNF does not reliably tell you how severe a unipolar depression is or whether it will recur. It can also stay low in a patient who has **fully remitted**."
            }
          ]
        },
        {
          "id": "s1308b-a2",
          "title": "Second Messengers and Intracellular Cascades",
          "blocks": [
            {
              "type": "p",
              "text": "A neurotransmitter is the **first** messenger. It binds outside the cell, and **second messengers** carry the signal inside. This is where the early synaptic effect of a drug turns into a lasting change in gene activity."
            },
            {
              "type": "steps",
              "title": "From receptor to gene",
              "items": [
                [
                  "Binding",
                  "The transmitter attaches to a **postsynaptic receptor** in the cell membrane."
                ],
                [
                  "Coupling",
                  "**G proteins** (guanine nucleotide-binding proteins) link the receptor to the inside of the cell."
                ],
                [
                  "Enzyme activation",
                  "G proteins connect with enzymes such as **adenylate cyclase**, **phospholipase C** and **phosphodiesterase**. These govern energy use and the making of second messengers."
                ],
                [
                  "Second messengers",
                  "These include cyclic nucleotides, phosphatidylinositols and calcium-calmodulin."
                ],
                [
                  "Effects in the cell",
                  "Second messengers control **ion channels**, how transmitters are made and released, and **protein kinase** activity."
                ],
                [
                  "Gene activity",
                  "Phosphorylation by kinases influences receptors, channels, G proteins and the factors that run **transcription and translation**."
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Second messenger families",
              "items": [
                [
                  "Cyclic nucleotides",
                  "**cAMP** and **cGMP** (cyclic guanosine monophosphate)."
                ],
                [
                  "Phosphatidylinositols",
                  "**Inositol trisphosphate** and **diacylglycerol**."
                ],
                [
                  "Calcium system",
                  "**Calcium-calmodulin**."
                ],
                [
                  "Protein kinase",
                  "The enzyme that carries out **phosphorylation**. It helps control how receptors, ion channels and G proteins are made and broken down."
                ]
              ]
            },
            {
              "type": "h",
              "text": "What goes wrong in depression"
            },
            {
              "type": "p",
              "text": "Some studies report abnormal signaling at several points in depressive disorders."
            },
            {
              "type": "list",
              "items": [
                "**Adenylate cyclase** activity in platelets",
                "**Phosphoinositide** hydrolysis",
                "Handling of **intracellular calcium**",
                "**G-protein** function"
              ]
            },
            {
              "type": "h",
              "text": "How treatment acts on the cascade"
            },
            {
              "type": "table",
              "caption": "Drug effects beyond the synapse",
              "head": [
                "Drug group",
                "Intracellular effect"
              ],
              "rows": [
                [
                  "Antidepressants",
                  "Set off a chain of reactions that changes gene activity. The results are **downregulation** of selected monoamine receptors and **more BDNF** synthesis."
                ],
                [
                  "Mood stabilizers",
                  "Growing evidence suggests they too work at the level of **G proteins** or **second messengers**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Two end results of antidepressant signaling",
              "text": "Changed gene activity leads to **fewer** of certain monoamine receptors and **increased** BDNF production."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Linking two theories",
              "text": "The cascade joins the monoamine and neuroplasticity accounts of depression. A drug that starts at a **monoamine synapse** ends by raising a **growth factor**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Keep the order straight",
              "text": "The G protein is **not** the second messenger. It is the **coupler** between the receptor and the enzyme. cAMP, cGMP, inositol trisphosphate, diacylglycerol and calcium-calmodulin are the messengers."
            }
          ]
        },
        {
          "id": "s1308b-a3",
          "title": "HPA Axis Activity",
          "blocks": [
            {
              "type": "p",
              "text": "Raised activity of the **hypothalamic-pituitary-adrenal (HPA) axis** is a hallmark of the mammalian stress response. It is among the clearest bridges between depression and stress biology."
            },
            {
              "type": "h",
              "text": "How it is measured"
            },
            {
              "type": "list",
              "items": [
                "**Urinary free cortisol (UFC)** excretion",
                "**Plasma cortisol** collected through an IV line over 24 hours or a shorter period",
                "**Salivary cortisol**",
                "Tests of **feedback inhibition**, chiefly the dexamethasone suppression test (DST)"
              ]
            },
            {
              "type": "steps",
              "title": "Dexamethasone suppression test",
              "items": [
                [
                  "Give the drug",
                  "Dexamethasone, a potent synthetic glucocorticoid, is given at **0.5 to 2.0 mg**."
                ],
                [
                  "Expected result",
                  "A healthy HPA axis stays suppressed for **24 hours**."
                ],
                [
                  "Sample cortisol",
                  "Check at **8:00 AM** the next morning, then in the afternoon (**4:00 PM**) or late evening (**11:00 PM**)."
                ],
                [
                  "Abnormal result",
                  "Cortisol is not suppressed in the morning, or it **escapes** suppression later. Either pattern shows impaired feedback inhibition."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Cortisol hypersecretion and dexamethasone nonsuppression agree only about **60%** of the time. They probably capture overlapping but separate parts of HPA dysfunction."
            },
            {
              "type": "h",
              "text": "Why cortisol rises"
            },
            {
              "type": "list",
              "title": "Possible central disturbances",
              "items": [
                "**Less** inhibitory serotonin (5-HT) tone",
                "**More** drive from norepinephrine, acetylcholine or corticotropin-releasing hormone (CRH)",
                "**Weaker** feedback inhibition from the **hippocampus**"
              ]
            },
            {
              "type": "h",
              "text": "Who shows it"
            },
            {
              "type": "table",
              "caption": "Evidence of increased HPA activity",
              "head": [
                "Group",
                "Finding"
              ],
              "rows": [
                [
                  "Depressed outpatients",
                  "About **20% to 40%**"
                ],
                [
                  "Depressed inpatients",
                  "About **40% to 60%**"
                ],
                [
                  "Most likely patients",
                  "**Older** people, particularly with highly recurrent or **psychotic** depression"
                ],
                [
                  "Healthy people",
                  "Can follow brief **starvation** or weeks of partial **sleep loss**"
                ],
                [
                  "Other disorders",
                  "Mania, schizophrenia, dementia and others, usually less often"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "The DST is not a diagnostic test",
              "text": "High cortisol is among the best-replicated biologic findings in **melancholia** (endogenous depression). Even so, feedback tests lack both the **sensitivity** and the **specificity** needed to diagnose depression."
            },
            {
              "type": "h",
              "text": "What it means for treatment"
            },
            {
              "type": "list",
              "items": [
                "High cortisol in depression usually does **not** produce the physical signs of **Cushing syndrome**. It is enough to be implicated in neurocognitive and neuroimmune problems.",
                "These patients respond less well to **psychotherapy** and to attention placebo. They may have a greater need for active **medication or ECT**.",
                "Hypercortisolism usually settles when treatment works.",
                "Drugs that lower HPA activity are sometimes tried in more refractory depression. Examples are dexamethasone and ketoconazole, which blocks cortisol synthesis.",
                "Attempts to make antidepressants that directly block central CRH receptors have so far failed."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Persistent hypercortisolism",
              "text": "If HPA activity stays high after the patient has improved, the risk of **relapse** is high. The likely reason is that the illness process has not fully resolved."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask about food and sleep",
              "text": "A depressed patient who is barely eating or sleeping may have high cortisol for those reasons alone. Interpret any cortisol result with **weight, intake and sleep** in mind."
            }
          ]
        },
        {
          "id": "s1308b-a4",
          "title": "Thyroid Axis Activity",
          "blocks": [
            {
              "type": "p",
              "text": "Two thyroid patterns matter in depression, and they point in opposite directions. One is **missed hypothyroidism**. The other, which is more common, is a **blunted TSH response** in a person whose thyroid function is normal."
            },
            {
              "type": "table",
              "caption": "Two thyroid patterns in people evaluated for depression",
              "head": [
                "Feature",
                "Undetected hypothyroidism",
                "Blunted TSH response"
              ],
              "rows": [
                [
                  "How common",
                  "About 5% to 10%",
                  "About 20% to 30%"
                ],
                [
                  "Laboratory picture",
                  "Low circulating thyroid hormone, high basal TSH, or an **exaggerated** TSH rise after TRH",
                  "A **reduced** TSH rise after TRH"
                ],
                [
                  "Thyroid state",
                  "Hypothyroid, often with raised **antithyroid antibodies**",
                  "Usually **euthyroid**, although this pattern would normally suggest hyperthyroidism"
                ],
                [
                  "Clinical meaning",
                  "Without hormone replacement, the **antidepressant response** may suffer",
                  "Higher risk of **relapse**, even on preventive antidepressants"
                ]
              ],
              "note": "TRH is thyroid-releasing hormone. Test infusion: 500 mg as printed; the usual dose is 500 micrograms (see the update)."
            },
            {
              "type": "h",
              "text": "A proposed explanation for the blunted response"
            },
            {
              "type": "steps",
              "title": "From low norepinephrine to a flat TSH curve",
              "items": [
                [
                  "Less norepinephrine signaling",
                  "Noradrenergic transmission falls."
                ],
                [
                  "Compensation",
                  "The brain may release **more TRH** to restore balance. TRH neurons are found in several **cortical** regions, so the drive may start above the hypothalamus."
                ],
                [
                  "Pituitary adapts",
                  "Constant TRH drive **downregulates** the pituitary response."
                ],
                [
                  "Test result",
                  "A TRH challenge then yields a **blunted** TSH rise, although the person is euthyroid."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Adding **T3** (triiodothyronine) or another thyroid hormone to treatment may help by calming this failed attempt at balance. The abnormality may be most common in people who are poor at converting **thyroxine to T3**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "DST versus TRH test after recovery",
              "text": "An abnormal **DST** usually normalizes with effective treatment. A **blunted TSH** rise after TRH often stays abnormal."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Check the thyroid when a drug fails",
              "text": "Some people assessed for depression have **hypothyroidism** that nobody has found yet. When an antidepressant is not working, untreated thyroid disease is a correctable reason."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A blunted TSH response is not hyperthyroidism",
              "text": "Few depressed patients have clinically significant rises in thyroid hormone. Read a blunted response together with the **thyroid hormone levels** before labeling anyone hyperthyroid."
            },
            {
              "type": "update",
              "year": 1994,
              "title": "Correction: the TRH test uses micrograms",
              "text": "The usual adult dose of protirelin (TRH) for the stimulation test is **500 micrograms** given intravenously, not 500 mg. Research in depression has used doses from 25 to 800 micrograms. A dose in milligrams would be a thousandfold error.",
              "source": "Mayo Clinic drug information, protirelin (intravenous route); Dose-response studies with protirelin, Arch Gen Psychiatry 1994"
            }
          ]
        },
        {
          "id": "s1308b-a5",
          "title": "Growth Hormone and Prolactin",
          "blocks": [
            {
              "type": "p",
              "text": "Both hormones come from the pituitary and both respond to monoamines. Hormone release after a drug challenge therefore gives an **indirect** look at brain transmitter function."
            },
            {
              "type": "table",
              "caption": "Control of growth hormone and prolactin",
              "head": [
                "Feature",
                "Growth hormone (GH)",
                "Prolactin"
              ],
              "rows": [
                [
                  "Stimulated by",
                  "**Norepinephrine** and **dopamine**",
                  "**Serotonin (5-HT)**"
                ],
                [
                  "Inhibited by",
                  "**Somatostatin (SST)** and CRH",
                  "**Dopamine**"
                ],
                [
                  "Daily pattern",
                  "Pulses on a 24-hour rhythm, with a surge in the **first few hours of sleep**",
                  "Basal and circadian release mostly **normal** in depression"
                ],
                [
                  "Finding in depression",
                  "Blunted response to **clonidine**",
                  "Blunted response to various **5-HT agonists**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Growth hormone"
            },
            {
              "type": "list",
              "items": [
                "A weak GH response to the **α2-receptor agonist clonidine** is the most consistent abnormality.",
                "The GH surge after **falling asleep** is blunted too.",
                "So is the response to nonselective adrenergic challenge with agents such as **desipramine**."
              ]
            },
            {
              "type": "h",
              "text": "Somatostatin"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Where it is found",
                  "Highest in the **hypothalamus**. Significant amounts are also present in the amygdala, hippocampus, nucleus accumbens, prefrontal cortex and locus coeruleus."
                ],
                [
                  "What it does",
                  "Inhibits **GH** release. It also blocks release or action of **TSH, CRH and GABA**."
                ],
                [
                  "CSF level in depression",
                  "**Decreased**."
                ],
                [
                  "CSF level in mania",
                  "**Increased**."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Prolactin"
            },
            {
              "type": "p",
              "text": "Most studies find no clear change in resting prolactin or in its daily rhythm in depression. The change appears with **serotonin stimulation**, where the prolactin response has been blunted. This blunting is uncommon in **premenopausal women**, which suggests that **estrogen** moderates it."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The clonidine challenge",
              "text": "Blunted **GH** after **clonidine** is the most consistent GH abnormality in depression. Clonidine is an **α2 agonist**, so the test probes the norepinephrine system."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Somatostatin follows the pole",
              "text": "CSF somatostatin is **low in depression** and **high in mania**. Remember that it moves in the same direction as mood."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Resting levels can mislead",
              "text": "A normal **basal prolactin** does not rule out a serotonin-related abnormality. The difference has been seen on **challenge testing**, which is a research method."
            }
          ]
        },
        {
          "id": "s1308b-a6",
          "title": "Normal Sleep Physiology",
          "blocks": [
            {
              "type": "p",
              "text": "Sleep depends on timed interaction between the **monoamine systems**, hormones and neuropeptides, and it responds to cues from the environment. Learn the normal night first. The changes of depression then make sense."
            },
            {
              "type": "list",
              "title": "Rhythms that shape sleep",
              "items": [
                "**Seasonal**: sleep tends to be longer and deeper in **winter**.",
                "**Circadian**: sleep comes more easily after **dark** and after **midday**.",
                "**Within the night**: cycles of about **90 minutes**, each ending in rapid eye movement (REM) sleep. An 8-hour night holds **four or five** cycles."
              ]
            },
            {
              "type": "steps",
              "title": "A normal night",
              "items": [
                [
                  "Darkness",
                  "The pineal gland releases a surge of **melatonin**, which promotes sleep onset."
                ],
                [
                  "First 90 minutes",
                  "The nightly **GH** surge follows sleep onset."
                ],
                [
                  "Staying asleep",
                  "A falling **core body temperature** and low **cortisol** help maintain sleep."
                ],
                [
                  "First 3 hours",
                  "The drive for **deep sleep** is strongest."
                ],
                [
                  "Later night",
                  "REM periods grow **longer and more intense**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "NREM and REM sleep",
              "head": [
                "Feature",
                "NREM (deep) sleep",
                "REM sleep"
              ],
              "rows": [
                [
                  "EEG",
                  "**Slow delta** waves of thalamocortical origin",
                  "**Fast, low-amplitude** activity"
                ],
                [
                  "Brain metabolism",
                  "**Prefrontal** metabolism falls; the frontal cortex is largely offline",
                  "**Limbic** glucose metabolism rises"
                ],
                [
                  "Experience",
                  "Physical and metabolic **rest**",
                  "Most of the night's **dreaming**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "What switches REM on and off"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Cholinergic neurons of the pons",
                  "Directly **turn on** rapid eye movements."
                ],
                [
                  "Reticular activating system",
                  "Holds REM back **while awake**, mainly through **histamine** and **norepinephrine**."
                ],
                [
                  "Dorsal raphe nuclei",
                  "Serotonin projections suppress REM in **phases during sleep**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Effects of chemical changes on sleep",
              "head": [
                "Change",
                "Effect"
              ],
              "rows": [
                [
                  "More central **cholinergic** activity",
                  "Lighter sleep and **more** phasic REM"
                ],
                [
                  "Dietary **5-HT depletion**",
                  "Can **increase** phasic REM"
                ],
                [
                  "Outside **glucocorticoids**",
                  "Can **increase** phasic REM"
                ],
                [
                  "**CRH** injection",
                  "Shorter sleep, less slow-wave sleep, REM **suppressed**"
                ],
                [
                  "Potent **noradrenergic agonists**",
                  "Shorter sleep, less slow-wave sleep, REM **suppressed**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "REM on, REM off",
              "text": "**Acetylcholine** from the pons drives REM. **Serotonin**, **norepinephrine** and **histamine** restrain it."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Early and late night differ",
              "text": "Deep sleep is concentrated in the **first 3 hours** and REM in the **later** part of the night. Someone who wakes very early loses mostly REM-rich sleep, while trouble in the first hours cuts into deep sleep."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Two stress signals, different REM effects",
              "text": "Do not assume all stress hormones act alike. **Glucocorticoids** can increase phasic REM, whereas CRH suppresses REM sleep."
            }
          ]
        },
        {
          "id": "s1308b-a7",
          "title": "Sleep Changes in Depression",
          "blocks": [
            {
              "type": "p",
              "text": "Depression brings **less slow-wave sleep** and **more arousal at night**. The extra arousal shows up in four ways."
            },
            {
              "type": "list",
              "title": "Four signs of nocturnal arousal",
              "items": [
                "More **awakenings**",
                "Shorter **total sleep time**",
                "More **phasic REM** sleep",
                "Higher **core body temperature**"
              ]
            },
            {
              "type": "p",
              "text": "Strong REM drive together with weak slow-wave sleep shortens the first NREM period. REM then arrives early. This is **reduced REM latency**."
            },
            {
              "type": "table",
              "caption": "Trait-like and state-like sleep findings",
              "head": [
                "Type",
                "Findings",
                "After recovery"
              ],
              "rows": [
                [
                  "**Trait-like**",
                  "Reduced **REM latency**, slow-wave sleep deficit, blunted sleep-onset **GH**",
                  "Typically **persist**. Family and twin studies suggest REM latency and slow-wave changes are partly heritable."
                ],
                [
                  "**State-like**",
                  "Poor **sleep maintenance**, more **phasic REM**; linked to high cortisol and raised limbic blood flow and metabolism",
                  "Usually reverse at least **in part**, although some drugs distort the sleep profile"
                ]
              ]
            },
            {
              "type": "h",
              "text": "How useful is the sleep EEG?"
            },
            {
              "type": "p",
              "text": "Three findings are combined: an early first REM period, **increased REM density** and poor sleep maintenance. This profile picks out about 40% of outpatients with depression and 80% of inpatients."
            },
            {
              "type": "list",
              "title": "Limits as a diagnostic test",
              "items": [
                "**False negatives** are common in younger patients who oversleep. Their slow-wave sleep may even **increase** during an episode.",
                "About **10%** of otherwise healthy people have an abnormal profile.",
                "The same profile appears in **other psychiatric disorders**, as happens with dexamethasone nonsuppression."
              ]
            },
            {
              "type": "p",
              "text": "Sleep recordings remain a valuable **research tool**. Patients with the abnormal profile respond less well to **psychotherapy**, relapse or recur more often, and may gain more from **medication**."
            },
            {
              "type": "h",
              "text": "Antidepressants and sleep"
            },
            {
              "type": "table",
              "caption": "Drug effects on sleep",
              "head": [
                "Effect",
                "Mechanism or examples"
              ],
              "rows": [
                [
                  "REM suppression (most antidepressants)",
                  "Probably through postsynaptic **5-HT1A** receptors, activated directly or indirectly"
                ],
                [
                  "No REM suppression",
                  "**Bupropion**; also nefazodone and agomelatine. Their value in patients with abnormally high REM sleep needs more study."
                ],
                [
                  "Variable effects on slow-wave sleep and staying asleep",
                  "Largely **antihistaminic** action and **5-HT2** blockade, with a possible role for **melatonin** receptors"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Classic sleep triad",
              "text": "**Short REM latency**, **high REM density** and **poor sleep maintenance** form the typical depressive profile. The profile also appears in other psychiatric disorders, so it is **not diagnostic**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A trait that outlasts the episode",
              "text": "A short REM latency in a recovered patient does not mean treatment has failed. It often **persists** after recovery, as a partly inherited trait would."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A normal sleep study does not exclude depression",
              "text": "Be most careful with **young, hypersomnolent** patients, in whom the classic profile is often missing."
            }
          ]
        },
        {
          "id": "s1308b-a8",
          "title": "Structural Brain Imaging",
          "blocks": [
            {
              "type": "p",
              "text": "High-resolution **magnetic resonance imaging (MRI)** shows cortical structures, the hippocampus, the anterior cingulate and white matter lesions in the living brain. The findings below come from studies that compare **groups**."
            },
            {
              "type": "table",
              "caption": "MRI findings in mood disorders",
              "head": [
                "Finding",
                "Where",
                "Who or what it is linked to"
              ],
              "rows": [
                [
                  "Hyperintensities",
                  "Subcortical: periventricular areas, thalamus, basal ganglia",
                  "Seen more in older adults and in bipolar I disorder"
                ],
                [
                  "Ventricular enlargement, cortical atrophy, sulcal widening",
                  "Whole brain",
                  "**Some** studies of more severe, recurrent illness"
                ],
                [
                  "**Volume loss**",
                  "**Hippocampus**, medial orbital cortex, anterior cingulate",
                  "Diffuse or focal atrophy goes with greater **severity** and higher **cortisol**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The hyperintensities seem to reflect atherosclerotic change. They illustrate how aging and repeated mood episodes can combine to harm the brain."
            },
            {
              "type": "h",
              "text": "The hippocampus"
            },
            {
              "type": "list",
              "items": [
                "In several studies, smaller volume goes with longer illness, for example more lifetime **days of untreated depression**.",
                "Part of the loss is thought to be a loss of **glial matter**, the tissue that supports neurons.",
                "Suppressed **BDNF-mediated connectivity**, and in the end reduced **neurogenesis**, may also contribute."
              ]
            },
            {
              "type": "table",
              "caption": "Is a small hippocampus a result of depression or a risk for it?",
              "head": [
                "Supports a result of illness",
                "Supports an earlier vulnerability"
              ],
              "rows": [
                [
                  "Volume tracks **chronicity** and untreated days",
                  "Already present in **younger** people in a **first** episode"
                ],
                [
                  "Atrophy is linked to **cortisol** and severity",
                  "Partly under **heritable** control in **primates**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Regions to know by location"
            },
            {
              "type": "defs",
              "title": "Key regions in affect and mood disorders (see Figure 13.8-17)",
              "items": [
                [
                  "Panel A",
                  "**Orbital** and **ventromedial** prefrontal cortex, shown on the underside of the frontal lobes."
                ],
                [
                  "Panel B",
                  "**Dorsolateral** prefrontal cortex, on the outer surface."
                ],
                [
                  "Panel C",
                  "**Hippocampus** and **amygdala**."
                ],
                [
                  "Panel D",
                  "**Anterior cingulate** cortex, on the inner surface."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Three regions that shrink",
              "text": "Higher-resolution MRI shows reduced volume in the **hippocampus**, the **medial orbital cortex** and the **anterior cingulate**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "A reason to treat early",
              "text": "The association between hippocampal volume and **untreated** days fits with prompt treatment. It remains an association and does not prove that treatment protects volume."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Small volume is not just damage",
              "text": "Do not explain every small hippocampus by long illness. It has been found in **first-episode** patients too."
            }
          ]
        },
        {
          "id": "s1308b-a9",
          "title": "Functional Brain Imaging",
          "blocks": [
            {
              "type": "p",
              "text": "**PET** (positron emission tomography) and **fMRI** (functional MRI) show brain activity at rest and during tasks. They are used mainly for **research**."
            },
            {
              "type": "h",
              "text": "Normal sadness"
            },
            {
              "type": "table",
              "caption": "Blood flow and activity in ordinary emotion",
              "head": [
                "Region",
                "When it becomes more active"
              ],
              "rows": [
                [
                  "**Thalamus** and medial prefrontal cortex",
                  "Sadness, but also many other emotions, so the change is **nonspecific**"
                ],
                [
                  "**Left amygdala**, hippocampal formation, parahippocampal gyrus",
                  "**More specific** to sadness"
                ],
                [
                  "**Anterior insular cortex**",
                  "Sadness from one's **own thoughts** rather than a video, and **anticipatory anxiety**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Depression"
            },
            {
              "type": "table",
              "caption": "Main functional findings in depression",
              "head": [
                "Method or region",
                "Finding",
                "Clinical correlate"
              ],
              "rows": [
                [
                  "Resting-state fMRI",
                  "Connectivity up in the default mode network (DMN) and down in the cognitive control network (CNN)",
                  "The most widely replicated fMRI finding"
                ],
                [
                  "Anterior brain, PET",
                  "Metabolism down, usually more on the left",
                  "The most widely replicated PET finding"
                ],
                [
                  "Dorsolateral prefrontal cortex",
                  "Blood flow and glucose use **down**, more so with greater severity",
                  "Trouble inhibiting negative feelings, less **abstraction**, poor **executive** problem solving"
                ],
                [
                  "Limbic regions",
                  "Glucose metabolism **up**, mainly in severe recurrent illness with a **family history** of mood disorder",
                  "Intrusive **ruminations**"
                ],
                [
                  "Mesocortical and mesolimbic **dopamine** tracts",
                  "Blood flow, metabolism or both **down** in some studies",
                  "Partly normalized by antidepressants"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Since the left side falls more, depression may involve a relative rise in nondominant hemisphere activity. Overactive **amygdalae** and an underactive dorsolateral prefrontal cortex appear to be **independent** problems rather than one causing the other."
            },
            {
              "type": "h",
              "text": "State or trait?"
            },
            {
              "type": "list",
              "items": [
                "Regional changes occur in both **unipolar and bipolar** depression and look partly **state-dependent**.",
                "Low frontal activity tends to reverse as depression shifts into hypomania.",
                "The greater reduction is in the left hemisphere in depression and in the right hemisphere in mania.",
                "Paralimbic overactivity appears to settle with effective medication. In **one** study it came back when recently remitted patients were scanned again **off** medication."
              ]
            },
            {
              "type": "defs",
              "items": [
                [
                  "Emotional amplifier",
                  "A proposed role for **paralimbic hypermetabolism**. It may distort the signal of **stressors** in people at high risk of depression."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Limbic overactivity",
              "text": "Raised **limbic** glucose metabolism is found mainly in severe recurrent depression with a **family history** of mood disorder. During an episode it correlates with intrusive **rumination**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Match the symptom to the region",
              "text": "Ruminating goes with **limbic overactivity**. Poor planning and weak control of negative feelings go with **dorsolateral prefrontal underactivity**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Sadness is not depression",
              "text": "Thalamic and medial prefrontal activation occurs with **many emotions** in healthy people. It cannot be used as a marker of a depressive disorder."
            }
          ]
        },
        {
          "id": "s1308b-a10",
          "title": "Inflammation and Depression: The Evidence",
          "blocks": [
            {
              "type": "p",
              "text": "The brain and the immune system were once seen as separate. They are now understood as **one connected network** that protects the body from threats, internal ones such as infection and cancer and external ones such as predators or hostile members of the same species. Both can **learn** from experience."
            },
            {
              "type": "steps",
              "title": "How the research focus moved",
              "items": [
                [
                  "First findings",
                  "Depression was tied to **immunosuppression**, seen as weaker **adaptive** responses to immune stimuli."
                ],
                [
                  "Main focus since",
                  "Activation of the **innate** immune system, which is **inflammation**, was linked to developing depression."
                ],
                [
                  "Recent return",
                  "Adaptive immunity, especially **T-cell** function, is again being studied in MDD and other stress-related conditions."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Cross-sectional and postmortem findings"
            },
            {
              "type": "table",
              "caption": "Signs of inflammation in groups with MDD",
              "head": [
                "Site",
                "Finding"
              ],
              "rows": [
                [
                  "Blood",
                  "Most reliable rises: **interleukin-6 (IL-6)**, **tumor necrosis factor (TNF)** and **C-reactive protein (CRP)**"
                ],
                [
                  "Blood immune cells",
                  "Gene expression studies show active **nuclear factor-kappa B** and the **NLRP3 inflammasome**, which activates **IL-1-beta**"
                ],
                [
                  "CSF and brain",
                  "Raised inflammatory mediators and activated **microglia**, the immune cells that live in the brain"
                ],
                [
                  "Postmortem tissue",
                  "More inflammatory mediators, especially after death by **suicide**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Two lines of evidence for causation"
            },
            {
              "type": "list",
              "items": [
                "**Longitudinal studies**: people with raised inflammatory markers are more likely to become depressed later. Serious **infection** or **autoimmune** disease also predicts later depression.",
                "**Inflammatory stimulation**: giving an inflammatory agent brings on depressive symptoms, along with anxiety and irritability.",
                "Infections that need **hospital admission** are linked to a 42% higher risk of later suicide."
              ]
            },
            {
              "type": "h",
              "text": "The interferon-alpha natural experiment"
            },
            {
              "type": "p",
              "text": "**Interferon-alpha (IFN-alpha)** was used for years against certain cancers, such as **malignant melanoma**, and infections, such as **hepatitis C**. Patients took it for long periods, so clinicians could watch the effects of chronic inflammation on mood."
            },
            {
              "type": "list",
              "items": [
                "Depending on dose, 30% to 50% of people who were not depressed beforehand developed full MDD. Milder mood symptoms were far more common.",
                "A bigger rise in the messenger **p38 mitogen-activated protein kinase** after the **first injection** predicted depression **a month later** with high accuracy.",
                "The syndrome closely resembles ordinary depression, and standard **antidepressants** can prevent or treat it.",
                "Shorter stimuli, including **lipopolysaccharide** and **typhoid vaccine**, cause brief depressive symptoms. **Females** appear more vulnerable, which may contribute to their higher rate of depression."
              ]
            },
            {
              "type": "h",
              "text": "How large is the change?"
            },
            {
              "type": "p",
              "text": "In medically healthy depressed groups, inflammation is usually **mild**. Average CRP often falls in the **upper part of the normal range**. People in industrial societies hold fairly **stable** levels over time, while hunter-gatherers vary far more within each person. In such settings even small rises increase the risk of **diabetes, cardiovascular disease and dementia**, so an effect on mood is plausible."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Most reliable blood markers",
              "text": "**IL-6, TNF and CRP** show the most dependable increases in MDD. IL-6 and TNF are proinflammatory **cytokines**. CRP is an **acute phase reactant**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Ask about mood during immune treatment",
              "text": "Take a mood history **before** interferon-alpha and screen for depression in the following weeks. Depression can appear **within a month** in someone with no current episode."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Association is not proof",
              "text": "Cross-sectional and postmortem studies only **suggest** causation. The stronger support comes from **longitudinal** and **stimulation** studies."
            }
          ]
        },
        {
          "id": "s1308b-a11",
          "title": "An Inflamed Subgroup, Its Symptoms and Suicide",
          "blocks": [
            {
              "type": "p",
              "text": "Inflammation can cause depression, yet depression is **not an inflammatory condition**. A higher group average could have two explanations."
            },
            {
              "type": "table",
              "caption": "Two readings of a raised group average",
              "head": [
                "Explanation",
                "What it predicts",
                "Verdict"
              ],
              "rows": [
                [
                  "Final common pathway",
                  "Nearly **everyone** with MDD is slightly inflamed",
                  "**Not** supported"
                ],
                [
                  "Inflamed subgroup",
                  "A **minority** with clearly raised levels pulls the average up",
                  "**Supported**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Using a CRP above 3 mg/L, the inflamed subgroup makes up about 30% to 45% of depressed people. **Most** depressed people therefore show **no** raised peripheral inflammation."
            },
            {
              "type": "list",
              "title": "Factors that raise the share with inflammation",
              "items": [
                "**Obesity**",
                "**Childhood adversity**",
                "**Socioeconomic disadvantage**",
                "**Treatment resistance**"
              ]
            },
            {
              "type": "p",
              "text": "Could people with normal markers simply be more **sensitive** to inflammation? It is possible for some, but most current data argue against it. The inflamed group differs in brain **connectivity**, **metabolism**, and response to both anti-inflammatory drugs and standard antidepressants. In the rest, other brain-body pathways seem to matter more."
            },
            {
              "type": "h",
              "text": "Symptoms that inflammation favors"
            },
            {
              "type": "list",
              "items": [
                "**Anhedonia** and **psychomotor slowing**, which are related to each other",
                "**Suicidal** behavior"
              ]
            },
            {
              "type": "steps",
              "title": "From cytokine to slowed, joyless behavior",
              "items": [
                [
                  "Target",
                  "Inflammatory mediators act preferentially on the **basal ganglia**."
                ],
                [
                  "Chemistry",
                  "Cytokines impair **dopamine** signaling and promote **glutamate** excitotoxicity."
                ],
                [
                  "Circuit",
                  "Basal ganglia function falls. Connectivity weakens within the **striatum** and between it and areas such as the **ventromedial prefrontal cortex**."
                ],
                [
                  "Symptom",
                  "Motivation and movement both suffer."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Inflammation splits anhedonia into parts",
              "head": [
                "Reward function",
                "Effect of inflammation"
              ],
              "rows": [
                [
                  "Motivation to make an **effort**",
                  "**Impaired**"
                ],
                [
                  "**Reinforcement learning**",
                  "**Impaired**"
                ],
                [
                  "**Looking forward** to a reward",
                  "**Impaired**"
                ],
                [
                  "**Enjoying** a reward as it happens",
                  "**Spared**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Inflammation and suicide"
            },
            {
              "type": "list",
              "items": [
                "Postmortem brains of depressed people who died by suicide hold **more** inflammatory mediators than those of people, depressed or not, who died of other causes.",
                "**Microgliosis** is increased after suicide in both **depression and schizophrenia**.",
                "Postmortem signs are found in both **adults and adolescents**.",
                "Living patients with suicidal thoughts or behavior have higher central and peripheral **cytokines** than patients with similar disorders who are not suicidal.",
                "In medically healthy MDD patients with CRP above 5 mg/L, suicidal ideation was among the symptoms that fell most with infliximab, a **TNF antagonist**. The evidence on CRP and infliximab is exploratory (see the update under Anti-inflammatory Treatment)."
              ]
            },
            {
              "type": "p",
              "text": "One view holds that depressive symptoms helped early humans **fight pathogens**, so the link may be an evolutionary legacy. Suicide is a **challenge** to any adaptive account, as it is hard to see how early death would help survival or reproduction."
            },
            {
              "type": "h",
              "text": "What this says about diagnosis"
            },
            {
              "type": "p",
              "text": "Inflammation pulls in two directions. It may mark a **more uniform subtype** of depression. It is also **transdiagnostic**: anhedonia is central to the negative symptoms of **schizophrenia** and common in **posttraumatic stress disorder (PTSD)**. Most psychiatric conditions, including bipolar disorder, show links with inflammation **as strong as or stronger than** those of MDD."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "A subgroup, not everyone",
              "text": "The raised group average in MDD comes from an **inflamed subgroup**. **Most** depressed people do not show raised peripheral inflammation."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Listen for the kind of anhedonia",
              "text": "A patient who cannot start or look forward to things, but enjoys them **once they are happening**, shows the pattern linked to inflammation. Ask about **wanting** and **enjoying** separately."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not use CRP to diagnose depression",
              "text": "A normal CRP does not exclude MDD, and a raised one is **not specific** to it. Obesity alone can raise the level."
            }
          ]
        }
      ]
    },
    {
      "title": "Inflammation: Mechanisms, Treatment and the Overall Picture",
      "sections": [
        {
          "id": "s1308b-b1",
          "title": "How Inflammation Reaches the Brain",
          "blocks": [
            {
              "type": "p",
              "text": "Peripheral inflammation can reproduce essentially **every biologic difference** seen between people with and without depression. This breadth once led researchers to call major depressive disorder (MDD) an inflammatory disorder. That view is no longer held: inflammation is probably directly relevant to only **a subgroup** of depressed people."
            },
            {
              "type": "list",
              "title": "Depression-like changes that inflammation can produce",
              "items": [
                "**Glucocorticoid resistance**",
                "A **flatter daily cortisol rhythm**",
                "Altered **sleep architecture**",
                "Changed **monoamine and glutamate** signaling",
                "Fewer **glial cells**, and glia that work less well"
              ]
            },
            {
              "type": "p",
              "text": "The last two matter most for symptoms. Altered neurotransmission and failing glia disturb functional brain circuits, and this may be especially relevant to **anhedonia**."
            },
            {
              "type": "h",
              "text": "Routes from body to brain"
            },
            {
              "type": "table",
              "caption": "How peripheral immune signals reach the central nervous system (CNS)",
              "head": [
                "Route",
                "How it works"
              ],
              "rows": [
                [
                  "Circumventricular organs",
                  "Cytokines pass through **fenestrated capillaries**"
                ],
                [
                  "Transporters",
                  "Cytokines are carried across by **saturable** transporters"
                ],
                [
                  "Peripheral sensory afferents",
                  "Nerve signals reach the **nucleus of the solitary tract**, which activates **catecholaminergic** projections to higher areas"
                ],
                [
                  "Immune cell trafficking",
                  "**CCL2** release draws monocytes and T-cells out of the **bone marrow**; they travel to the brain or meninges and secrete cytokines"
                ],
                [
                  "Blood-brain barrier (BBB) disruption",
                  "A leaky barrier gives cytokines **direct access** to brain tissue"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Immune cell trafficking"
            },
            {
              "type": "steps",
              "title": "From threat to altered behavior",
              "items": [
                [
                  "Threat",
                  "The brain detects a threat, which may be **infectious or noninfectious**."
                ],
                [
                  "Signal",
                  "It releases the chemokine **CCL2** (C-C motif ligand 2)."
                ],
                [
                  "Mobilization",
                  "Monocytes and T-cells leave the **bone marrow** and move toward the CNS."
                ],
                [
                  "Destination",
                  "Depending on the trigger, the cells enter the **parenchyma** or gather in the **meninges**."
                ],
                [
                  "Effect",
                  "They secrete cytokines that change CNS functions important in depression."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Cell type appears to shape the behavioral effect, at least in part",
              "head": [
                "Phenotype",
                "Monocytes",
                "T-cells"
              ],
              "rows": [
                [
                  "Inflammatory",
                  "**M1 type**",
                  "**CD8 effector** T-cells"
                ],
                [
                  "Anti-inflammatory",
                  "**M2 type**",
                  "**Regulatory** T-cells (Treg)"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Trafficking can also protect. In **rodents**, resilience to stress, and learning from it, depends on immune cells entering the **subarachnoid space**. There they release **IL-4**, which passes into the CNS and induces brain-derived neurotrophic factor (**BDNF**) in the **hippocampus**. Many kinds of antidepressant treatment raise hippocampal BDNF too."
            },
            {
              "type": "h",
              "text": "Targeted barrier disruption"
            },
            {
              "type": "p",
              "text": "In animals, psychological stress that activates peripheral inflammation does not open the whole BBB at random. It opens **selected areas** where cytokines have specific behavioral effects. These effects add to depression but probably had **adaptive** value during evolution. The best example is the **nucleus accumbens**, a key site for inflammation-induced anhedonia. Stress-induced inflammation lowers **claudin 5** there and the barrier leaks. Claudin 5 is also reduced in the nucleus accumbens in **postmortem** brains of people with depression."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Claudin 5 and anhedonia",
              "text": "Less **claudin 5** means a leaky BBB in the **nucleus accumbens**. The link is shown in animal stress models, with matching postmortem findings in depression."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Immune cells are not always the enemy",
              "text": "In rodents, immune cells in the subarachnoid space support **resilience** through **IL-4** and hippocampal **BDNF**. The phenotype of the cell matters, not just its presence."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not overgeneralize",
              "text": "Inflammation can mimic the whole biology of depression, yet MDD is **not** an inflammatory disorder as such. Most of the trafficking and barrier evidence comes from **animal studies**."
            }
          ]
        },
        {
          "id": "s1308b-b2",
          "title": "Dopamine, Serotonin and the Kynurenine Pathway",
          "blocks": [
            {
              "type": "p",
              "text": "Abnormal monoamine signaling may not be essential to every depression, but it may matter in subgroups, including people with raised inflammation. Among the monoamines, **dopamine** is the one inflammation affects most, and the best studied. It is linked to **anhedonia** and to **psychomotor slowing**, symptoms that also occur in other illnesses, for example among the **negative symptoms of schizophrenia**."
            },
            {
              "type": "h",
              "text": "Dopamine: hit at every step"
            },
            {
              "type": "table",
              "caption": "Where inflammation disrupts dopamine signaling",
              "head": [
                "Step",
                "What inflammation does",
                "Result"
              ],
              "rows": [
                [
                  "Synthesis",
                  "Oxidative stress destroys **tetrahydrobiopterin (BH4)**, a cofactor for making monoamines from precursors such as phenylalanine",
                  "**Less dopamine made**"
                ],
                [
                  "Packaging and release",
                  "Lowers **VMAT2**, the transporter that loads transmitter for release",
                  "**Less dopamine released**"
                ],
                [
                  "Postsynaptic response",
                  "Impairs **D2 receptor** function",
                  "**Weaker signal**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Human evidence comes from treatment with interferon (IFN)-alpha. It raises the **phenylalanine/tyrosine ratio**, a marker of reduced BH4 activity. The rise is associated with more **fatigue** and with lower cerebrospinal fluid (CSF) levels of dopamine and its metabolite **HVA** (homovanillic acid)."
            },
            {
              "type": "h",
              "text": "Serotonin: an early theory revised"
            },
            {
              "type": "p",
              "text": "Earlier work focused on serotonin. Cytokines such as **IFN-gamma** and **TNF** switch on an enzyme called **IDO** (indoleamine 2,3-dioxygenase). IDO helps hold immune activation in check by diverting **tryptophan** away from serotonin and toward **kynurenine**. Higher peripheral IDO activity predicted depression during IFN-alpha treatment, so a shortage of brain serotonin seemed a likely cause. CSF studies did not support this."
            },
            {
              "type": "table",
              "caption": "CSF findings during IFN-alpha treatment",
              "head": [
                "Measure",
                "Level",
                "Link to depressive symptoms"
              ],
              "rows": [
                [
                  "Tryptophan",
                  "**Normal**",
                  "**None**"
                ],
                [
                  "Kynurenine",
                  "**Markedly raised**",
                  "**Associated** with their development"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "From cytokine to neurotoxic metabolite",
              "items": [
                [
                  "Induction",
                  "TNF and IFN-gamma switch on **IDO**."
                ],
                [
                  "Diversion",
                  "Tryptophan becomes **kynurenine** instead of serotonin."
                ],
                [
                  "Transport",
                  "**Active transport** carries kynurenine into the CNS."
                ],
                [
                  "Conversion",
                  "It is broken down into neuroactive products, above all **quinolinic acid (QUIN)**, which is neurotoxic."
                ],
                [
                  "Association",
                  "QUIN is linked to depressive symptoms in people given IFN-alpha, and in medically healthy people who have MDD with **raised inflammation**."
                ]
              ]
            },
            {
              "type": "p",
              "text": "In medically healthy people with MDD, more QUIN in the CNS goes along with a **smaller striatum** and with **treatment resistance**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Kynurenine, not tryptophan",
              "text": "During IFN-alpha treatment, depressive symptoms track with **raised CSF kynurenine**. CSF tryptophan stays **normal**, which argues against simple serotonin depletion."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Think dopamine",
              "text": "Prominent **anhedonia and psychomotor slowing** in an inflamed patient fit the dopamine effects: less **BH4**, less **VMAT2** and weaker **D2** function."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Peripheral is not central",
              "text": "Peripheral IDO activity predicted IFN-alpha depression, but this did **not** prove low brain serotonin. Check what the **CSF** shows before inferring a central change."
            }
          ]
        },
        {
          "id": "s1308b-b3",
          "title": "Glutamate, Glia and Excitotoxicity",
          "blocks": [
            {
              "type": "p",
              "text": "In a healthy brain, glutamate signaling is tightly controlled and mostly confined to the **synapse**. There it supports **long-term potentiation** and other processes behind learning and memory. Control is vital because glutamate is **excitotoxic** when there is too much of it or when it reaches the wrong place."
            },
            {
              "type": "p",
              "text": "Glial cells around the synapse provide that control. **Astrocytes** clear 90 percent of synaptic glutamate through **excitatory amino acid transporters (EAATs)**."
            },
            {
              "type": "h",
              "text": "Evidence in depression"
            },
            {
              "type": "p",
              "text": "Glutamate was implicated in depression even before ketamine, an **NMDA receptor antagonist**, became a treatment for MDD. Some of the most consistent **postmortem** findings in MDD are losses of:"
            },
            {
              "type": "list",
              "items": [
                "**astrocytes**",
                "**oligodendrocytes**",
                "**EAATs**"
              ]
            },
            {
              "type": "p",
              "text": "Inflammatory mediators can cause all three."
            },
            {
              "type": "steps",
              "title": "How inflammation floods the extracellular space with glutamate",
              "items": [
                [
                  "Uptake falls",
                  "**TNF** and **IL-1 beta** lower the number of EAATs that glia express."
                ],
                [
                  "Transport reverses",
                  "The same cytokines flip EAATs so that they **release** glutamate rather than absorb it."
                ],
                [
                  "Glia die",
                  "**Astroglia and oligodendrocytes** are lost, so control weakens further."
                ],
                [
                  "More is pushed out",
                  "Inflammatory mediators and oxidative stress boost the **cystine/glutamate (xCT) transporter** and promote binding of **ATP to P2X7** purinergic receptors."
                ],
                [
                  "Wrong receptors are reached",
                  "Glutamate spills over to **extrasynaptic NMDA receptors**."
                ],
                [
                  "Support is lost",
                  "Growth factors such as **BDNF** fall, and neural elements lose trophic support."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Same receptor family, opposite effects by location",
              "head": [
                "NMDA receptor site",
                "Effect on growth factors",
                "Consequence"
              ],
              "rows": [
                [
                  "Synaptic",
                  "**Stimulates** release",
                  "Trophic support"
                ],
                [
                  "Extrasynaptic",
                  "**Reduces** factors such as BDNF",
                  "**Loss** of trophic support"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**QUIN** also stimulates extrasynaptic NMDA receptors. The kynurenine and glutamate pathways therefore meet at the same harmful target."
            },
            {
              "type": "h",
              "text": "Magnetic resonance spectroscopy"
            },
            {
              "type": "table",
              "caption": "Where glutamate is raised",
              "head": [
                "Group",
                "Region with more glutamate"
              ],
              "rows": [
                [
                  "Patients receiving IFN-alpha",
                  "**Left striatum** and **dorsal anterior cingulate**"
                ],
                [
                  "Medically healthy people with MDD and raised inflammation",
                  "**Left striatum**"
                ]
              ],
              "note": "In both groups, higher striatal glutamate was associated with anhedonia and psychomotor performance."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Location decides the effect",
              "text": "**Synaptic** NMDA receptors promote growth factor release. **Extrasynaptic** NMDA receptors lower **BDNF**. Both spilled glutamate and **QUIN** act on the extrasynaptic group."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Glia are the gatekeepers",
              "text": "**Astrocytes** remove most synaptic glutamate. When cytokines disable or kill glia, the damage feeds itself: fewer glia, more stray glutamate."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Glutamate is not simply bad",
              "text": "Within the synapse, glutamate is **essential** for cognition, including memory and learning. Harm comes from **excess** or from the **wrong location**."
            }
          ]
        },
        {
          "id": "s1308b-b4",
          "title": "Reward and Threat Circuits on Imaging",
          "blocks": [
            {
              "type": "p",
              "text": "Neuroimaging shows the sum of these chemical effects. Two kinds of immune stimulus are studied, and the results agree with those in people who have MDD and raised inflammation."
            },
            {
              "type": "defs",
              "title": "Immune stimuli used in studies",
              "items": [
                [
                  "Chronic",
                  "**IFN-alpha** treatment"
                ],
                [
                  "Acute",
                  "**Lipopolysaccharide (LPS, an endotoxin)** or **typhoid vaccine**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "The shared pattern",
              "items": [
                "**Lower** activity in the **basal ganglia**",
                "**Higher** activity in parts of the **cingulate cortex** that handle mood modulation, risk assessment and error detection"
              ]
            },
            {
              "type": "h",
              "text": "Reward and motor circuits"
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Immune activation, circuit change and symptom",
              "head": [
                "Group",
                "Stimulus or marker",
                "Brain finding",
                "Linked to"
              ],
              "rows": [
                [
                  "Patients on treatment",
                  "IFN-alpha",
                  "Impaired **ventral striatum** activity",
                  "**Anhedonia**"
                ],
                [
                  "Patients on treatment",
                  "IFN-alpha",
                  "Impaired activity in **motor areas** of the basal ganglia",
                  "**Psychomotor slowing**"
                ],
                [
                  "Healthy volunteers",
                  "Endotoxin",
                  "Blunted ventral striatal response while **anticipating reward**",
                  "Emerging depressive symptoms"
                ],
                [
                  "People given the vaccine",
                  "Typhoid vaccine",
                  "Lower **mesolimbic** connectivity, including nucleus accumbens and subgenual anterior cingulate (sgACC)",
                  "Raised **IL-6** and depressive symptoms"
                ],
                [
                  "Unmedicated, medically healthy MDD",
                  "Higher plasma **CRP**",
                  "Lower connectivity of ventral striatum with **ventromedial prefrontal cortex (vmPFC)**",
                  "**Anhedonia**"
                ],
                [
                  "Unmedicated, medically healthy MDD",
                  "Higher plasma CRP",
                  "Lower connectivity among **dorsal striatum**, vmPFC and **presupplementary motor area**",
                  "**Psychomotor slowing**"
                ]
              ],
              "note": "The same CRP-related study population shows both patterns: one circuit for loss of pleasure, another for slowing."
            },
            {
              "type": "h",
              "text": "Threat circuits"
            },
            {
              "type": "p",
              "text": "Inflammatory stimuli also switch on threat circuitry: the **cingulate, amygdala, insula and hippocampus**. Two patient groups show opposite effects:"
            },
            {
              "type": "list",
              "items": [
                "In **chronic hepatitis C**, IFN-alpha **increased** the response of the **right amygdala** to **sad faces**.",
                "In **rheumatoid arthritis**, drugs that block **TNF** had the **opposite** effect."
              ]
            },
            {
              "type": "h",
              "text": "What it means"
            },
            {
              "type": "p",
              "text": "Inflammation alters regions and circuits tied to the symptoms it produces most strongly: **anhedonia, psychomotor slowing and anxiety**. These symptoms probably **cut across** current psychiatric diagnoses rather than belonging to depression alone."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Ventral versus dorsal striatum",
              "text": "**Ventral** striatum with vmPFC goes with **anhedonia**. **Dorsal** striatum with vmPFC and presupplementary motor area goes with **psychomotor slowing**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Down in reward, up in threat",
              "text": "A simple summary of the imaging work: inflammation turns **reward and motor** circuits **down** and **threat** circuits **up**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Associations in groups",
              "text": "These are mostly **associations** between inflammatory markers, circuits and symptoms in study groups. They cut across diagnoses, so a circuit finding does not identify MDD."
            }
          ]
        },
        {
          "id": "s1308b-b5",
          "title": "Anti-inflammatory Treatment",
          "blocks": [
            {
              "type": "p",
              "text": "If inflammation contributes to depression, lowering it should help people whose inflammation is raised. Several lines of evidence support this. Two limits follow:"
            },
            {
              "type": "list",
              "items": [
                "**Not every** depressed patient will benefit, because inflammation does not define MDD.",
                "Benefit should be greater for the **symptoms inflammation induces most strongly**, and evidence suggests that it is."
              ]
            },
            {
              "type": "h",
              "text": "Nonspecific agents: many studies, little clarity"
            },
            {
              "type": "p",
              "text": "The most studied drugs are the least informative. They include **nonsteroidal anti-inflammatory drugs (NSAIDs), omega-3 fatty acids, minocycline and COX 2 inhibitors**. All have **off-target effects**, some antidepressant and some prodepressant, which confound the results."
            },
            {
              "type": "table",
              "caption": "Nonspecific agents compared with cytokine antagonists",
              "head": [
                "Feature",
                "Nonspecific agents",
                "Cytokine antagonists"
              ],
              "rows": [
                [
                  "Off-target effects",
                  "**Wide range**",
                  "**Minimal or none**"
                ],
                [
                  "What a mood effect means",
                  "Hard to interpret",
                  "Likely due to change in **peripheral** inflammation"
                ],
                [
                  "Evidence",
                  "**Mixed**: some positive meta-analyses, but with effect sizes that were probably unrealistic; newer large trials generally show no consistent benefit in unselected, medically healthy patients",
                  "Benefit with raised inflammation; none with normal markers (see the update)"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Cytokine antagonists in autoimmune disease"
            },
            {
              "type": "p",
              "text": "A mega-analysis (sample 10,743) pooled trials that blocked **TNF, IL-6 or IL-12/23**. The overall antidepressant effect was modest (d = 0.29). Blocking IL-12/23 or IL-6 worked best; blocking TNF reached only trend level. Three cautions apply:"
            },
            {
              "type": "list",
              "items": [
                "The effect appeared only in patients with **elevated depressive symptoms**.",
                "It shrank after adjustment for **improvement in the medical illness**.",
                "Few patients were depressed at the start, and relief of the medical disease can itself lift mood."
              ]
            },
            {
              "type": "h",
              "text": "Cytokine antagonists in medically healthy depression"
            },
            {
              "type": "table",
              "caption": "Trials in medically healthy depressed patients",
              "head": [
                "Drug",
                "Target",
                "Studies",
                "CRP needed to reveal benefit"
              ],
              "wide": true,
              "rows": [
                [
                  "**Infliximab**",
                  "**TNF**",
                  "Two",
                  ">5 mg/L (see the update)"
                ],
                [
                  "**Sirukumab**",
                  "**IL-6**",
                  "One",
                  ">8 mg/L"
                ]
              ],
              "note": "Neither works in unselected patients, whether unipolar or bipolar. Benefit in those with high inflammation is modest."
            },
            {
              "type": "p",
              "text": "People with early life adversity may also benefit. Adversity is repeatedly associated with higher adult inflammation, both at rest and under stress. Because the CRP levels needed are quite high, **most** depressed patients are unlikely to gain from anti-inflammatory treatment."
            },
            {
              "type": "h",
              "text": "Possible harm when inflammation is low"
            },
            {
              "type": "list",
              "items": [
                "**Infliximab, treatment-resistant depression (60 patients):** with pretreatment CRP below 5 mg/L, placebo did significantly better than the drug (see the update).",
                "**Infliximab, bipolar depression:** the numbers pointed the same way.",
                "**Omega-3 monotherapy for MDD (largest randomized trial):** patients with lower inflammation did better on placebo.",
                "**Omega-3 for prevention, age 50 and older:** depression became more common over time with the fatty acid."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "No overall benefit from infliximab",
              "text": "In treatment-resistant depression, the TNF antagonist infliximab showed **no overall benefit** over placebo. Its apparent benefit at high CRP is **exploratory**, and **no** anti-inflammatory drug is approved for depression (see the update)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Why cytokine blockers are good probes",
              "text": "Cytokine antagonists are **large molecules** that hardly enter the brain. A mood effect therefore suggests that inflammation in the **body** can drive brain function."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Not harmless by default",
              "text": "With **low** inflammation, anti-inflammatory treatment may do **worse than placebo**, although this too rests on exploratory analysis. Do not assume that it is a safe add-on for every depressed patient."
            },
            {
              "type": "update",
              "year": 2013,
              "title": "The infliximab trial: no overall benefit",
              "text": "The first controlled test of a cytokine blocker in depression (2013) gave **60** outpatients with treatment-resistant depression three infusions of the **TNF antagonist infliximab** or placebo. There was **no overall difference** at 12 weeks. In an exploratory analysis, patients who started with a high-sensitivity **CRP above 5 mg/L** did better on infliximab, while those with lower CRP did better on placebo. The authors concluded that TNF blockade has **no general efficacy** in treatment-resistant depression but may help a subgroup with high inflammation. **No anti-inflammatory drug is approved for depression**, and CRP-guided prescribing rests on post hoc analyses.",
              "source": "Raison CL et al., A randomized controlled trial of the tumor necrosis factor antagonist infliximab for treatment-resistant depression, JAMA Psychiatry 2013"
            }
          ]
        },
        {
          "id": "s1308b-b6",
          "title": "Inflammation, Standard Treatment and Open Questions",
          "blocks": [
            {
              "type": "p",
              "text": "Evidence is **mixed** on whether antidepressants, or augmenting drugs such as **atypical antipsychotics**, reduce inflammation. It is also unclear whether any such action adds to their benefit."
            },
            {
              "type": "p",
              "text": "A more consistent finding is that raised inflammatory markers before treatment predict a **poorer response** to **psychotherapy** as well as to **antidepressants**. Newer work adds detail: the level of inflammation may influence **which** drug works."
            },
            {
              "type": "table",
              "caption": "Response when inflammation is raised",
              "head": [
                "Treatment",
                "Pattern reported"
              ],
              "rows": [
                [
                  "Serotonergic antidepressants",
                  "Poorer response; raised inflammation is often defined as CRP >1 mg/L"
                ],
                [
                  "Catecholaminergic agents, especially dopaminergic",
                  "Preferential response"
                ],
                [
                  "**Lurasidone** in bipolar depression",
                  "Response was linearly related to CRP; it beat placebo only when CRP was elevated"
                ],
                [
                  "**Ketamine**",
                  "Some evidence that inflammation may predict response"
                ]
              ],
              "note": "The findings on serotonergic and catecholaminergic agents are post hoc."
            },
            {
              "type": "p",
              "text": "The pattern fits the biology. Inflammation mainly disrupts **dopamine and glutamate** signaling and matters less for **serotonin** activity in the CNS."
            },
            {
              "type": "h",
              "text": "Climate and weather"
            },
            {
              "type": "p",
              "text": "A useful picture is that inflammation acts like the **climate** and its downstream mediators act like the **weather**. Inflammation sets background conditions that favor depression. The more immediate drivers are **monoamines, glutamate and kynurenine metabolites**."
            },
            {
              "type": "h",
              "text": "Open questions"
            },
            {
              "type": "table",
              "caption": "What still needs an answer",
              "head": [
                "Question",
                "Why it matters"
              ],
              "rows": [
                [
                  "What does **adaptive immunity** contribute?",
                  "Most studies cover **innate** immunity. In recent animal work, **T-cells** interact directly with CNS processes that support stress resilience, learning and memory"
                ],
                [
                  "Are downstream mediators **specific** to inflammation, or shared by depression in general?",
                  "The answer guides the search for **predictive biomarkers**, alone or combined"
                ],
                [
                  "Is there one immune-based subtype or several?",
                  "Treatment may work broadly, or may need to target **specific mediators** in finer subtypes"
                ],
                [
                  "Why might anti-inflammatory drugs do harm when inflammation is **low**?",
                  "It is a **patient safety** issue. Immune processes may matter in these patients too, but in a different way that needs different treatment"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Inflammation and standard treatment",
              "text": "Raised inflammatory markers before treatment go with a **poorer response**, whether the treatment is an **antidepressant** or **psychotherapy**. Evidence for matching a drug class to CRP is only **post hoc**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Climate, not weather",
              "text": "Inflammation is the **background climate**. Monoamines, glutamate and kynurenine products are the **weather** that brings on the episode."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Post hoc evidence",
              "text": "Choosing an antidepressant by CRP rests largely on **post hoc** findings. Treat it as a promising lead, not a settled rule."
            }
          ]
        },
        {
          "id": "s1308b-b7",
          "title": "State, Trait and Acquired Markers of Depression",
          "blocks": [
            {
              "type": "p",
              "text": "Severe and persistent depression, including MDD, is associated with many neurobiologic disturbances. These help explain some of the differences in presentation and treatment response. It helps to sort them by how they behave over time."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Three patterns of abnormality, and a hybrid",
              "head": [
                "Pattern",
                "Behavior",
                "Examples",
                "Clinical link"
              ],
              "rows": [
                [
                  "**State-dependent**",
                  "**Reverses** with treatment or spontaneous remission",
                  "**Hypercortisolism**; more **phasic REM** sleep; trouble staying asleep; impaired cellular immunity; less blood flow and glucose use in the anterior brain; higher **amygdala** glucose metabolism",
                  "**Older** patients, more severe symptoms"
                ],
                [
                  "**Trait-like**",
                  "More enduring; partly **heritable**",
                  "Less **slow-wave sleep**; **short REM latency**; blunted nocturnal growth hormone (GH) release; more connectivity within the default mode network (DMN)",
                  "**Early onset**, greater risk of recurrence"
                ],
                [
                  "**Acquired, persistent**",
                  "Develops and lasts",
                  "Smaller **hippocampus** and **anterior cingulate**; enlarged **adrenal cortex**; periventricular hyperintensities; altered CRH synthesis",
                  "Changes that are global or focal"
                ],
                [
                  "**Hybrid**",
                  "**Slow** to normalize",
                  "**Blunted TSH** response to TRH; **dexamethasone nonsuppression**",
                  "If it persists after remission, **high relapse risk**"
                ]
              ]
            },
            {
              "type": "h",
              "text": "State markers and the melancholic picture"
            },
            {
              "type": "p",
              "text": "The state-dependent changes seem to show what happens when short-term stress responses, normally **adaptive**, continue under **sustained stress**. Severe or **melancholic** episodes with these features tend to be **longer, more disabling and more likely to relapse**. They also tend to benefit more from **medication or ECT** than from nonspecific or psychotherapeutic interventions."
            },
            {
              "type": "h",
              "text": "Traits and heritability"
            },
            {
              "type": "p",
              "text": "The inherited part of the trait markers partly reflects **weaker serotonin (5-HT) braking** of the stress and threat response. Studies of families and of other high-risk groups support this. A link to the 5-HT transporter s allele has also been reported (see the update)."
            },
            {
              "type": "p",
              "text": "The risk of mood disorders is partly inherited. It is most likely polygenetic and probably best understood through **gene-environment interaction** models."
            },
            {
              "type": "list",
              "title": "Greater heritability goes with",
              "items": [
                "**Earlier** onset",
                "More **comorbidity**",
                "Higher risk of **recurrence**",
                "More **hypomanic or manic** episodes"
              ]
            },
            {
              "type": "p",
              "text": "There is a paradox here. **Early-onset chronic depression** and **bipolar depression** are among the more heritable mood disorders, yet they are relatively **less** likely to show state-dependent disturbances. Differences in genetic vulnerability, clinical presentation and the effect of **age** on the brain probably explain this."
            },
            {
              "type": "h",
              "text": "Aging"
            },
            {
              "type": "p",
              "text": "Aging and the toll of repeated episodes are hard to separate. Brain diseases of aging clearly raise the risk of depression and **lower** the response to conventional treatment. **Late-onset depression with cerebral atherosclerosis** shows how closely brain function and mood are connected."
            },
            {
              "type": "h",
              "text": "The human side"
            },
            {
              "type": "p",
              "text": "Depression remains a human experience. Everyone can relate to grief or lost love, while animal experiments rely on a contrived model: **prolonged, inescapable stress**. Close bonds and a lasting sense of **self-worth and competence** matter greatly, and blows to them can lead to depression in vulnerable people. Learning why adaptation succeeds or fails offers the best hope for prevention and relief."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Sort the sleep findings",
              "text": "**State:** more phasic REM and poor sleep maintenance. **Trait:** less slow-wave sleep and **short REM latency**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Persistent nonsuppression",
              "text": "**Dexamethasone nonsuppression** or a **blunted TSH response** that lasts after remission signals a high risk of **relapse**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Absence proves little",
              "text": "Normal state markers do not exclude a serious or heritable mood disorder. **Bipolar depression** and early-onset chronic depression show these markers relatively **less** often."
            },
            {
              "type": "update",
              "year": 2019,
              "title": "The serotonin transporter gene did not hold up",
              "text": "The short allele of the serotonin transporter promoter repeat (**5-HTTLPR**) was long taught as a trait marker of depression risk. A **2019** analysis of the **18** most-studied candidate genes in samples of **62,138 to 443,264** people found **no support** for it, alone or in interaction with stress. Genome-wide studies instead find hundreds of loci of very small effect (see section 13.8a).",
              "source": "Border 2019, No support for historical candidate gene hypotheses for major depression"
            }
          ]
        }
      ]
    }
  ]
});
