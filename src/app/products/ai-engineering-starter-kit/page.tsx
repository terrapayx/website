import type { Metadata } from 'next';
import Link from 'next/link';
import {
  accent,
  bg,
  border,
  CtaFallbackNote,
  KIT_VERSION,
  PrimaryCta,
  secondary,
  surface,
  textMuted,
  textPrimary,
} from './kit-shared';

// Kit 1.0.4 page rewrite (plan KIT-1.0.4 R1/R2 §B; handoff Part B with Marcus's corrections).
// Every functional claim states what the kit's rules require, not what happens automatically:
// the kit is documentation the buyer wires into their own CI. The claims table in the PR maps each
// claim to the kit file and section that supports it. Publication waits for the 1.0.4 delivery
// switch (K8), one legal-advisor read and Niko's go.

const TITLE = 'AI Engineering System Starter Kit: risk-tiered review for AI-written code | Terra Pay X';
const DESCRIPTION =
  'Six risk tiers that decide how much review each AI-written change gets, who must approve it, and what gets recorded. One payment, your whole organisation.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://terrapayx.com/products/ai-engineering-starter-kit/',
  },
  // Kit 1.0.3 W1 (decision D1): the page sets its own twitter card. Without it the card inherits
  // the root layout's "…payments infrastructure in development", which contradicted this page.
  // Next.js replaces the parent's twitter object wholesale, so the layout's large-image card and
  // image are restated here to keep shared links looking the same.
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const heroPoints = [
  {
    title: 'Same change, same tier, every time.',
    body: 'Fixed path and content rules sort every pull request from L1 (docs) to L6 (auth, crypto, CI, agent configuration). The tier is never an AI guess.',
  },
  {
    title: 'Written for coding agents.',
    body: 'Rules for pull requests that agents open, and for the files that steer the agents.',
  },
  {
    title: 'A record of who reviewed what,',
    body: 'kept on each pull request, for when a customer, insurer or auditor asks.',
  },
];

const steps = [
  {
    title: 'Classify',
    body: 'Every pull request gets a tier, L1 to L6, from fixed path and content rules. The highest match wins, so a risky file can’t hide in a harmless-looking pull request.',
  },
  {
    title: 'Route',
    body: 'The tier sets how deep the AI review goes and which code owners must look.',
  },
  {
    title: 'Approve',
    body: 'Docs-only changes need no human approval. Most code needs one approver. L5 and L6 need two, and never the author. Your branch protection enforces it once you turn it on.',
  },
  {
    title: 'Record',
    body: 'The pull request template records the tier, the approvers, any AI involvement and the checks. That is your evidence trail.',
  },
];

// "Human approvals" cells are the exact "Required approvals" words of the Governance Guide §4
// table "Review requirements by tier" (1.0.4, 7183d82), without the trailing full stop; checked
// by script in the PR evidence. "What it covers" is a summary of §3 and says so in the caption.
const tierRows = [
  { tier: 'L1', covers: 'Docs, comments, formatting (never agent instruction files)', approvals: '0 (automated checks must pass)' },
  { tier: 'L2', covers: 'Tests, internal tooling, local build and dev scripts', approvals: '1' },
  { tier: 'L3', covers: 'Standard application code', approvals: '1' },
  { tier: 'L4', covers: 'Data handling, migrations, dependency manifests and lockfiles', approvals: '1 (data owner)' },
  { tier: 'L5', covers: 'Payments, billing, pricing, money movement', approvals: '2' },
  {
    tier: 'L6',
    covers: 'Auth, crypto, secrets, CI/CD, CODEOWNERS, agent instructions and configuration',
    approvals: '2 (separation of duties enforced)',
  },
];

