import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  PUBLIC_SHOP_CACHE_CONTROL,
  PUBLIC_SHOP_CACHE_SECONDS,
  createTtlCache,
} from "./public-cache.ts";

describe("public shop cache", () => {
  it("returns a stored value until the TTL expires", () => {
    const cache = createTtlCache<string>(60_000);
    cache.set("menu", 1_000);
    assert.equal(cache.get(1_000), "menu");
    assert.equal(cache.get(60_999), "menu");
    assert.equal(cache.get(61_000), null);
  });

  it("drops the value immediately when cleared", () => {
    const cache = createTtlCache<string>(60_000);
    cache.set("menu", 1_000);
    cache.clear();
    assert.equal(cache.get(1_001), null);
  });

  it("asks the CDN to cache public pages for one minute", () => {
    assert.equal(PUBLIC_SHOP_CACHE_SECONDS, 60);
    assert.match(PUBLIC_SHOP_CACHE_CONTROL, /s-maxage=60/);
    assert.match(PUBLIC_SHOP_CACHE_CONTROL, /stale-while-revalidate=300/);
    assert.match(PUBLIC_SHOP_CACHE_CONTROL, /public/);
  });
});
