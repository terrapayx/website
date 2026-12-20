// Terms of Service: ARCHIVED copy of the text published 18 December 2026 (R3 §2 "Changes":
// keep a dated copy for earlier kit buyers). Visible text unchanged from website main b223a043;
// only the import path (one directory deeper) and the robots/canonical metadata differ. Do not edit.
//
// Scope note: Terra Pay X currently sells exactly one thing — the AI Engineering
// System Starter Kit, a documentation package, one-time payment, delivered by
// email. These terms describe that and nothing else. They deliberately do not
// cover subscriptions, SaaS access, or professional services, because we do not
// sell those through this site today. Terms that describe products we do not
// have would be the same class of untruth as a form that fakes a submission.
//
// DELIVERY TIMING is deliberately not promised in hours or days. FRPE-RI-1
// established that the site must not assert a timeframe it has no evidence for;
// a single prior settlement is not a service level. If a commitment is wanted,
// it is a Founder decision to make and then state — not something to infer.
//
// PLACEHOLDERS the Founder must complete before publishing are marked TODO.

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { LegalNote, LegalSection } from '../../../components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Service — Terra Pay X',
  description:
    'The terms on which Terra Pay X sells the AI Engineering System Starter Kit: what you get, what you may do with it, and what we promise.',
  alternates: { canonical: 'https://terrapayx.com/terms/2026-12-18/' },
  robots: { index: false, follow: true },
};

const accent = '#38BDF8';
const strong = '#E2EBF8';

