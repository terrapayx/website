import type { Metadata } from 'next';
import Link from 'next/link';
import {
  accent,
  bg,
  border,
  CtaFallbackNote,
  KIT_VERSION,
  PrimaryCta,
  surface,
  textMuted,
  textPrimary,
} from '../kit-shared';

// Free tier preview (plan KIT-1.0.4 R1 §B item 6): the L1–L6 table and one worked example,
// VERBATIM from the Starter Kit 1.0.4 Governance Guide §3 ("The six tiers" and worked example 6).
// The strings below are the Markdown source lines; renderInline() only turns **bold** and
// `code` into markup. Any edit here must be re-checked against the kit source (verbatim check
// in the PR evidence). No sign-up, no form. Not bound to the Product observation surface, so
// preview views are not counted as product views; the CTA keeps its commerce-cta marker.

const TITLE = 'The six risk tiers: free preview of the AI Engineering System Starter Kit | Terra Pay X';
const DESCRIPTION =
  'The L1–L6 risk-tier table and a worked example from the Starter Kit Governance Guide, free to read. No sign-up.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://terrapayx.com/products/ai-engineering-starter-kit/preview/',
  },
  // Restated in full: Next.js replaces the parent's twitter object wholesale (see the kit page).
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

/** Governance Guide §3 "The six tiers", 1.0.4: [tier, name, definition, examples] per row. */
const SIX_TIERS: [string, string, string, string][] = [
  [
    '**L1**',
    'Documentation & non-functional',
    'Docs, comments, formatting, README/comment-only edits, and configuration with no behavioral effect. Nothing that changes how the software runs.',
    'Fixing a typo in a README; reformatting a file; adding code comments; correcting a docstring; a config change that only affects documentation generation.',
  ],
  [
    '**L2**',
    'Low-risk code',
    'Tests, internal tooling, local build and dev scripts, dev-only utilities, and non-production code. Code that runs in development or CI but never in front of a customer.',
    'Adding a unit test; a local developer convenience script; a code-generation tool used only at build time.',
  ],
  [
    '**L3**',
    'Standard application code',
    'Feature logic, UI, API handlers, standard business logic — most day-to-day product code. The default tier for normal feature work.',
    "A new API endpoint with ordinary business logic; a UI component; a feature flag's behavior; refactoring a service's internal logic.",
  ],
  [
    '**L4**',
    'Data handling',
    'Schema migrations, persistence layers, PII handling, data pipelines, the caching of sensitive data, and dependency manifests and lockfiles (a dependency change is a supply-chain change, and install scripts run in CI). Anything that touches how data is stored, moved, or retained, or what code is pulled in.',
    "A database migration; a change to an ORM model; code that reads or writes personal data; an ETL pipeline; caching a user's profile; bumping a library version in a lockfile.",
  ],
  [
    '**L5**',
    'Revenue / financial-critical',
    'Payments, billing, pricing, invoicing, settlement, money movement — anything that can mis-charge a customer.',
    'The charge path; invoice generation; a pricing calculation; a refund flow; a settlement reconciliation job.',
  ],
  [
    '**L6**',
    'Security / compliance / identity',
    'Authentication, authorization, cryptography, secrets management, regulated/compliance-bearing code, high-blast-radius infrastructure-as-code, and the controls that govern changes themselves: CI/CD workflow definitions and the local actions they run, CODEOWNERS, branch-protection or ruleset configuration, AI-agent instruction files, and agent configuration (settings, hooks and MCP server configuration that change what an agent may run or reach).',
    'A login flow; a permission check; encryption or signing code; secrets handling; an IAM policy; Terraform that controls network boundaries; editing a CI/CD workflow file; changing CODEOWNERS; editing an `AGENTS.md`.',
  ],
];

/** Governance Guide §3 "Worked examples", item 6, 1.0.4 (without its list number). */
const WORKED_EXAMPLE =
  '**Adding a new permission check to the document-sharing endpoint.** Path: `services/documents/` — ordinarily L3 by path. Content: introduces an authorization decision. The content signal raises the tier. → **L6.** Authorization logic is security-bearing regardless of where it lives; the content signal overrides the path-based default.';

