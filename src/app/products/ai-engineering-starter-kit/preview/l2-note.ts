// A dated clarification shown under the six-tier table on /preview/. It is NOT part of the verbatim
// Guide excerpt (tiers.ts stays byte-identical to the 1.0.4 Guide). Raised by a reviewer: the L2
// definition's "runs in development or CI" can read as "CI is low risk", while L6 names CI/CD
// workflow definitions. The Guide's own wording is clarified in kit 1.1; this note stays until then.
// Text approved via Marcus (ae), 2026-12-20. `**…**` renders as bold; the words are unchanged.
export const L2_NOTE =
  '**Note (20 December 2026):** in the L2 row, "runs in … CI" means test and build code that your CI runs. Changing the CI/CD workflow definitions themselves is L6, as the L6 row says. A change that touches both is classified at the highest tier it touches (Guide §3, "Multi-tier changes: highest tier wins"). We will clarify the Guide\'s wording in the next release.';
