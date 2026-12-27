# Buscador del Design System

Este documento explica cómo funciona el buscador de la sección `/designsystem`, qué archivos lo componen y cómo modificarlo sin romper nada. Está escrito para alguien que recién empieza en el proyecto: no necesitas conocer nada avanzado de React para entenderlo.

---

## 1. En una frase

El buscador es una caja de texto en la barra lateral del Design System. Cuando escribes una palabra y apretás **Enter**, el sitio revisa un **índice de contenido** que ya viene incluido en el proyecto, muestra las coincidencias como **tarjetas** en la zona de contenido (a la derecha) y deja el **menú lateral intacto**.

No hay base de datos ni una API: **toda la búsqueda ocurre en tu navegador**.

---

## 2. Los archivos que participan

Todos viven en `src/Components/DesignSystem/`:

| Archivo | Para qué sirve | ¿Lo toco seguido? |
| --- | --- | --- |
| `indiceBusqueda.js` | Lista de todo el contenido que el buscador puede encontrar (títulos, rutas, resúmenes y textos). | **Sí**, cada vez que agregues contenido nuevo. |
| `utilesBusqueda.js` | Funciones que buscan coincidencias en el texto, arman el extracto y preparan el resaltado. | Casi nunca. |
| `BusquedaContexto.jsx` | Guarda el estado compartido de la búsqueda (lo que escribiste, la búsqueda activa y los resultados). | Poco. |
| `ResultadosBusqueda.jsx` | Dibuja la vista de resultados: tarjetas, paginación, estado vacío y botones. | Sí, si quieres cambiar el diseño. |
| `DesignSystemShell.jsx` | Envuelve todas las páginas del Design System. Decide si se ve el contenido normal o los resultados. | Poco. |
| `DesignSystemSidebar.jsx` | Contiene el campo “Buscar” y el menú lateral. | Si quieres cambiar el buscador o el menú. |

Además:

- `src/app/globals.css` → define la animación `ds-aparecer` que usan los resultados.
- `src/Components/DesignSystem/Colores.jsx`, `Tipografia.jsx`, `Espaciado.jsx`, `Imagenes.jsx`, `TonoYVoz.jsx` e `IntroContent.jsx` → tienen `id` en sus secciones para que los resultados puedan apuntar directamente a cada parte.

---

## 3. Cómo funciona paso a paso

Imagina el recorrido completo desde que escribes hasta que ves las tarjetas:

```
1. Escribes "color" en el campo Buscar
        ↓
2. Presionas Enter
        ↓
3. El componente Buscador llama a ejecutarBusqueda()
        ↓
4. ProveedorBusqueda guarda "color" como término activo
        ↓
5. buscarEnIndice("color") recorre el índice y devuelve las coincidencias ordenadas
        ↓
6. DesignSystemShell ve que hay búsqueda activa:
   - oculta el contenido normal con la clase "hidden"
   - muestra <ResultadosBusqueda />
        ↓
7. ResultadosBusqueda dibuja las tarjetas (6 por vez)
```

### ¿Qué es el “contexto”?

En React, un **contexto** es una forma de compartir datos entre componentes sin pasarlos manualmente de padre a hijo.

Aquí hay dos lugares que necesitan saber lo mismo:

- el **buscador** (para mostrar lo que escribiste y ejecutar la búsqueda);
- el **shell** (para saber si debe mostrar el contenido normal o los resultados);
- el **menú lateral** (para saber si hay una búsqueda activa y cerrarla si haces clic en una sección).

Para no repetir estado en tres lados, `BusquedaContexto.jsx` crea un “estado compartido” con `ProveedorBusqueda`, y cualquier componente que esté adentro lo puede leer con el hook `useBusqueda()`. Piénsalo como una pizarra común.

### La clave para que el menú no desaparezca

`DesignSystemShell.jsx` siempre dibuja el menú y el contenido así:

```jsx
<DesignSystemSidebar />

<div className="min-w-0 flex-1">
    <div className={buscando ? "hidden" : ""}>{children}</div>
    {buscando ? (
        <div id="ds-resultados">
            <ResultadosBusqueda />
        </div>
    ) : null}
</div>
```

- `children` es el contenido normal de la página (por ejemplo, la página de Colores).
- La barra lateral **está fuera** de ese bloque, por eso nunca se oculta ni se desmonta.
- Cuando hay búsqueda activa, el contenido normal solo se **esconde con CSS** (`hidden`) y en su lugar se muestra `ResultadosBusqueda`. Al cerrar la búsqueda, el contenido vuelve a aparecer tal como estaba.

