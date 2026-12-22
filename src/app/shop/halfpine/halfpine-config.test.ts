import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HALFPINE_PAYMENT_SLUG,
  HALFPINE_PAYMENT_URL,
  HALFPINE_PRICE_USD,
  HALFPINE_PRODUCT_NAME,
  HALFPINE_VERSION,
} from './halfpine-config';

describe('Halfpine product config (reviewed values)', () => {
  it('pins the approved product name (the checkout, receipt, email and Terms name)', () => {
    expect(HALFPINE_PRODUCT_NAME).toBe('Halfpine Irregular Income Budget');
  });

  it('pins the reviewed slug, price and version', () => {
    expect(HALFPINE_PAYMENT_SLUG).toBe('pay_1C0MHqFXOd');
    expect(HALFPINE_PRICE_USD).toBe(9);
    expect(HALFPINE_VERSION).toBe('1.0.0');
  });

  it('the buy link is exactly the Terra Pay X payment page for that slug', () => {
    expect(HALFPINE_PAYMENT_URL).toBe('https://pay.terrapayx.com/pay/pay_1C0MHqFXOd');
    const u = new URL(HALFPINE_PAYMENT_URL);
    expect(u.protocol).toBe('https:');
    expect(u.host).toBe('pay.terrapayx.com');
    expect(u.search).toBe('');
    expect(u.hash).toBe('');
  });

  it('the product page buys through this config only (no other payment URL in the page)', () => {
    const page = readFileSync(join(__dirname, 'page.tsx'), 'utf8');
    expect(page).toContain("from './halfpine-config'");
    expect(page).toContain('href={HALFPINE_PAYMENT_URL}');
    expect(page).not.toContain('pay.terrapayx.com');
  });
});