export default function TermsArchive20261218Page(): React.JSX.Element {
  return (
    <LegalPage
      title="Terms of Service"
      updated="18 December 2026"
      intro="These terms govern the purchase and use of products sold on this site. They are short because we sell one thing."
    >
      <LegalSection heading="Who you are contracting with">
        {/* Delaware Certificate of Incorporation, filed 22 June 2026, file number
            10670163. Registered office is the registered agent's address
            (Legalinc Corporate Services Inc.); the Sole Incorporator address on
            the certificate is a private residence and is not published.
            One paragraph since R4 (W-T3, Niko 2026-12-06). */}
        <p>
          Terra Pay X, Inc., a Delaware corporation (file number 10670163). Registered office
          (through our registered agent): 131 Continental Dr, Suite 305, Newark, DE 19713, United
          States. Reachable at{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: accent }}>
            labs@terrapayx.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="What we sell">
        <p>
          One product: the{' '}
          <Link href="/products/ai-engineering-starter-kit" style={{ color: accent }}>
            AI Engineering System Starter Kit
          </Link>{' '}
          — a documentation package, sold for a one-time payment of USD 299.
        </p>
        <p>
          &ldquo;Lifetime access to v1.0&rdquo; means exactly what it says: you receive the current
          release of version 1.0 of the kit and its templates (the exact version is shown in the
          kit&apos;s README), and you keep them indefinitely. It is{' '}
          <strong style={{ color: strong }}>not</strong> a subscription, and it does not entitle you
          to future major versions, to support, or to consulting time. If we release a v2.0 we may
          offer it separately.
        </p>
        {/* Kit 1.1 (legal-advisor read A2, 2026-12-18; Niko chose "refund you on request"): the kit
            page and /changes/ say 1.1 will be emailed to earlier buyers, so the Terms say the same. */}
        <p>
          Version 1.1 of the kit is planned. We intend to email it, at no extra charge, to buyers of
          version 1.0.x whose orders have not been refunded or disputed. We have not set a release
          date. It is licensed under these terms. If we decide not to release it, we will tell you on
          this site and refund you on request.
        </p>
      </LegalSection>

      {/* LC-1 TAX-1/2 (Niko, 2026-12-05): EU/UK consumers are excluded; EU/UK businesses buy
          with a VAT number. Enforced at checkout (merchant-platform #124): the pay page asks
          the country, and in these places individual or business; a held order is not
          delivered. Wording approved by Niko 2026-12-05 (D4). R4 (Niko 2026-12-06, after legal
          review 2): the sanctions sentences, the consumer definition and business confirmation,
          and the hold in "Payment". */}
      <LegalSection heading="Who can buy">
        <p>
          You can buy the kit from most countries. We cannot sell to anyone in a country or region
          under comprehensive United States sanctions, or to anyone on a United States sanctions
          list. By buying, you confirm that you are not one of these. If an order turns out to be
          one, we may cancel it and refund it where the law allows. The kit is also{' '}
          <strong style={{ color: strong }}>
            not available to consumers in the European Union, the United Kingdom, Monaco or the
            Isle of Man
          </strong>
          . Businesses there can buy it, but must give their VAT number at checkout. We then sell
          to them without charging VAT, and the business accounts for VAT itself under the reverse
          charge.
        </p>
        <p>
          At checkout we ask for your country, and in those places whether you are buying as an
          individual or as a business. Please answer accurately.
        </p>
        <p>
          A consumer is an individual buying for purposes wholly or mainly outside any trade,
          business or profession. If you buy for your trade, business or profession, including as a
          sole trader, choose &ldquo;A business&rdquo;. By doing so you confirm that you are buying
          for your business and that the VAT number you give is yours or your employer&apos;s. If we
          find that a buyer in those places is a consumer, we may cancel the order and refund it in
          full.
        </p>
        <p>
          If we receive an order from one of those places without a matching VAT number, we will
          not send the kit. We will email you, and you can either buy again as a business with your
          VAT number (we then refund the first payment in full) or have your payment refunded in
          full.
        </p>
      </LegalSection>

      <LegalSection heading="Payment">
        {/* The earlier wording said tax "may apply where you are; you are
            responsible for that". A legal review flagged that as likely
            unenforceable: for B2C sales of digital content into the EU and UK the
            obligation sits with the seller from the first sale, with no
            registration threshold, and cannot be shifted to the consumer by
            contract.
            Since LC-1 (Niko, 2026-12-05) EU/UK consumers are excluded (see "Who
            can buy"; enforced at checkout, merchant-platform #124), and EU/UK
            business sales carry no VAT: they are reverse-charged, the business
            accounting for VAT itself. checkout.service.ts still sets no
            `automatic_tax` and no tax is added at checkout anywhere, which this
            paragraph now states. */}
        <p>
          Payments are processed by Stripe. Prices are shown in US dollars and are exclusive of any
          applicable tax. We do not add tax at checkout. Business buyers in the EU, UK, Monaco and the
          Isle of Man account for VAT themselves under the reverse charge. Your order is accepted
          when payment is confirmed, unless we hold it under &ldquo;Who can buy&rdquo;.
        </p>
      </LegalSection>

      <LegalSection heading="Delivery">
        <p>
          The kit is delivered automatically by email, as a zip attachment, to the address you
          provide at checkout, once your payment is verified. The email comes from
          labs@terrapayx.com and quotes your payment reference.
        </p>
        <LegalNote>
          If it has not arrived, check your spam folder, then email{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: accent }}>
            labs@terrapayx.com
          </a>
          . A person will check the order and send it again.
        </LegalNote>
        <p>
          If we cannot deliver at all, you get a full refund. See the{' '}
          <Link href="/refunds" style={{ color: accent }}>
            Refund Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="What you may and may not do with it">
        <p>
          You get a perpetual, non-exclusive, non-transferable licence to use the kit{' '}
          <strong style={{ color: strong }}>
            for yourself and inside the organisation that paid for it
          </strong>
          , including on client work you perform.
        </p>
        <p>You may not:</p>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>resell, sublicense, or redistribute the kit or its templates as a product</li>
          <li>publish it publicly, in whole or in substantial part</li>
          <li>
            use it to train or fine-tune a machine learning model intended for distribution to
            others
          </li>
        </ul>
        <p>
          We retain all intellectual property in the kit. Nothing here transfers ownership. Work
          product you create using the templates is yours.
        </p>
      </LegalSection>

      <LegalSection heading="What the kit is not">
        <p>
          The kit is documentation and templates describing engineering governance practice. It is{' '}
          <strong style={{ color: strong }}>
            not legal, financial, regulatory, or compliance advice
          </strong>
          , and buying it does not make your systems compliant with anything. Decisions you make
          using it remain yours.
        </p>
        <p>
          It is provided &ldquo;as is&rdquo;. We do not warrant that it is free of errors or fit for
          any particular purpose.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          To the maximum extent the law allows, our total liability arising from your purchase is
          limited to the amount you paid us. We are not liable for lost profits, lost data, or
          indirect or consequential loss.
        </p>
        <p>
          Nothing here excludes liability that cannot lawfully be excluded — including for fraud, or
          for consumer rights you have that cannot be signed away.
        </p>
      </LegalSection>

      <LegalSection heading="Ending things">
        <p>
          If you breach the licence terms above, the licence ends. You may stop using the kit at any
          time. Refunds are governed by the{' '}
          <Link href="/refunds" style={{ color: accent }}>
            Refund Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Governing law">
        <p>
          These terms are governed by the laws of the State of Delaware, United States, without
          regard to its conflict-of-law rules. Disputes arising from them are subject to the
          jurisdiction of the state and federal courts located in Delaware.
        </p>
        {/* Retained deliberately. Rome I Art. 6 (and the equivalent UK rule) means a
            choice of Delaware law cannot strip a consumer of the mandatory
            protections of their own country, and a clause implying otherwise would
            be both unenforceable and misleading. Reviewed and kept as-is. */}
        <p>
          If you are a consumer, none of this deprives you of the protection of mandatory laws in
          your country of residence, or of your right to bring proceedings there where local law
          gives you that right.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          We may update these terms for future purchases. The terms that apply to your purchase are
          the ones published when you bought.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
