import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { L2_NOTE } from './l2-note';
import { SIX_TIERS, WORKED_EXAMPLE } from './tiers';

// The fixture holds the exact Guide lines from the starter-kit-v1.0.4 release (see its header).
const fixture = readFileSync(join(__dirname, 'guide-1.0.4-section3.fixture.md'), 'utf8')
  .split('\n')
  .filter((l) => !l.startsWith('<!--') && l.length > 0);
const rows = fixture
  .filter((l) => /^\| \*\*L[1-6]\*\* \|/.test(l))
  .map((l) => l.replace(/^\| /, '').replace(/ \|$/, '').split(' | '));
const page = readFileSync(join(__dirname, 'page.tsx'), 'utf8');

describe('/preview/ six tiers stay word for word from the 1.0.4 Guide §3', () => {
  it('the fixture has the table header and exactly six four-cell rows', () => {
    expect(fixture[0]).toBe('| Tier | Name | Definition | Examples |');
    expect(rows).toHaveLength(6);
    for (const r of rows) expect(r).toHaveLength(4);
  });

  it('SIX_TIERS equals the Guide rows, cell for cell', () => {
    expect(SIX_TIERS).toEqual(rows);
  });

  it('WORKED_EXAMPLE equals Guide worked example 6 without its list number', () => {
    const six = fixture.find((l) => l.startsWith('6. '));
    expect(six).toBeDefined();
    expect(WORKED_EXAMPLE).toBe((six as string).slice(3));
  });

  it('the intro still claims word-for-word, which the two tests above keep true', () => {
    expect(page).toContain('example, word for word from the Governance Guide (§3).');
  });
});

describe('/preview/ L2 note (20 December 2026)', () => {
  it('has the approved text', () => {
    expect(L2_NOTE).toBe(
      '**Note (20 December 2026):** in the L2 row, "runs in … CI" means test and build code that your CI runs. Changing the CI/CD workflow definitions themselves is L6, as the L6 row says. A change that touches both is classified at the highest tier it touches (Guide §3, "Multi-tier changes: highest tier wins"). We will clarify the Guide\'s wording in the next release.',
    );
  });

  it('renders once, after the table and the phone cards, outside both', () => {
    const cards = page.indexOf('<ol className="md:hidden');
    const tableEnd = page.indexOf('</table>');
    const note = page.indexOf('{renderInline(L2_NOTE)}');
    expect(page.split('{renderInline(L2_NOTE)}')).toHaveLength(2);
    expect(cards).toBeGreaterThan(-1);
    expect(note).toBeGreaterThan(tableEnd);
    expect(note).toBeGreaterThan(page.indexOf('</ol>'));
    expect(page.slice(tableEnd, note)).toContain('<aside');
  });

  it('cites a Guide §3 heading that exists in 1.0.4', () => {
    expect(fixture).toContain('### Multi-tier changes: highest tier wins');
    expect(L2_NOTE).toContain('(Guide §3, "Multi-tier changes: highest tier wins")');
  });
});
