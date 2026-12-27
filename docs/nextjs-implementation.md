# Implementación de Next.js: guía técnica en profundidad

Este documento es un *deep dive* en cómo se usa **Next.js** en moises-script. Está dirigido a desarrolladores y desarrolladoras que ya conocen React y quieren entender con precisión la infraestructura: App Router, renderizado, rutas, metadatos, imágenes, fuentes, API y cómo el sistema de diseño se integra con todo lo anterior.

- **Versión de Next.js**: `16.3.0` (declarada en `package.json`).
- **React**: `19.2.8`.
- **App Router**: sí (`src/app/`). No hay `pages/`.
- **Lenguaje**: JavaScript (`.jsx` / `.js`), sin TypeScript.
- **Despliegue previsto**: Vercel.
- **Node**: `24.x` (`engines` en `package.json`).

> Antes de modificar código de Next.js en este proyecto, revisa la documentación instalada en `node_modules/next/dist/docs/`. La versión 16 tiene cambios importantes respecto a versiones anteriores (por ejemplo, `params` es asíncrono).

---

## 1. Configuración del proyecto

### 1.1 `next.config.js`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  staticPageGenerationTimeout: 120,
  experimental: {
    workerThreads: false,
    cpus: 1,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
```

| Opción | Valor | Qué hace y por qué está |
| --- | --- | --- |
| `staticPageGenerationTimeout` | `120` | Da hasta 120 segundos por página durante la generación estática. Evita fallos de build en páginas con contenido largo o entornos de CI lentos. |
| `experimental.workerThreads` | `false` | Desactiva el uso de worker threads en el proceso de build/generación. Se dejó así para reducir consumo de memoria y evitar problemas en entornos con pocos recursos. |
| `experimental.cpus` | `1` | Limita a un hilo de CPU el trabajo de generación. Prioriza estabilidad sobre velocidad en build. |
| `compiler.removeConsole` | `true` en producción | Elimina las llamadas a `console.*` del bundle de producción (menos ruido y algo menos de peso). |

No hay configuración de `images.remotePatterns`, `rewrites`, `redirects`, `headers` ni `basePath`: el sitio usa imágenes locales de `public/` y no necesita proxy ni reescrituras.

### 1.2 Scripts y puertos

```json
"scripts": {
  "dev": "next dev -p 3002",
  "build": "next build",
  "start": "next start -p 3001",
  "lint": "eslint"
}
```

- **Desarrollo**: `http://localhost:3002`.
- **Build + local start**: `npm run build` y luego `npm run start` en `http://localhost:3001`.
- En desarrollo, Next escribe `.next/` (ignorado por git).
- El proyecto es **single-package**: no hay workspaces, Turborepo ni pnpm. Un único `package-lock.json`.

### 1.3 PostCSS y Tailwind v4

`postcss.config.mjs` solo registra `@tailwindcss/postcss`. La configuración del tema vive en `src/app/globals.css` con `@import "tailwindcss";` y el bloque `@theme` (ver [design-system.md](./design-system.md)). No se usa `tailwind.config.js` aunque exista el archivo heredado.

### 1.4 ESLint

`eslint.config.mjs` usa el formato plano de ESLint 9 con `eslint-config-next/core-web-vitals` y `eslint-config-next/typescript`. Ignora `.next`, `out`, `build` y `next-env.d.ts`. Nota: este repositorio no incluye TypeScript en el código, pero el preset de ESLint se mantiene igual.

---

## 2. App Router: convenciones de archivos

Todo el enrutamiento vive en `src/app/`. El App Router usa **convenciones de archivo** para dar significado a las carpetas:

| Archivo | Convención | Uso en este proyecto |
| --- | --- | --- |
| `layout.jsx` | Layout que envuelve las rutas hijas y se preserva entre navegaciones | Solo existe el layout raíz `src/app/layout.jsx`. No hay layouts anidados. |
| `page.jsx` | Hace pública la ruta y renderiza su contenido | Todas las páginas están en `page.jsx`. |
| `not-found.jsx` | UI del 404 cuando se llama a `notFound()` o la ruta no existe | `src/app/not-found.jsx` renderiza `NotFound`. |
| `route.js` | Endpoint HTTP (Route Handler) | `src/app/api/sendEmail/route.js`. |
| `[param]` | Segmento dinámico | `blog/[slug]`, `proyectos/[slug]`. |
| `loading.jsx` / `error.jsx` | Estados de carga y error por segmento | No se usan; el *loading* se maneja con `dynamic` y textos de carga. |
| `template.jsx` | Como layout pero se re-monta en cada navegación | No se usa. |

### 2.1 Mapa de rutas del App Router

```
src/app/
├── layout.jsx                     → layout raíz (todas las rutas)
├── page.jsx                       → /
├── not-found.jsx                  → 404
├── api/sendEmail/route.js         → POST /api/sendEmail
├── blog/page.jsx                  → /blog
├── blog/[slug]/page.jsx           → /blog/:slug (estático)
├── proyectos/page.jsx             → /proyectos
├── proyectos/[slug]/page.jsx      → /proyectos/:slug (estático)
├── contacto/page.jsx              → /contacto
├── contacto/ContactoClient.jsx    → helper cliente (no es ruta)
├── diseno-ux-ui/page.jsx          → /diseno-ux-ui
├── diseno-ux-ui/gracias/page.jsx  → /diseno-ux-ui/gracias
├── diseno-ux-ui/LandingDisenoUxUiClient.jsx
├── paidmedia/page.jsx             → /paidmedia
├── paidmedia/gracias/page.jsx     → /paidmedia/gracias
├── paidmedia/LandingPaidMediaClient.jsx
├── articulointerno/page.jsx       → /articulointerno
├── proyectointerno/page.jsx       → /proyectointerno
├── designsystem/...               → /designsystem y subpáginas
└── components/...                 → NO es ruta: archivos auxiliares
```

**Importante**: en el App Router, **cualquier archivo o carpeta que no use una convención (`page`, `layout`, `route`, etc.) no genera una ruta**. Por eso `src/app/components/`, `ContactoClient.jsx` y `LandingPaidMediaClient.jsx` pueden vivir dentro de `app/` sin convertirse en URLs.

### 2.2 Layout raíz (`src/app/layout.jsx`)

El layout raíz es un **Server Component** y define el documento HTML completo:

```jsx
<html
  lang="es"
  className={`${oswald.variable} ${inter.variable} ${bebasNeue.variable} h-full antialiased`}
>
  <head>
    {/* JSON-LD global y GTM */}
  </head>
  <body className="min-h-full flex flex-col">
    <noscript>...</noscript>
    <Suspense fallback={null}>
      <HeaderScript />
    </Suspense>
    <main className="flex-grow">{children}</main>
    <FooterScript />
    <Suspense fallback={null}>
      <ScrollUpButton />
    </Suspense>
    <Analytics />
  </body>
</html>
```

Puntos técnicos:

- **`children`** es el contenido de la página actual. El layout no se vuelve a montar al navegar entre páginas: el Header, Footer y el contenedor `<main>` persisten.
- **`<main className="flex-grow">`** junto con `body.min-h-full flex flex-col` mantiene el footer abajo aunque la página tenga poco contenido.
- **`Suspense`** envuelve `HeaderScript` y `ScrollUpButton` para compatibilidad con componentes que leen estado del lado cliente/navegación (`usePathname`) sin bloquear el render del resto.
- **`metadataBase`**, `title`, `description`, etc. se exportan desde `layout.jsx`; las páginas hijas los sobrescriben.
- **`<head>` manual** se usa únicamente para inyectar `<script type="application/ld+json">` y el `<Script>` de GTM. Next sigue gestionando automáticamente los metadatos.
- **GTM** se carga con `next/script` (`strategy="afterInteractive"`) para no bloquear la hidratación.
- **Fuentes** se cargan en el servidor con `next/font/google` (ver sección 7).
- **`Analytics`** es el componente de `@vercel/analytics/react`.

### 2.3 `/designsystem` y `DesignSystemShell`

La sección `/designsystem` **no** usa un `layout.jsx` anidado. Cada una de sus diez páginas se envuelve manualmente en `DesignSystemShell`:

```jsx
export default function ComponentesPage() {
    return (
        <DesignSystemShell>
            <Componentes />
        </DesignSystemShell>
    );
}
```

Esto implica dos cosas:

1. `DesignSystemShell` no es un layout de Next (no se preserva estado entre navegaciones ni tiene segmento propio), es un componente compartido.
2. La barra lateral (`DesignSystemSidebar`, cliente) se vuelve a montar en cada navegación entre páginas del sistema de diseño.

**Mejora posible**: convertir `src/app/designsystem/layout.jsx` en un layout real que renderice `DesignSystemShell` y deje las páginas solo con su componente. Al hacerlo habría que cuidar la metadata (los layouts pueden exportar metadata, pero se recomienda mantenerla en cada `page.jsx` para evitar herencias accidentales) y el `not-found` de la sección. No es obligatorio: el patrón actual funciona y es explícito.

---

## 3. Server Components y Client Components

En el App Router **todos los componentes son Server Components por defecto**. Solo se convierten en Client Components cuando el archivo declara `"use client"` en la primera línea.

### 3.1 Regla de decisión en este proyecto

| Necesidad del componente | Tipo | Ejemplo |
| --- | --- | --- |
| Solo renders HTML, datos estáticos, metadata | Server Component | `page.jsx`, `layout.jsx`, artículos de blog en `src/app/components/`, `IntroContent.jsx`, `Colores.jsx` |
| `useState`, `useEffect`, eventos, `usePathname`, `useRouter` | Client Component (`"use client"`) | `Header.jsx`, `Menu.jsx`, `DesignSystemSidebar.jsx`, `Blog.jsx`, `Proyectos.jsx`, `Contacto.jsx`, `LandingPages/*`, `EventoGracias.jsx` |
| Página que necesita `metadata` + componente interactivo | Server page + `dynamic(..., { ssr: false })` | `contacto`, `diseno-ux-ui`, `paidmedia` |

Archivos cliente actuales en el proyecto (lista completa):

```
src/app/contacto/ContactoClient.jsx
src/app/diseno-ux-ui/gracias/EventoGracias.jsx
src/app/diseno-ux-ui/LandingDisenoUxUiClient.jsx
src/app/paidmedia/gracias/EventoGracias.jsx
src/app/paidmedia/LandingPaidMediaClient.jsx
src/app/Proyectos.jsx
src/Components/Blog/Blog.jsx
src/Components/Contacto/Contacto.jsx
src/Components/CvMoises/CvMoises.jsx
src/Components/DesignSystem/Accesibilidad.jsx
src/Components/DesignSystem/Componentes.jsx
src/Components/DesignSystem/DesignSystemSidebar.jsx
src/Components/Footer/Footer.jsx
src/Components/Header/Header.jsx
src/Components/Home/Home.jsx
src/Components/LandingPages/LandingDisenoUxUi.jsx
src/Components/LandingPages/LandingPaidMedia.jsx
src/Components/Menu/Menu.jsx
src/Components/Proyectos/Proyectos.jsx
src/Components/ScrollUpButton/ScrollUpButton.jsx
src/Components/SlidePage/SlidePage.jsx
```

### 3.2 El patrón `*Client.jsx` + `dynamic(ssr: false)`

Next.js no permite exportar `metadata` desde un archivo con `"use client"`. Por eso las páginas que necesitan SEO **y** un componente interactivo pesado separan responsabilidades:

```jsx
// src/app/contacto/ContactoClient.jsx
"use client";
import dynamic from "next/dynamic";

const Contacto = dynamic(() => import("../../Components/Contacto/Contacto"), {
  ssr: false,
  loading: () => (
    <div className="container mx-auto mt-28 text-azulbrillante font-Oswald text-center">
      Cargando formulario...
    </div>
  ),
});

export default function ContactoClient() {
  return <Contacto />;
}
```

```jsx
// src/app/contacto/page.jsx (Server Component)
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

Consideraciones técnicas:

- `dynamic()` con `ssr: false` **solo puede usarse desde un Client Component** en Next.js 15/16. Por eso existe el wrapper `*Client.jsx` (cliente) que importa dinámicamente el componente real; la `page.jsx` sigue siendo servidor y puede exportar `metadata`.
- El componente real **no se renderiza en el servidor**: el HTML inicial muestra el fallback de `loading` y el formulario/landing aparece tras hidratar. Esto es aceptable en formularios y landings (contenido `noindex` o marketing), y reduce el JavaScript de hidratación inicial del resto del sitio.
- **Advertencia de SEO**: no uses este patrón en páginas cuyo contenido deba indexarse (blog, proyectos, `/designsystem`). En esas páginas el contenido debe estar en el HTML (Server Components o componentes cliente renderizados en servidor, es decir, `use client` sin `ssr: false`, como `Blog.jsx` o `Proyectos.jsx`).
- En las landings el mismo patrón está en `src/app/diseno-ux-ui/LandingDisenoUxUiClient.jsx` y `src/app/paidmedia/LandingPaidMediaClient.jsx`.

### 3.3 Frontera servidor/cliente y props

- Los Client Components no pueden importar módulos de servidor (por ejemplo `fs`), y los Server Components no pueden pasar funciones ni eventos a componentes cliente.
- En este proyecto la comunicación es simple: los componentes cliente **no reciben props de servidor**; obtienen sus datos de constantes locales del módulo (artículos, categorías) o de la red (`axios` a `/api/sendEmail`).
- Los componentes de `src/app/components/` (artículos y casos de estudio) son Server Components “puros”: solo JSX, sin estado ni hooks. Es clave para que su HTML quede pre-renderizado.

---

## 4. Estrategias de renderizado

El proyecto usa **renderizado estático por defecto** y una única ruta dinámica en el servidor (la API).

### 4.1 Static Site Generation (SSG)

Todas las páginas del sitio son estáticas y se generan en `next build`:

- Páginas estáticas simples: `/`, `/blog`, `/proyectos`, `/contacto`, `/diseno-ux-ui`, `/paidmedia`, `/designsystem` y subpáginas.
- Páginas dinámicas pre-renderizadas: `/blog/[slug]` y `/proyectos/[slug]`.

Mecanismo:

```js
// src/app/blog/[slug]/page.jsx
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: 'nichoux' },
    { slug: 'diseno-ux-y-probabiliades' },
    // ...
  ];
}
```

- **`generateStaticParams()`** enumera los valores válidos del segmento `[slug]`. Next genera un HTML por cada uno en build time.
- **`dynamicParams = false`** impide renderizar slugs no listados. Si alguien visita `/blog/no-existe`, Next devuelve 404 sin ejecutar el componente en el servidor.
- Cuando el slug no está en el objeto de datos, el componente llama `notFound()`, que renderiza `src/app/not-found.jsx` con estado 404.
- En Next 15/16, los `params` recibidos por `page.jsx`, `generateMetadata` y `generateStaticParams` son **asíncronos**. Mira cómo se resuelven:

```js
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = blogData[resolvedParams.slug];
  // ...
}

