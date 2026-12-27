# Roadmap y módulos de contenido

Este documento resume cómo funcionan hoy los dos módulos de contenido que crecen con el tiempo (**blog** y **proyectos**) y qué mejoras están planificadas. No es una promesa de fechas: es un mapa para que sepas dónde tocar y qué viene después.

## 1. Blog

### Estado actual

- **Listado**: `/blog` (`src/app/blog/page.jsx` → `src/Components/Blog/Blog.jsx`). Muestra tarjetas de artículos con filtros por categoría: `ux`, `frontend`, `video` (botones que alternan visibilidad con estado local).
- **Artículo**: `/blog/[slug]` (`src/app/blog/[slug]/page.jsx`). Es una ruta estática generada con `generateStaticParams`; el contenido de cada artículo es un componente JSX en `src/app/components/`:
  - `NichoUx.jsx` → `nichoux`
  - `UxProba.jsx` → `diseno-ux-y-probabiliades`
  - `QueEsDisenoUXUI.jsx` → `que-es-diseno-ux-ui`
  - `AgileMarketing.jsx` → `metodos-agiles-y-el-marketing`
  - `AnaliticaMetricaUX.jsx` → `analitica-y-metricas-ux`
  - `VibeCodingVsInge.jsx` → `vibe-coding-vs-ingenieria-de-prompts`
- **Home**: `src/Components/BlogRecientes/BlogRecientes.jsx` muestra artículos recientes (tarjetas estáticas).
- **SEO/GEO por artículo**: metadata dinámica en `generateMetadata`, JSON-LD `BlogPosting`, entrada en `sitemap.xml`, enlace en `llms.txt`, archivo `llms-<slug>.txt` y concatenado en `llms-full.txt`.
- **Página interna**: `/articulointerno` (componentes en `src/Components/ArticuloInterno/`) es un espacio separado, bloqueado en `robots.txt`, para artículos que no se publican en el blog principal.

### Cómo publicar un artículo (resumen)

