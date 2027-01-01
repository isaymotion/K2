# Section checks

Read the ENTIRE guide file named in your job first.
For every section id in the guide, write 2 or 3 short check questions with answers: {secId: [{q, a}, ...]}. Questions test the section's key facts (names, numbers, distinctions, clinical points). Answers are one or two sentences with the key facts in **bold**.
Rules:
- Every fact in a question or answer must appear in that same section of the guide. Numbers must match the section exactly.
- Where a section has update boxes (type update), do not ask a question whose answer the update contradicts; you may ask about the update itself.
- Keep the chapter's hedges and give both sides where the chapter does. Animal findings stay animal findings.
- VOICE: state the fact directly, as a teacher would. Never write "the chapter", "the section", "the guide", "the book", "the author", "the essay" or "is described as". Say what is true and why the choice fails ("Valproate has no mechanistic rationale here", not "The chapter does not offer a rationale for valproate"). The only exception is a fact that an update box corrects: then say "the book prints X; the current fact is Y". No straight double quotes inside strings.
- Never copy 7 or more consecutive words from the source. Run: N=7 DETAIL=/tmp/ov-<you>.tsv python3 /home/claude/k2tools/tools/overlap.py <overlap source in your job> <your output file> and reword until 0 runs (delete the TSV before each rerun). Avoid listing items in the same order as the chapter when that makes a long run.
Output: a file containing exactly ({ "secId": [{ "q": "...", "a": "..." }], ... }) covering every section id.
Self-check with node: parses, every section id in the guide present, 2 to 3 checks each. Final reply (short): counts and overlap result.
