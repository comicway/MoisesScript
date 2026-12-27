# Visión general del proyecto

## ¿Qué es moises-script?

**moises-script** es el sitio web personal y de servicios de **Moisés Contreras**, diseñador UX/UI y desarrollador frontend con base en Chile. Funciona como:

- **Portafolio**: muestra proyectos (ComicApp, Toomics, MegaBook, OdisyShoot, Rover Photo App) y el CV del autor.
- **Blog**: publica artículos en primera persona sobre diseño UX/UI, metodologías ágiles, analítica y IA aplicada al diseño.
- **Landing de servicios**: dos embudos de conversión independientes:
  - `/diseno-ux-ui` → servicios de diseño UX/UI y desarrollo de MVP.
  - `/paidmedia` → servicios de marketing digital / paid media.
- **Sistema de diseño**: la sección `/designsystem` documenta el sistema **SIX-Script** (tokens, colores, tipografías, componentes, accesibilidad, etc.). Es pública, está indexada por los buscadores y queda disponible para la comunidad como referencia de diseño y desarrollo.
- **Puente para buscadores e IA**: el sitio está optimizado para SEO clásico y para GEO (Generative Engine Optimization), es decir, para que ChatGPT, Perplexity, Gemini y otros LLM puedan entender, citar y recomendar el contenido.

El dominio de producción es `https://www.moises-script.cl` y se despliega en **Vercel**.

## Stack tecnológico

| Tecnología | Versión / uso | ¿Por qué se usa? |
| --- | --- | --- |
| **Next.js** | `16.3.0`, App Router | Renderizado híbrido: páginas estáticas (SSG) para blog y proyectos, metadatos nativos por página, rutas API y buen rendimiento base para SEO. |
| **React** | `19.2.8` | Componentes de interfaz. |
| **JavaScript (JSX)** | Sin TypeScript | Todo el proyecto está en `.jsx` / `.js`. Mantén el estilo existente. |
| **Tailwind CSS** | v4 con `@tailwindcss/postcss` | Estilos utilitarios. En v4 la configuración se hace en CSS con `@theme` (ver `src/app/globals.css`), no en `tailwind.config.js`. |
| **Formik** | `^2.4.9` | Formularios de contacto y de las landings (validación y estado). |
| **Axios** | `^1.19.0` | Envío de los formularios al endpoint `/api/sendEmail`. |
| **Nodemailer** | `^9.0.5` | Envío de correos con Gmail desde la API de Next.js. |
| **@vercel/analytics** | `^2.0.1` | Analítica del sitio desplegado en Vercel. |
| **date-fns** | `^4.4.0` | Utilidades de fechas (disponible para el blog/proyectos). |
| **react-router-dom** | `^7.18.2` | Dependencia heredada de una etapa anterior con Vite. Hoy el enrutamiento lo hace Next.js; no la uses para navegar. |
| **next/font/google** | Oswald, Inter, Bebas Neue | Fuentes self-hosted por Next, sin pedidos externos. |
| **Google Tag Manager** | Contenedor `GTM-M6R2JKNM` | Medición de conversiones y analítica. |
| **ESLint** | `^9` con `eslint-config-next` | Linting. El config está en `eslint.config.mjs`. |

### Requisitos de entorno

- **Node.js 24.x** (declarado en `engines` de `package.json`).
- Variables de entorno necesarias para que funcione el envío de correos (van en `.env.local`, que está ignorado por git):

```env
GMAIL_USER=tu_cuenta_de_gmail@gmail.com
GMAIL_APP_PASSWORD=contraseña_de_aplicacion_de_gmail
```

Sin estas variables el formulario no podrá enviar correos, aunque el resto del sitio funciona normal.

### Browsers objetivo

Definidos en `browserslist` de `package.json`: Chrome ≥ 95, Firefox ≥ 95, Safari ≥ 15.4, Edge ≥ 95, Opera ≥ 81. Tailwind y el CSS generado apuntan a navegadores modernos.

## Scripts disponibles

```bash
npm run dev     # next dev -p 3002  → desarrollo en http://localhost:3002
npm run build   # next build        → build de producción
npm run start   # next start -p 3001 → sirve el build en http://localhost:3001
npm run lint    # eslint
```

> El puerto de desarrollo es **3002** y el de producción local **3001**. Si ves algo corriendo en 3002, probablemente es el `npm run dev` de este proyecto.

## Mapa de rutas

### Páginas públicas

