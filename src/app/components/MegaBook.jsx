import Image from "next/image";
import Link from "next/link"

// ---------------------------------------------------------------------------
// Datos del caso de estudio
// Todo el texto que antes vivía dentro de las imágenes ahora es contenido real.
// ---------------------------------------------------------------------------

const datosDescubrimiento = [
    { valor: "10", etiqueta: "Participantes entrevistados" },
    { valor: "8/10", etiqueta: "Quieren notificaciones útiles" },
    { valor: "7/10", etiqueta: "Se distraen con redes sociales" },
    { valor: "5/10", etiqueta: "Se abruman por la cantidad de páginas" },
    { valor: "4/10", etiqueta: "Tienen libros pero no inician la lectura" },
    { valor: "3/10", etiqueta: "Terminan los libros propuestos" },
    { valor: "3/10", etiqueta: "Inician pero abandonan la lectura" },
    { valor: "3/10", etiqueta: "Buscan el resumen del libro" },
];

const objetivosEntrevista = [
    {
        titulo: "Validar el Habit Stacking",
        detalle: "¿La lectura se ancla a una rutina que ya existe?",
    },
    {
        titulo: "Medir la oportunidad del trigger",
        detalle: "¿Qué recordatorio se percibe útil y cuál invasivo?",
    },
    {
        titulo: "Mapear la fricción de acceso",
        detalle: "¿Qué impide iniciar la sesión en segundos?",
    },
    {
        titulo: "Entender el abandono",
        detalle: "¿Por qué la intención deriva en dopamina inmediata?",
    },
];

const preguntasEntrevista = [
    "Cuéntame una rutina fija de tu día. ¿Qué haces justo antes o después?",
    "Si pudieras insertar 10 minutos de lectura sin sentir que pierdes tiempo, ¿en qué momento encajaría?",
    "¿Qué notificaciones ignoras y cuáles abres? ¿Qué hace útil a una y molesta a la otra?",
    "Cuando intentas leer y algo te detiene, ¿qué haces para dejar de intentar?",
    "Cuando la lectura se vuelve pesada, ¿a dónde vas después de cerrar el libro?",
    "Siendo honesto, ¿cuántos libros terminaste en los últimos 3 meses?",
];

const insights = [
    {
        titulo: "Notificaciones",
        detalle: "El rechazo no es a la interrupción, es al mensaje genérico. Un recordatorio contextual y cuantificable sí se acepta.",
    },
    {
        titulo: "El celular es el rival",
        detalle: "La app debía interrumpir el ocio con un trigger contextual y entregar recompensa inmediata.",
    },
    {
        titulo: "La carga pesa más que el contenido",
        detalle: "El total de páginas bloquea; fragmentado en el tiempo disponible, el usuario se siente capaz.",
    },
];

const perfilGeneral = [
    { atributo: "Usuario", detalle: "Profesional joven (22-33 años), soltero, residente en Santiago." },
    { atributo: "Contexto", detalle: "Micro-momentos de tiempo muerto (Metro, almuerzo, pausas laborales)." },
    { atributo: "Primera barrera", detalle: "Fatiga de decisión y competencia por dopamina (redes sociales)." },
    { atributo: "Motivación", detalle: "Crecimiento profesional y personal mediante lectura estructurada." },
];

