import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const src = readFileSync(new URL("../lib/woocommerce.ts", import.meta.url), "utf8");

test("WooCommerce product data revalidates every five minutes", () => {
  assert.match(src, /export const PRODUCT_REVALIDATE_SECONDS = 300;/);
  assert.ok(!/revalidate:\s*3600\b/.test(src));
});

test("product fetches share the short product revalidation constant", () => {
  const uses = src.match(/revalidate: PRODUCT_REVALIDATE_SECONDS/g) ?? [];

  assert.equal(uses.length, 5);
});
