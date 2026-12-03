import Image from "next/image";
import Link from "next/link"

// ---------------------------------------------------------------------------
// Datos del caso de estudio
// Todo el texto que antes vivía dentro de las imágenes ahora es contenido real.
// ---------------------------------------------------------------------------

const fasesIndice = [
    { numero: "1", titulo: "El problema" },
    { numero: "2", titulo: "Investigación" },
    { numero: "3", titulo: "Soluciones de diseño" },
    { numero: "4", titulo: "Resultados" },
];

const perfilEntrevistas = [
    "Intereses hacia los cómics y el manga: todos consumen semanalmente este tipo de entretenimiento.",
    "Jóvenes entre 26 y 33 años.",
    "La mayoría son profesionales del sector humanístico: diseñadores gráficos, creativos, publicistas e ilustradores.",
];

const comentariosEntrevistas = [
    "Cuando la historia se pone interesante hay que pagar la suscripción :(",
    "Como los webcomics no son páginas, al dejar un capítulo no vuelve a ir a la misma parte de la historia. :(",
    "Me gusta usar la app porque al dormir a mi bebé me entretengo y a la vez no hago ruido. XD",
    "Me gusta la app, la comodidad, y las historias son muy buenas.",
];

const datosEntrevistas = [
    { valor: "2/4", etiqueta: "Pagaron la suscripción VIP" },
    { valor: "3/4", etiqueta: "No les gustaría ver anuncios" },
    { valor: "3/4", etiqueta: "Van a las tendencias antes de leer" },
    { valor: "3/4", etiqueta: "Están dispuestos a pagar para leer" },
    { valor: "2/4", etiqueta: "Tampoco quieren anuncios en la versión gratuita" },
    { valor: "1/4", etiqueta: "No recomendarían la app" },
];

const datosEncuestas = [
    { valor: "34%", etiqueta: "Tienen entre 18 y 24 años" },
    { valor: "74%", etiqueta: "Leen webcomic" },
    { valor: "52%", etiqueta: "Utilizan la app Webtoon" },
];

const gustosEncuesta = [
    "Facilidad de lectura: se puede leer desde el móvil.",
    "No tiene publicidad.",
    "Variedad de historias.",
];

const disgustosEncuesta = [
    "Pagar una suscripción.",
    "No tiene marcadores y se pierde la lectura.",
];

const journeyEtapas = [
    {
        etapa: "Login y registro",
        pasos: ["Elegir método de registro.", "Ingresar a la app.", "Ver el onboarding."],
        emocion: "Positiva",
    },
    {
        etapa: "Búsqueda de una serie",
        pasos: ["Ir a la sesión de género.", "Seleccionar un género.", "Seleccionar una serie."],
        emocion: "Neutra",
    },
    {
        etapa: "Lectura de la serie",
        pasos: ["Descripción de la serie.", "Lectura de capítulo.", "Puntuar un capítulo.", "Comentar un capítulo.", "Ir al siguiente capítulo."],
        emocion: "Negativa",
    },
    {
        etapa: "Suscripción y recomendación",
        pasos: ["Suscribirse a un plan.", "Compartir una serie."],
        emocion: "Negativa",
    },
];

const oportunidadesJourney = [
    {
        etapa: "Login y registro",
        detalle: "Creación de un onboarding y uso de atajos rápidos para iniciar sesión.",
    },
    {
        etapa: "Búsqueda de una serie",
        detalle: "Agrandar o dar más visibilidad a los géneros y hacer los filtros de género más amigables de como están ahora.",
    },
    {
        etapa: "Lectura de la serie",
        detalle: "Al seleccionar una serie, ofrecer la opción de mirar su descripción general. Dentro de un capítulo, un botón para volver atrás o ir a la descripción de la serie; un campo para comentar un capítulo o una serie completa; y unificar el menú de navegación de capítulo siguiente o anterior tras leer.",
    },
    {
        etapa: "Suscripción y recomendación",
        detalle: "Determinar otros tipos de modelo de suscripción, ofrecer más opciones de pago y agregar un botón para compartir una serie o un capítulo.",
    },
];

const metricasTreeTesting = [
    { valor: "55 s", etiqueta: "Tiempo medio para cumplir las tareas" },
    { valor: "93%", etiqueta: "Tasa de éxito" },
    { valor: "86%", etiqueta: "Tasa de efectividad" },
];

const tareasTreeTesting = [
    {
        nombre: "Tarea 1",
        enunciado: "Es tu primera vez en la app y quieres ver los webcomics disponibles de acción, ¿en qué parte de la sesión de la app irías?",
        camino: "App Toomics → Género → Acción",
        desvio: "1 participante tuvo un camino o una elección errónea (Recomendados, Mi cuenta).",
    },
    {
        nombre: "Tarea 2",
        enunciado: "Ya tienes tiempo leyendo comics en la app, pero ahora quieres ver los que has marcado como favoritos, ¿en qué parte de la sesión de la app irías?",
        camino: "App Toomics → Mis favoritos",
        desvio: "1 participante se devolvió en su elección (Leído recientemente).",
    },
];