const personas = [
    {
        nombre: "Carla",
        arquetipo: "La Lectora Aspiracional",
        edad: "32 años",
        contexto: "Profesional en Santiago; lee en el Metro y en el almuerzo.",
        cita: "Tengo el libro en el velador, pero termino en Instagram por puro cansancio mental.",
        dolor: "Fatiga de decisión: un libro grueso la abruma y, sin saber cuánto le tomará, elige el celular.",
        meta: "Filtrar lecturas de 5-10 min y ver crecer su racha (Success Bridge).",
    },
    {
        nombre: "Benjamín",
        arquetipo: "El Procrastinador Abrumado",
        edad: "24 años",
        contexto: "Recién titulado de Ingeniería, jornada completa y departamento compartido en Providencia.",
        cita: "Quiero leer Sapiens, pero veo que son cientos de páginas y pienso: filo, no alcanzo a avanzar nada ahora. Mejor veo un video de 30 segundos.",
        dolor: "Parálisis por magnitud: siente que no le alcanza el tiempo aunque pase 40 minutos en redes sociales.",
        meta: "Que 5 minutos de lectura cuenten como un avance real.",
    },
    {
        nombre: "Valentina",
        arquetipo: "La Multitasker Impaciente",
        edad: "31 años",
        contexto: "Marketing; se mueve en Metro y micro, y lee en sus tiempos muertos.",
        cita: "Abro la app en el Metro entre Los Leones y Tobalaba. Si me pide la clave o se queda cargando, cierro la cuestión. Para cuando cargue, ya me tengo que bajar.",
        dolor: "Fricción de acceso: el login repetitivo o no guardar el párrafo exacto le hacen perder el viaje completo.",
        meta: "Fricción cero: abrir y leer en menos de 2 segundos.",
    },
    {
        nombre: "Ignacio",
        arquetipo: "El Coleccionista con Fatiga de Decisión",
        edad: "28 años",
        contexto: "Estudiante de postgrado, vive solo y sin estructura externa.",
        cita: "Tengo mil libros bajados, pero los miro y no sé cuál empezar. Me falta algo que me diga: Nacho, hoy tienes 5 minutos, lee estas 3 páginas de este libro que ya empezaste.",
        dolor: "Falta de un disparador: necesita que la app decida por él en lugar de darle infinitas opciones.",
        meta: "Filtrar su biblioteca por páginas según el tiempo disponible.",
    },
];

const pmvProblemas = [
    { titulo: "Fricción de inicio", detalle: "Falta un trigger que convierta la intención en acción." },
    { titulo: "Competencia por atención", detalle: "Las redes ganan la pelea por la dopamina." },
    { titulo: "Agobio por volumen", detalle: "El libro largo se percibe como meta inalcanzable." },
    { titulo: "Progreso invisible", detalle: "Sin evidencia de avance, el hábito no se sostiene." },
];

const pmvObjetivos = [
    { titulo: "Sistematizar la lectura", detalle: "De acto de voluntad a rutina mediante triggers." },
    { titulo: "Reducir la carga cognitiva", detalle: "Decidir qué y cuánto leer en segundos." },
    { titulo: "Gamificar la constancia", detalle: "Recompensa visual que sostiene la retención." },
];

const pmvImprescindible = [
    { titulo: "Success Bridge", detalle: "Racha diaria visible que genera compromiso." },
    { titulo: "Gestor de biblioteca", detalle: "Libro, autor y progreso actual." },
    { titulo: "Sistema de triggers", detalle: "Push anclado a un hábito existente (ej. almorzar)." },
    { titulo: "Contador de progreso", detalle: "Páginas por sesión que alimentan la racha." },
];

const pmvDeseable = [
    { titulo: "Smart Filter", detalle: "Sugerencia de libros por páginas o tiempo disponible." },
    { titulo: "Notificaciones adaptativas (IA)", detalle: "Aprenden los momentos de mayor éxito del usuario." },
    { titulo: "Micro-metas", detalle: "3 páginas al día para bajar la ansiedad." },
    { titulo: "Estatus de biblioteca", detalle: "Lectura actual, Pendiente y Terminado." },
];

const tareasFlujo = [
    {
        nombre: "Registro de ejemplar",
        objetivo: "Sumar un libro físico a la biblioteca personal.",
        pasos: [
            "Abre el Home.",
            "Toca Registrar libro.",
            "Busca el título y elige el correcto.",
            "Toca Agregar libro.",
            "Marca el libro como En progreso.",
        ],
    },
    {
        nombre: "Configuración del hábito",
        objetivo: "Anclar la lectura a un hábito existente y definir el trigger.",
        pasos: [
            "Abre el Home.",
            "Toca Configurar hábito.",
            "Elige un hábito previo (ej. almorzar).",
            "Guarda el recordatorio.",
            "Inicia el cronómetro de lectura.",
        ],
    },
    {
        nombre: "Sesión de lectura",
        objetivo: "Leer en una micro-sesión de tiempo acotado.",
        pasos: [
            "Llega desde el trigger.",
            "Toca Leer.",
            "Define los minutos de la sesión.",
            "Toca Empezar.",
            "El timer queda activo.",
        ],
    },
];

