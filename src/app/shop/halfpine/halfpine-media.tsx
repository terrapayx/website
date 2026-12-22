// Halfpine product media: the slots for plan §3.2 (real screenshots of the released workbook with
// its fictional example data, and the ~45 s screen-recorded demo). Niko provides the files; the A3
// evidence crops are NOT used (they show a cursor and a selection handle).
//
// With no files listed, the page renders no media section at all: no empty frame, no placeholder
// image. To add media: put the files under public/shop/halfpine/ and list them here. Every image
// needs real alt text (a test fails on an empty one), and the demo needs a text description; it
// must have NO audio track (check with ffprobe), or it needs captions (WCAG 1.2.2).
//
// Screenshots (ae, 2026-12-21, evidence/halfpine-pinterest-2026-12-21/product-screenshots/): the
// read-only Sheets preview of the released 1.0.0 master, no cursor, selection or headers. Converted
// to lossless WebP (cwebp -lossless -z 9). Every figure is the workbook's fictional example data,
// so each caption says so. 05-month.webp is ae's re-capture 05-month-v2.png (sha12 f70a9625492a,
// README-ADDENDUM-1): same figures, "Planned minus spent" no longer clipped. The full Year tab is not used (a clipped label, and averages over the
// empty months); the chart is. Spending and Setup are not shown either (UX test 2026-12-21: at phone
// width they scale to about 0.22x and are unreadable, and Income already shows the logging). Each
// image opens full size on tap.

import type { ReactNode } from 'react';

export interface HalfpineScreenshot {
  /** Path under public/, e.g. '/shop/halfpine/month.png'. */
  src: string;
  /** Intrinsic size, so the layout does not shift while the image loads. */
  width: number;
  height: number;
  /** What the screenshot shows, in words (read by screen readers). */
  alt: string;
  /** Optional visible caption. */
  caption?: string;
}

export interface HalfpineDemo {
  /** Path under public/, e.g. '/shop/halfpine/demo.mp4' (H.264 MP4). */
  src: string;
  /** Still frame shown before playback, e.g. '/shop/halfpine/demo-poster.png'. */
  poster: string;
  width: number;
  height: number;
  /** What happens in the video, in words (the video is silent). */
  description: string;
}

/** Screenshots of the released workbook (1.0.0), in page order. */
export const HALFPINE_SCREENSHOTS: readonly HalfpineScreenshot[] = [
  {
    src: '/shop/halfpine/05-month.webp',
    width: 1316,
    height: 907,
    alt: 'The Month tab for December 2026, with example data: received 3,250.00, planned 2,450.00, left to plan 800.00 and spent 1,607.55; bills due 1,502.99, paid 1,318.00, two not yet paid; then planned, spent and planned minus spent for each category.',
    caption: 'Month tab. Example data.',
  },
  {
    src: '/shop/halfpine/02-income.webp',
    width: 1080,
    height: 496,
    alt: 'The Income tab, with example data: one row per payment with its date, source and amount, from October to December 2026, such as employer paychecks of 1,450.00 and client invoices of 350.00 to 1,200.00.',
    caption: 'Income tab. Example data.',
  },
  {
    src: '/shop/halfpine/04-bills.webp',
    width: 904,
    height: 216,
    alt: 'The Bills tab for December 2026, with example data: Rent and Car insurance marked paid with a date; Electric and Phone not yet paid and highlighted.',
    caption: 'Bills tab. Example data.',
  },
  {
    src: '/shop/halfpine/06-year-chart.webp',
    width: 1376,
    height: 544,
    alt: 'The Year chart, Income received by month, with example data: bars for October (4,950.00), November (4,185.50) and December (3,250.00); January to September are empty.',
    caption: 'Year chart. Example data.',
  },
];

/** Slot: the ~45 s demo (Niko records it; ae supplies the file and its poster frame). null until then. */
export const HALFPINE_DEMO: HalfpineDemo | null = null;

export function HalfpineMedia({
  screenshots,
  demo,
  ruleColor,
  mutedColor,
  after,
}: {
  screenshots: readonly HalfpineScreenshot[];
  demo: HalfpineDemo | null;
  ruleColor: string;
  mutedColor: string;
  /** Rendered after the media (the page passes its buy button), so the section ends on an action. */
  after?: ReactNode;
}) {
  if (screenshots.length === 0 && demo === null) return null;
  return (
    <section aria-labelledby="see-it" className="mt-12">
      <h2 id="see-it" className="text-lg font-semibold">
        See it working
      </h2>
      {demo && (
        <figure className="mt-4">
          <video
            className="w-full rounded-xl border"
            style={{ borderColor: ruleColor }}
            src={demo.src}
            poster={demo.poster}
            width={demo.width}
            height={demo.height}
            controls
            muted
            playsInline
            preload="none"
            aria-label="Halfpine demo video"
            aria-describedby="demo-description"
          />
          <figcaption id="demo-description" className="mt-2 text-sm leading-relaxed" style={{ color: mutedColor }}>
            {demo.description}
          </figcaption>
        </figure>
      )}
      {screenshots.map((s) => (
        <figure key={s.src} className="mt-6">
          {/* Tap or click to open the full-size image: the sheets are wide, so at phone width the
              inline image is an overview and the full image is the readable copy. */}
          <a
            href={s.src}
            className="block rounded-xl border bg-white p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E4A3B]"
            style={{ borderColor: ruleColor }}
            aria-label={`Open the full-size image: ${s.caption ?? s.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain img, sized */}
            <img
              className="h-auto w-full rounded-md"
              src={s.src}
              width={s.width}
              height={s.height}
              alt={s.alt}
              loading="lazy"
              decoding="async"
            />
          </a>
          {s.caption && (
            <figcaption
              className="mt-2 flex items-center justify-between gap-3 text-sm leading-relaxed"
              style={{ color: mutedColor }}
            >
              <span>{s.caption}</span>
              {/* Visual cue that the image opens full size (the link itself is named for AT). */}
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" />
              </svg>
            </figcaption>
          )}
        </figure>
      ))}
      {after && <div className="mt-8">{after}</div>}
    </section>
  );
}
