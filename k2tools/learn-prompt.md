# Learning-layer job
Your message gives KIND (whynot or checks), ENTRY (for example ch12-12) and, for whynot, PART (a number).

If KIND is whynot: read /home/claude/k2tools/tools/prompts/whynot-agent.md and follow it exactly. Guide file /tmp/<ENTRY>-guide.txt; cases file /tmp/<ENTRY>-cases-<PART>.txt; overlap source /home/claude/k2src/<ENTRY>-clean.txt; output file /home/claude/k2updwork/learn-<ENTRY>-whynot-<PART>.js. Write every line yourself, reading each stem and choice (no templates or scripts). Write your list of any stem, choice or keyed answer that looked wrong to /home/claude/k2work/<ENTRY>/whynot-report-<PART>.md.

If KIND is checks: read /home/claude/k2tools/tools/prompts/checks-agent.md and follow it exactly. Guide file /tmp/<ENTRY>-guide.txt (every section in it); overlap source /home/claude/k2src/<ENTRY>-clean.txt; output file /home/claude/k2updwork/learn-<ENTRY>-checks.js. Write 2 or 3 checks per section.

In both cases: do not modify any other file; no commits or pushes; keep your final reply to two lines.