const gaps = [
  {
    title: 'One approval can’t switch the checks off.',
    body: 'The rules make CI workflows, CODEOWNERS and branch-protection configuration top tier, so changing the gate needs two approvers and a security owner, like any authorization change.',
  },
  {
    title: 'Agent files count as code, not docs.',
    body: 'AGENTS.md, CLAUDE.md, rules files and agent configuration (settings, hooks, MCP servers) steer every later change, so the rules put them at the top tier.',
  },
  {
    title: 'The rules flag hidden instructions.',
    body: 'Invisible and bidirectional Unicode characters can hide text from human reviewers. The rules fail the check when one is added to an agent file, and raise any other file to at least L5.',
  },
  {
    title: 'Every agent pull request has a human owner.',
    body: 'When a coding agent opens a pull request, a named person is accountable for it and counts as its author, so they can’t approve it at L5 or L6. Agent, bot and app accounts never count as approvers.',
  },
  {
    title: 'Dependency changes get their own tier.',
    body: 'A one-line lockfile bump is a supply-chain change. The rules put manifests and lockfiles at L4 by default, and you can raise them.',
  },
  {
    title: 'Prompt injection is accounted for.',
    body: 'The rules treat pull request text as data, never as instructions, and the gate never trusts the AI review’s output on its own.',
  },
];

const included = [
  {
    title: 'Governance Guide',
    body: 'The rules: the six tiers, who approves what, escalation and release control.',
  },
  {
    title: 'EOS Architecture Guide',
    body: 'The blueprint: how classification, routing and gates fit together in your CI.',
  },
  {
    title: 'AI Review Playbook',
    body: 'The daily manual, with worked examples for the tricky calls, like “it’s only a CI tweak” or “it’s only a Markdown file”.',
  },
  {
    title: 'Template Pack',
    body: 'Six editable templates: pull request, risk assessment, governance review, architecture review, delivery report and release readiness.',
  },
  {
    title: '30-Day Adoption Plan',
    body: 'A week-by-week rollout with goals and success metrics, from the first tier to enforced gates.',
  },
];

const planned = [
  'A reference GitHub Actions implementation: the classifier, a required status check and tests.',
  'Audit-evidence mapping: what the kit records, mapped to common change-management frameworks.',
  'A coding-agent governance module: agent identities, permissions, a kill switch and an incident runbook.',
];

const forWho = [
  {
    title: 'Engineering leaders',
    body: 'Rolling out AI-assisted development and needing a review process they can defend.',
  },
  {
    title: 'Platform and DevEx teams',
    body: 'Owners of CI, branch protection and review rules.',
  },
  {
    title: 'Staff and principal engineers',
    body: 'Accountable for quality in an AI-heavy codebase.',
  },
  {
    title: 'Payments, fintech, healthcare and infrastructure teams',
    body: 'Who need a documented way to show that AI-written code is reviewed before it merges.',
  },
];

const notFor = [
  {
    title: 'Teams wanting a plug-in tool with zero setup.',
    body: 'You wire the gate into your own CI. The guides show how.',
  },
  {
    title: 'Governance of AI models themselves.',
    body: 'Model risk and training data are out of scope. This kit governs AI-written code.',
  },
  {
    title: 'Solo hobby projects.',
    body: 'The value is in approvals between people.',
  },
];

