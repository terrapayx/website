import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Source-level guardrails for the Halfpine product page (legal decisions 2026-12-20, draft R1 §6,
// plan §3). The page's JSX text is checked as source, so these hold before any render.
const page = readFileSync(join(__dirname, 'page.tsx'), 'utf8');
// Visible text only: drop comments so guardrail words in the header notes do not count.
const visible = page.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

describe('Halfpine product page', () => {
  it.each([
    'Works in Google Sheets and Microsoft Excel. Not Apple Numbers.',
    'Not available to consumers in the EU, the UK, Monaco or the Isle of Man.',
    'You must be 18 or older to buy.',
    'not financial advice',
    'Sold by Terra Pay X, Inc. Halfpine is a brand of Terra Pay X, Inc.',
    'href="/refunds/"',
    'href="/terms/"',
    'href="/privacy/"',
  ])('shows the required line: %s', (line) => {
    expect(visible).toContain(line);
  });

  it('marks the page and every buy button for observation', () => {
    expect(visible).toContain('data-observe-surface="product"');
    // One BuyButton component, used twice; main + BuyButton carry the product id.
    expect(visible.match(/data-observe-surface="commerce-cta"/g)).toHaveLength(1);
    expect(visible.match(/<BuyButton \/>/g)).toHaveLength(2);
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
    /review/i,
    /\bUS only\b/i,
  ])('never says %s', (re) => {
    expect(visible).not.toMatch(re);
  });

  it('shows one plain price from config, no reference price', () => {
    expect(visible).toContain('const PRICE = `$${HALFPINE_PRICE_USD}`;');
    expect(visible).not.toMatch(/\$\d/);
    expect(visible).not.toMatch(/line-through|<s>|<del>|was \$/i);
  });
});
