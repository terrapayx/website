// Internal-traffic marker (Marcus, 2026-12-17; kit weekly snapshot exclusions).
//
// Our own visits (Niko's browsers, the Lead's live readbacks) were counted as visitors, and the
// visitor-id exclusion list went stale whenever a browser's storage changed. This marker lets a
// browser opt ITSELF out of the counts:
//
//   - visiting any page with `?tpx_internal=1` sets a first-party localStorage flag;
//   - `?tpx_internal=0` turns it off (stored as '0': StorageLike has no remove);
//   - every later event from that browser carries `metadata.internal: true`, and downstream
//     counts (evidence/kit-weekly/snapshot.py) exclude those events.
//
// Privacy-neutral: it records nothing new about anyone. It only labels events from a browser
// whose user set the flag, and the flag never leaves that browser except as this one boolean.
// Storage failures are ignored: an unmarked event is always preferable to a broken page.

import type { LocationLike } from './attribution';
import type { StorageLike } from './identity';

export const INTERNAL_STORAGE_KEY = 'txp.observation.internal';
export const INTERNAL_QUERY_PARAM = 'tpx_internal';

/**
 * Apply `?tpx_internal=1|0` from the current URL (if present), then report whether this browser
 * is marked internal. Only the exact values '1' and '0' do anything.
 */
export function isInternalBrowser(local: StorageLike, location: Pick<LocationLike, 'search'>): boolean {
  try {
    const value = new URLSearchParams(location.search).get(INTERNAL_QUERY_PARAM);
    if (value === '1') local.setItem(INTERNAL_STORAGE_KEY, '1');
    else if (value === '0') local.setItem(INTERNAL_STORAGE_KEY, '0');
    return local.getItem(INTERNAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}
