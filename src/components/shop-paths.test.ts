import { describe, expect, it } from 'vitest';
import { isShopPath } from './shop-paths';

describe('isShopPath (Nav is hidden on consumer brand pages)', () => {
  it.each(['/shop/halfpine/', '/shop/halfpine', '/shop/other/page/'])('true for %s', (p) => {
    expect(isShopPath(p)).toBe(true);
  });

  it.each(['/', '/products/ai-engineering-starter-kit/', '/shopping/', '/terms/', '/shop'])(
    'false for %s',
    (p) => {
      expect(isShopPath(p)).toBe(false);
    },
  );

  it('false when there is no pathname', () => {
    expect(isShopPath(null)).toBe(false);
    expect(isShopPath(undefined)).toBe(false);
  });
});
