/*
 * Look-alikes: side-by-side comparisons of conditions that are easy to confuse.
 * Each entry: id, title, summary, items (column names), rows ([feature, value per item]),
 * keys (how to tell them apart), links ({ ch, sec, label }: sections that show a "Look-alikes" chip),
 * source (optional).
 */
window.KS = window.KS || {};
KS.lookalikes = [
  {
    "id": "omics0101",
    "title": "The 'omics terms in Section 1.1",
    "summary": "Section 1.1 uses five related words for the levels at which genes are studied. They are easy to mix up, so they are set side by side here.",
    "items": [
      "Genome",
      "Transcriptome",
      "Proteome",
      "Epigenomics",
      "Pharmacogenomics"
    ],
    "rows": [
      [
        "What it refers to",
        "Where genetic variation comes from",
        "How strongly genes are expressed",
        "How much of each protein is present",
        "Lasting changes in gene expression after an exposure, with the DNA sequence unchanged",
        "Genomic predictors of how safe and effective a treatment will be"
      ],
      [
        "Example from the section",
        "Rare variants and GWAS regions that raise risk for schizophrenia, autism or bipolar disorder",
        "Levels of gene expression in a tissue",
        "Protein levels measured in brain tissue",
        "Stress, abused substances and rewarding stimuli changing gene expression for a long time",
        "Predicting which drug will be safe and work for one patient"
      ],
      [
        "What the author says it may offer",
        "Clues to where, in which cells and when in development a disorder begins",
        "A link from gene to cell function",
        "A link from gene to cell function",
        "A growing source of biomarkers",
        "A route to personalized treatment; he calls the area challenging"
      ]
    ],
    "keys": [
      "Sequence **unchanged** but expression changed for a long time: **epigenomics**.",
      "Amount of **protein**: proteome. Amount of **gene expression**: transcriptome.",
      "Predicting **drug** safety and response from genes: **pharmacogenomics**."
    ],
    "links": [
      {
        "ch": "ch01-01",
        "sec": "s0101-review",
        "label": "Review of the neuroscience sections"
      }
    ]
  }
];
