// The "Updated" date of the Terms, Refund Policy and Privacy Policy after the Halfpine R3 wording
// (HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20 §2–§4: "`updated` becomes the publication date").
// Set this to the merge day, in the form "20 December 2026", in the same PR before it merges.
// legal-text.test.ts fails while it is not a date, so the PR cannot go green with the placeholder
// once the date check is switched on (see that test).
export const R3_PUBLICATION_DATE = 'PUBLICATION DATE';
