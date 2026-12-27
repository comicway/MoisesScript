# Sistema de diseño SIX-Script (`/designsystem`)

La carpeta `/designsystem` no es una librería de componentes instalable: es **una sección documental dentro del mismo sitio** que explica cómo se construye visualmente moises-script. Sirve para que diseño y desarrollo trabajen con los mismos tokens, colores, tipografías y patrones de componentes.

## 1. Propósito

- **Una sola fuente de verdad**: los tokens que se documentan en `/designsystem` son los mismos que se usan en el código del sitio (`src/app/globals.css`).
- **Onboarding visual**: una persona nueva ve el criterio de marca (círculo de oro, tono y voz), los fundamentos (color, tipografía, espaciado, imágenes) y los componentes (átomos, moléculas, organismos).
- **Documentación viva**: al estar hecha en React y Tailwind, los ejemplos son componentes reales, no capturas. Si cambia un token, la página puede reflejarlo.
- **Pública y disponible para la comunidad**: sus páginas están habilitadas para indexación en `robots.txt`, incluidas en `sitemap.xml` y sin `noindex` en sus metadatos, para que cualquier persona pueda consultar el sistema SIX-Script desde buscadores.

## 2. Cómo se integra en el sitio

### Layout propio: `DesignSystemShell`

Todas las páginas de `/designsystem` comparten el mismo envoltorio, `src/Components/DesignSystem/DesignSystemShell.jsx`:

```jsx
import DesignSystemSidebar from "./DesignSystemSidebar";

export default function DesignSystemShell({ children }) {
    return (
        <div className="flex flex-col border-t border-azulbrillante bg-fondoweb font-Inter text-letrablanca lg:flex-row">
            <DesignSystemSidebar />
            <div className="min-w-0 flex-1">{children}</div>
        </div>
    );
}
```

- En pantallas grandes (`lg`) es un layout de dos columnas: barra lateral de navegación + contenido.
- En móvil se apilan (columna).
- El `Header` y el `Footer` globales siguen viniendo del layout raíz (`src/app/layout.jsx`), igual que en el resto del sitio.
- `min-w-0 flex-1` en el contenedor de contenido evita que los elementos anchos (tablas, bloques de código) rompan el layout flex.

### Cómo se ve una página

Cada ruta es un `page.jsx` de servidor que exporta metadata y renderiza su componente dentro de `DesignSystemShell`:

```jsx
// src/app/designsystem/componentes/page.jsx
import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Componentes from "../../../Components/DesignSystem/Componentes";

export const metadata = {
    title: "Componentes | SIX-Script Design System",
    description: "Los componentes del sistema Moises Script organizados en átomos, moléculas y organismos según Atomic Design.",
};

export default function ComponentesPage() {
    return (
        <DesignSystemShell>
            <Componentes />
        </DesignSystemShell>
    );
}
```

Todas las páginas de la sección son públicas e indexables: no llevan `noindex`, están permitidas en `public/robots.txt` (`Allow: /designsystem/`) y figuran en `public/sitemap.xml`.

### Correspondencia ruta ↔ componente

| Ruta | Componente en `src/Components/DesignSystem/` |
| --- | --- |
| `/designsystem` | `IntroContent.jsx` |
| `/designsystem/circulo-oro` | `CirculoOro.jsx` |
| `/designsystem/tono-y-voz` | `TonoYVoz.jsx` |
| `/designsystem/tokens` | `Tokens.jsx` + `datosTokens.js` |
| `/designsystem/colores` | `Colores.jsx` |
| `/designsystem/tipografia` | `Tipografia.jsx` |
| `/designsystem/espaciado` | `Espaciado.jsx` |
| `/designsystem/imagenes` | `Imagenes.jsx` |
| `/designsystem/componentes` | `Componentes.jsx` |
| `/designsystem/accesibilidad` | `Accesibilidad.jsx` |

## 3. La barra lateral de navegación

El menú lateral es `src/Components/DesignSystem/DesignSystemSidebar.jsx`. Es un componente cliente (`"use client"`) porque usa `usePathname()` y estado para saber qué grupo/ítem resaltar y para mostrar el índice de secciones de la página actual.

### Estructura del menú

La navegación se define en un arreglo `navegacion` con tres tipos de entrada:

