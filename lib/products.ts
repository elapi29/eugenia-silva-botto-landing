export type Product = {
  id: string
  slug: string
  name: string
  priceLabel: string
  category: string
  badge?: string
  shortDescription: string
  description: string
  materials: string[]
  images: string[]
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ""

const withBasePath = (path: string) => `${BASE_PATH}${path}`

export const products: Product[] = [
  {
    id: "nebula-necklace",
    slug: "nebula-necklace",
    name: "Nebula Necklace",
    priceLabel: "Precio a definir",
    category: "Collar",
    badge: "Featured",
    shortDescription: "Colgante escultórico con presencia orgánica y contraste nocturno.",
    description:
      "Una pieza protagonista para presentar el universo visual de la marca. Funciona muy bien como entrada editorial y como producto destacado dentro del shop demo.",
    materials: ["Baño dorado", "Cordón textil negro", "Terminación brillante"],
    images: [
      withBasePath("/images/hero-necklace.png"),
      withBasePath("/images/editorial-look.png")
    ]
  },
  {
    id: "dune-ring",
    slug: "dune-ring",
    name: "Dune Ring",
    priceLabel: "Precio a definir",
    category: "Anillo",
    badge: "New",
    shortDescription: "Anillo de gesto orgánico, volumen escultórico y acabado dorado.",
    description:
      "Este producto sirve perfecto para testear cómo se ve una ficha de producto con foco en textura, forma y lectura de precio. La imagen actual ya transmite bien el universo desert luxury.",
    materials: ["Metal dorado", "Volumen irregular", "Acabado pulido"],
    images: [
      withBasePath("/images/ring-detail.png"),
      withBasePath("/images/editorial-look.png")
    ]
  },
  {
    id: "atlas-ear-cuff",
    slug: "atlas-ear-cuff",
    name: "Atlas Ear Cuff",
    priceLabel: "Precio a definir",
    category: "Ear cuff",
    badge: "Limited",
    shortDescription: "Ear cuff minimal y escultórico para sumar identidad a la colección.",
    description:
      "Ideal para mostrar una categoría chica pero muy visual. La foto actual ayuda a validar el tono premium, la escala real y el styling limpio sobre piel.",
    materials: ["Metal dorado", "Diseño envolvente", "Acabado pulido"],
    images: [
      withBasePath("/images/ear-cuff.png"),
      withBasePath("/images/editorial-look.png")
    ]
  },
  {
    id: "editorial-look",
    slug: "editorial-look",
    name: "Editorial Look",
    priceLabel: "Look editorial",
    category: "Styling",
    shortDescription: "Look completo para mostrar layering, escala y dirección visual.",
    description:
      "Este item no es necesariamente un SKU final, pero sirve para que la clienta vea cómo convivirían producto, styling y una estética más editorial dentro del ecosistema de la marca.",
    materials: ["Collar", "Anillo", "Brazalete", "Styling editorial"],
    images: [
      withBasePath("/images/editorial-look.png"),
      withBasePath("/images/hero-necklace.png"),
      withBasePath("/images/ring-detail.png")
    ]
  }
]

export function getProducts() {
  return products
}

export function getFeaturedProducts() {
  return products.slice(0, 3)
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}
