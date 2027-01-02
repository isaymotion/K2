/* Section 12.4, Genetics of Schizophrenia: study guide. Source: Kaplan & Sadock's Comprehensive Textbook of Psychiatry, 11th ed. */
KS.add("ch12-04", "guide", {
  "intro": "Schizophrenia runs in families, and most of that family risk is genetic. The risk comes from many common variants of small effect, together with rare copy number and coding variants of large effect. This entry explains how each kind was found, where the findings meet, and how to talk about genetic risk without overstating it.",
  "objectives": [
    "Explain what family, twin and adoption studies each show about schizophrenia",
    "Tell heritability from personal risk when counseling a family",
    "Compare genome-wide association, copy number and sequencing studies by the variants they find",
    "Judge a genetic claim by its sample size, threshold and type of variant",
    "Counsel carriers of risk copy number variants on all serious outcomes, not schizophrenia alone",
    "Describe how common and rare risk add up in the liability threshold model",
    "Explain pleiotropy and the neurodevelopmental spectrum"
  ],
  "parts": [
    {
      "title": "Genetics of schizophrenia",
      "sections": [
        {
          "id": "s1204-a1",
          "title": "Family, twin and adoption studies",
          "blocks": [
            {
              "type": "p",
              "text": "Schizophrenia runs in families. Organized genetic research began in the **early 1900s** and gathered pace in the **second half of that century**. Three study designs, used one after another, showed that much of this family risk is **genetic**."
            },
            {
              "type": "table",
              "caption": "What each design can and cannot show",
              "head": [
                "Design",
                "Who is compared",
                "Key result",
                "Main limit or strength"
              ],
              "wide": true,
              "rows": [
                [
                  "**Family**",
                  "Relatives of probands and the general population",
                  "Siblings have about **8 to 10 times** the usual risk",
                  "Cannot separate **genes from environment**"
                ],
                [
                  "**Twin**",
                  "Monozygotic (MZ) and dizygotic (DZ) pairs",
                  "Heritability of about **81%** in meta-analyses (see the update)",
                  "MZ twins may share **more similar environments** than DZ twins"
                ],
                [
                  "**Adoption**",
                  "Adopted children, their biologic parents and their adoptive parents",
                  "At least a **10%** risk of schizophrenia or a related disorder when a biologic parent is affected",
                  "Strength: helps **control for the environment**"
                ]
              ]
            },
            {
              "type": "table",
              "caption": "Morbidity risk of schizophrenia by relationship to a person with the disorder (see Figure 12.4-1; data of Gottesman and Shields, 1982)",
              "head": [
                "Relationship",
                "Morbidity risk"
              ],
              "rows": [
                [
                  "General population",
                  "1.0%"
                ],
                [
                  "First cousins; uncles and aunts",
                  "2.4% each"
                ],
                [
                  "Nephews and nieces",
                  "3.0%"
                ],
                [
                  "Grandchildren",
                  "3.7%"
                ],
                [
                  "Half siblings",
                  "4.2%"
                ],
                [
                  "Parents",
                  "5.6%"
                ],
                [
                  "Siblings, all",
                  "10.1%"
                ],
                [
                  "Siblings, parents both well",
                  "9.6%"
                ],
                [
                  "Siblings, one parent affected",
                  "16.7%"
                ],
                [
                  "Children",
                  "12.8%"
                ],
                [
                  "Children, both parents affected",
                  "46.3%"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Closer relatives, higher risk",
              "text": "Risk tends to rise as the relationship gets closer. A **sibling** has about **8 to 10 times** the population risk. Children of **two affected parents** have the highest risk, but illness is still **not certain**."
            },
            {
              "type": "h",
              "text": "How twin studies work"
            },
            {
              "type": "defs",
              "items": [
                [
                  "MZ twins",
                  "Have the **same** variable DNA sequence in full."
                ],
                [
                  "DZ twins",
                  "Share **50 percent** of it on average."
                ],
                [
                  "Concordance rate",
                  "How often **both twins** of a pair are affected, or how often the **co-twin** of an affected person is affected too."
                ],
                [
                  "Shared (equal) environment assumption",
                  "The belief that MZ and DZ pairs have **equally similar surroundings**. It has been challenged."
                ],
                [
                  "Heritability",
                  "The share of **variation in a trait across a population** that genes account for."
                ]
              ]
            },
            {
              "type": "list",
              "title": "Reading concordance",
              "items": [
                "Higher concordance in **MZ than DZ** twins points to a genetic contribution",
                "MZ concordance **below 100 percent** points to an environmental contribution as well"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Heritability is not personal risk",
              "text": "Heritability of about 80 percent (81 percent in meta-analyses, **79 percent** in the largest twin register; see the update) does **not** mean that a patient's child has an 80 percent chance of illness. It describes **variation in a population**, not the risk of one person."
            },
            {
              "type": "p",
              "text": "Adoption studies separate genes from upbringing. If genes matter, adopted children should resemble their **biologic parents** more than their **adoptive parents**. The risk in these studies is close to the risk in family studies, which suggests that **most family transmission is genetic**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Families do not always \"breed true\"",
              "text": "Relatives were once thought to be at risk only of the same disorder. Larger studies show genetic risk that is partly **shared** with other conditions, above all **bipolar disorder**, and with **childhood neurodevelopmental disorders (NDDs)**. Take a family history that covers all of these."
            },
            {
              "type": "update",
              "year": 2018,
              "title": "Twin risk in the largest register",
              "text": "The Danish Twin Register (**31,524 twin pairs**; Hilker and colleagues, **2018**) found that when one twin has schizophrenia, the other is affected in **33 percent** of **identical** pairs and **7 percent** of **fraternal** pairs. Heritability was **79 percent**. Older studies gave about half for identical twins. Two thirds of identical co-twins stay free of the illness, so genes alone do not decide it.",
              "source": "Hilker 2018, heritability of schizophrenia in the Danish Twin Register"
            }
          ]
        },
        {
          "id": "s1204-a2",
          "title": "Genome-wide association studies",
          "blocks": [
            {
              "type": "p",
              "text": "Finding the actual DNA variants was slow at first, and early results were **hard to replicate**. Three newer methods changed this: **next-generation sequencing**, analysis of **copy number variants (CNVs)** and **genome-wide association (GWA) studies**."
            },
            {
              "type": "table",
              "caption": "Which method finds which variant",
              "head": [
                "Method",
                "Variant found",
                "Typical effect on risk"
              ],
              "rows": [
                [
                  "GWA study",
                  "**Common** single nucleotide polymorphisms (SNPs)",
                  "**Small** (odds ratios below 1.3)"
                ],
                [
                  "CNV analysis of array data",
                  "Rare deletions and duplications **over 1 kb**",
                  "**Large** (odds ratios 3 to 58)"
                ],
                [
                  "Exome sequencing",
                  "Rare single nucleotide variants and small insertions or deletions in **protein-coding** DNA",
                  "**Large** for the top genes (odds ratios 3 to 50)"
                ]
              ]
            },
            {
              "type": "h",
              "text": "How a GWA study works"
            },
            {
              "type": "defs",
              "items": [
                [
                  "Common allele",
                  "A variant seen in **more than 1 percent** of the general population."
                ],
                [
                  "HapMap Project",
                  "Mapped **millions of SNPs** and showed that neighboring SNPs are often strongly correlated."
                ],
                [
                  "Tagging by neighbors",
                  "Because of that correlation, typing **only some SNPs** covers nearly all common variation."
                ],
                [
                  "Genotyping array",
                  "One array can type **millions of SNPs**, so very large samples became practical."
                ],
                [
                  "Genome-wide significance",
                  "**P < 5 × 10⁻⁸**. The bar is strict because so many tests are run at once."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Why the samples are so large",
              "text": "Common variants have **small odds ratios**, and the test must correct for **multiple testing**. Studies therefore need **tens of thousands** of people, which only **collaboration** can supply."
            },
            {
              "type": "h",
              "text": "The Psychiatric Genomics Consortium (PGC)"
            },
            {
              "type": "p",
              "text": "The **PGC** pools schizophrenia samples from research groups worldwide. It has produced the largest and most successful GWA studies of the disorder."
            },
            {
              "type": "steps",
              "title": "The large PGC analysis, step by step (see Figure 12.4-2)",
              "items": [
                [
                  "Discovery sample",
                  "67,390 people with schizophrenia and 94,015 controls in 90 ancestry-matched samples. About 80 percent had European and 20 percent East Asian ancestry."
                ],
                [
                  "Discovery test",
                  "7,858,078 common SNPs were tested for association."
                ],
                [
                  "Carry forward",
                  "SNPs with **P < 1 × 10⁻⁵** were combined with separate **deCODE genetics** data (1,979 cases and 142,627 controls)."
                ],
                [
                  "Combined sample",
                  "69,369 people with schizophrenia and 236,642 controls (see the update for the published totals)."
                ],
                [
                  "Result",
                  "342 independent associations at genome-wide significance, in **287** separate loci."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Reading a Manhattan plot",
              "text": "The x-axis is **position along the chromosomes**. The y-axis is the **strength of association** (−log₁₀ of P). Peaks above the horizontal line pass the **genome-wide threshold**. Height reflects statistical strength, not how much a variant raises risk."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Judge a genetic claim by its size and threshold",
              "text": "Be wary of a report based on a **small sample** or an ordinary P value such as 0.01. Across the whole genome, that result is well short of the required level and may **not replicate**."
            },
            {
              "type": "update",
              "year": 2022,
              "title": "The published numbers of the largest genome-wide study",
              "text": "The largest study to date (Psychiatric Genomics Consortium, **2022**) compared about **76,800** people with schizophrenia and **243,600** controls and found common-variant signals at **287** loci, up from 108 in 2014. They cluster in genes active in **neurons** and at the **synapse**. A locus is a stretch of DNA, not a proven gene. Polygenic scores stay research tools and are **not** used to diagnose. The older candidate genes (**COMT, DISC1, dysbindin, NRG1**) were not supported when re-examined against genome-wide data in 2015.",
              "source": "Trubetskoy V et al., Mapping genomic loci implicates genes and synaptic biology in schizophrenia, Nature 2022; Farrell MS et al., Evaluating historical candidate genes for schizophrenia, Mol Psychiatry 2015"
            }
          ]
        },
        {
          "id": "s1204-a3",
          "title": "What common risk variants show",
          "blocks": [
            {
              "type": "p",
              "text": "Common risk alleles for schizophrenia gather in genes that are **highly active in the brain**, and many brain regions are involved. Among cell types, the signal lies in **excitatory and inhibitory neurons**. It is strongest in **glutamatergic neurons** of the **deep cortical layers, amygdala and hippocampus**."
            },
            {
              "type": "p",
              "text": "The same alleles favor genes for neuronal **excitability, development and structure**. Links to genes on both sides of the synapse give strong evidence for **synaptic dysfunction**."
            },
            {
              "type": "table",
              "caption": "Loci that contain genes of special interest",
              "head": [
                "System",
                "Genes"
              ],
              "rows": [
                [
                  "Dopamine receptor D2",
                  "**DRD2**"
                ],
                [
                  "Glutamate signaling and synaptic plasticity",
                  "**GRM3, GRIN2A, SRR**"
                ],
                [
                  "Calcium signaling",
                  "**CACNA1C, CACNB2, CACNA1I**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "A locus is not a gene",
              "text": "Nearby SNPs are inherited together (**linkage disequilibrium**), so the **causal variant or gene is usually unknown**. A hit near DRD2 does not prove that DRD2 is responsible."
            },
            {
              "type": "h",
              "text": "Fine mapping"
            },
            {
              "type": "p",
              "text": "**Fine mapping**, combined with functional genomic data, picked out 120 genes as the most likely causes within their loci. As a group they are strongly expressed in brain and tolerate **loss-of-function** variants poorly. Thirteen act at the synapse."
            },
            {
              "type": "defs",
              "title": "Roles of the synaptic genes",
              "items": [
                [
                  "Calcium and chloride channels opened by voltage",
                  "CACNA1C, CLCN3"
                ],
                [
                  "Receptors of the metabotropic type",
                  "Those for **glutamate and GABA**"
                ],
                [
                  "NMDA receptor subunit",
                  "**GRIN2A**"
                ],
                [
                  "Building and shaping synapses",
                  "ADGRB3, GPM6A, IL1RAPL1, LRRC4B"
                ],
                [
                  "Signaling across the synapse",
                  "IL1RAPL1, SNAP91"
                ],
                [
                  "Control of chemical transmission",
                  "MAPK3, DCC, CLCN3"
                ]
              ]
            },
            {
              "type": "h",
              "text": "Polygenic risk scores"
            },
            {
              "type": "p",
              "text": "A **polygenic risk score** adds up the effects of very many common alleles, including those that do not reach genome-wide significance alone. Common alleles of small effect explain at least **25 percent of total liability**, or about **33 percent of genetic liability**. Current scores, however, explain only 7.7 percent of the variance in liability, with an area under the curve of 0.71."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Why the score is not a diagnostic test",
              "text": "Current scores explain only a **small share** of the variance in liability. They **cannot accurately predict** schizophrenia in the general population."
            },
            {
              "type": "p",
              "text": "The scores are promising for **grouping patients in research**. Their first clinical use may be in people **already at high risk of psychosis**, to help predict who will go on to develop the disorder."
            },
            {
              "type": "h",
              "text": "Overlap with other disorders"
            },
            {
              "type": "table",
              "caption": "Shared common risk alleles",
              "head": [
                "Disorder",
                "Correlation with schizophrenia"
              ],
              "rows": [
                [
                  "**Bipolar disorder**",
                  "**High**"
                ],
                [
                  "Autism spectrum disorder, attention-deficit/hyperactivity disorder, developmental disorders",
                  "Present but **weaker**"
                ]
              ],
              "note": "Major depression is also highly polygenic. Schizophrenia and bipolar disorder have both shared and separate associations."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Shared risk, separate illnesses",
              "text": "When one relative has bipolar disorder and another has schizophrenia, **overlapping genetic risk** is a reasonable explanation. Some disease mechanisms are probably shared, **but not all**."
            }
          ]
        },
        {
          "id": "s1204-a4",
          "title": "Copy number variants",
          "blocks": [
            {
              "type": "p",
              "text": "A **copy number variant (CNV)** is a **deletion or duplication** of a DNA segment longer than **1 kb**. Rare CNVs raise the risk of schizophrenia far more than any single common variant does."
            },
            {
              "type": "h",
              "text": "The first two loci"
            },
            {
              "type": "defs",
              "items": [
                [
                  "**22q11.2 deletion**",
                  "The first rare CNV linked to schizophrenia. It removes about 2.5 Mb from the long arm of chromosome 22. Carriers have **up to a 30 percent** risk of schizophrenia or another psychotic disorder."
                ],
                [
                  "Names for 22q11.2 deletion syndrome",
                  "**DiGeorge**, **velocardiofacial** or **Shprintzen** syndrome."
                ],
                [
                  "**NRXN1** (neurexin 1) deletion",
                  "A single-gene locus on **chromosome 2**, the first new one found with microarrays. Deletions vary in size and position."
                ],
                [
                  "Rujescu and colleagues, **2009**",
                  "Showed that NRXN1 deletions raise risk when they cut into **exons**."
                ],
                [
                  "What NRXN1 does",
                  "Makes a **synaptic cell adhesion molecule** that links the two sides of the synapse. It also has a part in **transmitter release**."
                ]
              ]
            },
            {
              "type": "table",
              "caption": "The 12 associated CNVs at 11 loci (P < 4.1 × 10⁻⁴)",
              "head": [
                "Type",
                "Locations"
              ],
              "rows": [
                [
                  "**Deletions** (7)",
                  "**22q11.2**, 16p12.1, 15q13.3, 15q11.2, 3q29, 1q21.1, NRXN1 (exonic)"
                ],
                [
                  "**Duplications** (5)",
                  "1q21.1, 7q11.23 (Williams-Beuren locus), 15q11-q13 (Angelman/Prader-Willi locus), 16p13.11, 16p11.2"
                ]
              ],
              "note": "1q21.1 counts twice: both its deletion and its duplication are associated."
            },
            {
              "type": "list",
              "title": "Features many of these CNVs share",
              "items": [
                "They are **rare**, so very large samples are needed to confirm them",
                "Many disrupt **several genes**, which probably explains their strong effect",
                "Many lie between **low-copy repeats**, long stretches of near-identical DNA that may pair up wrongly in **meiosis or mitosis**",
                "They therefore tend to be the **same size** in different people and have **high mutation rates**",
                "All of them are also linked to intellectual disability (ID) and autism"
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Deletion or duplication?",
              "text": "Direction matters. At **7q11.23** and **16p13.11** the **duplication** is the associated change. At **22q11.2**, **3q29** and **15q13.3** it is the **deletion**."
            },
            {
              "type": "p",
              "text": "More loci remain to be found. After the known loci are removed, people with schizophrenia **still carry extra rare CNVs**. The largest CNV study so far tested **51** CNVs already linked to ID, leaving out the **11** known schizophrenia loci. These were more frequent in schizophrenia, and the **16p12.1 deletion** emerged as a new risk locus."
            },
            {
              "type": "h",
              "text": "Penetrance and counseling"
            },
            {
              "type": "p",
              "text": "Each CNV has a high odds ratio for schizophrenia, from 3 to 58 (see Figure 12.4-3). Each also raises the risk of **developmental delay, autism spectrum disorder (ASD) or congenital malformations**, and penetrance for that group is **higher than for schizophrenia**."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Counsel on every outcome",
              "text": "Do not quote the schizophrenia risk alone. The chance of **any serious developmental disorder** averages just over **40 percent**, and **nonpsychotic disorders** make up most of it."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Clues that should bring a CNV to mind",
              "text": "Psychosis together with **intellectual disability, autism or congenital malformation** fits the wider pattern of these CNVs. Ask about **development and birth defects** in the history."
            }
          ]
        },
        {
          "id": "s1204-a5",
          "title": "Sequencing studies",
          "blocks": [
            {
              "type": "p",
              "text": "Genotyping arrays detect SNPs and CNVs but **miss** small insertions or deletions (**indels**) and rare single nucleotide variants (SNVs). **Exome sequencing** reads the **protein-coding** parts of the genome and can find them. Together these changes are called **rare coding variants (RCVs)**."
            },
            {
              "type": "steps",
              "title": "Three stages of discovery",
              "items": [
                [
                  "Early studies",
                  "Too small to name single genes. They showed extra RCVs in **gene groups**: glutamatergic **postsynaptic** proteins, and about **3,500 genes** in which natural selection strongly removes damaging mutations."
                ],
                [
                  "**2016**",
                  "**SETD1A** became the **first gene** tied to schizophrenia through RCVs at genome-wide significance. The data came from **1,077 trios**, **4,264** cases and **9,343** controls. The odds ratio was 37.6 (95% CI 8 to 353)."
                ],
                [
                  "**SCHEMA**, set up in **2017**",
                  "The Schizophrenia Exome Sequencing Meta-analysis studied **24,248** people with schizophrenia and **97,322** controls, plus new mutations from **3,402 trios**. It found **32 genes** at a false-discovery rate below 5 percent."
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Ten** of the 32 SCHEMA genes passed the stricter genome-wide level, corrected for 22,833 tests. Their estimated odds ratios run from **3 to 50**."
            },
            {
              "type": "table",
              "caption": "The 10 genome-wide significant SCHEMA genes by function",
              "head": [
                "Function",
                "Genes"
              ],
              "rows": [
                [
                  "Ion transport",
                  "CACNA1G, **GRIN2A**, **GRIA3**"
                ],
                [
                  "Neuron migration and growth",
                  "**TRIO**"
                ],
                [
                  "Control of transcription",
                  "SP4, RB1CC1, **SETD1A**"
                ],
                [
                  "Nuclear transport",
                  "**XPO7**"
                ],
                [
                  "Ubiquitin ligation",
                  "**CUL1, HERC1**"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Genetic support for glutamate",
              "text": "**GRIN2A** codes for a subunit of the **NMDA** receptor, and **GRIA3** for a subunit of the **AMPA** receptor. Finding both supports **glutamatergic dysregulation** in schizophrenia."
            },
            {
              "type": "defs",
              "title": "SETD1A in detail",
              "items": [
                [
                  "Protein",
                  "A **methyltransferase** that methylates lysine on **histone H3**."
                ],
                [
                  "Normal role",
                  "Influences the transcription of genes that matter in **cell cycle** control."
                ],
                [
                  "Proposed mechanism",
                  "Disturbed **epigenetic modification** is a possible route to schizophrenia."
                ],
                [
                  "Other effects",
                  "Rare mutations also raise the risk of **severe developmental disorders**. Several carriers with schizophrenia also had **ID**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Mind the confidence interval",
              "text": "The 2016 SETD1A estimate is high but **imprecise**: its confidence interval is very wide. Describe the effect as **large**, not as an exact figure."
            },
            {
              "type": "h",
              "text": "Shared genes, different mutations"
            },
            {
              "type": "p",
              "text": "Genes hit by **de novo mutations** in NDDs are enriched for similar mutations in schizophrenia. Early evidence suggests that **the same mutation** can sometimes lead to either. A few genes behave differently."
            },
            {
              "type": "table",
              "caption": "TRIO, GRIN2A and CACNA1G: variant type and disorder",
              "head": [
                "Disorder",
                "Type of variant enriched"
              ],
              "rows": [
                [
                  "Schizophrenia",
                  "Mainly **protein-truncating**"
                ],
                [
                  "NDDs",
                  "**Missense** only"
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Read past the gene name",
              "text": "In a genetic report, the **type of variant** matters as much as the gene. Different changes in the function of one gene may lead to **different disorders**."
            }
          ]
        },
        {
          "id": "s1204-a6",
          "title": "Converging mechanisms and architecture",
          "blocks": [
            {
              "type": "p",
              "text": "The genetic picture is complex, but GWA, CNV and sequencing studies point the same way. They meet on a related set of **synaptic proteins** that serve **synaptic plasticity, learning and memory**."
            },
            {
              "type": "list",
              "title": "Gene sets implicated by more than one method",
              "items": [
                "The **ARC** complex",
                "The **NMDA receptor** complex",
                "Targets of **FMRP**",
                "**Voltage-gated calcium channels**",
                "Genes expressed widely in brain, and in both **excitatory and inhibitory** neurons"
              ]
            },
            {
              "type": "p",
              "text": "Common and rare findings also meet in single genes. Genes prioritized by PGC fine mapping carry extra **rare variants** in SCHEMA. Two of the 10 leading SCHEMA genes, **GRIN2A** and **SP4**, have firm **common-variant** associations too."
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Where the evidence converges",
              "text": "Common variants, CNVs and rare coding variants all point to the **synapse**. Other systems, including **dopamine**, are probably involved and may appear more clearly in larger studies."
            },
            {
              "type": "h",
              "text": "Genetic architecture"
            },
            {
              "type": "table",
              "caption": "Common and rare risk alleles compared (see Figure 12.4-3)",
              "head": [
                "Feature",
                "Common alleles",
                "Rare alleles"
              ],
              "rows": [
                [
                  "Effect on one person",
                  "**Small**",
                  "**Large** for some"
                ],
                [
                  "Natural selection",
                  "**Escape** it because effects are small",
                  "Being **removed** by it over time"
                ],
                [
                  "Contribution",
                  "About **one third** of genetic liability as a group",
                  "Real, but the exact share is **unclear**"
                ],
                [
                  "Found by",
                  "GWA studies",
                  "CNV and sequencing studies"
                ]
              ]
            },
            {
              "type": "p",
              "text": "Frequency and effect size are **inversely related**: the rarer the allele, the larger its effect can be. This is expected because schizophrenia is linked with **markedly reduced fecundity** (fewer children), so selection keeps harmful alleles rare."
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Much is still unexplained",
              "text": "A large part of the genetic risk **cannot yet be traced to single variants**. A negative genetic test does not show that a person's illness has no genetic basis."
            },
            {
              "type": "h",
              "text": "The liability threshold model"
            },
            {
              "type": "steps",
              "title": "How common and rare risk add up",
              "items": [
                [
                  "Compare with controls",
                  "People with schizophrenia who carry a rare risk CNV still have **more common risk alleles** than people without the disorder. This suggests that patients with and without a rare mutation have **overlapping causes**."
                ],
                [
                  "Compare among patients",
                  "These carriers have **fewer common risk alleles** than patients without a rare mutation."
                ],
                [
                  "Interpret",
                  "A large rare effect means that **less common risk** is needed to reach the threshold. The two kinds of risk **add together**."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Explaining a rare variant",
              "text": "A family may see a CNV as the whole cause. It is more accurate to say that it adds **a large part of the risk**, on top of many **small common effects**."
            }
          ]
        },
        {
          "id": "s1204-a7",
          "title": "Neurodevelopmental spectrum and clinical use",
          "blocks": [
            {
              "type": "p",
              "text": "Genetic risk does **not follow diagnostic boundaries**. The same variants can lead to different diagnoses, which is called **pleiotropy**. It is seen for single SNPs, for genes, for many common alleles acting together, and for rare CNVs and SNVs."
            },
            {
              "type": "h",
              "text": "The spectrum model"
            },
            {
              "type": "p",
              "text": "This genetic overlap, and the similar features of some disorders, led to the **neurodevelopmental spectrum** model. It places schizophrenia, **ASD** and **ID** on one continuum of cause and clinical picture."
            },
            {
              "type": "defs",
              "items": [
                [
                  "Most severe end",
                  "**ID**, with the greatest neurodevelopmental impairment and the **heaviest load** of harmful variants."
                ],
                [
                  "Moving along the spectrum",
                  "Impairment and the rate of harmful variants **fall together**."
                ],
                [
                  "What it questions",
                  "Whether present **diagnostic categories** are the best basis for genetic studies, for linking risk to outcome, and for understanding disease mechanisms."
                ]
              ]
            },
            {
              "type": "callout",
              "kind": "exam",
              "title": "Order on the spectrum",
              "text": "**Intellectual disability** carries the greatest developmental impairment and the **highest load of deleterious variants**."
            },
            {
              "type": "h",
              "text": "Talking with patients and families"
            },
            {
              "type": "p",
              "text": "A person inherits a **greater susceptibility**, not the disorder itself. Even in MZ twins, both are affected only about half the time (see the update on twin risk). **Genetic counseling** may help people understand the illness and why it appears in their family."
            },
            {
              "type": "table",
              "caption": "Genetic tools in clinical care",
              "head": [
                "Tool",
                "Current place",
                "Reason"
              ],
              "rows": [
                [
                  "Genetic counseling",
                  "**May be appropriate**",
                  "Explains the illness and its family basis"
                ],
                [
                  "Genetic testing for everyone with schizophrenia",
                  "Unlikely to be appropriate",
                  "The genetic architecture is **complex**"
                ],
                [
                  "Testing for specific CNVs",
                  "The exception",
                  "**Penetrance** is known with reasonable accuracy"
                ],
                [
                  "Polygenic risk scores",
                  "**Future** possibility",
                  "Might sort patients into groups and help tailor **medication**"
                ]
              ]
            },
            {
              "type": "list",
              "title": "Why knowing CNV status may help",
              "items": [
                "It explains risk across the **neurodevelopmental spectrum**",
                "It warns of **cognitive impairment**",
                "It points to **physical conditions** that affect illness and survival, so that **monitoring** can begin"
              ]
            },
            {
              "type": "callout",
              "kind": "caution",
              "title": "Who should be tested?",
              "text": "Criteria still need to be developed for when CNV and other genetic tests should be offered. Follow local policy and seek **specialist genetic advice**."
            },
            {
              "type": "callout",
              "kind": "pearl",
              "title": "Words for the family meeting",
              "text": "You might say: \"Genes raise the chance of this illness, but they **do not decide** it. Many people who have a close relative with it never become ill.\""
            }
          ]
        }
      ]
    }
  ]
});
