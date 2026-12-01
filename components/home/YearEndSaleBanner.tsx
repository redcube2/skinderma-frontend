import {
  YEAR_END_SALE_URL,
  isYearEndSaleActive,
} from "@/lib/yearEndSale";

export function YearEndSaleBanner() {
  if (!isYearEndSaleActive()) return null;

  return (
    <section
      aria-label="Akcia do konca roka"
      className="border-b border-white/15 bg-black text-white"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/65">
            Akcia do konca roka
          </p>
          <p className="mt-1 text-lg font-semibold leading-snug sm:text-xl">
            20 % zľava na domáce krémy a séra
          </p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">
            Platí do 31. 12. 2026. Zľava sa nekombinuje s VIP/B2B cenami.
          </p>
        </div>
        <a
          href={YEAR_END_SALE_URL}
          className="inline-flex min-h-11 shrink-0 items-center justify-center border border-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Pozrieť akciu
        </a>
      </div>
    </section>
  );
}