export default async function BlogDynamicPage({ params }) {
  const resolvedParams = await params;
  // ...
}
```

Si olvidas `await params`, obtendrás un objeto Promise y `params.slug` será `undefined`. Es el error más común al migrar código de versiones anteriores.

### 4.2 SSR dinámico

Solo existen dos casos de ejecución dinámica por petición:

1. **Route Handler** `/api/sendEmail`:

```js
export const runtime = 'nodejs';        // Nodemailer necesita APIs de Node (no Edge)
export const dynamic = 'force-dynamic'; // sin caché: cada POST se ejecuta
```

`force-dynamic` desactiva cualquier intento de cachear el handler; el `runtime: 'nodejs'` garantiza acceso a `net`/`tls` que Nodemailer necesita para conectarse a Gmail.

2. **Componentes cliente** que se hidratan y luego cambian estado (menús, filtros, formularios). No es SSR dinámico de Next, sino interactividad en el navegador tras la hidratación.

### 4.3 Lo que NO se usa

- **ISR (`revalidate`)**: no se usa. El contenido cambia solo al desplegar. Si se migra a un CMS (ver [roadmap.md](./roadmap.md)), esta es la palanca natural para actualizar sin redeploy.
- **SSR puro con `cookies()`/`headers()`**: ninguna página depende de la petición.
- **`use cache` / `cacheComponents`**: no configurado.
- **Middleware**: no hay `middleware.js`.
- **Route Groups `(grupo)`**: no se usan; las rutas reflejan la URL real.
- **Parallel/Intercepting Routes**: no se usan.

### 4.4 Consecuencias prácticas

- En producción el HTML ya viene completo: ideal para buscadores, bots de IA y rendimiento.
- El costo de cómputo está en el **build**, no en cada visita. `staticPageGenerationTimeout: 120` y `cpus: 1` están pensados para que el build no se caiga en un contenedor modesto.
- Cualquier cambio de contenido requiere **nuevo build y deploy**. Si se necesita tiempo real, hay que adoptar ISR o un CMS.

---

## 5. Manejo de rutas y navegación

### 5.1 Enlaces

Se usa `next/link` en todos los enlaces internos (Header, Footer, Menu, tarjetas de blog/proyectos, sistema de diseño):

```jsx
<Link href="/proyectos/megabook">Ver proyecto</Link>
```

Ventajas: navegación sin recargar la página, prefetch de rutas visibles y transición con el App Router. Evita `<a href="/...">` para rutas internas (solo se usa `<a>` para `tel:`, `mailto:` y enlaces externos).

### 5.2 Estado activo según la URL

- **`Header.jsx`** usa `usePathname()` para mostrar el título de la sección:

```jsx
const pathname = usePathname() || '/';
const nombreTitulo = pathname === '/'
  ? 'home y cv'
  : pathname.startsWith('/diseno-ux-ui')
    ? 'diseño ux/ui'
    // ...
