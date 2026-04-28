import Link from "next/link"

import { ProductCard } from "@/components/product-card"
import { getProducts } from "@/lib/products"

export const dynamic = "force-static"

export default function ShopPage() {
  const products = getProducts()

  return (
    <main className="min-h-screen bg-[#0b1220] text-[#f8f0e3]">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86a]">
            Shop preview
          </p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-4xl leading-tight md:text-6xl">
                Colección demo para validar orden, producto y narrativa visual.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#cfd6e4] md:text-lg">
                Esta sección está pensada para avanzar rápido con imágenes reales,
                estructura de e-commerce y placeholders de precio antes de integrar
                compra real.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex rounded-full border border-[#c9a86a]/40 px-5 py-3 text-sm text-[#f6e7c8] transition hover:bg-[#c9a86a]/10"
            >
              Volver al home
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl">Productos destacados</h2>
            <p className="mt-2 text-sm leading-6 text-[#cfd6e4]">
              Primera versión navegable para mostrarle a la clienta con el material actual.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#c9a86a]">
            {products.length} items
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}