```js
const navegacion = [
    { tipo: "grupo", etiqueta: "INTRODUCCIÓN", ruta: "/designsystem" },
    { tipo: "grupo", etiqueta: "PRINCIPIOS DE MARCA" },
    { tipo: "item", etiqueta: "Círculo de oro", ruta: "/designsystem/circulo-oro" },
    { tipo: "item", etiqueta: "Tono y Voz", ruta: "/designsystem/tono-y-voz" },
    { tipo: "grupo", etiqueta: "FUNDAMENTOS" },
    { tipo: "item", etiqueta: "Tokens", ruta: "/designsystem/tokens", subitems: SUBCATEGORIAS_TOKENS },
    // ...
    { tipo: "grupo", etiqueta: "COMPONENTES", ruta: "/designsystem/componentes" },
    { tipo: "item", etiqueta: "Átomos", ruta: "/designsystem/componentes#atomo", ancla: "atomo", seccion: "componentes" },
    // ...
    { tipo: "grupo", etiqueta: "ACCESIBILIDAD", ruta: "/designsystem/accesibilidad" },
    { tipo: "item", etiqueta: "Lectura", ruta: "/designsystem/accesibilidad#lectura", ancla: "lectura", seccion: "accesibilidad" },
];
```

- **`grupo`**: un encabezado de sección. Puede tener `ruta` propia (se comporta como enlace) o no (solo agrupa).
- **`item`**: un enlace a una página o a una sección interna (`#ancla`).
- **`subitems`**: lista de anclas internas de una página. Se definen en constantes separadas (`SUBCATEGORIAS_TOKENS`, `SECCIONES_COMPONENTES`, `SECCIONES_ACCESIBILIDAD`) y además se registran en `SECCIONES_POR_RUTA` para que la barra lateral muestre el índice cuando estás en esa ruta.

### Cómo se resalta la ruta activa

La función `obtenerEstadoRuta(ruta)` compara el `pathname` actual con cada ruta y devuelve qué grupo y qué ítem deben marcarse como activos. Si agregas una página nueva, **debes añadir su regla ahí** además de en `navegacion`; si no, la página funcionará pero el menú no resaltará dónde estás.

### Anclas internas

Las páginas con secciones (Tokens, Componentes, Accesibilidad) usan `<section id="...">` y la barra lateral enlaza a `/designsystem/<pagina>#<id>`. La regla importante es:

> **El `id` de la sección en el componente y el `id` del arreglo de secciones en la barra lateral deben coincidir exactamente.**

Ejemplo en `Componentes.jsx`:

```js
const SECCIONES = [
    { etiqueta: "Átomos", id: "atomo" },
    { etiqueta: "Moléculas", id: "molecula" },
    { etiqueta: "Organismos", id: "organismo" },
];
```

Y en el JSX, cada bloque envuelto en `<section id="atomo">`, `<section id="molecula">`, `<section id="organismo">`.

### Estado actual de Accesibilidad

- La página `/designsystem/accesibilidad` tiene las secciones **Lectura** (`id="lectura"`) y **Mensajes** (`id="mensajes"`) en `Accesibilidad.jsx`.
- En el menú lateral solo se muestra **Lectura**; el subitem **Mensajes** se quitó de la navegación.
- El menú lateral también se depuró de enlaces que no correspondían a páginas activas del sistema.

Si en el futuro vuelves a exponer una sección en el menú, agrega su entrada en `SECCIONES_ACCESIBILIDAD` y en `navegacion`, y verifica que el `id` exista en `Accesibilidad.jsx`.

## 4. Tokens: de Figma a Tailwind

El sistema de tokens tiene tres capas. Entenderlas te evita duplicar valores.

### Capa 1: Figma (origen)

Los tokens se definen en el archivo de diseño "Design Systems Moises.Script", página "Tokens". Ahí viven las variables primitivas (escalas de color Cyan, Navy, Orange, Slate, Neutral; tipografía; espacio; borde; radio) y las variables semánticas que apuntan a las primitivas (`brand.primary → color.orange.500`, `bg.page → color.navy.950`, etc.).

### Capa 2: `datosTokens.js` (documentación de tokens)

`src/Components/DesignSystem/datosTokens.js` es un archivo generado desde las variables del archivo de diseño. **No se edita a mano**: si cambian los tokens en Figma, se regenera desde la exportación de variables del archivo.

Su forma:

