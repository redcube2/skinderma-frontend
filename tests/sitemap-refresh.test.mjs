import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");

test("sitemap is served at request time, not frozen into a static deployment", () => {
  assert.match(source, /^export const dynamic = ["']force-dynamic["'];/m);
});

test("a failed WordPress fetch must not publish a successful sitemap without the blog", () => {
  assert.doesNotMatch(source, /get(?:BlogCategories|Posts)\(.*\)\.catch\(/);
});