/** Turns **bold** and `code` spans into markup; everything else is rendered as plain text. */
function renderInline(src: string): React.ReactNode[] {
  return src.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} style={{ color: textPrimary }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="text-xs px-1 py-0.5 rounded" style={{ background: surface, color: textPrimary }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function StarterKitPreviewPage() {
  return (
    <main>
      <section className="pt-32 pb-16 px-6" style={{ background: bg }}>
        <div className="max-w-4xl mx-auto flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
            Free preview · Starter Kit v{KIT_VERSION}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight" style={{ color: textPrimary }}>
            The six risk tiers
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: textMuted }}>
            Every change gets exactly one tier, from fixed path and content rules. The tier decides
            how much review it gets and who must approve it. Below is the tier table and one worked
            example, word for word from the Governance Guide (§3). No sign-up.
          </p>
        </div>
      </section>

      <section className="pb-16 px-6" style={{ background: bg }}>
        {/* Phones: one card per tier (same verbatim strings). md and up: the table. */}
        <ol className="md:hidden flex flex-col gap-4">
          {SIX_TIERS.map(([tier, name, definition, examples]) => (
            <li key={tier} className="rounded-xl p-5 flex flex-col gap-2" style={{ background: surface, border: `1px solid ${border}` }}>
              <p className="text-base" style={{ color: accent }}>
                {renderInline(tier)} <span style={{ color: textPrimary }}>{renderInline(name)}</span>
              </p>
              <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
                {renderInline(definition)}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
                <span className="font-semibold" style={{ color: textPrimary }}>
                  Examples:{' '}
                </span>
                {renderInline(examples)}
              </p>
            </li>
          ))}
        </ol>
        <div className="hidden md:block max-w-6xl mx-auto overflow-x-auto rounded-xl" style={{ border: `1px solid ${border}` }}>
          <table className="w-full text-sm text-left align-top">
            <caption className="sr-only">The six tiers, from the Starter Kit Governance Guide</caption>
            <thead style={{ background: surface }}>
              <tr>
                {['Tier', 'Name', 'Definition', 'Examples'].map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-semibold" style={{ color: textPrimary }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIX_TIERS.map(([tier, name, definition, examples]) => (
                <tr key={tier} style={{ borderTop: `1px solid ${border}` }}>
                  <th scope="row" className="px-4 py-3 align-top" style={{ color: accent }}>
                    {renderInline(tier)}
                  </th>
                  <td className="px-4 py-3 align-top font-semibold" style={{ color: textPrimary }}>
                    {renderInline(name)}
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed" style={{ color: textMuted }}>
                    {renderInline(definition)}
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed" style={{ color: textMuted }}>
                    {renderInline(examples)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="py-16 px-6" style={{ background: surface, borderTop: `1px solid ${border}` }}>
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <h2 className="text-2xl font-bold" style={{ color: textPrimary }}>
            A worked example
          </h2>
          <p className="text-base leading-relaxed" style={{ color: textMuted }}>
            {renderInline(WORKED_EXAMPLE)}
          </p>
        </div>
      </section>

      <section className="py-20 px-6" style={{ background: bg, borderTop: `1px solid ${border}` }}>
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-5">
          <h2 className="text-2xl font-bold" style={{ color: textPrimary }}>
            The full kit
          </h2>
          <p className="text-base leading-relaxed" style={{ color: textMuted }}>
            Approval rules, routing, escalation, the CI blueprint, six templates and a 30-day rollout
            plan. USD 299, one payment, your whole organisation, version 1.1 included when it ships.
          </p>
          <PrimaryCta />
          <CtaFallbackNote />
          <Link href="/products/ai-engineering-starter-kit/" className="text-sm font-semibold" style={{ color: accent }}>
            Back to the Starter Kit
          </Link>
          <p className="text-xs" style={{ color: textMuted }}>
            © Terra Pay X Labs. Excerpt from the AI Engineering System Starter Kit v{KIT_VERSION}, shared
            for evaluation.
          </p>
        </div>
      </section>
    </main>
  );
}