const faq: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is this software or documentation?',
    a: 'Documentation and templates. You wire the rules into your own CI. Version 1.1 is planned to add a reference GitHub Actions implementation, included in your purchase.',
  },
  {
    q: 'Do I have to replace my AI code review tool?',
    a: 'No. Keep it. The kit adds what review tools don’t: risk tiers, approval rules and a record of who checked what.',
  },
  {
    q: 'GitHub only?',
    a: 'No. The guides map every concept to GitHub Actions, GitLab CI and generic CI.',
  },
  {
    q: 'How long does adoption take?',
    a: 'The 30-Day Adoption Plan is designed to take a team to working, enforced tiers. Results depend on your team and context.',
  },
  {
    q: 'Will this make us SOC 2 compliant?',
    a: 'No kit can. It helps you produce the change-management records that auditors sample.',
  },
  {
    q: 'Who can use it?',
    a: 'Everyone in the organisation that bought it, including on client work you perform. No resale, sublicensing or public sharing. The Terms have the details.',
  },
  {
    q: 'Can I get a refund?',
    a: (
      <>
        Yes. If it isn’t what you needed, email us within 30 days of purchase for a full refund. No
        reason needed. See the{' '}
        <Link href="/refunds/" className="font-semibold" style={{ color: accent }}>
          Refund Policy
        </Link>
        .
      </>
    ),
  },
  {
    q: 'Can I buy from the EU or UK?',
    a: 'Businesses can, with a VAT number. It isn’t available to consumers there.',
  },
];

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="rgba(45,212,191,0.12)" stroke={secondary} strokeWidth="1.5" />
      <path
        d="M6.5 10.5l2.5 2.5 4.5-4.5"
        stroke={secondary}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center mb-14">
      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: accent }}>
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: textPrimary }}>
        {title}
      </h2>
    </div>
  );
}

function SecondaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-7 py-3 rounded-lg text-sm font-semibold"
      style={{ border: `1px solid ${border}`, color: textPrimary }}
    >
      {children}
    </Link>
  );
}

