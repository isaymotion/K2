/* Entry 14.5b: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch14-05b", "guide", {
  "intro": "Brain imaging has mapped how fear is learned, controlled and, in anxiety disorders, poorly contained. This entry explains the main structural and functional methods, then sets out the findings in panic disorder, specific phobias, social anxiety disorder and generalized anxiety disorder. It ends with the developing brain, where risk, sensitive periods and early treatment matter most. All of the findings are differences between groups, not diagnostic tests.",
  "objectives": [
    "Match each imaging method to what it measures, from volumetric MRI and DTI to PET, fMRI, EEG and MEG",
    "Distinguish neutral state, symptom provocation and activation designs, and a mechanism from a predictor",
    "Explain the roles of the hippocampus and ventromedial prefrontal cortex in context and extinction, and the limits of the amygdala evidence in people",
    "Compare the three hypotheses for spontaneous panic attacks",
    "Contrast the imaging profiles of panic disorder, specific phobia, social anxiety disorder and generalized anxiety disorder",
    "Describe how brain responses change with exposure therapy, CBT and medication",
    "Explain how uneven brain maturation, sensitive periods and behavioral inhibition relate to anxiety in youth"
  ],
  "parts": [
    {
      "title": "Imaging methods, fear learning, panic disorder and specific phobias",
      "sections": [
        {
          "id": "s1405b-a1",
          "title": "Imaging tools: structure and function",
          "blocks": [
            {
              "type": "p",
              "text": "Brain imaging in anxiety and stress-related disorders asks two kinds of question. **Structural** imaging asks how big, what shape and what tissue makeup a region has, and how those features track with symptoms. **Functional** imaging asks what the region is doing, and when."
            },
            {
              "type": "table",
              "caption": "Structural imaging methods",
              "head": [
                "Method",
                "What it measures",
                "How it works"
              ],
              "rows": [
                [
                  "**Volumetric MRI (vMRI)**",
                  "Regional **size** and features of **shape**",
                  "Software outlines chosen regions on high-resolution MRI, with **automated or semiautomated** segmentation"
                ],
                [
                  "Cortical parcellation",
                  "Sub-regions of the cortex",
                  "Divides the cortical sheet into smaller labelled areas"
                ],
                [
                  "**Cortical thickness** analysis",
                  "Depth of the cortical sheet",
                  "Automated measurement on structural MRI"
                ],
                [
                  "**Voxel-based morphometry (VBM)**",
                  "Where brain structure differs, voxel by voxel",
                  "Automated; infers differences from **signal intensity**"
                ],
                [
                  "**Diffusion tensor imaging (DTI)**",
                  "How orderly and myelinated the **white matter tracts** are",
                  "Uses the degree of directional water diffusion, reported as **fractional anisotropy (FA)**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "White matter means DTI",
              "text": "Gray matter size, shape and thickness come from structural MRI methods. **White matter tract** measures come from **DTI**, and the usual number is **fractional anisotropy**. A study that reports FA in the uncinate fasciculus is describing a tract, not a nucleus."
            },
            {
              "type": "table",
              "caption": "Functional imaging methods",
              "head": [
                "Method",
                "Signal measured"
              ],
              "rows": [
                [
                  "**PET**",
                  "With tracers: **glucose metabolism**, or **regional cerebral blood flow (rCBF)**"
                ],
                [
                  "**fMRI**",
                  "**Blood oxygenation level-dependent (BOLD)** signal change"
                ],
                [
                  "**EEG**",
                  "Changes in **electrical potentials** produced by brain activity"
                ],
                [
                  "**Magnetoencephalography (MEG)**",
                  "Changes in the **external magnetic field** produced by brain activity"
                ]
              ]
            },
            {
              "type": "p",
              "text": "PET and fMRI read blood flow, fuel use or oxygenation. EEG and MEG read electrical and magnetic signals. SPECT, another tracer method, also appears in panic provocation research."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "The scan catches a state of mind",
              "text": "Functional results depend on what the person is **thinking, feeling and doing** when the tracer spreads or the images are acquired. An anxious wait in the scanner and a calm one can give different pictures. Good studies control this state or manipulate it on purpose."
            },
            {
              "type": "list",
              "title": "Questions to ask of any imaging paper",
              "items": [
                "Is the finding about **structure** (volume, thickness, density, FA) or **function** (rCBF, metabolism, BOLD, connectivity)?",
                "What was the person's **state** during the scan: resting, symptomatic or performing a task?",
                "Who was compared: patients against **healthy controls**, or the same people in **two conditions**?",
                "Was there one scan, or were people followed **over time**?"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Group findings are not tests",
              "text": "Imaging results in anxiety disorders are **average differences between groups**. They help build models of illness. They do **not** diagnose the patient in front of you, and a normal scan does not rule out an anxiety disorder."
            }
          ]
        },
        {
          "id": "s1405b-a2",
          "title": "Study designs: rest, provocation and activation",
          "blocks": [
            {
              "type": "p",
              "text": "Because brain activity shifts with mental state, researchers choose the state they scan. Three functional designs recur, and each one answers a different question."
            },
            {
              "type": "table",
              "caption": "Three functional imaging paradigms compared",
              "wide": true,
              "head": [
                "Paradigm",
                "What happens in the scanner",
                "Main comparison",
                "Question it answers"
              ],
              "rows": [
                [
                  "**Neutral state**",
                  "A nonspecific continuous task, or nominal **rest**",
                  "**Between groups**",
                  "Do patients differ from controls when momentary state is set aside?"
                ],
                [
                  "**Symptom provocation**",
                  "One scan while **symptomatic**, one in a **control condition**",
                  "Within group, plus **group-by-condition** interaction",
                  "Which regions mediate the **symptomatic state**? Do patients react differently from controls?"
                ],
                [
                  "**Cognitive/behavioral activation**",
                  "A designed **task** that engages a chosen brain system",
                  "Within group, plus **group-by-condition** interaction",
                  "Which regions carry out this function, and is the system **intact** or differently responsive in patients?"
                ]
              ]
            },
            {
              "type": "defs",
              "title": "Ways to bring on symptoms",
              "items": [
                [
                  "Behavioral challenge",
                  "The person meets a cue or situation that **sets off symptoms**, such as a phobic picture."
                ],
                [
                  "Pharmacological challenge",
                  "A **substance** is given to induce or worsen symptoms."
                ],
                [
                  "Spontaneous capture",
                  "No provocation is added. The design tries to **catch symptoms that arise on their own**, such as an unprompted panic attack."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Rest, symptoms or task",
              "text": "Lying at rest is a **neutral state** design. Inducing fear is **symptom provocation**. Performing a task built to engage a chosen circuit is **cognitive/behavioral activation**, which gains **sensitivity and specificity** by targeting one system."
            },
            {
              "type": "h",
              "text": "Adding time: longitudinal studies"
            },
            {
              "type": "p",
              "text": "Any of the three designs can be repeated over time."
            },
            {
              "type": "table",
              "caption": "Two uses of longitudinal imaging",
              "head": [
                "Study type",
                "Who is scanned and when",
                "What it can show"
              ],
              "rows": [
                [
                  "**Developmental**",
                  "Young people with a disorder, or **at risk** for it, across **childhood and adolescence**",
                  "How brain measures change with age"
                ],
                [
                  "**Treatment**",
                  "Patients **before and after** treatment",
                  "Changes that go with **symptom improvement**, and baseline features that **predict response**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Mechanism or predictor?",
              "text": "Treatment studies answer two separate questions. A change from **before to after** treatment that goes with improvement may point to a **mechanism**. A feature present **before** treatment that forecasts who improves is a **predictor**. One finding does not prove the other."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "What a resting scan leaves out",
              "text": "A neutral state study compares groups without much regard for **momentary state**. It cannot, by its design, show which regions drive an acute symptom. That needs a **symptomatic scan** set against a **control condition**."
            },
            {
              "type": "steps",
              "title": "Matching the design to the question",
              "items": [
                [
                  "Baseline difference between groups",
                  "Choose a **neutral state** scan."
                ],
                [
                  "Anatomy of an acute symptom",
                  "Choose **symptom provocation**, with a control condition."
                ],
                [
                  "Integrity of a known system",
                  "Choose an **activation task** that engages it."
                ],
                [
                  "Effect of age or treatment",
                  "Repeat the scan in a **longitudinal** design."
                ]
              ]
            }
          ]
        },
        {
          "id": "s1405b-a3",
          "title": "Human fear conditioning and extinction",
          "blocks": [
            {
              "type": "p",
              "text": "Healthy volunteers can learn fear in a scanner. A cue that predicts an unpleasant event (**CS+**) is compared with a cue that does not (**CS−**). Studies usually add a body measure such as **skin conductance** as an index of conditioned fear. The human results broadly match animal work and point to three regions: the **amygdala**, the **ventromedial prefrontal cortex (vmPFC)** and the **hippocampus**."
            },
            {
              "type": "table",
              "caption": "Three regions in human fear learning",
              "head": [
                "Region",
                "Main role",
                "Evidence in people"
              ],
              "rows": [
                [
                  "**Amygdala**",
                  "Acquiring conditioned fear",
                  "More active to the CS+ than the CS− in many studies; its activation during acquisition correlates with the fear response (see the update)"
                ],
                [
                  "**vmPFC**, especially the **pregenual ACC (pgACC)**",
                  "**Extinction** and keeping it",
                  "Active, and connected with the amygdala, especially in extinction; predicts how well extinction is **retained**"
                ],
                [
                  "**Hippocampus**",
                  "**Context**",
                  "Active when context is learned and when extinction memory depends on context; lesions disturb context-driven return of fear"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "Phases of a fear-learning study",
              "items": [
                [
                  "Acquisition",
                  "The CS+ comes to signal threat. Many studies report that amygdala activation rises and tracks the conditioned response (see the update)."
                ],
                [
                  "Extinction",
                  "The cue no longer brings the threat. The **vmPFC** and its link with the amygdala come into play."
                ],
                [
                  "Extinction recall",
                  "Testing after a **24-hour delay** shows whether extinction held. **vmPFC** activation predicts retention and correlates with amygdala activation."
                ],
                [
                  "Reinstatement",
                  "Extinguished fear can come back in a given context. This step is **impaired** in people with **hippocampal lesions**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Who does what in fear learning",
              "text": "Context: **hippocampus**. Extinction: **vmPFC**. Do not answer \"amygdala\" for a reliable human imaging marker of fear learning, because pooled studies find **no reliable amygdala response** (see the update). The vmPFC finding fits preclinical work in which the **infralimbic cortex (IL)** inhibits the amygdala during extinction recall."
            },
            {
              "type": "h",
              "text": "Structure and memory updating"
            },
            {
              "type": "list",
              "items": [
                "In one study, **cortical thickness** at a specific spot in the **medial orbitofrontal cortex (OFC)** correlated **directly** with extinction recall: thicker cortex went with stronger recall.",
                "**Memory reconsolidation** looks different from extinction. Human imaging suggests it is mediated mainly by the amygdala and may not need prefrontal engagement.",
                "Both **imaging** and **lesion** studies support the hippocampal role in contextual learning."
              ]
            },
            {
              "type": "table",
              "caption": "Extinction compared with reconsolidation",
              "head": [
                "Feature",
                "Extinction and its recall",
                "Reconsolidation"
              ],
              "rows": [
                [
                  "Main region",
                  "**vmPFC** acting with the amygdala",
                  "Primarily the amygdala"
                ],
                [
                  "Prefrontal role",
                  "**Yes**; predicts retention",
                  "May not be required"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Why context matters in fear",
              "text": "Fear that returns in one place and not another is a **contextual** effect. It brings the **hippocampus** into the picture, alongside the amygdala and the vmPFC."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Healthy volunteers first",
              "text": "These results come mostly from **healthy people**. They map the normal circuit and supply **tools** for studying patients. They do not by themselves show that the circuit is faulty in any anxiety disorder."
            },
            {
              "type": "update",
              "year": 2016,
              "title": "Pooled imaging does not show a reliable amygdala response",
              "text": "**In people the picture is less clear.** A meta-analysis of 27 imaging studies (677 people; **Fullana 2016**) found a consistent fear-learning network but **no reliable amygdala response**. A later pooled analysis (2021) agreed: the learned threat cue activated the **anterior insula, midcingulate cortex, thalamus and bed nucleus**, and not the amygdala. Lesion and animal work still supports a role for the amygdala. Do not call it the brain's fear center.",
              "source": "Fullana 2016, Neural signatures of human fear conditioning (Mol Psychiatry); Mega-analysis of amygdala responses in human fear learning (J Neurosci 2021)"
            }
          ]
        },
        {
          "id": "s1405b-a4",
          "title": "Emotional and cognitive probes",
          "blocks": [
            {
              "type": "p",
              "text": "Task studies use pictures, words and stories to engage emotion and attention circuits. The commonest stimuli are **emotional faces**. People have a lifetime of experience with faces, and expressions bring useful information about the surroundings. For this reason facial expressions can be thought of as **conditioned stimuli**."
            },
            {
              "type": "h",
              "text": "Faces and the amygdala"
            },
            {
              "type": "table",
              "caption": "How the amygdala responds to faces",
              "head": [
                "Expression",
                "Response",
                "Proposed reason"
              ],
              "rows": [
                [
                  "**Fearful**",
                  "Appears **greatest**",
                  "Signals **uncertain** threat: its nature or place is unknown"
                ],
                [
                  "**Surprised**",
                  "**Robust**",
                  "**Ambiguous**: what follows could be good or bad"
                ],
                [
                  "**Angry**",
                  "Present",
                  "Signals **direct** threat"
                ],
                [
                  "**Happy** and **neutral**",
                  "Present",
                  "The amygdala is not limited to negative faces"
                ]
              ],
              "note": "Fearful and surprised faces share features such as widened eyes, and both predict an important but unknown event."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Uncertainty drives the amygdala",
              "text": "The amygdala answers to many expressions, even on **passive viewing**. It appears to respond most to **fearful** faces, and one proposed reason is that fear signals **uncertain** threat while anger signals **direct** threat."
            },
            {
              "type": "defs",
              "title": "Useful variations on the face task",
              "items": [
                [
                  "Backward masking",
                  "The viewer is **not explicitly aware** of the face. This separates **automatic** amygdala responses from **top-down** cognitive influence."
                ],
                [
                  "Repeated presentation",
                  "The same kind of stimulus is shown again and again to study how the amygdala response **habituates**."
                ],
                [
                  "International Affective Picture System",
                  "A set of **emotional pictures other than faces**. Emotional pictures also activate the amygdala reliably more than neutral ones."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Faces recruit more than the amygdala. The **visuotemporal cortices** and **prefrontal cortex (PFC)** also take part, so face tasks let researchers study an extended network."
            },
            {
              "type": "h",
              "text": "Attention and conflict"
            },
            {
              "type": "p",
              "text": "Anxiety disorders feature **emotional interference** and **negative attentional bias**: it is hard to ignore threat and hard to turn away from it. Interference tasks probe this. The **ACC** is central to signaling **conflict**."
            },
            {
              "type": "table",
              "caption": "Regions that handle interference",
              "head": [
                "Region",
                "What it tends to do",
                "Example task"
              ],
              "rows": [
                [
                  "Dorsal ACC",
                  "Signals cognitive interference",
                  "**Counting Stroop Task**"
                ],
                [
                  "Ventral ACC",
                  "Signals emotional interference",
                  "**Emotional Counting Stroop Task**"
                ],
                [
                  "**Lateral PFC**",
                  "Boosts **cognitive control** and mediates **attentional bias**",
                  "None named"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Emotional memory and body signals"
            },
            {
              "type": "list",
              "items": [
                "When healthy people read stories, greater **amygdala** activation went with stronger **negative emotional intensity** and with better later **recall** of the story.",
                "**Amygdala and hippocampus** activation during encoding went with better **episodic memory** for pictures, whether **pleasant or aversive**.",
                "So the amygdala's effect on memory may depend on **arousal** or **behavioral salience** in general, and not only on negative emotion as once believed.",
                "**Interoception** is the sense of the body's inner state. It can be heightened in anxiety disorders such as panic disorder, and it is linked to the **insular cortex**.",
                "Interoceptive tasks include sensing one's own **heartbeat**, viewing **disgusted faces** or **disgusting pictures**, and imagining disgust."
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Heartbeat watchers",
              "text": "A patient who notices every heartbeat shows heightened **interoceptive sensitivity**. The region to link with this is the **insula**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Amygdala does not equal fear",
              "text": "An active amygdala does not prove the person is afraid. It also responds to **happy**, **neutral** and **surprised** faces and during encoding of **pleasant** pictures."
            }
          ]
        },
        {
          "id": "s1405b-a5",
          "title": "Panic disorder: circuit models",
          "blocks": [
            {
              "type": "p",
              "text": "Animal work on fear and stress gives a starting hypothesis for human anxiety disorders. The **amygdala** is thought to connect atypically with the **medial prefrontal cortex (mPFC)**, the **hippocampus** or both. The result could be an amygdala that is **intrinsically overreactive**, one that is **poorly restrained from above**, or both. Conditioning and extinction studies support this for **some** anxiety disorders."
            },
            {
              "type": "p",
              "text": "A model of panic disorder has two jobs. It must explain what follows attacks, such as **agoraphobic avoidance**, and it must explain attacks that seem to come from **nowhere**."
            },
            {
              "type": "defs",
              "title": "What needs explaining",
              "items": [
                [
                  "Behavior after attacks",
                  "Avoidance can be explained by **fear learning** and **operant conditioning**."
                ],
                [
                  "Spontaneous attacks",
                  "Three main hypotheses compete. They are set out in the table below."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Three hypotheses for spontaneous panic",
              "wide": true,
              "head": [
                "Hypothesis",
                "Core idea",
                "Proposed fault",
                "Link to a model or region"
              ],
              "rows": [
                [
                  "**Aberrant recruitment**",
                  "A normal anxiety response fires at the wrong time",
                  "**Homeostatic** deficit",
                  "**False suffocation alarm** model; **monoaminergic** dysregulation theories"
                ],
                [
                  "**Failed modulation**",
                  "Minor anxiety grows into an excessive response",
                  "Weak **braking systems**",
                  "**Hippocampus** or other **temporal cortex** regions"
                ],
                [
                  "**Implicit cue**",
                  "The attack is really a fear response to a cue processed **outside awareness**",
                  "**Amygdala** overreaction to subtle cues",
                  "**Hippocampal or parahippocampal** dysfunction may explain the missing awareness"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "False suffocation alarm",
              "text": "The **false suffocation alarm** model belongs with the **homeostatic** hypothesis. In this view normal anxiety circuitry is set off **by mistake**. It is a different idea from the hidden-cue model, in which the amygdala reacts to a **real but unnoticed** trigger."
            },
            {
              "type": "h",
              "text": "Many parts, no single lesion"
            },
            {
              "type": "list",
              "title": "Elements implicated in panic disorder",
              "items": [
                "Dysregulated ascending **noradrenergic** systems, **serotonergic** systems or both",
                "Abnormal **brainstem** sensitivity to panic-inducing substances such as **CO2**",
                "Brain-wide abnormalities of **lactate metabolism**",
                "Abnormal interplay among **hippocampus**, **parahippocampal cortex** and **amygdala**"
              ]
            },
            {
              "type": "steps",
              "title": "How a hidden cue could trigger panic",
              "items": [
                [
                  "Subtle cue",
                  "Something in the surroundings is registered **without awareness**."
                ],
                [
                  "Amygdala",
                  "It **overresponds** to this implicit cue."
                ],
                [
                  "Hippocampal region",
                  "Dysfunction here may leave the context **unrecognized** and the response unchecked."
                ],
                [
                  "Full attack",
                  "A complete fear response follows, and the person calls it **spontaneous**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Asking about 'out of the blue'",
              "text": "A patient may say, honestly, that nothing set off the attack. On the **implicit cue** model a trigger can still exist without being noticed. It is reasonable to ask about the setting, bodily sensations and what came just before."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "These are hypotheses",
              "text": "No single model of spontaneous panic is settled. The implicated parts are **broad and disparate**, so avoid telling a patient that one region or one transmitter **causes** panic."
            }
          ]
        },
        {
          "id": "s1405b-a6",
          "title": "Panic disorder: imaging findings",
          "blocks": [
            {
              "type": "p",
              "text": "Between attacks, people with panic disorder often live with mild to moderate chronic anxiety, called **anticipatory anxiety**. Resting scans look for its brain correlates, and provocation scans look at symptoms as they happen."
            },
            {
              "type": "table",
              "caption": "Functional findings in panic disorder",
              "wide": true,
              "head": [
                "Condition",
                "Increased",
                "Decreased",
                "Notes"
              ],
              "rows": [
                [
                  "**Rest** (PET and fMRI)",
                  "ACC-precuneus functional connectivity",
                  "None listed",
                  "Hippocampus, parahippocampal gyrus and superior temporal gyrus are altered, with no single direction stated; cause or result of anxiety is **unclear**"
                ],
                [
                  "**Drug-induced attack** (SPECT and PET)",
                  "rCBF in **putamen** and **ACC**",
                  "**Global** CBF and **frontal** rCBF",
                  "Mixed; **insula** rCBF up in some studies and down in others"
                ],
                [
                  "**Panic-related** imagery or pictures",
                  "**Inferior frontal cortex, cingulate, OFC, hippocampus, insula, striatum**",
                  "None listed",
                  "Found with disorder-specific stimuli"
                ],
                [
                  "**Emotional faces**",
                  "**Amygdala** and **insula**",
                  "**vmPFC** and **ACC**",
                  "Mixed, above all for **amygdala** and **ACC**"
                ],
                [
                  "**Unpredictable** aversive stimuli",
                  "**Insula**",
                  "None listed",
                  "Not seen when the stimuli are **predictable**"
                ]
              ],
              "note": "The drug-challenge pattern is in patients who panicked, compared with healthy controls and with patients who did not panic. Overall, panic disorder is also associated with reduced activity across wide areas of cortex, such as the PFC."
            },
            {
              "type": "list",
              "title": "Attacks caught by chance in the scanner",
              "items": [
                "One case: **lower** rCBF in the ACC, subgenual PFC, anterior temporal cortex and right OFC.",
                "Another: **higher** activity in the amygdala, insula and PFC.",
                "A third: **higher** PFC activity.",
                "With so few people and such different results, **no firm pattern** emerges."
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Insula and unpredictability",
              "text": "In panic disorder the **insula** overresponds to aversive events that are **unpredictable**, not to predictable ones. This fits the **intolerance of uncertainty** seen across anxiety disorders."
            },
            {
              "type": "h",
              "text": "Treatment studies"
            },
            {
              "type": "table",
              "caption": "Imaging and treatment in panic disorder",
              "head": [
                "Finding",
                "Treatment",
                "Type of evidence"
              ],
              "rows": [
                [
                  "Higher **FA in the uncinate fasciculus** after remission",
                  "**Medication**, compared with nonmedicated patients",
                  "Possible mechanism"
                ],
                [
                  "Lower **inferior frontal gyrus (IFG)** activation after remission",
                  "**CBT**",
                  "Possible mechanism"
                ],
                [
                  "Greater **IFG connectivity** with lateral PFC, mPFC, hippocampus and amygdala",
                  "**CBT**",
                  "Possible mechanism"
                ],
                [
                  "Stronger **negative ACC-amygdala connectivity at baseline**",
                  "Both **medication and CBT**",
                  "**Predictor** of response"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Together these studies suggest that changes in **frontolimbic connections** may underlie successful treatment."
            },
            {
              "type": "h",
              "text": "Structural findings"
            },
            {
              "type": "table",
              "caption": "Brain structure in panic disorder compared with healthy controls",
              "head": [
                "Direction",
                "Regions"
              ],
              "rows": [
                [
                  "**Smaller** volume",
                  "**OFC**, **putamen**, whole **temporal lobe**"
                ],
                [
                  "**Larger** volume",
                  "Insula and **brainstem**"
                ],
                [
                  "**Lower gray matter density**",
                  "**Parahippocampal cortex**"
                ],
                [
                  "**Inconsistent**",
                  "**Amygdala**: smaller volume may go with worse anxiety, while other studies find no abnormality"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "The temporal lobe thread",
              "text": "Resting activity and brain structure both point to the **hippocampal and parahippocampal** region. Temporal lobe faults could weaken **top-down control of the amygdala**, and may help explain why some people develop **panic disorder after a first attack**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "State or trait?",
              "text": "Altered resting activity might **create** chronic anxiety or merely **reflect** it. Resting studies so far cannot tell which."
            }
          ]
        },
        {
          "id": "s1405b-a7",
          "title": "Specific phobias: functional imaging",
          "blocks": [
            {
              "type": "p",
              "text": "Specific phobias are modelled as faulty appraisal of things that may be **threatening, anxiety-provoking or disgusting**. Early theories centered on the **amygdala**, because it mediates both **innate and conditioned fear**. Human imaging has since moved attention to its partners: the **anterior paralimbic regions** and the **sensory cortices**."
            },
            {
              "type": "table",
              "caption": "Strength of evidence for raised activation to phobic stimuli",
              "head": [
                "Evidence from meta-analyses",
                "Regions"
              ],
              "rows": [
                [
                  "**Consistent**",
                  "**Insula** and **amygdala**"
                ],
                [
                  "**Preliminary**",
                  "**ACC, OFC, thalamus and cerebellum**"
                ]
              ],
              "note": "Most studies used symptom provocation with fMRI or PET and phobia-related stimuli."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Only the phobic cue",
              "text": "In specific phobia the amygdala overreacts to **phobic** stimuli. Studies with **nonphobic** stimuli such as emotional faces have **not** found a heightened response. The overreaction appears **selective**."
            },
            {
              "type": "h",
              "text": "Phasic and sustained fear"
            },
            {
              "type": "p",
              "text": "One study showed people with **spider phobia** pictures of spiders or neutral pictures. The timing was either predictable or unpredictable."
            },
            {
              "type": "table",
              "caption": "Two kinds of phobic fear in spider phobia (one study)",
              "head": [
                "Feature",
                "Phasic fear",
                "Sustained fear"
              ],
              "rows": [
                [
                  "Condition",
                  "**Predictable** pictures",
                  "**Unpredictable** pictures"
                ],
                [
                  "Raised activation",
                  "**Amygdala**",
                  "**BNST** (bed nucleus of the stria terminalis) plus **ACC**"
                ],
                [
                  "Clinical meaning",
                  "**Acute fear**",
                  "**Sustained anxiety**"
                ]
              ],
              "note": "Patients also had stronger BNST-amygdala functional connectivity than healthy controls. The sharp split between the two regions is disputed (see the update)."
            },
            {
              "type": "h",
              "text": "Weaker cortical control"
            },
            {
              "type": "p",
              "text": "Poor regulation by the cortex, or poor connections between cortical and limbic areas, may feed the overreaction. A **cognitive reappraisal** study compared spider pictures with other aversive pictures."
            },
            {
              "type": "table",
              "caption": "Emotion regulation in spider phobia compared with controls (one study)",
              "head": [
                "Type of regulation",
                "Instruction",
                "Reduced activation in patients"
              ],
              "rows": [
                [
                  "**Automatic**",
                  "Simply look",
                  "**vmPFC**"
                ],
                [
                  "**Effortful**",
                  "Actively turn the emotion down",
                  "**Dorsal ACC (dACC) and dorsomedial PFC (dmPFC)**"
                ]
              ],
              "note": "Both reductions were for spider pictures relative to aversive pictures without spiders. An up-regulation instruction was also part of the task."
            },
            {
              "type": "h",
              "text": "Shared and subtype-specific patterns"
            },
            {
              "type": "table",
              "caption": "Spider phobia and blood-injection-injury phobia",
              "head": [
                "Feature",
                "Spider",
                "Blood-injection-injury"
              ],
              "rows": [
                [
                  "Time to peak amygdala response",
                  "**Faster** than controls",
                  "**Faster** than controls"
                ],
                [
                  "Regions that may be more involved",
                  "**dACC and insula**",
                  "**Thalamus, PFC and occipito-temporo-parietal** areas"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The **sensory association cortex** that becomes more active matches the **sense** involved in the symptoms. The amygdala projects to sensory cortex, and this input **tunes** it, making it more responsive under threat."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Seeing spiders everywhere",
              "text": "Amygdala input can **facilitate** sensory cortex during threat. This offers a way to explain to a patient why a feared object seems to stand out so sharply."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not blame the amygdala alone",
              "text": "The amygdala is crucial, but the evidence more directly implicates the **anterior insula** and **sensory association cortex**, along with disrupted **cortical control**. Several contrasts here rest on **single studies**."
            },
            {
              "type": "update",
              "year": 2016,
              "title": "Brief fear and lasting anxiety: one system, not two",
              "text": "The sharp split, **central amygdala for brief fear and bed nucleus for lasting anxiety**, is disputed. **Shackman and Fox (2016)** reviewed rodent, monkey and human work and concluded that **both regions respond to both kinds of threat** and work as one system. Learn the split as an influential model, not a settled fact.",
              "source": "Shackman and Fox 2016, Contributions of the central extended amygdala to fear and anxiety"
            }
          ]
        },
        {
          "id": "s1405b-a8",
          "title": "Specific phobias: exposure and brain structure",
          "blocks": [
            {
              "type": "p",
              "text": "Exposure therapy lets researchers watch a phobia circuit change. A **meta-analysis** linked exposure for specific phobias with **lower** activation in **limbic regions, cerebellum and frontal cortex**. A longitudinal study of **spider phobia** adds the time course. Its patients had **one** exposure session of **3 hours or less**."
            },
            {
              "type": "steps",
              "title": "Brain response before and after one exposure session",
              "items": [
                [
                  "Before treatment",
                  "Phobic pictures, compared with neutral ones, raise activity in the **amygdala, insula and ACC**."
                ],
                [
                  "Shortly after",
                  "Amygdala activation **falls** and **prefrontal** engagement **rises**."
                ],
                [
                  "Six months later",
                  "Amygdala activation is **still low**, but the extra prefrontal engagement is **gone**."
                ]
              ]
            },
            {
              "type": "p",
              "text": "The pattern suggests a **lasting reorganization** of the response to the feared object. Limbic activity settles, and the prefrontal cortex no longer has to hold it down."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Prefrontal help is temporary",
              "text": "After successful exposure, **reduced amygdala** activation **persists at 6 months**. Increased **prefrontal** engagement is seen **early only**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "An early marker of later benefit",
              "text": "**Lower visual cortex** activation soon after the session predicted **better outcome 6 months later**. This is a group result from a single study, not a test for choosing or ending treatment."
            },
            {
              "type": "h",
              "text": "Structural findings by subtype"
            },
            {
              "type": "table",
              "caption": "Brain structure in specific phobia subtypes",
              "head": [
                "Subtype",
                "Change",
                "Regions"
              ],
              "rows": [
                [
                  "**Animal** phobias",
                  "**Thicker** cortex",
                  "**pgACC, insula and posterior cingulate cortex**"
                ],
                [
                  "**Dental** phobia",
                  "**More gray matter volume**",
                  "**Subgenual ACC (sgACC), insula, OFC and PFC**"
                ],
                [
                  "**Spider** phobia",
                  "**Thinner** cortex",
                  "**ACC**"
                ],
                [
                  "**Spider** phobia",
                  "**Smaller** volume",
                  "**Amygdala**; smaller size goes with **more severe** symptoms"
                ]
              ],
              "note": "Dental phobia is grouped here as a subtype of blood-injection-injury phobia."
            },
            {
              "type": "p",
              "text": "The differences between subtypes may reflect the **complex circuits** needed to represent such varied kinds of feared object."
            },
            {
              "type": "list",
              "title": "Putting specific phobia together",
              "items": [
                "The system that appraises and answers **specific threat cues** is **hypersensitive**, and the **amygdala** is central to it.",
                "The **anterior insula** and the **sensory association cortex** for the relevant sense are also active.",
                "Disturbed interaction with **cortical regions for emotion regulation** may explain why the response is not contained."
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Findings do not line up neatly",
              "text": "Animal phobias as a group show a **thicker** pgACC, while spider phobia, itself an animal phobia, shows a **thinner** ACC. Keep each result tied to the **subtype and region** studied."
            }
          ]
        }
      ]
    },
    {
      "title": "Social Anxiety, Generalized Anxiety and the Developing Brain",
      "sections": [
        {
          "id": "s1405b-b1",
          "title": "Social Anxiety Disorder: Brain Function",
          "blocks": [
            {
              "type": "p",
              "text": "Social anxiety disorder (**SAD**) is modeled much like specific phobia: one class of stimulus is treated as too threatening. In SAD that class is **social stimuli**, such as faces, scrutiny and criticism."
            },
            {
              "type": "defs",
              "title": "Two explanations for social sensitivity",
              "items": [
                [
                  "Threat sensitivity",
                  "The person is over-responsive to **social threat or scrutiny**."
                ],
                [
                  "Novelty plus low reward",
                  "The person reacts strongly to **new social stimuli**, and positive social stimuli carry **less reward value** than usual."
                ]
              ]
            },
            {
              "type": "list",
              "title": "How SAD is studied in the scanner",
              "items": [
                "**Face tasks:** most experiments show faces and vary their **valence, arousal and novelty**.",
                "**Symptom provocation:** people face a **public speaking** challenge or look at **contemptuous faces**.",
                "**Attention tasks:** these compare attention to the **self** with attention to **others**."
              ]
            },
            {
              "type": "h",
              "text": "The main finding: an overactive amygdala"
            },
            {
              "type": "p",
              "text": "Provocation studies with both **PET and fMRI** consistently find more **amygdala** activity in patients than in healthy controls. The increase appears with facial expressions of **low as well as high intensity**. This suggests that a fairly weak social signal may be enough to switch the amygdala on. In several studies, more amygdala activation went with **more severe** social anxiety."
            },
            {
              "type": "table",
              "caption": "Functional findings in SAD compared with healthy controls",
              "head": [
                "Region or link",
                "Finding",
                "Strength of evidence"
              ],
              "rows": [
                [
                  "Amygdala",
                  "**Higher** activity to social stimuli",
                  "Consistent across provocation studies"
                ],
                [
                  "Insula",
                  "**Higher** activation to emotional stimuli",
                  "Also implicated"
                ],
                [
                  "Striatum",
                  "**Lower** activation during **implicit learning**",
                  "Also implicated"
                ],
                [
                  "Orbitofrontal cortex (OFC), anterior cingulate (ACC), medial prefrontal cortex (mPFC), parahippocampal gyrus",
                  "Altered function",
                  "**Preliminary**"
                ],
                [
                  "Frontolimbic connections",
                  "**Weaker**; may explain the strong amygdala and insula reactions",
                  "From connectivity analyses"
                ]
              ]
            },
            {
              "type": "h",
              "text": "The response is selective for social material"
            },
            {
              "type": "table",
              "caption": "What does and does not trigger the exaggerated response in SAD",
              "head": [
                "Comparison",
                "Exaggerated response",
                "No exaggerated response"
              ],
              "rows": [
                [
                  "Type of stimulus",
                  "**Human faces** (amygdala)",
                  "**Aversive odors**"
                ],
                [
                  "Type of comment",
                  "**Criticism of the self** (amygdala and mPFC)",
                  "Criticism of **other people**; neutral or positive remarks about anyone"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The second row suggests that people with SAD may have particular trouble processing **criticism or judgment aimed at themselves**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Signature of SAD",
              "text": "**Amygdala hyperreactivity to social stimuli**, often in step with symptom severity, and possibly **weaker frontolimbic connectivity**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Mild faces count",
              "text": "Because **low-intensity** expressions can also drive the amygdala in SAD, a slightly unfriendly look may matter to a patient. It is reasonable to ask about small social cues as well as major performances."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Group findings are not a test",
              "text": "These are **average differences between groups**. Amygdala activation on a scan does not diagnose SAD in one person."
            }
          ]
        },
        {
          "id": "s1405b-b2",
          "title": "Social Anxiety Disorder: Treatment and Structure",
          "blocks": [
            {
              "type": "p",
              "text": "Treatment studies ask two different questions. One is **what changes** in the brain when treatment works (a mechanism). The other is **what the brain looks like beforehand** in people who will respond (a predictor)."
            },
            {
              "type": "h",
              "text": "What changes with CBT"
            },
            {
              "type": "p",
              "text": "Cognitive-behavioral therapy (**CBT**) was compared with a **wait-list** control condition. Patients were scanned during **cognitive reappraisal**, which means rethinking a situation to change how it feels."
            },
            {
              "type": "list",
              "title": "Changes seen after CBT but less so on the wait list",
              "items": [
                "A larger fall in **negative emotion**.",
                "More activation in the dorsolateral and dorsomedial prefrontal cortex (**dlPFC and dmPFC**).",
                "Stronger **negative dmPFC-amygdala connectivity**, which fits with better cortical control of the amygdala.",
                "**Earlier** onset of dmPFC activation."
              ]
            },
            {
              "type": "h",
              "text": "What predicts response to CBT"
            },
            {
              "type": "list",
              "items": [
                "Activation of the **PFC and amygdala** before treatment.",
                "**Amygdala-ACC** functional connectivity before treatment.",
                "**Greater capacity to regulate** emotional reactions to faces at baseline. These patients are more likely to benefit."
              ]
            },
            {
              "type": "p",
              "text": "Neural measures improved prediction **beyond clinical measures alone**. This is why imaging is discussed as a possible tool for **personalized medicine**."
            },
            {
              "type": "table",
              "caption": "Mechanism and predictor studies in SAD",
              "head": [
                "Question",
                "When measured",
                "Key result"
              ],
              "rows": [
                [
                  "How does CBT work?",
                  "Change from before to after",
                  "More **dlPFC and dmPFC** activity; stronger negative **dmPFC-amygdala** coupling"
                ],
                [
                  "Who will respond to CBT?",
                  "**Before** treatment",
                  "**PFC and amygdala** activation; **amygdala-ACC** connectivity; better baseline regulation"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Structural findings"
            },
            {
              "type": "p",
              "text": "Fractional anisotropy (**FA**) is a diffusion imaging measure of white matter. The **uncinate fasciculus** shows **lower FA** in SAD. This matches the weaker **amygdala-OFC** functional connectivity seen with fMRI."
            },
            {
              "type": "table",
              "caption": "Structural findings in SAD",
              "head": [
                "Measure",
                "Direction",
                "Regions"
              ],
              "rows": [
                [
                  "FA (white matter)",
                  "**Lower**",
                  "**Uncinate fasciculus**"
                ],
                [
                  "Cortical thickness",
                  "**Greater**",
                  "Areas including the **insula, ACC, parietal cortex and dlPFC**"
                ],
                [
                  "Gray matter volume",
                  "**Lower**",
                  "Areas such as the **cerebellum, lateral OFC and parahippocampus**"
                ]
              ],
              "note": "The largest study of deep brain volumes found only very small differences (see the update)."
            },
            {
              "type": "h",
              "text": "Putting SAD together"
            },
            {
              "type": "p",
              "text": "The data fit a model in which the **system that evaluates faces** is too sensitive to social threat or salience. **Weakened cortical control** may be part of the reason. Changes in frontolimbic connectivity may be how effective treatment works."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "White matter in SAD",
              "text": "**Lower FA in the uncinate fasciculus** pairs with **weaker amygdala-OFC functional connectivity**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Regulation is a strength to build on",
              "text": "Patients who could already regulate their reaction to faces tended to gain **more** from CBT. CBT itself went with **stronger prefrontal engagement** during reappraisal."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Volume differences are very small",
              "text": "In the largest study of deep brain volumes in SAD, effects were **tiny** and **adolescents did not differ** from controls (see the update). Do not describe SAD as a shrunken brain, and do not look for it on one patient's scan."
            },
            {
              "type": "update",
              "year": 2023,
              "title": "Brain volume in social anxiety: very small differences",
              "text": "The largest study so far (**ENIGMA-Anxiety, 2023**: **1,115 patients, 2,775 controls**) measured deep brain volumes. People with social anxiety disorder had a slightly **smaller putamen**, and adults a slightly **larger pallidum**. Effects were tiny (about **0.1 to 0.16** standard deviations), and **adolescents did not differ** from controls. Small studies often report larger changes.",
              "source": "Groenewold 2023, subcortical volumes in social anxiety disorder (ENIGMA-Anxiety)"
            }
          ]
        },
        {
          "id": "s1405b-b3",
          "title": "Generalized Anxiety Disorder: Amygdala and BNST",
          "blocks": [
            {
              "type": "p",
              "text": "Neural models of generalized anxiety disorder (**GAD**) are **newer** and have received **less attention** than models of the other anxiety disorders. Fear learning is part of them, but it is not enough. A good model must also explain why fear in GAD is **overgeneralized**."
            },
            {
              "type": "list",
              "title": "Features that imaging studies of GAD target",
              "items": [
                "**Emotion dysregulation**.",
                "**Excessive worry**.",
                "**Overgeneralization of conditioned fear**."
              ]
            },
            {
              "type": "p",
              "text": "GAD often occurs with **major depressive disorder (MDD)** and with other anxiety disorders, which makes its circuits hard to isolate. Researchers deal with this by recruiting people with **'pure' GAD**, or by comparing patients who have **only GAD** with those who have comorbid disorders."
            },
            {
              "type": "h",
              "text": "The amygdala: mixed results"
            },
            {
              "type": "list",
              "items": [
                "Some fMRI studies find **no difference**, or even **less** amygdala reactivity to **fearful faces**.",
                "Other evidence points to **nonspecific hyperreactivity**. The amygdala responds more to **negative and neutral** stimuli alike.",
                "In emotional interference tasks, the increase appears on **congruent and incongruent** trials."
              ]
            },
            {
              "type": "h",
              "text": "The BNST: sustained anxiety"
            },
            {
              "type": "p",
              "text": "The **BNST** (bed nucleus of the stria terminalis) has a role in **sustained anxiety**. Two kinds of study suggest that it is altered in GAD."
            },
            {
              "type": "table",
              "caption": "Two studies of the amygdala and BNST in GAD",
              "head": [
                "Task",
                "Amygdala",
                "BNST"
              ],
              "rows": [
                [
                  "**Gambling** task with high uncertainty about losing money",
                  "**Lower** activation than controls",
                  "**Higher** activation, with higher sustained arousal"
                ],
                [
                  "**Waiting for a threat** (anticipation)",
                  "**Elevated, brief (phasic)** activity",
                  "**Elevated, sustained** activity that starts after a **delay**"
                ]
              ]
            },
            {
              "type": "steps",
              "title": "A possible sequence in GAD",
              "items": [
                [
                  "Threat is expected",
                  "The **amygdala** gives a short, phasic response."
                ],
                [
                  "Amygdala disengages",
                  "Its response to the acute stress or expected threat may end **early**."
                ],
                [
                  "BNST takes over",
                  "BNST activity rises later and **stays up**."
                ],
                [
                  "Anxiety persists",
                  "The result is a **sustained** anxious state."
                ]
              ]
            },
            {
              "type": "p",
              "text": "In the threat anticipation study (Fig. 14.5-3), the BNST effect was found in models whose onset was delayed by **at least 4 seconds**. The best estimate of the delay was about **6 to 7 seconds** (peak of the fitted curve **6.69 seconds**). The measure was activity while waiting for **threat minus neutral** events, in patients compared with healthy controls."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "GAD and the BNST",
              "text": "Amygdala findings in GAD are **inconsistent**. The **BNST** appears to play the critical role in its **sustained** anxiety."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Phasic and sustained",
              "text": "An influential model links the **amygdala** with the quick alarm and the **BNST** with the long wait. It helps explain hours of worry, but the sharp split is **disputed** (see the update on brief fear and lasting anxiety)."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Check comorbidity first",
              "text": "A GAD imaging result may really reflect **MDD** or another anxiety disorder unless the study recruited pure GAD or **controlled for comorbidity**."
            }
          ]
        },
        {
          "id": "s1405b-b4",
          "title": "Generalized Anxiety Disorder: Worry, Generalization and Control",
          "blocks": [
            {
              "type": "p",
              "text": "Patients with GAD seem to have **impaired prefrontal function**. This fits the clinical picture of worry that does not stop. Three lines of work show it: worry induction, fear generalization and emotion regulation tasks."
            },
            {
              "type": "h",
              "text": "Worry that does not switch off"
            },
            {
              "type": "p",
              "text": "The dorsal anterior cingulate (**dACC**) and **dmPFC** belong to what is called the **aversive amplification circuit**. When people were made to worry, **both** patients and healthy controls activated it. The difference came afterward, in resting scans."
            },
            {
              "type": "table",
              "caption": "Response to a worry induction",
              "head": [
                "Phase",
                "Healthy controls",
                "GAD"
              ],
              "rows": [
                [
                  "During worry",
                  "dACC and dmPFC **active**",
                  "dACC and dmPFC **active**"
                ],
                [
                  "Rest after worry",
                  "Activity **returns to normal**",
                  "Activity **persists**"
                ]
              ],
              "note": "In patients, dACC/dmPFC activation correlated with self-reported worry."
            },
            {
              "type": "h",
              "text": "Fear that spreads too far"
            },
            {
              "type": "steps",
              "title": "How a fear generalization task works",
              "items": [
                [
                  "Train",
                  "One stimulus (the **CS+**) is paired with something unpleasant, as in classical fear conditioning."
                ],
                [
                  "Vary",
                  "Harmless stimuli are shown that are **less and less like the CS+**, for example the same shape in smaller and smaller sizes."
                ],
                [
                  "Measure",
                  "Fear of these lookalikes shows how far the learned fear has spread."
                ]
              ]
            },
            {
              "type": "p",
              "text": "Patients with GAD show **more overgeneralization** and recruit the ventromedial prefrontal cortex (**vmPFC**) **less**. Lower vmPFC recruitment goes with **poorer discrimination** between the CS+ and a lookalike. This may be one reason that threat and safety are confused in GAD."
            },
            {
              "type": "h",
              "text": "Emotional conflict and the cingulate"
            },
            {
              "type": "p",
              "text": "In an **implicit emotion regulation** task, people name the expression on a face (**fearful or happy**). A word (**'fear' or 'happy'**) is printed over the face and either matches or conflicts with it. The task tests how well a person **adapts to emotional conflict**."
            },
            {
              "type": "table",
              "caption": "Emotional conflict task: pregenual ACC (pgACC) and amygdala",
              "head": [
                "Group",
                "pgACC",
                "pgACC-amygdala coupling"
              ],
              "rows": [
                [
                  "Healthy",
                  "Engaged",
                  "**Strongly negative**, consistent with turning down emotional reactivity"
                ],
                [
                  "GAD",
                  "**Not activated**",
                  "Negative coupling **absent**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "At **rest**, the functional connections of **amygdala subregions** are also disrupted in GAD. Several independent studies therefore point to altered **corticolimbic connectivity**. Cortical control regions such as the **ACC** may not work properly with limbic regions such as the **amygdala**, and emotion regulation may suffer."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Match region to symptom",
              "text": "**dACC/dmPFC**: persistent worry. **vmPFC**: overgeneralized fear. **pgACC-amygdala**: poor emotion regulation."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "The problem is stopping",
              "text": "Healthy people also activate the worry circuit. What sets GAD apart in this study is that activity **fails to settle** once the worry task is over."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Negative coupling is the healthy sign here",
              "text": "In this task, **negative** pgACC-amygdala connectivity reflects control of the amygdala. Do not read 'negative' as a deficit; its **absence** is the finding in GAD."
            }
          ]
        },
        {
          "id": "s1405b-b5",
          "title": "Generalized Anxiety Disorder: Treatment and Structure",
          "blocks": [
            {
              "type": "p",
              "text": "A few studies have begun to look at what predicts improvement in GAD and what changes with treatment. They cover two drugs, **venlafaxine** and **citalopram**, and **CBT**. The venlafaxine work looked at scans taken **before** treatment, so it concerns prediction. The citalopram and CBT work looked at what was different **afterward**, so it concerns possible mechanisms."
            },
            {
              "type": "table",
              "caption": "Treatment imaging in GAD",
              "head": [
                "Treatment",
                "Type of finding",
                "Result"
              ],
              "rows": [
                [
                  "**Venlafaxine**",
                  "**Predictor** (before treatment)",
                  "Responders had more **ACC** activation during **anticipation**. On seeing fearful faces they had more **rostral ACC** and less **amygdala** activity"
                ],
                [
                  "**Citalopram**",
                  "**Change** after treatment",
                  "**Lower** prefrontal and limbic activation to **worry-related** stimuli"
                ],
                [
                  "**CBT**",
                  "**Change** after treatment",
                  "Angry and fearful faces evoke **less** activity in the amygdala and subgenual ACC (**sgACC**); happy faces evoke **more** activity"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Early evidence therefore suggests that both **medication and CBT** may ease symptoms by altering **frontoamygdala circuitry**."
            },
            {
              "type": "h",
              "text": "Structural connectivity"
            },
            {
              "type": "p",
              "text": "FA is **reduced in the uncinate fasciculus on both sides** in GAD. This fits with the altered corticolimbic connectivity seen on functional scans."
            },
            {
              "type": "list",
              "title": "How structure and function line up",
              "items": [
                "**Lower uncinate FA** went with **weaker negative coupling** between the pregenual cingulate and the amygdala.",
                "That link was seen while people **anticipated aversive stimuli**.",
                "Both the structural and the functional changes have been tied to **poorer discrimination of threat from safety**."
              ]
            },
            {
              "type": "p",
              "text": "Together the results offer a possible neural basis for two key features of GAD: **emotion dysregulation** and **fear generalization**."
            },
            {
              "type": "h",
              "text": "GAD in one table"
            },
            {
              "type": "table",
              "caption": "Clinical features of GAD and their proposed neural basis",
              "head": [
                "Feature",
                "Proposed basis"
              ],
              "rows": [
                [
                  "Sustained anxiety",
                  "**BNST** activity that is delayed and prolonged"
                ],
                [
                  "Persistent worry",
                  "**dACC/dmPFC** activity that does not settle"
                ],
                [
                  "Emotion dysregulation",
                  "Weaker **frontoamygdala** connectivity (ACC-amygdala function, uncinate structure)"
                ],
                [
                  "Fear generalization",
                  "Altered **vmPFC** function and connectivity"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Predictor of venlafaxine response",
              "text": "Before treatment: **high ACC, low amygdala**. Better responders showed this pattern when they saw **fearful faces** (rostral ACC up, amygdala down)."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "One tract, two disorders",
              "text": "Lower FA in the **uncinate fasciculus** is reported in **both SAD and GAD**. It fits weak frontolimbic communication in each and does not separate them."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Too early to choose treatment by scan",
              "text": "This evidence is **initial**. These studies do not show that a scan should decide between venlafaxine, citalopram and CBT for a given patient."
            },
            {
              "type": "update",
              "year": 2021,
              "title": "Brain structure in GAD: no clear difference",
              "text": "**ENIGMA-Anxiety (2021)** pooled scans from 28 sites: **1,020 people with GAD and 2,999 controls**. There was **no effect of GAD** on cortical or subcortical structure. Differences reported by small studies have not held up, in adults or in young people.",
              "source": "Harrewijn 2021, brain structure in generalized anxiety disorder (ENIGMA-Anxiety)"
            }
          ]
        },
        {
          "id": "s1405b-b6",
          "title": "Shared and Distinct Findings Across Anxiety Disorders",
          "blocks": [
            {
              "type": "p",
              "text": "Panic disorder (**PD**), specific phobia, SAD and GAD overlap in their imaging findings, but each has its own profile. The **amygdala** has been studied most and is implicated in all four. What differs is **what sets it off**. The prefrontal findings also differ, both in which area is involved and in how firm the evidence is."
            },
            {
              "type": "table",
              "wide": true,
              "caption": "Imaging profile of four anxiety disorders",
              "head": [
                "Region",
                "Panic disorder",
                "Specific phobia",
                "SAD",
                "GAD"
              ],
              "rows": [
                [
                  "Amygdala",
                  "Hyperreactive to **disorder-specific and general** threat",
                  "Hyperreactive to **disorder-specific** stimuli",
                  "Hyperreactive to **disorder-specific** (social) stimuli",
                  "**Nonspecific** hyperreactivity possible; results less consistent"
                ],
                [
                  "BNST",
                  "No finding listed",
                  "Raised during sustained fear in one **spider phobia** study",
                  "No finding listed",
                  "**More consistently** implicated than the amygdala"
                ],
                [
                  "Anterior insula",
                  "**Increased** activity",
                  "**Increased** activity",
                  "**Increased** activity",
                  "**Increased** activity"
                ],
                [
                  "Hippocampus",
                  "**Abnormalities implicated**",
                  "Less compelling evidence",
                  "Less compelling evidence",
                  "Less compelling evidence"
                ],
                [
                  "Prefrontal cortex",
                  "**Deficient pgACC** recruitment",
                  "pgACC cortex appears **thicker**; PFC dysfunction in emotional tasks is not well shown",
                  "**Mixed**: some studies find a reduced pgACC response, others do not",
                  "**vmPFC** implicated in overgeneralized fear"
                ]
              ]
            },
            {
              "type": "h",
              "text": "More on panic disorder"
            },
            {
              "type": "list",
              "items": [
                "Volume abnormalities in the temporal lobe are reported **outside the hippocampus**.",
                "Most **resting-state** data suggest that the balance of function shifts toward the **right** side."
              ]
            },
            {
              "type": "h",
              "text": "What this means for classification"
            },
            {
              "type": "p",
              "text": "The pattern supports the way these disorders are classified. They are **distinct** from one another, yet **similar enough** to sit together as anxiety disorders."
            },
            {
              "type": "p",
              "text": "Much less imaging work exists for **separation anxiety and selective mutism**. It is not yet known how far they share circuits with the four disorders above."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Shared by all four",
              "text": "Increased **anterior insula** activity is seen in **PD, specific phobia, SAD and GAD**."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Selective or general?",
              "text": "**Selective** amygdala response: specific phobia and SAD. **Disorder-specific plus general threat**: PD. **Nonspecific, less consistent**: GAD."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Use the trigger as your memory aid",
              "text": "Phobia and SAD have a **narrow trigger** in the clinic and in the scanner. GAD has a **broad** one in both."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Absence of evidence",
              "text": "Few studies of selective mutism or separation anxiety does not mean their circuits are normal. It means the question is **still open**."
            }
          ]
        },
        {
          "id": "s1405b-b7",
          "title": "Developing Fear Circuits",
          "blocks": [
            {
              "type": "p",
              "text": "No group of psychiatric disorders is **more common** in children and adolescents than the anxiety disorders. Estimates of prevalence in adolescence run as high as 32 percent, and across the lifespan these disorders **peak in adolescence**. Knowing how the brain is changing at that age helps explain both onset and response to treatment."
            },
            {
              "type": "h",
              "text": "Regions mature at different speeds"
            },
            {
              "type": "table",
              "caption": "Maturation of the fear circuit",
              "head": [
                "Region",
                "Timing",
                "Detail"
              ],
              "rows": [
                [
                  "Amygdala",
                  "**Early and rapid**, then continuous change",
                  "Basic structure is present **at birth**"
                ],
                [
                  "Hippocampus",
                  "**Earlier** in life",
                  "Its links with the amygdala are refined later"
                ],
                [
                  "Prefrontal cortex",
                  "**Slow**",
                  "Mature functional organization only by **early adulthood**"
                ],
                [
                  "Amygdala links to PFC and hippocampus",
                  "**Prolonged**",
                  "Fine-tuned through **childhood and adolescence**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The regions that **generate** fear are therefore ready before the region that **regulates** it. This gap may alter fear regulation in adolescence."
            },
            {
              "type": "h",
              "text": "Fear learning changes with age"
            },
            {
              "type": "table",
              "caption": "Two patterns of change with age",
              "head": [
                "Ability",
                "Pattern"
              ],
              "rows": [
                [
                  "Telling the CS+ from the CS- (simple discrimination)",
                  "Improves **linearly** with age"
                ],
                [
                  "Expressing and extinguishing fear",
                  "Changes **nonlinearly**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Translational evidence points to a dip in adolescence. **Extinction of cued fear** is weaker then than in **either childhood or adulthood**. Slow maturation of the PFC and its amygdala connections may be the reason."
            },
            {
              "type": "h",
              "text": "Youth with anxiety disorders"
            },
            {
              "type": "list",
              "items": [
                "**Meta-analysis:** youth with and without anxiety disorders acquired and extinguished fear in a **similar pattern**. Those with anxiety disorders had **larger fear responses** to the individual stimuli.",
                "**Extinction recall study (Fig. 14.5-4):** **200** people aged **8 to 50 years**, with and without anxiety disorders, were scanned. They viewed **morphed** images that resembled, to varying degrees, threat cues that had already been extinguished."
              ]
            },
            {
              "type": "p",
              "text": "In that second study, **age changed the effect of anxiety** on connectivity between the amygdala and vmPFC. In **adults** with anxiety disorders, connectivity was **lower** as images became less like the CS+ and so carried more safety information. In **youths** the anxiety effect ran the **opposite** way. The result came from the **left** amygdala and a whole-brain connectivity analysis (generalized psychophysiologic interaction, **gPPI**). For the graph, youths and adults were divided at the **median age**. Few such studies exist so far."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "The maturity gap",
              "text": "**Amygdala early, PFC late.** The mismatch may explain altered fear regulation and weaker **extinction of cued fear** in adolescence."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Same curve, bigger response",
              "text": "Anxious youth can learn and extinguish fear in the **usual pattern**. What differs in the pooled data is the **size** of the fear response."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Do not apply adult findings to children",
              "text": "The amygdala-vmPFC effect of anxiety was **reversed** in youths compared with adults. An adult imaging result may not hold at a younger age."
            }
          ]
        },
        {
          "id": "s1405b-b8",
          "title": "Sensitive Periods, Risk and Study Design",
          "blocks": [
            {
              "type": "h",
              "text": "Sensitive periods"
            },
            {
              "type": "p",
              "text": "A **sensitive period** is a stage of development with **heightened neuroplasticity**. The environment may then have an unusually strong effect and may set off a chain of changes that ends in altered behavior. The extra capacity to remodel is **neither good nor bad** in itself."
            },
            {
              "type": "table",
              "caption": "Two sides of a sensitive period",
              "head": [
                "Risk",
                "Opportunity"
              ],
              "rows": [
                [
                  "The brain may be **more vulnerable** to later stress",
                  "There is more potential for **positive adaptation**"
                ],
                [
                  "Stressors may worsen **temporary imbalances** in brain circuits and raise the risk of anxiety disorders",
                  "**Intervention** may be more effective"
                ]
              ]
            },
            {
              "type": "p",
              "text": "How stress acts on the brain, and how young people **cope** with it, probably depends on the developmental stage. Imaging across childhood and adolescence can help show **when** these periods occur."
            },
            {
              "type": "h",
              "text": "Risk factors and behavioral inhibition"
            },
            {
              "type": "p",
              "text": "Anxiety disorders can begin early and run a **chronic course** if not treated effectively. Even in adults, individual differences often trace back to **early environment** (such as parental modeling or stressful events), **genes** or **temperament**."
            },
            {
              "type": "steps",
              "title": "Behavioral inhibition (BI) as a path of risk",
              "items": [
                [
                  "Early childhood",
                  "**BI** is a temperament marked by reactivity to **novel** stimuli and by **withdrawal or avoidance**."
                ],
                [
                  "Childhood and adolescence",
                  "BI raises the risk of a **pediatric** anxiety disorder."
                ],
                [
                  "Adulthood",
                  "A pediatric anxiety disorder in turn raises the risk of an **adult** one."
                ]
              ]
            },
            {
              "type": "p",
              "text": "BI is linked with an exaggerated **amygdala** response to **novel compared with neutral faces**. The same response is reported in **adult anxiety**. So when adults with a disorder differ from healthy adults in a **cross-sectional** study, the difference may be a **marker of risk** that came first, and not part of the disease process."
            },
            {
              "type": "defs",
              "title": "Two kinds of marker",
              "items": [
                [
                  "Marker of risk",
                  "A feature that signals **vulnerability** and can be present **without** the full disorder."
                ],
                [
                  "Marker of disease",
                  "A feature that reflects the **pathophysiology** of the disorder itself."
                ]
              ]
            },
            {
              "type": "h",
              "text": "Designing better studies"
            },
            {
              "type": "list",
              "items": [
                "Include a comparison group with the **risk factor without the full disorder**.",
                "Allow for **medication effects, age, sex** and timing factors such as **menstrual phase and time of day**.",
                "Separate the effects of the **disorder** from the effects of **development**.",
                "Use unconditioned stimuli suited to children, such as suitably unpleasant **noises, air puffs or images**.",
                "Prefer **fMRI**. Pediatric research mostly avoids **PET** because PET involves limited **radiation** exposure."
              ]
            },
            {
              "type": "h",
              "text": "Studying youth disorders together"
            },
            {
              "type": "p",
              "text": "Because comorbidity is so common in youth, many studies treat pediatric anxiety disorders as **one group**. One mixed sample had **SAD, GAD, separation anxiety** or a combination. More activation in the **superior and inferior frontal gyri**, areas that include the **vlPFC and dlPFC**, went with better response to **CBT or medication**. Work on single disorders has focused on **SAD and GAD**. **Separation anxiety disorder, selective mutism, PD and specific phobias** are less explored."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Behavioral inhibition",
              "text": "An early temperament of **novelty reactivity and withdrawal**. It raises the risk of pediatric anxiety disorders and is linked with **amygdala** over-response to **novel faces**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Plasticity cuts both ways",
              "text": "The same window that makes stress more harmful may make **treatment** more effective. This supports early help for anxious children."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Cross-sectional limits",
              "text": "A patient-control difference **cannot** show whether a brain finding is the disease or a **pre-existing risk**."
            }
          ]
        },
        {
          "id": "s1405b-b9",
          "title": "Social Anxiety in Children and Adolescents",
          "blocks": [
            {
              "type": "p",
              "text": "Social stimuli become more **salient** during normal adolescence. It is no surprise that the incidence of **SAD peaks** at this age. Researchers now use tasks that feel more like real social life."
            },
            {
              "type": "h",
              "text": "The online chatroom task"
            },
            {
              "type": "p",
              "text": "Teenagers rate peers as people they would or would not like to talk to. They then **wait to be evaluated** by those peers. Peers they did not want are called **rejected peers**; peers they wanted are called **selected peers**."
            },
            {
              "type": "table",
              "caption": "Chatroom task in adolescents with social anxiety",
              "head": [
                "Measure",
                "Rejected peers",
                "Selected peers"
              ],
              "rows": [
                [
                  "Activation while waiting for feedback",
                  "**Amygdala: increased**",
                  "**Nucleus accumbens: reduced**"
                ],
                [
                  "Rostral ACC (rACC) with age, socially anxious group",
                  "**Rises** with age",
                  "**Falls** with age"
                ],
                [
                  "rACC with age, controls",
                  "**Falls** with age",
                  "**Rises** with age"
                ]
              ]
            },
            {
              "type": "p",
              "text": "The adolescents with SAD also had more **positive vmPFC-amygdala connectivity**, and it tracked **symptom severity**. The researchers proposed that, as people with SAD mature, they may spend more **regulatory resources** on social outcomes that could go badly."
            },
            {
              "type": "h",
              "text": "Unexpected good news"
            },
            {
              "type": "p",
              "text": "In another fMRI task, participants received feedback from peers. When **highly valued** peers gave **unexpected positive** feedback, adolescents with SAD showed two changes:"
            },
            {
              "type": "list",
              "items": [
                "**Increased striatal** activation.",
                "**Negative frontostriatal** functional connectivity."
              ]
            },
            {
              "type": "p",
              "text": "This pattern was **not** seen in adults with SAD, or in adults or adolescents without anxiety. It was an **age-by-anxiety interaction**: the effect of SAD depended on age."
            },
            {
              "type": "h",
              "text": "A possible early predictor"
            },
            {
              "type": "p",
              "text": "A **longitudinal** study used **EEG and MRI**. In healthy children, **N400** amplitude at ages **8 to 9** predicted symptoms of **social anxiety** when they were **14 to 15**. The N400 is an event-related potential that occurs **400 milliseconds** after a stimulus; here it is thought to relate to how information in human faces is processed. The finding is **preliminary**. It suggests that limbic reactivity may come before SAD or signal risk for it."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Waiting for peers in SAD",
              "text": "**Rejected** peers: **amygdala up**. **Selected** peers: **nucleus accumbens down**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Threat and reward both matter",
              "text": "In anxious teens, expected evaluation by unwanted peers raised a threat response, and expected feedback from wanted peers brought a **weaker reward response**. Ask about **lost pleasure** in social life as well as fear."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Anticipation is not receipt",
              "text": "Reduced **accumbens** activity was seen while **waiting** for feedback. Increased **striatal** activity was seen on **receiving** unexpected praise. These are different tasks and do not contradict each other."
            }
          ]
        },
        {
          "id": "s1405b-b10",
          "title": "Generalized Anxiety in Youth and Future Directions",
          "blocks": [
            {
              "type": "p",
              "text": "As in adults, amygdala findings in young people with GAD are **inconsistent**. The task used seems to matter."
            },
            {
              "type": "table",
              "caption": "Amygdala reactivity in youth with GAD",
              "head": [
                "Task",
                "Finding"
              ],
              "rows": [
                [
                  "Faces viewed while attending to **one's own fear**",
                  "**Higher** amygdala, ventral prefrontal (vPFC) and ACC activation to **fearful** than happy faces; controls did not show this"
                ],
                [
                  "**Angry** faces (one study)",
                  "**No difference** from controls; the design may be the reason"
                ],
                [
                  "**Masked** angry faces (later studies)",
                  "**Higher** amygdala activity"
                ]
              ]
            },
            {
              "type": "h",
              "text": "The vlPFC as a possible brake"
            },
            {
              "type": "list",
              "items": [
                "Amygdala reactivity rises with **anxiety severity** (a positive correlation).",
                "Ventrolateral prefrontal cortex (**vlPFC**) activation is **elevated** in youth with GAD.",
                "Within the group, **more vlPFC** activation goes with **less severe** anxiety (an inverse correlation).",
                "**vlPFC-amygdala** functional connectivity is **weaker**.",
                "At **rest**, amygdala-**mPFC** connectivity is altered, as in adults. Less is known about resting connectivity in this age group."
              ]
            },
            {
              "type": "p",
              "text": "Together these suggest that in pediatric GAD the vlPFC may be **compensating**, that is, working harder to contain anxiety."
            },
            {
              "type": "h",
              "text": "Structure and treatment"
            },
            {
              "type": "p",
              "text": "Preliminary structural studies report larger amygdala volumes in youth with GAD. They also report thicker cortex in areas including the vmPFC, lateral occipital cortex, and inferior and middle temporal cortex. Large pooled data do not support a structural difference (see the update on brain structure in GAD)."
            },
            {
              "type": "table",
              "caption": "Treatment findings in youth with GAD (CBT or medication)",
              "head": [
                "When",
                "Finding"
              ],
              "rows": [
                [
                  "**Before** treatment",
                  "**Higher amygdala** reactivity went with **greater** improvement"
                ],
                [
                  "**After** treatment",
                  "**Higher vlPFC** activation"
                ]
              ]
            },
            {
              "type": "p",
              "text": "More work is needed to learn how far these results match those in adults with GAD."
            },
            {
              "type": "h",
              "text": "Where the field stands"
            },
            {
              "type": "p",
              "text": "Pediatric studies have begun to find mechanisms already known in adults, such as changes in the **amygdala and PFC**. Across ages, studies of PD, specific phobias, SAD and GAD support models in which the **hippocampus, amygdala, and orbital and medial PFC** work abnormally and interact abnormally. These models draw on human imaging together with **animal** physiology and anatomy."
            },
            {
              "type": "defs",
              "title": "Priorities for research",
              "items": [
                [
                  "Longitudinal and wide-age samples",
                  "Follow change over time and include **children, adolescents and adults** together."
                ],
                [
                  "Untangle causes",
                  "Separate **core pathophysiology** from **risk, compensatory processes and epiphenomena**."
                ],
                [
                  "Heterogeneity",
                  "One **criteria-based diagnosis** may contain different biologies. This may be why some results are mixed."
                ],
                [
                  "Integration",
                  "Combine imaging with **genetic and neurochemical** data to refine phenotypes and clarify pathogenesis."
                ],
                [
                  "Personalized care",
                  "Fit treatment to **individual differences and developmental stage**; find sensitive periods and **risk and resilience** factors early."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Pediatric GAD and the vlPFC",
              "text": "vlPFC activation is **elevated**, **inversely** related to severity and **higher after treatment**. This fits a **compensatory** role."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Opposite amygdala predictors",
              "text": "**Higher** pretreatment amygdala reactivity went with better outcome in **youth** given CBT or medication. In the GAD venlafaxine work, **lower** amygdala activation to fearful faces went with better response."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "More activity can mean coping",
              "text": "A brain region that is overactive in patients may be **compensating**. Its activity does not prove that it causes the disorder."
            }
          ]
        }
      ]
    }
  ]
});
