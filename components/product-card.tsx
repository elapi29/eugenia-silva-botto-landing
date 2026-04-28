import Image from "next/image"
import Link from "next/link"

import type { Product } from "@/lib/products"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#111827] transition-transform duration-300 hover:-translate-y-1 hover:border-[#c9a86a]/40"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0b1220]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#f6e7c8] backdrop-blur">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#c9a86a]">
              {product.category}
            </p>
            <h3 className="mt-1 text-xl text-[#f8f0e3]">{product.name}</h3>
          </div>
          <p className="text-sm text-[#f6e7c8]">{product.priceLabel}</p>
        </div>

        <p className="text-sm leading-6 text-[#cfd6e4]">
          {product.shortDescription}
        </p>

        <span className="inline-flex text-sm font-medium text-[#f6e7c8]">
          Ver producto →
        </span>
      </div>
    </Link>
  )
}