### El shell es un componente cliente

`DesignSystemShell.jsx` empieza con `"use client"`. Eso significa que ese archivo corre en el navegador y puede usar estados y efectos (`useState`, `useEffect`). Las páginas que lo usan siguen siendo Server Components: le pasan su contenido como `children` y Next.js se encarga de renderizarlo. Por eso el sitio sigue siendo estático y rápido.

---

## 4. Cómo está armado el índice

Cada resultado del buscador sale de una **entrada** como esta en `indiceBusqueda.js`:

```js
{
    id: "paletas-color",                      // identificador único
    titulo: "Paletas de color",               // título que se ve en la tarjeta
    categoria: "Fundamentos · Colores",       // “etiqueta” superior de la tarjeta
    ruta: "/designsystem/colores#paletas-color", // a dónde lleva el enlace
    resumen: "Paletas Principal, Secundaria, Navy, Slate y Neutral de 0 a 1000.", // texto corto
    texto: "En base a los colores corporativos...", // texto largo donde se busca y se arma la vista previa
}
```

### Reglas de cada campo

| Campo | ¿Qué es? | Consejo |
| --- | --- | --- |
| `id` | Identificador único de la entrada. | No lo repitas. |
| `titulo` | Nombre de la sección o componente. | Corto y claro. |
| `categoria` | Grupo al que pertenece. | Usa el mismo formato que el resto: `Fundamentos · Colores`, `Componentes · Átomos`, etc. |
| `ruta` | URL a la que lleva el enlace. Puede incluir `#ancla`. | Si usas `#ancla`, el `id` debe existir en la página de destino. |
| `resumen` | 1 o 2 líneas de contexto. | Se muestra arriba del extracto. |
| `texto` | Todo el contenido buscable de esa sección. | Cuanto más texto real tengas, mejores extractos saldrán. |

### Contenido generado automáticamente

Para no escribir cientos de entradas a mano:

- **Tokens**: `indiceBusqueda.js` importa `SECCIONES_TOKENS` desde `datosTokens.js` y crea una entrada por cada categoría (`Color Primitive`, `Color Semantic`, `Typography Primitive`, `Space`, `Border`, `Radius`). Si algún día regeneras `datosTokens.js`, el índice se actualiza solo.
- **Átomos, moléculas y organismos**: se generan desde los arreglos `ATOMOS`, `MOLECULAS` y `ORGANISMOS` que están al principio de `indiceBusqueda.js`. Todo apunta a las anclas `#atomo`, `#molecula` y `#organismo` de `/designsystem/componentes`.

Hoy el índice tiene alrededor de **66 entradas**.

---

## 5. Cómo se hace la búsqueda

### 5.1 Limpiar el texto

Antes de comparar, la función `normalizarTexto()` (en `indiceBusqueda.js`) pasa todo a minúsculas y le quita las tildes:

```js
normalizarTexto("Tipografías") // → "tipografias"
```

Así, da lo mismo si escribes `tipografia`, `Tipografía` o `TIPOGRAFIAS`.

### 5.2 Buscar todas las palabras

`buscarEnIndice(consulta)` divide lo que escribiste por espacios. Por ejemplo, `"boton diagonal"` se convierte en dos palabras: `boton` y `diagonal`.

Una entrada aparece en los resultados **solo si contiene todas las palabras** en algún campo (título, categoría, resumen o texto). Luego se le asigna un puntaje:

| Coincide en... | Puntaje |
| --- | --- |
| `titulo` | +6 |
| `categoria` | +3 |
| `resumen` | +2 |
| `texto` | +1 |

Al final se ordenan de mayor a menor puntaje, y si empatan, por título alfabéticamente. Por eso, al buscar `tipografia`, primero aparece “Tipografías” y no una sección que solo menciona la palabra de pasada.

### 5.3 Resaltar lo encontrado

En `utilesBusqueda.js` existe `crearRegexBusqueda()`. Una “expresión regular” (o *regex*) es un patrón que sirve para encontrar texto. Aquí se construye un patrón que, por ejemplo, busca `tipografia` y también encuentra `Tipografía`, `TIPOGRAFÍAS`, etc.

- `dividirCoincidencias(texto, consulta)` corta el texto en pedazos: los que coinciden y los que no.
- `ResultadosBusqueda.jsx` convierte los pedazos que coinciden en `<mark>`, que es la etiqueta HTML para resaltar texto. Por eso la palabra buscada aparece naranja dentro de la vista previa.

### 5.4 Armar la vista previa

`crearExtracto(texto, consulta)` toma el texto largo y devuelve un pedazo de unos 190 caracteres alrededor de la primera coincidencia:

- intenta no cortar palabras a la mitad;
- agrega `…` al inicio o al final si cortó texto;
- si la palabra está al principio o no aparece, devuelve el inicio del texto.

---

## 6. La vista de resultados (`ResultadosBusqueda.jsx`)

### Qué muestra cada tarjeta

1. `categoria` en mayúsculas, celeste (`text-azulbrillante`).
2. `titulo` en Oswald naranjo (`text-naranjo`).
3. `resumen` corto en blanco.
4. Vista previa (`crearExtracto` + `<mark>`).
5. Enlace **“Ir a la sección”** con flecha diagonal.

Los estilos usan los tokens del sistema: `border-azulbrillante/50`, `bg-fondoweb`, `text-letrablanca`, `text-naranjo`, `font-Oswald`, `font-Inter`. No inventes colores nuevos: usa los del tema (`src/app/globals.css`).

### Paginación

Al principio se muestran **6 tarjetas**. Si hay más resultados aparece el botón **“Ver más resultados”** y un texto con “Mostrando X de Y resultados”. Este número sale de la constante:

```js
// src/Components/DesignSystem/ResultadosBusqueda.jsx
const POR_PAGINA = 6;
```

Cada vez que ejecutas una nueva búsqueda, la paginación vuelve a 6.

### Cuando no hay resultados

Se muestra una caja centrada con:

- icono de lupa;
- título “Sin coincidencias para …”;
- explicación amigable;
- sugerencias de términos;
- botón **“Limpiar búsqueda”**.

### Cuando sí hay resultados

También puedes cerrar los resultados con el botón **“Volver al contenido”** de la cabecera. Ambos botones llaman a `limpiarBusqueda()`, que vacía el texto del buscador y vuelve a mostrar el contenido normal.

### Transición

La animación se llama `ds-aparecer` y está definida en `src/app/globals.css`:

```css
@keyframes ds-aparecer {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
}
```

Se aplica con la clase `animate-[ds-aparecer_0.3s_ease-out_both]`. En `globals.css` también se desactiva cuando el usuario tiene activada la opción de reducir movimiento (`prefers-reduced-motion`).

---

## 7. Qué pasa al hacer clic en un resultado

Hay dos casos:

### Caso A: el resultado es de la misma página

Ejemplo: estás en `/designsystem/tipografia` y haces clic en **Typo Scale** (`/designsystem/tipografia#typo-scale`).

1. El enlace detecta que la ruta base (`/designsystem/tipografia`) es la página actual.
2. Llama a `irAResultado(ruta)`: limpia la búsqueda y guarda la ruta en `destinoPendiente`.
3. El contenido normal vuelve a mostrarse.
4. Después de dos `requestAnimationFrame` (para esperar a que React termine de mostrar el contenido), `desplazarAlAncla("typo-scale")` busca el elemento con ese `id` y hace scroll hasta él.
5. Se actualiza la URL con el hash usando `history.replaceState` (sin recargar).

### Caso B: el resultado es de otra página

Ejemplo: estás en `/designsystem/colores` y haces clic en **Círculo de Oro**.

1. Se llama a `limpiarBusqueda()`.
2. El `<Link>` de Next.js navega normalmente a la URL con su `#ancla`.
3. La nueva página se muestra con su contenido normal (no hay estado de búsqueda al llegar).

### Anclas: cómo asegurarte de que el salto funcione

Para que un `#ancla` haga scroll a la sección correcta, la página de destino debe tener un elemento con ese `id`. Además, si el elemento tiene contenido fijo arriba (la barra móvil del índice mide 56 px), conviene agregar margen de scroll:

```jsx
<h2
    id="paletas-color"
    className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 ..."
>
    Paletas de color
</h2>
```

- `scroll-mt-[72px]` → en móvil, deja 72 px para que la sección no quede tapada por la barra del índice.
- `min-[1200px]:scroll-mt-0` → en escritorio no hace falta ese espacio.

Ese `id` es exactamente el que debe ir después del `#` en `ruta`.

---

## 8. El buscador en móvil

En pantallas menores a `lg`, el menú lateral se convierte en un panel deslizante (`#ds-menu-movil`) que se abre con el botón **“Índice”**.

El campo Buscar aparece dentro de ese panel. Al presionar Enter:

1. `Buscador` ejecuta la búsqueda.
2. Llama a `onBuscar()`, que en móvil es `cerrarMenu()`.
3. El panel se cierra y se ven los resultados en la zona de contenido.
4. El foco del teclado se mueve al título de resultados para que un lector de pantalla anuncie lo que pasó.

