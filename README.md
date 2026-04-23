# Eugenia Silva Botto · Landing Page

Landing page de inspiración editorial construida con **Next.js + Tailwind CSS** y preparada para **static export** en **GitHub Pages**.

## Qué incluye

- Next.js con App Router
- `output: "export"` para publicar HTML estático
- Tailwind CSS con paleta basada en las fotos de referencia
- CTA con formulario de captación de emails
- Integración con **Formspree** para enviar emails desde una web estática
- SEO técnico: metadata, Open Graph, sitemap, robots y JSON-LD
- Links sociales configurables por variables de entorno
- Workflow de GitHub Actions para desplegar a GitHub Pages

## Instalación local

```bash
npm install
npm run dev
```

## Configuración

Copia `.env.example` a `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

Variables principales:

- `NEXT_PUBLIC_SITE_URL`: URL pública final del sitio
- `NEXT_PUBLIC_FORMSPREE_ENDPOINT`: endpoint de tu formulario en Formspree
- `NEXT_PUBLIC_INSTAGRAM_URL`: URL del perfil de Instagram
- `NEXT_PUBLIC_TIKTOK_URL`, `NEXT_PUBLIC_PINTEREST_URL`, `NEXT_PUBLIC_WHATSAPP_URL`: opcionales
- `NEXT_PUBLIC_CONTACT_EMAIL`: email de contacto

## Formulario de email

La landing usa **Formspree** porque funciona muy bien con sitios estáticos.

1. Crea un formulario en Formspree.
2. Copia tu endpoint (`https://formspree.io/f/xxxxxx`).
3. Pégalo en `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.

Si prefieres otro servicio, puedes sustituir el `fetch` del componente `components/waitlist-form.tsx`.

## Deploy en GitHub Pages

1. Sube el proyecto a GitHub.
2. En **Settings → Pages**, selecciona **GitHub Actions** como source.
3. Añade variables en **Settings → Secrets and variables → Actions → Variables**:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_INSTAGRAM_URL`
   - resto de redes si aplica
4. Haz push a `main`.

El workflow detecta automáticamente el `basePath` correcto:

- Si usas `usuario.github.io`, publica en raíz.
- Si usas un repo de proyecto, publica en `/<nombre-del-repo>`.

## Build de producción

```bash
npm run build
```

El sitio exportado queda en la carpeta `out/`.

## Próximos pasos sugeridos

- Conectar un CRM o newsletter más completo
- Añadir lookbook o catálogo descargable
- Integrar ecommerce cuando la marca pase de waitlist a venta directa
