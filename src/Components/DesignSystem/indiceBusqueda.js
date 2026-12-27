// Índice de contenido del sistema de diseño SIX-Script.
// Cada entrada representa una sección o componente buscable del sistema.
// `resumen` se muestra como descripción corta en la tarjeta de resultados y
// `texto` es el contenido donde se busca la palabra clave y se arma la vista previa.
import { SECCIONES_TOKENS } from "./datosTokens";

// Tokens: se genera una entrada por cada categoría de tokens (Color Primitive,
// Color Semantic, Typography Primitive, Space, Border y Radius).
const ENTRADAS_TOKENS = SECCIONES_TOKENS.map((seccion) => {
    const total = seccion.grupos.reduce((suma, grupo) => suma + grupo.filas.length, 0);
    const grupos = seccion.grupos.map((grupo) => grupo.titulo);

    const detalle = seccion.grupos
        .map((grupo) => {
            const filas = grupo.filas
                .map((fila) => `${fila[0]} ${fila[2]}${fila[3] || ""}`)
                .join(", ");
            return `${grupo.titulo}: ${filas}`;
        })
        .join(". ");

    return {
        id: `token-${seccion.id}`,
        titulo: seccion.titulo,
        categoria: "Tokens",
        ruta: `/designsystem/tokens#${seccion.id}`,
        resumen: `${total} tokens en ${seccion.grupos.length} grupos: ${grupos.join(", ")}.`,
        texto: `${seccion.titulo}. ${seccion.grupos
            .map((grupo) => grupo.titulo)
            .join(", ")}. ${detalle}`,
    };
});

// Átomos del sistema (nombres tomados del frame de Componentes).
const ATOMOS = [
    {
        nombre: "btn/menu",
        descripcion: "Botón de menú hamburguesa del encabezado.",
        estados: "#88E8F2, #D96E11, #F29422",
    },
    {
        nombre: "btn/see-cv",
        descripcion: "Enlace Ver CV con chevron hacia abajo.",
        estados: "#F4F4F4, #D96E11, #F29422",
    },
    {
        nombre: "btn/download-cv",
        descripcion: "Botón Descargar CV con icono de descarga.",
        estados: "#F4F4F4, #D96E11, #F29422",
    },
    {
        nombre: "btn/see-project",
        descripcion: "Enlace Ver proyecto con flecha diagonal.",
        estados: "#88E8F2, #D96E11, #F29422",
    },
    {
        nombre: "btn/write-to-me",
        descripcion: "Botón Escríbeme del pie de página.",
        estados: "#88E8F2, #D96E11, #F29422",
    },
    {
        nombre: "btn/see-all",
        descripcion: "Botón Ver todos para listados y grillas.",
        estados: "#88E8F2, #D96E11, #F29422",
    },
    {
        nombre: "btn/index",
        descripcion: "Botón de índice y paginación de secciones.",
        estados: "#88E8F2, #D96E11, #88E8F2",
    },
    {
        nombre: "icon/year-cv",
        descripcion: "Icono de año del curriculum vitae.",
        estados: "#F4F4F4",
    },
];

const ENTRADAS_ATOMOS = ATOMOS.map((atomo) => ({
    id: `atomo-${atomo.nombre}`,
    titulo: atomo.nombre,
    categoria: "Componentes · Átomos",
    ruta: "/designsystem/componentes#atomo",
    resumen: atomo.descripcion,
    texto: `Átomo ${atomo.nombre}. ${atomo.descripcion} Estados Default, Hover y Active con colores ${atomo.estados}. Tokens semánticos de color, tipografía y peso.`,
}));

// Moléculas del sistema.
const MOLECULAS = [
    ["molecule/personal-data", "Datos personales del CV: Nombre, Teléfono y Email."],
    ["molecule/skill-data", "Lista de habilidades y herramientas del CV."],
    ["molecule/see-cv", "Bloque de presentación con el enlace Ver CV."],
    ["molecule/card-post", "Tarjeta de artículo para el blog y la grilla de contenidos."],
    ["molecule/experience-cv", "Bloque de experiencia laboral del curriculum vitae."],
    ["molecule/title-grid", "Título de grilla de sección con línea y llamada a la acción."],
    ["molecule/head-post", "Cabecera de artículo con título, fecha y datos del post."],
    ["molecule/forms", "Campos de formulario de contacto: nombre, teléfono, email y mensaje."],
];

