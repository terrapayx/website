import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Link from 'next/link';

// Halfpine coming-soon page (M-1, plan HALFPINE-COMING-SOON-PLAN-2026-12-17, Marcus PASS).
//
// A pin landing page for a product that is not on sale yet. Deliberately absent: any sign-up form
// or email capture, any pixel or third-party script, a cookie banner, a price and a buy button.
// Wording is data-only: what the sheet does, never advice or an outcome ("save", "free", budgeting
// methods). There is no product surface marker either: no product exists yet, so a product-viewed
// event would be false. The landed event still records utm_content (observation/attribution.ts).
//
// The page sets its own title, description, openGraph AND twitter metadata, so nothing inherits
// the Terra Pay X platform lines from the root layout.

const TITLE = 'Halfpine: a budget workbook for irregular income (coming soon)';
const DESCRIPTION =
  'Halfpine is a budget workbook for irregular income, for Google Sheets and Excel. Coming soon. To be sold by Terra Pay X, Inc.';
const URL = 'https://terrapayx.com/shop/halfpine/';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: 'Halfpine' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

// Halfpine's own palette, the 12-20 brand (Paper, White, Ink, Muted, Pine, Mist), separate from the
// Terra Pay X navy (design review W1, 2026-12-21).
// Contrast on PAPER: PINE 8.93:1, INK 14.64:1, MUTED 5.47:1; on CARD (white) MUTED 5.96:1
// (WCAG AA body text: 4.5:1).
// The two legal links get vertical padding (py-3.5, cancelled by -my-3.5) so each tap target is
// about 47 px tall on a phone without changing the line's layout.
const PAPER = '#F7F5F0';
const CARD = '#FFFFFF';
const INK = '#1E2320';
const MUTED = '#5C665F';
const PINE = '#2E4A3B';
const RULE = '#E3EAE1';

// The Halfpine wordmark: lowercase, "half" at 800 and "pine" at 400. Manrope is loaded here only
// (next/font self-hosts it at build time: no request to a third-party font host); the body stays
// Inter from the root layout.
const wordmark = Manrope({ subsets: ['latin'], weight: ['400', '800'], display: 'swap' });

const willDo = [
  'Log income when it arrives and spending as it happens.',
  'See each month, and the whole year, at a glance.',
  'See what is left to plan for the month.',
];

export default function HalfpinePage() {
  return (
    <main style={{ backgroundColor: PAPER, color: INK }} className="min-h-screen">
      <div className="mx-auto max-w-xl px-5 pb-16 pt-14 sm:pt-20">
        <p className="text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: PINE }}>
          Coming soon
        </p>
        <h1
          aria-label="Halfpine"
          className={`${wordmark.className} mt-3 text-5xl lowercase tracking-[-0.02em] sm:text-6xl`}
          style={{ color: PINE }}
        >
          <span style={{ fontWeight: 800 }}>half</span>
          <span style={{ fontWeight: 400 }}>pine</span>
        </h1>
        <p className="mt-4 text-xl leading-snug sm:text-2xl">
          A budget workbook for irregular income.
        </p>

        <section
          aria-labelledby="what-it-will-do"
          className="mt-10 rounded-2xl border p-6"
          style={{ backgroundColor: CARD, borderColor: RULE }}
        >
          <h2 id="what-it-will-do" className="text-lg font-semibold">
            What it will do
          </h2>
          <ul className="mt-4 space-y-3 text-base leading-relaxed">
            {willDo.map((line) => (
              <li key={line} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: PINE }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t pt-4 text-base" style={{ borderColor: RULE }}>
            Made for Google Sheets and Microsoft Excel. Not Apple Numbers.
          </p>
        </section>

        <p className="mt-8 text-base leading-relaxed" style={{ color: MUTED }}>
          When it launches, Halfpine won&apos;t be available to consumers in the European Union, the
          United Kingdom, Monaco or the Isle of Man.
        </p>

        <p className="mt-6 text-base leading-relaxed" style={{ color: MUTED }}>
          Halfpine is a brand of Terra Pay X, Inc., which will sell it. See our{' '}
          <Link href="/terms/" className="-my-3.5 inline-block py-3.5 underline underline-offset-4" style={{ color: PINE }}>
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy/" className="-my-3.5 inline-block py-3.5 underline underline-offset-4" style={{ color: PINE }}>
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