const arquitectura = [
    {
        nodo: "Inicio",
        hijos: ["Leído recientemente", "Cómic del día", "Mis favoritos", "Cómics populares", "Cómics nuevos", "Recomendados"],
    },
    { nodo: "Por día", hijos: ["Cómics semanales"] },
    {
        nodo: "Género",
        hijos: ["Drama", "Romance", "Boy Love", "Fantasía", "Acción", "Comedia", "Terror", "Suspense", "Histórico", "Escuela", "Ciencia ficción"],
    },
    { nodo: "Nuevo", hijos: ["Cómics nuevos"] },
    { nodo: "Mis favoritos", hijos: ["Mis favoritos", "Los preferidos"], eliminados: ["Los preferidos"] },
    { nodo: "Leído recientemente", hijos: ["Leído recientemente", "Recomendados"], eliminados: ["Recomendados"] },
    {
        nodo: "Mi cuenta",
        hijos: ["Leído recientemente", "Historial de compra", "Ajustes de cuenta", "Servicio al cliente", "Cerrar sesión"],
    },
    {
        nodo: "Servicio al cliente",
        hijos: ["Términos de uso", "Notificaciones", "Preguntas frecuentes", "Mis consultas previas", "Política de privacidad"],
    },
];

const matriz = [
    {
        titulo: "Deseable y factible",
        nota: "Alto valor para el usuario, bajo costo de implementación",
        items: [
            "Ver descripción de las series",
            "Colocar más capítulos gratis",
            "Fichas informativas de los creadores",
            "Diseño minimalista",
            "Sistema de puntos según los comics leídos por completo",
            "Algunas historias gratis y la mayoría con suscripción",
            "Eliminar el doble tap bar y resaltar el buscador",
            "Opción para cambiar de modo oscuro",
            "Colocar anuncios dentro de la app",
            "Poder comentar, compartir y recomendar las series",
            "Recomendaciones con listado de TOP 10",
            "Colocar íconos a cada género",
        ],
    },
    {
        titulo: "Deseable, pero costoso",
        nota: "Alto valor para el usuario, alta complejidad técnica",
        items: [
            "Sistema de navegabilidad en la lectura de los capítulos",
            "Rotación automática en la vista de capítulos",
            "Opción para apoyar directamente a los artistas",
        ],
    },
    {
        titulo: "Poco deseable y costoso",
        nota: "Bajo valor percibido, alta complejidad técnica",
        items: ["Avatar 3D personalizable", "Sesión de historias cortas"],
    },
];

const taskFlows = [
    {
        nombre: "Pagar una suscripción",
        contexto: "A Iván le han gustado varias series de lectura gratuita; ahora desea pagar una suscripción para poder ver las series completas sin restricción.",
        pasos: [
            "Ha abierto la aplicación y está en el home.",
            "Va a la sesión de género.",
            "Filtra todas las series de acción.",
            "Selecciona una serie.",
            "Al llegar a un capítulo bloqueado, le aparece la pantalla de suscripción.",
            "Selecciona una suscripción y paga.",
        ],
    },
    {
        nombre: "Seleccionar una serie recomendada",
        contexto: "Marta acaba de leer una serie y ahora quiere leer la mejor serie de la aplicación. Va a las opciones recomendadas y selecciona una serie nueva.",
        pasos: [
            "Ha abierto la aplicación y está en el home.",
            "Va a la sesión de recomendados.",
            "Ve la lista de Top 10.",
            "Selecciona una serie de la lista para ver su descripción.",
            "Elige el primer capítulo y empieza a leer la serie.",
        ],
    },
];

const circuloDeOro = [
    {
        nivel: "Qué",
        detalle: "Cada uno de nuestros webcomics será leído por medio de una aplicación para celular. El formato es colorido y la lectura se adapta, o está pensada, para que se lea lo más cómodo posible en un móvil. El espacio no es el límite.",
    },
    {
        nivel: "Cómo",
        detalle: "Por medio de la calidad de cada serie, en su historia e ilustración. Nuestro valor se centra en dar una experiencia única a los lectores, para que siempre encuentren lo que están buscando.",
    },
    {
        nivel: "Porqué",
        detalle: "Alcanzar los corazones de los lectores en todo lugar y en toda ocasión, para que puedan leer historias de calidad con la mejor experiencia de lectura posible.",
    },
];

const principiosDiseno = [
    {
        numero: "1",
        titulo: "Comodidad",
        detalle: "Facilitar la lectura de los comics en todos los dispositivos móviles.",
    },
    {
        numero: "2",
        titulo: "Apoyo",
        detalle: "Las funciones de la app están alineadas a fomentar el talento de artistas independientes.",
    },
    {
        numero: "3",
        titulo: "Accesibilidad",
        detalle: "Siempre habrá una manera o camino para que el usuario pueda leer las series, disminuyendo en lo posible las barreras económicas.",
    },
];

