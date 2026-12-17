import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PINTEREST_DOMAIN_VERIFY, siteVerification } from './site-verification';

describe('site verification (Pinterest domain claim)', () => {
  it('carries exactly the Pinterest token and nothing else', () => {
    expect(PINTEREST_DOMAIN_VERIFY).toBe('6a9c3403b4873a79d3ea835914b27edc');
    expect(siteVerification).toEqual({ other: { 'p:domain_verify': PINTEREST_DOMAIN_VERIFY } });
  });

  it('the root layout wires it into metadata exactly once', () => {
    const layout = readFileSync(join(__dirname, 'layout.tsx'), 'utf8');
    expect(layout.match(/verification: siteVerification,/g)).toHaveLength(1);
  });
});
