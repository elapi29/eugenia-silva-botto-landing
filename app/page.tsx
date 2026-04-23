import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

import { SocialLinks } from "@/components/social-links";
import { WaitlistForm } from "@/components/waitlist-form";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-desert-glow">
        <div className="absolute inset-0 grid-overlay opacity-20" aria-hidden="true" />
        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <div className="relative z-10 max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/60 px-4 py-2 text-sm font-medium text-ink backdrop-blur">
              <Sparkles className="h-4 w-4 text-bronze" aria-hidden="true" />
              Próximo lanzamiento · Lista privada abierta
            </span>
            <h1 className="max-w-3xl font-display text-5xl leading-tight text-ink sm:text-6xl lg:text-7xl">
              Joyería con una presencia orgánica, cálida y radicalmente elegante.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75 sm:text-xl">
              {siteConfig.tagline} Una landing pensada para validar demanda, captar leads y publicar
              en GitHub Pages con build estático.
            </p>

            <div className="mt-10 rounded-[2rem] border border-white/50 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-8">
              <div className="mb-6 flex flex-col gap-2">
                <h2 className="text-2xl font-semibold text-ink">{siteConfig.waitlist.title}</h2>
                <p className="text-base leading-7 text-ink/70">{siteConfig.waitlist.description}</p>
              </div>
              <WaitlistForm />
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {siteConfig.metrics.map((item) => (
                <div
                  key={item.value}
                  className="rounded-3xl border border-white/40 bg-white/55 p-5 backdrop-blur"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-bronze">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/75">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 lg:justify-self-end">
            <div className="relative mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
              <article className="relative overflow-hidden rounded-[2rem] bg-white/40 p-3 rich-shadow backdrop-blur sm:translate-y-8">
                <Image
                  src={siteConfig.gallery[0].src}
                  alt={siteConfig.gallery[0].alt}
                  width={960}
                  height={960}
                  priority
                  className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                />
                <p className="pt-4 text-sm font-medium text-ink/70">{siteConfig.gallery[0].caption}</p>
              </article>
              <article className="relative overflow-hidden rounded-[2rem] bg-ink/90 p-3 text-white rich-shadow sm:-translate-y-4">
                <Image
                  src={siteConfig.gallery[1].src}
                  alt={siteConfig.gallery[1].alt}
                  width={960}
                  height={960}
                  className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                />
                <div className="flex items-center justify-between gap-4 px-1 pt-4">
                  <p className="text-sm text-white/80">{siteConfig.gallery[1].caption}</p>
                  <ArrowRight className="h-4 w-4 text-bronze" aria-hidden="true" />
                </div>
              </article>
              <article className="relative overflow-hidden rounded-[2rem] bg-white/55 p-3 rich-shadow backdrop-blur sm:col-span-2">
                <Image
                  src={siteConfig.gallery[2].src}
                  alt={siteConfig.gallery[2].alt}
                  width={1600}
                  height={900}
                  className="aspect-[16/9] w-full rounded-[1.5rem] object-cover"
                />
                <div className="flex flex-col gap-2 px-1 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-medium text-ink/70">{siteConfig.gallery[2].caption}</p>
                  <a
                    href="#coleccion"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-sand-700"
                  >
                    Ver universo visual
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="coleccion" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-bronze">Colección inaugural</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
              Un lenguaje visual inspirado en arena, metal fundido y sombras profundas.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">
              La página prioriza imágenes grandes, carga rápida, jerarquía clara y una conversión
              directa hacia la lista de espera. Está preparada para vender una historia antes de
              lanzar ecommerce completo.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {siteConfig.gallery.slice(1).map((item) => (
              <article key={item.src} className="group overflow-hidden rounded-[2rem] bg-sand-100 p-3">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={960}
                  height={960}
                  className="aspect-[4/5] w-full rounded-[1.5rem] object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <p className="px-2 pt-4 text-sm text-ink/70">{item.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="historia" className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-bronze">Narrativa de marca</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Diseñada para una startup de joyería que necesita presencia editorial desde el día uno.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              La propuesta combina una voz de marca sofisticada con una implementación preparada
              para despliegue estático. Sin depender de backend propio, la home puede captar emails,
              mostrar catálogo visual, enlazar redes y posicionarse con una base SEO sólida.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <ul className="space-y-6 text-base leading-7 text-white/80">
              <li>
                <span className="block text-sm uppercase tracking-[0.25em] text-bronze">Static export</span>
                Compatible con GitHub Pages mediante `next build` y `output: "export"`.
              </li>
              <li>
                <span className="block text-sm uppercase tracking-[0.25em] text-bronze">SEO técnico</span>
                Metadata, Open Graph, sitemap, robots y datos estructurados listos.
              </li>
              <li>
                <span className="block text-sm uppercase tracking-[0.25em] text-bronze">Captación</span>
                Formulario conectado a Formspree para validar demanda sin infraestructura extra.
              </li>
              <li>
                <span className="block text-sm uppercase tracking-[0.25em] text-bronze">Escalable</span>
                Configuración centralizada para links sociales, copy, dominio e imágenes.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-10 rounded-[2rem] border border-sand-800/10 bg-white/70 p-8 shadow-soft backdrop-blur lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-bronze">Canales de marca</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
              Conecta Instagram y el resto de redes desde una sola configuración.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">
              Actualiza las URLs en variables de entorno y la web mostrará solo las redes activas.
              Esto mantiene el diseño limpio mientras la marca evoluciona.
            </p>
          </div>
          <div className="space-y-6">
            <SocialLinks />
            <div className="rounded-[1.75rem] bg-sand-100 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-bronze">Siguiente paso recomendado</p>
              <p className="mt-3 text-base leading-7 text-ink/75">
                Cuando quieras, esta base se puede extender a lookbook, catálogo, ecommerce, blog o
                integración con Shopify sin rehacer la identidad visual.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
