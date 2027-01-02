({
  title: "Inflammation: Mechanisms, Treatment and the Overall Picture",
  sections: [
    { id: "s1308b-b1", title: "How Inflammation Reaches the Brain", blocks: [
      { type: "p", text: "Peripheral inflammation can reproduce essentially **every biologic difference** seen between people with and without depression. This breadth once led researchers to call major depressive disorder (MDD) an inflammatory disorder. That view is no longer held: inflammation is probably directly relevant to only **a subgroup** of depressed people." },
      { type: "list", title: "Depression-like changes that inflammation can produce", items: [
        "**Glucocorticoid resistance**",
        "A **flatter daily cortisol rhythm**",
        "Altered **sleep architecture**",
        "Changed **monoamine and glutamate** signaling",
        "Fewer **glial cells**, and glia that work less well"
      ] },
      { type: "p", text: "The last two matter most for symptoms. Altered neurotransmission and failing glia disturb functional brain circuits, and this may be especially relevant to **anhedonia**." },
      { type: "h", text: "Routes from body to brain" },
      { type: "table", caption: "How peripheral immune signals reach the central nervous system (CNS)", head: ["Route", "How it works"], rows: [
        ["Circumventricular organs", "Cytokines pass through **fenestrated capillaries**"],
        ["Transporters", "Cytokines are carried across by **saturable** transporters"],
        ["Peripheral sensory afferents", "Nerve signals reach the **nucleus of the solitary tract**, which activates **catecholaminergic** projections to higher areas"],
        ["Immune cell trafficking", "**CCL2** release draws monocytes and T-cells out of the **bone marrow**; they travel to the brain or meninges and secrete cytokines"],
        ["Blood-brain barrier (BBB) disruption", "A leaky barrier gives cytokines **direct access** to brain tissue"]
      ] },
      { type: "h", text: "Immune cell trafficking" },
      { type: "steps", title: "From threat to altered behavior", items: [
        ["Threat", "The brain detects a threat, which may be **infectious or noninfectious**."],
        ["Signal", "It releases the chemokine **CCL2** (C-C motif ligand 2)."],
        ["Mobilization", "Monocytes and T-cells leave the **bone marrow** and move toward the CNS."],
        ["Destination", "Depending on the trigger, the cells enter the **parenchyma** or gather in the **meninges**."],
        ["Effect", "They secrete cytokines that change CNS functions important in depression."]
      ] },
      { type: "table", caption: "Cell type appears to shape the behavioral effect, at least in part", head: ["Phenotype", "Monocytes", "T-cells"], rows: [
        ["Inflammatory", "**M1 type**", "**CD8 effector** T-cells"],
        ["Anti-inflammatory", "**M2 type**", "**Regulatory** T-cells (Treg)"]
      ] },
      { type: "p", text: "Trafficking can also protect. In **rodents**, resilience to stress, and learning from it, depends on immune cells entering the **subarachnoid space**. There they release **IL-4**, which passes into the CNS and induces brain-derived neurotrophic factor (**BDNF**) in the **hippocampus**. Many kinds of antidepressant treatment raise hippocampal BDNF too." },
      { type: "h", text: "Targeted barrier disruption" },
      { type: "p", text: "In animals, psychological stress that activates peripheral inflammation does not open the whole BBB at random. It opens **selected areas** where cytokines have specific behavioral effects. These effects add to depression but probably had **adaptive** value during evolution. The best example is the **nucleus accumbens**, a key site for inflammation-induced anhedonia. Stress-induced inflammation lowers **claudin 5** there and the barrier leaks. Claudin 5 is also reduced in the nucleus accumbens in **postmortem** brains of people with depression." },
      { type: "callout", kind: "exam", title: "Claudin 5 and anhedonia", text: "Less **claudin 5** means a leaky BBB in the **nucleus accumbens**. The link is shown in animal stress models, with matching postmortem findings in depression." },
      { type: "callout", kind: "pearl", title: "Immune cells are not always the enemy", text: "In rodents, immune cells in the subarachnoid space support **resilience** through **IL-4** and hippocampal **BDNF**. The phenotype of the cell matters, not just its presence." },
      { type: "callout", kind: "caution", title: "Do not overgeneralize", text: "Inflammation can mimic the whole biology of depression, yet MDD is **not** an inflammatory disorder as such. Most of the trafficking and barrier evidence comes from **animal studies**." }
    ] },
    { id: "s1308b-b2", title: "Dopamine, Serotonin and the Kynurenine Pathway", blocks: [
      { type: "p", text: "Abnormal monoamine signaling may not be essential to every depression, but it may matter in subgroups, including people with raised inflammation. Among the monoamines, **dopamine** is the one inflammation affects most, and the best studied. It is linked to **anhedonia** and to **psychomotor slowing**, symptoms that also occur in other illnesses, for example among the **negative symptoms of schizophrenia**." },
      { type: "h", text: "Dopamine: hit at every step" },
      { type: "table", caption: "Where inflammation disrupts dopamine signaling", head: ["Step", "What inflammation does", "Result"], rows: [
        ["Synthesis", "Oxidative stress destroys **tetrahydrobiopterin (BH4)**, a cofactor for making monoamines from precursors such as phenylalanine", "**Less dopamine made**"],
        ["Packaging and release", "Lowers **VMAT2**, the transporter that loads transmitter for release", "**Less dopamine released**"],
        ["Postsynaptic response", "Impairs **D2 receptor** function", "**Weaker signal**"]
      ] },
      { type: "p", text: "Human evidence comes from treatment with interferon (IFN)-alpha. It raises the **phenylalanine/tyrosine ratio**, a marker of reduced BH4 activity. The rise is associated with more **fatigue** and with lower cerebrospinal fluid (CSF) levels of dopamine and its metabolite **HVA** (homovanillic acid)." },
      { type: "h", text: "Serotonin: an early theory revised" },
      { type: "p", text: "Earlier work focused on serotonin. Cytokines such as **IFN-gamma** and **TNF** switch on an enzyme called **IDO** (indoleamine 2,3-dioxygenase). IDO helps hold immune activation in check by diverting **tryptophan** away from serotonin and toward **kynurenine**. Higher peripheral IDO activity predicted depression during IFN-alpha treatment, so a shortage of brain serotonin seemed a likely cause. CSF studies did not support this." },
      { type: "table", caption: "CSF findings during IFN-alpha treatment", head: ["Measure", "Level", "Link to depressive symptoms"], rows: [
        ["Tryptophan", "**Normal**", "**None**"],
        ["Kynurenine", "**Markedly raised**", "**Associated** with their development"]
      ] },
      { type: "steps", title: "From cytokine to neurotoxic metabolite", items: [
        ["Induction", "TNF and IFN-gamma switch on **IDO**."],
        ["Diversion", "Tryptophan becomes **kynurenine** instead of serotonin."],
        ["Transport", "**Active transport** carries kynurenine into the CNS."],
        ["Conversion", "It is broken down into neuroactive products, above all **quinolinic acid (QUIN)**, which is neurotoxic."],
        ["Association", "QUIN is linked to depressive symptoms in people given IFN-alpha, and in medically healthy people who have MDD with **raised inflammation**."]
      ] },
      { type: "p", text: "In medically healthy people with MDD, more QUIN in the CNS goes along with a **smaller striatum** and with **treatment resistance**." },
      { type: "callout", kind: "exam", title: "Kynurenine, not tryptophan", text: "During IFN-alpha treatment, depressive symptoms track with **raised CSF kynurenine**. CSF tryptophan stays **normal**, which argues against simple serotonin depletion." },
      { type: "callout", kind: "pearl", title: "Think dopamine", text: "Prominent **anhedonia and psychomotor slowing** in an inflamed patient fit the dopamine effects: less **BH4**, less **VMAT2** and weaker **D2** function." },
      { type: "callout", kind: "caution", title: "Peripheral is not central", text: "Peripheral IDO activity predicted IFN-alpha depression, but this did **not** prove low brain serotonin. Check what the **CSF** shows before inferring a central change." }
    ] },
    { id: "s1308b-b3", title: "Glutamate, Glia and Excitotoxicity", blocks: [
      { type: "p", text: "In a healthy brain, glutamate signaling is tightly controlled and mostly confined to the **synapse**. There it supports **long-term potentiation** and other processes behind learning and memory. Control is vital because glutamate is **excitotoxic** when there is too much of it or when it reaches the wrong place." },
      { type: "p", text: "Glial cells around the synapse provide that control. **Astrocytes** clear 90 percent of synaptic glutamate through **excitatory amino acid transporters (EAATs)**." },
      { type: "h", text: "Evidence in depression" },
      { type: "p", text: "Glutamate was implicated in depression even before ketamine, an **NMDA receptor antagonist**, became a treatment for MDD. Some of the most consistent **postmortem** findings in MDD are losses of:" },
      { type: "list", items: ["**astrocytes**", "**oligodendrocytes**", "**EAATs**"] },
      { type: "p", text: "Inflammatory mediators can cause all three." },
      { type: "steps", title: "How inflammation floods the extracellular space with glutamate", items: [
        ["Uptake falls", "**TNF** and **IL-1 beta** lower the number of EAATs that glia express."],
        ["Transport reverses", "The same cytokines flip EAATs so that they **release** glutamate rather than absorb it."],
        ["Glia die", "**Astroglia and oligodendrocytes** are lost, so control weakens further."],
        ["More is pushed out", "Inflammatory mediators and oxidative stress boost the **cystine/glutamate (xCT) transporter** and promote binding of **ATP to P2X7** purinergic receptors."],
        ["Wrong receptors are reached", "Glutamate spills over to **extrasynaptic NMDA receptors**."],
        ["Support is lost", "Growth factors such as **BDNF** fall, and neural elements lose trophic support."]
      ] },
      { type: "table", caption: "Same receptor family, opposite effects by location", head: ["NMDA receptor site", "Effect on growth factors", "Consequence"], rows: [
        ["Synaptic", "**Stimulates** release", "Trophic support"],
        ["Extrasynaptic", "**Reduces** factors such as BDNF", "**Loss** of trophic support"]
      ] },
      { type: "p", text: "**QUIN** also stimulates extrasynaptic NMDA receptors. The kynurenine and glutamate pathways therefore meet at the same harmful target." },
      { type: "h", text: "Magnetic resonance spectroscopy" },
      { type: "table", caption: "Where glutamate is raised", head: ["Group", "Region with more glutamate"], rows: [
        ["Patients receiving IFN-alpha", "**Left striatum** and **dorsal anterior cingulate**"],
        ["Medically healthy people with MDD and raised inflammation", "**Left striatum**"]
      ], note: "In both groups, higher striatal glutamate was associated with anhedonia and psychomotor performance." },
      { type: "callout", kind: "exam", title: "Location decides the effect", text: "**Synaptic** NMDA receptors promote growth factor release. **Extrasynaptic** NMDA receptors lower **BDNF**. Both spilled glutamate and **QUIN** act on the extrasynaptic group." },
      { type: "callout", kind: "pearl", title: "Glia are the gatekeepers", text: "**Astrocytes** remove most synaptic glutamate. When cytokines disable or kill glia, the damage feeds itself: fewer glia, more stray glutamate." },
      { type: "callout", kind: "caution", title: "Glutamate is not simply bad", text: "Within the synapse, glutamate is **essential** for cognition, including memory and learning. Harm comes from **excess** or from the **wrong location**." }
    ] },
    { id: "s1308b-b4", title: "Reward and Threat Circuits on Imaging", blocks: [
      { type: "p", text: "Neuroimaging shows the sum of these chemical effects. Two kinds of immune stimulus are studied, and the results agree with those in people who have MDD and raised inflammation." },
      { type: "defs", title: "Immune stimuli used in studies", items: [
        ["Chronic", "**IFN-alpha** treatment"],
        ["Acute", "**Lipopolysaccharide (LPS, an endotoxin)** or **typhoid vaccine**"]
      ] },
      { type: "list", title: "The shared pattern", items: [
        "**Lower** activity in the **basal ganglia**",
        "**Higher** activity in parts of the **cingulate cortex** that handle mood modulation, risk assessment and error detection"
      ] },
      { type: "h", text: "Reward and motor circuits" },
      { type: "table", wide: true, caption: "Immune activation, circuit change and symptom", head: ["Group", "Stimulus or marker", "Brain finding", "Linked to"], rows: [
        ["Patients on treatment", "IFN-alpha", "Impaired **ventral striatum** activity", "**Anhedonia**"],
        ["Patients on treatment", "IFN-alpha", "Impaired activity in **motor areas** of the basal ganglia", "**Psychomotor slowing**"],
        ["Healthy volunteers", "Endotoxin", "Blunted ventral striatal response while **anticipating reward**", "Emerging depressive symptoms"],
        ["People given the vaccine", "Typhoid vaccine", "Lower **mesolimbic** connectivity, including nucleus accumbens and subgenual anterior cingulate (sgACC)", "Raised **IL-6** and depressive symptoms"],
        ["Unmedicated, medically healthy MDD", "Higher plasma **CRP**", "Lower connectivity of ventral striatum with **ventromedial prefrontal cortex (vmPFC)**", "**Anhedonia**"],
        ["Unmedicated, medically healthy MDD", "Higher plasma CRP", "Lower connectivity among **dorsal striatum**, vmPFC and **presupplementary motor area**", "**Psychomotor slowing**"]
      ], note: "The same CRP-related study population shows both patterns: one circuit for loss of pleasure, another for slowing." },
      { type: "h", text: "Threat circuits" },
      { type: "p", text: "Inflammatory stimuli also switch on threat circuitry: the **cingulate, amygdala, insula and hippocampus**. Two patient groups show opposite effects:" },
      { type: "list", items: [
        "In **chronic hepatitis C**, IFN-alpha **increased** the response of the **right amygdala** to **sad faces**.",
        "In **rheumatoid arthritis**, drugs that block **TNF** had the **opposite** effect."
      ] },
      { type: "h", text: "What it means" },
      { type: "p", text: "Inflammation alters regions and circuits tied to the symptoms it produces most strongly: **anhedonia, psychomotor slowing and anxiety**. These symptoms probably **cut across** current psychiatric diagnoses rather than belonging to depression alone." },
      { type: "callout", kind: "exam", title: "Ventral versus dorsal striatum", text: "**Ventral** striatum with vmPFC goes with **anhedonia**. **Dorsal** striatum with vmPFC and presupplementary motor area goes with **psychomotor slowing**." },
      { type: "callout", kind: "pearl", title: "Down in reward, up in threat", text: "A simple summary of the imaging work: inflammation turns **reward and motor** circuits **down** and **threat** circuits **up**." },
      { type: "callout", kind: "caution", title: "Associations in groups", text: "These are mostly **associations** between inflammatory markers, circuits and symptoms in study groups. They cut across diagnoses, so a circuit finding does not identify MDD." }
    ] },
    { id: "s1308b-b5", title: "Anti-inflammatory Treatment", blocks: [
      { type: "p", text: "If inflammation contributes to depression, lowering it should help people whose inflammation is raised. Several lines of evidence support this. Two limits follow:" },
      { type: "list", items: [
        "**Not every** depressed patient will benefit, because inflammation does not define MDD.",
        "Benefit should be greater for the **symptoms inflammation induces most strongly**, and evidence suggests that it is."
      ] },
      { type: "h", text: "Nonspecific agents: many studies, little clarity" },
      { type: "p", text: "The most studied drugs are the least informative. They include **nonsteroidal anti-inflammatory drugs (NSAIDs), omega-3 fatty acids, minocycline and COX 2 inhibitors**. All have **off-target effects**, some antidepressant and some prodepressant, which confound the results." },
      { type: "table", caption: "Nonspecific agents compared with cytokine antagonists", head: ["Feature", "Nonspecific agents", "Cytokine antagonists"], rows: [
        ["Off-target effects", "**Wide range**", "**Minimal or none**"],
        ["What a mood effect means", "Hard to interpret", "Likely due to change in **peripheral** inflammation"],
        ["Evidence", "**Mixed**: some positive meta-analyses, but with effect sizes that were probably unrealistic; newer large trials generally show no consistent benefit in unselected, medically healthy patients", "Benefit with raised inflammation; none with normal markers (see the update)"]
      ] },
      { type: "h", text: "Cytokine antagonists in autoimmune disease" },
      { type: "p", text: "A mega-analysis (sample 10,743) pooled trials that blocked **TNF, IL-6 or IL-12/23**. The overall antidepressant effect was modest (d = 0.29). Blocking IL-12/23 or IL-6 worked best; blocking TNF reached only trend level. Three cautions apply:" },
      { type: "list", items: [
        "The effect appeared only in patients with **elevated depressive symptoms**.",
        "It shrank after adjustment for **improvement in the medical illness**.",
        "Few patients were depressed at the start, and relief of the medical disease can itself lift mood."
      ] },
      { type: "h", text: "Cytokine antagonists in medically healthy depression" },
      { type: "table", caption: "Trials in medically healthy depressed patients", head: ["Drug", "Target", "Studies", "CRP needed to reveal benefit"], wide: true, rows: [
        ["**Infliximab**", "**TNF**", "Two", ">5 mg/L (see the update)"],
        ["**Sirukumab**", "**IL-6**", "One", ">8 mg/L"]
      ], note: "Neither works in unselected patients, whether unipolar or bipolar. Benefit in those with high inflammation is modest." },
      { type: "p", text: "People with early life adversity may also benefit. Adversity is repeatedly associated with higher adult inflammation, both at rest and under stress. Because the CRP levels needed are quite high, **most** depressed patients are unlikely to gain from anti-inflammatory treatment." },
      { type: "h", text: "Possible harm when inflammation is low" },
      { type: "list", items: [
        "**Infliximab, treatment-resistant depression (60 patients):** with pretreatment CRP below 5 mg/L, placebo did significantly better than the drug (see the update).",
        "**Infliximab, bipolar depression:** the numbers pointed the same way.",
        "**Omega-3 monotherapy for MDD (largest randomized trial):** patients with lower inflammation did better on placebo.",
        "**Omega-3 for prevention, age 50 and older:** depression became more common over time with the fatty acid."
      ] },
      { type: "callout", kind: "exam", title: "No overall benefit from infliximab", text: "In treatment-resistant depression, the TNF antagonist infliximab showed **no overall benefit** over placebo. Its apparent benefit at high CRP is **exploratory**, and **no** anti-inflammatory drug is approved for depression (see the update)." },
      { type: "callout", kind: "pearl", title: "Why cytokine blockers are good probes", text: "Cytokine antagonists are **large molecules** that hardly enter the brain. A mood effect therefore suggests that inflammation in the **body** can drive brain function." },
      { type: "callout", kind: "caution", title: "Not harmless by default", text: "With **low** inflammation, anti-inflammatory treatment may do **worse than placebo**, although this too rests on exploratory analysis. Do not assume that it is a safe add-on for every depressed patient." }
    ] },
    { id: "s1308b-b6", title: "Inflammation, Standard Treatment and Open Questions", blocks: [
      { type: "p", text: "Evidence is **mixed** on whether antidepressants, or augmenting drugs such as **atypical antipsychotics**, reduce inflammation. It is also unclear whether any such action adds to their benefit." },
      { type: "p", text: "A more consistent finding is that raised inflammatory markers before treatment predict a **poorer response** to **psychotherapy** as well as to **antidepressants**. Newer work adds detail: the level of inflammation may influence **which** drug works." },
      { type: "table", caption: "Response when inflammation is raised", head: ["Treatment", "Pattern reported"], rows: [
        ["Serotonergic antidepressants", "Poorer response; raised inflammation is often defined as CRP >1 mg/L"],
        ["Catecholaminergic agents, especially dopaminergic", "Preferential response"],
        ["**Lurasidone** in bipolar depression", "Response was linearly related to CRP; it beat placebo only when CRP was elevated"],
        ["**Ketamine**", "Some evidence that inflammation may predict response"]
      ], note: "The findings on serotonergic and catecholaminergic agents are post hoc." },
      { type: "p", text: "The pattern fits the biology. Inflammation mainly disrupts **dopamine and glutamate** signaling and matters less for **serotonin** activity in the CNS." },
      { type: "h", text: "Climate and weather" },
      { type: "p", text: "A useful picture is that inflammation acts like the **climate** and its downstream mediators act like the **weather**. Inflammation sets background conditions that favor depression. The more immediate drivers are **monoamines, glutamate and kynurenine metabolites**." },
      { type: "h", text: "Open questions" },
      { type: "table", caption: "What still needs an answer", head: ["Question", "Why it matters"], rows: [
        ["What does **adaptive immunity** contribute?", "Most studies cover **innate** immunity. In recent animal work, **T-cells** interact directly with CNS processes that support stress resilience, learning and memory"],
        ["Are downstream mediators **specific** to inflammation, or shared by depression in general?", "The answer guides the search for **predictive biomarkers**, alone or combined"],
        ["Is there one immune-based subtype or several?", "Treatment may work broadly, or may need to target **specific mediators** in finer subtypes"],
        ["Why might anti-inflammatory drugs do harm when inflammation is **low**?", "It is a **patient safety** issue. Immune processes may matter in these patients too, but in a different way that needs different treatment"]
      ] },
      { type: "callout", kind: "exam", title: "Inflammation and standard treatment", text: "Raised inflammatory markers before treatment go with a **poorer response**, whether the treatment is an **antidepressant** or **psychotherapy**. Evidence for matching a drug class to CRP is only **post hoc**." },
      { type: "callout", kind: "pearl", title: "Climate, not weather", text: "Inflammation is the **background climate**. Monoamines, glutamate and kynurenine products are the **weather** that brings on the episode." },
      { type: "callout", kind: "caution", title: "Post hoc evidence", text: "Choosing an antidepressant by CRP rests largely on **post hoc** findings. Treat it as a promising lead, not a settled rule." }
    ] },
    { id: "s1308b-b7", title: "State, Trait and Acquired Markers of Depression", blocks: [
      { type: "p", text: "Severe and persistent depression, including MDD, is associated with many neurobiologic disturbances. These help explain some of the differences in presentation and treatment response. It helps to sort them by how they behave over time." },
      { type: "table", wide: true, caption: "Three patterns of abnormality, and a hybrid", head: ["Pattern", "Behavior", "Examples", "Clinical link"], rows: [
        ["**State-dependent**", "**Reverses** with treatment or spontaneous remission", "**Hypercortisolism**; more **phasic REM** sleep; trouble staying asleep; impaired cellular immunity; less blood flow and glucose use in the anterior brain; higher **amygdala** glucose metabolism", "**Older** patients, more severe symptoms"],
        ["**Trait-like**", "More enduring; partly **heritable**", "Less **slow-wave sleep**; **short REM latency**; blunted nocturnal growth hormone (GH) release; more connectivity within the default mode network (DMN)", "**Early onset**, greater risk of recurrence"],
        ["**Acquired, persistent**", "Develops and lasts", "Smaller **hippocampus** and **anterior cingulate**; enlarged **adrenal cortex**; periventricular hyperintensities; altered CRH synthesis", "Changes that are global or focal"],
        ["**Hybrid**", "**Slow** to normalize", "**Blunted TSH** response to TRH; **dexamethasone nonsuppression**", "If it persists after remission, **high relapse risk**"]
      ] },
      { type: "h", text: "State markers and the melancholic picture" },
      { type: "p", text: "The state-dependent changes seem to show what happens when short-term stress responses, normally **adaptive**, continue under **sustained stress**. Severe or **melancholic** episodes with these features tend to be **longer, more disabling and more likely to relapse**. They also tend to benefit more from **medication or ECT** than from nonspecific or psychotherapeutic interventions." },
      { type: "h", text: "Traits and heritability" },
      { type: "p", text: "The inherited part of the trait markers partly reflects **weaker serotonin (5-HT) braking** of the stress and threat response. Studies of families and of other high-risk groups support this. A link to the 5-HT transporter s allele has also been reported (see the update)." },
      { type: "p", text: "The risk of mood disorders is partly inherited. It is most likely polygenetic and probably best understood through **gene-environment interaction** models." },
      { type: "list", title: "Greater heritability goes with", items: [
        "**Earlier** onset",
        "More **comorbidity**",
        "Higher risk of **recurrence**",
        "More **hypomanic or manic** episodes"
      ] },
      { type: "p", text: "There is a paradox here. **Early-onset chronic depression** and **bipolar depression** are among the more heritable mood disorders, yet they are relatively **less** likely to show state-dependent disturbances. Differences in genetic vulnerability, clinical presentation and the effect of **age** on the brain probably explain this." },
      { type: "h", text: "Aging" },
      { type: "p", text: "Aging and the toll of repeated episodes are hard to separate. Brain diseases of aging clearly raise the risk of depression and **lower** the response to conventional treatment. **Late-onset depression with cerebral atherosclerosis** shows how closely brain function and mood are connected." },
      { type: "h", text: "The human side" },
      { type: "p", text: "Depression remains a human experience. Everyone can relate to grief or lost love, while animal experiments rely on a contrived model: **prolonged, inescapable stress**. Close bonds and a lasting sense of **self-worth and competence** matter greatly, and blows to them can lead to depression in vulnerable people. Learning why adaptation succeeds or fails offers the best hope for prevention and relief." },
      { type: "callout", kind: "exam", title: "Sort the sleep findings", text: "**State:** more phasic REM and poor sleep maintenance. **Trait:** less slow-wave sleep and **short REM latency**." },
      { type: "callout", kind: "pearl", title: "Persistent nonsuppression", text: "**Dexamethasone nonsuppression** or a **blunted TSH response** that lasts after remission signals a high risk of **relapse**." },
      { type: "callout", kind: "caution", title: "Absence proves little", text: "Normal state markers do not exclude a serious or heritable mood disorder. **Bipolar depression** and early-onset chronic depression show these markers relatively **less** often." }
    ] }
  ]
})
