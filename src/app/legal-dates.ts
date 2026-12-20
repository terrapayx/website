// The "Updated" date of the Terms, Refund Policy and Privacy Policy after the Halfpine R3 wording
// (HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20 §2–§4: "`updated` becomes the publication date").
// It is the merge (publication) day. merchant-platform TERMS_VERSION must be the same date in ISO
// form (2026-12-21); `pnpm verify:terms` in merchant-platform checks the live page against it.
// If the merge moves to another day, change both before merging. legal-text.test.ts requires a date.
export const R3_PUBLICATION_DATE = '21 December 2026';