```

- **`DesignSystemSidebar.jsx`** usa `usePathname()` y `obtenerEstadoRuta(ruta)` para resaltar el grupo/ítem activo y decidir qué índice de secciones mostrar:

```jsx
const SECCIONES_POR_RUTA = {
    "/designsystem/tokens": SUBCATEGORIAS_TOKENS,
    "/designsystem/componentes": SECCIONES_COMPONENTES,
    "/designsystem/accesibilidad": SECCIONES_ACCESIBILIDAD,
};
```

`SECCIONES_POR_RUTA` se consulta con la ruta exacta, así que las páginas con anclas deben estar listadas aquí. Los enlaces con ancla (`/designsystem/componentes#atomo`) llevan al usuario a la ruta y luego el navegador hace scroll al `id` correspondiente.

### 5.3 Navegación programática

Las landings usan `useRouter()` de `next/navigation` (no de `next/router`) para redirigir tras un envío exitoso:

```jsx
import { useRouter } from "next/navigation";
// ...
const router = useRouter();
// ...
router.push("/diseno-ux-ui/gracias");
```

`next/router` es del Pages Router y no debe usarse en este proyecto.

### 5.4 Anclas y scroll suave

`src/app/globals.css` define:

```css
html {
    scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }
}
```

Los `id` de sección (`lectura`, `atomo`, `molecula`, `organismo`, `color-primitive`, etc.) coinciden con los definidos en los componentes y en la barra lateral. Si cambias un `id`, actualiza ambos lados y `SECCIONES_POR_RUTA`.

