const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

const withBasePath = (path: string) => `${basePath}${path}`;

export const siteConfig = {
  name: "Eugenia Silva Botto",
  shortName: "ESB",
  description:
    "Joyería escultórica de edición limitada: piezas con una estética orgánica, cálida y contemporánea.",
  tagline: "Piezas escultóricas que nacen entre el metal, la luz y la materia.",
  url: siteUrl,
  basePath,
  ogImage: withBasePath("/images/hero-necklace.png"),
  waitlist: {
    title: "Acceso anticipado a la primera colección",
    description:
      "Déjanos tu email para recibir el lanzamiento, preventa privada y colaboraciones exclusivas.",
    formAction: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/tu-form-id"
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/tu-cuenta",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
    pinterest: process.env.NEXT_PUBLIC_PINTEREST_URL || "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@tudominio.com"
  },
  metrics: [
    { value: "Ediciones", label: "Series pequeñas y numeradas" },
    { value: "Hecho a mano", label: "Proceso artesanal y acabado premium" },
    { value: "Statement", label: "Diseño escultórico para uso diario" }
  ],
  gallery: [
    {
      src: withBasePath("/images/hero-necklace.png"),
      alt: "Colgante dorado orgánico sobre cordón negro en fondo arena.",
      caption: "Amuletos cotidianos"
    },
    {
      src: withBasePath("/images/ring-detail.png"),
      alt: "Anillo escultórico dorado apoyado sobre tela color arena.",
      caption: "Texturas minerales"
    },
    {
      src: withBasePath("/images/editorial-look.png"),
      alt: "Editorial con conjunto de joyería dorada y prendas azul profundo.",
      caption: "Presencia contemporánea"
    },
    {
      src: withBasePath("/images/ear-cuff.png"),
      alt: "Detalle de ear cuff dorado sobre cabello oscuro con fondo neutro.",
      caption: "Minimalismo orgánico"
    }
  ]
};

export function getAbsoluteUrl(path = "") {
  try {
    return new URL(path || "/", siteConfig.url).toString();
  } catch {
    return `${siteConfig.url}${path}`;
  }
}

export const brandJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  sameAs: Object.values(siteConfig.social)
    .filter(Boolean)
    .map((value) => (value.includes("@") ? `mailto:${value}` : value)),
  contactPoint: siteConfig.social.email
    ? [
        {
          "@type": "ContactPoint",
          email: siteConfig.social.email,
          contactType: "customer support",
          availableLanguage: ["es", "en"]
        }
      ]
    : undefined
};
