# Arquitectura del proyecto

Este documento explica cómo está organizado el código, por qué se organizó así y cómo se conectan las piezas. Está pensado para que puedas ubicar cualquier archivo sin perderte.

## 1. Estructura de carpetas

```
moises-script/
├── docs/                        # Esta documentación (no afecta al build)
├── public/                      # Archivos servidos tal cual: imágenes, fuentes, robots, sitemap, llms
│   ├── asset/                   #   imágenes, fuentes y planes internos (.md)
│   ├── llms.txt                 #   resumen del sitio para LLMs
│   ├── llms-full.txt            #   artículos completos concatenados
│   ├── llms-*.txt               #   un archivo por artículo del blog
│   ├── robots.txt               #   reglas para buscadores y bots de IA
│   ├── sitemap.xml              #   mapa del sitio (se mantiene a mano)
│   └── og-image.jpg             #   imagen social por defecto
├── src/
│   ├── app/                     # App Router de Next.js: cada carpeta = una ruta
│   │   ├── layout.jsx           #   layout raíz: fuentes, GTM, JSON-LD, Header/Footer
│   │   ├── page.jsx             #   home (metadata + JSON-LD WebPage)
│   │   ├── globals.css          #   Tailwind v4 + tokens del tema (@theme)
│   │   ├── not-found.jsx        #   página 404
│   │   ├── api/sendEmail/route.js  # endpoint de envío de correos
│   │   ├── blog/
│   │   │   ├── page.jsx         #   listado del blog
│   │   │   └── [slug]/page.jsx  #   artículo dinámico (estático) + JSON-LD
│   │   ├── proyectos/
│   │   │   ├── page.jsx         #   listado de proyectos
│   │   │   └── [slug]/page.jsx  #   caso de estudio dinámico (estático)
│   │   ├── contacto/            #   page.jsx (metadata) + ContactoClient.jsx (cliente)
│   │   ├── diseno-ux-ui/        #   landing + gracias + LandingDisenoUxUiClient.jsx
│   │   ├── paidmedia/           #   landing + gracias + LandingPaidMediaClient.jsx
│   │   ├── designsystem/        #   una carpeta por página del sistema de diseño
│   │   ├── articulointerno/     #   página interna (no indexada)
│   │   ├── proyectointerno/     #   página interna (no indexada)
│   │   └── components/          #   componentes de contenido de artículos y proyectos
│   ├── Components/              # Componentes reutilizables de la interfaz
│   │   ├── Header/, Footer/, Menu/, ScrollUpButton/
│   │   ├── Home/, AboutMe/, CvMoises/, SlidePage/
│   │   ├── Blog/, BlogRecientes/, Proyectos/, ProyectosRecientes/
│   │   ├── Contacto/, NotFound/
│   │   ├── LandingPages/        #   Landings comerciales (cliente)
│   │   ├── DesignSystem/        #   Todo SIX-Script (shell, sidebar, páginas, datosTokens)
│   │   ├── ArticuloInterno/     #   artículos usados por /articulointerno
│   │   └── ProyectoInterno/     #   proyectos usados por /proyectointerno
│   └── ...
├── next.config.js               # Configuración de Next
├── postcss.config.mjs           # Plugin de Tailwind
├── eslint.config.mjs            # Config de ESLint (flat config)
└── package.json                 # Dependencias y scripts
```

### ¿Por qué así?

