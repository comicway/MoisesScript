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
    "Consumen cómics y manga cada semana.",
    "Jóvenes de 26 a 33 años.",
    "Profesionales del sector humanístico: diseño gráfico, creatividad, publicidad e ilustración.",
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
    "Se lee cómodo desde el móvil.",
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
        inicio: 1,
        pasos: ["Elige método de registro.", "Entra a la app.", "Ve el onboarding."],
        emocion: "Positiva",
    },
    {
        etapa: "Búsqueda de una serie",
        inicio: 4,
        pasos: ["Entra a la sección de género.", "Elige un género.", "Elige una serie."],
        emocion: "Neutra",
    },
    {
        etapa: "Lectura de la serie",
        inicio: 7,
        pasos: ["Lee la descripción de la serie.", "Lee el capítulo.", "Lo puntúa y comenta.", "Pasa al siguiente capítulo."],
        emocion: "Negativa",
    },
    {
        etapa: "Suscripción y recomendación",
        inicio: 11,
        pasos: ["Se suscribe a un plan.", "Paga la suscripción.", "Comparte una serie."],
        emocion: "Negativa",
    },
];

const oportunidadesJourney = [
    {
        etapa: "Login y registro",
        detalle: "Onboarding breve y atajos para iniciar sesión.",
    },
    {
        etapa: "Búsqueda de una serie",
        detalle: "Géneros con más visibilidad y filtros más claros.",
    },
    {
        etapa: "Lectura de la serie",
        detalle: "Botón de vuelta a la ficha de la serie, comentarios sin salir del capítulo y un solo menú de navegación al terminar.",
    },
    {
        etapa: "Suscripción y recomendación",
        detalle: "Nuevos modelos de pago y un botón para compartir serie o capítulo.",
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
        enunciado: "Primera vez en la app: buscas webcomics de acción. ¿Dónde entrarías?",
        camino: "App Toomics → Género → Acción",
        desvio: "1 participante se desvió (Recomendados, Mi cuenta).",
    },
    {
        nombre: "Tarea 2",
        enunciado: "Ya llevas tiempo leyendo: quieres ver tus favoritos. ¿Dónde entrarías?",
        camino: "App Toomics → Mis favoritos",
        desvio: "1 participante se devolvió (Leído recientemente).",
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
        contexto: "Iván quiere pagar para leer las series completas sin restricción.",
        pasos: [
            "Abre la app (Home).",
            "Entra a la sección de género.",
            "Filtra las series de acción.",
            "Elige una serie.",
            "Llega a un capítulo bloqueado y ve la suscripción.",
            "Elige un plan y paga.",
        ],
    },
    {
        nombre: "Seleccionar una serie recomendada",
        contexto: "Marta termina una serie y busca la mejor valorada de la app.",
        pasos: [
            "Abre la app (Home).",
            "Entra a recomendados.",
            "Revisa el Top 10.",
            "Abre la ficha de una serie.",
            "Lee el primer capítulo.",
        ],
    },
];

const circuloDeOro = [
    {
        nivel: "Qué",
        detalle: "Webcomics en formato vertical, a color y pensados para leerse cómodos en el celular. El espacio no es el límite.",
    },
    {
        nivel: "Cómo",
        detalle: "Calidad de historia e ilustración para dar una experiencia de lectura única.",
    },
    {
        nivel: "Porqué",
        detalle: "Llegar al corazón de los lectores en todo lugar y ocasión, con historias de calidad.",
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
        enunciado: "Pagar la suscripción para leer series completas.",
        insight: "Llegar al pago es fácil; el reclamo es tener más series gratis.",
        eficiencia: "95%",
        eficacia: "15 s",
    },
    {
        tarea: "Tarea 2",
        enunciado: "Elegir una serie nueva desde recomendados.",
        insight: "Íconos y rótulos se leen bien, pero la tarea rara vez se completa del todo.",
        eficiencia: "90%",
        eficacia: "8 s",
    },
    {
        tarea: "Tarea 3",
        enunciado: "Empezar una serie nueva de acción y aventura.",
        insight: "Nadie encontró la sección de género: el ícono hamburguesa no la comunica.",
        eficiencia: "60%",
        eficacia: "32 s",
    },
];

