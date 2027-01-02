({
  title: "Measuring Occupancy, Genetics, Subtypes and Clinical Use",
  sections: [
    { id: "s1209b-b1", title: "GlyT1 and Other Glutamate Drug Targets", blocks: [
      { type: "p", text: "Interest in glutamate has led to drugs that act on the glutamate synapse without touching dopamine receptors. PET can show whether such a drug **engages its target** and how much of the target it covers. The best-studied example is the **glycine transporter type 1 (GlyT1)**." },
      { type: "steps", title: "Why block GlyT1?", items: [
        ["Start with the deficit", "**Low glutamate transmission** is thought to underlie some features of schizophrenia"],
        ["Block the transporter", "A GlyT1 inhibitor stops glycine from being cleared"],
        ["Glycine rises", "In preclinical models, glycine in the glutamate synapse goes up **markedly**"],
        ["Hoped-for result", "The glutamate deficit may be **partly reversed**"]
      ] },
      { type: "h", text: "Bitopertin: dose, occupancy and benefit" },
      { type: "table", caption: "More occupancy did not bring more benefit", head: ["Setting", "GlyT1 occupancy", "Result"], rows: [
        ["Bitopertin **175 mg** daily (highest dose)", "About **85%**", "Strong target coverage, but not the best dose clinically"],
        ["Bitopertin **10 mg** daily", "At most about **40%**", "**Best** effect on **negative symptoms**, though **still not sufficient**"],
        ["**Monkeys** with disturbed cognition", "**10% to 30%**", "Better **prefrontal** function; the benefit was **lost** at higher occupancy"]
      ] },
      { type: "p", text: "**Wong and colleagues** showed that bitopertin's occupancy rises with dose. How to read the mismatch with clinical benefit is **unclear**, and so is whether GlyT1 inhibitors should be developed further." },
      { type: "callout", kind: "exam", title: "GlyT1 inhibitor to know", text: "**Bitopertin** blocks **GlyT1** and was aimed at **negative symptoms**. Its most effective dose was **low**, and its efficacy was **not sufficient**." },
      { type: "h", text: "Other glutamate targets" },
      { type: "p", text: "Tracers exist for other glutamate sites, including **metabotropic** receptors. None is known to have been used in humans to measure target engagement by an investigational drug. One reason is the lack of a **robust ligand** for some sites, such as **mGluR2/3**, once an important drug target in schizophrenia." },
      { type: "callout", kind: "pearl", title: "Each target has its own window", text: "The D2 range does **not** carry over to other targets. For GlyT1, **low** occupancy looked better than high occupancy." },
      { type: "callout", kind: "caution", title: "Engagement is not efficacy", text: "A scan can prove that a drug reached its target. It cannot prove that the patient will **improve**." }
    ] },
    { id: "s1209b-b2", title: "The Controversy over Dopamine Imaging Markers", blocks: [
      { type: "p", text: "The **dopamine hypothesis** predicts more dopamine activity in schizophrenia. Not every marker of that activity gives the same answer. Results depend on the **marker**, on **medication** and on the **way binding is calculated**." },
      { type: "table", caption: "Dopamine markers and how consistent they are", head: ["Marker", "Finding in schizophrenia", "Consistency"], rows: [
        ["Postmortem **D2/D3** receptors (late 1970s)", "**Raised**", "May have been confounded by **medication**"],
        ["Early **D2/D3** PET", "Raised with **[11C]NMSP** (Wong, **1986**, later replicated); not raised with **[11C]raclopride** (Farde, same period)", "**Inconsistent**"],
        ["Meta-analyses of D2/D3 PET", "Raised on average across several tracers", "Only slight, and absent in never-medicated patients (see the update)"],
        ["**FDOPA** metabolism", "**Raised**, with and without treatment", "**More consistent**"],
        ["**Amphetamine**-induced dopamine release", "**Raised**", "Less consistently reproduced than FDOPA"]
      ] },
      { type: "callout", kind: "exam", title: "Most consistent dopamine marker", text: "Raised **FDOPA** metabolism is a more consistent finding than raised **D2/D3** receptor binding. It is seen in treated and untreated patients. The main dopamine change lies **before the synapse** (see the update)." },
      { type: "h", text: "Pitfalls in measuring dopamine release" },
      { type: "p", text: "Three reports found more dopamine release after **amphetamine**. They measured a fall in the binding potential (BP) of benzamide tracers, **[11C]raclopride** or **[123I]IBZM**. The **cerebellum** served as the reference region, assumed to have **no binding**." },
      { type: "list", items: [
        "The reference region method can **underestimate** the change in BP, so a real change may look insignificant.",
        "A negative result does **not prove** that dopamine release is normal.",
        "An accurate answer needs tracer levels in **arterial blood**, as in **TREMBLE**, a bolus method that uses a transient equilibrium at the receptor."
      ] },
      { type: "h", text: "Is baseline dopamine higher?" },
      { type: "p", text: "Dopamine already in the synapse hides some receptors from the tracer. **AMPT** blocks dopamine synthesis and removes part of that competition." },
      { type: "list", title: "Evidence for higher baseline synaptic dopamine", items: [
        "With [11C]raclopride, patients and controls have **similar** BP **without AMPT**. A difference appears **after AMPT** (see the update for its direction).",
        "In patients, [11C]NMSP showed increased apparent affinity, which was read the same way (Gjedde and Wong, 2001)."
      ] },
      { type: "p", text: "If binding affinity is equal and synaptic dopamine is not raised, a **higher BP** in patients must mean **more receptors** (a higher Bmax)." },
      { type: "callout", kind: "pearl", title: "Equal scans can hide a difference", text: "More receptors and more dopamine pull the signal in **opposite directions**. A normal raclopride BP may hide both." },
      { type: "callout", kind: "caution", title: "Check the medication history", text: "Antipsychotics may change receptor numbers. Findings in **treated** patients, and older **postmortem** findings, may reflect the **drug** and not the illness." }
    ] },
    { id: "s1209b-b3", title: "Binding Potential, Bmax and Affinity", blocks: [
      { type: "p", text: "**Binding potential (BP)** is the result most often reported in dopamine imaging. It compares the **density of receptors** with how tightly they hold the tracer. It is a ratio with **no units**." },
      { type: "defs", title: "Terms you will meet in a PET report", items: [
        ["B", "Amount of ligand **bound** to the receptor"],
        ["C", "Concentration of **unbound** (free) ligand"],
        ["Bmax", "**Maximum number** of binding sites, or receptor density"],
        ["KD", "Concentration that fills **half** the sites; a **low** KD means **high** affinity"],
        ["IC50", "Concentration of a competitor that cuts binding by **50 percent**; it depends on affinity and on competitor levels"],
        ["BPND", "Ratio of **specifically bound** tracer to **nondisplaceable** tracer"],
        ["KI and Ci", "Affinity and local concentration of a **competitor**, such as the brain's own dopamine"]
      ] },
      { type: "p", text: "The math rests on the steady-state equation of **Michaelis and Menten (1913)**. Bound ligand equals **Bmax × C ÷ (KD + C)**. When more competitor is present, the tracer finds fewer free receptors and **BP falls**." },
      { type: "callout", kind: "exam", title: "Two causes of a low BP", text: "BP falls when there are **fewer available receptors** or when a **competitor** (a drug or natural dopamine) occupies them. One scan cannot tell these apart." },
      { type: "h", text: "The three-compartment model" },
      { type: "steps", title: "Where the tracer goes (see Figure 12.9-11)", items: [
        ["K1", "Clearance from **blood to brain**"],
        ["k2", "Movement from the brain's free pool **back out**"],
        ["k3", "**Binding** to the receptor; reflects the amount of receptor protein"],
        ["k4", "**Release** from the receptor"],
        ["k3 ÷ k4", "At steady state, this ratio **is** the **binding potential**"]
      ] },
      { type: "h", text: "Measuring Bmax itself" },
      { type: "p", text: "Receptor density is **no longer measured routinely** in people. It needs a **pharmacologically active dose** that fills a large share of receptors, so the person may feel a drug effect." },
      { type: "table", caption: "How Bmax was measured in early D2 studies", head: ["Group", "Tracer", "Unlabeled drug given with it"], rows: [
        ["**Wong** et al. (1986, 1997)", "[11C]NMSP", "Oral **haloperidol** 7.5 mg"],
        ["**Farde** et al. (1986)", "[11C]raclopride", "Unlabeled **raclopride**"]
      ] },
      { type: "p", text: "**As many as five** BP estimates are placed on a **Scatchard** or **Eadie-Hofstee** plot. These straight-line plots give both **Bmax** and **KD**. Figure 12.9-12 shows the method in monkeys made parkinsonian with **MPTP** and in control monkeys." },
      { type: "h", text: "From test tube to clinic" },
      { type: "p", text: "**Seeman and colleagues (1976)** compared IC50 values for blocking **[3H]haloperidol** binding with average clinical doses. The two rise together: drugs with a **lower IC50** work at **lower doses** (Figure 12.9-10)." },
      { type: "callout", kind: "pearl", title: "Potency is not efficacy", text: "The IC50 plot explains why some antipsychotics need **few milligrams** and others need hundreds. It does **not** say which one works better." },
      { type: "callout", kind: "caution", title: "BP is not a receptor count", text: "Do not report low BP as \"loss of receptors\". Ask about **drug occupancy** and **dopamine release** first." }
    ] },
    { id: "s1209b-b4", title: "Calculating Receptor Occupancy", blocks: [
      { type: "p", text: "Occupancy is worked out by comparing a **baseline** scan with a scan **on the drug**. Plotted against plasma level, it gives a **Michaelis-Menten** curve. For antipsychotics that block D2 receptors, the best effect falls at **60 to 80 percent** occupancy." },
      { type: "table", caption: "With and without a reference region", head: ["Situation", "How occupancy is found", "Examples"], rows: [
        ["A region with **no specific binding** exists", "**Straightforward** comparison with that region", "**D2/D3** receptors"],
        ["No such region exists or is known", "**Plots** of several brain regions estimate the nonspecific signal", "**CB1**, **alpha-7** nicotinic receptor"]
      ] },
      { type: "defs", title: "Symbols in occupancy work", items: [
        ["VT", "**Total** distribution volume of the tracer, measured at baseline and on the drug"],
        ["VND", "Distribution volume of the **nondisplaceable** (nonspecific) part, also called the partition coefficient"],
        ["s", "**Occupancy**"],
        ["Availability", "Fraction of receptors still free, or **1 minus s**"]
      ] },
      { type: "callout", kind: "exam", title: "The purpose of all three plots", text: "The Saturation, Inhibition and Occupancy plots all estimate **VND** when **no reference region** is available. BPND can then be calculated as **(VT − VND) ÷ VND**." },
      { type: "h", text: "The three plots" },
      { type: "table", caption: "Three straight-line plots (see Figure 12.9-13)", wide: true, head: ["Plot", "Origin", "What is plotted", "Where VND is read"], rows: [
        ["**Saturation**", "**Lassen** et al. (1995)", "Baseline VT against the **change** in VT", "**Vertical axis** intercept; the slope is 1 ÷ s"],
        ["**Inhibition**", "**Gjedde and Wong** (2000)", "VT on the drug against **baseline** VT", "Where the line meets the **line of identity**"],
        ["**Occupancy**", "**Cunningham** et al. (2010)", "**Change** in VT against baseline VT", "**Horizontal axis** intercept"]
      ] },
      { type: "p", text: "The Occupancy plot is the Saturation plot with its **axes swapped**. Some authors call the Occupancy plot the \"**Lassen plot**\", but Lassen's group actually published the **Saturation** form." },
      { type: "h", text: "Which plot is more reliable?" },
      { type: "list", items: [
        "With **no noise**, all three give the **same** answer.",
        "With noise, the **Inhibition** and **Occupancy** plots agree better.",
        "Changing the regression method (**least squares** or **Deming II**) shifts those two by **less than 1 percent** on average.",
        "The same change shifts the **Saturation** plot by **more than 35 percent**, because its two axes are **not independent**.",
        "Phan et al. (**2017**) adapted the Inhibition plot to allow for **protein binding** in plasma and brain."
      ] },
      { type: "callout", kind: "pearl", title: "Why a resident should care", text: "A drug company may report an occupancy figure for a new **CB1** or **alpha-7** drug. Ask **how nonspecific binding was estimated** before trusting the number." },
      { type: "callout", kind: "caution", title: "A wrong reference gives a wrong occupancy", text: "If the chosen reference region really **contains the receptor**, the occupancy estimate will be **wrong**. This problem is common with newer targets." }
    ] },
    { id: "s1209b-b5", title: "Imaging People at Genetic Risk", blocks: [
      { type: "p", text: "Heritability in schizophrenia is **about 80 percent**, yet its molecular genetic basis is **not fully known**. Imaging may measure the brain changes that lie between genes and illness." },
      { type: "table", caption: "Two ways to join imaging and genetics", head: ["Approach", "Who or what is studied"], rows: [
        ["**At-risk** studies", "Twins, relatives and others at raised risk, compared with people at lower risk"],
        ["**Polymorphism** studies", "Variants of the **same receptor or transporter** that is being imaged"]
      ] },
      { type: "h", text: "Findings in people at risk" },
      { type: "table", caption: "What has been seen before or without illness", head: ["Group", "Target", "Finding"], rows: [
        ["**Monozygotic** compared with dizygotic co-twins of patients", "Cortical **D1** and caudate **D2**", "**Higher** density"],
        ["**First-degree relatives**", "**[18F]FDOPA** in caudate and putamen", "**Higher** uptake"],
        ["People at **enhanced risk**", "**5-HT2A** with [18F]altanserin", "**Lower** prefrontal and cortical binding"],
        ["At-risk people who **developed psychosis**", "**5-HT2A** in the **caudate**", "A **further decrease** compared with nonconverters"]
      ] },
      { type: "p", text: "The dopamine results in relatives match those in patients, who have shown raised D1, D2 and **FDOPA** measures (for D2, see the update on dopamine markers). Such markers might one day identify people who could **benefit from early drug treatment**." },
      { type: "callout", kind: "exam", title: "Shared by patients and relatives", text: "**First-degree relatives** can show raised **FDOPA** uptake in the striatum. This suggests a marker of **genetic vulnerability** and not only of illness itself." },
      { type: "h", text: "Can a scan predict conversion?" },
      { type: "p", text: "A falling caudate 5-HT2A signal **could** mark illness activity and help to predict conversion soon. The finding has a serious weakness. The caudate has **very few 5-HT2A receptors**, so binding there is **hard to measure**." },
      { type: "callout", kind: "pearl", title: "Explaining 80 percent to a family", text: "Heritability describes how much of the variation in a **population** relates to genes. It does **not** mean that a relative has an 80 percent chance of schizophrenia." },
      { type: "callout", kind: "caution", title: "Do not scan a worried sibling", text: "Raised FDOPA uptake in relatives is a **group difference**. It **cannot** tell one sibling whether illness will come." }
    ] },
    { id: "s1209b-b6", title: "Gene Variants: DAT, COMT and GRM3", blocks: [
      { type: "p", text: "The second approach asks whether a **gene variant** changes what the scan shows. Most of this work concerns the **dopamine transporter (DAT)**, **COMT** and the glutamate receptor gene **GRM3**." },
      { type: "h", text: "The dopamine transporter" },
      { type: "p", text: "Poor DAT function was suspected of causing antipsychotic-induced extrapyramidal side effects (EPS). The suspect variant is a **variable number of tandem repeats (VNTR)** in the DAT gene, **SLC6A3**. Results so far are **negative**." },
      { type: "list", title: "No link was found between the DAT VNTR and", items: [
        "**EPS** in patients on antipsychotics",
        "**DAT binding potential**, compared across the three main genotype groups",
        "**Amphetamine-induced dopamine release** in schizophrenia"
      ] },
      { type: "p", text: "DAT therefore seems to matter **less** than **D2 or D1** receptors in schizophrenia." },
      { type: "callout", kind: "exam", title: "DAT and EPS", text: "The common **DAT VNTR** variants have **not** been shown to predict antipsychotic-induced EPS." },
      { type: "h", text: "Smoking and dopamine release" },
      { type: "p", text: "This study was **not** done in people with schizophrenia, but many of them smoke. People who smoked during imaging had a larger fall in binding in the **ventral caudate and nucleus accumbens** than those who did not. A larger fall suggests **more dopamine release**." },
      { type: "table", caption: "Genotypes with greater smoking-induced dopamine release", head: ["Gene", "Variant"], rows: [
        ["Dopamine transporter VNTR", "At least one **9 allele**"],
        ["**D4** receptor VNTR", "**Fewer than seven** repeats"],
        ["**COMT**", "**Val/Val**"]
      ] },
      { type: "p", text: "Dopamine genes explained a **significant share** of the differences between people, which points to a **genetic predisposition**." },
      { type: "h", text: "COMT, GRM3 and working memory" },
      { type: "defs", items: [
        ["COMT", "Controls **dopamine flow in the prefrontal cortex** and supports thinking that depends on it. Its part in schizophrenia risk has been **controversial** (see the update)"],
        ["Val158Met", "COMT variant linked with **inefficient prefrontal activity** during working memory on functional MRI, in **healthy volunteers**"],
        ["GRM3", "Gene for **metabotropic glutamate receptor 3**, which modulates synaptic glutamate. One variant shows a **similar inefficient pattern**"],
        ["Epistasis", "One gene's effect **depends on** another gene"]
      ] },
      { type: "table", caption: "How COMT changes the effect of the GRM3 variant", head: ["COMT background", "Effect of the GRM3 genotype"], rows: [
        ["**Val/Val**", "**Inefficient** prefrontal activity and altered **prefrontal-parietal coupling**"],
        ["**Met/Met**", "The GRM3 effect is **offset**"]
      ] },
      { type: "callout", kind: "pearl", title: "Dopamine and glutamate meet in the cortex", text: "The COMT and GRM3 interaction shows both systems shaping **one working memory circuit**, which also works poorly in schizophrenia." },
      { type: "callout", kind: "caution", title: "Not a reason to order genotyping", text: "These variants relate to **group averages** in imaging. They do not diagnose schizophrenia, and **COMT** was not supported as a risk gene in genome-wide data (see the update)." }
    ] },
    { id: "s1209b-b7", title: "Machine Learning and Subtypes of Schizophrenia", blocks: [
      { type: "p", text: "People with schizophrenia differ widely in **genes, symptoms, course and treatment response**. This is called **heterogeneity**. Most image analysis ignores it. If a brain pattern is present in only **some** patients, a group average can **hide or distort** it." },
      { type: "p", text: "**Machine learning (ML)**, a branch of **artificial intelligence (AI)**, can search for subgroups within imaging data. It still depends on **accurate measurement**, because brain effects in schizophrenia are **subtle** and **spread widely**." },
      { type: "h", text: "What was different about Chand's method" },
      { type: "table", caption: "Two ways to look for subtypes", head: ["Older approach", "Chand and colleagues"], rows: [
        ["Groups patients by how **similar** they are to each other", "Groups patients by how they **deviate from controls**"],
        ["Uses **patients only**", "Uses patients **and balanced controls**"],
        ["Subtypes may reflect **age, sex, illness stage or scanner protocol**", "Balancing cancels **age, sex, race and scanner protocol**"]
      ] },
      { type: "h", text: "The two subtypes" },
      { type: "table", caption: "Structural MRI subtypes of schizophrenia", head: ["Feature", "Subtype 1", "Subtype 2"], rows: [
        ["Share of patients", "About 63%", "About 37%"],
        ["Brain structure", "Widespread loss of gray and white matter volume", "Mostly normal"],
        ["Enlarged areas", "None reported", "Striatum and internal capsule"],
        ["Clinical links", "Illness duration and poorer premorbid functioning", "None reported"]
      ] },
      { type: "callout", kind: "exam", title: "What makes the method different", text: "Chand and colleagues grouped patients by how they **deviate from balanced controls**. **Two** structural MRI subtypes emerged. Pooling all patients hides the **less common** one." },
      { type: "p", text: "If everyone is pooled, the result looks like **subtype 1**, because it is more common. The pattern of subtype 2 is **lost**." },
      { type: "list", title: "How well does it hold up?", items: [
        "Found again with a different, **multi-scale** ML method.",
        "Repeated in an **independent dataset**.",
        "Measured in **youths and adults**, both on the psychosis spectrum and developing typically.",
        "Each subtype's pattern relates differently to **psychosis symptoms**, **cognition** and **genetic risk**."
      ] },
      { type: "h", text: "Next steps" },
      { type: "p", text: "The method gives each person a position on **two axes**, one per subtype, which makes complex data easier to read. It could be applied to **PET**, or to PET and MRI together. The main obstacle is that PET studies are **small**, so **data sharing** is needed. The long-term hope is **precision medicine**." },
      { type: "callout", kind: "pearl", title: "A normal MRI fits too", text: "One of the two subtypes had mostly normal brain structure. A normal MRI does **not** argue against schizophrenia." },
      { type: "callout", kind: "caution", title: "Research subtypes only", text: "These subtypes come from **large samples**. They are not diagnoses and do **not yet** guide the choice of treatment." }
    ] },
    { id: "s1209b-b8", title: "Clinical Use Today and Future Directions", blocks: [
      { type: "h", text: "A possible role in treatment" },
      { type: "p", text: "Molecular imaging **may become** a tool for checking treatment in schizophrenia. Traditional antipsychotics usually give the most benefit for the fewest adverse effects at 75 to 80 percent D2 occupancy. This is the upper part of the wider **60 to 80 percent** window for D2 antagonists. Treatment without D2 blockade now exists as well (see the update)." },
      { type: "table", caption: "A patient who has not improved on a D2 blocker: what PET might show", head: ["Occupancy on a usual dose", "What it suggests"], rows: [
        ["**Very low**", "The drug is **not reaching enough receptors**, which explains the lack of benefit"],
        ["**Not low**", "The D2 target is covered; the patient may belong to a group helped by a drug that is **not a dopamine antagonist**"]
      ] },
      { type: "callout", kind: "exam", title: "Nonresponse with good occupancy", text: "If D2 occupancy is **adequate** and the person is still unwell, more D2 blockade is unlikely to be the answer. Think about a **different mechanism** (see the update)." },
      { type: "h", text: "What occupancy looks like" },
      { type: "table", caption: "Aripiprazole and [11C]raclopride uptake in healthy adults (see Figure 12.9-14)", head: ["Condition", "Striatal tracer uptake", "D2/D3 occupancy"], rows: [
        ["Before the drug", "**Bright**", "None"],
        ["**2 mg** daily for 14 days", "**Markedly reduced**", "About **70%**"],
        ["**30 mg** daily for 14 days", "**Almost absent**", "**Almost all** receptors"]
      ] },
      { type: "callout", kind: "pearl", title: "Dark means covered", text: "On an occupancy scan, a **dark striatum** means the drug is on the receptors. It does not mean that the striatum is damaged." },
      { type: "p", text: "Scans before and after a **new drug** could also show its usual effect on dopamine and serotonin receptors and transporters. In time, imaging may give evidence **for or against** a treatment in one particular person." },
      { type: "callout", kind: "caution", title: "Not routine care", text: "These uses are still **possibilities**. Do not promise a patient a PET scan to choose or adjust an antipsychotic." },
      { type: "h", text: "Where the field is going" },
      { type: "p", text: "Progress depends on better knowledge of the illness itself. Glutamate receptors, both **NMDA and non-NMDA**, are implicated in **positive, negative and cognitive** symptoms." },
      { type: "steps", title: "The proposed glutamate-to-dopamine link", items: [
        ["Cortex", "Glutamate function is **too low**"],
        ["Subcortical areas", "**Presynaptic dopamine release** rises"],
        ["Synapse", "**Postsynaptic dopamine receptors** increase in number"]
      ] },
      { type: "table", caption: "Tracers the field still needs", head: ["Target", "Why it matters"], rows: [
        ["**mGlu2/3** receptor", "An agonist has recently been used as a treatment for schizophrenia"],
        ["**Glycine and serine** modulatory sites", "They adjust the **NMDA receptor**"],
        ["**Racemase**", "Enzyme that controls how much **D-serine** the brain makes"],
        ["**Alpha-7** nicotinic receptor", "Likely role in illness; few probes have been available"],
        ["**Cytoskeleton proteins**", "They help **neurons migrate** and synapses form, the basis of the **neurodevelopmental** hypothesis"]
      ] }
    ] }
  ]
})
