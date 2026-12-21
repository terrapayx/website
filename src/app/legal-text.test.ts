import { describe, expect, it, vi } from 'vitest';
import { R3_PUBLICATION_DATE } from './legal-dates';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { allText, blocks, fold } from './legal-text';
import pre from './pre-r3-text.fixture.json';
import r3 from './r3-approved-text.fixture.json';
import PrivacyPage from './privacy/page';
import RefundsPage from './refunds/page';
import ComingSoonPage from './shop/halfpine/page';
import TermsArchive from './terms/2026-12-18/page';
import TermsPage, { metadata as termsMetadata } from './terms/page';

// next/font/google is a build-time transform (Next's SWC plugin); under vitest the loader is a
// plain module with no font functions. The coming-soon page's Manrope wordmark only needs a class.
vi.mock('next/font/google', () => ({
  Manrope: () => ({ className: 'font-manrope-test', style: { fontFamily: 'Manrope' } }),
}));

// Halfpine R3 (HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20, sha256 69748a7f…dc282, approved by Niko
// 2026-12-20). Two directions:
//   1. every approved R3 string is on its page, word for word (r3-approved-text.fixture.json, built
//      from the R3 file itself);
//   2. every visible block of the pre-R3 page (pre-r3-text.fixture.json, rendered from website main
//      b223a043) is still on the page unchanged, unless it is one of the blocks R3 rewrites (listed
//      below by their opening words). That is what keeps the kit text word for word.

const pages = {
  terms: TermsPage,
  refunds: RefundsPage,
  privacy: PrivacyPage,
  comingSoon: ComingSoonPage,
} as const;
type Key = keyof typeof pages;

/** Pre-R3 blocks that R3 rewrites, by opening words. Anything else must survive unchanged. */
const REWRITTEN: Record<Key, string[]> = {
  terms: [
    'These terms govern the purchase and use of products sold on this site. They are short', // intro
    'Last updated', // the date line
    'One product: the AI Engineering System Starter Kit', // "One product: the" becomes "The"
    'You can buy the kit from most countries.', // paragraph 1 of "Who can buy"
    'If we receive an order from one of those places without a matching VAT number', // paragraph 4
    'The kit is delivered automatically by email', // Delivery paragraph 1
    'If it has not arrived, check your spam folder', // the LegalNote
    'What the kit is not', // heading renamed
    'If you breach the licence terms above', // Ending things
    'If you are a consumer, none of this deprives you', // Governing law paragraph 2
  ],
  refunds: [
    'Thirty days, no questions asked', // intro
    'Last updated',
    'If you bought the AI Engineering System Starter Kit and it is not what you needed', // policy p1
    'We know a digital product cannot be handed back', // LegalNote last sentence
    'Email labs@terrapayx.com from the address you used at checkout', // How to ask
    'If we fail to deliver the kit to you at all', // If we cannot deliver
    'We do not sell the kit to consumers there', // EU p1
    'If an order from one of those places has no matching VAT number', // EU p2
    'If something has gone wrong, email us first', // chargeback p1 (sentence added)
    'We reserve the right to decline refunds', // chargeback p2 ("of a product")
  ],
  privacy: [
    'Last updated',
    // Who we are p1: R3 §4 insert, plus the deletion of the old controller sentence approved in
    // HALFPINE-LEGAL-WORDING-R3-APPROVAL-ADDENDUM-1-2026-12-20.md (Niko, auto mode off).
    'Terra Pay X, Inc. is a United States corporation operating',
    'We never receive or store your card details.', // collect p2 ("corrected file" added)
    'Our order record.', // "the kit" -> "the product"
    'Sending you the kit.',
    'Service logs.',
    'We sometimes contact engineering leaders directly', // People we contact p1
    'You can ask us for a copy of what we hold about you', // Your rights p1
    'This site is not directed at children', // Children
  ],
  comingSoon: [
    'Works in Google Sheets and Microsoft Excel. Not Apple Numbers.',
    "When it launches, Halfpine won't be available to consumers in the EU or UK.",
    'Halfpine will be sold by Terra Pay X, Inc.',
  ],
};

/**
 * Design review W1 (2026-12-21, approved by Niko): the coming-soon heading is now the lowercase
 * "halfpine" wordmark. The same word, only its case changes; the accessible name stays "Halfpine".
 * Exactly this pre-R3 block, mapped exactly to its new form; nothing else may change.
 */
const RESTYLED: Partial<Record<Key, Record<string, string>>> = {
  comingSoon: { Halfpine: 'halfpine' },
};