const ENTRADAS_MOLECULAS = MOLECULAS.map(([nombre, descripcion]) => ({
    id: `molecula-${nombre}`,
    titulo: nombre,
    categoria: "Componentes · Moléculas",
    ruta: "/designsystem/componentes#molecula",
    resumen: descripcion,
    texto: `Molécula ${nombre}. ${descripcion} Unión de átomos con tokens semánticos de color, tipografía y espaciado.`,
}));

// Organismos del sistema.
const ORGANISMOS = [
    ["organism/head", "Encabezado del sitio con logo, título y menú.", "btn/menu"],
    ["organism/hero", "Hero de portada con presentación y llamada Ver CV.", "btn/see-cv"],
    ["organism/about-me", "Sección Sobre mí con descripción y Descargar CV.", "btn/download-cv"],
    ["organism/cv", "Página de curriculum vitae con experiencia y estudios.", "molecule/see-cv, molecule/experience-cv"],
    ["organism/grid", "Grilla de proyectos y artículos del sitio.", "molecule/card-post, molecule/title-grid"],
    ["organism/write-to-me", "Bloque de contacto y formulario para escribir.", "btn/write-to-me"],
];

const ENTRADAS_ORGANISMOS = ORGANISMOS.map(([nombre, descripcion, consumidos]) => ({
    id: `organismo-${nombre}`,
    titulo: nombre,
    categoria: "Componentes · Organismos",
    ruta: "/designsystem/componentes#organismo",
    resumen: descripcion,
    texto: `Organismo ${nombre}. ${descripcion} Consume los componentes ${consumidos}.`,
}));

