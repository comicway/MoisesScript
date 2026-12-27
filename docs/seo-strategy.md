# Estrategia SEO y GEO

Este documento explica cómo el sitio está preparado para posicionar en buscadores clásicos (**SEO**) y para ser entendido, citado y recomendado por motores generativos e IA (**GEO**, *Generative Engine Optimization*): ChatGPT, Perplexity, Google Gemini / AI Overviews, DeepSeek, etc.

La auditoría y el plan original completos están en `public/asset/PlanGEO.md`. Aquí tienes la versión práctica: qué hay implementado, dónde vive cada pieza y qué hacer al publicar contenido nuevo.

## 1. SEO técnico base (Next.js)

### Metadatos por página

Cada página exporta su propio `metadata` desde un Server Component:

```jsx
export const metadata = {
  title: "Contacto | Moises Script",
  description: "¿Tienes un proyecto en mente? ...",
  alternates: { canonical: "/contacto" },
};
```

- **`metadataBase`** está definido en `src/app/layout.jsx` como `https://www.moises-script.cl`, así que las URLs relativas de canonical, Open Graph e imágenes se resuelven correctamente.
- **`alternates.canonical`** evita contenido duplicado: cada página declara su URL oficial (por ejemplo `/blog`, `/contacto`, `/diseno-ux-ui`).
- **Open Graph y Twitter Cards** están en la home, las landings y los artículos del blog, con título, descripción, URL, `siteName`, `locale: es_CL`, tipo (`website` o `article`) e imagen (`og-image.jpg` o `moisescontreras.webp`).
- **Autores**: la home y los artículos declaran `authors: [{ name: "Moisés Contreras", url: "https://www.moises-script.cl" }]` y `creator: "Moisés Contreras"`. Esto refuerza la autoría (E-E-A-T).
- **`robots`**: las páginas de `/designsystem` son públicas e indexables (sin `noindex` en su metadata). Las páginas internas (`/articulointerno`, `/proyectointerno`) están bloqueadas en `robots.txt`.

### Páginas estáticas en build time

Las rutas dinámicas `/blog/[slug]` y `/proyectos/[slug]` usan:

```js
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "nichoux" }, /* ... */];
}
```

Resultado: **solo existen las páginas listadas** y se generan como HTML estático en el build. Los buscadores y los bots de IA reciben el contenido completo en la primera petición HTTP, sin necesidad de ejecutar JavaScript. Es la base técnica de un buen SEO/GEO y además hace el sitio más rápido y barato de servir.

### Estructura semántica

- `<main>` en `layout.jsx` envuelve el contenido de todas las páginas.
- Un solo `<h1>` por página, con `<h2>` y `<h3>` jerárquicos.
- Los artículos del blog se renderizan dentro de `<article>`.
- Las imágenes relevantes llevan `alt` descriptivo.
- Los enlaces internos usan `next/link` (navegación en cliente con prefetch).

### Velocidad y buenas prácticas

- `next/font/google` descarga las fuentes en build y las sirve desde el propio dominio (sin llamadas a Google Fonts en tiempo de ejecución).
- Tailwind genera solo el CSS usado.
- Los componentes interactivos pesados (formularios, landings) se cargan con `dynamic(..., { ssr: false })`, manteniendo el HTML inicial liviano.
- `next.config.js` quita los `console` en producción y ajusta la generación estática.

## 2. Datos estructurados (JSON-LD)

Esta es la columna vertebral del GEO: permite que los motores de IA entiendan el sitio como una **entidad** y no como texto suelto. Los `@id` se referencian entre sí para formar un grafo.

### En el layout raíz (`src/app/layout.jsx`)

Se inyecta un `@graph` con cuatro tipos:

| Tipo | `@id` | Qué declara |
| --- | --- | --- |
| `Person` | `#person` | Moisés Contreras: nombre, cargo, nacionalidad (Chile), `knowsAbout`, `sameAs` (Instagram, Threads, LinkedIn, GitHub). |
| `Organization` | `#organization` | Moises Script: nombre, logo (`/favimoises.svg`), fundador (referencia a `#person`), ubicación (Chile), perfiles sociales. |
| `WebSite` | `#website` | El sitio: nombre, descripción, idioma `es-CL`, autor y editor referenciados. |
| `ProfessionalService` | `#service` | El servicio: qué ofrece, proveedor (`#organization`), área servida (`CL`), `serviceType` (Diseño UX, Diseño UI, Frontend Development). |