- **`src/app` = rutas, `src/Components` = piezas reutilizables.** En Next.js App Router, la estructura de carpetas dentro de `app/` define las URLs. Mantener los componentes fuera de `app/` evita que un archivo auxiliar se convierta por accidente en una ruta.
- **Una carpeta por feature.** Cada sección (Blog, DesignSystem, LandingPages) agrupa sus componentes, en lugar de tener una carpeta gigante `components/` con archivos mezclados. Así, cuando buscas algo del sistema de diseño, sabes que está en `src/Components/DesignSystem/`.
- **Contenido de blog y proyectos en `src/app/components/`.** Es una decisión heredada: los componentes de cada artículo/caso de estudio viven dentro de `app/` porque se importan desde las páginas dinámicas con rutas relativas (`../../components/...`). No se mueven porque las rutas de importación dependen de esa ubicación. La diferencia con `src/Components/ArticuloInterno/` y `src/Components/ProyectoInterno/` es que esos se usan en las páginas internas, no en las públicas.
- **`public/` es para archivos que deben servirse sin procesar**: imágenes, `robots.txt`, `sitemap.xml`, `llms.txt` y `llms-*.txt`. Next los sirve en la raíz del dominio tal como están, sin pasar por el bundler.

## 2. El flujo de una página

Todas las páginas siguen el mismo patrón, pensado para separar **metadatos** de **interactividad**:

```
src/app/<ruta>/page.jsx        (Server Component)
  ├── export const metadata = {...}   → title, description, canonical, OG, twitter
  └── return <Componente />
          │
          ├── si el componente es de servidor (solo HTML) → se renderiza directo
          └── si necesita hooks/estado ("use client") → se envuelve con dynamic(..., { ssr: false })
```

### Ejemplo real: `/contacto`

`src/app/contacto/page.jsx` es un Server Component que solo exporta `metadata` y renderiza `ContactoClient`:

```jsx
// src/app/contacto/page.jsx
import ContactoClient from "./ContactoClient";

export const metadata = {
  title: "Contacto | Moises Script",
  description: "¿Tienes un proyecto en mente? ...",
  alternates: { canonical: "/contacto" },
};

export default function Page() {
  return <ContactoClient />;
}
```

`src/app/contacto/ContactoClient.jsx` es un componente cliente que carga el formulario real sin SSR:

```jsx
"use client";
import dynamic from "next/dynamic";

const Contacto = dynamic(() => import("../../Components/Contacto/Contacto"), {
  ssr: false,
  loading: () => <div>Cargando formulario...</div>,
});

export default function ContactoClient() {
  return <Contacto />;
}
```

**¿Por qué hacer este rodeo?** Porque en Next.js una página con `"use client"` **no puede exportar `metadata`**. Si la página completa fuera cliente, perderíamos el `title`, `description` y `canonical` de esa URL, y eso perjudica el SEO. La solución es dejar la página como servidor (solo metadata) y cargar el componente interactivo aparte con `ssr: false`.

### Ejemplo real: landings

Las landings (`/diseno-ux-ui` y `/paidmedia`) siguen el mismo esquema: `page.jsx` exporta metadata y OG/Twitter, y renderiza un `*Client.jsx` que hace `dynamic(() => import(...), { ssr: false })` del componente en `src/Components/LandingPages/`.

## 3. Páginas dinámicas (blog y proyectos)

Las rutas `/blog/[slug]` y `/proyectos/[slug]` son el ejemplo más importante de cómo se gestiona el contenido sin base de datos.

### Cómo funciona

1. En el mismo archivo `page.jsx` hay un objeto de datos (`blogData` o `projectData`) que relaciona cada **slug** con:
   - el componente React que renderiza el contenido,
   - `title`, `description`, `keywords` (blog),
   - `datePublished` y `dateModified` (blog).
2. `generateStaticParams()` devuelve la lista de slugs existentes.
3. `export const dynamicParams = false` indica que **no** se generen páginas fuera de esa lista: cualquier slug desconocido cae en `notFound()` (404).
4. `generateMetadata({ params })` arma los metadatos de cada página a partir de esos datos.
5. El componente principal busca el artículo/proyecto, lanza `notFound()` si no existe y renderiza `<post.component />`.

```jsx
// src/app/blog/[slug]/page.jsx (resumen)
const blogData = {
  "nichoux": {
    component: NichoUx,
    title: "¿Qué es un Nicho en UX? | Artículo de Diseño",
    description: "...",
    datePublished: "2025-03-07",
    dateModified: "2025-03-07",
    keywords: ["nicho UX", "diseño ..."],
  },
  // ...
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "nichoux" }, /* ... */];
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = blogData[resolvedParams.slug];
  // ...devuelve title, description, canonical, openGraph, twitter
}
```

