({
 "domains": {},
 "pretest": [
  "c1204-aa01",
  "c1204-aa06",
  "c1204-aa08",
  "c1204-aa10",
  "c1204-aa14",
  "c1204-aa16",
  "c1204-aa19",
  "c1204-aa25"
 ],
 "checks": {
  "s1204-a1": [
   {
    "q": "What morbidity risks apply to a sibling, and to a child of two affected parents, compared with the general population?",
    "a": "General population **1.0%**, siblings **10.1%**, and children with both parents affected **46.3%**."
   },
   {
    "q": "When one identical twin has schizophrenia, how often is the co-twin affected in the largest register?",
    "a": "In **33%** of identical pairs and **7%** of fraternal pairs, with heritability of **79%**. Genes alone do not decide it."
   },
   {
    "q": "Does heritability near 80% mean a patient's child has an 80% chance of illness?",
    "a": "**No.** Heritability describes **variation across a population**, not the risk of one person."
   }
  ],
  "s1204-a2": [
   {
    "q": "What P value counts as genome-wide significant, and why is it so strict?",
    "a": "**P < 5 × 10⁻⁸**, because **so many tests** are run at once."
   },
   {
    "q": "How do the variants found by GWA studies and CNV analysis differ in effect?",
    "a": "GWA studies find **common SNPs** with **small** effects (odds ratios **below 1.3**), while CNV analysis finds **rare** deletions and duplications with **large** effects (**3 to 58**)."
   },
   {
    "q": "How many loci did the largest study (2022) report, and does a locus identify a gene?",
    "a": "**287 loci**, up from 108 in 2014. A locus is a **stretch of DNA**, not a proven gene."
   }
  ],
  "s1204-a3": [
   {
    "q": "In which cells is the common-variant signal for schizophrenia strongest?",
    "a": "In **glutamatergic neurons** of the **deep cortical layers, amygdala and hippocampus**."
   },
   {
    "q": "How well do current polygenic risk scores predict schizophrenia?",
    "a": "Only **7.7%** of liability variance is accounted for (AUC **0.71**), so they **cannot accurately predict** illness in the general population."
   },
   {
    "q": "Does an association near DRD2 show that DRD2 causes the risk?",
    "a": "**No.** Because of **linkage disequilibrium**, the causal variant or gene is usually unknown."
   }
  ],
  "s1204-a4": [
   {
    "q": "What risk of schizophrenia or another psychotic disorder does a 22q11.2 deletion carry?",
    "a": "Up to **30%**. It removes about **2.5 Mb** from chromosome 22."
   },
   {
    "q": "Why should the schizophrenia risk of a CNV not be quoted alone during counseling?",
    "a": "The risk of **any serious developmental disorder** averages just over **40%**, mostly **nonpsychotic** conditions such as developmental delay, autism or malformations."
   },
   {
    "q": "At which loci is the duplication, rather than the deletion, linked to risk among 7q11.23, 16p13.11, 22q11.2 and 3q29?",
    "a": "**7q11.23 and 16p13.11** involve duplications, while **22q11.2 and 3q29** involve deletions."
   }
  ],
  "s1204-a5": [
   {
    "q": "Which was the first gene tied to schizophrenia by rare coding variants at genome-wide significance, and what does its protein do?",
    "a": "**SETD1A** (2016), a **methyltransferase** acting on lysine of **histone H3**, which points to an epigenetic mechanism."
   },
   {
    "q": "Which two SCHEMA genes support glutamatergic dysregulation?",
    "a": "**GRIN2A**, an **NMDA** receptor subunit, and **GRIA3**, an **AMPA** receptor subunit."
   },
   {
    "q": "How does variant type differ between schizophrenia and neurodevelopmental disorders for TRIO, GRIN2A and CACNA1G?",
    "a": "Schizophrenia is enriched mainly for **protein-truncating** variants, neurodevelopmental disorders for **missense only**."
   }
  ],
  "s1204-a6": [
   {
    "q": "Where do common variants, CNVs and rare coding variants converge?",
    "a": "On the **synapse**, especially proteins serving **synaptic plasticity, learning and memory**. Other systems, including dopamine, are probably involved too."
   },
   {
    "q": "How are allele frequency and effect size related, and why?",
    "a": "**Inversely**: rarer alleles can have larger effects, because **reduced fecundity** lets selection keep harmful alleles rare."
   },
   {
    "q": "How do rare CNV risk and common alleles combine in the liability threshold model?",
    "a": "They **add together**: carriers need **less common risk** than other patients, but still carry **more than controls**."
   }
  ],
  "s1204-a7": [
   {
    "q": "What does the neurodevelopmental spectrum model propose, and which end is most severe?",
    "a": "Schizophrenia, autism and intellectual disability lie on **one continuum**; **intellectual disability** has the greatest impairment and load of harmful variants."
   },
   {
    "q": "Which genetic testing is reasonable in current care?",
    "a": "Testing for **specific CNVs** is the exception because penetrance is reasonably known. Testing **everyone** is unlikely to be appropriate, and polygenic scores are a future possibility."
   },
   {
    "q": "How would you explain inherited risk to a family?",
    "a": "What is inherited is a **greater susceptibility, not the disorder**: many people with an affected close relative **never become ill**."
   }
  ]
 },
 "visuals": [
  {
   "sec": "s1204-a2",
   "block": {
    "type": "heatmap",
    "title": "Which method finds which variant",
    "cols": [
     "Common SNPs",
     "Deletions and duplications over 1 kb",
     "Rare coding variants"
    ],
    "rows": [
     {
      "label": "Genome-wide association",
      "v": [
       1,
       0,
       0
      ]
     },
     {
      "label": "CNV analysis of array data",
      "v": [
       0,
       3,
       0
      ]
     },
     {
      "label": "Exome sequencing",
      "v": [
       0,
       0,
       2
      ]
     }
    ],
    "legend": [
     "Not what this method is used for",
     "Finds them; small effect on risk",
     "Finds them; large effect for the leading genes",
     "Finds them; large effect on risk"
    ],
    "note": "Shading shows the size of effect of the variants each method is used to find."
   }
  }
 ]
})
