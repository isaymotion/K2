({
  title: "Imaging methods, fear learning, panic disorder and specific phobias",
  sections: [
    { id: "s1405b-a1", title: "Imaging tools: structure and function", blocks: [
      { type: "p", text: "Brain imaging in anxiety and stress-related disorders asks two kinds of question. **Structural** imaging asks how big, what shape and what tissue makeup a region has, and how those features track with symptoms. **Functional** imaging asks what the region is doing, and when." },
      { type: "table", caption: "Structural imaging methods", head: ["Method", "What it measures", "How it works"], rows: [
        ["**Volumetric MRI (vMRI)**", "Regional **size** and features of **shape**", "Software outlines chosen regions on high-resolution MRI, with **automated or semiautomated** segmentation"],
        ["Cortical parcellation", "Sub-regions of the cortex", "Divides the cortical sheet into smaller labelled areas"],
        ["**Cortical thickness** analysis", "Depth of the cortical sheet", "Automated measurement on structural MRI"],
        ["**Voxel-based morphometry (VBM)**", "Where brain structure differs, voxel by voxel", "Automated; infers differences from **signal intensity**"],
        ["**Diffusion tensor imaging (DTI)**", "How orderly and myelinated the **white matter tracts** are", "Uses the degree of directional water diffusion, reported as **fractional anisotropy (FA)**"]
      ] },
      { type: "callout", kind: "exam", title: "White matter means DTI", text: "Gray matter size, shape and thickness come from structural MRI methods. **White matter tract** measures come from **DTI**, and the usual number is **fractional anisotropy**. A study that reports FA in the uncinate fasciculus is describing a tract, not a nucleus." },
      { type: "table", caption: "Functional imaging methods", head: ["Method", "Signal measured"], rows: [
        ["**PET**", "With tracers: **glucose metabolism**, or **regional cerebral blood flow (rCBF)**"],
        ["**fMRI**", "**Blood oxygenation level-dependent (BOLD)** signal change"],
        ["**EEG**", "Changes in **electrical potentials** produced by brain activity"],
        ["**Magnetoencephalography (MEG)**", "Changes in the **external magnetic field** produced by brain activity"]
      ] },
      { type: "p", text: "PET and fMRI read blood flow, fuel use or oxygenation. EEG and MEG read electrical and magnetic signals. SPECT, another tracer method, also appears in panic provocation research." },
      { type: "callout", kind: "pearl", title: "The scan catches a state of mind", text: "Functional results depend on what the person is **thinking, feeling and doing** when the tracer spreads or the images are acquired. An anxious wait in the scanner and a calm one can give different pictures. Good studies control this state or manipulate it on purpose." },
      { type: "list", title: "Questions to ask of any imaging paper", items: [
        "Is the finding about **structure** (volume, thickness, density, FA) or **function** (rCBF, metabolism, BOLD, connectivity)?",
        "What was the person's **state** during the scan: resting, symptomatic or performing a task?",
        "Who was compared: patients against **healthy controls**, or the same people in **two conditions**?",
        "Was there one scan, or were people followed **over time**?"
      ] },
      { type: "callout", kind: "caution", title: "Group findings are not tests", text: "Imaging results in anxiety disorders are **average differences between groups**. They help build models of illness. They do **not** diagnose the patient in front of you, and a normal scan does not rule out an anxiety disorder." }
    ] },
    { id: "s1405b-a2", title: "Study designs: rest, provocation and activation", blocks: [
      { type: "p", text: "Because brain activity shifts with mental state, researchers choose the state they scan. Three functional designs recur, and each one answers a different question." },
      { type: "table", caption: "Three functional imaging paradigms compared", wide: true, head: ["Paradigm", "What happens in the scanner", "Main comparison", "Question it answers"], rows: [
        ["**Neutral state**", "A nonspecific continuous task, or nominal **rest**", "**Between groups**", "Do patients differ from controls when momentary state is set aside?"],
        ["**Symptom provocation**", "One scan while **symptomatic**, one in a **control condition**", "Within group, plus **group-by-condition** interaction", "Which regions mediate the **symptomatic state**? Do patients react differently from controls?"],
        ["**Cognitive/behavioral activation**", "A designed **task** that engages a chosen brain system", "Within group, plus **group-by-condition** interaction", "Which regions carry out this function, and is the system **intact** or differently responsive in patients?"]
      ] },
      { type: "defs", title: "Ways to bring on symptoms", items: [
        ["Behavioral challenge", "The person meets a cue or situation that **sets off symptoms**, such as a phobic picture."],
        ["Pharmacological challenge", "A **substance** is given to induce or worsen symptoms."],
        ["Spontaneous capture", "No provocation is added. The design tries to **catch symptoms that arise on their own**, such as an unprompted panic attack."]
      ] },
      { type: "callout", kind: "exam", title: "Rest, symptoms or task", text: "Lying at rest is a **neutral state** design. Inducing fear is **symptom provocation**. Performing a task built to engage a chosen circuit is **cognitive/behavioral activation**, which gains **sensitivity and specificity** by targeting one system." },
      { type: "h", text: "Adding time: longitudinal studies" },
      { type: "p", text: "Any of the three designs can be repeated over time." },
      { type: "table", caption: "Two uses of longitudinal imaging", head: ["Study type", "Who is scanned and when", "What it can show"], rows: [
        ["**Developmental**", "Young people with a disorder, or **at risk** for it, across **childhood and adolescence**", "How brain measures change with age"],
        ["**Treatment**", "Patients **before and after** treatment", "Changes that go with **symptom improvement**, and baseline features that **predict response**"]
      ] },
      { type: "callout", kind: "pearl", title: "Mechanism or predictor?", text: "Treatment studies answer two separate questions. A change from **before to after** treatment that goes with improvement may point to a **mechanism**. A feature present **before** treatment that forecasts who improves is a **predictor**. One finding does not prove the other." },
      { type: "callout", kind: "caution", title: "What a resting scan leaves out", text: "A neutral state study compares groups without much regard for **momentary state**. It cannot, by its design, show which regions drive an acute symptom. That needs a **symptomatic scan** set against a **control condition**." },
      { type: "steps", title: "Matching the design to the question", items: [
        ["Baseline difference between groups", "Choose a **neutral state** scan."],
        ["Anatomy of an acute symptom", "Choose **symptom provocation**, with a control condition."],
        ["Integrity of a known system", "Choose an **activation task** that engages it."],
        ["Effect of age or treatment", "Repeat the scan in a **longitudinal** design."]
      ] }
    ] },
    { id: "s1405b-a3", title: "Human fear conditioning and extinction", blocks: [
      { type: "p", text: "Healthy volunteers can learn fear in a scanner. A cue that predicts an unpleasant event (**CS+**) is compared with a cue that does not (**CS\u2212**). Studies usually add a body measure such as **skin conductance** as an index of conditioned fear. The human results broadly match animal work and point to three regions: the **amygdala**, the **ventromedial prefrontal cortex (vmPFC)** and the **hippocampus**." },
      { type: "table", caption: "Three regions in human fear learning", head: ["Region", "Main role", "Evidence in people"], rows: [
        ["**Amygdala**", "Acquiring conditioned fear", "More active to the CS+ than the CS\u2212 in many studies; its activation during acquisition correlates with the fear response (see the update)"],
        ["**vmPFC**, especially the **pregenual ACC (pgACC)**", "**Extinction** and keeping it", "Active, and connected with the amygdala, especially in extinction; predicts how well extinction is **retained**"],
        ["**Hippocampus**", "**Context**", "Active when context is learned and when extinction memory depends on context; lesions disturb context-driven return of fear"]
      ] },
      { type: "steps", title: "Phases of a fear-learning study", items: [
        ["Acquisition", "The CS+ comes to signal threat. Many studies report that amygdala activation rises and tracks the conditioned response (see the update)."],
        ["Extinction", "The cue no longer brings the threat. The **vmPFC** and its link with the amygdala come into play."],
        ["Extinction recall", "Testing after a **24-hour delay** shows whether extinction held. **vmPFC** activation predicts retention and correlates with amygdala activation."],
        ["Reinstatement", "Extinguished fear can come back in a given context. This step is **impaired** in people with **hippocampal lesions**."]
      ] },
      { type: "callout", kind: "exam", title: "Who does what in fear learning", text: "Context: **hippocampus**. Extinction: **vmPFC**. Do not answer \"amygdala\" for a reliable human imaging marker of fear learning, because pooled studies find **no reliable amygdala response** (see the update). The vmPFC finding fits preclinical work in which the **infralimbic cortex (IL)** inhibits the amygdala during extinction recall." },
      { type: "h", text: "Structure and memory updating" },
      { type: "list", items: [
        "In one study, **cortical thickness** at a specific spot in the **medial orbitofrontal cortex (OFC)** correlated **directly** with extinction recall: thicker cortex went with stronger recall.",
        "**Memory reconsolidation** looks different from extinction. Human imaging suggests it is mediated mainly by the amygdala and may not need prefrontal engagement.",
        "Both **imaging** and **lesion** studies support the hippocampal role in contextual learning."
      ] },
      { type: "table", caption: "Extinction compared with reconsolidation", head: ["Feature", "Extinction and its recall", "Reconsolidation"], rows: [
        ["Main region", "**vmPFC** acting with the amygdala", "Primarily the amygdala"],
        ["Prefrontal role", "**Yes**; predicts retention", "May not be required"]
      ] },
      { type: "callout", kind: "pearl", title: "Why context matters in fear", text: "Fear that returns in one place and not another is a **contextual** effect. It brings the **hippocampus** into the picture, alongside the amygdala and the vmPFC." },
      { type: "callout", kind: "caution", title: "Healthy volunteers first", text: "These results come mostly from **healthy people**. They map the normal circuit and supply **tools** for studying patients. They do not by themselves show that the circuit is faulty in any anxiety disorder." }
    ] },
    { id: "s1405b-a4", title: "Emotional and cognitive probes", blocks: [
      { type: "p", text: "Task studies use pictures, words and stories to engage emotion and attention circuits. The commonest stimuli are **emotional faces**. People have a lifetime of experience with faces, and expressions bring useful information about the surroundings. For this reason facial expressions can be thought of as **conditioned stimuli**." },
      { type: "h", text: "Faces and the amygdala" },
      { type: "table", caption: "How the amygdala responds to faces", head: ["Expression", "Response", "Proposed reason"], rows: [
        ["**Fearful**", "Appears **greatest**", "Signals **uncertain** threat: its nature or place is unknown"],
        ["**Surprised**", "**Robust**", "**Ambiguous**: what follows could be good or bad"],
        ["**Angry**", "Present", "Signals **direct** threat"],
        ["**Happy** and **neutral**", "Present", "The amygdala is not limited to negative faces"]
      ], note: "Fearful and surprised faces share features such as widened eyes, and both predict an important but unknown event." },
      { type: "callout", kind: "exam", title: "Uncertainty drives the amygdala", text: "The amygdala answers to many expressions, even on **passive viewing**. It appears to respond most to **fearful** faces, and one proposed reason is that fear signals **uncertain** threat while anger signals **direct** threat." },
      { type: "defs", title: "Useful variations on the face task", items: [
        ["Backward masking", "The viewer is **not explicitly aware** of the face. This separates **automatic** amygdala responses from **top-down** cognitive influence."],
        ["Repeated presentation", "The same kind of stimulus is shown again and again to study how the amygdala response **habituates**."],
        ["International Affective Picture System", "A set of **emotional pictures other than faces**. Emotional pictures also activate the amygdala reliably more than neutral ones."]
      ] },
      { type: "p", text: "Faces recruit more than the amygdala. The **visuotemporal cortices** and **prefrontal cortex (PFC)** also take part, so face tasks let researchers study an extended network." },
      { type: "h", text: "Attention and conflict" },
      { type: "p", text: "Anxiety disorders feature **emotional interference** and **negative attentional bias**: it is hard to ignore threat and hard to turn away from it. Interference tasks probe this. The **ACC** is central to signaling **conflict**." },
      { type: "table", caption: "Regions that handle interference", head: ["Region", "What it tends to do", "Example task"], rows: [
        ["Dorsal ACC", "Signals cognitive interference", "**Counting Stroop Task**"],
        ["Ventral ACC", "Signals emotional interference", "**Emotional Counting Stroop Task**"],
        ["**Lateral PFC**", "Boosts **cognitive control** and mediates **attentional bias**", "None named"]
      ] },
      { type: "h", text: "Emotional memory and body signals" },
      { type: "list", items: [
        "When healthy people read stories, greater **amygdala** activation went with stronger **negative emotional intensity** and with better later **recall** of the story.",
        "**Amygdala and hippocampus** activation during encoding went with better **episodic memory** for pictures, whether **pleasant or aversive**.",
        "So the amygdala's effect on memory may depend on **arousal** or **behavioral salience** in general, and not only on negative emotion as once believed.",
        "**Interoception** is the sense of the body's inner state. It can be heightened in anxiety disorders such as panic disorder, and it is linked to the **insular cortex**.",
        "Interoceptive tasks include sensing one's own **heartbeat**, viewing **disgusted faces** or **disgusting pictures**, and imagining disgust."
      ] },
      { type: "callout", kind: "pearl", title: "Heartbeat watchers", text: "A patient who notices every heartbeat shows heightened **interoceptive sensitivity**. The region to link with this is the **insula**." },
      { type: "callout", kind: "caution", title: "Amygdala does not equal fear", text: "An active amygdala does not prove the person is afraid. It also responds to **happy**, **neutral** and **surprised** faces and during encoding of **pleasant** pictures." }
    ] },
    { id: "s1405b-a5", title: "Panic disorder: circuit models", blocks: [
      { type: "p", text: "Animal work on fear and stress gives a starting hypothesis for human anxiety disorders. The **amygdala** is thought to connect atypically with the **medial prefrontal cortex (mPFC)**, the **hippocampus** or both. The result could be an amygdala that is **intrinsically overreactive**, one that is **poorly restrained from above**, or both. Conditioning and extinction studies support this for **some** anxiety disorders." },
      { type: "p", text: "A model of panic disorder has two jobs. It must explain what follows attacks, such as **agoraphobic avoidance**, and it must explain attacks that seem to come from **nowhere**." },
      { type: "defs", title: "What needs explaining", items: [
        ["Behavior after attacks", "Avoidance can be explained by **fear learning** and **operant conditioning**."],
        ["Spontaneous attacks", "Three main hypotheses compete. They are set out in the table below."]
      ] },
      { type: "table", caption: "Three hypotheses for spontaneous panic", wide: true, head: ["Hypothesis", "Core idea", "Proposed fault", "Link to a model or region"], rows: [
        ["**Aberrant recruitment**", "A normal anxiety response fires at the wrong time", "**Homeostatic** deficit", "**False suffocation alarm** model; **monoaminergic** dysregulation theories"],
        ["**Failed modulation**", "Minor anxiety grows into an excessive response", "Weak **braking systems**", "**Hippocampus** or other **temporal cortex** regions"],
        ["**Implicit cue**", "The attack is really a fear response to a cue processed **outside awareness**", "**Amygdala** overreaction to subtle cues", "**Hippocampal or parahippocampal** dysfunction may explain the missing awareness"]
      ] },
      { type: "callout", kind: "exam", title: "False suffocation alarm", text: "The **false suffocation alarm** model belongs with the **homeostatic** hypothesis. In this view normal anxiety circuitry is set off **by mistake**. It is a different idea from the hidden-cue model, in which the amygdala reacts to a **real but unnoticed** trigger." },
      { type: "h", text: "Many parts, no single lesion" },
      { type: "list", title: "Elements implicated in panic disorder", items: [
        "Dysregulated ascending **noradrenergic** systems, **serotonergic** systems or both",
        "Abnormal **brainstem** sensitivity to panic-inducing substances such as **CO2**",
        "Brain-wide abnormalities of **lactate metabolism**",
        "Abnormal interplay among **hippocampus**, **parahippocampal cortex** and **amygdala**"
      ] },
      { type: "steps", title: "How a hidden cue could trigger panic", items: [
        ["Subtle cue", "Something in the surroundings is registered **without awareness**."],
        ["Amygdala", "It **overresponds** to this implicit cue."],
        ["Hippocampal region", "Dysfunction here may leave the context **unrecognized** and the response unchecked."],
        ["Full attack", "A complete fear response follows, and the person calls it **spontaneous**."]
      ] },
      { type: "callout", kind: "pearl", title: "Asking about 'out of the blue'", text: "A patient may say, honestly, that nothing set off the attack. On the **implicit cue** model a trigger can still exist without being noticed. It is reasonable to ask about the setting, bodily sensations and what came just before." },
      { type: "callout", kind: "caution", title: "These are hypotheses", text: "No single model of spontaneous panic is settled. The implicated parts are **broad and disparate**, so avoid telling a patient that one region or one transmitter **causes** panic." }
    ] },
    { id: "s1405b-a6", title: "Panic disorder: imaging findings", blocks: [
      { type: "p", text: "Between attacks, people with panic disorder often live with mild to moderate chronic anxiety, called **anticipatory anxiety**. Resting scans look for its brain correlates, and provocation scans look at symptoms as they happen." },
      { type: "table", caption: "Functional findings in panic disorder", wide: true, head: ["Condition", "Increased", "Decreased", "Notes"], rows: [
        ["**Rest** (PET and fMRI)", "ACC-precuneus functional connectivity", "None listed", "Hippocampus, parahippocampal gyrus and superior temporal gyrus are altered, with no single direction stated; cause or result of anxiety is **unclear**"],
        ["**Drug-induced attack** (SPECT and PET)", "rCBF in **putamen** and **ACC**", "**Global** CBF and **frontal** rCBF", "Mixed; **insula** rCBF up in some studies and down in others"],
        ["**Panic-related** imagery or pictures", "**Inferior frontal cortex, cingulate, OFC, hippocampus, insula, striatum**", "None listed", "Found with disorder-specific stimuli"],
        ["**Emotional faces**", "**Amygdala** and **insula**", "**vmPFC** and **ACC**", "Mixed, above all for **amygdala** and **ACC**"],
        ["**Unpredictable** aversive stimuli", "**Insula**", "None listed", "Not seen when the stimuli are **predictable**"]
      ], note: "The drug-challenge pattern is in patients who panicked, compared with healthy controls and with patients who did not panic. Overall, panic disorder is also associated with reduced activity across wide areas of cortex, such as the PFC." },
      { type: "list", title: "Attacks caught by chance in the scanner", items: [
        "One case: **lower** rCBF in the ACC, subgenual PFC, anterior temporal cortex and right OFC.",
        "Another: **higher** activity in the amygdala, insula and PFC.",
        "A third: **higher** PFC activity.",
        "With so few people and such different results, **no firm pattern** emerges."
      ] },
      { type: "callout", kind: "exam", title: "Insula and unpredictability", text: "In panic disorder the **insula** overresponds to aversive events that are **unpredictable**, not to predictable ones. This fits the **intolerance of uncertainty** seen across anxiety disorders." },
      { type: "h", text: "Treatment studies" },
      { type: "table", caption: "Imaging and treatment in panic disorder", head: ["Finding", "Treatment", "Type of evidence"], rows: [
        ["Higher **FA in the uncinate fasciculus** after remission", "**Medication**, compared with nonmedicated patients", "Possible mechanism"],
        ["Lower **inferior frontal gyrus (IFG)** activation after remission", "**CBT**", "Possible mechanism"],
        ["Greater **IFG connectivity** with lateral PFC, mPFC, hippocampus and amygdala", "**CBT**", "Possible mechanism"],
        ["Stronger **negative ACC-amygdala connectivity at baseline**", "Both **medication and CBT**", "**Predictor** of response"]
      ] },
      { type: "p", text: "Together these studies suggest that changes in **frontolimbic connections** may underlie successful treatment." },
      { type: "h", text: "Structural findings" },
      { type: "table", caption: "Brain structure in panic disorder compared with healthy controls", head: ["Direction", "Regions"], rows: [
        ["**Smaller** volume", "**OFC**, **putamen**, whole **temporal lobe**"],
        ["**Larger** volume", "Insula and **brainstem**"],
        ["**Lower gray matter density**", "**Parahippocampal cortex**"],
        ["**Inconsistent**", "**Amygdala**: smaller volume may go with worse anxiety, while other studies find no abnormality"]
      ] },
      { type: "callout", kind: "pearl", title: "The temporal lobe thread", text: "Resting activity and brain structure both point to the **hippocampal and parahippocampal** region. Temporal lobe faults could weaken **top-down control of the amygdala**, and may help explain why some people develop **panic disorder after a first attack**." },
      { type: "callout", kind: "caution", title: "State or trait?", text: "Altered resting activity might **create** chronic anxiety or merely **reflect** it. Resting studies so far cannot tell which." }
    ] },
    { id: "s1405b-a7", title: "Specific phobias: functional imaging", blocks: [
      { type: "p", text: "Specific phobias are modelled as faulty appraisal of things that may be **threatening, anxiety-provoking or disgusting**. Early theories centered on the **amygdala**, because it mediates both **innate and conditioned fear**. Human imaging has since moved attention to its partners: the **anterior paralimbic regions** and the **sensory cortices**." },
      { type: "table", caption: "Strength of evidence for raised activation to phobic stimuli", head: ["Evidence from meta-analyses", "Regions"], rows: [
        ["**Consistent**", "**Insula** and **amygdala**"],
        ["**Preliminary**", "**ACC, OFC, thalamus and cerebellum**"]
      ], note: "Most studies used symptom provocation with fMRI or PET and phobia-related stimuli." },
      { type: "callout", kind: "exam", title: "Only the phobic cue", text: "In specific phobia the amygdala overreacts to **phobic** stimuli. Studies with **nonphobic** stimuli such as emotional faces have **not** found a heightened response. The overreaction appears **selective**." },
      { type: "h", text: "Phasic and sustained fear" },
      { type: "p", text: "One study showed people with **spider phobia** pictures of spiders or neutral pictures. The timing was either predictable or unpredictable." },
      { type: "table", caption: "Two kinds of phobic fear in spider phobia (one study)", head: ["Feature", "Phasic fear", "Sustained fear"], rows: [
        ["Condition", "**Predictable** pictures", "**Unpredictable** pictures"],
        ["Raised activation", "**Amygdala**", "**BNST** (bed nucleus of the stria terminalis) plus **ACC**"],
        ["Clinical meaning", "**Acute fear**", "**Sustained anxiety**"]
      ], note: "Patients also had stronger BNST-amygdala functional connectivity than healthy controls. The sharp split between the two regions is disputed (see the update)." },
      { type: "h", text: "Weaker cortical control" },
      { type: "p", text: "Poor regulation by the cortex, or poor connections between cortical and limbic areas, may feed the overreaction. A **cognitive reappraisal** study compared spider pictures with other aversive pictures." },
      { type: "table", caption: "Emotion regulation in spider phobia compared with controls (one study)", head: ["Type of regulation", "Instruction", "Reduced activation in patients"], rows: [
        ["**Automatic**", "Simply look", "**vmPFC**"],
        ["**Effortful**", "Actively turn the emotion down", "**Dorsal ACC (dACC) and dorsomedial PFC (dmPFC)**"]
      ], note: "Both reductions were for spider pictures relative to aversive pictures without spiders. An up-regulation instruction was also part of the task." },
      { type: "h", text: "Shared and subtype-specific patterns" },
      { type: "table", caption: "Spider phobia and blood-injection-injury phobia", head: ["Feature", "Spider", "Blood-injection-injury"], rows: [
        ["Time to peak amygdala response", "**Faster** than controls", "**Faster** than controls"],
        ["Regions that may be more involved", "**dACC and insula**", "**Thalamus, PFC and occipito-temporo-parietal** areas"]
      ] },
      { type: "p", text: "The **sensory association cortex** that becomes more active matches the **sense** involved in the symptoms. The amygdala projects to sensory cortex, and this input **tunes** it, making it more responsive under threat." },
      { type: "callout", kind: "pearl", title: "Seeing spiders everywhere", text: "Amygdala input can **facilitate** sensory cortex during threat. This offers a way to explain to a patient why a feared object seems to stand out so sharply." },
      { type: "callout", kind: "caution", title: "Do not blame the amygdala alone", text: "The amygdala is crucial, but the evidence more directly implicates the **anterior insula** and **sensory association cortex**, along with disrupted **cortical control**. Several contrasts here rest on **single studies**." }
    ] },
    { id: "s1405b-a8", title: "Specific phobias: exposure and brain structure", blocks: [
      { type: "p", text: "Exposure therapy lets researchers watch a phobia circuit change. A **meta-analysis** linked exposure for specific phobias with **lower** activation in **limbic regions, cerebellum and frontal cortex**. A longitudinal study of **spider phobia** adds the time course. Its patients had **one** exposure session of **3 hours or less**." },
      { type: "steps", title: "Brain response before and after one exposure session", items: [
        ["Before treatment", "Phobic pictures, compared with neutral ones, raise activity in the **amygdala, insula and ACC**."],
        ["Shortly after", "Amygdala activation **falls** and **prefrontal** engagement **rises**."],
        ["Six months later", "Amygdala activation is **still low**, but the extra prefrontal engagement is **gone**."]
      ] },
      { type: "p", text: "The pattern suggests a **lasting reorganization** of the response to the feared object. Limbic activity settles, and the prefrontal cortex no longer has to hold it down." },
      { type: "callout", kind: "exam", title: "Prefrontal help is temporary", text: "After successful exposure, **reduced amygdala** activation **persists at 6 months**. Increased **prefrontal** engagement is seen **early only**." },
      { type: "callout", kind: "pearl", title: "An early marker of later benefit", text: "**Lower visual cortex** activation soon after the session predicted **better outcome 6 months later**. This is a group result from a single study, not a test for choosing or ending treatment." },
      { type: "h", text: "Structural findings by subtype" },
      { type: "table", caption: "Brain structure in specific phobia subtypes", head: ["Subtype", "Change", "Regions"], rows: [
        ["**Animal** phobias", "**Thicker** cortex", "**pgACC, insula and posterior cingulate cortex**"],
        ["**Dental** phobia", "**More gray matter volume**", "**Subgenual ACC (sgACC), insula, OFC and PFC**"],
        ["**Spider** phobia", "**Thinner** cortex", "**ACC**"],
        ["**Spider** phobia", "**Smaller** volume", "**Amygdala**; smaller size goes with **more severe** symptoms"]
      ], note: "Dental phobia is grouped here as a subtype of blood-injection-injury phobia." },
      { type: "p", text: "The differences between subtypes may reflect the **complex circuits** needed to represent such varied kinds of feared object." },
      { type: "list", title: "Putting specific phobia together", items: [
        "The system that appraises and answers **specific threat cues** is **hypersensitive**, and the **amygdala** is central to it.",
        "The **anterior insula** and the **sensory association cortex** for the relevant sense are also active.",
        "Disturbed interaction with **cortical regions for emotion regulation** may explain why the response is not contained."
      ] },
      { type: "callout", kind: "caution", title: "Findings do not line up neatly", text: "Animal phobias as a group show a **thicker** pgACC, while spider phobia, itself an animal phobia, shows a **thinner** ACC. Keep each result tied to the **subtype and region** studied." }
    ] }
  ]
})
