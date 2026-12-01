export const YEAR_END_SALE_URL = "https://skinderma.sk/akcia-20/";

const YEAR_END_SALE_END = new Date("2026-12-31T22:59:59.999Z");

export function isYearEndSaleActive(now = new Date()) {
  return now <= YEAR_END_SALE_END;
}
