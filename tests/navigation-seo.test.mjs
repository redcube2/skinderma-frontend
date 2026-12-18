import test from "node:test";
import assert from "node:assert/strict";
import config from "../next.config.mjs";
import { locales } from "../lib/i18n/config.ts";
import { getDictionary } from "../lib/i18n/dictionaries/index.ts";

test("old mask link redirects permanently to the canonical Woo category", async () => {
  const rule = (await config.redirects()).find(r => r.source === "/product-category/pletove-masky" && !r.has);
  assert.equal(rule?.destination, "https://skinderma.sk/product-category/masky/");
  assert.equal(rule.statusCode, 301);
  assert.equal(rule.permanent, undefined);
});

for (const locale of locales) test(locale + ": professional menu keeps all categories and no dead parent", async () => {
  const { buildMenu } = await import("../lib/i18n/navigation.ts");
  const items = buildMenu(locale);
  const pro = items.find(item => item.label === getDictionary(locale).nav.forPros);
  assert.equal(pro.href, null);
  assert.equal(pro.children.length, 7);
  assert.ok(pro.children.some(c => c.href === "https://skinderma.sk/product-category/masky/"));
  for (const item of items) {
    for (const link of [item, ...(item.children ?? [])]) {
      if (link.external && link.href) {
        assert.match(link.href, /^https:\/\/skinderma\.sk\/(?:obchod|product-category\/[a-z0-9-]+)\/$/);
        assert.doesNotMatch(link.href, /pre-profesionalov|pletove-masky|pre-salony/);
      }
    }
  }
});