### 5.5 404

No hay `notFound()` en páginas estáticas salvo en las dinámicas. Para cualquier URL inexistente, Next usa `src/app/not-found.jsx`, que renderiza el componente `NotFound`. La página interna `/articulointerno` y `/proyectointerno` existen pero están bloqueadas en `robots.txt`.

### 5.6 Trailing slash, redirecciones y cabeceras

- No hay `trailingSlash` configurado (comportamiento por defecto: sin barra final).
- No hay redirecciones ni cabeceras personalizadas en `next.config.js`.
- No hay middleware.
- Los archivos de `public/` (`robots.txt`, `sitemap.xml`, `llms*.txt`, `asset/...`) se sirven directamente desde la raíz; no pasan por el router de React.

---

## 6. Metadatos, SEO y JSON-LD desde Next.js

### 6.1 Metadata API

- **Metadata estática**: cada `page.jsx` exporta `export const metadata = { ... }`.
- **Metadata dinámica**: `blog/[slug]` y `proyectos/[slug]` exportan `export async function generateMetadata({ params })`.
- **`metadataBase`** se define una sola vez en `layout.jsx` (`new URL("https://www.moises-script.cl")`); las rutas relativas de `alternates.canonical`, Open Graph y Twitter se resuelven contra ella.
- **Herencia**: un título de página reemplaza el del layout; las descripciones, canonical, OG y Twitter se definen por página para controlar exactamente qué se publica.
- **Páginas de `/designsystem`**: metadata propia (title, description) y **sin `noindex`**, por lo que son indexables.
- **Páginas internas**: `/articulointerno` y `/proyectointerno` tienen metadata normal, pero están excluidas por `robots.txt`; si quieres doble protección, puedes añadirles `robots: { index: false, follow: true }`.

