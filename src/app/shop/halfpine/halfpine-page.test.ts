import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { blocks, fold } from '../../legal-text';
import r3 from '../../r3-approved-text.fixture.json';
import { HALFPINE_PRODUCT_NAME } from './halfpine-config';
import { HALFPINE_DEMO, HALFPINE_SCREENSHOTS, HalfpineMedia } from './halfpine-media';
import HalfpinePage, { metadata } from './page';

// next/font/google is a build-time transform (Next's SWC plugin); under vitest the loader is a plain
// module with no font functions. The wordmark only needs a class name here.
vi.mock('next/font/google', () => ({
  Manrope: () => ({ className: 'font-manrope-test', style: { fontFamily: 'Manrope' } }),
}));

// Guardrails and legal lines for the Halfpine product page (R3: HALFPINE-LEGAL-WORDING-DRAFT-R3-
// 2026-12-20, sha256 69748a7f…dc282, approved by Niko 2026-12-20; plan §3).
const page = readFileSync(join(__dirname, 'page.tsx'), 'utf8');
// Visible source only: drop comments so guardrail words in the header notes do not count.
const visible = page.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const html = renderToStaticMarkup(createElement(HalfpinePage));
const rendered = blocks(HalfpinePage);

/** R3 §6 quotes these two lines itself; r3-approved-text.fixture.json holds §2–§5 only. */
const R3_SECTION_6 = [
  'Sold by Terra Pay X, Inc. Halfpine is a brand of Terra Pay X, Inc.',
  'Made for Google Sheets and Microsoft Excel. Not Apple Numbers.',
];
const R3_ALL = [...R3_SECTION_6, ...(['terms', 'refunds', 'privacy'] as const).flatMap((k) => r3[k])]
  .map(fold)
  .join('\n');

/**
 * The legal list under the price: each line is approved R3 sentences, word for word, with their
 * source. A line is ONLY these sentences: no word of its own.
 */
const LEGAL_LINES: Array<{
  r3: string;
  sentences: string[];
  /** A Niko-approved change from the exact R3 sentence (auto mode off), with its R3 original. */
  approvedDeviation?: { record: string; r3Original: string };
}> = [
  { r3: '§6', sentences: ['Sold by Terra Pay X, Inc. Halfpine is a brand of Terra Pay X, Inc.'] },
  { r3: '§6 (N4)', sentences: ['Made for Google Sheets and Microsoft Excel. Not Apple Numbers.'] },
  {
    r3: '§3 intro; §2 Ending things',
    sentences: [
      'Thirty days, no questions asked, for anyone acting in good faith.',
      'Refunds are governed by the Refund Policy.',
    ],
  },
  {
    r3: '§2 Halfpine licence (s1, s5); §3 F3',
    sentences: [
      'You get a non-exclusive, non-transferable licence for you and the people in your household to use the workbook for your own budgeting, including tracking your own freelance or self-employment income, for as long as you like.',
      'You may not use it to provide a service to paying clients.',
      'See our Terms.',
    ],
  },
  {
    r3: '§2 Who can buy, p1 (approved deviation, option A)',
    sentences: [
      'Our products are not available to consumers in the European Union, the United Kingdom, Monaco or the Isle of Man.',
    ],
    approvedDeviation: {
      // Niko, session ae, auto mode off, 2026-12-21T08:21:24Z: "approve #37 lines 1–7 with line 5
      // option A". R3 §2 with "also" removed; nothing else changes.
      record: 'evidence/halfpine-product-page-37-2026-12-21/NIKO-WORDING-APPROVAL-2026-12-21.md',
      r3Original:
        'Our products are also not available to consumers in the European Union, the United Kingdom, Monaco or the Isle of Man.',
    },
  },
  { r3: '§2 Who can buy, last', sentences: ['You must be at least 18 to buy.'] },
  {
    r3: '§2 What our products are not',
    sentences: [
      'The Halfpine workbook is not advice.',
      'It is a tool for recording and totalling the figures you enter.',
      'It is not financial, tax, accounting, investment or legal advice, and we are not your financial adviser.',
    ],
  },
];