```js
export const SECCIONES_TOKENS = [
    {
        id: "color-primitive",
        titulo: "Color Primitive",
        grupos: [
            {
                titulo: "Cyan",
                filas: [
                    // [token, tipoEjemplo, valor, sufijo, alias, descripcion]
                    ["color.cyan.300", "color", "#88E8F2", "", null, null],
                    // ...
                ],
            },
            // Navy, Orange, Slate, Neutral...
        ],
    },
    {
        id: "color-semantic",
        titulo: "Color Semantic",
        grupos: [
            {
                titulo: "Semantic",
                filas: [
                    ["brand.primary", "color", "#F29422", "", "color.orange.500", null],
                    ["bg.page", "color", "#071226", "", "color.navy.950", null],
                    // ...
                ],
            },
        ],
    },
    // typography-primitive, space, border, radius
];
```

Cada fila tiene seis columnas:

| Posición | Campo | Ejemplo | Para qué sirve |
| --- | --- | --- | --- |
| 0 | `token` | `brand.primary` | Nombre del token en notación con puntos. |
| 1 | `tipoEjemplo` | `color` | Cómo se representa el valor en la columna "Ejemplo". |
| 2 | `valor` | `#F29422` | Valor resuelto (hex, número, texto). |
| 3 | `sufijo` | `px`, `%`, `""` | Unidad a mostrar. |
| 4 | `alias` | `color.orange.500` | Token primitivo al que apunta (solo semánticos). |
| 5 | `descripcion` | texto o `null` | Nota opcional de la variable. |

`Tokens.jsx` recorre `SECCIONES_TOKENS` y dibuja las tablas de cada sección. Las secciones disponibles hoy son: **Color Primitive**, **Color Semantic**, **Typography Primitive**, **Space**, **Border** y **Radius**. La barra lateral (`SUBCATEGORIAS_TOKENS`) replica esos `id` como anclas.

### Capa 3: `globals.css` (tokens consumibles por Tailwind)

Para que el sitio pueda usar los tokens con clases, los valores principales están declarados en `@theme` dentro de `src/app/globals.css`:

```css
@theme {
  /* Colores */
  --color-fondoweb: #071226;        /* bg.page */
  --color-letrablanca: #F4F4F4;
  --color-fondobtnmenu: #456173;
  --color-colorborder: #2D4B73;     /* bg.surface */
  --color-naranjo: #F29422;         /* brand.primary */
  --color-azulbrillante: #88E8F2;   /* brand.secondary */
  --color-custom-gray: #313131;
  --color-linkoff: #808080;

  /* Espaciados */
  --spacing-106: 106px;
  --spacing-55: 55px;
  --spacing-18: 18px;
  --spacing-41: 41px;
  --spacing-7px: 7px;
  --spacing-500: 500px;
  --spacing-94: 94px;

  /* Tipografías */
  --font-Oswald: var(--font-oswald), sans-serif;
  --font-Inter: var(--font-inter), sans-serif;
  --font-Bebas: var(--font-bebas), sans-serif;

  /* Tamaños de texto */
  --text-titulopagina: 28px;
  --text-h1pagina: 111px;
}
```

Tailwind v4 convierte cada variable en utilidades:

- `--color-naranjo` → `bg-naranjo`, `text-naranjo`, `border-naranjo`.
- `--font-Oswald` → `font-Oswald`.
- `--text-h1pagina` → `text-h1pagina`.
- `--spacing-55` → `p-55`, `mt-55`, etc.

Las fuentes (`--font-oswald`, `--font-inter`, `--font-bebas`) vienen de `next/font/google` en `src/app/layout.jsx`.

### Regla práctica

- **Para estilos del sitio**: usa las utilidades de Tailwind que salen de `@theme` (por ejemplo `bg-fondoweb`, `text-azulbrillante`, `font-Oswald`).
- **Si un token semántico de Figma no existe en `@theme`**: agrégalo primero a `globals.css` (con un comentario que diga a qué token semántico corresponde) y úsalo. Evita escribir valores hex sueltos en los componentes.
- **Si cambias valores**: actualiza `datosTokens.js` regenerándolo desde el archivo de diseño (no a mano) y revisa que `/designsystem` siga mostrando la información correcta.
- **Si agregas una categoría de tokens**: añade su bloque a `SECCIONES_TOKENS` (id, título, grupos, filas) y su entrada a `SUBCATEGORIAS_TOKENS` en `DesignSystemSidebar.jsx`.

## 5. Componentes (Atomic Design)

`Componentes.jsx` organiza los componentes en tres niveles:

- **Átomos**: elementos básicos que funcionan solos (botones, etiquetas, iconos). Concentran decisiones de color, tipografía y espaciado.
- **Moléculas**: combinación de átomos con una función concreta (indicador de datos personales, barra de búsqueda, tarjeta simple...).
- **Organismos**: piezas completas que dan forma a una pantalla (por ejemplo, un encabezado de sección o un bloque de formulario).

Cada nivel tiene su `<section id="...">` (`atomo`, `molecula`, `organismo`) y su introducción en texto. La página se ve como una galería de ejemplos reales construidos con los tokens del sistema, no como imágenes estáticas.

### Cómo añadir un componente a la documentación

1. Crea el ejemplo dentro de la sección que le corresponda en `Componentes.jsx` (átomo, molécula u organismo).
2. Usa las utilidades derivadas de los tokens (`bg-fondoweb`, `text-naranjo`, `border-colorborder`, `font-Oswald`, etc.).
3. Si el componente es interactivo, declara `"use client"` en el archivo (hoy `Componentes.jsx` ya lo es).
4. Mantén los textos de ejemplo en español y con sentido (no uses "lorem ipsum").
5. Verifica que el `id` de la sección no cambie, o si cambia, actualiza también `SECCIONES` en el componente, `SECCIONES_COMPONENTES` y `navegacion` en `DesignSystemSidebar.jsx`.

## 6. Resto de páginas del sistema

- **`IntroContent.jsx`** (`/designsystem`): portada del sistema con los tres bloques (principios de marca, fundamentos, componentes) y un gradiente decorativo sutil. Usa el patrón de hero de las páginas interiores.
- **`CirculoOro.jsx`**: explica el propósito de marca (por qué, cómo, qué).
- **`TonoYVoz.jsx`**: guías de redacción y personalidad de la marca.
- **`Colores.jsx`**: paleta visual, agrupada por familias (Cyan, Navy, Orange, Slate, Neutral) y usos semánticos.
- **`Tipografia.jsx`**: fuentes (Oswald para títulos, Inter para cuerpo, Bebas para acentos) y escala.
- **`Espaciado.jsx`**: sistema de espacios y ritmo vertical.
- **`Imagenes.jsx`**: criterios de uso de imágenes, proporciones y estilos.
- **`Accesibilidad.jsx`**: criterios de legibilidad, contraste y mensajes claros.

## 7. Cómo agregar una página nueva al sistema de diseño

Checklist:

1. Crea el componente en `src/Components/DesignSystem/MiPagina.jsx` (cliente si usa hooks).
2. Crea `src/app/designsystem/mi-pagina/page.jsx` con `DesignSystemShell` y `metadata` (pública e indexable, sin `noindex`).
3. Agrega la entrada en `navegacion` de `DesignSystemSidebar.jsx` (tipo `item`, etiqueta, ruta).
4. Agrega la regla de ruta activa en `obtenerEstadoRuta()`.
5. Si la página tiene secciones con anclas: crea la constante de secciones, regístrala en `SECCIONES_POR_RUTA` y agrega `<section id="...">` en el componente.
6. Agrega la URL a `public/sitemap.xml` y verifica que `public/robots.txt` no bloquee `/designsystem/`.
7. Revisa que no queden enlaces rotos ni espacios vacíos en el menú.
8. Prueba en escritorio y móvil en `http://localhost:3002/designsystem/mi-pagina`.

## 8. Errores comunes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| El menú lateral no resalta la página en la que estoy | Falta la regla en `obtenerEstadoRuta()` | Agrega el `if` correspondiente en `DesignSystemSidebar.jsx`. |
| El enlace `#seccion` no hace scroll a la sección | El `id` del `<section>` no coincide con el del arreglo de secciones | Igualar ambos `id` (revisa también `SECCIONES_POR_RUTA`). |
| Un color nuevo se ve distinto en otras páginas | Se usó un hex suelto en lugar del token | Declara el color en `@theme` y usa la utilidad. |
| Los estilos del sistema no se aplican | Falta `@import "tailwindcss";` o el bloque `@theme` en `globals.css` | Revisa `src/app/globals.css`. |
| Una página de `/designsystem` no aparece en Google | Falta su URL en `sitemap.xml`, existe un `Disallow` en `robots.txt` o tiene `noindex` en su metadata | Agrega la ruta al sitemap, revisa `robots.txt` y quita `robots: { index: false }` del `page.jsx`. |