La checklist detallada está en [seo-strategy.md](./seo-strategy.md#6-checklist-al-publicar-contenido-nuevo). En corto:

1. Crear componente en `src/app/components/`.
2. Registrarlo en `blogData` y `generateStaticParams()` de `src/app/blog/[slug]/page.jsx`.
3. Actualizar `sitemap.xml`, `llms.txt`, `llms-<slug>.txt` y `llms-full.txt`.
4. Enlazarlo desde el listado o desde `BlogRecientes`.
5. `npm run build` y revisar.

### Mejoras planificadas

- **Bloques "TL;DR" y FAQ** al inicio o final de artículos, con JSON-LD `FAQPage` cuando aplique, para mejorar la extracción por IA (ver `public/asset/PlanGEO.md`).
- **Metadatos enriquecidos** (`article:section`, `article:tag`, más autores, imagen por artículo) si se agregan portadas propias.
- **Categorías unificadas**: hoy los filtros están en el componente y las categorías no se declaran en `blogData`; se puede centralizar en un campo `categoria` para generar filtros y metadatos consistentes.
- **Migración a CMS**: ver punto 4.

## 2. Proyectos (portafolio)

### Estado actual

- **Listado**: `/proyectos` (`src/app/proyectos/page.jsx` → `src/Components/Proyectos/Proyectos.jsx`). Grid de tarjetas con filtros por categoría: `ux`, `frontend`, `video`.
- **Caso de estudio**: `/proyectos/[slug]` (`src/app/proyectos/[slug]/page.jsx`), también estático con `generateStaticParams`. Los componentes viven en `src/app/components/`:
  - `ComicApp.jsx` → `comicapp`
  - `ToomicsApp.jsx` → `toomics`
  - `MegaBook.jsx` → `megabook`
  - `OdisyShoot.jsx` → `odisyshoot`
  - `RoverPhotoApp.jsx` → `roverphotoapp`
- **Home**: `src/Components/ProyectosRecientes/ProyectosRecientes.jsx` muestra proyectos destacados.
- **Página interna**: `/proyectointerno` (componentes en `src/Components/ProyectoInterno/`) es un espacio separado, bloqueado en `robots.txt`, para proyectos internos/experimentos.

### Cómo agregar un proyecto (resumen)

1. Crear componente en `src/app/components/`.
2. Registrarlo en `projectData` y `generateStaticParams()` de `src/app/proyectos/[slug]/page.jsx`.
3. Agregar la tarjeta en `src/Components/Proyectos/Proyectos.jsx` (con su categoría) y, si corresponde, en `ProyectosRecientes`.
4. Subir la portada a `public/asset/img/`.
5. Agregar la URL a `public/sitemap.xml`.
6. `npm run build` y revisar.

### Mejoras planificadas

- **Metadatos sociales** para casos de estudio (hoy `generateMetadata` solo define title, description y canonical; se pueden añadir Open Graph/Twitter con imagen de portada).
- **JSON-LD** de tipo `CreativeWork` o `CaseStudy` si se quiere reforzar GEO.
- **Datos centralizados**: extraer `projectData` y las tarjetas a un único origen para evitar listar el mismo proyecto en tres lugares (listado, recientes, página dinámica).
- **Migración a CMS**: ver punto 4.

## 3. Módulos relacionados

- **Landings comerciales** (`/diseno-ux-ui`, `/paidmedia`): embudos con formulario, página de gracias y evento GTM `generate_lead`. No son módulos de contenido, pero comparten la lógica de conversión. Si se agrega una landing nueva, sigue el mismo patrón (ver [seo-strategy.md](./seo-strategy.md)).
- **Sistema de diseño** (`/designsystem`): documentación pública e indexable del sistema SIX-Script, disponible para la comunidad. Ver [design-system.md](./design-system.md).
- **Páginas internas** (`/articulointerno`, `/proyectointerno`): contenido de trabajo no indexado, con sus propios componentes en `src/Components/ArticuloInterno/` y `src/Components/ProyectoInterno/`.

## 4. Migración a Contentful (plan pendiente)

Existe un plan detallado en `public/asset/PlanContentful.md` para reemplazar el contenido hardcodeado de blog y proyectos por un **CMS headless (Contentful)**. El objetivo es poder publicar y editar desde un panel sin tocar código ni redesplegar.

### Qué implicaría

- Instalar `contentful` y configurar credenciales en `.env.local` (variables del `Space ID` y `Access Token`).
- Crear una capa de servicios (`src/services/...`) con funciones como `getProyectos()` y `getArticulosBlog()`.
- Crear en Contentful dos *Content Types*: **Proyecto** y **Artículo Blog**, con campos de título, categoría, imagen de portada, slug y cuerpo (Rich Text o Markdown).
- Adaptar `Proyectos.jsx`, `Blog.jsx`, `BlogRecientes.jsx`, `ProyectosRecientes.jsx` y las rutas dinámicas para consumir los datos del CMS.
- Mantener lo que ya funciona bien: `generateStaticParams`, `generateMetadata`, JSON-LD y las páginas estáticas. Con Contentful se puede seguir generando estático en build o usar ISR (`revalidate`).

### Riesgos y cuidados

- **No romper SEO/GEO**: los metadatos, canonical y JSON-LD deben seguir generándose por artículo/proyecto. Si el CMS aporta los datos, hay que mapearlos a `metadata` y `BlogPosting`.
- **Mantener sitemap y `llms*.txt`**: si no se automatizan, seguirán siendo manuales; conviene generar al menos el sitemap desde los datos del CMS.
- **Variables de entorno**: no subir credenciales al repositorio (`.env*` ya está en `.gitignore`).
- **Rendimiento**: definir si se usa SSG en build o revalidación; no convertir todo en cliente.

## 5. Otras ideas de evolución

- **Automatizar `sitemap.xml` y `llms.txt`** con un script o desde los datos de blog/proyectos para reducir el error humano al publicar.
- **Centralizar el contenido** de blog/proyectos en un archivo de datos único que alimente listado, recientes y páginas dinámicas.
- **Revisar `react-router-dom`**: si ningún componente lo importa, eliminarlo de `package.json` y del lockfile.
- **Revisar `package-old.json`**: archivo histórico; si ya no se necesita, moverlo fuera del repo o eliminarlo.
- **Agregar pruebas de build** en CI (por ejemplo, `npm run build`) para detectar rutas o metadatos rotos antes de desplegar.
- **Accesibilidad**: continuar documentando criterios en `/designsystem/accesibilidad` y revisar contraste/teclado en páginas nuevas.
- **Analítica**: definir eventos de GTM para clics en WhatsApp/teléfono y descargas de CV, además de los leads de formularios.

## 6. Historial relevante de la rama

- **Sistema de diseño**: se depuró el menú lateral de `/designsystem` (se quitó el subitem **Mensajes** de **ACCESIBILIDAD**, manteniendo **Lectura**, y se retiraron enlaces que no correspondían a páginas activas).
- **Indexación pública**: `/designsystem` quedó habilitado para buscadores en `robots.txt`, incorporado a `sitemap.xml` y sin `noindex` en sus metadatos.
- **Documentación**: se creó la carpeta `docs/` con esta guía de onboarding y el documento técnico de Next.js (`nextjs-implementation.md`).
