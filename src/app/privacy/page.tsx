// Privacy Policy.
//
// Written against the system as it actually is, not against a template. In
// particular it describes the first-party observation layer in `src/observation`
// honestly: what it stores, where it stores it, and that it uses localStorage
// and sessionStorage rather than cookies.
//
// RI-1 applies here more than anywhere: a privacy policy is a set of claims
// about behaviour, and publishing one we do not honour is the same failure as a
// form that says "message received" and discards it. Two consequences:
//
//   - The retention period below is a PROMISE, and it is now kept. The
//     observation table has TTL enabled on `expiresAt` with a 780-day window —
//     deliberately short of the 26 months stated here, because DynamoDB expires
//     items on a best-effort basis and exact-figure timing would let ordinary
//     lag make this page false. The 76 records predating that change were
//     backfilled, so the claim covers the whole table rather than only new data.
//     See platform-infra-cdk#65. If the retention wording here changes, the TTL
//     must change with it — the two are one statement in two places.
//   - Nothing here claims a certification, an audit, or a DPO that we do not
//     have.
//
// PLACEHOLDERS the Founder must complete before publishing are marked TODO.
//
// Halfpine wording: HALFPINE-LEGAL-WORDING-DRAFT-R3-2026-12-20 §4 (sha256 69748a7f…dc282),
// approved by Niko 2026-12-20.

import type { Metadata } from 'next';
import LegalPage, { LegalNote, LegalSection } from '../../components/LegalPage';
import { R3_PUBLICATION_DATE } from '../legal-dates';

export const metadata: Metadata = {
  title: 'Privacy Policy — Terra Pay X',
  description:
    'What Terra Pay X collects, why, how long it is kept, and how to have it removed. No cookies, no third-party analytics, no data sale.',
};