| Ruta | Archivo | Qué hace |
| --- | --- | --- |
| `/` | `src/app/page.jsx` | Home: presentación, CV, proyectos recientes y blog reciente. |
| `/proyectos` | `src/app/proyectos/page.jsx` | Listado de proyectos con filtros por categoría. |
| `/proyectos/[slug]` | `src/app/proyectos/[slug]/page.jsx` | Caso de estudio de cada proyecto (estático). |
| `/blog` | `src/app/blog/page.jsx` | Listado de artículos con filtros. |
| `/blog/[slug]` | `src/app/blog/[slug]/page.jsx` | Artículo individual (estático, con JSON-LD `BlogPosting`). |
| `/contacto` | `src/app/contacto/page.jsx` | Formulario de contacto. |
| `/diseno-ux-ui` | `src/app/diseno-ux-ui/page.jsx` | Landing de servicios UX/UI + MVP. |
| `/diseno-ux-ui/gracias` | `src/app/diseno-ux-ui/gracias/page.jsx` | Confirmación de envío + evento GTM `generate_lead`. |
| `/paidmedia` | `src/app/paidmedia/page.jsx` | Landing de servicios de paid media. |
| `/paidmedia/gracias` | `src/app/paidmedia/gracias/page.jsx` | Confirmación de envío + evento GTM. |
| `/articulointerno` | `src/app/articulointerno/page.jsx` | Página interna de artículos (excluida de robots). |
| `/proyectointerno` | `src/app/proyectointerno/page.jsx` | Página interna de proyectos (excluida de robots). |
| `not-found` | `src/app/not-found.jsx` | Página 404. |

### Sistema de diseño (público e indexable)

Las páginas de `/designsystem` son públicas y están habilitadas para indexación en `robots.txt`, en el `sitemap.xml` y en la metadata de cada página. La idea es que el sistema SIX-Script sirva también como referencia abierta para la comunidad.

| Ruta | Contenido |
| --- | --- |
| `/designsystem` | Introducción a SIX-Script. |
| `/designsystem/circulo-oro` | Principios de marca (círculo de oro). |
| `/designsystem/tono-y-voz` | Tono y voz de la marca. |
| `/designsystem/tokens` | Tablas de tokens (color, tipografía, spacing, border, radius). |
| `/designsystem/colores` | Paleta de colores. |
| `/designsystem/tipografia` | Escala tipográfica. |
| `/designsystem/espaciado` | Espaciados. |
| `/designsystem/imagenes` | Uso de imágenes. |
| `/designsystem/componentes` | Átomos, moléculas y organismos. |
| `/designsystem/accesibilidad` | Criterios de lectura, contraste y mensajes. |

### API

| Ruta | Método | Qué hace |
| --- | --- | --- |
| `/api/sendEmail` | `POST` | Recibe los datos del formulario, los valida y envía un correo con Nodemailer a `moiselias7@gmail.com`. |

## Lógica de negocio que hace único al proyecto

1. **Dos embudos de venta** (`/diseno-ux-ui` y `/paidmedia`) con formularios que validan en cliente (Formik), envían a `/api/sendEmail`, redirigen a una página de gracias y disparan un evento de conversión a GTM (`generate_lead`). Esto permite medir leads en Google Analytics y Google Ads.
2. **Contenido editorial propio** en primera persona, con fechas, palabras clave y autoría declarada. Es el activo principal de SEO/GEO.
3. **Identidad semántica** declarada con JSON-LD (`Person`, `Organization`, `WebSite`, `ProfessionalService`, `WebPage`, `BlogPosting`) en el layout raíz y en las páginas. Los `@id` se referencian entre sí para formar un grafo de entidad.
4. **Archivos para LLMs**: `llms.txt`, `llms-full.txt` y un `llms-*.txt` por artículo, más `robots.txt` con reglas para `GPTBot`, `PerplexityBot`, `Google-Extended`, etc. Esto es la parte GEO del proyecto.
5. **Sistema de diseño vivo y público**: `/designsystem` documenta el sistema SIX-Script con los mismos tokens que usa el sitio, abierto a la comunidad e indexable por buscadores. La documentación es el propio sitio.
6. **Sitio estático por defecto**: el blog y los proyectos usan `generateStaticParams` + `dynamicParams = false`, así que solo existen las páginas listadas y se generan en build time. Esto abarata el hosting y acelera la primera respuesta HTTP, algo que valoran buscadores y bots de IA.

## Cómo verificar que todo sigue bien

```bash
# 1. Levantar en desarrollo
npm run dev
# abrir http://localhost:3002

# 2. Revisar rutas clave
#    /, /blog, /proyectos, /contacto, /designsystem, /diseno-ux-ui

# 3. Compilar (detecta errores de build y metadata)
npm run build
```

Si `npm run lint` falla con `Cannot find package 'eslint-config-next'`, es un problema previo de dependencias y no está relacionado con los cambios que hagas en componentes o documentación.
