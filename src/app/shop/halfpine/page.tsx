import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Link from 'next/link';

import {
  HALFPINE_PAYMENT_URL,
  HALFPINE_PRICE_USD,
  HALFPINE_PRODUCT_NAME,
  HALFPINE_VERSION,
} from './halfpine-config';
import { HALFPINE_DEMO, HALFPINE_SCREENSHOTS, HalfpineMedia } from './halfpine-media';

// Halfpine product page (plan HALFPINE-PRODUCT-BUILD-PLAN-2026-12-18 §3, Marcus PASS + ADDENDUM-1).
// It replaces the coming-soon page at the same URL, so existing pin links keep working.
//
// DRAFT. Merging this page IS publication and needs Niko's launch go, after the activation script
// has made the product and the payment link active (§3.5). Until then the link answers with a
// redirect, not a checkout.
//
// Legal lines (the list under the price, and the seller line): every sentence is approved R3 text,
// word for word (HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20, sha256 69748a7f…dc282, approved by Niko
// 2026-12-20): §6's two quoted lines and sentences from the R3 Terms (§2) and Refund Policy (§3).
// halfpine-page.test.ts pins each one to its R3 source. One approved deviation: the EU line drops
// R3's "also" (option A; Niko, auto mode off, 2026-12-21 08:21:24Z,
// evidence/halfpine-product-page-37-2026-12-21/NIKO-WORDING-APPROVAL-2026-12-21.md). Do not edit them
// here: any wording change needs Niko's approval with auto mode off.
//
// Guardrails (legal read + M-1): no "save", "free", debt, credit or "get out of" claims; no outcome
// claims; no reviews or testimonials; no reference price; no ®. Still deliberately absent: email
// capture, pixels or third-party scripts, a cookie banner.

// The product name comes from the reviewed config, so the page cannot drift from checkout.
const TITLE = `${HALFPINE_PRODUCT_NAME}: a budget workbook for irregular income`;
const DESCRIPTION = `Halfpine is a budget workbook for irregular income, for Google Sheets and Excel. $${HALFPINE_PRICE_USD}. Sold by Terra Pay X, Inc.`;
const URL = 'https://terrapayx.com/shop/halfpine/';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: 'Halfpine' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

// Halfpine's own palette, the 12-20 brand (Paper, White, Ink, Muted, Pine, Mist), as on the
// coming-soon page since #40 (design review W1). Separate from the Terra Pay X navy.
// Contrast on PAPER: PINE 8.93:1, INK 14.64:1, MUTED 5.47:1; on CARD (white) MUTED 5.96:1;
// PAPER on PINE (the buy button) 8.93:1 (WCAG AA body text: 4.5:1).
const PAPER = '#F7F5F0';
const CARD = '#FFFFFF';
const INK = '#1E2320';
const MUTED = '#5C665F';
const PINE = '#2E4A3B';
const RULE = '#E3EAE1';

// The Halfpine wordmark: lowercase, "half" at 800 and "pine" at 400. Manrope is loaded here only and
// self-hosted by next/font; the body stays Inter from the root layout.
const wordmark = Manrope({ subsets: ['latin'], weight: ['400', '800'], display: 'swap' });

const PRICE = `$${HALFPINE_PRICE_USD}`;

// What the released workbook (1.0.0) actually contains: one line per tab, from its Start Here tab.
const tabs: Array<{ name: string; does: string }> = [
  { name: 'Setup', does: 'Your income sources, regular bills (due day and amount) and the categories you plan for.' },
  { name: 'Income', does: 'Log each payment when it arrives. Every month goes in the same list.' },
  { name: 'Spending', does: 'Log each purchase with a category picked from a dropdown.' },
  { name: 'Bills', does: 'Mark each bill paid. Unpaid bills are highlighted.' },
  { name: 'Month', does: 'Pick a month: received, planned, left to plan, spent, bills due and paid.' },
  { name: 'Year', does: 'Pick a year: income received by month, as a table and a chart.' },
];

// Focus: an explicit 2px Pine ring (8.93:1 on Paper, 9.73:1 on White), not the browser default.
const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E4A3B]';
const linkClass = `-my-3.5 inline-block py-3.5 underline underline-offset-4 ${focusRing}`;

