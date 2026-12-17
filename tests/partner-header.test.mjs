import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = path => readFileSync(path, "utf8");
const plugin = "wordpress/skinderma-contact-bar/";
test("site and shop: one contact strip with telephone, email and application anchor", () => {
  for (const file of ["app/layout.tsx", plugin + "skinderma-contact-bar.php"]) {
    const html = source(file);
    for (const target of ["tel:+421905108641", "mailto:info@skinderma.sk", "#ziadost"]) {
      assert.equal(html.split(target).length - 1, 1, file + " " + target);
    }
    assert.ok(html.includes("skd-contact__email"));
  }
  assert.ok(source(plugin + "skinderma-contact-bar.php").includes("https://www.skinderma.sk/partnerstvo#ziadost"));
});
test("shop spacing targets archives, not cart or checkout", () => {
  const css = source(plugin + "shop.css");
  assert.match(css, /\.ast-woo-shop-archive #primary/);
  assert.match(css, /\.ast-woo-shop-archive #secondary/);
  assert.doesNotMatch(css, /woocommerce-(cart|checkout)/);
});
