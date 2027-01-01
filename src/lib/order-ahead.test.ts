import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseOrderAheadUrl } from "./order-ahead.ts";

describe("order ahead URL", () => {
  it("hides the button when the config value is empty", () => {
    assert.equal(parseOrderAheadUrl(""), null);
    assert.equal(parseOrderAheadUrl("   "), null);
    assert.equal(parseOrderAheadUrl(undefined), null);
  });

  it("accepts an http(s) SumUp ordering URL", () => {
    assert.equal(
      parseOrderAheadUrl("https://www.sumup.com/order/butty"),
      "https://www.sumup.com/order/butty",
    );
    assert.equal(
      parseOrderAheadUrl("  https://pay.sumup.com/b2c/example  "),
      "https://pay.sumup.com/b2c/example",
    );
  });

  it("rejects values that would make a broken link", () => {
    assert.equal(parseOrderAheadUrl("not-a-url"), null);
    assert.equal(parseOrderAheadUrl("/menu"), null);
    assert.equal(parseOrderAheadUrl("javascript:alert(1)"), null);
  });
});