const pantallasBaja = "Home, Registrar libro, Configurar hábito, Configurar minutos y Temporizador.";
const pantallasAlta = "Home con racha y biblioteca, Agregar libro, Configurar hábito, Nueva sesión y Temporizador activo.";

const anotacionesInteraccion = [
    "Botón Cargar reubicado en la zona de reserva, más accesible para el pulgar.",
    "Contenido alineado al centro de la pantalla; los botones entran en la zona de reserva.",
    "Time picker con indicador de 24 horas para eliminar la ambigüedad entre 02:00 y 14:00.",
    "Recomendaciones predictivas según los minutos que el usuario quiere agregar.",
];

const metricasValidacion = [
    { valor: "10", etiqueta: "Participantes" },
    { valor: "100%", etiqueta: "Tasa de éxito en todas las tareas" },
    { valor: "82%", etiqueta: "Satisfacción promedio (entre 70% y 95%)" },
    { valor: "4.2", etiqueta: "Escala SUS promedio" },
];

const objetivosValidacion = [
    {
        objetivo: "¿Se completan las tareas críticas sin asistencia y con el mínimo de clics?",
        resultado: "100% de éxito sin ayuda externa: el flujo es intuitivo y se resuelve en pocos clics.",
    },
    {
        objetivo: "¿Qué prioriza el feedback cualitativo antes del prototipo de alta fidelidad?",
        resultado: "El Smart Filter subió como prioridad frente a la parálisis por elección; aparecieron la carga masiva de libros y la necesidad de recompensa visual.",
    },
    {
        objetivo: "¿Dónde aparecen la fricción y la frustración durante la interacción?",
        resultado: "Agobio por volumen de páginas y fricción ergonómica a una mano; se rediseñó la zona inferior para leer en movimiento.",
    },
];

const tareasTest = [
    "Compraste un libro físico y quieres trackearlo. Muéstrame cómo lo agregas a tu biblioteca.",
    "Siempre se te olvida leer después de almuerzo. Configura un recordatorio para las 2:00 PM.",
    "Tienes 10 minutos antes de tu próxima reunión. Elige algo que leer y comienza el cronómetro.",
];

const hallazgos = [
    {
        hallazgo: "Falta de confirmación de bloque horario",
        severidad: "BAJA",
        evidencia: "Aun en formato 24 h, los usuarios pausaron al elegir 02:00 vs 14:00 para confirmar que coincidía con su hábito (ej. almuerzo).",
        decision: "Etiqueta dinámica del momento del día (ej. 14:00 - Tarde) para eliminar el cálculo mental.",
    },
    {
        hallazgo: "Parálisis de elección en el Timer",
        severidad: "ALTA",
        evidencia: "Usuarios con muchos libros (Javiera y Sebastián) no sabían qué leer al iniciar el cronómetro de 10 minutos.",
        decision: "Smart Filter que sugiere un libro de la biblioteca según el tiempo ingresado en el Timer.",
    },
    {
        hallazgo: "Ergonomía en movimiento",
        severidad: "MEDIA",
        evidencia: "Andrea (Línea 4 del Metro) no alcanzaba los botones superiores con una sola mano.",
        decision: "Bajar Cargar y Configurar a la zona del pulgar (Bottom Navigation).",
    },
    {
        hallazgo: "Notificaciones predictivas",
        severidad: "MEDIA",
        evidencia: "Los usuarios rechazan recordatorios invasivos, pero aceptan sugerencias de oportunidad basadas en sus metas.",
        decision: "Copy basado en micro-metas: «Solo 10 minutos para mantener tu racha».",
    },
    {
        hallazgo: "Feedback dopaminérgico",
        severidad: "MEDIA",
        evidencia: "Perfiles como Diego y Javier esperan una señal clara de Misión Cumplida al terminar el tiempo.",
        decision: "Pantalla de cierre con animación del Success Bridge y resumen del progreso del día.",
    },
];

