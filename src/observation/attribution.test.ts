import { describe, expect, it } from 'vitest';
import {
  ATTRIBUTION_KEY,
  deriveAttribution,
  getOrCaptureAttribution,
  landedEventContext,
  landedMetadata,
  UTM_CONTENT_MAX,
  type LocationLike,
} from './attribution';
import type { StorageLike } from './identity';

function fakeStorage(initial: Record<string, string> = {}): StorageLike & {
  data: Record<string, string>;
} {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
  };
}

const here: LocationLike = { search: '', hostname: 'terrapayx.com' };

describe('deriveAttribution', () => {
  it('prefers UTM parameters over the referrer', () => {
    const a = deriveAttribution(
      { search: '?utm_source=newsletter&utm_medium=email&utm_campaign=launch', hostname: 'terrapayx.com' },
      'https://l.instagram.com/',
    );
    expect(a).toEqual({ source: 'newsletter', medium: 'email', campaignId: 'launch' });
  });

  it('falls back to the referrer host for an off-site arrival', () => {
    expect(deriveAttribution(here, 'https://l.instagram.com/')).toEqual({
      source: 'l.instagram.com',
      medium: 'referral',
    });
  });

  it('treats an on-site referrer as direct — internal navigation is not acquisition', () => {
    expect(deriveAttribution(here, 'https://terrapayx.com/articles')).toEqual({
      source: 'direct',
      medium: 'none',
    });
  });

  it.each([
    ['no referrer', ''],
    ['a malformed referrer', 'not-a-url'],
  ])('falls back to direct for %s', (_label, referrer) => {
    expect(deriveAttribution(here, referrer)).toEqual({ source: 'direct', medium: 'none' });
  });

  /**
   * Real arrivals seen on 2026-07-28 came from `android-app://…`, which has no
   * meaningful hostname. It must degrade to a usable value, not throw.
   */
  it('handles an app-scheme referrer without throwing', () => {
    const a = deriveAttribution(here, 'android-app://com.google.android.googlequicksearchbox/');
    expect(a.source).toBeTruthy();
    expect(a.medium).toBeTruthy();
  });
});

describe('getOrCaptureAttribution', () => {
  it('captures and persists the first touch', () => {
    const s = fakeStorage();
    const a = getOrCaptureAttribution(s, here, 'https://l.instagram.com/');
    expect(a).toEqual({ source: 'l.instagram.com', medium: 'referral' });
    expect(JSON.parse(s.data[ATTRIBUTION_KEY])).toEqual(a);
  });

  /**
   * FIRST-touch, held at the visitor level and inherited forward. This is the
   * behaviour that made two sessions arriving from the Google app report
   * `l.instagram.com` in the 2026-07-28 window — working as specified, not a
   * defect, but the reason the funnel's source counts are not per-visit channel
   * data. Pinned here so nobody "fixes" it into last-touch by accident.
   */
  it('keeps the first touch when a later visit arrives from somewhere else', () => {
    const s = fakeStorage();
    const first = getOrCaptureAttribution(s, here, 'https://l.instagram.com/');
    const later = getOrCaptureAttribution(
      s,
      here,
      'android-app://com.google.android.googlequicksearchbox/',
    );
    expect(later).toEqual(first);
    expect(later.source).toBe('l.instagram.com');
  });

  it('keeps the first touch even when a later visit carries UTM parameters', () => {
    const s = fakeStorage();
    getOrCaptureAttribution(s, here, 'https://l.instagram.com/');
    const later = getOrCaptureAttribution(
      s,
      { search: '?utm_source=newsletter&utm_medium=email', hostname: 'terrapayx.com' },
      '',
    );
    expect(later.source).toBe('l.instagram.com');
  });

  it('re-captures when the stored value is corrupt rather than failing', () => {
    const s = fakeStorage({ [ATTRIBUTION_KEY]: '{not json' });
    expect(getOrCaptureAttribution(s, here, 'https://l.instagram.com/')).toEqual({
      source: 'l.instagram.com',
      medium: 'referral',
    });
  });
});

describe('landedMetadata (utm_content on acquisition.visit.landed; M-1 option B)', () => {
  it('records the per-placement code as metadata.utmContent', () => {
    expect(landedMetadata('?utm_campaign=m1&utm_content=h-w01-03')).toEqual({
      utmContent: 'h-w01-03',
    });
  });

  it('records nothing when utm_content is absent, empty or whitespace', () => {
    expect(landedMetadata('?utm_campaign=m1')).toBeUndefined();
    expect(landedMetadata('?utm_content=')).toBeUndefined();
    expect(landedMetadata('?utm_content=%20%20')).toBeUndefined();
    expect(landedMetadata('')).toBeUndefined();
  });

  it('trims and caps the value without rejecting it', () => {
    expect(landedMetadata('?utm_content=%20l0-test%20')).toEqual({ utmContent: 'l0-test' });
    const long = 'x'.repeat(UTM_CONTENT_MAX + 50);
    expect(landedMetadata(`?utm_content=${long}`)?.utmContent).toHaveLength(UTM_CONTENT_MAX);
  });

  it('is not part of first-touch attribution', () => {
    const storage = fakeStorage();
    const a = getOrCaptureAttribution(
      storage,
      { search: '?utm_campaign=m1&utm_content=h-w01-03', hostname: 'terrapayx.com' },
      '',
    );
    expect(a).not.toHaveProperty('utmContent');
    expect(JSON.stringify(a)).not.toContain('h-w01-03');
  });
});

describe('landedEventContext (what the provider emits on acquisition.visit.landed)', () => {
  const page = { url: 'https://terrapayx.com/shop/halfpine/?utm_content=h-w01-03', path: '/shop/halfpine/' };

  it('carries the page and metadata.utmContent when utm_content is present', () => {
    expect(landedEventContext(page, '?utm_campaign=m1&utm_content=h-w01-03')).toEqual({
      page,
      metadata: { utmContent: 'h-w01-03' },
    });
  });

  it('carries only the page when there is no utm_content (no empty metadata)', () => {
    expect(landedEventContext(page, '?utm_campaign=m1')).toEqual({ page });
  });
});
