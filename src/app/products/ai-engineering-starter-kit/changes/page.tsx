import type { Metadata } from 'next';
import Link from 'next/link';
import { accent, bg, border, surface, textMuted, textPrimary } from '../kit-shared';

// Public changelog (plan KIT-1.0.4 R2, Q2): plain-language, facts-only entries, one per release.
// Sources: the kit README's version notes and the GitHub Release dates (starter-kit-v1.0.0 …
// v1.0.4). Add an entry with each release, under the same publication go as the release's page.

const TITLE = 'What changed in each version: AI Engineering System Starter Kit | Terra Pay X';
const DESCRIPTION = 'Every release of the AI Engineering System Starter Kit, and what it changed.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://terrapayx.com/products/ai-engineering-starter-kit/changes/',
  },
  // Restated in full: Next.js replaces the parent's twitter object wholesale (see the kit page).
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

const releases: { version: string; date: string; changes: string[] }[] = [
  {
    version: '1.0.4',
    date: '17 December 2026',
    changes: [
      'Pull requests opened by coding agents: each names an accountable owner, who counts as the author for separation of duties and so can’t approve it at L5 or L6. Agent, bot and app accounts never count as approvers. The pull request template gains an accountable-owner field.',
      'Agent configuration files (for example .claude/, .mcp.json, GEMINI.md and the Windsurf, Devin and Cline rules files) are now L6, alongside agent instruction files.',
      'Dependency manifests and lockfiles are now L4 by default.',
      'A new content signal for invisible and bidirectional Unicode characters: it fails the check in agent files and raises any other file to at least L5.',
      'A precise rule for CI secrets: jobs that run pull-request code get no secrets, so only code that runs with secrets or on the release path is L6.',
      'Jenkins, CircleCI, Azure Pipelines and Bitbucket Pipelines files are named alongside GitHub Actions and GitLab CI.',
      'Every document is labelled “Starter Kit v1”.',
    ],
  },
  {
    version: '1.0.3',
    date: '17 December 2026',
    changes: [
      'CI/CD workflow files, CODEOWNERS, branch-protection configuration and AI-agent instruction files are now L6 everywhere the tiers are listed.',
      'A new Architecture Guide section (§8.7) on protecting the governance system itself.',
      'States that content signals catch only the names they list.',
    ],
  },
  {
    version: '1.0.2',
    date: '6 December 2026',
    changes: [
      'One model-tier mapping across all guides. Model choice and tiered routing are framed as starting points to measure.',
      'The limits of AI review and severity gating are stated plainly.',
      'Two safety clarifications in the Architecture Guide: untrusted pull request input, and secrets passed to the shared workflow.',
    ],
  },
  {
    version: '1.0.1',
    date: '1 December 2026',
    changes: ['Wording corrections in the README only, including the licence note, now aligned with the Terms.'],
  },
  {
    version: '1.0.0',
    date: '1 August 2026',
    changes: ['First release.'],
  },
];

export default function StarterKitChangesPage() {
  return (
    <main>
      <section className="pt-32 pb-12 px-6" style={{ background: bg }}>
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>
            AI Engineering System Starter Kit
          </p>
          <h1 className="text-4xl font-bold tracking-tight" style={{ color: textPrimary }}>
            What changed in each version
          </h1>
          <p className="text-base leading-relaxed" style={{ color: textMuted }}>
            New buyers receive the latest version. Patch releases (1.0.x) aren’t emailed to earlier
            buyers; this page lists what changed. When version 1.1 ships, we’ll email it to earlier buyers whose orders haven’t been refunded or disputed.
            The kit’s README carries the same notes.
          </p>
        </div>
      </section>
      <section className="pb-24 px-6" style={{ background: bg }}>
        <ol className="max-w-3xl mx-auto flex flex-col gap-6">
          {releases.map((r) => (
            <li key={r.version} className="rounded-xl p-6" style={{ background: surface, border: `1px solid ${border}` }}>
              <h2 className="text-xl font-bold" style={{ color: textPrimary }}>
                Version {r.version}
              </h2>
              <p className="text-sm mt-1" style={{ color: textMuted }}>
                Released {r.date}
              </p>
              <ul className="list-disc pl-5 mt-4 flex flex-col gap-2">
                {r.changes.map((c) => (
                  <li key={c} className="text-sm leading-relaxed" style={{ color: textMuted }}>
                    {c}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="text-center mt-10">
          <Link href="/products/ai-engineering-starter-kit/" className="text-sm font-semibold" style={{ color: accent }}>
            Back to the Starter Kit
          </Link>
        </p>
      </section>
    </main>
  );
}