### 6.2 JSON-LD

- En `layout.jsx` se inyecta un `@graph` global (`Person`, `Organization`, `WebSite`, `ProfessionalService`) con `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(...) }} />`.
- En `page.jsx` de la home se inyecta un `WebPage` que referencia los `@id` del grafo.
- En `blog/[slug]/page.jsx` se inyecta un `BlogPosting` por artículo, también enlazando por `@id` con `#person` y `#website`.

Next no tiene una API específica para JSON-LD: se usa `<script>` en el árbol de React en un Server Component, de modo que el JSON queda en el HTML inicial. Evita inyectar JSON-LD desde un componente cliente (`useEffect`), porque los bots podrían no verlo.

### 6.3 Archivos estáticos para buscadores

El proyecto **no** usa las convenciones `app/sitemap.ts` ni `app/robots.ts`. En su lugar:

- `public/robots.txt` — reglas por user-agent (incluye `Allow: /designsystem/`) y referencias a sitemap/LLMs.
- `public/sitemap.xml` — listado manual de URLs (incluye las 10 rutas de `/designsystem`), `lastmod`, `changefreq`, `priority`.
- `public/llms.txt`, `public/llms-full.txt`, `public/llms-<slug>.txt` — contenido para motores generativos.

Ventaja: control total y cero código. Desventaja: hay que actualizarlos a mano al agregar rutas. Si el sitio crece, migrar a `src/app/sitemap.js` (Metadata Route) permitiría generarlo desde los datos de `blogData`/`projectData`; eso sí, habría que retirar `public/sitemap.xml` para evitar duplicados en la misma URL.

### 6.4 OG y Twitter

La imagen por defecto es `/og-image.jpg`. Las páginas de blog usan `/moisescontreras.webp` como imagen de autor/artículo. Revisa la observación de rutas en [seo-strategy.md](./seo-strategy.md) antes de publicar cambios de imagen.

---

## 7. Fuentes, scripts y analítica

### 7.1 `next/font/google`

```jsx
import { Oswald, Inter, Bebas_Neue } from "next/font/google";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});
```

- Las fuentes se **descargan en build** y se sirven desde el propio dominio: no hay peticiones a `fonts.googleapis.com` en runtime.
- Cada fuente expone una variable CSS (`--font-oswald`, `--font-inter`, `--font-bebas`) que se aplica en `<html className={...}>`.
- En `globals.css` esas variables se mapean a tokens de Tailwind (`--font-Oswald`, `--font-Inter`, `--font-Bebas`), de modo que `font-Oswald`, `font-Inter` y `font-Bebas` funcionan en cualquier componente.
- `display: "swap"` evita texto invisible mientras carga la fuente.
- `subsets: ["latin"]` reduce el peso descargado.