describe('Halfpine product page: legal lines are approved R3 text, word for word', () => {
  it.each(
    LEGAL_LINES.filter((l) => !l.approvedDeviation).flatMap((l) => l.sentences.map((s) => [l.r3, s])),
  )('R3 %s contains: %s', (_source, sentence) => {
    expect(R3_ALL).toContain(fold(sentence));
  });

  it('exactly one approved deviation: the EU line is R3 §2 with only "also" removed (option A)', () => {
    const deviations = LEGAL_LINES.filter((l) => l.approvedDeviation);
    expect(deviations).toHaveLength(1);
    const [line] = deviations;
    const { r3Original, record } = line.approvedDeviation!;
    expect(record).toBe(
      'evidence/halfpine-product-page-37-2026-12-21/NIKO-WORDING-APPROVAL-2026-12-21.md',
    );
    expect(R3_ALL).toContain(fold(r3Original));
    expect(line.sentences).toEqual([r3Original.replace(' also not ', ' not ')]);
    expect(line.sentences[0]).not.toContain('also');
  });

  it('the list under the price is exactly these lines, in this order, and nothing else', () => {
    const list = html.match(/<ul class="-mx-6 -mb-6 mt-6 space-y-3[\s\S]*?<\/ul>/)?.[0] ?? '';
    const lines = list
      .split('</li>')
      .map((li) => fold(li.replace(/<[^>]+>/g, '')))
      .filter(Boolean);
    expect(lines).toEqual(LEGAL_LINES.map((l) => l.sentences.join(' ')));
  });

  it('the policy links go to the policy pages', () => {
    expect(html).toMatch(/<a [^>]*href="\/refunds\/?"[^>]*>Refund Policy<\/a>/);
    expect(html).toMatch(/<a [^>]*href="\/terms\/?"[^>]*>Terms<\/a>/);
  });

  it('no LEGAL-PENDING marker is left', () => {
    expect(page).not.toContain('LEGAL-PENDING');
  });
});

describe('Halfpine product page: guardrails', () => {
  it('marks the page and every buy button for observation', () => {
    expect(visible).toContain('data-observe-surface="product"');
    // One BuyButton component, used three times (price card, How you get it, after the media);
    // main + BuyButton carry the product id.
    expect(visible.match(/data-observe-surface="commerce-cta"/g)).toHaveLength(1);
    expect(visible.match(/<BuyButton \/>/g)).toHaveLength(3);
    expect(html.match(/data-observe-surface="commerce-cta"/g)).toHaveLength(3);
    expect(visible.match(/data-observe-product="halfpine"/g)).toHaveLength(2);
  });

  it.each([
    /\bsave\b/i,
    /\bsaving/i,
    /\bfree\b/i,
    /\bdebt/i,
    /\bcredit/i,
    /get out of/i,
    /®/,
    /testimonial/i,
    /\breviews?\b/i,
    /\bUS only\b/i,
  ])('never says %s', (re) => {
    expect(rendered.join(' ')).not.toMatch(re);
  });

  it('shows one plain price from config, no reference price', () => {
    expect(visible).toContain('const PRICE = `$${HALFPINE_PRICE_USD}`;');
    expect(visible).not.toMatch(/\$\d/);
    expect(visible).not.toMatch(/line-through|<s>|<del>|was \$/i);
    expect(rendered).toContain('$9');
  });

  it('has no form, email capture or third-party script', () => {
    expect(html).not.toMatch(/<form|<input|<script/i);
  });
});

describe('Halfpine product page: the approved product name (launch follow-up 1)', () => {
  const NAME = 'Halfpine Irregular Income Budget';

  it('the buy box is headed, visibly, by the product name, above the price', () => {
    const buy = html.match(/<section aria-labelledby="buy"[\s\S]*?<\/section>/)?.[0] ?? '';
    const h2 = buy.match(/<h2 id="buy"[^>]*>([\s\S]*?)<\/h2>/);
    expect(h2?.[1]).toBe(NAME);
    expect(h2?.[0]).not.toContain('sr-only');
    expect(buy.indexOf(NAME)).toBeLessThan(buy.indexOf('$9'));
    expect(rendered).toContain(NAME);
  });

  it('the page title and the og/twitter titles carry the name', () => {
    const title = `${NAME}: a budget workbook for irregular income`;
    expect(metadata.title).toBe(title);
    expect(metadata.openGraph?.title).toBe(title);
    expect(metadata.twitter?.title).toBe(title);
  });

  it('the name comes from the config only (no copy of it in the page source)', () => {
    expect(HALFPINE_PRODUCT_NAME).toBe(NAME);
    expect(page).toContain('HALFPINE_PRODUCT_NAME');
    expect(page).not.toContain('Irregular Income Budget');
  });
});

describe('Halfpine product page: the 12-20 brand (as #40)', () => {
  it('uses the six brand colours and none of the old palette', () => {
    for (const c of ['#F7F5F0', '#FFFFFF', '#1E2320', '#5C665F', '#2E4A3B', '#E3EAE1']) {
      expect(page).toContain(`'${c}'`);
    }
    for (const old of ['#F6F1E7', '#FFFDF8', '#1C2620', '#465049', '#2E5A44', '#DDD3C1']) {
      expect(page).not.toContain(old);
    }
  });

  it('the h1 is the wordmark named "Halfpine": "half" at 800 and "pine" at 400, in Pine', () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    const h1 = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';
    expect(h1).toContain('aria-label="Halfpine"');
    expect(h1).toContain('font-manrope-test');
    expect(h1).toContain('color:#2E4A3B');
    expect(h1).toMatch(
      /<span style="font-weight:800">half<\/span><span style="font-weight:400">pine<\/span>/,
    );
  });
});