export const INDICE_BUSQUEDA = [
    // Introducción
    {
        id: "introduccion",
        titulo: "Introducción",
        categoria: "Introducción",
        ruta: "/designsystem",
        resumen: "El punto de partida del sistema de diseño SIX-Script.",
        texto: "SIX-Script es el sistema de diseño de Moises Script. Nace para documentar y unificar las decisiones de diseño y código que uso en mis productos digitales: color, tipografía, espaciados, componentes y accesibilidad. Su propósito es construir interfaces coherentes, accesibles y rápidas de implementar. Cada decisión está respaldada por tokens y documentada para que el diseño y el desarrollo compartan el mismo lenguaje.",
    },
    {
        id: "estructura-del-sistema",
        titulo: "Estructura del sistema",
        categoria: "Introducción",
        ruta: "/designsystem#estructura-del-sistema",
        resumen: "Principios de marca, fundamentos y componentes del sistema.",
        texto: "El sistema se organiza en tres bloques. Principios de marca: el círculo de oro, el tono y la voz definen el porqué, el cómo y el qué de cada decisión. Fundamentos: tokens, colores, tipografías, espaciado e imágenes, las piezas base que dan coherencia al sistema. Componentes: átomos, moléculas y organismos reutilizables, construidos sobre los tokens fundamentales.",
    },

    // Principios de marca
    {
        id: "circulo-de-oro",
        titulo: "Círculo de Oro",
        categoria: "Principios de marca",
        ruta: "/designsystem/circulo-oro#circulo-de-oro",
        resumen: "El porqué, el cómo y el qué de la marca.",
        texto: "En este sistema de diseño inicié con el círculo de oro, porque considero que es fundamental para poder construir una marca, sea personal o corporativa. Este círculo es el cimiento sobre el cual se construirían los aspectos más relevantes del sistema de diseño. Qué: productora de productos digitales, indie studio. Cómo: productos digitales de alta calidad y profesionalismo, que logren resolver problemas del usuario. Porqué: ayudar a los usuarios y clientes a encontrar un punto de bienestar por medio de la tecnología.",
    },
    {
        id: "tono-y-voz",
        titulo: "Tono y Voz",
        categoria: "Principios de marca",
        ruta: "/designsystem/tono-y-voz",
        resumen: "Lenguaje de la marca: cómo comunicamos en cada punto de contacto.",
        texto: "El tono y la voz complementan el objetivo de comunicar con mayor facilidad, pero llegando a un arquetipo, para así diferenciarse en el mercado. El sistema define una matriz de voz con las columnas Experto, Confiable y Cercano, y un journey de tono para tareas como ver y descargar el CV.",
    },
    {
        id: "matriz-de-voz",
        titulo: "Matriz de Voz",
        categoria: "Principios de marca",
        ruta: "/designsystem/tono-y-voz#matriz-de-voz",
        resumen: "Atributos Experto, Confiable y Cercano aplicados al lenguaje.",
        texto: "Experto: comunicación de experiencia y conocimiento, tanto en lo general como en los detalles; usar de forma coherente términos del área y explicarlos de forma sencilla; sabiduría y mentoría; primera persona; uso correcto de signos y mayúsculas. Confiable: marca personal que transmite confianza y atrae usuarios y clientes; cuidar gramática y ortografía; respeto y elegancia; respetar los signos de puntuación en todo momento. Cercano: debe sonar amigable sin perder respeto; comunicación entre amigos donde gobierna la empatía; amistad y empatía sin barreras; se permiten expresiones, onomatopeyas y emojis en redes sociales manteniendo el uso correcto.",
    },
    {
        id: "journey-de-tono",
        titulo: "Journey de Tono",
        categoria: "Principios de marca",
        ruta: "/designsystem/tono-y-voz#journey-de-tono",
        resumen: "Recorrido del tono según la tarea del usuario.",
        texto: "Tarea: el usuario desea ver el CV y descargarlo. El journey cruza el trayecto del usuario con los atributos Confiable y Cercano, y marca los hitos Ver CV, Descargar CV, Mira mi CV, Experiencia Laboral y Estudios.",
    },

    // Fundamentos · Tokens
    {
        id: "tokens",
        titulo: "Tokens",
        categoria: "Fundamentos",
        ruta: "/designsystem/tokens",
        resumen: "Nomenclaturas del sistema con Style Dictionary.",
        texto: "Gracias al sistema de nomenclatura Style Dictionary, podemos hacer que los estilos del sistema sean escalables a diferentes tecnologías y plataformas. Los tokens se organizan en Color Primitive, Color Semantic, Typography Primitive, Space, Border y Radius.",
    },
    ...ENTRADAS_TOKENS,

    // Fundamentos · Colores
    {
        id: "colores",
        titulo: "Colores",
        categoria: "Fundamentos",
        ruta: "/designsystem/colores",
        resumen: "Tonalidades y sentimientos: la paleta del sistema.",
        texto: "El color es el canal que utilizan las marcas para transmitir sus sentimientos, y estos están ligados a sus valores, objetivos e intereses. Cada tonalidad refleja un sentir de la marca. La paleta se comunica en grupos de color, equilibrio y jerarquía, paletas principal, secundaria, navy, slate y neutra, roles de color, estados de interacción y usos no permitidos.",
    },
    {
        id: "comunicacion-paleta",
        titulo: "Comunicación de la paleta",
        categoria: "Fundamentos · Colores",
        ruta: "/designsystem/colores#comunicacion-paleta",
        resumen: "Qué comunica cada grupo de color de la marca.",
        texto: "Azul marino, pizarra y azul casi negro: profesionalismo, rigor y confianza. El aspecto técnico (frontend, datos, analítica) y la imagen de alguien serio con quien se puede trabajar; son la base ingeniera de la marca (Navy 700, Slate 600, Navy 950). Energía, creatividad y calidez humana: naranjos Principal 500, 600, 700 y 900. Acento digital que da aire: Secundaria 300 cian y blanco.",
    },
    {
        id: "equilibrio-jerarquia",
        titulo: "Equilibrio y jerarquía de color",
        categoria: "Fundamentos · Colores",
        ruta: "/designsystem/colores#equilibrio-jerarquia",
        resumen: "Proporción de color dominante en la interfaz.",
        texto: "El dominante primario es el color.orange.500, pero al buscar equilibrio, el que domina la interfaz en el fondo es el color.navy.950. El contraste entre los dos, sumado al color.cyan.300, crea la función cromática que ahora posee la marca. La barra de proporción combina fondo navy, bloque naranja, acento cian, blanco y líneas navy.",
    },
    {
        id: "paletas-color",
        titulo: "Paletas de color",
        categoria: "Fundamentos · Colores",
        ruta: "/designsystem/colores#paletas-color",
        resumen: "Paletas Principal, Secundaria, Navy, Slate y Neutral de 0 a 1000.",
        texto: "En base a los colores corporativos seleccionados, se han completado sus familias, con un enfoque en el uso de la interfaz gráfica. Surgieron las paletas principal, secundaria, navy, slate y neutra. Comprenden tonalidades desde el blanco 0 hasta el tono más oscuro 1000. Principal: #FEF4E8, #FDE4C4, #FBCB8A, #F8B052, #F59A33, #F29422, #D96E11, #BF3A0A, #8F2A08, #591202, #320900. Secundaria: #EFFCFE, #D2F7FB, #B0F1F8, #88E8F2, #5DD9E8, #34C2D6, #1F9AAE, #1A7889, #1B6070, #1B4F5C, #0B3039. Navy: #EEF3F9, #D6E2F0, #AFC5E0, #82A2CA, #5A7FB0, #3F6494, #34517A, #2D4B73, #1B2F4B, #101E33, #071226. Slate: #F3F6F8, #E2EAEF, #C6D4DD, #A0B5C3, #7A94A6, #5E7A8E, #456173, #384F5F, #2A3C4A, #1C2935, #111A22. Neutral: #FFFFFF, #FBF6EC, #F3EEE3, #E4DFD5, #CBC6BC, #AEA9A0, #8A8A8A, #6E6E6E, #555555, #3A3A3A, #1A1A1A, #101010, #000000.",
    },
    {
        id: "roles-color",
        titulo: "Roles de color",
        categoria: "Fundamentos · Colores",
        ruta: "/designsystem/colores#roles-color",
        resumen: "Principal, Neutral, Advertencia y Error.",
        texto: "Los roles de cada elemento se pueden identificar mediante colores particulares de la paleta. Cada rol puede determinar una acción, un estado o una notificación. Principal: Escríbeme (#88E8F2). Neutral: Cancelar (#E2EAEF). Advertencia: No enviado (#FBCB8A). Error: Estado 404 (#BF3A0A).",
    },
    {
        id: "estados-interaccion",
        titulo: "Estados de interacción",
        categoria: "Fundamentos · Colores",
        ruta: "/designsystem/colores#estados-interaccion",
        resumen: "Colores de Default, Hover y Pressed en botones.",
        texto: "Ejemplo del uso del color en los estados de interacción de los botones: Default #88E8F2 con token cyan, Hover #D96E11 con token orange 600 y Pressed #F29422 con token orange 500. En la sección Componentes se habla de sus tokens semánticos respectivos.",
    },
    {
        id: "usos-no-permitidos-color",
        titulo: "Usos no permitidos del color",
        categoria: "Fundamentos · Colores",
        ruta: "/designsystem/colores#usos-no-permitidos-color",
        resumen: "Botones y solo modo oscuro.",
        texto: "Los botones no pueden ser representados con otros colores de la paleta; solo están permitidos aquellos colores que se muestran en la sección Componentes. Este sistema de diseño solo tiene la versión de modo oscuro, con fondo color.navy.950 (#071226). No existe, y no está permitido, un modo claro ni la opción de cambiar el color de fondo.",
    },

    // Fundamentos · Tipografía
    {
        id: "tipografia",
        titulo: "Tipografías",
        categoria: "Fundamentos",
        ruta: "/designsystem/tipografia",
        resumen: "Las letras también comunican: familias, escala y roles.",
        texto: "En esta sesión hablaremos de la tipografía usada en el sistema de diseño: la familia, su escalado y su interlineado. La tipografía forma parte del alma del diseño; tener la letra correcta que exprese la identidad de la marca no solo comunica, sino que también genera confianza y profesionalismo.",
    },
    {
        id: "familias-tipograficas",
        titulo: "Las familias tipográficas",
        categoria: "Fundamentos · Tipografía",
        ruta: "/designsystem/tipografia#familias-tipograficas",
        resumen: "Inter, Oswald y Bebas Neue con sus estilos disponibles.",
        texto: "Para este sistema de diseño se utilizaron dos familias tipográficas: Inter y Oswald, usando estilos particulares de cada una, más Bebas Neue para números. Inter: Light 300, Regular 400, Medium 500 y Bold 700. Oswald: Regular 400 y Medium 500. Bebas Neue: Regular 400.",
    },
    {
        id: "typo-scale",
        titulo: "Typo Scale",
        categoria: "Fundamentos · Tipografía",
        ruta: "/designsystem/tipografia#typo-scale",
        resumen: "Escala tipográfica basada en Major Third (1.25).",
        texto: "El escalado tipográfico permite establecer una coherencia visual en el sistema. Los mensajes, títulos y textos se clasifican por su nivel de importancia, usando la armonía de la escala musical Major Third (1.25) con base en 111 px = 1 rem. Tamaños: 111, 71, 36, 29, 23, 19 y 15 px en Oswald e Inter con interlineados de 1, 1.05, 1.2 y 1.6.",
    },
    {
        id: "style-roles",
        titulo: "Style roles",
        categoria: "Fundamentos · Tipografía",
        ruta: "/designsystem/tipografia#style-roles",
        resumen: "Roles Display, Headline, Body y Label.",
        texto: "El sistema posee los siguientes roles tipográficos en función de sus usos, en orden de tamaño: Display usado en texto dentro del hero, Headline relacionado con títulos H1, H2, H3, Body para párrafos y Label para botones y campos de formulario. Display y Headline usan Oswald; Body y Label usan Inter.",
    },
    {
        id: "monoespaciados",
        titulo: "Corrección de monoespaciados numéricos",
        categoria: "Fundamentos · Tipografía",
        ruta: "/designsystem/tipografia#monoespaciados",
        resumen: "Bebas Neue para representar números.",
        texto: "La fuente Oswald, en su catálogo de números, no es monoespaciada, lo cual no es factible al representar listas numéricas o en interfaces como relojes. Para solucionar esto, sin afectar la construcción tipográfica, se optó por usar la fuente Bebas Neue para representar números.",
    },
    {
        id: "usos-de-titulos",
        titulo: "Usos de títulos",
        categoria: "Fundamentos · Tipografía",
        ruta: "/designsystem/tipografia#usos-de-titulos",
        resumen: "Jerarquía de encabezados y límite de líneas.",
        texto: "En cada página del sitio se debe tener una jerarquía de encabezados clara (H1, H2, H3). Solo está permitido usar un H1 por página. Esto ayuda tanto a la accesibilidad como al diseño UX. Los títulos deben ocupar como máximo dos líneas.",
    },
    {
        id: "usos-no-permitidos-tipografia",
        titulo: "Usos no permitidos de la tipografía",
        categoria: "Fundamentos · Tipografía",
        ruta: "/designsystem/tipografia#usos-no-permitidos-tipografia",
        resumen: "Botones y títulos: qué evitar.",
        texto: "En botones solo está permitido usar Inter; Oswald no está permitido en botones. En títulos debe evitarse un ejemplo como Piérdele el miedo a las métricas y sorprende a tus clientes por superar las dos líneas; se permite Piérdele el miedo a las métricas.",
    },

    // Fundamentos · Espaciado
    {
        id: "espaciado",
        titulo: "Espaciado",
        categoria: "Fundamentos",
        ruta: "/designsystem/espaciado",
        resumen: "Pieza de la marca: coherencia visual a través del espacio.",
        texto: "El estilo gráfico de este sistema se ve fuertemente representado por el espacio existente entre cada uno de sus elementos, logrando transmitir un estilo único y muy ligado a la marca. Es indispensable respetar cada espaciado para mantener la coherencia visual.",
    },
    {
        id: "escalado-libre",
        titulo: "Escalado libre, pero representativo",
        categoria: "Fundamentos · Espaciado",
        ruta: "/designsystem/espaciado#escalado-libre",
        resumen: "Escala de espaciados permitida.",
        texto: "Al crear nuevos componentes, se deben tomar como base los átomos y moléculas presentados en este sistema de diseño. No está permitida la creación de nuevos espaciados fuera del listado presente. Escala: 140, 125, 117, 111, 96, 80, 72, 65, 55 y 50, 44, 40, 35, 32, 28, 20, 16, 12.",
    },
    {
        id: "uso-en-componentes",
        titulo: "Uso en componentes",
        categoria: "Fundamentos · Espaciado",
        ruta: "/designsystem/espaciado#uso-en-componentes",
        resumen: "Ejemplos de espaciado libre en átomos y moléculas.",
        texto: "Estos son varios ejemplos de cómo se usa este espaciado libre en la construcción de componentes, como moléculas y átomos. Incluye anotaciones de margen y padding en tarjetas de proyecto y contacto.",
    },
    {
        id: "usos-no-permitidos-espaciado",
        titulo: "Usos no permitidos del espaciado",
        categoria: "Fundamentos · Espaciado",
        ruta: "/designsystem/espaciado#usos-no-permitidos-espaciado",
        resumen: "No alterar el espaciado de los componentes.",
        texto: "No está permitido alterar el espaciado de ninguno de los componentes ya definidos por el sistema.",
    },

    // Fundamentos · Imágenes
    {
        id: "imagenes",
        titulo: "Imágenes",
        categoria: "Fundamentos",
        ruta: "/designsystem/imagenes",
        resumen: "Para blogs y proyectos: medidas, filtros y bordes.",
        texto: "Nuestro sistema solo usa imágenes bajo dos contextos: blogs y proyectos. Las imágenes de los artículos poseen tres funciones: portada en la grilla del home, portada en la grilla de la sección blog y contenido complementario para los artículos.",
    },
    {
        id: "para-blogs",
        titulo: "Imágenes para blogs",
        categoria: "Fundamentos · Imágenes",
        ruta: "/designsystem/imagenes#para-blogs",
        resumen: "Medidas por uso: home, grilla del blog y artículos.",
        texto: "Las imágenes de los artículos poseen tres funciones: portada en la grilla del home, portada en la grilla de la sección blog y contenido complementario. Medidas: grilla en home 766 x 525; grilla sección blog 489 x 336; artículos 882 x 476.",
    },
    {
        id: "para-proyectos",
        titulo: "Imágenes para proyectos",
        categoria: "Fundamentos · Imágenes",
        ruta: "/designsystem/imagenes#para-proyectos",
        resumen: "Medidas para imágenes dentro de proyectos.",
        texto: "Mantienen las mismas medidas para los blogs, pero para los contenidos dentro de los proyectos las imágenes deben tener un ancho de 882; la altura se adapta a la necesidad.",
    },
    {
        id: "personalizacion",
        titulo: "Personalización de imágenes",
        categoria: "Fundamentos · Imágenes",
        ruta: "/designsystem/imagenes#personalizacion",
        resumen: "Filtros personalizados para un tono uniforme.",
        texto: "Para tener un tono uniforme en las imágenes del producto digital, se deben aplicar estos filtros personalizados: Exposición 0,10; Contraste 0,10; Saturación 0,21; Temperatura 0,13; Tinte 0,00; Luces 0,00; Sombras 0,14.",
    },
    {
        id: "bordes-redondeados",
        titulo: "Bordes redondeados, geometría",
        categoria: "Fundamentos · Imágenes",
        ruta: "/designsystem/imagenes#bordes-redondeados",
        resumen: "Radio de 20 px en imágenes.",
        texto: "El único elemento que tiene bordes redondeados son las imágenes; este es de 20px. La geometría de las imágenes respeta ese radio en todos los formatos.",
    },
    {
        id: "usos-no-permitidos-imagenes",
        titulo: "Usos no permitidos de las imágenes",
        categoria: "Fundamentos · Imágenes",
        ruta: "/designsystem/imagenes#usos-no-permitidos-imagenes",
        resumen: "No alterar proporciones ni filtros.",
        texto: "Alterar las proporciones y dimensiones de la imagen. No está permitido cambiar los valores de los filtros.",
    },

    // Componentes
    {
        id: "componentes",
        titulo: "Atomic design",
        categoria: "Componentes",
        ruta: "/designsystem/componentes",
        resumen: "Átomos, moléculas y organismos del sistema.",
        texto: "Los componentes del sistema siguen la metodología Atomic Design: se organizan desde los elementos más simples hasta las piezas completas que dan forma a cada pantalla. Se dividen en átomos, moléculas y organismos.",
    },
    {
        id: "seccion-atomos",
        titulo: "Átomos",
        categoria: "Componentes",
        ruta: "/designsystem/componentes#atomo",
        resumen: "Elementos básicos: botones, etiquetas e iconos.",
        texto: "Los átomos son los elementos más básicos del sistema. Funcionan por sí solos y concentran las decisiones de color, tipografía y espaciado: botones, etiquetas e iconos que se reutilizan en cualquier parte del sitio. Incluye btn/menu, btn/see-cv, btn/download-cv, btn/see-project, btn/write-to-me, btn/see-all, btn/index e icon/year-cv.",
    },
    {
        id: "seccion-moleculas",
        titulo: "Moléculas",
        categoria: "Componentes",
        ruta: "/designsystem/componentes#molecula",
        resumen: "Unión de átomos con una función concreta.",
        texto: "Las moléculas combinan átomos para cumplir una función concreta. Un indicador de datos personales, una barra de búsqueda o una tarjeta de proyecto son buenos ejemplos de esta unión: molecule/personal-data, molecule/skill-data, molecule/see-cv, molecule/card-post, molecule/experience-cv, molecule/title-grid, molecule/head-post y molecule/forms.",
    },
    {
        id: "seccion-organismos",
        titulo: "Organismos",
        categoria: "Componentes",
        ruta: "/designsystem/componentes#organismo",
        resumen: "Bloques complejos formados por moléculas y átomos.",
        texto: "Los organismos agrupan moléculas y átomos en bloques complejos y reconocibles. El encabezado, la barra de navegación, el hero y la grilla de proyectos son organismos del sistema: organism/head, organism/hero, organism/about-me, organism/cv, organism/grid y organism/write-to-me.",
    },
    ...ENTRADAS_ATOMOS,
    ...ENTRADAS_MOLECULAS,
    ...ENTRADAS_ORGANISMOS,

    // Accesibilidad
    {
        id: "accesibilidad",
        titulo: "Accesibilidad",
        categoria: "Accesibilidad",
        ruta: "/designsystem/accesibilidad",
        resumen: "Diseñar para todas las personas.",
        texto: "En SIX-Script la accesibilidad forma parte de cada decisión de diseño: colores, tipografías y componentes se eligen para que cualquier persona pueda leer y usar el producto.",
    },
    {
        id: "lectura",
        titulo: "Lectura",
        categoria: "Accesibilidad",
        ruta: "/designsystem/accesibilidad#lectura",
        resumen: "Legibilidad, contraste y tamaño mínimo de texto.",
        texto: "La legibilidad define cuánto esfuerzo exige leer un texto. Por eso mantenemos un contraste alto entre texto y fondo, un tamaño mínimo de 19 px en párrafos y una altura de línea de 1,6: así la lectura es cómoda en cualquier pantalla y para cualquier persona. Ejemplos: blanco sobre fondo atenuado más de 13:1 (AAA); cian sobre fondo oscuro 13:1; texto claro y naranjo sobre negro; texto claro sobre naranjo 3,1:1 cumple AA en texto grande.",
    },
    {
        id: "mensajes",
        titulo: "Mensajes",
        categoria: "Accesibilidad",
        ruta: "/designsystem/accesibilidad#mensajes",
        resumen: "Mensajes claros orientados a la acción.",
        texto: "Los mensajes del sistema orientan a la persona en cada paso. Los escribimos en lenguaje claro, con una sola idea por mensaje, sin depender solo del color y siempre junto a la acción que los origina. Así cualquiera sabe qué ocurrió y cómo continuar.",
    },
];

