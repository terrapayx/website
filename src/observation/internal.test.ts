import { describe, expect, it } from 'vitest';
import { ObservationClient } from './client';
import { INTERNAL_STORAGE_KEY, isInternalBrowser } from './internal';
import { validateObservationEvent } from './validate';
import type { StorageLike } from './identity';

function memory(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => {
      data.set(k, v);
    },
  };
}

function client(search: string, local = memory()) {
  const emitted: unknown[] = [];
  const location = { search, hostname: 'terrapayx.com' };
  const c = new ObservationClient({
    local,
    session: memory(),
    location,
    referrer: '',
    adapter: {
      name: 'test',
      emit: (e) => {
        emitted.push(e);
      },
    },
    now: () => Date.UTC(2026, 11, 17, 12, 0, 0),
    uuid: () => '00000000-0000-4000-8000-000000000001',
  });
  return { c, local, location, emitted };
}

describe('isInternalBrowser (internal-traffic marker)', () => {
  it('?tpx_internal=1 sets the flag; later calls without the parameter stay internal', () => {
    const local = memory();
    expect(isInternalBrowser(local, { search: '?tpx_internal=1' })).toBe(true);
    expect(local.data.get(INTERNAL_STORAGE_KEY)).toBe('1');
    expect(isInternalBrowser(local, { search: '' })).toBe(true);
  });

  it('?tpx_internal=0 turns it off', () => {
    const local = memory();
    isInternalBrowser(local, { search: '?tpx_internal=1' });
    expect(isInternalBrowser(local, { search: '?tpx_internal=0' })).toBe(false);
    expect(isInternalBrowser(local, { search: '' })).toBe(false);
  });

  it('an unmarked browser and any other value are not internal, and nothing is stored', () => {
    for (const search of ['', '?utm_source=x', '?tpx_internal=true', '?tpx_internal=', '?tpx_internal=11']) {
      const local = memory();
      expect(isInternalBrowser(local, { search })).toBe(false);
      expect(local.data.size).toBe(0);
    }
  });

  it('storage that throws: not internal, never throws', () => {
    const broken: StorageLike = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    };
    expect(isInternalBrowser(broken, { search: '?tpx_internal=1' })).toBe(false);
  });
});

describe('ObservationClient with the marker', () => {
  it('an unmarked browser: events are unchanged (no metadata added)', () => {
    const { c } = client('');
    expect(c.buildEvent('engagement.page.viewed', { page: { path: '/' } }).metadata).toBeUndefined();
  });

  it('a marked browser: every event carries metadata.internal true, existing metadata kept, and it still validates', () => {
    const { c, location, emitted } = client('?tpx_internal=1');
    const first = c.emit('acquisition.visit.landed', { page: { path: '/' }, metadata: { utmContent: 'pin-1' } });
    expect(first?.metadata).toEqual({ utmContent: 'pin-1', internal: true });
    location.search = '';
    const later = c.emit('commerce.checkout.started', { resource: { type: 'product', id: 'ai-engineering-starter-kit' } });
    expect(later?.metadata).toEqual({ internal: true });
    expect(emitted).toHaveLength(2);
    expect(validateObservationEvent(later as never).valid).toBe(true);
  });
});