describe('Halfpine product page: media (plan §3.2)', () => {
  const props = { ruleColor: '#E3EAE1', mutedColor: '#5C665F' };

  it('four screenshots of the released workbook, each with real alt text and an "Example data." caption', () => {
    // UX test 2026-12-21: Spending and Setup dropped (unreadable at phone width); Month, Income,
    // Bills and the Year chart stay, each opening full size on tap.
    expect(HALFPINE_SCREENSHOTS.map((s) => s.src)).toEqual([
      '/shop/halfpine/05-month.webp',
      '/shop/halfpine/02-income.webp',
      '/shop/halfpine/04-bills.webp',
      '/shop/halfpine/06-year-chart.webp',
    ]);
    for (const s of HALFPINE_SCREENSHOTS) {
      expect(s.alt.trim().length, s.src).toBeGreaterThan(40);
      expect(s.alt, s.src).toContain('example data');
      expect(s.caption, s.src).toMatch(/Example data\.$/);
      expect(s.src, s.src).toMatch(/^\/shop\/halfpine\/0[1-6]-[a-z-]+\.webp$/);
    }
    // ae: the full Year tab is not used (clipped label, averages over empty months); the chart is.
    expect(HALFPINE_SCREENSHOTS.map((s) => s.src)).toContain('/shop/halfpine/06-year-chart.webp');
    expect(HALFPINE_SCREENSHOTS.some((s) => /year\.webp$/.test(s.src))).toBe(false);
  });

  it('every screenshot file exists in public/ with the declared size (lossless WebP, no layout shift)', () => {
    for (const s of HALFPINE_SCREENSHOTS) {
      const buf = readFileSync(join(__dirname, '..', '..', '..', '..', 'public', s.src));
      expect(buf.toString('ascii', 0, 4) + buf.toString('ascii', 8, 16), s.src).toBe('RIFFWEBPVP8L');
      // VP8L header: 14-bit width-1 and height-1 after the 0x2f signature byte.
      const bits = buf.readUInt32LE(21);
      expect([(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1], s.src).toEqual([s.width, s.height]);
    }
  });

  it('the page renders them lazily, sized, with alt text; the demo slot stays empty until ae supplies it', () => {
    expect(HALFPINE_DEMO).toBeNull();
    expect(html).not.toMatch(/<video/);
    expect(html).toContain('See it working');
    const imgs = html.match(/<img [^>]*>/g) ?? [];
    expect(imgs).toHaveLength(4);
    for (const s of HALFPINE_SCREENSHOTS) {
      // Each image is wrapped in a link that opens the full-size file.
      expect(html).toMatch(new RegExp(`<a href="${s.src}"[^>]*aria-label="Open the full-size image: [^"]+"[^>]*><img `));
    }
    // The media comes after "How you get it" and its buy button, so it never pushes the buy section
    // down; the section then ends on a buy button (finish review 2026-12-21).
    const how = html.indexOf('How you get it');
    const media = html.indexOf('See it working');
    expect(media).toBeGreaterThan(how);
    expect(html.indexOf('Buy Halfpine for', how)).toBeLessThan(media);
    expect(html.lastIndexOf('Buy Halfpine for')).toBeGreaterThan(html.lastIndexOf('<img '));
    for (const img of imgs) {
      expect(img).toMatch(/alt="[^"]{40,}"/);
      expect(img).toMatch(/width="\d+"/);
      expect(img).toMatch(/height="\d+"/);
      expect(img).toContain('loading="lazy"');
    }
  });

  it('when filled, renders sized images with alt text and a described, silent demo', () => {
    const out = renderToStaticMarkup(
      createElement(HalfpineMedia, {
        ...props,
        screenshots: [
          { src: '/shop/halfpine/month.png', width: 1200, height: 800, alt: 'The Month tab', caption: 'Month' },
        ],
        demo: {
          src: '/shop/halfpine/demo.mp4',
          poster: '/shop/halfpine/demo-poster.png',
          width: 1280,
          height: 720,
          description: 'Logging a payment, then the Month tab.',
        },
      }),
    );
    expect(out).toContain('See it working');
    expect(out).toMatch(/<img [^>]*alt="The Month tab"/);
    expect(out).toMatch(/<img [^>]*width="1200"[^>]*height="800"/);
    expect(out).toMatch(/<video [^>]*controls/);
    expect(out).toMatch(/<video [^>]*aria-label="Halfpine demo video"/);
    expect(out).toMatch(/<video [^>]*aria-describedby="demo-description"/);
    expect(out).toContain('id="demo-description"');
    expect(out).not.toMatch(/autoplay/i);
  });
});
