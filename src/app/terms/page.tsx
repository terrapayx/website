// Terms of Service.
//
// Scope note: Terra Pay X currently sells two products, each a one-time payment
// delivered by email: the AI Engineering System Starter Kit (a documentation
// package) and the Halfpine Irregular Income Budget (a budgeting workbook, sold
// under the Halfpine brand). These terms describe those and nothing else. They
// deliberately do not cover subscriptions, SaaS access, or professional services,
// because we do not sell those through this site today. Terms that describe
// products we do not have would be the same class of untruth as a form that
// fakes a submission.
//
// Halfpine wording: HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20 §2 (sha256
// 69748a7f…dc282), approved by Niko 2026-12-20. Kit passages stay word for word
// except where R3 says otherwise. The previous text is archived at
// /terms/2026-12-18/ for earlier kit buyers.
//
// DELIVERY TIMING is deliberately not promised in hours or days. FRPE-RI-1
// established that the site must not assert a timeframe it has no evidence for;
// a single prior settlement is not a service level. If a commitment is wanted,
// it is a Founder decision to make and then state — not something to infer.
//
// PLACEHOLDERS the Founder must complete before publishing are marked TODO.

import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { LegalNote, LegalSection } from '../../components/LegalPage';
import { R3_PUBLICATION_DATE as TERMS_UPDATED } from '../legal-dates';

export const metadata: Metadata = {
  title: 'Terms of Service — Terra Pay X',
  description:
    'The terms on which Terra Pay X sells its products, the AI Engineering System Starter Kit and the Halfpine Irregular Income Budget: what you get, what you may do with it, and what we promise.',
};

const accent = '#38BDF8';
const strong = '#E2EBF8';

export default function TermsPage(): React.JSX.Element {
  return (
    <LegalPage
      title="Terms of Service"
      updated={TERMS_UPDATED}
      intro="These terms govern the purchase and use of products sold on this site. We currently sell two products, described below."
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
        <p>
          Halfpine is a brand name used by Terra Pay X, Inc. When you buy a Halfpine product, the
          seller is Terra Pay X, Inc., the company named above. Halfpine is not a separate company.
          For Halfpine orders you can reach us at{' '}
          <a href="mailto:orders@terrapayx.com" style={{ color: accent }}>
            orders@terrapayx.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="What we sell">
        <h3 className="font-semibold" style={{ color: strong }}>
          The AI Engineering System Starter Kit
        </h3>
        <p>
          The{' '}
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
        <h3 className="font-semibold" style={{ color: strong }}>
          The Halfpine Irregular Income Budget
        </h3>
        <p>
          A budgeting spreadsheet for people whose income varies, sold for a one-time payment of USD
          9. You receive an Excel (.xlsx) file by email and a link to make your own copy in Google
          Sheets. It is made for Microsoft Excel and Google Sheets, and we test it in Excel for the
          web and Google Sheets. It is not supported in Apple Numbers. It contains fictional example
          data, which you replace with your own. It is not a subscription. You receive the version
          named in your delivery email. If you find an error in version 1.0 (including any 1.0.x
          release), tell us and we will send you a corrected file at no charge, or refund you if we
          cannot fix it. This has no time limit. We do not promise later versions.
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
          You can buy our products from most countries. We cannot sell to anyone in a country or
          region under comprehensive United States sanctions, or to anyone on a United States
          sanctions list. By buying, you confirm that you are not one of these. If an order turns
          out to be one, we may cancel it and refund it where the law allows. Our products are also{' '}
          <strong style={{ color: strong }}>
            not available to consumers in the European Union, the United Kingdom, Monaco or the
            Isle of Man
          </strong>
          . Businesses there can buy the Starter Kit, but must give their VAT number at checkout. We
          then sell to them without charging VAT, and the business accounts for VAT itself under the
          reverse charge.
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
          For the Halfpine workbook only, and despite the paragraph above: the workbook is for
          personal budgeting, so if you buy it to budget your own money, including as a sole trader
          tracking your own income, you are buying as a consumer and must choose &ldquo;An
          individual&rdquo;. It is then not available to you in those places. A business there that
          buys it with its VAT number is sold to under the reverse charge, like the Starter Kit. The
          licence stays a personal one: it covers the budgeting of the person who uses it and their
          household, not use by the business itself.
        </p>
        <p>
          If we receive an order from one of those places without a matching VAT number, we will
          not send the product. We will email you. For the Starter Kit, you can either buy again as
          a business with your VAT number (we then refund the first payment in full) or have your
          payment refunded in full. For the Halfpine workbook, we refund your payment in full.
        </p>
        <p>You must be at least 18 to buy.</p>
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
          Each product is delivered automatically by email, to the address you provide at checkout,
          once your payment is verified. The Starter Kit arrives as a zip attachment. The Halfpine
          workbook arrives as an Excel (.xlsx) attachment with a link to make a copy in Google
          Sheets. The email comes from orders@terrapayx.com and quotes your payment reference.
        </p>
        <LegalNote>
          If it has not arrived, check your spam folder, then email{' '}
          <a href="mailto:orders@terrapayx.com" style={{ color: accent }}>
            orders@terrapayx.com
          </a>{' '}
          (or{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: accent }}>
            labs@terrapayx.com
          </a>{' '}
          for the Starter Kit). A person will check the order and send it again.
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
        <h3 className="font-semibold" style={{ color: strong }}>
          Starter Kit
        </h3>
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
        <h3 className="font-semibold" style={{ color: strong }}>
          Halfpine workbook
        </h3>
        <p>
          You get a non-exclusive, non-transferable licence for you and the people in your household
          to use the workbook for your own budgeting, including tracking your own freelance or
          self-employment income, for as long as you like. You may edit your copy and keep your own
          figures in it. You may not resell or sublicense it, give or sell copies to people outside
          your household, or publish it publicly in whole or in substantial part. You may not use it
          to provide a service to paying clients. We keep all intellectual property in the workbook;
          nothing here transfers ownership. The figures you enter are yours. The licence ends if you
          breach these terms or if we refund you.
        </p>
      </LegalSection>

      <LegalSection heading="What our products are not">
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
        <p>
          <strong style={{ color: strong }}>The Halfpine workbook is not advice.</strong> It is a
          tool for recording and totalling the figures you enter. It is not financial, tax,
          accounting, investment or legal advice, and we are not your financial adviser. Its labels
          describe your data and nothing more. The example figures are fictional and are not a
          recommendation or a typical result. Decisions about your money remain yours.
        </p>
        <p>
          The workbook calculates from the figures you enter. Check that the figures and formulas
          suit your situation before you rely on them. If you find an error, tell us: we will correct
          it, or refund you if we cannot.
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
          If you breach the licence terms above, the licence ends. You may stop using a product at
          any time. If we refund a Halfpine purchase, the licence for the workbook ends. Refunds are
          governed by the{' '}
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
          your country (or, in the United States, your state) of residence, or of your right to bring proceedings there where local law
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