const paletaColores = [
    { nombre: "Primario", hex: "#EE2D2F", rgb: "RGB 235 - 45 - 47" },
    { nombre: "Primario", hex: "#FB7C35", rgb: "RGB 251 - 124 - 53" },
    { nombre: "Primario", hex: "#141414", rgb: "RGB 20 - 20 - 20" },
    { nombre: "Primario", hex: "#FFFFFF", rgb: "RGB 255 - 255 - 255" },
    { nombre: "Secundario", hex: "#438714", rgb: "RGB 67 - 135 - 20" },
    { nombre: "Secundario", hex: "#D4D4D4", rgb: "RGB 212 - 212 - 212" },
    { nombre: "Secundario", hex: "#AB0204", rgb: "RGB 171 - 2 - 4" },
    { nombre: "Secundario", hex: "#FFDAD9", rgb: "RGB 255 - 218 - 217" },
];

const componentesUI = [
    { nombre: "Text field", detalle: "Label, input y supporting text, con estado normal y de error." },
    { nombre: "Buttons", detalle: "Variantes sólida y outline, con estados enabled, pressed y disabled." },
    { nombre: "Top app bar", detalle: "Barra superior con menú, marca y búsqueda." },
    { nombre: "Tarjetas", detalle: "Variantes Home, Leído y Favoritos, con título y metadatos de lectura." },
];

const insightsTesteo = [
    {
        tarea: "Tarea 1",
        enunciado: "Te han gustado varias series de lectura gratuita; ahora deseas pagar una suscripción para poder ver las series completas sin restricción.",
        insight: "Es fácil llegar a la modal de pago, pero los usuarios quieren tener más series gratuitas para leer.",
        eficiencia: "95%",
        eficacia: "15 s",
    },
    {
        tarea: "Tarea 2",
        enunciado: "Acabas de leer una serie y ahora quieres leer la mejor serie de la aplicación. Vas a las opciones recomendadas y seleccionas una serie nueva.",
        insight: "Actividad fácil: los íconos y rótulos de la app son fáciles de leer para los usuarios. No hay un nivel alto de completitud en la tarea.",
        eficiencia: "90%",
        eficacia: "8 s",
    },
    {
        tarea: "Tarea 3",
        enunciado: "Tienes tiempo usando la app, acabas de terminar de leer una serie, pero te gustaría comenzar una nueva de género acción y aventura.",
        insight: "Todos los usuarios tuvieron problemas para encontrar la sesión de género. Se sugiere cambiar el ícono de menú de forma hamburguesa.",
        eficiencia: "60%",
        eficacia: "32 s",
    },
];

const aprendizajes = [
    "El modelo de negocio era el problema, no el contenido: el 74% no quiere pagar y el 65% tampoco acepta anuncios, así que la salida es un esquema mixto.",
    "La arquitectura propuesta se entiende: 93% de éxito y 86% de efectividad en el tree testing con solo un cambio pequeño respecto del sitio original.",
    "Los wireframes de 11 pantallas permitieron validar los flujos de pago y de recomendación antes de invertir en alta fidelidad.",
    "El ícono de menú hamburguesa no comunica «género». El testeo remoto lo confirma con 60% de eficiencia: el problema es de etiquetado, no de estructura.",
    "El sistema de diseño (color, grillas de 4 columnas, componentes) quedó documentado para escalar el rediseño sin perder consistencia.",
];

// ---------------------------------------------------------------------------
// Componentes de apoyo para la sección de fases
// ---------------------------------------------------------------------------

const MetaFase = ({ titulo, texto }) => (
    <div className="border border-colorborder p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
        <h3 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">{titulo}</h3>
        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{texto}</p>
    </div>
);

const Dato = ({ valor, etiqueta }) => (
    <div className="border border-colorborder p-5">
        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">{valor}</p>
        <p className="font-Inter text-letrablanca text-sm mt-2">{etiqueta}</p>
    </div>
);

const Subtitulo = ({ children }) => (
    <h3 className="font-Oswald font-bold text-white text-[23px] mt-12 border-b border-colorborder pb-2">{children}</h3>
);

const Vineta = ({ children, color = "naranjo" }) => (
    <li className="flex gap-3 font-Inter text-letrablanca text-[16px] leading-relaxed">
        <span aria-hidden="true" className={`mt-2 h-2 w-2 shrink-0 ${color === "azul" ? "bg-azulbrillante" : "bg-naranjo"}`} />
        <span>{children}</span>
    </li>
);

const Fase = ({ numero, titulo, resumen, seHizo, porQue, seAprendio, children }) => (
    <section id={`fase-${numero}`} className="container mx-auto px-2 scroll-mt-8">
        <div className="text-white border-azulbrillante border border-b-4 mt-24 pt-8 pl-8 pr-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
            <p className="font-Oswald font-bold uppercase text-naranjo text-[18px]">Fase {numero}</p>
            <h2 className="font-Oswald font-bold text-[27px] sm:text-[34px] leading-tight">{titulo}</h2>
            <p className="font-Inter text-letrablanca text-lg mt-2">{resumen}</p>
        </div>
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
            <MetaFase titulo="Qué se hizo" texto={seHizo} />
            <MetaFase titulo="Por qué" texto={porQue} />
            <MetaFase titulo="Qué se aprendió" texto={seAprendio} />
        </div>
        {children}
    </section>
);

