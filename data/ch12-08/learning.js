/* Chapter 12.8 learning layer: wrong-answer explanations (aligned with each case's choices; "" for the correct one), end-of-section checks, pre-test, board-domain overrides and visual summaries.
   Source: Kaplan & Sadock's Synopsis of Psychiatry, 12th ed., Chapter 12.8, and the post-publication updates in this chapter. */
KS.add("ch12-08", "learning", {
 "pretest": [
  "c1208-aa07",
  "c1208-aa12",
  "c1208-aa15",
  "c1208-aa23",
  "c1208-aa27",
  "c1208-bb07",
  "c1208-bb14",
  "c1208-bb20"
 ],
 "domains": {},
 "whyNot": {
  "c1208-aa01": [
   "",
   "Magnet strength changes the size of the BOLD signal, not a radiation dose, because fMRI delivers no ionizing radiation at all.",
   "This implies that fMRI gives a smaller dose than PET. There is no dose to compare, since fMRI uses no ionizing radiation.",
   "Spacing the sessions is a way of limiting exposure, and repeated fMRI scans add no ionizing radiation to limit.",
   "A tracer is how PET works. fMRI is noninvasive, and neither BOLD imaging nor arterial spin labeling needs an injected tracer."
  ],
  "c1208-aa02": [
   "Fine spatial detail and direct alignment with anatomical images are strengths of fMRI, so this is not the worry raised by panic and noise sensitivity.",
   "fMRI involves no ionizing radiation. The relevant problems for this patient are the confined bore and the loud gradients.",
   "No labeled tracer is injected for fMRI. Arterial spin labeling magnetically tags the patient's own arterial water.",
   "fMRI is noninvasive and needs no arterial puncture. Arterial spin labeling uses arterial water as a tracer without sampling any artery.",
   ""
  ],
  "c1208-aa03": [
   "Event-related fMRI times the signal to each stimulus to show which regions respond during a task. It is not the usual tool for receptor questions.",
   "Graph theory describes how brain regions are linked as nodes and edges. It says nothing about dopamine receptors.",
   "A block design shows which regions serve a task by summing over trials. BOLD contrast reflects deoxyhemoglobin, not receptor status.",
   "Arterial spin labeling measures tissue blood flow. A flow value does not show whether receptors differ between groups.",
   ""
  ],
  "c1208-aa04": [
   "",
   "Graph theory is a way of analyzing connections among regions. It is not an MRI acquisition that yields flow in mL per 100 g per minute.",
   "Pattern classification is an analysis method for distributed structural and functional patterns. It does not measure perfusion in physiologic units.",
   "Event-related BOLD reports a percentage signal change time-locked to stimuli, not blood flow in physiologic units.",
   "Blocked BOLD sums signal across trials of one condition and gives relative percentage change, not mL per 100 g per minute."
  ],
  "c1208-aa05": [
   "BOLD needs no injected contrast. Blood itself is the marker, through the magnetic effect of deoxyhemoglobin.",
   "Blood flow increases in an active region. A fall in flow would not explain the brighter signal.",
   "",
   "This reverses the relationship. The rise in flow outstrips the rise in oxygen use, which is why local deoxyhemoglobin drops.",
   "A build-up of deoxyhemoglobin would cause more signal loss and a darker image. Its local amount falls during activation."
  ],
  "c1208-aa06": [
   "",
   "BOLD is measurable at 1.5 T, where typical changes are about 0.25% to 5%.",
   "No dose is injected for BOLD imaging. The signal comes from the blood's own deoxyhemoglobin.",
   "The size of the change is not fixed across scanners. It depends on field strength, which differs between these two studies.",
   "BOLD is measurable at 7 T, and stronger magnets tend to record larger signal changes."
  ],
  "c1208-aa07": [
   "Structural volume analysis measures the size of regions. It cannot show a response to each fearful face or sort trials by accuracy.",
   "A perfusion map at rest shows baseline blood flow with no faces presented, so there are no responses or errors to analyze.",
   "",
   "A resting-state scan correlates spontaneous activity without a task, so no face-locked response or wrong answer exists.",
   "A blocked analysis sums signal over many trials of a condition, so single fearful faces and incorrect answers stay mixed in."
  ],
  "c1208-aa08": [
   "Using different magnets adds a field strength difference to the signal and still gives no response time-locked to each fearful face.",
   "A block design without a control stimulus cannot show the circuit engaged by the task against a comparison, and it does not isolate single faces.",
   "",
   "A resting scan has no faces or task, and a survey cannot show brain responses to fearful faces.",
   "A perfusion scan before the task measures blood flow at that moment and captures neither the task circuit nor the response to each face."
  ],
  "c1208-aa09": [
   "Lowering the threshold does nothing about movement and raises the risk of false positive activation.",
   "",
   "Smoothing is a separate preparation step. Repeating it does not show how far the patient moved.",
   "Running motion correction does not guarantee usable data. Movement may still have been excessive, especially after a restless scan.",
   "Coregistration lines up the functional images with the structural scan. Skipping it harms localization and does nothing about motion."
  ],
  "c1208-aa10": [
   "Arterial water labeling is the way arterial spin labeling measures perfusion during acquisition. It is not an analysis restricted to chosen network nodes.",
   "Whole-brain cluster analysis searches every region for clusters of activation rather than extracting signal from the three named nodes.",
   "Structural volume analysis measures anatomy, not percentage BOLD signal change.",
   "",
   "High-pass filtering is a preparation step applied to the raw time series. It does not report signal change for selected nodes."
  ],
  "c1208-aa11": [
   "",
   "A motion cutoff controls data quality. It does not detect a pattern spread across many regions.",
   "A longer resting scan collects more data without a task, but by itself it does not combine structural and functional measures into a distributed pattern.",
   "A smaller smoothing filter changes the spatial preparation of images. Testing would still proceed one voxel at a time.",
   "A single-region comparison shares the weakness of voxel-wise testing, since it misses correlations between measurements in different places."
  ],
  "c1208-aa12": [
   "Receptor number is a question for receptor imaging such as PET. Functional connectivity is a correlation of activity.",
   "Reduced correlation between two regions does not show tissue damage or a scar in either one.",
   "Tissue blood flow is measured by perfusion methods such as arterial spin labeling. Connectivity describes how two time series move together.",
   "Functional connectivity does not count or measure fibers, so it cannot show that the connection has been physically cut.",
   ""
  ],
  "c1208-aa13": [
   "",
   "A dorsal visual stream is a sensory processing pathway, not the resting network classically measured with this correlation method.",
   "Target detection circuits are engaged by rare targets in an oddball task, and this scan has no task.",
   "An auditory oddball circuit is studied while the person hears targets and novel sounds, not during taskless rest.",
   "A ventral visual stream is a sensory pathway. The well-known resting state for this method is the default mode."
  ],
  "c1208-aa14": [
   "Receptor imaging, usually with PET, measures receptors. It does not yield network modularity.",
   "",
   "Arterial spin labeling yields tissue perfusion, not a measure of how nodes group into communities.",
   "Motion correction is a preparation step for raw images and produces motion parameters, not modularity.",
   "A blocked task contrast shows which regions activate for a condition. It does not describe community structure."
  ],
  "c1208-aa15": [
   "PET is not required to compare activation. The flaw lies in who was compared, not in the scanner used.",
   "",
   "Good performance by students may matter, but the stem gives no scores. The evident flaw is the large gap in age and background.",
   "Healthy controls would not be expected to take antipsychotics. Drug effects matter on the patient side, but the mismatched comparison group is the glaring fault.",
   "Acute illness affects who can be scanned and how far results generalize, but chronic patients can be studied if controls are matched to them."
  ],
  "c1208-aa16": [
   "No antipsychotic can be assumed to be free of brain effects, and switching treatment for a research scan is not justified.",
   "",
   "Doubling the dose for research exposes him to harm and does not remove a drug effect from the result.",
   "Stopping on the morning of the scan disrupts treatment for research and cannot be relied on to remove medication effects.",
   "Withdrawal for two weeks outside a controlled trial risks worsening illness and is not an ethical route to cleaner data."
  ],
  "c1208-aa17": [
   "Stable long-term dosing builds treatment exposure and chronicity into the sample, which are the very effects to be separated out.",
   "Several antipsychotics add more drug effects and make them harder to disentangle from illness.",
   "Relapsed inpatients have already had treatment and a longer course, so drug and chronicity effects remain mixed with illness.",
   "",
   "Older chronic patients combine long drug exposure, long illness and age, which makes the confounding worse."
  ],
  "c1208-aa18": [
   "",
   "Severity can relate to imaging findings, so the claim is not impossible. This sample is simply too small to show it.",
   "An fMRI group difference does not require PET confirmation. The weak point is the correlation with symptoms in 12 patients.",
   "Small groups can show differences in activation. A sample this size may be barely adequate for that but not for clinical correlations.",
   "Relatives as controls help with family and genetic questions. They would not make 12 patients enough to test a severity correlation."
  ],
  "c1208-aa19": [
   "Being 24 years old gives no reason to exclude him. The mismatch is between his acute state and a stable outpatient sample.",
   "A previous PET scan has no bearing on whether fMRI findings apply to him.",
   "No minimum level of negative symptoms is needed for a scan. His agitation and acute illness are what set him apart from the sample.",
   "Having a control group is a normal part of a study and does not limit its application to him.",
   ""
  ],
  "c1208-aa20": [
   "Men with schizophrenia tend to have worse premorbid functioning, not better.",
   "",
   "The stem gives nothing about treatment rates, and a lower rate in men is not the recognized sex-linked confound here.",
   "Men tend to have an earlier onset, not a later one.",
   "Outcome tends to be worse in men, so this states the difference backwards."
  ],
  "c1208-aa21": [
   "Habituation is the concern when patients get extra or altered prescan practice. Here the task itself was made easier.",
   "Task difficulty does not determine whether the temporal lobe is covered by the scan.",
   "An easier task does not change the signal's units. BOLD remains a relative percentage change.",
   "Controls were not described as under-trained. The problem is that each group was given a different version of the task.",
   ""
  ],
  "c1208-aa22": [
   "Claustrophobia can affect whether a person tolerates the scanner, but it is unrelated to the unequal number of practice sessions.",
   "Venous outflow affects where intravascular tracer methods place a signal. It does not arise from extra practice.",
   "",
   "Chronic illness is a possible confound in patient studies, but the feature that differs by design here is the amount of prescan training.",
   "Field strength would matter if the groups were scanned on different magnets, which the stem does not say."
  ],
  "c1208-aa23": [
   "A task only controls can pass guarantees a performance gap, so lower activation in patients could not be interpreted.",
   "Unfamiliarity to patients does not ensure that both groups can do the task, which is what the first stage needs.",
   "When most people fail, performance is poor and variable, and it is unclear whether the intended circuit was ever engaged.",
   "",
   "Frustration may recruit unrelated regions and blur the circuit under study."
  ],
  "c1208-aa24": [
   "This is the pattern of controls, in whom more limbic activation went with correct answers. Patients showed the reverse.",
   "",
   "Limbic activation to threat faces differed by accuracy in patients, so equal levels are not the group finding.",
   "The reported abnormality concerns limbic regions on threat faces, not a response confined to the occipital cortex.",
   "The limbic system is not silent in patients. Its stimulus-driven response to threat faces is increased and tied to errors."
  ],
  "c1208-aa25": [
   "Removing the learning phase leaves nothing to encode and does not address inefficient organization of the words.",
   "Background sounds add irrelevant input and have no support as a memory aid here.",
   "",
   "Memory deficits often persist after symptoms improve, so waiting for full remission is not a useful strategy.",
   "Faster presentation gives less time to organize the words and would be expected to make encoding harder."
  ],
  "c1208-aa26": [
   "Verbal learning deficits are linked to functional outcome, so they do matter for daily life.",
   "The deficits are already prominent at first presentation and are not a product that appears only after treatment.",
   "Nothing here shows that poor memory always comes before relapse, and his symptoms have settled.",
   "",
   "Cognitive deficits are core features of schizophrenia, so persisting memory problems do not overturn the diagnosis."
  ],
  "c1208-aa27": [
   "This swaps the two areas. The dorsolateral link is the weaker one and the ventrolateral link is the stronger one.",
   "Only the dorsolateral link was reduced. The ventrolateral link was increased.",
   "The dorsolateral link was not unchanged, and the ventrolateral link rose rather than fell.",
   "Only the ventrolateral link was increased, so the two areas did not move in the same direction.",
   ""
  ],
  "c1208-aa28": [
   "Differences in flow units would not explain opposite directions of BOLD activation, which is reported as relative change.",
   "BOLD imaging uses no tracer, so there are no half-lives to compare.",
   "The number of hippocampi sampled is not a recognized source of this disagreement, whereas task demands and performance are.",
   "fMRI involves no radiation, so dose cannot account for the difference.",
   ""
  ],
  "c1208-aa29": [
   "",
   "A response limited to the thalamus is not what was found. Motor and visual cortex activated normally.",
   "Motor cortex activation was normal on this simple task.",
   "Visual cortex activation was normal. Abnormalities appear mainly with complex input, such as combining sights and sounds.",
   "Activation was not absent. Simple sensory and motor responses look normal in these group studies."
  ],
  "c1208-aa30": [
   "A retinal failure is not what the novelty response has been taken to reflect, and the distraction here is by sounds.",
   "Too little input would not fit with turning to every passing sound. The proposed problem is excess processing of incoming events.",
   "Top-down control is thought to be too weak for targets, not excessive.",
   "",
   "Loss of motor preparation does not explain a small evoked response to distractors that need no response."
  ],
  "c1208-aa31": [
   "A larger gap would mean sharper separation of relevant from irrelevant input, the opposite of what was reported.",
   "A normal gap would not match the reported difference in prodromal groups or the difficulty described.",
   "",
   "The finding was a narrower difference between the two kinds of stimuli, not a response restricted to the relevant ones.",
   "Frontal regions did respond. What was reduced was the difference between relevant and irrelevant stimuli."
  ],
  "c1208-bb01": [
   "The stem shows reduced speech, affect and social contact, which are negative symptoms. Nothing points to damage of the motor system.",
   "Hidden voices are not needed to explain this picture. Negative symptoms can impair a person even when positive symptoms have stopped.",
   "Flat affect is a negative symptom and a source of disability, not a sign of recovery.",
   "Negative symptoms do not reliably settle before positive ones. They are harder to treat, and here they persist after the voices have gone.",
   ""
  ],
  "c1208-bb02": [
   "Prepulse inhibition is a measure of sensory gating of the startle response, not the reading of other people's feelings.",
   "Autonomic regulation concerns bodily functions such as heart rate and blood pressure, not interpreting social information.",
   "Visual acuity is the sharpness of sight. Her difficulty is in interpreting what she sees and hears from others.",
   "",
   "Motor control concerns the planning and execution of movement, not judging how coworkers feel."
  ],
  "c1208-bb03": [
   "Loss of motor activation was not the sibling finding. The sad mood induction result concerned the amygdala.",
   "Loss of visual cortex activation was not reported for siblings during sad mood induction.",
   "Excess cerebellar blood flow is not the reported block design finding in siblings.",
   "The insula was active in a PET study of aversive pictures in patients and controls. It is not the sibling finding for sad mood induction.",
   ""
  ],
  "c1208-bb04": [
   "Both findings concern patient studies of the amygdala, so the abnormality is not confined to siblings.",
   "",
   "Both papers report a difference from the usual response, and the wider evidence converges on amygdala abnormality.",
   "Where performance was examined, it did not explain the group difference.",
   "Opposite directions can both be valid, because the response depends on the task and analysis."
  ],
  "c1208-bb05": [
   "Household tools are emotionally neutral material and do not target the amygdala abnormality.",
   "Plain colored squares carry no emotional content, so a limbic group difference would be unlikely to show.",
   "A flashing checkerboard with a motor response gave normal activation in patients.",
   "",
   "Mildly happy faces showed less of a group difference than fear, anger and disgust."
  ],
  "c1208-bb06": [
   "",
   "The linked abnormality involves threat-driven limbic connectivity, not low connectivity limited to motor regions.",
   "Connectivity is not absent. It is excessive for threatening stimuli.",
   "Strong, specific connectivity for the task is what controls showed. The excess in patients is tied to the threat stimulus itself.",
   "Connectivity in patients was not normal, and the errors were not explained by slowness."
  ],
  "c1208-bb07": [
   "He sorts well until an angry face appears, which points to emotional interference rather than motor cortex failure.",
   "He evidently perceives the card, and loss of facial sensation has no bearing on following a sorting rule.",
   "Top-down task activation is reduced in patients. The excess is in stimulus-driven, bottom-up activity.",
   "",
   "Habituation of the visual cortex would not explain a lapse triggered specifically by an angry face."
  ],
  "c1208-bb08": [
   "A statistical model of activity cannot show that two regions share a nerve fiber.",
   "A good fit does not prove a causal model true. It only means the data do not reject it, and other models might fit too.",
   "Model fit concerns relations among regional signals, not whether the regions have equal blood flow.",
   "",
   "The result is drawn from group data and does not show that the effect is present in every patient."
  ],
  "c1208-bb09": [
   "Symptoms can be rated outside the scanner and related to activation, so this does not explain opposite results.",
   "Positive symptoms do differ in severity between patients, and that variation is what the correlations examine.",
   "Amygdala activity is closely tied to emotion, especially to threat, so this is not a tenable explanation.",
   "fMRI studies can examine correlations with symptoms. The divergence has also appeared between PET studies.",
   ""
  ],
  "c1208-bb10": [
   "The hairline carries little of the fear signal. The useful cue lies around the eyes.",
   "",
   "The mouth is not the region whose loss explains the deficit. Fear is read mainly from the eyes.",
   "Looking away removes the facial information that is needed and was not the helpful instruction.",
   "A quick look at the whole face does not direct attention to the eyes, which was the step that helped."
  ],
  "c1208-bb11": [
   "",
   "Happiness carries no threat, and this pairing is not the one that gave the larger amygdala response.",
   "Averted happiness is not a threat signal, and averted fear is the weaker fear condition.",
   "Both are the reverse gaze directions, which produced smaller amygdala responses than directed fear and averted anger.",
   "Only averted anger belongs to the stronger pair. Fear produced more activation when directed at the viewer."
  ],
  "c1208-bb12": [
   "Making emotion relevant to the task does not move the signal to the motor cortex.",
   "The amygdala had responded to these faces before, and judging emotion would not be expected to abolish that response.",
   "A faster fade is the opposite of the finding. Task relevance sustains the response.",
   "",
   "The finding concerns a sustained amygdala response, not one that appears only in the insula."
  ],
  "c1208-bb13": [
   "Patients showed restricted scanning of happy faces, so normal scanning was not the finding.",
   "Patients did not look only at the mouth. The eyes and mouth were not treated differently.",
   "These studies included people with schizophrenia, so they were not limited to healthy volunteers.",
   "",
   "No preference for the eyes alone was found, since there was no eye-mouth difference."
  ],
  "c1208-bb14": [
   "BOLD gives a relative signal change, not an absolute value, and it can differ between scans.",
   "The n-back is a working memory task that does engage frontal regions.",
   "",
   "Antipsychotics act on the brain, so there is no basis for saying the drug cannot affect frontal activity.",
   "Greater frontal activity on this task has been reported as a change toward normal, not as automatic worsening."
  ],
  "c1208-bb15": [
   "An equal reduction in relatives and controls was found on the emotion memory task, not on emotion identification.",
   "",
   "Relatives showed a stronger reduction than controls, not a weaker one.",
   "Alprazolam lowered amygdala activation in this study, so a rise is not expected.",
   "The drug did change amygdala activation, and more so in relatives on emotion identification."
  ],
  "c1208-bb16": [
   "Chronic illness does not make fMRI able to pick a drug. The evidence is too limited at any stage.",
   "A COMT result does not select an antipsychotic either, and single variants have small effects.",
   "No validated scan choice between even two antipsychotics exists for an individual patient.",
   "",
   "Weekly repetition adds practice effects and does not turn an unproven group measure into a guide for drug choice."
  ],
  "c1208-bb17": [
   "Schizophrenia is heritable. What is wrong is pinning it on one variant.",
   "",
   "The Met form has lower enzyme activity, but it does not stop dopamine breakdown or cause the illness by itself.",
   "An abnormal scan would not establish that this genotype caused his illness.",
   "Affected siblings would show familial risk, not that this one variant was the cause."
  ],
  "c1208-bb18": [
   "The meta-analysis did not find a large effect limited to controls.",
   "",
   "No large effect specific to patients emerged from the pooled working memory data.",
   "The meta-analysis concerned working memory activation and did not report a hippocampus-only effect.",
   "A reversed effect in patients was not the pooled result, which showed no effect on activation."
  ],
  "c1208-bb19": [
   "Unaffected siblings are useful in family designs, so there is no rule against including them.",
   "",
   "Structural MRI is used in genetic work, in fact more often than fMRI.",
   "Patients can perform memory tasks in the scanner, and such tasks have been used in genetic studies.",
   "Common variants such as COMT Val108/158Met can be genotyped. The difficulty is their small effect."
  ],
  "c1208-bb20": [
   "Low prefrontal activation is a milder group-level finding in at-risk samples and cannot forecast her individual course.",
   "Higher amygdala activation to threat is also a group finding and does not show who will become ill.",
   "Reproducing a result on two scans does not make it predictive of later psychosis.",
   "At-risk groups do differ from controls. The limit is that group differences do not predict one person's outcome.",
   ""
  ],
  "c1208-bb21": [
   "",
   "Activation can be measured before psychosis, and at-risk fMRI studies do exactly that.",
   "Attenuated positive symptoms are rated in help-seeking young people and are how such samples are recruited.",
   "Chronic illness is absent by design in a risk study and would not answer which symptom the finding reflects.",
   "Recruitment route is not the key flaw. The issue is that other symptom dimensions were probably present and not separated out."
  ],
  "c1208-bb22": [
   "One scan of chronically ill patients cannot show how activation changed on the way to psychosis.",
   "Healthy teenagers alone do not include the at-risk young people whose transition is of interest.",
   "",
   "A single at-risk versus control comparison shows a difference at one time, not change within people.",
   "Scanning parents once does not track the teenagers' brain activity as their state changes."
  ],
  "c1208-bb23": [
   "This reverses both findings. Default mode connectivity was higher and cingulo-opercular connectivity lower.",
   "",
   "Cingulo-opercular connectivity was decreased in at-risk youth, not increased.",
   "Connectivity within the default mode network was increased, not decreased.",
   "Default mode connectivity was altered upward, and cingulo-opercular connectivity fell rather than rose."
  ],
  "c1208-bb24": [
   "A regional loss of blood supply is not the proposed explanation for this pattern of deficits.",
   "Sensory regions developing after adulthood is not a basis for this contrast, which turns on how much plasticity each system needs.",
   "This is backwards. The hippocampus and prefrontal cortex have high plasticity.",
   "The relative sparing of motor function is explained by its lower need for plasticity, not by protection from antipsychotics.",
   ""
  ],
  "c1208-bb25": [
   "Stress does not give a mouse the full clinical disorder, and no suitable animal model of it exists.",
   "A clinical diagnosis rests on human symptoms and function, which a mouse does not share.",
   "",
   "Mice are used to study the genetic, molecular and physiologic basis of traits, not to test scanner safety.",
   "Delusions cannot be established in a mouse. Gene changes are judged by measurable behaviors instead."
  ]
 },
 "checks": {
  "s1208-a1": [
   {
    "q": "Which two uses of fMRI have expanded the most?",
    "a": "**Task activation mapping** and **resting-state connectivity** mapping."
   },
   {
    "q": "What serves as the tracer in arterial spin labeling, and what does the method measure?",
    "a": "The patient's **own arterial water** is magnetically tagged, so nothing is injected. It measures **perfusion** in **mL/100 g/min**."
   },
   {
    "q": "A research question concerns receptor function. Should the team reach for PET or fMRI?",
    "a": "**PET**. Most schizophrenia PET work now examines receptors, while brain-behavior studies use **fMRI**."
   }
  ],
  "s1208-a2": [
   {
    "q": "Why does an active region look brighter on BOLD imaging?",
    "a": "Blood flow rises **more than oxygen use**, so local **deoxyhemoglobin falls** and there is less signal loss."
   },
   {
    "q": "Which design lets an investigator separate correct from incorrect trials?",
    "a": "The **event-related** design, which time-locks the response to each stimulus. A **block** design mixes errors in with correct trials."
   },
   {
    "q": "How large is the BOLD change at 1.5 T?",
    "a": "About **0.25% to 5%**, whereas changes above **25%** have been seen at 3 T and 7 T."
   }
  ],
  "s1208-a3": [
   {
    "q": "What thresholding rule is commonly used at group level, and what does Gaussian field theory say it yields?",
    "a": "An uncorrected **P of .005** for height plus a cluster **P of .05 or less**, giving a corrected **P < .05** in theory."
   },
   {
    "q": "What did Eklund and colleagues (2016) find about cluster-size testing on resting data?",
    "a": "False positives occurred in **up to 70%** of runs instead of the expected **5%**, worst with a lenient first threshold. **Voxel-by-voxel** testing was safe and permutation testing did better."
   },
   {
    "q": "How does region-of-interest analysis differ from a whole-brain search?",
    "a": "It takes **percentage signal change** from selected nodes of a **hypothesized network**."
   }
  ],
  "s1208-a4": [
   {
    "q": "What does functional connectivity actually measure?",
    "a": "The **correlation over time** of neural activity between regions. It is a statistical link and does **not prove a direct connection**."
   },
   {
    "q": "In graph theory applied to the brain, what are a node and an edge?",
    "a": "A **node** is a brain region that communicates with others; an **edge** is the link between two nodes, **valued by connection strength**."
   },
   {
    "q": "Can imaging connectivity measures be used to test an individual patient for schizophrenia?",
    "a": "No. They are **potential biomarkers** drawn from **group comparisons** and remain research aims."
   }
  ],
  "s1208-a5": [
   {
    "q": "What can a small fMRI sample that includes patients show?",
    "a": "It may be **barely adequate** for a patient-control difference and is **not informative** about clinical variables or other patient groups."
   },
   {
    "q": "Why is a control group of undergraduates a problem?",
    "a": "Patients are likely to be **older**, so age is mixed with illness. Controls should be **balanced on sociodemographic factors**."
   },
   {
    "q": "What bias can arise from excluding acutely ill patients?",
    "a": "Findings may generalize just to **clinically stable** patients or those with **heavier negative symptoms**."
   }
  ],
  "s1208-a6": [
   {
    "q": "In the two-stage plan, what does failure to activate a region on an easy task indicate?",
    "a": "Because both groups perform near perfection, it indicates that patients are **not recruiting the needed circuit**."
   },
   {
    "q": "What is the drawback of giving patients an easier, difficulty-titrated version of a task?",
    "a": "The two groups have then **done different tasks**."
   },
   {
    "q": "For angry and fearful faces, how does limbic activation relate to accuracy in each group?",
    "a": "More activation went with **correct** answers in controls but with **incorrect** answers in people with schizophrenia."
   }
  ],
  "s1208-a7": [
   {
    "q": "During word encoding in schizophrenia, how are temporal links with the DLPFC and VLPFC altered?",
    "a": "The **DLPFC** link is **reduced**, and the **VLPFC** link is **increased**, possibly as ineffective compensation."
   },
   {
    "q": "What happens to recognition when patients are given a semantic strategy at learning?",
    "a": "Their later recognition accuracy becomes **normal**, which points to **inefficient organization** as part of the deficit."
   },
   {
    "q": "Which memory-task region shows the more consistent reduction in activation, inferior prefrontal cortex or hippocampus?",
    "a": "The **inferior prefrontal cortex**. Hippocampal findings are mixed, and **task difficulty** may explain some of that."
   }
  ],
  "s1208-a8": [
   {
    "q": "What general pattern separates simple sensory processing from complex processing in schizophrenia?",
    "a": "Simple sensory responses, such as to a flashing checkerboard, look **normal**, while tasks requiring **integration** look abnormal."
   },
   {
    "q": "In the visual oddball study, what may explain reduced evoked potentials to targets and to novel distractors?",
    "a": "For targets, **too little top-down activation**; for novel distractors, **overprocessing of bottom-up events**."
   }
  ],
  "s1208-b1": [
   {
    "q": "What does the emotion imaging literature in schizophrenia largely converge on?",
    "a": "Abnormal activation of the **amygdala and linked regions**, apparently greater for **negative** material and not tied to one specific emotion."
   },
   {
    "q": "Which group besides patients showed no amygdala activation during sad mood induction, and why does it matter?",
    "a": "**Unaffected siblings**, which hints at a **vulnerability trait** and not only an effect of illness."
   },
   {
    "q": "When rating emotional intensity, which side of the amygdala did negative faces activate in patients and in controls?",
    "a": "**Both sides** in patients, but the **right side only** in controls."
   }
  ],
  "s1208-b2": [
   {
    "q": "How do top-down and bottom-up limbic activation differ in schizophrenia?",
    "a": "**Top-down**, task-driven activation is **reduced**; **bottom-up** activation to angry or fearful faces is **increased**."
   },
   {
    "q": "Which symptom correlated highly with fear-driven amygdala activity, when most other correlations were modest?",
    "a": "**Affective flattening**."
   },
   {
    "q": "Why might excess amygdala activity impair memory?",
    "a": "The amygdala works closely with the **hippocampus** to form **episodic memories**, though this still needs study."
   }
  ],
  "s1208-b3": [
   {
    "q": "What are the two proposed visual routes to the amygdala and their jobs?",
    "a": "A fast **subcortical, thalamic** route gives early **threat alarm**; a slow **geniculostriate** route does **detailed evaluation**."
   },
   {
    "q": "What reversed the eye-region fear deficit after bilateral amygdala damage?",
    "a": "**Telling the patient to look at the eyes**, though the benefit was **temporary**."
   },
   {
    "q": "Which gaze direction strengthens the amygdala response for fear and for anger?",
    "a": "**Direct** gaze for **fear** and **averted** gaze for **anger**."
   }
  ],
  "s1208-b4": [
   {
    "q": "What was seen on the n-back task after switching from first- to second-generation antipsychotics?",
    "a": "**More dorsolateral prefrontal and parietal** activity."
   },
   {
    "q": "Why study a drug probe in unaffected relatives?",
    "a": "They can carry **heritable brain traits** while being well and unmedicated, so drug effects are seen **without illness or treatment** effects."
   },
   {
    "q": "Why are antipsychotic effects on fMRI still unproven?",
    "a": "**Double-blind** studies are lacking, most reports are **cross-sectional**, and **clinical stabilization** or **practice** could explain changes."
   }
  ],
  "s1208-b5": [
   {
    "q": "What does COMT encode, and what is the effect of the Met form of Val108/158Met?",
    "a": "**Catechol-O-methyltransferase**, which breaks down **dopamine**. The Met form has **lower enzyme activity** and has been linked to lower prefrontal activity."
   },
   {
    "q": "What did the 2022 Psychiatric Genomics Consortium study find?",
    "a": "Common-variant signals at **287 loci** (up from **108** in 2014), clustering in genes active in neurons and synapses."
   },
   {
    "q": "How did older candidate genes such as COMT and DISC1 fare against genome-wide data?",
    "a": "They were **not supported** when re-examined in **2015**."
   }
  ],
  "s1208-b6": [
   {
    "q": "What do at-risk people show on n-back and threat-naming tasks?",
    "a": "**Less** dorsolateral and medial prefrontal activation on n-back, milder than in schizophrenia, and **more amygdala** activation when naming threat, similar to schizophrenia."
   },
   {
    "q": "How does resting connectivity change within the default mode and cingulo-opercular networks in youth at risk?",
    "a": "It is **increased** within the **default mode** network and **decreased** within the **cingulo-opercular** network."
   },
   {
    "q": "Can fMRI tell a family whether their at-risk child will become psychotic?",
    "a": "**No**. Longitudinal studies are few, and imaging differences are **group findings**."
   }
  ],
  "s1208-b7": [
   {
    "q": "Which systems are more vulnerable in schizophrenia, and what property may explain it?",
    "a": "The **olfactory system, hippocampus and prefrontal cortex**, which keep **high plasticity** during and after maturation."
   },
   {
    "q": "What strategy addresses the lack of a suitable animal model of schizophrenia?",
    "a": "Study **endophenotypes** measurable in both people and rodents, such as **sensorimotor gating** or fear conditioning."
   }
  ]
 },
 "visuals": [
  {
   "sec": "s1208-a8",
   "block": {
    "type": "heatmap",
    "title": "Simple input looks normal, complex input does not",
    "cols": [
     "Sensory or association areas",
     "Motor areas",
     "Frontal or prefrontal",
     "Parietal",
     "Right thalamus"
    ],
    "rows": [
     {
      "label": "Flashing checkerboard",
      "v": [
       1,
       1,
       0,
       0,
       0
      ]
     },
     {
      "label": "Sights and sounds together",
      "v": [
       0,
       0,
       2,
       2,
       2
      ]
     },
     {
      "label": "Visual oddball: targets",
      "v": [
       3,
       0,
       0,
       0,
       0
      ]
     },
     {
      "label": "Visual oddball: novel items",
      "v": [
       3,
       0,
       3,
       0,
       0
      ]
     }
    ],
    "legend": [
     "Not reported",
     "Normal activation",
     "Reduced activation",
     "Increased activation"
    ],
    "note": "Group findings in schizophrenia. In the visual oddball, the circuits for targets and novel items were themselves underactive, while the areas shown here were overactive."
   }
  }
 ]
});
