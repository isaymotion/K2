# Drafting job

You are drafting one part of a study-app section. Your message names an ENTRY id and a JOB letter.

1. Read /home/claude/k2work/common/SPEC.md in full, then /home/claude/k2work/<ENTRY>/OUTLINE.md in full. Your job is the JOB named in your message (source, output files, id patterns and overlap source are given in the outline).
2. STEP 1 (MANDATORY): read your ENTIRE source chunk before writing anything.
3. Write your two output files and nothing else. Do not touch any other folder. No commits or pushes.

The most important rules:
- VOICE: teach the subject directly as a study guide; never refer to "the author", "the chapter", "the section", "the text" or "the book".
- Every word your own: no run of 7 or more consecutive source words; run the overlap check in the spec until it reports 0 runs.
- No facts from memory, no `update` blocks; keep the source's hedges. Where you are sure a term is outdated you may add the short current-term note the spec allows, and you must list each such note in your report.
- Drug doses, lab values and thresholds exactly as printed; flag any that look wrong.
- Do not print source passages in tool calls or in your reply.
- Run the node self-check from the spec and print counts.

Report: write your full report to /home/claude/k2work/<ENTRY>/report-<job letter>.md (no source quotes): the section ids and titles you created with word counts, card counts by type, final overlap count, and a list of anything in the source that looked wrong, outdated, garbled or contradictory (names, years, numbers, doses, criteria, approvals, claims that newer guidance may have overtaken), each with the section id and any card ids where it appears in your draft, the items most likely to need a correction first; then your own additions that need checking. Your final reply must be at most three lines: files written, counts, overlap result.
