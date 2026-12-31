/** CDN + in-process cache for public menu and shop flags. Orders never go here. */
export const PUBLIC_SHOP_CACHE_SECONDS = 60;
export const PUBLIC_SHOP_STALE_SECONDS = 300;

export const PUBLIC_SHOP_CACHE_CONTROL = `public, max-age=0, s-maxage=${PUBLIC_SHOP_CACHE_SECONDS}, stale-while-revalidate=${PUBLIC_SHOP_STALE_SECONDS}`;

export const PUBLIC_PAGE_HEADERS = {
  "Cache-Control": PUBLIC_SHOP_CACHE_CONTROL,
} as const;

type Slot<T> = { at: number; value: T };

export function createTtlCache<T>(ttlMs: number) {
  let slot: Slot<T> | null = null;
  return {
    get(now = Date.now()): T | null {
      if (!slot) return null;
      if (now - slot.at >= ttlMs) {
        slot = null;
        return null;
      }
      return slot.value;
    },
    set(value: T, now = Date.now()) {
      slot = { at: now, value };
    },
    clear() {
      slot = null;
    },
  };
}
