// Refund Policy.
//
// A separate page rather than a section inside /terms, deliberately: payment
// providers and reviewers look for a findable refund policy, and "it's in
// clause 9 of the terms" fails that test.
//
// THE POLICY BELOW IS A BUSINESS DECISION, not a legal necessity. 30 days,
// no questions asked, is the recommended default and the reasoning is stated on
// the page. The Founder can tighten it; the drafting note is that a stingy
// refund policy on a USD 299 digital product tends to cost more in chargebacks
// and support time than it saves, and a chargeback is worse than a refund
// because it carries a fee and counts against the Stripe account.
//
// EU/UK/Monaco/Isle of Man: since LC-1 (Niko, 2026-12-05) we do not sell to consumers
// there (enforced at checkout), so the consumer withdrawal right no longer applies to any
// order; see the "If you are in the EU, the UK, Monaco or the Isle of Man" section
// (final wording R4, approved by Niko 2026-12-06).
//
// Halfpine wording: HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20 §3 (sha256 69748a7f…dc282),
// approved by Niko 2026-12-20. Kit passages stay word for word except where R3 says otherwise.

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { LegalNote, LegalSection } from '../../components/LegalPage';
import { R3_PUBLICATION_DATE } from '../legal-dates';

export const metadata: Metadata = {
  title: 'Refund Policy — Terra Pay X',
  description:
    'Thirty days, no questions asked, subject to our abuse policy. How to request a refund from Terra Pay X.',
};

const accent = '#38BDF8';
const strong = '#E2EBF8';

export default function RefundsPage(): React.JSX.Element {
  return (
    <LegalPage
      title="Refund Policy"
      updated={R3_PUBLICATION_DATE}
      intro="Thirty days, no questions asked, for anyone acting in good faith. If a product is not what you needed, email us and we refund you."
    >
      <LegalSection heading="The policy">
        <p>
          If you bought the AI Engineering System Starter Kit (USD 299) and it is not what you
          needed, email{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: accent }}>
            labs@terrapayx.com
          </a>{' '}
          within <strong style={{ color: strong }}>30 days</strong> of purchase and we will refund
          you in full. If you bought the Halfpine Irregular Income Budget (USD 9), reply to your
          delivery email or write to{' '}
          <a href="mailto:orders@terrapayx.com" style={{ color: accent }}>
            orders@terrapayx.com
          </a>{' '}
          within <strong style={{ color: strong }}>30 days</strong> of purchase, and we will refund
          you in full.
        </p>
        <p>
          You do not need to explain why. You do not need to prove you did not use it. We will not
          ask you to justify it.
        </p>
        <p>
          The one exception is the abuse case set out at the bottom of this page. We would rather
          state it here, next to the promise, than let you find it after you have relied on the
          promise.
        </p>
        <p>
          If we refund a Halfpine purchase, your licence to the workbook ends. Please stop using it
          and delete your copies, including any Google Sheets copy.
        </p>
        <p>Halfpine is a brand of Terra Pay X, Inc., the seller.</p>
        <LegalNote>
          We know a digital product cannot be handed back, and we are not pretending otherwise. The
          policy is generous because we would rather refund someone who is disappointed than keep
          money from someone who feels stuck with it. If a product is not worth its price to you, we
          would rather know.
        </LegalNote>
      </LegalSection>

      <LegalSection heading="How to ask">
        <p>
          Email{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: accent }}>
            labs@terrapayx.com
          </a>{' '}
          (Starter Kit) or{' '}
          <a href="mailto:orders@terrapayx.com" style={{ color: accent }}>
            orders@terrapayx.com
          </a>{' '}
          (Halfpine) from the address you used at checkout, or tell us what that address was. Say you want a
          refund. That is the whole process.
        </p>
        <p>
          We process refunds to the original payment method through Stripe. Your bank typically
          takes a further five to ten business days to show it.
        </p>
      </LegalSection>

      <LegalSection heading="Halfpine files">
        <p>
          If the Halfpine file or Google Sheets link doesn&apos;t work, tell us and we will fix it or
          send it again. If you find an error in the workbook, we will send a corrected file, or
          refund you if we cannot fix it. This has no time limit. If you can only use Apple Numbers,
          which Halfpine does not support, you can have a refund within the 30 days like anyone
          else.
        </p>
      </LegalSection>

      <LegalSection heading="If we cannot deliver">
        <p>
          If we fail to deliver a product to you at all, you get a full refund regardless of how much
          time has passed. That is not a concession — you paid for something you did not receive.
        </p>
      </LegalSection>

      <LegalSection heading="If you are in the EU, the UK, Monaco or the Isle of Man">
        <p>
          We do not sell our products to consumers there. Businesses there can buy with their VAT
          number, and have the same 30 days as everyone else. The Halfpine workbook is for personal
          budgeting: if you are budgeting your own money, including as a sole trader, you are a
          consumer, and it is not available to you there. If a business buys it there, the licence
          still covers only personal budgeting.
        </p>
        <p>
          If an order from one of those places has no matching VAT number, we do not send the
          product. For the Starter Kit, you can have the payment refunded in full, or buy again as a
          business with your VAT number (we then refund the first payment in full). For the Halfpine
          workbook, we refund the payment in full. See our{' '}
          <Link href="/terms" style={{ color: accent }}>
            Terms
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Please talk to us before a chargeback">
        <p>
          If something has gone wrong, email us first. A chargeback costs us a fee on top of the
          refund and takes months to resolve, and you will get your money back faster by asking us
          directly — we do not argue about refunds. This does not affect any right you have to
          dispute a charge with your card issuer.
        </p>
        <p>
          We reserve the right to decline refunds where there is clear evidence of abuse, such as
          repeated purchase-and-refund cycles or redistribution of a product in breach of the{' '}
          <Link href="/terms" style={{ color: accent }}>
            Terms of Service
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>The policy that applies to your order is the one published when you bought.</p>
      </LegalSection>
    </LegalPage>
  );
}
