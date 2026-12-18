import Link from 'next/link';

// Shared by the kit page, /changes/ and /preview/. Not a route: only page.tsx files are routed.

/** The release the page describes. Change only together with the DELIVERY_CONFIG switch (K8). */
export const KIT_VERSION = '1.0.4';

export const bg = '#020817';
export const surface = '#0D1426';
export const border = '#1C2E4A';
export const accent = '#38BDF8';
export const secondary = '#2DD4BF';
export const textPrimary = '#E2EBF8';
// WCAG AA on both primary dark surfaces at normal body-text sizes.
export const textMuted = '#94A3B8';

// The checkout destination is configuration, never a hardcoded payment URL.
// When NEXT_PUBLIC_STARTER_KIT_PAYMENT_URL is set at build time it is used
// directly (the real Terra Pay X payment link). Until that link exists the CTA
// falls back to the existing /contact route so the button is always functional
// and never points at a fabricated payment endpoint. See .env.example.
const paymentUrl = process.env.NEXT_PUBLIC_STARTER_KIT_PAYMENT_URL?.trim();
export const ctaConfigured = Boolean(paymentUrl && paymentUrl.length > 0);
const ctaHref = ctaConfigured ? (paymentUrl as string) : '/contact';

export function PrimaryCta({ className }: { className?: string }) {
  const classes = `px-7 py-3 rounded-lg text-sm font-semibold ${className ?? ''}`.trim();
  // External configured payment link vs. internal fallback route.
  // Observation markers (GIP-1-B) are declarative and additive: they bind this
  // element to the Primary Commerce CTA surface so the ObservationProvider emits
  // commerce.checkout.started on click. They do not change the CTA's behavior.
  if (ctaConfigured) {
    return (
      <a
        href={ctaHref}
        className={classes}
        style={{ background: accent, color: bg }}
        data-observe-surface="commerce-cta"
        data-observe-product="ai-engineering-starter-kit"
      >
        Get the Starter Kit
      </a>
    );
  }
  return (
    <Link
      href={ctaHref}
      className={classes}
      style={{ background: accent, color: bg }}
      data-observe-surface="commerce-cta"
      data-observe-product="ai-engineering-starter-kit"
    >
      Get the Starter Kit
    </Link>
  );
}

/** Shown under a CTA only while no payment link is configured (unchanged from the 1.0.3 page). */
export function CtaFallbackNote() {
  if (ctaConfigured) return null;
  return (
    <p className="text-xs leading-relaxed max-w-md" style={{ color: textMuted }}>
      Secure checkout is being finalized. Contact us to reserve your copy and we&apos;ll send your
      payment link directly.
    </p>
  );
}
