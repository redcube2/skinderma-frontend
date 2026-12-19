import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import config from "../next.config.mjs";
import { carouselProducts } from "../lib/link-hub.ts";

const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("legacy product links bypass the ambiguous /produkt/ attachment path", async () => {
  const rules = await config.redirects();
  for (const [source, destination] of [
    ["/produkty/:slug", "https://skinderma.sk/product/:slug/"],
    ["/produkty", "https://skinderma.sk/obchod/"],
  ]) {
    const index = rules.findIndex(r => r.source === source && !r.has);
    assert.ok(index >= 0, source);
    assert.ok(index < rules.findIndex(r => r.has && r.source === "/produkty"));
    assert.equal(rules[index].statusCode, 301);
    assert.equal(rules[index].destination, destination);
  }
});

test("Woo owns product URLs; www retains localized content and blog entries", () => {
  const sitemap = source("app/sitemap.ts");
  assert.doesNotMatch(sitemap, /getAllProductSlugs|\/produkty\b/);
  for (const entries of ["localizedContentEntries(now)", "postUrls", "blogCategoryUrls"]) {
    assert.ok(sitemap.includes("..." + entries));
  }
});

test("the carousel links to the two matching Woo products, not a pack or www redirect", () => {
  assert.deepEqual(carouselProducts.slice(0, 2).map(p => p.href), [
    "https://skinderma.sk/product/pdrn-serum-pdrn-serum-30-ml/",
    "https://skinderma.sk/product/peptide-booster-peptide-booster-30-ml/",
  ]);
});

for (const path of ["components/product/ProductCard.tsx", "components/home/FeaturedProducts.tsx"]) {
  test(path + " uses direct URLs for both product links", () => {
    const card = source(path);
    assert.doesNotMatch(card, /\/produkty\//);
    assert.equal(card.match(/href=\{wooProductUrl\(product.slug\)\}/g)?.length, 2);
    if (path.includes("ProductCard")) assert.match(card, /<AddToCartBtn/);
  });
}

test("the old catalog entry point is not used by home CTAs", () => {
  for (const component of ["ParallaxSection", "SkiniaPromo"]) {
    assert.match(source("components/home/" + component + ".tsx"), /href="https:\/\/skinderma\.sk\/obchod\/"/);
  }
});

test("the product URL builder keeps the pack on Woo, not its similarly named photo", async () => {
  const { wooProductUrl } = await import("../lib/woocommerce.ts");
  assert.equal(wooProductUrl("peptide-booster-pack"), "https://skinderma.sk/product/peptide-booster-pack/");
});