const aprendizajes = [
    {
        titulo: "La barrera es la carga percibida, no el contenido",
        detalle: "El usuario no abandona por desinterés, sino porque el total de páginas se ve como una tarea imposible. Fragmentar en micro-metas cambia la disposición a empezar.",
    },
    {
        titulo: "El recordatorio debe ser contextual y cuantificable",
        detalle: "Un aviso genérico se ignora; anclado a un hábito y con meta concreta (10 minutos, 3 páginas) se percibe como ayuda, no como interrupción.",
    },
    {
        titulo: "El contexto de uso manda sobre la estética",
        detalle: "Probar a una mano y en el Metro reordenó la jerarquía: las acciones principales debían vivir en la zona del pulgar.",
    },
];

const fasesIndice = [
    { numero: "1", titulo: "Descubrimiento" },
    { numero: "2", titulo: "Definición" },
    { numero: "3", titulo: "Ideación" },
    { numero: "4", titulo: "Prototipado" },
    { numero: "5", titulo: "Validación" },
    { numero: "6", titulo: "Resultados" },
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

const MegaBook = () => {
    return (
        <>
            <div className='container mx-auto border-b border-azulbrillante pb-[17px] px-2'>
                <h1 className="font-bold font-Oswald uppercase text-naranjo text-[70px] sm:text-h1pagina mt-28 leading-none">Aplicación MegaBook</h1>
                <h2 className="text-white font-medium font-Oswald sm:text-[42px] text-[34px] leading-snug">Motivando buenos hábitos de lectura.</h2>
            </div>
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-[60px] sm:py-[126px] mt-24 px-2">
                <section className="container mx-auto">
                    <div className="grid grid-cols-1">
                        <p className="font-Inter text-letrablanca text-lg mb-4">MegaBook es una app en React JS que convierte la intención de leer en hábito diario mediante psicología del comportamiento y gamificación. Se validó con Lean UX antes de diseñar la primera pantalla.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4">Explora la aplicación en producción, el prototipo navegable o el repositorio en <strong>GitHub</strong>:</p>
                        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <a
                                href="https://www.megabook.cl/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-[54px] w-[200px] max-w-full cursor-pointer items-center justify-center bg-azulbrillante font-Inter text-[18px] font-bold text-fondoweb transition-colors duration-200 ease-in-out hover:bg-naranjo-hover active:bg-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                            >
                                Ver app en vivo
                            </a>
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                                <a
                                    href="https://github.com/comicway/megabook"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-[38px] w-[150px] max-w-full cursor-pointer items-center justify-center border-2 border-azulbrillante font-Inter text-[15px] font-bold text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                                >
                                    Ver en GitHub
                                </a>
                                <a
                                    href="https://www.figma.com/proto/AySPPkvqW3aVlY9kAmePuA/App-Habitos-Lectura?node-id=252-487&t=JoFhb74fzbsdCtGu-1&scaling=min-zoom&content-scaling=fixed&page-id=190%3A219&starting-point-node-id=252%3A487&hotspot-hints=0"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-[38px] w-[150px] max-w-full cursor-pointer items-center justify-center border-2 border-azulbrillante font-Inter text-[15px] font-bold text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                                >
                                    Ver prototipo
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Metodologías</h3>
                        <ul className="font-Oswald font-light text-[23px] pr-[15px]">
                            <li>Lean UX</li>
                            <li>Entrevistas</li>
                            <li>Proto y User Persona</li>
                            <li>PMV</li>
                            <li>Taskflow</li>
                            <li>Pruebas de usabilidad</li>
                        </ul>
                    </div>
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Tecnologías</h3>
                        <ul className="font-Oswald font-light text-[23px] pr-[15px]">
                            <li>React JS</li>
                            <li>Context API</li>
                            <li>Custom Hooks</li>
                            <li>Formik</li>
                            <li>Tailwind CSS</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Proceso de diseño: Descubrimiento → Definición → Ideación → Prototipado → Validación → Resultados */}
            <div className="container mx-auto px-2 mt-24">
                <h2 className="font-Oswald font-medium text-white text-[34px] sm:text-[42px]">El proceso de diseño</h2>
                <p className="font-Inter text-letrablanca text-lg mt-4">Seis fases de Lean UX, de las entrevistas a la validación del prototipo. Cada una resume qué se hizo, por qué y qué se aprendió.</p>
                <p className="font-Inter text-letrablanca text-lg italic flex gap-3 mt-6">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-naranjo" />
                    <span>El reto: la intención de leer existe, pero se pierde frente al celular. Había que convertirla en hábito dentro de los micro-momentos del día.</span>
                </p>
                <nav aria-label="Fases del proceso de diseño" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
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
                titulo="Descubrimiento"
                resumen="Escuchar antes de diseñar: 10 entrevistas semiestructuradas para entender por qué la intención de leer no se vuelve hábito."
                seHizo="10 entrevistas semiestructuradas, 4 objetivos de investigación y 4 perfiles: 3 proto-personas más 1 user persona."
                porQue="El hábito no falla por falta de contenido, sino por razones conductuales. Había que encontrar el disparador, la barrera y el momento exacto en que la lectura pierde contra el celular."
                seAprendio="La barrera es la carga percibida, no el libro. El celular era el competidor y, a la vez, el canal donde debía vivir la solución."
            >
                <Subtitulo>Hallazgos de la investigación</Subtitulo>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-5">
                    {datosDescubrimiento.map((dato) => (
                        <Dato key={dato.etiqueta} valor={dato.valor} etiqueta={dato.etiqueta} />
                    ))}
                </div>

                <Subtitulo>Insights que guiaron el diseño</Subtitulo>
                <ul className="space-y-4 mt-5">
                    {insights.map((insight) => (
                        <li key={insight.titulo} className="flex gap-3 font-Inter text-letrablanca text-[16px] leading-relaxed">
                            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-azulbrillante" />
                            <span><strong className="text-white font-bold">{insight.titulo}:</strong> {insight.detalle}</span>
                        </li>
                    ))}
                </ul>

                <details className="mt-8 border border-colorborder p-6">
                    <summary className="font-Oswald font-bold text-azulbrillante text-[18px] cursor-pointer">Método: objetivos y guion de entrevista</summary>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                        <div>
                            <h4 className="font-Oswald font-bold text-white text-[18px]">Objetivos</h4>
                            <ul className="space-y-3 mt-3">
                                {objetivosEntrevista.map((objetivo) => (
                                    <li key={objetivo.titulo} className="font-Inter text-letrablanca text-[16px] leading-relaxed">
                                        <strong className="text-white font-bold">{objetivo.titulo}:</strong> {objetivo.detalle}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-Oswald font-bold text-white text-[18px]">Preguntas guía</h4>
                            <ol className="list-decimal list-inside space-y-3 mt-3">
                                {preguntasEntrevista.map((pregunta) => (
                                    <li key={pregunta} className="font-Inter text-letrablanca text-[16px] leading-relaxed">{pregunta}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </details>

                <Subtitulo>Perfil general: el lector aspiracional</Subtitulo>
                <blockquote className="font-Inter text-letrablanca text-lg italic flex gap-3 mt-5">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-naranjo" />
                    <span>Quiero ser un lector constante, pero mi energía mental se agota antes de abrir el libro.</span>
                </blockquote>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                    {perfilGeneral.map((fila) => (
                        <div key={fila.atributo} className="border border-colorborder p-5">
                            <p className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">{fila.atributo}</p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{fila.detalle}</p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Personas: cuatro perfiles, una misma fricción</Subtitulo>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                    {personas.map((persona) => (
                        <article key={persona.nombre} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-white text-[23px]">{persona.nombre}</h4>
                            <p className="font-Oswald font-light text-azulbrillante text-[18px]">{persona.arquetipo} · {persona.edad}</p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-3">
                                <strong className="text-white font-bold">Contexto:</strong> {persona.contexto}
                            </p>
                            <blockquote className="font-Inter text-letrablanca text-[16px] italic flex gap-3 mt-4">
                                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-naranjo" />
                                <span>{persona.cita}</span>
                            </blockquote>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-4">
                                <strong className="text-white font-bold">El dolor:</strong> {persona.dolor}
                            </p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-3">
                                <strong className="text-white font-bold">Meta en MegaBook:</strong> {persona.meta}
                            </p>
                        </article>
                    ))}
                </div>
            </Fase>

            <Fase
                numero="2"
                titulo="Definición"
                resumen="De hallazgos a alcance acotado: una hipótesis y un PMV que ataca solo la barrera."
                seHizo="Hipótesis del proyecto, perfil del lector consolidado y PMV con funcionalidades separadas entre imprescindibles y deseables."
                porQue="Lean UX exige validar rápido: probar el núcleo (trigger, registro y progreso) sin invertir en funciones que nadie había pedido."
                seAprendio="El valor está en el disparador y en el progreso visible, no en la cantidad de funciones. Cada función deseable debía justificarse con una barrera real."
            >
                <Subtitulo>Hipótesis</Subtitulo>
                <blockquote className="font-Inter text-letrablanca text-lg leading-relaxed flex gap-3 mt-5">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-azulbrillante" />
                    <span>Si un lector con hábitos fragmentados recibe un trigger anclado a su rutina y ve su progreso, su constancia aumenta. <strong className="text-white font-bold">Éxito =</strong> más minutos de lectura semanal y más aperturas sostenidas de la app.</span>
                </blockquote>

                <Subtitulo>Producto Mínimo Viable</Subtitulo>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase">Problemas</h4>
                        <ul className="space-y-4 mt-4">
                            {pmvProblemas.map((item) => (
                                <li key={item.titulo} className="font-Inter text-letrablanca text-[16px] leading-relaxed">
                                    <strong className="text-white font-bold">{item.titulo}:</strong> {item.detalle}
                                </li>
                            ))}
                        </ul>
                        <h4 className="font-Oswald font-bold text-naranjo text-[18px] uppercase mt-8">Objetivos</h4>
                        <ul className="space-y-4 mt-4">
                            {pmvObjetivos.map((item) => (
                                <li key={item.titulo} className="font-Inter text-letrablanca text-[16px] leading-relaxed">
                                    <strong className="text-white font-bold">{item.titulo}:</strong> {item.detalle}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Imprescindible (Must-Have)</h4>
                        <ul className="space-y-4 mt-4">
                            {pmvImprescindible.map((item) => (
                                <li key={item.titulo} className="font-Inter text-letrablanca text-[16px] leading-relaxed">
                                    <strong className="text-white font-bold">{item.titulo}:</strong> {item.detalle}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="border border-colorborder p-6">
                        <h4 className="font-Oswald font-bold text-azulbrillante text-[18px] uppercase">Deseable (Should-Have)</h4>
                        <ul className="space-y-4 mt-4">
                            {pmvDeseable.map((item) => (
                                <li key={item.titulo} className="font-Inter text-letrablanca text-[16px] leading-relaxed">
                                    <strong className="text-white font-bold">{item.titulo}:</strong> {item.detalle}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Fase>

            <Fase
                numero="3"
                titulo="Ideación"
                resumen="Del insight al recorrido mínimo: registrar un libro, activar el recordatorio y leer en micro-sesiones."
                seHizo="Moodboard y paleta de referencia, principios visuales y 3 taskflows con entrada, acciones y salida."
                porQue="Diseñar el recorrido antes de las pantallas expuso pasos innecesarios: cada tarea debía caber en un micro-momento."
                seAprendio="Cada paso extra era una salida. Abrir, elegir y leer; todo lo demás se configura una sola vez."
            >
                <Subtitulo>Dirección visual</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[860px] h-auto" src="/asset/img/Moodboard.png" alt="Moodboard de MegaBook con referencias de bibliotecas, lectura y paleta de color" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Referencias visuales y paleta: azul sereno, amarillo cálido y grises neutros para transmitir calma y constancia.</figcaption>
                </figure>

                <Subtitulo>Taskflows: tres tareas, tres recorridos</Subtitulo>
                <div className="grid grid-cols-1 gap-5 mt-5">
                    {tareasFlujo.map((tarea, indice) => (
                        <div key={tarea.nombre} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-white text-[23px]">Tarea {indice + 1}: {tarea.nombre}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{tarea.objetivo}</p>
                            <ol className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-5">
                                {tarea.pasos.map((paso, posicion) => {
                                    const esExtremo = posicion === 0 || posicion === tarea.pasos.length - 1;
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
            </Fase>

            <Fase
                numero="4"
                titulo="Prototipado"
                resumen="De wireframes a alta fidelidad: jerarquía, componentes y decisiones de interacción pensadas para usar la app con una sola mano."
                seHizo="5 wireframes de baja fidelidad, un UI kit con los componentes base, el prototipo de alta fidelidad y los ajustes de interacción documentados."
                porQue="Probar jerarquía y ergonomía en baja fidelidad es más barato que corregirlas en código. El UI kit aseguraba consistencia antes de escalar el número de pantallas."
                seAprendio="La zona del pulgar manda: las acciones principales van abajo y el contenido no puede quedar tapado por los controles."
            >
                <Subtitulo>Wireframes en baja fidelidad</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[640px] h-auto" src="/asset/img/Prototipoenbaja.png" alt="Wireframes de baja fidelidad de MegaBook" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Pantallas: {pantallasBaja}</figcaption>
                </figure>

                <Subtitulo>UI kit y componentes</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[640px] h-auto" src="/asset/img/Componentes.png" alt="Componentes del UI kit de MegaBook: racha diaria y semanal, barra inferior, referencia de libro, botón principal, temporizador, time picker y dato curioso" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Racha diaria y semanal, barra inferior, referencia de libro, botón principal, temporizador, time picker y dato curioso («Leer 15 minutos al día puede ayudarte a terminar hasta 20 libros al año»).</figcaption>
                </figure>

                <Subtitulo>Prototipo de alta fidelidad</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[640px] h-auto" src="/asset/img/PrototipoAlta.png" alt="Prototipo de alta fidelidad de MegaBook" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Pantallas: {pantallasAlta}</figcaption>
                </figure>

                <Subtitulo>Decisiones de interacción</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[720px] h-auto" src="/asset/img/Interaccion.png" alt="Detalle de interacción del prototipo con anotaciones sobre la zona del pulgar y el time picker" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Ajustes aplicados al prototipo a partir de los hallazgos del test.</figcaption>
                </figure>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                    {anotacionesInteraccion.map((anotacion) => (
                        <li key={anotacion} className="flex gap-3 font-Inter text-letrablanca text-[16px] leading-relaxed">
                            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-naranjo" />
                            <span>{anotacion}</span>
                        </li>
                    ))}
                </ul>
            </Fase>

            <Fase
                numero="5"
                titulo="Validación"
                resumen="10 personas, 3 tareas críticas: cada fricción se convirtió en una decisión de diseño."
                seHizo="Test de usabilidad con 10 participantes, 3 tareas críticas, tasa de éxito, satisfacción, escala SUS y matriz de hallazgos priorizada por severidad."
                porQue="Comprobar que el flujo se completa sin asistencia y obtener evidencia para priorizar correcciones antes del prototipo definitivo."
                seAprendio="El flujo se entiende, pero el copy y la ergonomía generan fricción. Cerrar la sesión con una recompensa clara también sostiene la constancia."
            >
                <Subtitulo>Métricas del test</Subtitulo>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-5">
                    {metricasValidacion.map((metrica) => (
                        <Dato key={metrica.etiqueta} valor={metrica.valor} etiqueta={metrica.etiqueta} />
                    ))}
                </div>
                <p className="font-Inter text-letrablanca text-sm mt-3">Escala SUS: producto percibido como altamente útil y sencillo. Pregunta aplicada: ¿Qué tan fácil te pareció usar esta aplicación para crear un hábito?</p>

                <Subtitulo>Objetivos y resultados</Subtitulo>
                <div className="grid grid-cols-1 gap-5 mt-5">
                    {objetivosValidacion.map((item, indice) => (
                        <div key={item.objetivo} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-white text-[18px] uppercase">Objetivo {indice + 1}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{item.objetivo}</p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-3">
                                <strong className="text-azulbrillante font-bold">Resultado:</strong> {item.resultado}
                            </p>
                        </div>
                    ))}
                </div>

                <Subtitulo>Tareas del test</Subtitulo>
                <ol className="space-y-4 mt-5">
                    {tareasTest.map((tarea) => (
                        <li key={tarea} className="flex gap-3 font-Inter text-letrablanca text-[16px] leading-relaxed">
                            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-azulbrillante" />
                            <span>{tarea}</span>
                        </li>
                    ))}
                </ol>

                <Subtitulo>Matriz de hallazgos</Subtitulo>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                    {hallazgos.map((hallazgo) => (
                        <article key={hallazgo.hallazgo} className="border border-colorborder p-6">
                            <div className="flex justify-between items-start gap-3">
                                <h4 className="font-Oswald font-bold text-white text-[18px]">{hallazgo.hallazgo}</h4>
                                <span className={`font-Oswald font-bold uppercase text-[14px] border px-2 py-1 ${hallazgo.severidad === "ALTA" ? "border-naranjo text-naranjo" : hallazgo.severidad === "MEDIA" ? "border-azulbrillante text-azulbrillante" : "border-colorborder text-letrablanca"}`}>
                                    {hallazgo.severidad}
                                </span>
                            </div>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-3">
                                <strong className="text-white font-bold">Evidencia:</strong> {hallazgo.evidencia}
                            </p>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-3">
                                <strong className="text-azulbrillante font-bold">Decisión:</strong> {hallazgo.decision}
                            </p>
                        </article>
                    ))}
                </div>
            </Fase>

            <Fase
                numero="6"
                titulo="Resultados y aprendizajes"
                resumen="Cerrar el ciclo con evidencia: qué se validó, qué se corrigió y qué sigue."
                seHizo="Métricas consolidadas, prototipo iterado sobre los hallazgos de mayor severidad y versión navegable con las mejoras priorizadas."
                porQue="Un caso de estudio no termina en el test: el valor está en demostrar que cada hallazgo se volvió una decisión verificable."
                seAprendio="100% de éxito no significa producto terminado. La carga percibida y el contexto de uso pesan más que la cantidad de funciones para sostener un hábito."
            >
                <Subtitulo>Impacto de la validación</Subtitulo>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
                    <div className="border border-azulbrillante border-b-4 p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">100%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">De las tareas críticas, sin asistencia y con el mínimo de clics.</p>
                    </div>
                    <div className="border border-azulbrillante border-b-4 p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">82%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">De satisfacción promedio, con puntajes entre 70% y 95%.</p>
                    </div>
                    <div className="border border-azulbrillante border-b-4 p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">4.2</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Escala SUS: producto útil y sencillo de usar.</p>
                    </div>
                </div>

                <Subtitulo>Aprendizajes</Subtitulo>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
                    {aprendizajes.map((aprendizaje) => (
                        <div key={aprendizaje.titulo} className="border border-colorborder p-6">
                            <h4 className="font-Oswald font-bold text-white text-[18px]">{aprendizaje.titulo}</h4>
                            <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{aprendizaje.detalle}</p>
                        </div>
                    ))}
                </div>

                <div className="border border-azulbrillante border-b-4 p-6 mt-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                    <h4 className="font-Oswald font-bold text-white text-[23px]">Siguiente paso</h4>
                    <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Incorporar el Smart Filter y la pantalla de cierre con recompensa al prototipo de alta fidelidad, y repetir el test con foco en la retención semanal.</p>
                    <a
                        href="https://www.figma.com/proto/AySPPkvqW3aVlY9kAmePuA/App-Habitos-Lectura?node-id=252-487&t=JoFhb74fzbsdCtGu-1&scaling=min-zoom&content-scaling=fixed&page-id=190%3A219&starting-point-node-id=252%3A487&hotspot-hints=0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex h-[38px] w-[150px] max-w-full cursor-pointer items-center justify-center border-2 border-azulbrillante font-Inter text-[15px] font-bold text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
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
                            <Image src="/asset/img/portadatoomics.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Rediseño App Toomics</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                                <div className="flex justify-between">
                                    <Link href='/proyectos/toomics' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                        <span className="font-Inter font-medium text-[20px]">Ver proyecto</span>
                                        <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className='mt-[90px]'>
                            <Image src="/asset/img/portadaroverapp.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Rover Photo App</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Frontend</span>
                                <div className="flex justify-between">
                                    <Link href='/proyectos/roverphotoapp' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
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
export default MegaBook