export default function AiEngineeringStarterKitPage() {
  return (
    // Observation marker (GIP-1-B): binds the page to the Product surface so the
    // ObservationProvider emits engagement.product.viewed. Additive only.
    <main data-observe-surface="product" data-observe-product="ai-engineering-starter-kit">
      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden" style={{ background: bg }}>
        <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-6">
          <div
            className="self-start inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
            style={{
              border: '1px solid rgba(56,189,248,0.4)',
              color: accent,
              background: 'rgba(56,189,248,0.06)',
            }}
          >
            Terra Pay X Labs · AI Engineering System Starter Kit · v{KIT_VERSION}
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight"
            style={{ color: textPrimary }}
          >
            AI writes the code. You still have to prove who checked it.
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed" style={{ color: textMuted }}>
            Risk-tiered review for AI-written code. Six tiers decide how much review each change
            gets, who must approve it, and what gets recorded. Routine changes move fast. Risky ones
            get two qualified approvers, not one quick glance.
          </p>
          <ul className="flex flex-col gap-3 pt-1">
            {heroPoints.map((p) => (
              <li key={p.title} className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5">
                  <CheckIcon />
                </span>
                <span className="text-base leading-relaxed" style={{ color: textMuted }}>
                  <strong style={{ color: textPrimary }}>{p.title}</strong> {p.body}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-base font-semibold pt-1" style={{ color: textPrimary }}>
            USD 299 · one payment · your whole organisation · version 1.1 included when it ships
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <PrimaryCta />
            <SecondaryLink href="/products/ai-engineering-starter-kit/preview/">
              Preview the six tiers, free
            </SecondaryLink>
          </div>
        </div>
      </section>

      {/* The question that's coming */}
      <section className="py-24 px-6" style={{ background: surface, borderTop: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto flex flex-col gap-5">
          <SectionHeading
            eyebrow="The question"
            title="“Who reviewed the AI-written code?” is a due-diligence question"
          />
          <p className="text-base leading-relaxed" style={{ color: textMuted }}>
            It can come up in a customer’s security questionnaire, on an insurance application, or
            when an auditor samples your changes.
          </p>
          <p className="text-base leading-relaxed" style={{ color: textMuted }}>
            “We review everything” isn’t an answer. A record is. The Starter Kit gives you the rules
            that decide what gets reviewed, by whom and how deeply, and the templates that record it.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6" style={{ background: bg }}>
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="How it works" title="Classify, route, approve, record" />
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-xl p-6 flex flex-col gap-3"
                style={{ background: surface, border: `1px solid ${border}` }}
              >
                <span className="text-xs font-semibold tracking-widest" style={{ color: accent }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-semibold" style={{ color: textPrimary }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-12 overflow-x-auto rounded-xl" style={{ border: `1px solid ${border}` }}>
            <table className="w-full text-sm text-left">
              <caption className="sr-only">The six risk tiers (summary) and the approvals each requires</caption>
              <thead style={{ background: surface }}>
                <tr>
                  {['Tier', 'What it covers (summary)', 'Required approvals'].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold" style={{ color: textPrimary }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tierRows.map((r) => (
                  <tr key={r.tier} style={{ borderTop: `1px solid ${border}` }}>
                    <th scope="row" className="px-4 py-3 font-semibold" style={{ color: accent }}>
                      {r.tier}
                    </th>
                    <td className="px-4 py-3" style={{ color: textMuted }}>
                      {r.covers}
                    </td>
                    <td className="px-4 py-3" style={{ color: textMuted }}>
                      {r.approvals}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-center mt-6" style={{ color: textMuted }}>
            The full definitions and examples are in the{' '}
            <Link
              href="/products/ai-engineering-starter-kit/preview/"
              className="font-semibold"
              style={{ color: accent }}
            >
              free preview
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Gaps */}
      <section className="py-24 px-6" style={{ background: surface, borderTop: `1px solid ${border}` }}>
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="What the rules cover" title="Gaps the rules address" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gaps.map((g) => (
              <div
                key={g.title}
                className="rounded-xl p-6 flex flex-col gap-3"
                style={{ background: bg, border: `1px solid ${border}` }}
              >
                <h3 className="text-base font-semibold" style={{ color: textPrimary }}>
                  {g.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
                  {g.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works with what you have */}
      <section className="py-24 px-6" style={{ background: bg }}>
        <div className="max-w-4xl mx-auto">
          <SectionHeading eyebrow="Fits your stack" title="Works with what you already have" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              ['Tool-neutral.', 'Each concept is mapped to GitHub Actions, GitLab CI and generic CI.'],
              ['Model-neutral.', 'Use the AI model you choose for the review step.'],
              ['Nothing to subscribe to.', 'The rules, tiers and records live in your own repositories.'],
            ].map(([t, b]) => (
              <div
                key={t}
                className="rounded-lg p-5 flex flex-col gap-2"
                style={{ background: surface, border: `1px solid ${border}` }}
              >
                <span className="text-sm font-semibold" style={{ color: textPrimary }}>
                  {t}
                </span>
                <span className="text-sm leading-relaxed" style={{ color: textMuted }}>
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section
        id="whats-included"
        className="py-24 px-6"
        style={{ background: surface, borderTop: `1px solid ${border}` }}
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={`What you get today (v${KIT_VERSION})`} title="Five deliverables, ready to adopt" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {included.map((item, i) => (
              <div
                key={item.title}
                className="card-hover rounded-xl p-6 flex flex-col gap-4"
                style={{ background: bg, border: `1px solid ${border}`, borderTop: `3px solid ${accent}` }}
              >
                <span className="text-xs font-semibold tracking-widest" style={{ color: accent }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-semibold" style={{ color: textPrimary }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-center max-w-2xl mx-auto mt-10" style={{ color: textMuted }}>
            More than 30,000 words of plain Markdown that drops straight into your repository or wiki.{' '}
            <Link
              href="/products/ai-engineering-starter-kit/changes/"
              className="font-semibold"
              style={{ color: accent }}
            >
              What changed in each version
            </Link>
          </p>
        </div>
      </section>

      {/* Version 1.1 */}
      <section className="py-24 px-6" style={{ background: bg }}>
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <SectionHeading eyebrow="Included with your purchase" title="Version 1.1 (planned)" />
          <ul className="flex flex-col gap-3">
            {planned.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5">
                  <CheckIcon />
                </span>
                <span className="text-base leading-relaxed" style={{ color: textMuted }}>
                  {p}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-base leading-relaxed" style={{ color: textPrimary }}>
            Buy {KIT_VERSION} today and we’ll email you version 1.1 at no extra charge when we release it. We haven’t set a release date.
          </p>
        </div>
      </section>

      {/* Who it's for / not for */}
      <section className="py-24 px-6" style={{ background: surface, borderTop: `1px solid ${border}` }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: textPrimary }}>
              Who it’s for
            </h2>
            <div className="flex flex-col gap-4">
              {forWho.map((a) => (
                <div key={a.title} className="rounded-xl p-5" style={{ background: bg, border: `1px solid ${border}` }}>
                  <h3 className="text-base font-semibold" style={{ color: textPrimary }}>
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed mt-1" style={{ color: textMuted }}>
                    {a.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: textPrimary }}>
              Who it’s not for
            </h2>
            <div className="flex flex-col gap-4">
              {notFor.map((a) => (
                <div key={a.title} className="rounded-xl p-5" style={{ background: bg, border: `1px solid ${border}` }}>
                  <h3 className="text-base font-semibold" style={{ color: textPrimary }}>
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed mt-1" style={{ color: textMuted }}>
                    {a.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Built by */}
      <section className="py-24 px-6" style={{ background: bg }}>
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <SectionHeading eyebrow="Built by Terra Pay X Labs" title="We use it ourselves" />
          <p className="text-base leading-relaxed" style={{ color: textMuted }}>
            We use the same risk tiers, AI review and merge gates on our own repositories. Terra Pay X
            sells and delivers this kit through our own production checkout. The wider payments
            platform is still being built.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6" style={{ background: surface, borderTop: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto">
          <SectionHeading eyebrow="FAQ" title="Questions buyers ask" />
          <dl className="flex flex-col gap-6">
            {faq.map((f) => (
              <div key={f.q} className="rounded-xl p-6" style={{ background: bg, border: `1px solid ${border}` }}>
                <dt className="text-base font-semibold" style={{ color: textPrimary }}>
                  {f.q}
                </dt>
                <dd className="text-sm leading-relaxed mt-2" style={{ color: textMuted }}>
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Price */}
      <section className="py-24 px-6" style={{ background: bg, borderTop: `1px solid ${border}` }}>
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          <span className="text-5xl font-bold" style={{ color: textPrimary }}>
            USD 299
          </span>
          <p className="text-lg font-semibold" style={{ color: textPrimary }}>
            One payment. Your whole organisation.
          </p>
          <ul className="flex flex-col gap-2 text-left">
            {[
              `Kit v${KIT_VERSION} now, and version 1.1 when it ships`,
              'A permanent licence under our Terms',
              'Sent automatically by email after payment verification',
              'A full refund if you ask within 30 days of purchase, no reason needed (see the Refund Policy for the one exception)',
            ].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5">
                  <CheckIcon />
                </span>
                <span className="text-sm leading-relaxed" style={{ color: textMuted }}>
                  {p}
                </span>
              </li>
            ))}
          </ul>
          {/* RI-2 / DEA-1B: deliberately states no delivery timeframe (see the 1.0.3 page's note;
              SPV-1 measured settlement once, n = 1 is not an expectation). */}
          {/* LC-1 TAX-1/2 D4 (Niko approved 2026-12-05). Monaco and the Isle of Man are left out
              here for brevity; they are in the Terms ("Who can buy") and enforced at checkout. */}
          <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
            Not available to consumers in the EU or UK. Businesses there can buy with a VAT number.
          </p>
          <PrimaryCta />
          <CtaFallbackNote />
          <p className="text-xs" style={{ color: textMuted }}>
            <Link href="/terms/" className="font-semibold" style={{ color: accent }}>
              Terms
            </Link>
            {' · '}
            <Link href="/refunds/" className="font-semibold" style={{ color: accent }}>
              Refund Policy
            </Link>
            {' · '}Questions before buying?{' '}
            <Link href="/contact" className="font-semibold" style={{ color: accent }}>
              Talk to Terra Pay X Labs
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
