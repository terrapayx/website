import type { Metadata } from 'next';
import Link from 'next/link';

import { HALFPINE_PAYMENT_URL, HALFPINE_PRICE_USD, HALFPINE_VERSION } from './halfpine-config';

// Halfpine product page (plan HALFPINE-PRODUCT-BUILD-PLAN-2026-12-18 §3, Marcus PASS + ADDENDUM-1).
// It replaces the coming-soon page at the same URL, so existing pin links keep working.
//
// DRAFT. Merging this page IS publication and needs Niko's launch go, after the activation script
// has made the product and the payment link active (§3.5). Until then the link answers with a
// redirect, not a checkout.
//
// The lines marked LEGAL-PENDING meet R3 §6 (HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20, approved
// 2026-12-20) using the approved Terms and email phrasing; the page text itself still needs Niko's
// approval before publication.
//
// Guardrails (legal read + M-1): no "save", "free", debt, credit or "get out of" claims; no outcome
// claims; no reviews or testimonials; no reference price; no ®. Still deliberately absent: email
// capture, pixels or third-party scripts, a cookie banner.

const TITLE = 'Halfpine: a budget workbook for irregular income';
const DESCRIPTION = `Halfpine is a budget workbook for irregular income, for Google Sheets and Excel. $${HALFPINE_PRICE_USD}. Sold by Terra Pay X, Inc.`;
const URL = 'https://terrapayx.com/shop/halfpine/';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: 'Halfpine' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

// Halfpine's own palette (calm, paper and pine), separate from the Terra Pay X navy.
// Contrast on PAPER: INK 13.8:1, MUTED 7.4:1, PINE 7.0:1; PAPER on PINE (the button) 7.0:1.
const PAPER = '#F6F1E7';
const CARD = '#FFFDF8';
const INK = '#1C2620';
const MUTED = '#465049';
const PINE = '#2E5A44';
const RULE = '#DDD3C1';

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

const linkClass = '-my-3.5 inline-block py-3.5 underline underline-offset-4';

function BuyButton() {
  return (
    <a
      href={HALFPINE_PAYMENT_URL}
      className="inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-base font-semibold"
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
      <div className="mx-auto max-w-xl px-5 pb-16 pt-14 sm:pt-20">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Halfpine</h1>
        <p className="mt-4 text-xl leading-snug sm:text-2xl">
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
          <h2 id="buy" className="sr-only">
            Buy Halfpine
          </h2>
          <p className="text-4xl font-bold tracking-tight">{PRICE}</p>
          <p className="mt-2 text-base leading-relaxed">
            One-time purchase. Version {HALFPINE_VERSION}, delivered by email: the Excel file
            attached, plus a link to make your own Google Sheets copy.
          </p>
          <div className="mt-5">
            <BuyButton />
          </div>
          {/* LEGAL-PENDING: final wording for each line below comes from the approved legal text. */}
          <ul className="mt-6 space-y-2 border-t pt-4 text-sm leading-relaxed" style={{ borderColor: RULE, color: MUTED }}>
            <li>Made for Google Sheets and Microsoft Excel. Not Apple Numbers.</li>
            <li>
              Refund within 30 days of purchase, no reason needed. See the{' '}
              <Link href="/refunds/" className={linkClass} style={{ color: PINE }}>
                Refund Policy
              </Link>
              .
            </li>
            <li>
              For you and the people in your household, including your own freelance or
              self-employment income. Not for use with paying clients, and not for resale. See the{' '}
              <Link href="/terms/" className={linkClass} style={{ color: PINE }}>
                Terms
              </Link>
              .
            </li>
            <li>
              Not available to consumers in the European Union, the United Kingdom, Monaco or the Isle
              of Man.
            </li>
            <li>You must be at least 18 to buy.</li>
            <li>
              A spreadsheet for recording and totalling your own figures. It does not give financial,
              tax or legal advice.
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

        {/* LEGAL-PENDING: the seller line's final wording. */}
        <p className="mt-10 text-base leading-relaxed" style={{ color: MUTED }}>
          Sold by Terra Pay X, Inc. Halfpine is a brand of Terra Pay X, Inc. See our{' '}
          <Link href="/terms/" className={linkClass} style={{ color: PINE }}>
            Terms
          </Link>
          ,{' '}
          <Link href="/refunds/" className={linkClass} style={{ color: PINE }}>
            Refund Policy
          </Link>{' '}
          and{' '}
          <Link href="/privacy/" className={linkClass} style={{ color: PINE }}>
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