const aprendizajes = [
    {
        titulo: "El modelo de negocio era el problema, no el contenido",
        detalle: "74% no quiere pagar y 65% tampoco acepta anuncios: la salida es un esquema mixto.",
    },
    {
        titulo: "La arquitectura se entiende",
        detalle: "93% de éxito y 86% de efectividad con un cambio mínimo respecto del sitio original.",
    },
    {
        titulo: "Los wireframes validan antes de invertir",
        detalle: "11 pantallas bastaron para probar los flujos de pago y de recomendación.",
    },
    {
        titulo: "El ícono no comunica «género»",
        detalle: "60% de eficiencia en testeo remoto: es un problema de etiquetado, no de estructura.",
    },
    {
        titulo: "El sistema de diseño quedó documentado",
        detalle: "Color, grilla de 4 columnas y componentes listos para escalar el rediseño.",
    },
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
                        <p className="font-Inter text-letrablanca text-lg mb-4"><span className="font-bold">¿Qué es Toomics?</span> App móvil de lectura legal de webcomics en formato webtoon.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4"><span className="font-bold">Hipótesis.</span> El freno no es el contenido, es el modelo: muchos lectores se enganchan y abandonan al chocar con la suscripción. La usabilidad agrava la fuga: filtros de género confusos, atajos del home que no llevan a la ficha de la serie y un «leído recientemente» vacío que no dice nada.</p>
                        <a href="https://www.figma.com/proto/VO492H49PX5O9rGkzMGg4q/CoderHouse-Desaf%C3%ADos-UX-UI-Avanzado?page-id=275%3A98&node-id=387-235&viewport=263%2C-1%2C0.14&scaling=scale-down&starting-point-node-id=387%3A279&hotspot-hints=0&t=HCeXRt84R6oYDmWr-1" target="_blank" rel="noopener noreferrer"
                            className="inline-flex h-[38px] w-[114px] cursor-pointer items-center justify-center border-2 border-azulbrillante font-Inter text-[15px] font-bold text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                        >
                            Ver prototipo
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
                <p className="font-Inter text-letrablanca text-lg mt-4">Cuatro fases sobre los elementos UX de James Garrett: Estrategia y Alcance se vuelven investigación; Estructura y Superficie, soluciones de diseño. Cada fase resume qué se hizo, por qué y qué se aprendió.</p>
                <p className="font-Inter text-letrablanca text-lg italic flex gap-3 mt-6">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-naranjo" />
                    <span>El reto: mejorar la experiencia de lectura de webtoons en móvil y proponer un modelo de negocio sostenible para la app y para los lectores, sin perder la identidad de la marca.</span>
                </p>
                <nav aria-label="Fases del proceso de diseño" className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
                    {fasesIndice.map((fase) => (
                        <a key={fase.numero} href={`#fase-${fase.numero}`} className="cursor-pointer border border-colorborder p-4 transition-colors duration-200 ease-in-out hover:border-azulbrillante hover:bg-fondobtnmenu active:border-azulbrillante active:bg-fondobtnmenu">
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
                seHizo="Revisión heurística del producto publicado: filtros de género confusos, atajos del home sin ficha de serie y un estado vacío de «leído recientemente» sin valor."
                porQue="Sin un problema enunciado con precisión, cualquier cambio de interfaz se reduce a preferencia estética y no se puede medir."
                seAprendio="El problema no era la falta de contenido, era el acceso: el abandono ocurre justo en el momento de mayor intención."
            >
                <Subtitulo>La hipótesis</Subtitulo>
                <blockquote className="font-Inter text-letrablanca text-lg leading-relaxed flex gap-3 mt-5">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-azulbrillante" />
                    <span>Si rediseñamos la navegación y ofrecemos un acceso más flexible, los lectores completarán más series y recomendarán la app. <strong className="text-white font-bold">Éxito =</strong> más capítulos completos y mayor disposición a pagar.</span>
                </blockquote>

                <Subtitulo>Los tres focos del rediseño</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Modelo de negocio</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">La suscripción paga frena la lectura: hay que equilibrar ingresos y acceso.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Arquitectura</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Los filtros de género y los atajos del home no responden a lo que el lector espera.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Continuidad</h4>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Al salir de un capítulo se pierde el punto exacto de la historia.</p>
                    </div>
                </div>
            </Fase>

            <Fase
                numero="2"
                titulo="Investigación"
                resumen="Cuatro entrevistas, 23 encuestas, un journey map y un tree testing con 7 participantes para entender hábitos, barreras y disposición a pagar."
                seHizo="4 entrevistas, 23 encuestas, journey map, tree testing de 2 tareas y matriz de fiabilidad, viabilidad y deseabilidad para priorizar."
                porQue="La revisión heurística necesitaba evidencia: las entrevistas explican el abandono, las encuestas lo dimensionan y el tree testing mide si la arquitectura se entiende."
                seAprendio="74% no quiere pagar y 65% tampoco acepta anuncios: la decisión no es elegir entre pago o publicidad, sino combinarlos."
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
                <p className="font-Inter text-letrablanca text-lg mt-5">Además de leer, la mayoría ve series: el entretenimiento compite con la lectura en el mismo dispositivo.</p>

                <Subtitulo>El porqué: pagar o ver anuncios</Subtitulo>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mt-5">
                    <div className="border border-colorborder p-6">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">74%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">No quieren pagar suscripción: motivos económicos y bajo uso de la app.</p>
                    </div>
                    <div className="border border-colorborder p-6">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">65%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Tampoco aceptan anuncios en la versión gratis: el rechazo a la publicidad iguala al del pago.</p>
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
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Registrarse, encontrar su género, leer una serie sugerida y compartirla con amigos.</p>
                        </div>
                    </div>
                    <figure className="mt-6 py-[20px] px-2">
                        <div className="overflow-x-auto">
                            <img className="m-auto w-full min-w-[900px] max-w-[1100px] h-auto" src="/asset/img/journeymaptoomics.png" alt="Journey map de Toomics con 13 pasos numerados en tres bandas de emoción: positiva (1, 2, 3, 6, 8 y 9), neutra (4, 5 y 11) y negativa (7, 10, 12 y 13)" width="1512" height="351" loading="lazy" decoding="async" />
                        </div>
                    </figure>
                    <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-5 items-start">
                        {journeyEtapas.map((etapa) => (
                            <div key={etapa.etapa} className="border border-colorborder p-5">
                                <div className="flex items-center gap-2">
                                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 ${etapa.emocion === "Positiva" ? "bg-azulbrillante" : etapa.emocion === "Negativa" ? "bg-naranjo" : "bg-linkoff"}`} />
                                    <p className="font-Inter text-letrablanca text-xs uppercase">{etapa.emocion}</p>
                                </div>
                                <h5 className="font-Oswald font-bold text-white text-[18px] mt-1">{etapa.etapa}</h5>
                                <ol className="mt-3 space-y-1">
                                    {etapa.pasos.map((paso, posicion) => (
                                        <li key={paso} className="flex gap-2 font-Inter text-letrablanca text-[15px] leading-relaxed">
                                            <span aria-hidden="true" className="w-3 shrink-0 font-Oswald font-bold text-azulbrillante text-[13px] leading-[22px]">{etapa.inicio + posicion}</span>
                                            <span>{paso}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        ))}
                    </div>
                    <p className="font-Inter text-letrablanca text-sm mt-4">Emoción por etapa: <span className="text-azulbrillante">positiva</span>, <span className="text-linkoff">neutra</span> y <span className="text-naranjo">negativa</span>. La lectura y el pago concentran la frustración.</p>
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
                <p className="font-Inter text-letrablanca text-lg mt-4">El tree testing funcionó: solo se ajusta lo que las entrevistas señalaron como confuso.</p>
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
                <p className="font-Inter text-letrablanca text-lg mt-5">Se eliminan «Los preferidos» y «Recomendados» de esas secciones: <strong className="text-white">el usuario espera encontrar lo que guardó, no una selección editorial</strong>.</p>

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
                seHizo="Task flows de pago y recomendación, 11 wireframes de baja fidelidad, círculo de oro, 3 principios de diseño y el sistema visual (paleta, grilla y componentes)."
                porQue="Los wireframes validan la arquitectura antes de invertir en alta fidelidad; el sistema de diseño evita rediseñar componentes en cada pantalla."
                seAprendio="El lenguaje visual pesa tanto como la arquitectura: si el usuario no reconoce el punto de entrada de «género», el flujo no existe."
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
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Tarea 1 (pago): Home, Género, Filtrar, Serie, Capítulo y Suscripción. Tarea 2 (recomendación): Home, Recomendados, Top 10, Serie y Capítulo.</figcaption>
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
                                <p className="font-Inter text-letrablanca text-sm">Tiempo <span className="font-Oswald font-bold text-azulbrillante text-[32px] leading-none block mt-1">{insight.eficacia}</span></p>
                            </div>
                        </div>
                    ))}
                </div>
            </Fase>

            <Fase
                numero="4"
                titulo="Resultados"
                resumen="La arquitectura se entiende (93% de éxito), pero la tarea de encontrar «género» falla: el problema es de etiquetado, no de estructura."
                seHizo="Consolidación del tree testing y del testeo remoto, con los hallazgos pendientes documentados para la siguiente iteración."
                porQue="Un caso de estudio debe mostrar evidencia, no solo pantallas: los números indican dónde funciona y dónde sigue fallando."
                seAprendio="La estructura resiste (93% de éxito), pero el acceso falla: un ícono hamburguesa no comunica «género» y baja la eficiencia al 60%."
            >
                <Subtitulo>Qué dicen los números</Subtitulo>
                <div className="grid gap-5 grid-cols-2 lg:grid-cols-4 mt-5">
                    <Dato valor="93%" etiqueta="Tasa de éxito en tree testing" />
                    <Dato valor="86%" etiqueta="Tasa de efectividad" />
                    <Dato valor="55 s" etiqueta="Tiempo medio por tarea" />
                    <Dato valor="95%" etiqueta="Eficiencia del flujo de pago en testeo remoto" />
                </div>
                <p className="font-Inter text-letrablanca text-lg mt-5">Pago y recomendación se entienden. La búsqueda por género exige una corrección de etiquetado antes de la próxima iteración.</p>

                <Subtitulo>Aprendizajes</Subtitulo>
                <ul className="space-y-4 mt-5">
                    {aprendizajes.map((aprendizaje) => (
                        <Vineta key={aprendizaje.titulo} color="azul"><strong className="text-white font-bold">{aprendizaje.titulo}:</strong> {aprendizaje.detalle}</Vineta>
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
                    <p className="font-Inter text-letrablanca text-[16px] leading-relaxed max-w-[640px]">Recorre en Figma los flujos de pago y recomendación: 11 pantallas y los cambios de arquitectura de este caso.</p>
                    <a href="https://www.figma.com/proto/VO492H49PX5O9rGkzMGg4q/CoderHouse-Desaf%C3%ADos-UX-UI-Avanzado?page-id=275%3A98&node-id=387-235&viewport=263%2C-1%2C0.14&scaling=scale-down&starting-point-node-id=387%3A279&hotspot-hints=0&t=HCeXRt84R6oYDmWr-1" target="_blank" rel="noopener noreferrer"
                        className="inline-flex h-[54px] w-[200px] max-w-full cursor-pointer items-center justify-center bg-azulbrillante font-Inter text-[18px] font-bold text-fondoweb transition-colors duration-200 ease-in-out hover:bg-naranjo-hover active:bg-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                    >
                        Ver prototipo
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
                                <Link href='/proyectos/comicapp' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <span className="font-Inter font-medium text-[20px]">Ver proyecto</span>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </Link>
                                </div>
                            </div>
                        </div>
                        <div className='mt-[90px]'>
                            <img className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" src="/asset/img/portadaodisyshoot.png" alt="" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Odisy Shoot</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Videojuegos</span>
                                <div className="flex justify-between">
                                <Link href='/proyectos/odisyshoot' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <span className="font-Inter font-medium text-[20px]">Ver proyecto</span>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </Link>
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
