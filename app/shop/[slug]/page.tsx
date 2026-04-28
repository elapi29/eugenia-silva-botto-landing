import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getProductBySlug, getProducts } from "@/lib/products"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return getProducts().map((product) => ({
    slug: product.slug
  }))
}

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@eugeniasilvabotto.com"

  return (
    <main className="min-h-screen bg-[#0b1220] text-[#f8f0e3]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <Link
          href="/shop"
          className="text-sm text-[#c9a86a] transition hover:text-[#f6e7c8]"
        >
          ← Volver al shop
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <section className="space-y-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/10 bg-[#111827]">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {product.images.slice(1).map((image, index) => (
                <div
                  key={`${product.slug}-${index}`}
                  className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10 bg-[#111827]"
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 2}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="lg:pt-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#c9a86a]">
              {product.category}
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl">{product.name}</h1>

            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-full border border-[#c9a86a]/30 px-4 py-2 text-sm text-[#f6e7c8]">
                {product.priceLabel}
              </span>
              {product.badge ? (
                <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-[#cfd6e4]">
                  {product.badge}
                </span>
              ) : null}
            </div>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#cfd6e4]">
              {product.description}
            </p>

            <div className="mt-8">
              <h2 className="text-sm uppercase tracking-[0.18em] text-[#c9a86a]">
                Materiales
              </h2>
              <ul className="mt-4 space-y-3 text-[#e5e7eb]">
                {product.materials.map((material) => (
                  <li
                    key={material}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    {material}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={`mailto:${contactEmail}?subject=Consulta%20por%20${encodeURIComponent(product.name)}`}
                className="inline-flex items-center justify-center rounded-full bg-[#c9a86a] px-6 py-3 text-sm font-medium text-[#0b1220] transition hover:opacity-90"
              >
                Consultar por email
              </a>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-[#f8f0e3] transition hover:border-[#c9a86a]/40 hover:bg-white/[0.03]"
              >
                Volver al inicio
              </Link>
            </div>

            <div className="mt-10 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#c9a86a]">
                Nota
              </p>
              <p className="mt-3 text-sm leading-7 text-[#cfd6e4]">
                Esta ficha es una demo para validar estructura, tono visual, orden de imágenes
                y jerarquía de información. Después se reemplaza por catálogo real, precios
                definitivos y backend de compra.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
