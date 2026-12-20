// Starter Kit 1.0.4 Governance Guide §3, VERBATIM (Markdown source strings). Kept out of page.tsx so
// tiers.test.ts can compare them with the release text (guide-1.0.4-section3.fixture.md). Never edit
// these to clarify wording: clarifications go in a separate, dated note on the page.

/** Governance Guide §3 "The six tiers", 1.0.4: [tier, name, definition, examples] per row. */
export const SIX_TIERS: [string, string, string, string][] = [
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
export const WORKED_EXAMPLE =
  '**Adding a new permission check to the document-sharing endpoint.** Path: `services/documents/` — ordinarily L3 by path. Content: introduces an authorization decision. The content signal raises the tier. → **L6.** Authorization logic is security-bearing regardless of where it lives; the content signal overrides the path-based default.';