Ejemplo (extracto simplificado):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.moises-script.cl/#person",
      "name": "Moisés Contreras",
      "alternateName": "Moises Script",
      "jobTitle": "Diseñador UX / UI & Frontend Developer",
      "knowsAbout": ["Diseño UX", "Diseño UI", "Frontend Development", "React", "Next.js", "..."],
      "sameAs": ["https://github.com/comicway", "https://www.linkedin.com/in/moises-script/", "..."]
    }
  ]
}
```

### En la home (`src/app/page.jsx`)

Se añade un `WebPage` (`#webpage`) que enlaza con `#website`, `#service` y `#person`:

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.moises-script.cl/#webpage",
  "url": "https://www.moises-script.cl",
  "inLanguage": "es-CL",
  "isPartOf": { "@id": "https://www.moises-script.cl/#website" },
  "about": { "@id": "https://www.moises-script.cl/#service" },
  "author": { "@id": "https://www.moises-script.cl/#person" }
}
```

### En cada artículo del blog (`src/app/blog/[slug]/page.jsx`)

Se genera un `BlogPosting` dinámico por artículo:

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://www.moises-script.cl/blog/<slug>/#blogposting",
  "headline": "<título>",
  "description": "<descripción>",
  "url": "https://www.moises-script.cl/blog/<slug>",
  "inLanguage": "es-CL",
  "datePublished": "<fecha>",
  "dateModified": "<fecha>",
  "keywords": ["..."],
  "image": "https://www.moises-script.cl/moisescontreras.webp",
  "author": { "@id": "https://www.moises-script.cl/#person" },
  "publisher": { "@id": "https://www.moises-script.cl/#website" },
  "isPartOf": { "@id": "https://www.moises-script.cl/#website" }
}
```

Fíjate que `author`, `publisher` e `isPartOf` **no repiten datos**: apuntan a los `@id` definidos en el layout. Esa es la forma correcta de construir un grafo de entidad.

> **Regla**: si cambias el dominio, el nombre del autor o un perfil social, actualiza el `@graph` de `layout.jsx`. Los demás esquemas heredan de ahí.

> **Observación detectada**: la imagen de autor referenciada en los metadatos y en el JSON-LD (`/moisescontreras.webp`) está declarada en la raíz del dominio, pero el archivo real vive en `public/asset/img/moisescontreras.webp`. Antes de publicar conviene corregir la ruta en `src/app/blog/[slug]/page.jsx` y en `src/app/layout.jsx`, o mover/copiar la imagen a `public/moisescontreras.webp`, para que Open Graph y Schema.org apunten a una URL existente.

## 3. Archivos para buscadores e IA

Todos viven en `public/`, por lo que se sirven directamente en la raíz del dominio.

### `robots.txt`

Incluye:

- Reglas generales (`User-agent: *`) con `Allow: /`, `Allow: /blog/`, `Allow: /proyectos/`, `Allow: /designsystem/` y bloqueo de `/articulointerno` y `/proyectointerno`.
- Reglas explícitas para bots de IA: `GPTBot` (OpenAI), `PerplexityBot`, `Google-Extended` (Gemini / AI Overviews), `cohere-ai`, `FacebookBot` (Meta AI) y `Applebot`, todos con `Allow` para el sitio, el blog, los proyectos y el sistema de diseño.
- Referencias a `Sitemap`, `LLMs-txt` y `LLMs-full-txt`.

### `sitemap.xml`

Lista manual de URLs con `lastmod`, `changefreq` y `priority`, separada en comentarios por bloques:

- **Core Pages**: `/`, `/proyectos`, `/blog`, `/contacto`, `/paidmedia`, `/diseno-ux-ui`.
- **Sistema de Diseño (SIX-Script)**: `/designsystem` y sus subpáginas (`/designsystem/circulo-oro`, `/tono-y-voz`, `/tokens`, `/colores`, `/tipografia`, `/espaciado`, `/imagenes`, `/componentes`, `/accesibilidad`).
- **Proyectos Dinámicos**: `/proyectos/<slug>`.
- **Blog Dinámico**: `/blog/<slug>`.

> **Importante**: este archivo **no se genera automáticamente**. Cada vez que publiques un artículo, proyecto o página nueva del sistema de diseño, agrega su URL con la fecha de actualización. Si olvidas hacerlo, la página existe y funciona, pero los buscadores tardarán más en descubrirla.

### Archivos `llms.txt`

El estándar emergente para que los LLMs encuentren un resumen curado del sitio:

- **`public/llms.txt`**: resumen general. Incluye quién es el autor, sus perfiles sociales, servicios, áreas de conocimiento y una lista de artículos con título, URL del `.txt` correspondiente, resumen de una línea y fecha. Al final apunta a `llms-full.txt`.
- **`public/llms-full.txt`**: todos los artículos concatenados en un solo archivo para lectura completa por parte de un LLM.
- **`public/llms-<slug>.txt`**: un archivo por artículo con el contenido completo de ese post (por ejemplo `llms-nichoux.txt`). Es el destino de los enlaces de la lista en `llms.txt`.

Estos archivos **también se actualizan a mano** al publicar un artículo nuevo.

## 4. Contenido y E-E-A-T

Las guías de Google (E-E-A-T: Experiencia, Pericia, Autoridad y Confianza) y los motores generativos premian contenido con autoría clara y experiencia real. En este sitio eso se trabaja así:

- **Primera persona y experiencia aplicada**: los artículos están escritos por Moisés Contreras contando su experiencia real como diseñador UX/UI (por ejemplo, metodologías aplicadas desde 2011, Lean UX, Design Thinking).
- **Autoría consistente**: el mismo autor en metadatos, JSON-LD (`Person`), `llms.txt` y contenido.
- **Enlaces a perfiles externos**: `sameAs` conecta la entidad con LinkedIn, GitHub, Instagram y Threads, consolidando el conocimiento que la IA tiene de la persona.
- **Títulos y descripciones orientados a búsqueda**: cada artículo y landing tiene `title`, `description` y `keywords` pensados para consultas reales (por ejemplo "diseño UX/UI Chile", "métricas UX", "vibe coding").
- **Contenido original y detallado**: artículos largos con explicaciones propias, ejemplos y tablas, que son más citables por un LLM.

### Qué mejora la "citabilidad" (quotability)

Los motores generativos citan fragmentos concretos. Para facilitarlo:

- Usa encabezados que sean preguntas o afirmaciones claras (`<h2>`, `<h3>`).
- Incluye definiciones tajantes en las primeras frases de cada sección.
- Usa listas y tablas para datos comparativos.
- Cierra con conclusiones o resúmenes fáciles de extraer.
- Mantén un tono directo y evita rodeos.

El plan GEO original también propone bloques "TL;DR" y esquemas `FAQPage` en artículos; cuando los agregues, hazlo con preguntas y respuestas reales (no inventadas) y valida el JSON-LD.

## 5. Analítica y medición de conversiones

- **Google Tag Manager** (`GTM-M6R2JKNM`) se carga en `layout.jsx` con `next/script` en estrategia `afterInteractive` (no bloquea el render).
- **@vercel/analytics** está montado en el layout para métricas de tráfico del despliegue en Vercel.
- **Eventos de conversión**: al enviar un formulario de las landings, el usuario va a `/diseno-ux-ui/gracias` o `/paidmedia/gracias`. Allí el componente `EventoGracias.jsx` empuja a `window.dataLayer`:

```js
window.dataLayer.push({
  event: "generate_lead",
  form: "diseno-ux-ui",
  page: "/diseno-ux-ui/gracias",
});
```

Esto permite configurar en GTM/GA4/Google Ads la conversión `generate_lead`. Si creas una landing nueva con formulario, replica el patrón: página de gracias + componente que empuja el evento + trigger en GTM.

## 6. Checklist al publicar contenido nuevo

### Artículo de blog

1. Crea el componente del artículo en `src/app/components/MiArticulo.jsx`.
2. Impórtalo y agrégalo a `blogData` en `src/app/blog/[slug]/page.jsx` con `title`, `description`, `keywords`, `datePublished`, `dateModified`.
3. Agrega el slug a `generateStaticParams()` en el mismo archivo.
4. Agrega la URL a `public/sitemap.xml` (bloque "Blog Dinámico") con `lastmod`.
5. Agrega la entrada en `public/llms.txt` (título, enlace al `.txt`, resumen, fecha).
6. Crea `public/llms-<slug>.txt` con el contenido del artículo.
7. Actualiza `public/llms-full.txt` concatenando el artículo.
8. Si corresponde, enlaza el artículo desde `BlogRecientes` o desde otro artículo.
9. Verifica `npm run build` y revisa que el JSON-LD `BlogPosting` aparezca en el HTML.

### Proyecto nuevo

1. Crea el componente en `src/app/components/MiProyecto.jsx`.
2. Regístralo en `projectData` y en `generateStaticParams()` de `src/app/proyectos/[slug]/page.jsx`.
3. Agrega la URL a `public/sitemap.xml` (bloque "Proyectos Dinámicos").
4. Agrega la tarjeta en el listado `src/Components/Proyectos/Proyectos.jsx` (y en `ProyectosRecientes` si quieres que aparezca en la home).
5. Verifica que la imagen de portada exista en `public/asset/img/` y tenga `alt`.

### Landing nueva

1. Crea la página con metadata completa (title, description, keywords, canonical, openGraph, twitter).
2. Si es una landing de conversión, agrega su página de gracias y su evento GTM.
3. Agrega la URL a `public/sitemap.xml`.
4. Verifica que el formulario apunte a `/api/sendEmail` y maneje errores.

### Cambios de identidad o dominio

- Cambia el dominio en `metadataBase` (`layout.jsx`), en los `@id` del JSON-LD, en `sitemap.xml`, `robots.txt`, `llms*.txt`, en los `canonical` de las páginas y en las URLs de Open Graph.
- Cambia perfiles sociales en `sameAs` (JSON-LD) y en `llms.txt`.

## 7. Planes a futuro

Los documentos internos `public/asset/PlanGEO.md` y `public/asset/PlanContentful.md` describen mejoras pendientes:

- **GEO**: completar fases del plan (FAQPage, bloques de respuesta directa, monitoreo de citas en ChatGPT/Perplexity, revisión de metadatos avanzados).
- **Contenido**: migrar blog y proyectos a **Contentful** para publicar sin tocar código. Si se hace, hay que mantener los `generateStaticParams`/metadatos o adaptarlos a los datos del CMS, y no olvidar sitemap y `llms.txt`.

Cualquier cambio en estas áreas debe respetar las reglas de este documento: HTML estático, autoría clara, JSON-LD conectado por `@id`, canonical correcto y archivos para IA actualizados.