El panel cerrado sigue en el DOM, pero tiene el atributo `inert` y `aria-hidden`, para que no sea enfocable ni leído por lectores de pantalla.

### Si haces clic en un enlace del índice con una búsqueda activa

- Si el enlace es de la **misma página**: se cierran los resultados, se cierra el panel (en móvil) y se hace scroll a la sección.
- Si el enlace es de **otra página**: se limpia la búsqueda, se cierra el panel y se navega normal.

Esto lo resuelve la función `irANavegacion()` dentro de `DesignSystemSidebar.jsx`.

---

## 9. Cómo modificar el buscador paso a paso

### Receta 1: agregar contenido nuevo al buscador

Cuando agregues una sección o un componente al Design System:

1. Abre `src/Components/DesignSystem/indiceBusqueda.js`.
2. Busca el arreglo `INDICE_BUSQUEDA` (o los arreglos de átomos/moléculas/organismos si es un componente) y agrega una entrada:

```js
{
    id: "radio-botones",
    titulo: "Radio buttons",
    categoria: "Componentes · Átomos",
    ruta: "/designsystem/componentes#atomo",
    resumen: "Opciones para elegir una sola alternativa.",
    texto: "Los radio buttons permiten seleccionar una única opción dentro de una lista. Se usan con etiquetas visibles y un estado claro.",
},
```

3. Si la entrada usa un `#ancla`, verifica que la página tenga ese `id`:

```bash
grep -rn 'id="mi-ancla"' src/Components/DesignSystem/
```

4. Prueba:

```bash
npm run dev
# abre http://localhost:3002/designsystem y busca tu título
```

> **Tip**: si quieres que una palabra aparezca en los resultados aunque no esté escrita exactamente, escríbela también dentro de `texto` o `resumen`. Por ejemplo, `radio button` y `radiobutton` no coinciden automáticamente: agrega las variantes que te interese encontrar.

### Receta 2: cambiar cuántas tarjetas se ven al inicio

En `ResultadosBusqueda.jsx`:

```js
const POR_PAGINA = 6; // cámbialo por 8, 9, 12...
```

Cada clic en “Ver más resultados” suma esa misma cantidad.

### Receta 3: cambiar el diseño de las tarjetas

Los estilos están en `ResultadosBusqueda.jsx`, en el `<article>`:

```jsx
<article className="flex h-full flex-col rounded-[6px] border border-azulbrillante/50 bg-[linear-gradient(180deg,rgba(69,97,115,0.28)_0%,rgba(69,97,115,0.08)_100%)] p-5 ...">
```

Distribución de las tarjetas: en `md:grid-cols-2`, es decir, una columna en móvil y dos en escritorio:

```jsx
<ul className="mt-8 grid max-w-[1007px] grid-cols-1 gap-6 md:grid-cols-2">
```

Sugerencias al cambiarlo:

- Usa los colores del sistema (`azulbrillante`, `naranjo`, `naranjo-hover`, `fondoweb`, `letrablanca`).
- Mantén el enlace **“Ir a la sección”** al final de la tarjeta: es parte de lo que espera la funcionalidad.
- Si cambias los radios, respeta la escala del sistema (`rounded-[6px]` para bloques, `20px` para imágenes).

### Receta 4: cambiar el resaltado de la palabra buscada

En `ResultadosBusqueda.jsx`, dentro de `TextoResaltado`:

```jsx
<mark className="bg-naranjo/20 px-0.5 font-medium text-naranjo">
    {parte}
</mark>
```

Puedes cambiar los colores o el fondo, pero mantén el `<mark>` para que el resaltado sea semántico y accesible.

### Receta 5: cambiar el mensaje de “sin resultados”

En `ResultadosBusqueda.jsx` busca el bloque `Sin coincidencias para …`. Ahí están los textos y los botones. Mantén el tono amable del sitio y la sugerencia de términos.

### Receta 6: que la búsqueda se ejecute al escribir (en vez de con Enter)

Hoy la búsqueda se ejecuta solo al enviar el formulario (`onSubmit`). Si algún día quieres que se ejecute mientras el usuario escribe, el lugar es `Buscador` en `DesignSystemSidebar.jsx`:

```jsx
const alCambiar = (evento) => {
    setConsulta(evento.target.value);
    // Si además quieres buscar en vivo:
    // ejecutarBusqueda();
};
```

