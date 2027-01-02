({
  title: "Measuring Dopamine: Methods, Tracers and Findings",
  sections: [
    { id: "s1209a-b1", title: "Running a PET or SPECT Dopamine Study", blocks: [
      { type: "p", text: "A PET dopamine study is a **series of pictures over time**, not one snapshot. The series is paired with **arterial blood samples**. Together they show how much tracer is in the blood and in the brain at each moment. **Kinetic analysis** then turns these curves into measures of dopamine function." },
      { type: "table", caption: "Typical study numbers", head: ["Feature", "PET", "SPECT"], rows: [
        ["Usual label", "**Carbon-11** or fluorine-18", "**Iodine-123**"],
        ["Session length", "**60 to 120 minutes**", "**6 hours or more** is possible"],
        ["What limits the time", "**Short half-life**. Carbon-11 has a half-life of **20 minutes**, so most carbon-11 tracers give about **1 hour** of useful recording", "Less pressure from decay"]
      ], note: "A PET series usually has 30 to 50 frames, recorded in two or three dimensions. A two-dimensional scan covers 15 to 64 or more brain sections, depending on the scanner." },
      { type: "h", text: "Reading time-activity curves" },
      { type: "p", text: "Figure 12.9-3 compares two tracers over **90 minutes**. In each case the **caudate** is rich in D2/D3 receptors and the **cerebellum** serves for comparison. The blood curve supplies the **arterial input**." },
      { type: "table", caption: "Irreversible and reversible binding (see Figure 12.9-3)", head: ["Tracer", "Type of binding", "Caudate curve"], rows: [
        ["**[11C]NMSP**", "**Irreversible** over the scan", "**Keeps rising**"],
        ["**[11C]raclopride**", "**Reversible**", "**Peaks, then falls**"]
      ], note: "For raclopride, the plasma total includes metabolites. The parent compound has its own, lower curve." },
      { type: "h", text: "What can distort the result" },
      { type: "defs", title: "Sources of error", items: [
        ["Partial volume effect", "The scanner has **limited resolution**, so signal from small structures is blurred. It matters most below **2 to 3 mm**, or even below **1 cm**, depending on the scanner."],
        ["Scanner resolution", "Modern PET scanners resolve about 2.5 to 4 mm. Two hot spots closer than that merge into one."],
        ["Small samples", "Human PET studies usually include 10 to 20 people. Single studies with 30 are rare. **Adequate numbers** help offset the partial volume effect."],
        ["Anesthesia", "Research animals usually need it. Only a few centers have trained **nonhuman primates** to sit awake in the scanner."],
        ["Unsorted factors", "**Genotype, age, brain size, personality**, hidden illness, and how the subject has adapted to **drugs and stress**. Studies did not always control for these."]
      ] },
      { type: "p", text: "A **within-subject design** scans the same individual with and without the drug. This cuts the variability of PET measures." },
      { type: "callout", kind: "exam", title: "Twenty minutes", text: "The half-life of **carbon-11** is **20 minutes**. This is why most carbon-11 scans yield data for only about the first hour." },
      { type: "callout", kind: "pearl", title: "Let the curve name the binding", text: "A caudate curve that **climbs through the whole scan** suggests irreversible binding. A curve that **rises and washes out** suggests reversible binding." },
      { type: "callout", kind: "caution", title: "Small group, small structure", text: "A study of **a dozen people** that reports a change in a **tiny nucleus** has two weaknesses at once: low numbers and the partial volume effect." }
    ] },
    { id: "s1209a-b2", title: "Choosing a D2 Tracer", blocks: [
      { type: "p", text: "Industry, universities and government institutes have made **hundreds or thousands** of candidate compounds. Only a **tiny fraction** could be labeled with success. Many dopamine tracers have been tried since **1983**, with mixed results." },
      { type: "list", title: "What makes a radioligand useful", items: [
        "**Selectivity**: it binds the intended target and little else.",
        "**Affinity**: it binds strongly enough to give a signal.",
        "**Kinetics**: its binding, transport or metabolism fits within the scan time."
      ] },
      { type: "table", caption: "Three D2-type tracers compared", wide: true, head: ["Feature", "[11C]NMSP", "[11C]raclopride", "[18F]fallypride"], rows: [
        ["Chemical origin", "Made from **spiperone** by methylation", "**Substituted benzamide**", "**Substituted benzamide**"],
        ["Receptors", "**D2, D3 and D4**, and also **5-HT2A**", "**D2 and D3**", "D2 and D3"],
        ["Affinity or binding potential", "Very high affinity", "About **3** (Gjedde 2003)", "**0.5 to 1.5** in cerebral cortex"],
        ["Best region", "Gave the **first D2-like images** in the human brain", "**Striatum**, where receptors are dense", "**Cortex**, where receptors are sparse"],
        ["Main problem", "**Not exclusive** to dopamine receptors", "Cortical signal **too low** for routine use", "In striatum the signal depends on **delivery**"]
      ] },
      { type: "h", text: "More affinity is not always better" },
      { type: "p", text: "Good ligands often pair **high selectivity** with only **moderate affinity**. Their binding potentials run from **1 to about 6**. If affinity is too high for a dense region, the tissue traps nearly all the tracer that arrives. The signal then reflects **how much was delivered**, not how many receptors there are." },
      { type: "p", text: "Raclopride is currently the **most common** PET ligand for dopamine receptors. Its reversible and selective binding makes it close to **ideal for the striatum**." },
      { type: "h", text: "Benzamides as drugs" },
      { type: "p", text: "Benzamides derive from **benzoic acid**. Substituted benzamides are often used as antipsychotics. Two have a place in practice: **amisulpride** and **sulpiride**. **LB-102** is a methylated form of amisulpride. Raclopride belongs to the same chemical family, so the tracer and these drugs compete for the same kind of site." },
      { type: "callout", kind: "exam", title: "Region decides the tracer", text: "**Raclopride** suits the dense receptors of the **striatum**. **Fallypride**, with higher affinity, suits the sparse receptors of the **cortex**." },
      { type: "callout", kind: "pearl", title: "What delivery-dependent means", text: "With fallypride in the striatum, a fall in signal could come from **less tracer arriving**. It need not mean fewer receptors." },
      { type: "callout", kind: "caution", title: "No cortical verdict from raclopride", text: "A cortical raclopride signal close to zero is **expected**. Do not report it as loss of cortical D2 receptors." }
    ] },
    { id: "s1209a-b3", title: "Presynaptic Tracers: FDOPA, DAT and VMAT2", blocks: [
      { type: "p", text: "Presynaptic tracers look at the dopamine **terminal**. There are three ways in: follow a **precursor** as the cell handles it, label the **reuptake site** on the outer membrane, or label the transporter on the **vesicle**." },
      { type: "h", text: "FDOPA: following the precursor" },
      { type: "p", text: "For a metabolic tracer to report enzyme activity, its product must **stay in the brain**. Transport across the **blood-brain barrier** must also not be the slow step. The first PET study of **[18F]fluorodopa (FDOPA)** was published in 1983. Uptake looked irreversible, although retention may reflect only **part** of the tracer." },
      { type: "steps", title: "What happens to FDOPA", items: [
        ["Entry", "FDOPA crosses the **blood-brain barrier**."],
        ["Conversion", "**DDC** turns it into **fluorodopamine (FDA)**."],
        ["Trapping", "FDA is moved into **vesicles**. Retention mainly reflects this step."],
        ["Loss by oxidation", "**Monoamine oxidases** break down FDA."],
        ["Loss by release", "FDA leaves the vesicle, is taken back up and is **exposed to metabolism again**."]
      ] },
      { type: "list", title: "Four reasons for low FDOPA retention", items: [
        "**Loss of terminals**, so less FDA enters vesicles",
        "**Loss of DDC activity**",
        "**Inhibition of vesicular transporters**",
        "**More FDA release**, because dopamine transmission is more active"
      ] },
      { type: "h", text: "DAT and VMAT2: labeling the transporters" },
      { type: "table", caption: "Transporter tracers", head: ["Tracer", "Where it binds", "Limit"], rows: [
        ["**[11C]WIN-35,428**, the PET form of **CFT**", "**Cocaine site on DAT**; binds irreversibly", "Also binds **serotonin and norepinephrine** transporters"],
        ["**[11C]DTBZ**", "**VMAT2**, on the membrane of terminal vesicles", "VMAT2 **also seems to be regulated**"]
      ] },
      { type: "defs", title: "Names behind the tropane tracers", items: [
        ["Tropane", "A nitrogen-containing **two-ring** compound. **Atropine and cocaine** are among its alkaloids. The tracers share the related **nortropane** structure."],
        ["CFT", "A **cocaine analog**. It is the same compound as WIN-35,428."],
        ["Madras and coworkers", "First made a **radiolabeled CFT** probe for PET and SPECT."],
        ["Kuhar and coworkers", "Turned the probe into a PET tracer, **[11C]WIN-35,428**."]
      ] },
      { type: "p", text: "Transporter counts can go up or down without any loss of terminals. Turning to VMAT2 may not remove this problem." },
      { type: "callout", kind: "exam", title: "What FDOPA retention means", text: "FDOPA retention mainly reflects storage of **fluorodopamine in vesicles**. It is not a simple count of dopamine neurons." },
      { type: "callout", kind: "pearl", title: "Low can mean busy", text: "Low FDOPA retention may come from **fewer terminals** or from **faster dopamine release**. These are opposite states with the same picture." },
      { type: "callout", kind: "caution", title: "DAT tracers are not pure", text: "**WIN-35,428** also labels SERT and NET. In a region rich in those transporters, the signal may not be dopamine." }
    ] },
    { id: "s1209a-b4", title: "Counting D2 Receptors", blocks: [
      { type: "p", text: "Two measures are easily confused. **Binding potential** blends receptor number with affinity and needs one scan. KD is the concentration that fills **half** of the receptors. **Absolute density (Bmax)** is the number of receptors by itself, and it takes more work to obtain." },
      { type: "table", caption: "Binding potential and absolute density", head: ["Feature", "Binding potential", "Absolute Bmax"], rows: [
        ["Scans needed", "**One**", "**At least two**"],
        ["Injected mass", "High specific activity, tracer mass **under 20 micrograms**", "**Varying amounts** of unlabeled drug"],
        ["Result", "**Bmax/KD** as a single value", "**Bmax and KD** as separate values"]
      ], note: "Absolute values from PET correspond to those from autoradiography and tissue homogenate studies." },
      { type: "steps", title: "How absolute D2 density is measured", items: [
        ["Scan one", "Give **[11C]raclopride or [11C]NMSP** and record binding."],
        ["Block", "Give a known potent dose of an **unlabeled D2-like antagonist**: raclopride itself for raclopride, or **haloperidol** for NMSP."],
        ["Scan two", "Repeat the scan. Some receptors are now **occupied** by the unlabeled drug."],
        ["Model", "Mathematical modeling yields **Bmax and KD**."]
      ] },
      { type: "h", text: "What the counts show in schizophrenia" },
      { type: "table", caption: "Striatal D2 density in schizophrenia", head: ["Evidence", "Result"], rows: [
        ["Bmax with [11C]NMSP", "Raised in a consistent way, from a small rise up to threefold"],
        ["Bmax with [11C]raclopride or [123I]IBZM", "**No change**"],
        ["Meta-analysis", "A small, significant rise of 12% (effect size 0.51). The 2012 analysis found a smaller one (see the update)"],
        ["Link with symptoms", "Higher D2 density goes with **positive symptoms**"]
      ] },
      { type: "p", text: "Why do the tracers disagree? One proposal is that NMSP **prefers one form** of the receptor, **monomer or dimer**. Another is that raclopride is more affected by **receptor internalization** and by the person's **own dopamine**. Whatever the cause, do not pool NMSP and benzamide results as if they measured the same thing. Sensitivity to dopamine is also what makes benzamides useful for studies of **drug challenge and psychological stress**." },
      { type: "callout", kind: "exam", title: "A small D2 change at most", text: "Any rise in striatal D2 receptors in schizophrenia is **small**, and it was **not found in patients who had never taken antipsychotics**. The main dopamine change is **presynaptic** (see the update)." },
      { type: "callout", kind: "pearl", title: "One scan cannot split the two", text: "A raised binding potential may mean **more receptors** or **tighter binding**. Only a **saturation study** with varying unlabeled doses can tell them apart." },
      { type: "callout", kind: "caution", title: "Group average, not a test", text: "A small mean difference leaves **wide overlap** between people with and without schizophrenia. It cannot confirm the diagnosis in one patient." }
    ] },
    { id: "s1209a-b5", title: "Dopamine Synthesis in Schizophrenia", blocks: [
      { type: "p", text: "Labeled precursors gave researchers some of their **earliest markers** of dopamine transmission. The tracers are **[18F]FDOPA** and **[11C]DOPA**. With proper quantification they show how fast **DDC** works, or give a broader measure of **presynaptic dopamine function**." },
      { type: "table", caption: "Main synthesis findings", head: ["Finding", "Who was studied"], rows: [
        ["**Higher DOPA uptake** in the striatum than in matched healthy controls", "People with **schizophrenia and other psychoses**"],
        ["**Faster turnover** together with **less steady-state storage** of the tracer and its products in the **caudate and amygdala**", "**Untreated** people with schizophrenia"],
        ["Lower storage in the **amygdala** went with **more positive symptoms** (an inverse correlation)", "The same untreated group"]
      ] },
      { type: "p", text: "The striatal finding is among the **strongest evidence** for a possible biomarker in schizophrenia. It fits the idea of **low tonic and high phasic** dopamine proposed by **Grace**. The amygdala result suggests that this structure has a part in the illness." },
      { type: "h", text: "Does it track symptoms and response?" },
      { type: "p", text: "**Jauhar** used FDOPA to measure **Kicer**, an index of dopamine synthesis capacity." },
      { type: "list", title: "Jauhar: what Kicer was linked to", items: [
        "Higher in responders than in nonresponders",
        "Positive correlation with PANSS scores: total, positive and negative",
        "Negative correlation with the Global Assessment of Function (GAF)"
      ] },
      { type: "h", text: "Do antipsychotics change synthesis?" },
      { type: "table", caption: "Two conflicting answers", head: ["Investigator", "Result", "Detail"], rows: [
        ["**Jauhar**", "**No significant effect** of treatment", "17 patients on therapeutic doses. Whole striatum P = .47, with no effect in thalamus or midbrain. Change in synthesis did not track change in positive symptoms (r = 0.35, P = .13), negative symptoms or total symptoms"],
        ["**Gründer**", "**Decrease** with treatment", "Contradicts the first result"]
      ] },
      { type: "p", text: "Jauhar concluded that antipsychotics leave synthesis capacity **unaltered**. On that view, these drugs do not work by changing how much dopamine is made. The question is **not settled**. When a family asks whether medication \"resets\" dopamine production, the fair answer is that studies disagree." },
      { type: "callout", kind: "exam", title: "Raised striatal FDOPA uptake", text: "Higher **striatal DOPA uptake** is among the best-supported imaging findings in schizophrenia. It points to a **presynaptic** change." },
      { type: "callout", kind: "pearl", title: "Made upstream, blocked downstream", text: "Antipsychotics block **receptors**. If synthesis stays high, the **presynaptic** fault may persist while symptoms improve." },
      { type: "callout", kind: "caution", title: "Not only schizophrenia", text: "Raised DOPA uptake was also found in **other psychoses**. Do not present it as specific to schizophrenia or as a test for it." }
    ] },
    { id: "s1209a-b6", title: "D1, D3, D4 and Receptors Beyond the Striatum", blocks: [
      { type: "p", text: "Most dopamine imaging has targeted striatal D2. The other subtypes and regions matter too, but their **tracers are weaker**. Much of the uncertainty here is about tools. A **selective, high-affinity D3 ligand** is still needed, and so is a **better D1 tracer**." },
      { type: "table", caption: "Other dopamine receptor subtypes", wide: true, head: ["Subtype", "Why it is of interest", "What was found", "Tracer problem"], rows: [
        ["**D1**", "May help develop and maintain symptoms", "No significant difference in several studies of untreated patients", "Tracers also bind 5-HT2A receptors"],
        ["**D3**", "Possible **treatment target**", "Measured where D3 is fairly dense: **ventral striatum, substantia nigra, globus pallidus**", "No tracer sees D3 without D2, including [11C]PHNO"],
        ["**D4**", "Once a serious treatment candidate", "Early PET ligands and **small trials in schizophrenia failed**", "**NMSP** binds D4, but not D4 alone"]
      ] },
      { type: "h", text: "More on D1" },
      { type: "list", items: [
        "**Twin study**: striatal D1 was **lower** in affected twins than in their unaffected cotwins. The affected twins were **on medication**.",
        "**Two studies**: D1 density in the dorsolateral prefrontal cortex was linked with poor working memory and with negative symptoms."
      ] },
      { type: "h", text: "D2-like receptors outside the striatum" },
      { type: "p", text: "Striatal tracers give only a limited view of the **thalamus** and some cortical areas. Higher-affinity tracers, **[18F]fallypride** and **[11C]FLB 457**, opened up the cortex." },
      { type: "table", caption: "Extrastriatal findings in schizophrenia", head: ["Question", "Answer so far"], rows: [
        ["Direction of change in D2-like binding", "**Decreased or unchanged**. No study showed an increase"],
        ["Regions with decreases in some studies", "**Amygdala, thalamus, cingulate cortex and temporal cortex**"],
        ["How consistent?", "**Inconsistent** across studies"],
        ["More recent data", "Dopamine **deficits in most cortical regions**, and in subcortical regions outside the striatum"]
      ] },
      { type: "p", text: "Taken together, dopamine is **dysregulated in both places**. The direction differs: the striatum looks overactive, and the areas beyond it look underactive. Some of those areas had not been thought of as **hypodopaminergic** before." },
      { type: "callout", kind: "exam", title: "Outside the striatum", text: "In schizophrenia, D2-like binding beyond the striatum has been **decreased or unchanged**. **Fallypride and FLB 457** have the affinity needed to see it." },
      { type: "callout", kind: "pearl", title: "High in one place, low in another", text: "Schizophrenia is not \"high dopamine everywhere\". **Cortical dopamine deficits** may sit beside **striatal excess**." },
      { type: "callout", kind: "caution", title: "Medication can confound D1 results", text: "Low striatal D1 was found in twins **taking medication**. Studies of **untreated** patients found no clear difference. Drug effect is a possible reason." }
    ] },
    { id: "s1209a-b7", title: "Measuring Dopamine Release and Depletion", blocks: [
      { type: "p", text: "Benzamide tracers such as **[123I]IBZM** and **[11C]raclopride**, and probably **[18F]fallypride**, respond to dopamine in the synapse. Change the dopamine and the tracer signal changes. This property is probably **unique to the benzamide class**. It lets a receptor scan act as a gauge of the person's own dopamine, which no scan can measure directly." },
      { type: "table", caption: "Release and depletion studies", wide: true, head: ["Feature", "Release challenge", "Depletion challenge"], rows: [
        ["Drug", "**Amphetamine** (intravenous, 0.3 mg/kg) or **methylphenidate** (Ritalin)", "**AMPT** in people; **reserpine** (Serpalan) usually in animals"],
        ["Synaptic dopamine", "**Up**", "**Down**"],
        ["Tracer binding potential", "**Falls**", "**Rises**"],
        ["Schizophrenia versus controls", "**Larger fall**", "**Larger rise**"],
        ["What it estimates", "**Dopamine release**", "**Baseline synaptic dopamine**"]
      ], note: "AMPT is approved in humans for pheochromocytoma." },
      { type: "h", text: "What does the fall in binding mean?" },
      { type: "p", text: "The safest reading is that **more D2-like sites are occupied**, so the tracer cannot bind. Released dopamine is the likely cause. A shift in the receptor's **affinity state** is another possibility." },
      { type: "list", title: "Why the release result is still debated", items: [
        "After one bolus of amphetamine, binding stays low for many hours, sometimes **more than 6 to 8 hours**. Dopamine release alone may not explain that.",
        "**At least one study** found no significant rise in release. Responses may be **heterogeneous**.",
        "In at least one study, release was greater in patients who had more **positive symptoms on the day they were scanned**."
      ] },
      { type: "h", text: "Not specific to schizophrenia" },
      { type: "p", text: "Tourette syndrome also shows highly significant rises in dopamine release after amphetamine. The rise seems larger when obsessive-compulsive disorder is also present." },
      { type: "h", text: "Depletion and treatment response" },
      { type: "p", text: "In one AMPT study, patients with a larger rise in D2 binding improved more in positive symptoms on antipsychotic treatment. The result fits more baseline synaptic dopamine and also more D2 receptors. It agrees with the small D2 rise found by meta-analysis. For how to read the depletion result, see the update." },
      { type: "callout", kind: "exam", title: "Binding moves opposite to dopamine", text: "**More** synaptic dopamine means **less** benzamide binding. **Less** synaptic dopamine means **more** benzamide binding." },
      { type: "callout", kind: "pearl", title: "State matters on scan day", text: "In at least one study, dopamine release was greater with more **current positive symptoms**. Ask how ill the patients were when scanned before you compare two studies." },
      { type: "callout", kind: "caution", title: "High release is not diagnostic", text: "Raised release has also been reported in Tourette syndrome. An exaggerated amphetamine response does not point to schizophrenia alone." }
    ] },
    { id: "s1209a-b8", title: "Putting It Together: Tonic and Phasic Dopamine", blocks: [
      { type: "p", text: "**Grace and others** describe two dopamine states. This model can tie together the presynaptic, synaptic and postsynaptic results in Table 12.9-3." },
      { type: "table", caption: "Two states of dopamine", head: ["Feature", "Tonic", "Phasic"], rows: [
        ["Pattern", "**Steady**, basal, homeostatic", "**Episodic**"],
        ["Main location", "**Extrasynaptic**", "**Intrasynaptic**"],
        ["Link with symptoms", "Sets the brake on phasic release", "Perhaps linked with symptoms such as **hallucinations**"],
        ["In schizophrenia", "**Lower**", "**Less inhibited**, so higher"]
      ] },
      { type: "steps", title: "From low tonic dopamine to the scan findings", items: [
        ["Tonic dopamine is low", "The **brake** on phasic release weakens."],
        ["Synthesis enzyme goes up", "**DDC** is upregulated, seen as raised **FDOPA** uptake in multiple studies."],
        ["Phasic release goes up", "**Amphetamine** releases more dopamine, shown in three studies from two centers."],
        ["Receptors go up", "**D2-like receptors** rise in response, in multiple studies but mainly from one site (see the update under Counting D2 Receptors)."]
      ] },
      { type: "h", text: "What this means for treatment" },
      { type: "p", text: "Raised synthesis, release and D2-like receptors explain why **dopamine antagonists** can ease the worst effects of the illness, at least when **positive symptoms** stand out. They do not reverse it fully. A probable reason is that the **primary disorder is cortical**. Higher synthesis capacity likely comes from more **enzyme activity**. How much extra dopamine is made still depends on the supply of **DOPA**." },
      { type: "h", text: "Where glutamate fits and what comes next" },
      { type: "p", text: "Evidence is growing that the **glutamate system** is dysfunctional in schizophrenia. This may in turn lead to **positive symptoms**, the area where antipsychotics seem to help. **Serotonin** and glutamate findings may be added to the model later, once glutamate studies are confirmed with several radioligands." },
      { type: "list", title: "Agonist tracers", items: [
        "**[11C](+)PHNO** is a dopamine agonist. Agonists should reflect **competition with synaptic dopamine** more closely than antagonists do.",
        "**[11C]AMPA** is a possible glutamate agonist tracer.",
        "One [11C](+)PHNO study found **no significant change** in dopamine release. **Experimental differences** are the probable reason."
      ] },
      { type: "callout", kind: "exam", title: "Low tonic releases the brake", text: "In the tonic-phasic model, **low tonic dopamine** means **less inhibition** of **phasic dopamine**, which gives the hyperdopaminergic state." },
      { type: "callout", kind: "pearl", title: "Explaining partial response", text: "For a patient whose voices fade but whose drive and thinking do not recover, a **cortical primary disorder** is a useful explanation. Dopamine blockade treats a **downstream** effect." },
      { type: "callout", kind: "caution", title: "Count the sites, not just the studies", text: "A tidy model can rest on a **narrow base**. For each step, ask how many **independent centers** found it, as well as how many papers." }
    ] }
  ]
})
