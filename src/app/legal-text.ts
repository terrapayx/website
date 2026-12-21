// Test helper for the policy-page text tests (legal-text.test.ts). Not imported by any page.
//
// Turns server-rendered HTML into its visible text blocks: one entry per paragraph, list item,
// heading or note, with entities decoded, whitespace collapsed and typographic quotes and
// apostrophes folded to plain ones, so approved wording can be compared word for word.
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ldquo: '"',
  rdquo: '"',
  lsquo: "'",
  rsquo: "'",
  mdash: '—',
  hellip: '…',
};

export function fold(text: string): string {
  return text
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
      if (e.startsWith('#x') || e.startsWith('#X')) return String.fromCodePoint(parseInt(e.slice(2), 16));
      if (e.startsWith('#')) return String.fromCodePoint(parseInt(e.slice(1), 10));
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** Visible text blocks of a server-rendered page component. */
export function blocks(Page: ComponentType): string[] {
  const html = renderToStaticMarkup(createElement(Page));
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|li|h[1-6]|div|aside|section|header|footer|ul|ol)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .split('\n')
    .map(fold)
    .filter((b) => b.length > 0);
}

/** All visible text of a page as one folded string. */
export function allText(Page: ComponentType): string {
  return blocks(Page).join(' ');
}