**Cuidado**: `ejecutarBusqueda()` lee `consulta` del estado. Si la llamas justo después de `setConsulta`, React todavía no ha actualizado el valor. En ese caso conviene permitir que `ejecutarBusqueda` reciba un texto opcional o usar un efecto (`useEffect`) que vigile `consulta` con un retraso pequeño (debounce) para no recalcular en cada tecla. Además, revisa cómo se comporta en móvil, porque actualmente el panel se cierra al buscar.

### Receta 7: cambiar el texto del campo o su etiqueta accesible

En `Buscador` (`DesignSystemSidebar.jsx`):

```jsx
placeholder="Buscar"
aria-label="Buscar en el sistema de diseño"
```

Mantén siempre el `aria-label`: es lo que anuncia el lector de pantalla al enfocar el campo.

---

## 10. Problemas frecuentes y cómo resolverlos

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| Busco una palabra y no aparece nada | La palabra no está en `titulo`, `categoria`, `resumen` ni `texto` de ninguna entrada. | Agrega o amplía la entrada en `indiceBusqueda.js`. |
| Quise buscar “diseno” y tampoco sale | Puede que el texto tenga una palabra distinta (por ejemplo, “diseño gráfico” en vez de “diseño de interfaces”). | Revisa el `texto` real o agrega la variante que usan los usuarios. |
| El resultado aparece, pero el enlace no baja a la sección | El `id` del destino no existe o está escrito distinto. | Revisa `ruta` y busca el `id` con `grep -rn 'id="..."' src/Components/DesignSystem/`. |
| El enlace sí baja, pero la sección queda tapada en móvil | Falta margen de scroll | Agrega `scroll-mt-[72px] min-[1200px]:scroll-mt-0` al elemento con `id`. |
| Cambio un texto en la página y el buscador sigue mostrando el texto viejo | El buscador no lee el HTML: busca en `indiceBusqueda.js`. | Actualiza también `texto` y/o `resumen` en el índice. |
| Aparecen muchos resultados y no veo un botón para ver más | Puede que hayas roto la condición `quedan > 0` o que todos los resultados quepan en una página. | Revisa `const quedan = total - mostrados.length;` y el bloque `{quedan > 0 ? ... : null}`. |
| El menú lateral desaparece al buscar | Alguien movió `<DesignSystemSidebar />` dentro del bloque que se oculta. | El menú debe quedar fuera del `<div className={buscando ? "hidden" : ""}>`. |
| La consola muestra “useBusqueda debe usarse dentro de ProveedorBusqueda” | Un componente que usa `useBusqueda()` quedó fuera de `ProveedorBusqueda`. | Revisa que `DesignSystemShell` envuelva todo con `<ProveedorBusqueda>`. |
| Los estilos de la tarjeta no coinciden con el sistema | Se usaron colores o fuentes fuera del tema | Usa `azulbrillante`, `naranjo`, `naranjo-hover`, `fondoweb`, `letrablanca`, `font-Oswald` y `font-Inter`. |

---

## 11. Checklist antes de dar por terminado un cambio

1. Agregué o actualicé la entrada en `indiceBusqueda.js`.
2. Si la ruta lleva `#ancla`, el `id` existe en la página de destino.
3. La búsqueda ignora mayúsculas y tildes (probé con `tipografia`, `TIPOGRAFIA` y `Tipografía`).
4. El menú lateral sigue visible mientras se muestran los resultados.
5. **Enter** muestra resultados y **Limpiar búsqueda / Volver al contenido** devuelve la vista normal.
6. “Ver más resultados” aparece cuando hay más de 6 coincidencias.
7. Una búsqueda inexistente muestra el estado vacío amable.
8. Un resultado de la misma página salta a la sección y actualiza el hash de la URL.
9. En móvil, buscar cierra el panel del índice y muestra los resultados.
10. `npm run build` termina sin errores.

---

## 12. Mapa mental rápido

```
Buscador (escribes y presionas Enter)
   │
   ├──► BusquedaContexto (guarda consulta y término activo)
   │        │
   │        ├──► indiceBusqueda.js ──► buscarEnIndice(termino)
   │        │
   │        └──► DesignSystemShell
   │                ├── DesignSystemSidebar (siempre visible)
   │                ├── children (se oculta con CSS)
   │                └── ResultadosBusqueda
   │                        ├── crearExtracto / dividirCoincidencias
   │                        ├── tarjetas + paginación
   │                        └── Link → /designsystem/...#ancla
   │
   └──► utilesBusqueda.js (regex tolerante a tildes)
```

Si entiendes este esquema, ya puedes moverte con confianza por el buscador. Ante la duda, el archivo que más vas a tocar es `indiceBusqueda.js`: ahí vive el contenido que el buscador conoce.
