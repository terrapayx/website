import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import tailwindConfig from '../../tailwind.config';

// Fonts are self-hosted by next/font (layout.tsx: Inter as --font-inter; the Halfpine page: Manrope).
// No page may load a font from a third-party host: that would be a request to Google on every page
// view, which the Privacy Policy does not describe (investigation 2026-12-21, option A).

const ROOT = join(__dirname, '..', '..');
const FONT_HOSTS = /fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.bunny\.net/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(css|tsx?|mjs|js)$/.test(name) && !name.endsWith('.test.ts') ? [path] : [];
  });
}

describe('fonts are self-hosted', () => {
  const files = [...sourceFiles(join(ROOT, 'src')), join(ROOT, 'tailwind.config.ts')];

  it('no source file names a third-party font host', () => {
    expect(files.length).toBeGreaterThan(10);
    const offenders = files.filter((f) => FONT_HOSTS.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('no stylesheet @imports a remote URL', () => {
    const offenders = files
      .filter((f) => f.endsWith('.css'))
      .filter((f) => /@import\s+(url\()?\s*['"]?https?:/i.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('body text and Tailwind sans use the next/font Inter variable', () => {
    const css = readFileSync(join(ROOT, 'src', 'app', 'globals.css'), 'utf8');
    expect(css).toMatch(/font-family:\s*var\(--font-inter\)/);
    const sans = (tailwindConfig.theme?.extend?.fontFamily as Record<string, string[]>).sans;
    expect(sans[0]).toBe('var(--font-inter)');
    const layout = readFileSync(join(ROOT, 'src', 'app', 'layout.tsx'), 'utf8');
    expect(layout).toContain("variable: '--font-inter'");
    expect(layout).toContain('className={inter.variable}');
  });
});