export default function PrivacyPage(): React.JSX.Element {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={R3_PUBLICATION_DATE}
      intro="This describes what we collect, why we collect it, how long we keep it, and how to have it removed. It is written to be checked against what the site actually does."
    >
      <LegalSection heading="Who we are">
        <p>
          Terra Pay X, Inc. is a United States corporation operating{' '}
          <strong style={{ color: '#E2EBF8' }}>terrapayx.com</strong>. This includes the Halfpine
          pages at terrapayx.com/shop/halfpine/. Halfpine is a brand of Terra Pay X, Inc., and we
          are the controller of the personal data described here for both. We are the controller of
          the personal data described here. Contact us about anything on this page at{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: '#38BDF8' }}>
            labs@terrapayx.com
          </a>
          . For Halfpine orders you can also write to{' '}
          <a href="mailto:orders@terrapayx.com" style={{ color: '#38BDF8' }}>
            orders@terrapayx.com
          </a>
          .
        </p>
        {/* Registered office from the Delaware Certificate of Incorporation, filed
            22 June 2026, file number 10670163. This is the company's address of
            record via its registered agent (Legalinc Corporate Services Inc.),
            which is the correct address to publish for a Delaware corporation
            with no separate business premises.
            The Sole Incorporator address on the certificate is a private
            residence and is deliberately NOT published here. */}
        <p>
          Terra Pay X, Inc.
          <br />
          131 Continental Dr, Suite 305
          <br />
          Newark, DE 19713
          <br />
          United States
        </p>
      </LegalSection>

      <LegalSection heading="What we collect when you buy something">
        <p>
          Checkout starts on our pay page, which asks your country and, for the EU, the UK, Monaco
          and the Isle of Man, whether you are buying as an individual or a business. You then enter
          your email address and payment details on Stripe&apos;s page, not ours. Business buyers
          there also give their VAT number to Stripe.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>We never receive or store your card details.</strong>{' '}
          Stripe processes the payment and returns to us the information we need to fulfil the
          order — your email address, the amount, and identifiers for the purchase. We use your email address to deliver the product you bought, to write to you if something
          goes wrong with your order (for example a refund, or an order we cannot fulfil), to send you
          a corrected file if we find an error in a product you bought, and to tell you about material
          changes to our terms. We never use it for marketing.
        </p>
        <p>
          Stripe is an independent controller of the payment data it collects. Their handling is
          governed by their own privacy policy.
        </p>
      </LegalSection>

      <LegalSection heading="Records and logs we keep about a purchase">
        <p>
          <strong style={{ color: '#E2EBF8' }}>Our order record.</strong> When Stripe tells us a
          payment succeeded, our system stores the amount and currency, the country from your
          billing address, the time and the version of our Terms you accepted at checkout, and
          Stripe&apos;s identifiers for the checkout session and payment. For business buyers in the
          EU, the UK, Monaco and the Isle of Man, it also stores the type of VAT number given (Stripe
          keeps the number itself), and whether we held the order for review. It does not store your
          name, email address or card details. We use it to record and reconcile the purchase and to
          handle refunds and disputes. We also keep a record that the purchase entitles you to the
          product: identifiers, its status, the product version and the time. It contains no name or email
          address.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Sending you the product.</strong> Stripe&apos;s payment
          notification includes your email address. Our system passes it once to Amazon Simple
          Email Service (Amazon SES, part of Amazon Web Services, in the United States) as the
          recipient of the delivery email. Our system does not store it. Amazon SES processes it to
          send that one message, under the safeguards described in &ldquo;Where it is stored&rdquo;
          below.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>The Halfpine Google Sheets link.</strong> The Halfpine delivery
          email also contains a link to a Google Sheets file. If you open it and choose &ldquo;Make a
          copy&rdquo;, Google processes that under your Google account and its own privacy policy. We
          do not track who opens or copies the file.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Your figures stay with you.</strong> The figures you enter in the
          Halfpine workbook stay in your own Excel file or your own Google account. The Excel file
          contains no macros, external links or data connections. We have not added any script or
          add-on to the Google Sheets version. We do not receive what you enter.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Our mailbox.</strong> The delivery email is not
          copied to our mailbox. If you reply to it or write to us, your message stays in our
          mailbox. We use it to answer support and refund requests, and replies to our messages.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Service logs.</strong> Our servers and firewall
          record technical details of each request: the IP address, the browser&apos;s user-agent,
          the address requested (which can include a payment-link identifier) and the time. When our
          system processes a payment notification from Stripe, it also logs Stripe&apos;s checkout
          session and payment identifiers. When it sends the product, our system also logs the order
          and entitlement identifiers, the product version and the email service&apos;s message
          identifier.
          It never logs your email address. We use these logs to keep the service secure, to prevent
          abuse and to investigate faults.
        </p>
      </LegalSection>

      <LegalSection heading="What we collect when you browse">
        <p>
          We run our own measurement, on our own infrastructure. It exists to answer one question:
          whether anyone finds this site useful. It records:
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>the pages you view, their titles, and how long a page was visible</li>
          <li>the site that linked you here, and any campaign parameters in the URL</li>
          <li>which buttons and sections you interacted with</li>
          <li>
            two random identifiers — one for the browser, one for the visit — so repeat views can be
            counted as one person rather than several
          </li>
        </ul>
        <LegalNote>
          <strong style={{ color: '#E2EBF8' }}>We do not use cookies.</strong> The two identifiers
          live in your browser&apos;s <code>localStorage</code> and <code>sessionStorage</code>.
          They are random values that mean nothing outside this site — they are not linked to your
          name, and they are not shared with anyone. Clearing your browser storage for this site
          erases them, and the next visit starts fresh.
        </LegalNote>
        <p>
          There are{' '}
          <strong style={{ color: '#E2EBF8' }}>no third-party analytics or advertising trackers</strong>{' '}
          on this site. No Google Analytics, no Meta pixel, no session recording. Measurement data
          goes to infrastructure we operate and is not shared with any advertising network.
        </p>
        <p>
          We run Halfpine accounts on Pinterest and Instagram. If you follow or message them, that
          platform processes your data under its own privacy policy. We do not use them to send you
          unsolicited messages.
        </p>
      </LegalSection>

      <LegalSection heading="People we contact">
        <p>
          We sometimes contact engineering leaders directly about the kit, one person at a time, at a
          work address or work profile. This section is about the Starter Kit. We do not contact
          Halfpine buyers or visitors unsolicited.
        </p>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>
            <strong style={{ color: '#E2EBF8' }}>Where we get your details:</strong> from your public work
            profile or your company&apos;s website. We do not buy or scrape lists.
          </li>
          <li>
            <strong style={{ color: '#E2EBF8' }}>What we keep:</strong> your name, the work address or profile we
            used, the date and channel of our contact, and whether you replied. Emails you send us,
            and our own emails to you, are kept in our mailbox as described under &ldquo;Email you
            send us&rdquo;. Messages on LinkedIn stay on LinkedIn, under its privacy policy; we do
            not copy them out.
          </li>
          <li>
            <strong style={{ color: '#E2EBF8' }}>Why:</strong> our legitimate interest in offering a relevant
            professional product to people in a professional role.
          </li>
          <li>
            <strong style={{ color: '#E2EBF8' }}>How to object:</strong> reply to the message, or email{' '}
            <a href="mailto:labs@terrapayx.com" style={{ color: '#38BDF8' }}>
              labs@terrapayx.com
            </a>
            . We then stop, delete our contact record, and keep your name and work address or profile
            on a do-not-contact list, so that we do not contact you again. Your emails stay in our
            mailbox as described under &ldquo;Email you send us&rdquo;, or are deleted sooner if you
            ask.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="What we do not do">
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>We do not sell or rent personal data. Ever, to anyone.</li>
          <li>We do not buy, rent, or scrape mailing lists.</li>
          {/* Approved by Niko 2026-12-06 (Marcus's wording): replaces "We do not run a newsletter
              or send marketing email. The only mail we send is about a purchase you made or a
              message you sent us.", which "People we contact" would contradict. */}
          <li>
            We do not run a newsletter or send bulk marketing email. Apart from mail about a
            purchase you made or a message you sent us, the only email we send is an occasional
            individual message to someone in a professional role (see &ldquo;People we
            contact&rdquo;).
          </li>
          <li>We do not build advertising profiles or share data with ad networks.</li>
          <li>We do not attempt to identify you from the browsing measurement described above.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Why we are allowed to hold it">
        <p>
          Where the UK GDPR or EU GDPR applies, our lawful bases are:{' '}
          <strong style={{ color: '#E2EBF8' }}>performance of a contract</strong> for the data
          needed to deliver a product you bought,{' '}
          <strong style={{ color: '#E2EBF8' }}>legal obligation</strong> for keeping purchase records for
          accounting and tax, and{' '}
          <strong style={{ color: '#E2EBF8' }}>legitimate interests</strong> for understanding
          whether the site works (an interest we have limited by collecting no cookies, no
          third-party trackers, and no directly identifying information), for keeping the service
          secure (service logs), for contacting people in a professional role about a relevant
          product (see &ldquo;People we contact&rdquo;), and for keeping a do-not-contact list so
          that we honour objections.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        {/* Retention periods adopted by Niko 2026-12-05 and set in AWS before publication
            (BO #116 / PRIV-3; read back 2026-12-06: application logs 180 days, firewall and
            load-balancer logs 90 days). Wording approved by Niko 2026-12-06. */}
        <p>
          <strong style={{ color: '#E2EBF8' }}>Purchase records</strong> (our order, licence and delivery
          records) are kept for seven years after the end of the tax year in which you bought, to
          support you and to meet accounting and tax obligations.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Email you send us</strong> is kept for two years after the last
          message in the conversation. Messages about a payment, refund or dispute are kept with the
          purchase records, for seven years. We delete email earlier on request where no legal
          obligation requires us to keep it.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Service logs</strong> are kept for up to 180 days (application
          logs) or up to 90 days (firewall and load-balancer logs), then deleted automatically.
        </p>
        <p>
          If we are investigating a security incident, we copy the logs that cover it before they
          expire and keep that copy until the investigation, and any claim arising from it, is
          closed.
        </p>
        <p>
          <strong style={{ color: '#E2EBF8' }}>Browsing measurement</strong> is kept for 26 months and then
          deleted automatically.
        </p>
        {/* Approved by Niko 2026-12-06: "(see below)" in the draft corrected to "(see above)";
            the "People we contact" section is above this one. */}
        <p>
          <strong style={{ color: '#E2EBF8' }}>People we contact</strong> (see above): the contact record is kept
          for 12 months after our last message to you or your last reply, then deleted. If you
          object, we delete it and keep your name and work address or profile on a do-not-contact
          list for as long as we contact people this way, so that we do not contact you again.
        </p>
      </LegalSection>

      <LegalSection heading="Where it is stored">
        <p>
          Our infrastructure runs on Amazon Web Services in Singapore and the United States. Our
          founder, who runs Terra Pay X from the Philippines, also accesses it from there. If you
          are in the UK, the EEA, or elsewhere outside those regions, your data is transferred
          there.
        </p>
        {/* Naming the safeguard is not optional decoration: Singapore has no UK or EU
            adequacy decision, so GDPR Art. 44-49 requires a transfer mechanism to be
            identified. Saying only "we transfer it there" leaves the disclosure
            incomplete.
            TODO(Founder): confirm the AWS DPA has not been varied on this account.
            It incorporates the SCCs and UK IDTA by default for all customers, which is
            what makes the sentence below true — but "by default" is worth verifying
            once rather than assuming forever. */}
        <p>
          These transfers are made under Amazon Web Services&apos; Data Processing Addendum, which
          incorporates the EU Standard Contractual Clauses and the UK International Data Transfer
          Addendum. Stripe&apos;s transfers are governed by its own equivalent safeguards. A copy of
          either is available on request.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>
          You can ask us for a copy of what we hold about you, ask us to correct it, ask us to
          delete it, or object to our contacting you or to the browsing measurement. We delete what
          we can, but we must keep purchase records for the period stated above, and the
          do-not-contact entry that stops us contacting you again. Email{' '}
          <a href="mailto:labs@terrapayx.com" style={{ color: '#38BDF8' }}>
            labs@terrapayx.com
          </a>{' '}
          (or{' '}
          <a href="mailto:orders@terrapayx.com" style={{ color: '#38BDF8' }}>
            orders@terrapayx.com
          </a>{' '}
          for Halfpine) and we will respond within 30 days.
        </p>
        <p>
          One practical limit, stated plainly: the browsing identifiers are random and not connected
          to your name, so if you ask us to delete &ldquo;your&rdquo; browsing data{' '}
          <strong style={{ color: '#E2EBF8' }}>
            we generally cannot tell which records are yours
          </strong>{' '}
          from your name or email address alone. We would rather say this than imply a capability we
          do not have.
        </p>
        <p>
          There is one route that does work. The identifiers are stored in your own browser, under{' '}
          <code>txp.observation.visitorId</code> in <code>localStorage</code>. If you send us that
          value, we can find those records and delete them. Clearing your browser storage for this
          site also severs the link, though it does not remove what was already collected — so if
          you want the existing records gone, send us the value{' '}
          <strong style={{ color: '#E2EBF8' }}>before</strong> clearing.
        </p>
        <p>
          If you are in the UK or EEA and think we have handled your data badly, you may complain to
          your national data protection authority.
        </p>
        <p>If you are in the Philippines, you may complain to the National Privacy Commission.</p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>
          This site is not directed at anyone under 18, and we do not knowingly collect data from
          anyone under 18. If you believe we have, tell us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          If we change this policy we will update the date at the top. Material changes affecting
          existing customers will be sent by email to the address used for the purchase.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