// Normaliza un texto: minúsculas y sin tildes, para que "tipografia" encuentre
// "Tipografías" y "búsqueda" encuentre "busqueda".
export function normalizarTexto(texto = "") {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// Devuelve las entradas que contienen todas las palabras de la consulta.
// Se ordenan primero las que coinciden en el título y luego por relevancia.
export function buscarEnIndice(consulta = "") {
    const palabras = normalizarTexto(consulta)
        .split(/\s+/)
        .filter(Boolean);

    if (palabras.length === 0) return [];

    return INDICE_BUSQUEDA.map((entrada) => {
        const titulo = normalizarTexto(entrada.titulo);
        const categoria = normalizarTexto(entrada.categoria);
        const resumen = normalizarTexto(entrada.resumen);
        const texto = normalizarTexto(entrada.texto);
        const todo = `${titulo} ${categoria} ${resumen} ${texto}`;

        const coincideTodo = palabras.every((palabra) => todo.includes(palabra));
        if (!coincideTodo) return null;

        let puntaje = 0;
        for (const palabra of palabras) {
            if (titulo.includes(palabra)) puntaje += 6;
            if (categoria.includes(palabra)) puntaje += 3;
            if (resumen.includes(palabra)) puntaje += 2;
            if (texto.includes(palabra)) puntaje += 1;
        }

        return { ...entrada, puntaje };
    })
        .filter(Boolean)
        .sort((a, b) => {
            if (b.puntaje !== a.puntaje) return b.puntaje - a.puntaje;
            return a.titulo.localeCompare(b.titulo, "es");
        });
}
