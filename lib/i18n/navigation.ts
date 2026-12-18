import { localizedPath, type Locale } from "./config";
import { getDictionary } from "./dictionaries/index";

export type MenuItem = {
  href: string | null;
  label: string;
  /** Commerce / apex link — rendered as a plain anchor, never locale-prefixed. */
  external?: boolean;
  children?: { href: string; label: string; external?: boolean }[];
};

export function buildMenu(locale: Locale): MenuItem[] {
  const dict = getDictionary(locale);
  const p = (segment: string) => localizedPath(locale, segment);

  return [
    { href: p("/"), label: dict.nav.home },
    { href: "https://skinderma.sk/obchod/", label: dict.nav.shop, external: true },
    {
      href: "https://skinderma.sk/product-category/starostlivost-o-plet/",
      label: dict.nav.skincare,
      external: true,
      children: dict.nav.skincareChildren.map((c) => ({ ...c, href: `https://skinderma.sk${c.href}/`, external: true })),
    },
    {
      href: null,
      label: dict.nav.forPros,
      external: true,
      children: dict.nav.forProsChildren.map((c) => ({ ...c, href: `https://skinderma.sk${c.href}/`, external: true })),
    },
    { href: p("/o-nas"), label: dict.nav.about },
    { href: p("/kontakt"), label: dict.nav.contact },
    { href: p("/blog"), label: dict.nav.news },
  ];
}