function BuyButton() {
  return (
    <a
      href={HALFPINE_PAYMENT_URL}
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-base font-semibold ${focusRing}`}
      style={{ backgroundColor: PINE, color: PAPER }}
      data-observe-surface="commerce-cta"
      data-observe-product="halfpine"
    >
      Buy Halfpine for {PRICE}
    </a>
  );
}

function Dot() {
  return (
    <span
      aria-hidden="true"
      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full"
      style={{ backgroundColor: PINE }}
    />
  );
}

export default function HalfpinePage() {
  return (
    <main
      style={{ backgroundColor: PAPER, color: INK }}
      className="min-h-screen"
      data-observe-surface="product"
      data-observe-product="halfpine"
    >
      <div className="mx-auto max-w-xl px-5 pb-20 pt-14 sm:pt-20">
        <h1
          aria-label="Halfpine"
          className={`${wordmark.className} text-5xl lowercase tracking-[-0.02em] sm:text-6xl`}
          style={{ color: PINE }}
        >
          <span style={{ fontWeight: 800 }}>half</span>
          <span style={{ fontWeight: 400 }}>pine</span>
        </h1>
        <p className="mt-4 text-balance text-xl leading-snug sm:text-2xl">
          A budget workbook for irregular income.
        </p>
        <p className="mt-4 text-base leading-relaxed" style={{ color: MUTED }}>
          For when your income arrives in uneven amounts at uneven times. Log money as it comes in
          and goes out, then see each month and the whole year from your own numbers.
        </p>

        <section
          aria-labelledby="buy"
          className="mt-10 rounded-2xl border p-6"
          style={{ backgroundColor: CARD, borderColor: RULE }}
        >
          {/* The product's name as the buyer will see it at checkout, above the price. */}
          <h2 id="buy" className="text-base font-semibold leading-snug">
            {HALFPINE_PRODUCT_NAME}
          </h2>
          <p className={`${wordmark.className} mt-2 text-5xl font-extrabold tracking-[-0.02em]`}>{PRICE}</p>
          <p className="mt-2 text-base leading-relaxed">
            One-time purchase. Version {HALFPINE_VERSION}, delivered by email: the Excel file
            attached, plus a link to make your own Google Sheets copy.
          </p>
          <div className="mt-5">
            <BuyButton />
          </div>
          {/* Approved R3 text, word for word: see the header note and halfpine-page.test.ts. */}
          <ul
            className="-mx-6 -mb-6 mt-6 space-y-3 rounded-b-2xl px-6 pb-6 pt-5 text-sm leading-relaxed"
            style={{ backgroundColor: PAPER, color: MUTED }}
          >
            <li>Sold by Terra Pay X, Inc. Halfpine is a brand of Terra Pay X, Inc.</li>
            <li>Made for Google Sheets and Microsoft Excel. Not Apple Numbers.</li>
            <li>
              Thirty days, no questions asked, for anyone acting in good faith. Refunds are governed by
              the{' '}
              <Link href="/refunds/" className={linkClass} style={{ color: PINE }}>
                Refund Policy
              </Link>
              .
            </li>
            <li>
              You get a non-exclusive, non-transferable licence for you and the people in your
              household to use the workbook for your own budgeting, including tracking your own
              freelance or self-employment income, for as long as you like. You may not use it to
              provide a service to paying clients. See our{' '}
              <Link href="/terms/" className={linkClass} style={{ color: PINE }}>
                Terms
              </Link>
              .
            </li>
            <li>
              Our products are not available to consumers in the European Union, the United Kingdom,
              Monaco or the Isle of Man.
            </li>
            <li>You must be at least 18 to buy.</li>
            <li>
              The Halfpine workbook is not advice. It is a tool for recording and totalling the figures
              you enter. It is not financial, tax, accounting, investment or legal advice, and we are
              not your financial adviser.
            </li>
          </ul>
        </section>

        <section aria-labelledby="inside" className="mt-12">
          <h2 id="inside" className="text-lg font-semibold">
            What&apos;s inside
          </h2>
          <ul className="mt-4 space-y-4 text-base leading-relaxed">
            {tabs.map((t) => (
              <li key={t.name} className="flex gap-3">
                <Dot />
                <span>
                  <span className="font-semibold">{t.name}.</span> {t.does}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-relaxed" style={{ color: MUTED }}>
            It opens with three months of fictional example data so you can see it working. One
            switch on the Setup tab hides the examples from every total.
          </p>
        </section>

        <section
          aria-labelledby="how"
          className="mt-12 rounded-2xl border p-6"
          style={{ backgroundColor: CARD, borderColor: RULE }}
        >
          <h2 id="how" className="text-lg font-semibold">
            How you get it
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed">
            <li>Pay on the Terra Pay X checkout page.</li>
            <li>
              An email arrives with the workbook attached as an Excel file, and a &ldquo;Make a
              copy&rdquo; link for Google Sheets (you need to be signed in to Google).
            </li>
            <li>The attached file is the original. If you lose it, reply to the email and we&apos;ll send it again.</li>
          </ol>
          <div className="mt-6">
            <BuyButton />
          </div>
        </section>

        <HalfpineMedia
          screenshots={HALFPINE_SCREENSHOTS}
          demo={HALFPINE_DEMO}
          ruleColor={RULE}
          mutedColor={MUTED}
          after={<BuyButton />}
        />
      </div>
    </main>
  );
}