const ToomicsApp = () => {
    return (
        <>
            <div className='container mx-auto border-b border-azulbrillante pb-[17px] px-2'>
                <h1 className="font-bold font-Oswald uppercase text-naranjo text-[70px] sm:text-h1pagina mt-28 leading-none">Aplicación móvil Toomics</h1>
                <h2 className="text-white font-medium font-Oswald sm:text-[42px] text-[34px] leading-snug">Rediseño de la app móvil</h2>
            </div>
            <div className="container mx-auto pt-[17px] px-2">
                <img src="/asset/img/logotoomics.svg" alt="logo toomics" width="150" height="50" />
            </div>
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-[60px] sm:py-[126px] mt-24 px-2">
                <section className="container mx-auto">
                    <div className="grid grid-cols-1">
                        <p className="font-Inter text-letrablanca text-lg mb-4"><span className="font-bold">¿Qué es Toomics?</span> Toomics es una aplicación móvil dedicada a la lectura legal de webcomis, estilos webtoons.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4"><span className="font-bold">El porqué, hipótesis.</span> Aunque las historias son agradables de leer en móviles, muchos usuarios no completan las lecturas por la suscripción paga. Se propone un nuevo modelo de negocio rentable para ambos. La usabilidad es complicada: los filtros de género son confusos, los accesos directos del home no llevan a descripciones generales y el apartado “leído recientemente” muestra mensajes sin valor cuando está vacío.</p>
                        <a href="https://www.figma.com/proto/VO492H49PX5O9rGkzMGg4q/CoderHouse-Desaf%C3%ADos-UX-UI-Avanzado?page-id=275%3A98&node-id=387-235&viewport=263%2C-1%2C0.14&scaling=scale-down&starting-point-node-id=387%3A279&hotspot-hints=0&t=HCeXRt84R6oYDmWr-1" target="_blank" rel="noopener noreferrer">
                            <button className="h-[38px] w-[114px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px]">Ver prototipo</button>
                        </a>
                    </div>
                </section>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3">
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Metodología</h3>
                        <p className="font-Oswald font-normal text-[23px]">Elementos UX de James Garrett</p>
                        <ul className="font-Oswald font-light text-[23px] pr-[15px]">
                            <li>Estrategia</li>
                            <li>Alcance</li>
                            <li>Estructura</li>
                            <li>Superficie</li>
                        </ul>
                    </div>
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Población de Estudio</h3>
                        <p className="font-Oswald font-normal text-[40px]">29 Personas</p>
                    </div>
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Número de Iteraciones</h3>
                        <p className="font-Oswald font-normal text-[40px]">1 iteración</p>
                    </div>
                </div>
            </div>

            {/* Proceso de diseño: Problema → Investigación → Soluciones → Resultados */}
            <div className="container mx-auto px-2 mt-24">
                <h2 className="font-Oswald font-medium text-white text-[34px] sm:text-[42px]">El proceso de diseño</h2>
                <p className="font-Inter text-letrablanca text-lg mt-4">Cuatro fases sobre los elementos UX de James Garrett. Estrategia y Alcance se convierten en investigación; Estructura y Superficie, en soluciones de diseño. Cada fase explica qué se hizo, por qué se tomó esa decisión y qué se aprendió.</p>
                <p className="font-Inter text-letrablanca text-lg italic flex gap-3 mt-6">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-naranjo" />
                    <span>El reto: mejorar la experiencia de lectura de webtoons en móvil y proponer un modelo de negocio sostenible para la app y para los lectores, sin perder la identidad de la marca.</span>
                </p>
                <nav aria-label="Fases del proceso de diseño" className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
                    {fasesIndice.map((fase) => (
                        <a key={fase.numero} href={`#fase-${fase.numero}`} className="border border-colorborder p-4 hover:border-azulbrillante">
                            <span className="font-Oswald font-bold text-naranjo text-[18px]">{fase.numero}</span>
                            <span className="font-Oswald text-white text-[18px] block">{fase.titulo}</span>
                        </a>
                    ))}
                </nav>
            </div>

            <Fase
                numero="1"
                titulo="El problema"
                resumen="Los lectores llegan, se enganchan y chocan con el muro de pago. La usabilidad agrava la fricción, pero el modelo de negocio es la causa raíz del abandono."
                seHizo="Definición del problema a partir del producto publicado y de una revisión heurística inicial: filtros de género confusos, accesos directos del home que no llevan a descripciones generales y un estado vacío de «leído recientemente» sin valor para el usuario."
                porQue="Antes de investigar había que nombrar el problema con precisión. Sin un enunciado claro, cualquier cambio de interfaz se reduce a una preferencia estética y no se puede medir."
                seAprendio="El problema no era la falta de contenido: era el acceso. Los usuarios se enganchan con una historia y la abandonan cuando aparece la suscripción, justo en el momento de mayor intención."
            >
                <Subtitulo>La hipótesis</Subtitulo>
                <blockquote className="font-Inter text-letrablanca text-lg leading-relaxed flex gap-3 mt-5">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-azulbrillante" />
                    <span>Si rediseñamos la arquitectura de navegación y ofrecemos un modelo de acceso más flexible, los lectores completarán más series y recomendarán la app. Sabremos que funcionó cuando aumente la lectura de capítulos completos y la disposición a pagar.</span>
                </blockquote>

                <Subtitulo>Los tres focos del rediseño</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Modelo de negocio</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">La suscripción paga frena la lectura. Hay que encontrar un equilibrio entre ingresos y acceso.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Arquitectura</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Los filtros de género y los accesos del home no responden a lo que el lector espera encontrar.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Continuidad</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Al salir de un capítulo no se vuelve al mismo punto de la historia y se pierde el hilo de lectura.</p>
                    </div>
                </div>
            </Fase>

            <Fase
                numero="2"
                titulo="Investigación"
                resumen="Cuatro entrevistas, 23 encuestas, un journey map y un tree testing con 7 participantes para entender hábitos, barreras y disposición a pagar."
                seHizo="Entrevistas en profundidad y encuestas para levantar hábitos y disposición a pagar; un journey map para mapear la experiencia de principio a fin; un tree testing de 2 tareas para validar la arquitectura; y una matriz de fiabilidad, viabilidad y deseabilidad para priorizar."
                porQue="La revisión heurística necesitaba evidencia. Las entrevistas explican el porqué del abandono, las encuestas lo dimensionan y el tree testing mide si la arquitectura se entiende antes de diseñar pantallas."
                seAprendio="El 74% no quiere pagar la suscripción, pero el 65% tampoco acepta anuncios. La decisión no es elegir entre pago o publicidad, sino combinar capítulos gratuitos con una suscripción de beneficios claros."
            >
                <Subtitulo>Entrevistas: 4 participantes</Subtitulo>
                <div className="grid gap-5 grid-cols-1 lg:grid-cols-2 mt-5">
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Perfil general</h4>
                        <ul className="space-y-3 mt-4">
                            {perfilEntrevistas.map((item) => (
                                <Vineta key={item} color="azul">{item}</Vineta>
                            ))}
                        </ul>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Algunos comentarios</h4>
                        <ul className="space-y-4 mt-4">
                            {comentariosEntrevistas.map((comentario) => (
                                <Vineta key={comentario}>{comentario}</Vineta>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="grid gap-5 grid-cols-2 lg:grid-cols-3 mt-5">
                    {datosEntrevistas.map((dato) => (
                        <Dato key={dato.etiqueta} valor={dato.valor} etiqueta={dato.etiqueta} />
                    ))}
                </div>

                <Subtitulo>Encuestas: 23 participantes</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    {datosEncuestas.map((dato) => (
                        <Dato key={dato.etiqueta} valor={dato.valor} etiqueta={dato.etiqueta} />
                    ))}
                </div>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 mt-5">
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Lo que más gusta</h4>
                        <ul className="space-y-3 mt-4">
                            {gustosEncuesta.map((item) => (
                                <Vineta key={item} color="azul">{item}</Vineta>
                            ))}
                        </ul>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Lo que menos gusta</h4>
                        <ul className="space-y-3 mt-4">
                            {disgustosEncuesta.map((item) => (
                                <Vineta key={item} color="azul">{item}</Vineta>
                            ))}
                        </ul>
                    </div>
                </div>
                <p className="font-Inter text-letrablanca text-lg mt-5">La mayoría de los encuestados, además de leer, ve series: el entretenimiento compite directamente con la lectura dentro del mismo dispositivo.</p>

                <Subtitulo>El porqué: pagar o ver anuncios</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    <div className="border border-colorborder p-6">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">74%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">No prefieren pagar una suscripción. Los motivos: problemas económicos y no pagarían por algo que no usan con mucha frecuencia.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">65%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Si la aplicación fuera gratuita, no les gustaría ver anuncios. El rechazo a la publicidad es tan alto como el rechazo al pago.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Géneros favoritos</h4>
                        <ul className="space-y-2 mt-3">
                            {["Fantasía", "Romance", "Acción"].map((genero) => (
                                <Vineta key={genero} color="azul">{genero}</Vineta>
                            ))}
                        </ul>
                    </div>
                </div>

                <Subtitulo>Journey map: Iván, «El niño intelectual»</Subtitulo>
                <div className="border border-colorborder p-6 mt-5">
                    <div className="grid gap-5 grid-cols-1 sm:grid-cols-3">
                        <div>
                            <h4 className="font-Oswald font-bold text-white text-[23px]">Iván</h4>
                            <p className="font-Inter text-letrablanca text-[16px] mt-1">21 años, estudiante universitario.</p>
                        </div>
                        <div>
                            <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Escenario hipotético</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">La popularidad de la aplicación es mucho menor que la de la competencia directa.</p>
                        </div>
                        <div>
                            <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Objetivo y expectativas de éxito</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Registrarse, buscar la serie o género que más le guste, leer alguna de las series sugeridas por la aplicación y compartir con sus amigos.</p>
                        </div>
                    </div>
                    <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-6 items-start">
                        {journeyEtapas.map((etapa) => (
                            <div key={etapa.etapa} className="border border-colorborder p-5">
                                <div className="flex items-center gap-2">
                                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 ${etapa.emocion === "Positiva" ? "bg-azulbrillante" : etapa.emocion === "Negativa" ? "bg-naranjo" : "bg-linkoff"}`} />
                                    <p className="font-Inter text-letrablanca text-xs uppercase">{etapa.emocion}</p>
                                </div>
                                <h5 className="font-Oswald font-bold text-white text-[18px] mt-1">{etapa.etapa}</h5>
                                <ol className="mt-3 space-y-1 list-decimal list-inside">
                                    {etapa.pasos.map((paso) => (
                                        <li key={paso} className="font-Inter text-letrablanca text-[15px] leading-relaxed">{paso}</li>
                                    ))}
                                </ol>
                            </div>
                        ))}
                    </div>
                    <p className="font-Inter text-letrablanca text-sm mt-4">Emoción por etapa: <span className="text-azulbrillante">positiva</span>, <span className="text-linkoff">neutra</span> y <span className="text-naranjo">negativa</span>. Los momentos de lectura y de pago concentran la frustración.</p>
                </div>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 mt-5">
                    {oportunidadesJourney.map((oportunidad) => (
                        <div key={oportunidad.etapa} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Oportunidad · {oportunidad.etapa}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{oportunidad.detalle}</p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Tree testing: 7 participantes, 2 tareas</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    {metricasTreeTesting.map((metrica) => (
                        <Dato key={metrica.etiqueta} valor={metrica.valor} etiqueta={metrica.etiqueta} />
                    ))}
                </div>
                <div className="grid gap-5 grid-cols-1 lg:grid-cols-2 mt-5">
                    {tareasTreeTesting.map((tarea) => (
                        <div key={tarea.nombre} className="border border-colorborder p-6">
                            <p className="font-Oswald font-bold uppercase text-naranjo text-[18px]">{tarea.nombre}</p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{tarea.enunciado}</p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-4">
                                <strong className="text-white font-bold">Camino correcto:</strong> {tarea.camino}
                            </p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">
                                <strong className="text-white font-bold">Desvío:</strong> {tarea.desvio}
                            </p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Nueva arquitectura</Subtitulo>
                <p className="font-Inter text-letrablanca text-lg mt-4">En vista de los buenos resultados del tree testing, solo se realizó un pequeño cambio de arquitectura a partir de los datos levantados en las entrevistas.</p>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-5 items-start">
                    {arquitectura.map((rama) => (
                        <div key={rama.nodo} className="border border-colorborder p-5">
                            <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">{rama.nodo}</h4>
                            <ul className="mt-3 space-y-1">
                                {rama.hijos.map((hijo) => {
                                    const eliminado = rama.eliminados && rama.eliminados.includes(hijo);
                                    return (
                                        <li key={hijo} className={`font-Inter text-[15px] leading-relaxed ${eliminado ? "text-linkoff" : "text-letrablanca"}`}>
                                            {eliminado ? <s>{hijo}</s> : hijo}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
                <p className="font-Inter text-letrablanca text-lg mt-5">En las sesiones de «Mis favoritos» y «Leído recientemente» se propone eliminar las grillas de «Los preferidos» y «Recomendados», porque son un factor de confusión: el usuario espera encontrar ahí lo que ya guardó, no una selección editorial.</p>

                <Subtitulo>Matriz de fiabilidad, viabilidad y deseabilidad</Subtitulo>
                <div className="grid gap-5 grid-cols-1 lg:grid-cols-3 mt-5 items-start">
                    {matriz.map((cuadrante) => (
                        <div key={cuadrante.titulo} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-white text-[18px]">{cuadrante.titulo}</h4>
                            <p className="font-Inter text-letrablanca text-sm mt-1">{cuadrante.nota}</p>
                            <ul className="mt-4 space-y-2">
                                {cuadrante.items.map((item) => (
                                    <Vineta key={item} color="azul">{item}</Vineta>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Fase>

            <Fase
                numero="3"
                titulo="Soluciones de diseño"
                resumen="Dos task flows, 11 wireframes, el círculo de oro y un sistema de diseño documentado: color, grillas y componentes."
                seHizo="Definición de los task flows de pago y de recomendación, wireframes de baja fidelidad para las 11 pantallas de ambos flujos, el círculo de oro de la marca, los tres principios de diseño y el sistema visual (paleta, grilla de 4 columnas y componentes)."
                porQue="Los wireframes validan la arquitectura antes de invertir en alta fidelidad. El sistema de diseño asegura que cada pantalla futura mantenga la misma lógica visual y no haya que rediseñar los componentes cada vez."
                seAprendio="El lenguaje visual importa tanto como la arquitectura: si el usuario no reconoce el punto de entrada de «género», el flujo no existe aunque la pantalla esté bien resuelta."
            >
                <Subtitulo>Task flows: de la intención al pago</Subtitulo>
                <div className="grid grid-cols-1 gap-5 mt-5">
                    {taskFlows.map((flujo, indice) => (
                        <div key={flujo.nombre} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-white text-[23px]">Tarea {indice + 1}: {flujo.nombre}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{flujo.contexto}</p>
                            <ol className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5">
                                {flujo.pasos.map((paso, posicion) => {
                                    const esExtremo = posicion === 0 || posicion === flujo.pasos.length - 1;
                                    return (
                                        <li key={paso} className={`border p-4 ${esExtremo ? "border-naranjo" : "border-colorborder"}`}>
                                            <p className={`font-Oswald font-bold text-[18px] ${esExtremo ? "text-naranjo" : "text-azulbrillante"}`}>
                                                {posicion + 1}
                                            </p>
                                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-1">{paso}</p>
                                        </li>
                                    );
                                })}
                            </ol>
                            <p className="font-Inter text-letrablanca text-sm mt-4">Entrada → Acción → Éxito</p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Wireframes en baja fidelidad</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[760px] h-auto" src="/asset/img/estructura2.png" alt="Wireframes de baja fidelidad de Toomics: flujo de pago (Home, Género, Filtrar, Serie, Capítulo, Suscripción) y flujo de recomendación (Home, Recomendados, Top 10, Serie, Capítulo)" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Tarea 1 (pagar una suscripción): Home, Género, Filtrar, Serie, Capítulo y Suscripción. Tarea 2 (seleccionar una serie recomendada): Home, Recomendados, Top 10, Serie y Capítulo.</figcaption>
                </figure>

                <Subtitulo>Círculo de oro</Subtitulo>
                <div className="grid gap-5 grid-cols-1 lg:grid-cols-3 mt-5">
                    {circuloDeOro.map((nivel) => (
                        <div key={nivel.nivel} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-naranjo text-[23px]">{nivel.nivel}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{nivel.detalle}</p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Sistema de diseño</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    {principiosDiseno.map((principio) => (
                        <div key={principio.titulo} className="border border-colorborder p-6">
                            <p className="font-Oswald font-bold text-naranjo text-[40px] leading-none">{principio.numero}</p>
                            <h4 className="font-Oswald font-bold text-white text-[23px] mt-2">{principio.titulo}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{principio.detalle}</p>
                        </div>
                    ))}
                </div>
                <p className="font-Inter text-letrablanca text-lg mt-5">Principios de diseño que ordenan la interfaz: <strong className="text-white">minimalista</strong>, <strong className="text-white">modular</strong> y <strong className="text-white">dinámico</strong>.</p>

                <Subtitulo>Color</Subtitulo>
                <div className="grid gap-4 grid-cols-2 sm:grid-cols-4 mt-5">
                    {paletaColores.map((color) => (
                        <div key={`${color.hex}-${color.nombre}`} className="border border-colorborder p-3">
                            <div className="h-20 w-full border border-colorborder" style={{ backgroundColor: color.hex }} />
                            <p className="font-Oswald font-bold text-white text-[16px] mt-3">{color.hex}</p>
                            <p className="font-Inter text-letrablanca text-sm">{color.rgb}</p>
                            <p className="font-Inter text-linkoff text-xs mt-1">{color.nombre}</p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Grillas</Subtitulo>
                <div className="border border-colorborder p-6 mt-5">
                    <p className="font-Inter text-letrablanca text-[16px] leading-relaxed">Sistema base de 4 columnas, con margen y gutter de 16 px.</p>
                    <div className="grid grid-cols-4 gap-4 mt-6">
                        {[1, 2, 3, 4].map((columna) => (
                            <div key={columna} className="border border-azulbrillante h-24" />
                        ))}
                    </div>
                    <div className="flex flex-wrap justify-between mt-3">
                        <p className="font-Inter text-letrablanca text-sm">Margen 16 px</p>
                        <p className="font-Inter text-letrablanca text-sm">Gutter 16 px</p>
                        <p className="font-Inter text-letrablanca text-sm">4 columnas</p>
                    </div>
                </div>

                <Subtitulo>Componentes</Subtitulo>
                <p className="font-Inter text-letrablanca text-lg mt-4">Estos componentes todavía están en etapa de prototipado.</p>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 mt-5">
                    {componentesUI.map((componente) => (
                        <div key={componente.nombre} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">{componente.nombre}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{componente.detalle}</p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Testeo remoto: 3 participantes, 3 tareas</Subtitulo>
                <div className="grid gap-5 grid-cols-1 lg:grid-cols-3 mt-5">
                    {insightsTesteo.map((insight) => (
                        <div key={insight.tarea} className="border border-colorborder p-6">
                            <p className="font-Oswald font-bold uppercase text-naranjo text-[18px]">{insight.tarea}</p>
                            <p className="font-Inter text-letrablanca text-[15px] leading-relaxed mt-2 italic">{insight.enunciado}</p>
                            <p className="font-Inter text-white text-[16px] leading-relaxed mt-4">{insight.insight}</p>
                            <div className="flex gap-10 mt-5">
                                <p className="font-Inter text-letrablanca text-sm">Eficiencia <span className="font-Oswald font-bold text-azulbrillante text-[32px] leading-none block mt-1">{insight.eficiencia}</span></p>
                                <p className="font-Inter text-letrablanca text-sm">Eficacia <span className="font-Oswald font-bold text-azulbrillante text-[32px] leading-none block mt-1">{insight.eficacia}</span></p>
                            </div>
                        </div>
                    ))}
                </div>
            </Fase>

            <Fase
                numero="4"
                titulo="Resultados"
                resumen="La arquitectura se entiende (93% de éxito), pero la tarea de encontrar «género» falla: el problema es de etiquetado, no de estructura."
                seHizo="Consolidación de las dos instancias de validación (tree testing y testeo remoto) y documentación de los hallazgos que quedaron pendientes de implementar en la siguiente iteración."
                porQue="Un caso de estudio debe mostrar evidencia, no solo pantallas. Los números indican dónde la solución funciona y dónde sigue fallando antes de escalar el rediseño."
                seAprendio="La estructura resiste: 93% de éxito y 86% de efectividad validan la nueva arquitectura. El punto débil es el acceso: un ícono hamburguesa no comunica «género» y baja la eficiencia al 60%."
            >
                <Subtitulo>Qué dicen los números</Subtitulo>
                <div className="grid gap-5 grid-cols-2 lg:grid-cols-4 mt-5">
                    <Dato valor="93%" etiqueta="Tasa de éxito en tree testing" />
                    <Dato valor="86%" etiqueta="Tasa de efectividad" />
                    <Dato valor="55 s" etiqueta="Tiempo medio por tarea" />
                    <Dato valor="95%" etiqueta="Eficiencia del flujo de pago en testeo remoto" />
                </div>
                <p className="font-Inter text-letrablanca text-lg mt-5">El flujo de pago y el de recomendación son claros para los usuarios. La búsqueda por género es el único punto que requiere una corrección de etiquetado antes de la siguiente iteración.</p>

                <Subtitulo>Aprendizajes</Subtitulo>
                <ul className="space-y-4 mt-5">
                    {aprendizajes.map((aprendizaje) => (
                        <Vineta key={aprendizaje} color="azul">{aprendizaje}</Vineta>
                    ))}
                </ul>

                <Subtitulo>Siguiente iteración</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Etiquetado</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Reemplazar el ícono hamburguesa por un acceso explícito a «Género» y repetir la tarea 3 del testeo remoto.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Modelo de acceso</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Probar el esquema mixto: capítulos gratuitos, más opciones de pago y apoyar a los artistas desde la lectura.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Continuidad</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Marcadores y retorno al punto exacto de lectura, el problema que más se repite en entrevistas y encuestas.</p>
                    </div>
                </div>

                <Subtitulo>Prototipo navegable</Subtitulo>
                <div className="border border-colorborder p-6 mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                    <p className="font-Inter text-letrablanca text-[16px] leading-relaxed max-w-[640px]">Recorre en Figma los flujos de pago y de recomendación, con las 11 pantallas y los cambios de arquitectura documentados en este caso de estudio.</p>
                    <a href="https://www.figma.com/proto/VO492H49PX5O9rGkzMGg4q/CoderHouse-Desaf%C3%ADos-UX-UI-Avanzado?page-id=275%3A98&node-id=387-235&viewport=263%2C-1%2C0.14&scaling=scale-down&starting-point-node-id=387%3A279&hotspot-hints=0&t=HCeXRt84R6oYDmWr-1" target="_blank" rel="noopener noreferrer">
                        <button className="h-[54px] w-[200px] bg-azulbrillante font-bold font-Inter text-black text-[18px]">Ver prototipo</button>
                    </a>
                </div>
            </Fase>

            <div className="mt-[50px] sm:mt-[73px] border-t border-azulbrillante px-2">
                <section className="container mx-auto mt-[20px] sm:mt-[73px] pb-[125px]">
                    <h2 className="text-white font-medium font-Oswald text-[42px]">Otros proyectos</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-[0px] sm:mt-[37px]">
                        <div className='mt-[90px]'>
                            <Image src="/asset/img/portadacomicapp.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Comic App</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                                <div className="flex justify-between">
                                <Link href='/proyectos/comicapp'>
                                    <button className="text-azulbrillante font-Inter font-medium text-[20px]">Ver proyecto</button>
                                </Link>
                                    <img className="pl-1" src="/asset/img/vectorflecha.svg" alt="" width="20" height="20" />
                                </div>
                            </div>
                        </div>
                        <div className='mt-[90px]'>
                            <img className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" src="/asset/img/portadaodisyshoot.png" alt="" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Odisy Shoot</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Videojuegos</span>
                                <div className="flex justify-between">
                                <Link href='/proyectos/odisyshoot'>
                                    <button className="text-azulbrillante font-Inter font-medium text-[20px]">Ver proyecto</button>
                                </Link>
                                    <img className="pl-1" src="/asset/img/vectorflecha.svg" alt="" width="20" height="20" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
export default ToomicsApp
