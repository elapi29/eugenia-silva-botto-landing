import Image from "next/image";
import Link from "next/link";

import { SocialLinks } from "@/components/social-links";
import { WaitlistForm } from "@/components/waitlist-form";
import { getFeaturedProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <main className="min-h-screen bg-[#0b1220] text-[#f8f0e3]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,168,106,0.16),transparent_38%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#c9a86a]">
              Joyería escultórica
            </p>

            <h1 className="mt-5 max-w-3xl text-5xl leading-none md:text-7xl">
              Formas orgánicas, brillo dorado y un imaginario entre desierto y noche.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#cfd6e4] md:text-lg">
              Eugenia Silva Botto desarrolla piezas de gesto escultórico con una
              sensibilidad cálida, sobria y contemporánea. Esta primera versión
              presenta el universo visual de la marca y una preview de shop para
              validar dirección estética, producto y narrativa.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full bg-[#c9a86a] px-6 py-3 text-sm font-medium text-[#0b1220] transition hover:opacity-90"
              >
                Shop preview
              </Link>
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm text-[#f8f0e3] transition hover:border-[#c9a86a]/40 hover:bg-white/[0.03]"
              >
                Sumarme a la lista
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-[#cfd6e4]">
              <span className="rounded-full border border-white/10 px-4 py-2">
                Sculptural jewelry
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                Desert luxury
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                Limited pieces
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] border border-white/10 bg-[#111827]">
              <Image
                src={`${siteConfig.basePath}/images/hero-necklace.png`}
                alt="Collar escultórico dorado de Eugenia Silva Botto"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86a]">
              Featured pieces
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              Una selección inicial para ver cómo conviven producto, precio y atmósfera.
            </h2>
          </div>

          <Link
            href="/shop"
            className="text-sm text-[#f6e7c8] transition hover:text-[#c9a86a]"
          >
            Ver shop completo →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#111827] transition-transform duration-300 hover:-translate-y-1 hover:border-[#c9a86a]/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  unoptimized
                />
              </div>

              <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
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
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/10 bg-[#111827]">
            <Image
              src={`${siteConfig.basePath}/images/editorial-look.png`}
              alt="Look editorial con joyería Eugenia Silva Botto"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
              unoptimized
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86a]">
              Brand direction
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl">
              Una identidad visual cálida, escultórica y precisa.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#cfd6e4] md:text-lg">
              El lenguaje de la marca se apoya en dorados intensos, fondos arena,
              acentos azul noche y una construcción visual que mezcla claridad de
              e-commerce con una capa editorial más expresiva.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#cfd6e4] md:text-lg">
              Esta versión del sitio está pensada para presentar una dirección clara
              a la clienta, ordenar material existente y preparar la evolución hacia
              un catálogo más completo.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/10 bg-[#111827]">
            <Image
              src={`${siteConfig.basePath}/images/ring-detail.png`}
              alt="Anillo escultórico dorado sobre tela arena"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/10 bg-[#111827]">
            <Image
              src={`${siteConfig.basePath}/images/ear-cuff.png`}
              alt="Ear cuff dorado en primer plano"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section
        id="waitlist"
        className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(201,168,106,0.08),rgba(11,18,32,0))]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#c9a86a]">
              Contacto
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl">
              Recibe novedades, lanzamientos y piezas seleccionadas.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#cfd6e4] md:text-lg">
              Si quieres seguir la evolución de la marca o consultar por piezas
              específicas, puedes dejar tu contacto y conectar también por redes.
            </p>

            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </main>
  );
}