/** Old wording that must be gone. */
const REMOVED: Record<Key, string[]> = {
  terms: [
    'They are short because we sell one thing.',
    'One product: the',
    'You can buy the kit from most countries',
    'The kit is also not available',
    'not send the kit',
    'The email comes from labs@terrapayx.com',
    'What the kit is not',
    'You may stop using the kit at any time',
    'your country of residence',
  ],
  refunds: [
    'If the kit is not what you needed',
    'If the kit is not worth USD 299 to you',
    'If we fail to deliver the kit',
    'We do not sell the kit to consumers there',
    'we do not send the kit',
    'redistribution of the kit',
  ],
  privacy: ['Sending you the kit', 'When it sends the kit', 'under 16', 'directed at children'],
  comingSoon: ['in the EU or UK', 'Halfpine will be sold by', 'Works in Google Sheets'],
};

const KEYS: Key[] = ['terms', 'refunds', 'privacy', 'comingSoon'];

describe.each(KEYS)('%s page after Halfpine R3', (key) => {
  const text = allText(pages[key]);
  const now = blocks(pages[key]);

  it.each(r3[key].map((s: string) => [s]))('shows the approved R3 text: %s', (s: string) => {
    // "…" in R3 marks an elided, unchanged part: each side must be present.
    for (const piece of fold(s).split('…').map((p) => p.trim()).filter(Boolean)) {
      expect(text).toContain(piece);
    }
  });

  it('keeps every other pre-R3 block word for word', () => {
    const rewritten = REWRITTEN[key];
    const restyled = RESTYLED[key] ?? {};
    const missing = (pre[key] as string[]).filter(
      (b) => !rewritten.some((r) => b.startsWith(r)) && !now.includes(restyled[b] ?? b),
    );
    expect(missing).toEqual([]);
  });

  it('every listed rewrite really is a pre-R3 block, and really changed', () => {
    for (const r of REWRITTEN[key]) {
      const old = (pre[key] as string[]).filter((b) => b.startsWith(r));
      expect(old.length, r).toBeGreaterThan(0);
      if (r !== 'Last updated') for (const b of old) expect(now, r).not.toContain(b);
    }
  });

  it.each(REMOVED[key].map((s) => [s]))('no longer says: %s', (s: string) => {
    expect(text).not.toContain(s);
  });
});

describe('Terms metadata and archive', () => {
  it('meta description is the R3 text', () => {
    expect(termsMetadata.description).toBe(r3.termsMetaDescription);
  });

  it('/terms/2026-12-18/ shows exactly the pre-R3 Terms, block for block', () => {
    expect(blocks(TermsArchive)).toEqual(pre.terms);
  });
});

describe('Privacy "Who we are" after R3 approval addendum 1', () => {
  const now = blocks(PrivacyPage);

  it('paragraph 1 reads exactly as approved', () => {
    expect(now).toContain(
      'Terra Pay X, Inc. is a United States corporation operating terrapayx.com. This includes the Halfpine pages at terrapayx.com/shop/halfpine/. Halfpine is a brand of Terra Pay X, Inc., and we are the controller of the personal data described here for both. Contact us about anything on this page at labs@terrapayx.com. For Halfpine orders you can also write to orders@terrapayx.com.',
    );
  });

  it('the deleted sentence is absent as a standalone sentence', () => {
    expect(allText(PrivacyPage)).not.toMatch(/(^|\. )We are the controller of the personal data described here\./);
  });

  it('the R3 controller sentence appears exactly once', () => {
    const s = 'and we are the controller of the personal data described here for both.';
    expect(allText(PrivacyPage).split(s)).toHaveLength(2);
  });
});

describe('publication date', () => {
  // Switched on with the merge-day commit: the placeholder no longer passes.
  it('is a real date, the publication (merge) day', () => {
    expect(R3_PUBLICATION_DATE).toMatch(
      /^([1-9]|[12]\d|3[01]) (January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d$/,
    );
    expect(allText(TermsPage)).toContain(`Last updated ${R3_PUBLICATION_DATE}`);
  });
});

describe('coming-soon heading: the Halfpine wordmark (design review W1)', () => {
  const html = renderToStaticMarkup(createElement(ComingSoonPage));
  const h1 = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';

  it('is one h1 named "Halfpine", showing "half" at 800 and "pine" at 400 in Pine', () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(h1).toContain('aria-label="Halfpine"');
    expect(h1).toContain('font-manrope-test');
    expect(h1).toContain('color:#2E4A3B');
    expect(h1).toMatch(/<span style="font-weight:800">half<\/span><span style="font-weight:400">pine<\/span>/);
    expect(blocks(ComingSoonPage)[1]).toBe('halfpine');
  });

  it('the restyle maps exactly one pre-R3 block, which really changed', () => {
    for (const [from, to] of Object.entries(RESTYLED.comingSoon ?? {})) {
      expect(pre.comingSoon).toContain(from);
      expect(blocks(ComingSoonPage)).not.toContain(from);
      expect(blocks(ComingSoonPage)).toContain(to);
      expect(to.toLowerCase()).toBe(from.toLowerCase());
    }
    expect(Object.keys(RESTYLED)).toEqual(['comingSoon']);
    expect(Object.keys(RESTYLED.comingSoon ?? {})).toHaveLength(1);
  });
});
