import Image from "next/image";
import Link from "next/link";
import type { WCProduct } from "@/types/woocommerce";
import { wooProductUrl, formatPriceWithVat, formatPrice } from "@/lib/woocommerce";
import { AddToCartBtn } from "@/components/cart/AddToCartBtn";

export default function ProductCard({ product }: { product: WCProduct }) {
  const image = product.images?.[0];
  const category = product.categories?.[0];

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e2cf] bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link
        href={wooProductUrl(product.slug)}
        className="relative block aspect-square overflow-hidden bg-[#e2e2cf]"
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt || product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e2e2cf] to-[#dfdfdf] p-6 text-center">
            <span className="line-clamp-4 text-sm font-medium text-black/70">
              {product.name}
            </span>
          </div>
        )}
        {category && (
          <span className="absolute left-3 top-3 rounded-full bg-[#e2e2cf] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#646467]">
            {category.name}
          </span>
        )}
        {product.on_sale && (
          <span className="absolute right-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Akcia
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={wooProductUrl(product.slug)}>
          <h3 className="line-clamp-2 text-base font-semibold text-black transition-colors group-hover:text-[#646467]">
            {product.name}
          </h3>
        </Link>

        <div className="flex flex-col gap-0.5">
          {product.on_sale && product.regular_price ? (
            <>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-black">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-[#646467] line-through">
                  {formatPrice(product.regular_price)}
                </span>
              </div>
              <span className="text-xs text-[#646467]">
                (s DPH {formatPriceWithVat(product.price)})
              </span>
            </>
          ) : (
            <>
              <span className="text-lg font-bold text-black">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs text-[#646467]">
                (s DPH {formatPriceWithVat(product.price)})
              </span>
            </>
          )}
        </div>

        <div className="mt-auto pt-2">
          <AddToCartBtn
            productId={product.id}
            inStock={product.stock_status === "instock"}
          />
        </div>
      </div>
    </div>
  );
}