### ¿Por qué contenido estático y no un CMS?

Por ahora el sitio es pequeño y el autor escribe los artículos como componentes JSX. Esto tiene ventajas:

- **Velocidad**: todo se genera como HTML estático en el build.
- **SEO/GEO**: el contenido está en el HTML desde la primera respuesta, sin depender de JavaScript ni de una API externa.
- **Sin costos ni dependencias**: no hay que contratar ni mantener un CMS.

La contrapartida es que publicar requiere editar código y volver a desplegar. El plan para migrar a Contentful está documentado en `public/asset/PlanContentful.md` y resumido en [roadmap.md](./roadmap.md).

### Cuidado con la duplicación de componentes

Verás que existen artículos tanto en `src/app/components/` (usados por las rutas públicas) como en `src/Components/ArticuloInterno/` (usados por `/articulointerno`). No son los mismos archivos y no se importan entre sí. Si editas contenido de un artículo público, hazlo en `src/app/components/`. Si editas la página interna, hazlo en `src/Components/ArticuloInterno/`.

## 4. La API de contacto y envío de correos

`src/app/api/sendEmail/route.js` es una **Route Handler** de Next.js (un endpoint HTTP). Recibe `POST` desde los formularios.

```js
export const runtime = 'nodejs';       // Nodemailer necesita Node, no Edge
export const dynamic = 'force-dynamic'; // no cachear: cada envío debe ejecutarse
```

Puntos clave:

- **Transporter de Nodemailer** con `service: 'gmail'` y credenciales desde `process.env.GMAIL_USER` y `process.env.GMAIL_APP_PASSWORD`.
- **Limpieza de entradas**: la función `limpiar()` quita `<`, `>` y saltos de línea y recorta a 2000 caracteres, para evitar inyección de HTML o cabeceras en el correo.
- **Validación**: `esEmailValido()` verifica el formato del correo del remitente.
- **Destinatario**: constante `DESTINATARIO = 'moiselias7@gmail.com'`.
- Devuelve respuestas JSON con códigos HTTP adecuados (400 si la petición es inválida, 500 si falla el envío, etc.).

El flujo completo de un lead es:

```
Formulario (Formik)  →  axios.post('/api/sendEmail')  →  Nodemailer envía el correo
        │
        └── si responde OK → router.push('/.../gracias')
                                  │
                                  └── EventoGracias.jsx empuja { event: "generate_lead" } a dataLayer (GTM)
```

## 5. Layout raíz y componentes globales

`src/app/layout.jsx` envuelve todas las páginas. Hace cinco cosas:

1. **Carga las fuentes** con `next/font/google` (Oswald, Inter, Bebas Neue) y las expone como variables CSS (`--font-oswald`, `--font-inter`, `--font-bebas`).
2. **Declara el JSON-LD global** (`Person`, `Organization`, `WebSite`, `ProfessionalService`) en un `@graph`. Es la base de la estrategia GEO.
3. **Inyecta Google Tag Manager** (`GTM-M6R2JKNM`) con `next/script` en estrategia `afterInteractive` y el `noscript` correspondiente.
4. **Monta el esqueleto**: `HeaderScript`, `<main>` con los hijos, `FooterScript`, `ScrollUpButton` y `<Analytics />` de Vercel.
5. Usa `Suspense` alrededor de los componentes cliente globales (`Header`, `ScrollUpButton`) para no bloquear el render.

El `Header` (`src/Components/Header/Header.jsx`) es cliente porque usa `usePathname()` y estado para abrir/cerrar el menú. El menú en sí está en `src/Components/Menu/Menu.jsx`.

## 6. Estilos y tokens

Los estilos se escriben con utilidades de Tailwind. La configuración del tema está en `src/app/globals.css` usando la sintaxis de Tailwind v4:

```css
@import "tailwindcss";

@theme {
  --color-fondoweb: #071226;
  --color-letrablanca: #F4F4F4;
  --color-naranjo: #F29422;
  --color-azulbrillante: #88E8F2;
  /* ... */

  --font-Oswald: var(--font-oswald), sans-serif;
  --text-h1pagina: 111px;
}
```

Cada variable `--color-*` genera automáticamente utilidades como `bg-fondoweb`, `text-naranjo` o `border-azulbrillante`; cada `--font-*` genera `font-Oswald`, y cada `--text-*` genera `text-h1pagina`. Por eso los componentes usan clases como:

```jsx
<h1 className="font-Oswald text-naranjo text-h1pagina">...</h1>
<div className="bg-fondoweb text-letrablanca border border-colorborder">...</div>
```

Si necesitas un color o tamaño nuevo, agrégalo en `@theme` (y documéntalo en `/designsystem`) en lugar de usar valores arbitrarios sueltos. Más detalle en [design-system.md](./design-system.md).

## 7. Gestión de dependencias

- **Instalación**: `npm install` en la raíz. Hay un único `package.json`; no es un monorepo.
- **`package-lock.json`** está versionado: si agregas una dependencia, actualiza también el lockfile con `npm install <paquete>`.
- **`react-router-dom`** aparece en dependencias pero no se usa para enrutar (lo hace Next). No la elimines sin revisar antes si algún componente la importa.
- **Sistema de diseño propio sin librerías de UI externas**: se construye con Tailwind y se documenta en `/designsystem`. Más detalle en [nextjs-implementation.md](./nextjs-implementation.md).
- **`package-old.json`** es un respaldo histórico de una configuración anterior; no se usa en el build.
- **`next.config.js`** solo ajusta tiempos de generación estática, workers/cpus y elimina `console` en producción. Mantenlo simple.

## 8. Convenciones y decisiones tomadas

| Decisión | Motivo |
| --- | --- |
| JavaScript en lugar de TypeScript | El proyecto nació así y el equipo lo mantiene. No mezcles `.ts`/`.tsx`. |
| Nombres en español para componentes de negocio (`Contacto`, `Proyectos`, `LandingPaidMedia`) | Coherencia con el contenido y el autor del sitio. |
| `"use client"` solo donde hace falta | Menos JavaScript al cliente y mejor SEO. |
| Componentes interactivos con `dynamic(..., { ssr: false })` cuando la página necesita metadata | Permite exportar `metadata` en el Server Component y aislar el formulario/landing. |
| Contenido hardcodeado en JSX | Simplicidad y HTML estático; migración a CMS planificada. |
| `sitemap.xml` manual | Control fino de prioridades y fechas; hay que recordar actualizarlo (ver checklist en roadmap). |
| Páginas `/designsystem` públicas e indexables | Son la documentación abierta del sistema SIX-Script y se incluyen en `robots.txt`, `sitemap.xml` y metadata. |
| Documentación del sistema en el propio sitio | El sistema de diseño se explica con componentes reales en `/designsystem`, sin herramientas externas de documentación. |

## 9. Qué revisar al agregar una página nueva

1. Crea la carpeta en `src/app/<ruta>/` con un `page.jsx` que exporte `metadata`.
2. Si la página necesita estado, crea un `*Client.jsx` y cárgalo con `dynamic(..., { ssr: false })`.
3. Si es una página pública, agrega su URL a `public/sitemap.xml`.
4. Si es una página que no debe indexarse (por ejemplo, herramientas internas), agrega `robots: { index: false, follow: true }` a su metadata y, si corresponde, `Disallow` en `public/robots.txt`. Las páginas públicas del sistema de diseño no se bloquean.
5. Si enlaza a nuevas secciones internas, usa anclas con `id` y actualiza la navegación correspondiente (por ejemplo, `DesignSystemSidebar.jsx` si es del sistema de diseño).
6. Comprueba en `http://localhost:3002` y luego con `npm run build`.