### 7.2 Google Tag Manager con `next/script`

```jsx
<Script
  id="gtm-script"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `(function(w,d,s,l,i){...})(window,document,'script','dataLayer','GTM-M6R2JKNM');`,
  }}
/>
```

- `strategy="afterInteractive"` carga el script cuando la página ya es interactiva; no bloquea el render ni la hidratación.
- El `<noscript>` con el `iframe` de GTM está dentro del `<body>`.
- Los eventos de conversión (`generate_lead`) se empujan desde `EventoGracias.jsx` en las páginas de gracias.

### 7.3 Vercel Analytics

`<Analytics />` de `@vercel/analytics/react` se monta al final del `<body>` en el layout. Solo reporta datos cuando el sitio corre en Vercel.

---

## 8. Optimización de imágenes

### 8.1 `next/image`

Se usa en las páginas y componentes con imágenes destacadas:

- Listados y tarjetas: `src/Components/Proyectos/Proyectos.jsx`, `src/app/Proyectos.jsx`.
- Landings: `LandingDisenoUxUi.jsx`, `LandingPaidMedia.jsx`.
- Casos de estudio públicos: `src/app/components/ComicApp.jsx`, `ToomicsApp.jsx`, `MegaBook.jsx`, `OdisyShoot.jsx`, `RoverPhotoApp.jsx`.
- Casos internos: `src/Components/ProyectoInterno/*`.
- Adicionalmente `src/Components/DesignSystem/Imagenes.jsx` muestra imágenes de ejemplo del sistema.

Patrón típico:

```jsx
<Image
  src="/asset/img/portadaMegaBook.png"
  alt="Aplicación móvil para fomentar los hábitos de lectura"
  width={1200}
  height={630}
  className="rounded-[20px] h-[330px] w-full object-cover"
/>
```

Buenas prácticas que ya se siguen:

- `width` y `height` explícitos para evitar *layout shift* (CLS).
- `alt` descriptivo en portadas y contenido relevante (los decorativos usan `alt=""`).
- Las imágenes viven en `public/asset/img/` y se referencian con ruta absoluta `/asset/img/...`.
- No hay imágenes remotas, así que no hace falta `images.remotePatterns` en `next.config.js`.

### 8.2 Cuándo se usa `<img>` normal

En el proyecto conviven algunas etiquetas `<img>`:

- Iconos y vectores pequeños (flechas, redes sociales) donde no compensa la optimización de `next/image`.
- Imágenes dentro de artículos internos (`src/Components/ArticuloInterno/`) y algunos bloques de casos internos (`ProyectoInterno/MegaBook.jsx`), donde ya se agregan `loading="lazy"` y `decoding="async"`.
- Ejemplos del sistema de diseño (`Componentes.jsx`, `Espaciado.jsx`, `Imagenes.jsx`) que ilustran patrones visuales.

**Mejora posible**: migrar progresivamente las imágenes grandes de artículos y casos internos a `next/image` para servirlas en WebP/AVIF y con tamaños responsivos. Al hacerlo, revisa que `fill`/`width`/`height` y los contenedores no rompan el layout.

### 8.3 Formatos y tamaño

- El sitio sirve desde `public/` formatos como `.png`, `.jpg`, `.webp`, `.svg`. Preferir `.webp`/`.avif` para fotos y `.svg` para iconos.
- `next/image` genera automáticamente variantes optimizadas y `srcset` cuando la imagen no es SVG.
- Las imágenes sociales se referencian por metadatos (`og-image.jpg`, `moisescontreras.webp`), no pasan por el optimizador; conviene que pesen poco (idealmente < 300 KB) y tengan 1200×630 (OG) u 800×800 (perfil).

### 8.4 Lazy loading

`next/image` usa lazy loading por defecto para imágenes fuera del viewport inicial. En las etiquetas `<img>` manuales se usa `loading="lazy"` y `decoding="async"` (visible en `ProyectoInterno/MegaBook.jsx`). Las imágenes de cabecera (hero) no deberían ser lazy: si migras a `next/image`, usa `priority` para la de primer plano.

---

## 9. Integración del sistema de diseño con Next.js

El sistema de diseño SIX-Script (`src/Components/DesignSystem/` + `src/app/designsystem/`) se apoya en capacidades de Next.js:

1. **CSS global y tokens**: `globals.css` se importa una sola vez en el layout raíz. Tailwind v4 lee `@theme` y genera las utilidades (`bg-fondoweb`, `text-naranjo`, `font-Oswald`, `text-h1pagina`, etc.) que usan los componentes del sistema y del sitio.
2. **Fuentes como tokens**: las fuentes cargadas con `next/font/google` se exponen como variables CSS y se mapean en `@theme`; por eso la tipografía del sistema es idéntica en documentación y producto.
3. **Páginas servidor con metadata**: cada página de `/designsystem` es un Server Component que exporta `metadata` (title, description) y envuelve su componente en `DesignSystemShell`. Al no tener `noindex`, todas son indexables.
4. **Barra lateral cliente con navegación**: `DesignSystemSidebar.jsx` usa `usePathname()` y `Link` de Next para resaltar la sección activa y navegar entre páginas y anclas. Es cliente porque depende de la URL y de estado de UI.
5. **Anclas del App Router**: las secciones internas usan `id` en `<section>` y enlaces con hash (`/designsystem/componentes#atomo`). Next hace el cambio de ruta y el navegador el scroll (suavizado por `scroll-behavior` en CSS).
6. **Documentación viva con componentes reales**: al no existir una herramienta externa de documentación, las páginas de `/designsystem` renderizan componentes React reales del proyecto, con estilos Tailwind reales. Cualquier cambio en `@theme` se refleja de inmediato en la próxima compilación.
7. **Datos de tokens como módulo JS**: `datosTokens.js` es un módulo estático importado por `Tokens.jsx` (Server/Client según corresponda). No requiere base de datos ni API; se regenera desde el archivo de diseño cuando cambian los tokens.
8. **Rutas estáticas y cacheables**: `/designsystem` se genera en build, igual que el resto de las páginas, y su contenido es HTML completo, por lo que Google y los bots de IA lo leen sin ejecutar JavaScript.

### Cómo encaja el shell con el layout raíz

```
layout.jsx (raíz, Server)
├── Header (cliente) ← global para todo el sitio
├── <main>
│   └── page.jsx de /designsystem (Server, metadata)
│       └── DesignSystemShell (Server)
│           ├── DesignSystemSidebar (cliente, usePathname)
│           └── Componente de la página (Server o cliente)
│               ├── IntroContent (Server)
│               ├── Tokens (Server, importa datosTokens.js)
│               ├── Componentes (cliente)
│               └── ...
├── Footer (cliente) ← global
└── ScrollUpButton (cliente)
```

Esto significa que el header y footer globales del sitio aparecen también dentro del sistema de diseño; la sección solo agrega su propia navegación lateral.

---

## 10. API Route Handler `/api/sendEmail`

Archivo: `src/app/api/sendEmail/route.js`.

```js
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DESTINATARIO = 'moiselias7@gmail.com';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request) {
  // leer JSON, limpiar, validar y enviar
}
```

Detalles técnicos:

- **`runtime = 'nodejs'`**: Nodemailer no funciona en Edge Runtime; necesita sockets TCP/TLS de Node.
- **`dynamic = 'force-dynamic'`**: evita que Next cachee el handler; cada POST se ejecuta.
- **Manejo de errores**: `request.json()` se envuelve en `try/catch`; una petición inválida responde `Response.json({ error: '...' }, { status: 400 })`.
- **Sanitización**: `limpiar()` elimina `<`, `>`, `\r` y `\n` y limita a 2000 caracteres para prevenir inyección de HTML/cabeceras.
- **Validación de email**: `esEmailValido()` con expresión regular.
- **Credenciales**: `GMAIL_USER` y `GMAIL_APP_PASSWORD` en `.env.local` (fuera de git).
- **Consumo desde cliente**: los formularios (Formik) usan `axios.post('/api/sendEmail', values)` y, según la respuesta, muestran error o redirigen a `/gracias`.
- La ruta está **siempre en el servidor**: no hay lógica de correo en el navegador.

---

## 11. Rendimiento y optimización

Qué ya está optimizado:

- **HTML estático** para casi todo el sitio; los bots no esperan JavaScript.
- **Fuentes self-hosted** con `next/font/google` y `display: swap`.
- **Carga diferida de componentes pesados**: landings y formulario de contacto con `dynamic(..., { ssr: false })` y fallback de carga.
- **Separación servidor/cliente**: la mayoría de los componentes son servidor; el JS enviado al navegador se limita a menús, filtros, formularios y componentes con estado.
- **`next/image`** para las imágenes principales.
- **CSS generado por Tailwind** solo con las clases usadas.
- **`removeConsole`** en producción.
- **`next/script` con `afterInteractive`** para GTM (sin bloquear render).

Oportunidades de mejora:

