import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  YEAR_END_SALE_URL,
  isYearEndSaleActive,
} from "../lib/yearEndSale.ts";

const read = (rel) =>
  readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

test("the year-end sale stays active through 31 December 2026 in Slovakia", () => {
  assert.equal(isYearEndSaleActive(new Date("2026-12-31T22:59:59.999Z")), true);
  assert.equal(isYearEndSaleActive(new Date("2026-12-31T23:00:00.000Z")), false);
});

test("the homepage promotion links to the live sale page and explains the terms", () => {
  const component = read("../components/home/YearEndSaleBanner.tsx");

  assert.equal(YEAR_END_SALE_URL, "https://skinderma.sk/akcia-20/");
  assert.match(component, /20 % zľava na domáce krémy a séra/);
  assert.match(component, /31\. 12\. 2026/);
  assert.match(component, /VIP\/B2B/);
  assert.match(component, /aria-label="Akcia do konca roka"/);
  assert.doesNotMatch(component, /<dialog|fixed inset-0/);
});

test("the Slovak homepage renders the promotion before the hero", () => {
  const page = read("../app/page.tsx");
  const banner = page.indexOf("<YearEndSaleBanner />");
  const hero = page.indexOf("<Hero ");

  assert.ok(banner > -1, "homepage is missing the sale banner");
  assert.ok(hero > banner, "sale banner should appear before the hero");
});
