# Candidates (scores 1-5 per criterion: C1 formula, C2 constraints, C3 verification, C4 reuse, C5 economy)

1. Strict checklist (numbered rules only) — 5/5/2/3/4 = 19. No proof section.
2. Narrative role + definition of done — 5/3/4/3/3 = 18. Vague constraints, jargon-light but wordy.
3. Contract with many placeholders ([APP],[STACK],[LINT],[TEST]...) — 5/4/3/5/2 = 19. Fill-in burden, bloated.
4. Minimalist 4 lines — 5/3/2/4/5 = 19. Too thin on proof.
5. Definition-of-done with pasted evidence only — 5/2/5/3/4 = 19. Weak build constraints.
6. Full + mini variants — 5/4/3/5/2 = 19. Variants eat the 1000-char budget.
7. **ROLE→BUILD→VERIFY→PROOF** with machine-checkable bans, [CMDS] placeholder, banned-token grep, evidence list — 5/5/5/4/4 = 23. **Chosen.**

Why 7 wins: it is the only one scoring top on both constraints (named banned tokens, tsconfig flags, error/test rules) and verification (re-run after last edit, grep, pasted exit-0 output, "red or missing = not shipped"), while staying under 1000 chars with placeholders for app, stack, features and commands.