- **Migrar `<img>` grandes** de artículos internos y casos internos a `next/image` con `sizes` adecuados.
- **Revisar `react-router-dom`**: si ningún componente lo importa, eliminarlo de `dependencies` y actualizar el lockfile (menos peso instalado, sin impacto en bundle si no se importa, pero mantiene limpio el árbol de dependencias).
- **Evaluar `sizes`** en las imágenes de tarjetas de proyectos/blog para no descargar resoluciones innecesarias en móvil.
- **Considerar `output: 'export'`** solo si se eliminara la API Route; hoy no es posible porque `/api/sendEmail` necesita servidor.
- **Medir Core Web Vitals** en Vercel Analytics y revisar LCP de las landings (imagen de hero + fuentes).
- **Convertir `/designsystem` a layout anidado** si se quiere conservar la barra lateral montada entre páginas (ver sección 2.3).
- **Automatizar sitemap** con Metadata Routes (`app/sitemap.js`) cuando el volumen de páginas lo justifique.

---

## 12. Problemas conocidos y cuidados al modificar Next.js

| Problema | Detalle | Qué hacer |
| --- | --- | --- |
| `params` sin `await` | En Next 15+ `params` es una `Promise` | Usa `const resolvedParams = await params;` en `page.jsx` y `generateMetadata`, como en blog y proyectos. |
| Intentar exportar `metadata` en componente cliente | Next lo ignora/error | Mantén la página como Server Component y carga el componente interactivo con un wrapper cliente + `dynamic`. |
| Usar `next/router` en el App Router | API del Pages Router | Usa `useRouter` de `next/navigation` y `Link` de `next/link`. |
| `router.push` dentro de un Server Component | Los Server Components no tienen eventos ni hooks | El redirect programático va en componentes cliente; en servidor sería `redirect()` de `next/navigation`. |
| Imagen OG o JSON-LD con URL inexistente | Metadatos y schema apuntan a `/moisescontreras.webp`, pero el archivo está en `/asset/img/moisescontreras.webp` | Unificar ruta antes de publicar (ver [seo-strategy.md](./seo-strategy.md)). |
| Página nueva sin `page.jsx` | Una carpeta con un componente auxiliar no crea ruta | Solo `page.jsx` publica la URL; los helpers pueden quedarse en la misma carpeta. |
| Página dinámica sin `generateStaticParams` | Next intentaría renderizar bajo demanda y con `dynamicParams = false` daría 404 | Agrega el slug en `generateStaticParams()` y en el objeto de datos. |
| `npm run lint` falla | Falta `eslint-config-next` en dependencias | Instala la dependencia o revisa el entorno; no está relacionado con cambios de componentes. |
| Imágenes `next/image` con dimensiones incorrectas | Provoca CLS o recortes | Define `width`/`height` reales o usa `fill` con contenedor posicionado. |
| Agregar `app/sitemap.js` mientras existe `public/sitemap.xml` | Conflicto en la misma URL `/sitemap.xml` | Usa solo uno de los dos mecanismos. |
| GTM duplicado | Si se agrega otro `<Script>` de GTM además del layout | Mantén un solo contenedor global en `layout.jsx`. |

---

## 13. Checklist técnica al agregar una ruta o cambiar Next.js

1. **Crear ruta** en `src/app/<ruta>/page.jsx` con `metadata` (title, description, canonical, OG/Twitter si aplica).
2. **Decidir renderizado**: si el contenido debe indexarse, mantén todo en servidor; si necesitas estado, separa el componente cliente y cárgalo con `dynamic(..., { ssr: false })` desde un wrapper cliente.
3. **Si es dinámica**: agrega el mapa de datos, `generateStaticParams()` y `dynamicParams = false` (patrón de `blog`/`proyectos`), y recuerda `await params`.
4. **Si llama a la API**: usa una ruta `/api/.../route.js` con `runtime` y `dynamic` explícitos y variables de entorno en `.env.local`.
5. **Imágenes**: usa `next/image` con dimensiones y `alt`; evita `<img>` para imágenes grandes.
6. **Enlaces**: internos con `next/link`; anclas con `id` + `href="#..."`; `usePathname`/`useRouter` desde `next/navigation`.
7. **SEO/GEO**: actualiza `public/sitemap.xml`, `public/robots.txt` si corresponde, y considera `metadata` + JSON-LD si es contenido nuevo.
8. **Compilar**:

```bash
npm run build
npm run start   # http://localhost:3001
```

9. **Revisar el HTML resultante** (view-source) para confirmar que metadata, JSON-LD y contenido están en el HTML inicial, no solo tras JavaScript.

---

## 14. Referencias internas

- Configuración y tokens visuales: [design-system.md](./design-system.md)
- Arquitectura general y carpetas: [architecture.md](./architecture.md)
- SEO, JSON-LD y archivos para IA: [seo-strategy.md](./seo-strategy.md)
- Publicación de contenido y CMS: [roadmap.md](./roadmap.md)
- Resumen del stack: [overview.md](./overview.md)
- Documentación instalada de esta versión de Next: `node_modules/next/dist/docs/`
