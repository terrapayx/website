// Halfpine product media: the slots for plan §3.2 (real screenshots of the released workbook with
// its fictional example data, and the ~45 s screen-recorded demo). Niko provides the files; the A3
// evidence crops are NOT used (they show a cursor and a selection handle).
//
// Until files are added below, the page renders no media section at all: no empty frame, no
// placeholder image. To add media: put the files under public/shop/halfpine/ and list them here.
// Every image needs real alt text, and the demo needs a text description (it has no audio).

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

/** Slot: screenshots of the released workbook (1.0.0), in page order. Empty until Niko provides them. */
export const HALFPINE_SCREENSHOTS: readonly HalfpineScreenshot[] = [];

/** Slot: the ~45 s demo. null until Niko provides it. */
export const HALFPINE_DEMO: HalfpineDemo | null = null;

export function HalfpineMedia({
  screenshots,
  demo,
  ruleColor,
  mutedColor,
}: {
  screenshots: readonly HalfpineScreenshot[];
  demo: HalfpineDemo | null;
  ruleColor: string;
  mutedColor: string;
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
            aria-describedby="demo-description"
          />
          <figcaption id="demo-description" className="mt-2 text-sm leading-relaxed" style={{ color: mutedColor }}>
            {demo.description}
          </figcaption>
        </figure>
      )}
      {screenshots.map((s) => (
        <figure key={s.src} className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain img, sized */}
          <img
            className="h-auto w-full rounded-xl border"
            style={{ borderColor: ruleColor }}
            src={s.src}
            width={s.width}
            height={s.height}
            alt={s.alt}
            loading="lazy"
            decoding="async"
          />
          {s.caption && (
            <figcaption className="mt-2 text-sm leading-relaxed" style={{ color: mutedColor }}>
              {s.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </section>
  );
}
