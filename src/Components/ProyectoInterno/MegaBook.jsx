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
        titulo: "Validar la efectividad del Habit Stacking",
        detalle: "Determinar si los usuarios logran integrar la lectura en sus rutinas existentes y si identifican estos momentos como disparadores (triggers) naturales para la lectura digital.",
    },
    {
        titulo: "Evaluar la oportunidad del disparador",
        detalle: "Analizar la percepción del usuario ante los recordatorios de la app.",
    },
    {
        titulo: "Mapear la fricción de acceso",
        detalle: "Identificar las barreras técnicas y cognitivas que impiden que el usuario inicie su sesión de lectura de forma instantánea, comprometiendo el cumplimiento de sus objetivos diarios.",
    },
    {
        titulo: "Analizar patrones de abandono",
        detalle: "Comprender las causas raíz por las cuales el usuario, a pesar de tener la intención de leer, termina desviando su atención hacia fuentes de dopamina inmediata en lugar de completar su meta de lectura.",
    },
];

const preguntasEntrevista = [
    "Cuéntame sobre una rutina que tengas fija en tu día. ¿Qué haces justo antes o después de esa acción?",
    "Si pudieras insertar 10 minutos de lectura en tu día sin sentir que te quita tiempo, ¿en qué momento exacto de tu rutina actual encajaría mejor?",
    "Cuando recibes notificaciones de apps, ¿cuáles decides ignorar y cuáles realmente abres? ¿Qué hace que una sea útil y otra molesta?",
    "Descríbeme qué sucede cuando intentas leer y algo te detiene. ¿Qué es lo primero que haces para dejar de intentar?",
    "¿Qué es lo primero que haces cuando sientes que la lectura se volvió pesada? ¿A dónde vas después de cerrar el libro?",
    "Más allá de lo que te gustaría leer, siendo súper honesto, ¿cuántos libros has logrado terminar completamente en los últimos 3 meses?",
];

const insights = [
    "El usuario no rechaza las notificaciones por ser intrusivas, sino por ser genéricas. Existe una disposición positiva hacia los recordatorios siempre que actúen como un impulso inmediato y cuantificable.",
    "El smartphone es visto como un foco de distracción. Para revertirlo, la app debe interrumpir el ocio mediante triggers contextuales y ofrecer gratificación instantánea.",
    "La principal barrera para iniciar la lectura no es el contenido, sino la percepción de la carga de trabajo. El usuario abandona cuando ve el total de páginas, pero se siente capaz si la tarea se le presenta fragmentada en su tiempo disponible.",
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
        contexto: "Profesional en Santiago. Vive entre el ritmo rápido de la oficina y los micro-momentos de ocio en el Metro o el almuerzo.",
        cita: "Tengo el libro en el velador, pero termino en Instagram por puro cansancio mental.",
        dolor: "Fatiga de decisión. Ver un libro grueso la abruma; ante la duda de no saber cuánto tiempo le tomará leer, elige el celular.",
        meta: "Segmentar y ganar. Filtrar lecturas cortas (5-10 min) y ver su racha crecer (Success Bridge) para obtener la dopamina que antes buscaba en redes sociales.",
    },
    {
        nombre: "Benjamín",
        arquetipo: "El Procrastinador Abrumado",
        edad: "24 años",
        contexto: "Chileno, recién titulado de Ingeniería. Vive en un departamento compartido en Providencia, trabaja jornada completa y llega cansado.",
        cita: "Quiero leer Sapiens, pero veo que son cientos de páginas y pienso: filo, no alcanzo a avanzar nada ahora. Mejor veo un video de 30 segundos.",
        dolor: "Parálisis por magnitud. Ver un libro largo le hace sentir que no tiene tiempo, aunque pase 40 minutos en redes sociales.",
        meta: "Sentir que 5 minutos de lectura valen la pena y cuentan como un avance real.",
    },
    {
        nombre: "Valentina",
        arquetipo: "La Multitasker Impaciente",
        edad: "31 años",
        contexto: "Venezolana viviendo en Santiago hace 5 años. Profesional en Marketing, se mueve mucho en Metro y micro. Aprovecha sus tiempos muertos.",
        cita: "Abro la app en el Metro entre Los Leones y Tobalaba. Si me pide la clave o se queda cargando, cierro la cuestión. Para cuando cargue, ya me tengo que bajar.",
        dolor: "Fricción técnica de acceso. El login repetitivo o no guardar el párrafo exacto donde quedó le hace sentir que pierde el tiempo configurando en lugar de consumiendo.",
        meta: "Fricción cero. Abrir y leer en menos de 2 segundos.",
    },
    {
        nombre: "Ignacio",
        arquetipo: "El Coleccionista con Fatiga de Decisión",
        edad: "28 años",
        contexto: "Estudiante de postgrado en Chile. Amante de la tecnología y los gadgets. Está soltero y vive solo, lo que le da mucha libertad pero poca estructura.",
        cita: "Tengo mil libros bajados, pero los miro y no sé cuál empezar. Me falta algo que me diga: Nacho, hoy tienes 5 minutos, lee estas 3 páginas de este libro que ya empezaste.",
        dolor: "Falta de un disparador claro. Necesita que la app le diga qué hacer en lugar de darle infinitas opciones.",
        meta: "Filtrar su biblioteca personal por número de páginas para elegir lecturas que se ajusten a su tiempo disponible.",
    },
];

const pmvProblemas = [
    { titulo: "Fricción de inicio", detalle: "Falta de un disparador (trigger) claro que convierta la intención en acción." },
    { titulo: "Competencia por atención", detalle: "Alta tasa de distracción digital (redes sociales) frente a la lectura." },
    { titulo: "Agobio por volumen", detalle: "Bloqueo mental ante la percepción de libros extensos o metas inalcanzables." },
    { titulo: "Invisibilidad del progreso", detalle: "Dificultad para visualizar el avance, lo que debilita la retención del hábito." },
];

const pmvObjetivos = [
    { titulo: "Sistematizar la lectura", detalle: "Transformar la lectura de un acto de voluntad a un acto de rutina mediante triggers." },
    { titulo: "Reducir la carga cognitiva", detalle: "Facilitar la toma de decisiones sobre qué y cuánto leer según el contexto del usuario." },
    { titulo: "Gamificar la constancia", detalle: "Utilizar mecanismos de recompensa visual para fomentar la retención." },
];

const pmvImprescindible = [
    { titulo: "Dashboard de Éxito (Success Bridge)", detalle: "Visualización clara de la racha diaria para generar compromiso." },
    { titulo: "Gestor de Biblioteca", detalle: "Registro y administración de libros (título, autor, progreso actual)." },
    { titulo: "Sistema de Triggers", detalle: "Configuración de notificaciones push vinculadas a un hábito existente (ej. almorzar)." },
    { titulo: "Contador de Progreso", detalle: "Registro de páginas leídas por sesión para alimentar la racha." },
];

const pmvDeseable = [
    { titulo: "Filtro por Disponibilidad (Smart Filter)", detalle: "Selección de libros basada en la cantidad de páginas o tiempo estimado." },
    { titulo: "Notificaciones Adaptativas (IA)", detalle: "Triggers personalizados que aprenden de los momentos de mayor éxito del usuario." },
    { titulo: "Micro-Metas Personalizables", detalle: "Definir objetivos pequeños (ej. 3 páginas al día) para reducir la ansiedad." },
    { titulo: "Estatus Visual de Biblioteca", detalle: "Etiquetas dinámicas (Lectura actual, Pendiente, Terminado)." },
];

const tareasFlujo = [
    {
        nombre: "Registro de ejemplar",
        objetivo: "Registro de ejemplar en la biblioteca personal para organización del catálogo digital.",
        pasos: [
            "El usuario inicia la aplicación y visualiza el Home.",
            "Acciona el botón Registrar / Cargar libro.",
            "Ingresa el título en el buscador y ejecuta la búsqueda.",
            "Selecciona el título correcto y hace clic en Agregar libro.",
            "El usuario marca el libro como Lectura en progreso.",
        ],
    },
    {
        nombre: "Configuración del hábito",
        objetivo: "Vinculación de hábito existente y configuración de disparador (trigger) de lectura.",
        pasos: [
            "El usuario se encuentra en la pantalla de inicio.",
            "Acciona el botón Configurar hábito.",
            "Selecciona un hábito previo (ej. almorzar) y hace clic en Guardar.",
            "Inicia el cronómetro de lectura.",
        ],
    },
    {
        nombre: "Sesión de lectura",
        objetivo: "Ejecución de sesión de lectura mediante micro-metas de tiempo.",
        pasos: [
            "El usuario inicia la aplicación tras el disparador.",
            "Acciona el botón Leer.",
            "Define la duración de la sesión (minutos) y hace clic en Empezar.",
            "Inicia el Timer y comienza la sesión de lectura activa.",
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
        objetivo: "Medir si el usuario logra completar las tareas críticas (Registro, Configuración y Sesión de lectura) sin asistencia y en el menor número de clics posible.",
        resultado: "Se alcanzó un 100% de éxito en las tareas críticas sin asistencia externa. La navegación resultó altamente intuitiva, permitiendo completar los flujos con el mínimo de clics.",
    },
    {
        objetivo: "Recopilar feedback cualitativo y comportamientos inesperados que permitan priorizar los cambios de diseño antes de pasar al prototipo de alta fidelidad.",
        resultado: "El feedback permitió priorizar el Smart Filter para mitigar la parálisis por elección. Se descubrieron comportamientos inesperados, como el deseo de carga masiva de libros y la necesidad de recompensas visuales (gamificación).",
    },
    {
        objetivo: "Detectar momentos de fricción o confusión durante la interacción que generen estados de frustración, identificando los obstáculos que impiden completar las tareas de manera fluida y satisfactoria.",
        resultado: "Se detectaron barreras cognitivas ante el agobio por volumen de páginas y fricciones ergonómicas en el uso a una mano. Estos hallazgos impulsaron el rediseño de la zona de interacción inferior para mejorar la accesibilidad en contextos de movimiento.",
    },
];

const tareasTest = [
    "Acabas de comprar un libro físico y quieres empezar a trackearlo en la app. Muéstrame cómo lo añadirías a tu biblioteca.",
    "Sientes que siempre se te olvida leer después de almuerzo. Configura un recordatorio para las 2:00 PM que te ayude a crear ese hábito.",
    "Tienes 10 minutos antes de tu próxima reunión. Usa la app para elegir algo que leer y comienza el cronómetro.",
];

const hallazgos = [
    {
        hallazgo: "Falta de confirmación de bloque horario",
        severidad: "BAJA",
        evidencia: "A pesar de ser formato 24 h, los usuarios pausaron al seleccionar 02:00 vs 14:00 para asegurar que coincidiera con su hábito (ej. almuerzo).",
        decision: "Añadir una etiqueta dinámica que indique el momento del día (ej. 14:00 - Tarde) para eliminar el cálculo mental.",
    },
    {
        hallazgo: "Parálisis de elección en el Timer",
        severidad: "ALTA",
        evidencia: "Usuarios con muchos libros (Javiera y Sebastián) no sabían qué leer al iniciar el cronómetro de 10 minutos.",
        decision: "Implementar el Smart Filter para sugerir un libro de la biblioteca según el tiempo ingresado en el Timer.",
    },
    {
        hallazgo: "Ergonomía en movimiento",
        severidad: "MEDIA",
        evidencia: "Andrea (Línea 4 del Metro) tuvo dificultad para alcanzar botones superiores con una sola mano.",
        decision: "Bajar los controles de Cargar y Configurar a una zona de fácil acceso para el pulgar (Bottom Navigation).",
    },
    {
        hallazgo: "Notificaciones predictivas",
        severidad: "MEDIA",
        evidencia: "Los usuarios rechazan recordatorios invasivos, pero aceptan sugerencias de oportunidad basadas en sus metas.",
        decision: "Cambiar el copy del trigger por uno basado en micro-metas: Solo 10 minutos para mantener tu racha.",
    },
    {
        hallazgo: "Feedback dopaminérgico",
        severidad: "MEDIA",
        evidencia: "Perfiles como Diego y Javier esperan una señal clara de Misión Cumplida al terminar el tiempo.",
        decision: "Crear una pantalla de cierre con animación del Success Bridge y un resumen del progreso diario.",
    },
];

const aprendizajes = [
    {
        titulo: "La barrera es la carga percibida, no el contenido",
        detalle: "Los usuarios no abandonan porque el libro no les interese, sino porque el total de páginas se percibe como una tarea imposible. Fragmentar la lectura en micro-metas cambia por completo la disposición a empezar.",
    },
    {
        titulo: "El recordatorio debe ser contextual y cuantificable",
        detalle: "Un aviso genérico se ignora. Un aviso anclado a un hábito existente y con una meta concreta (10 minutos, 3 páginas) se percibe como una ayuda y no como una interrupción.",
    },
    {
        titulo: "El contexto de uso manda sobre la estética",
        detalle: "Probar con personas leyendo en el Metro y con una sola mano reordenó la jerarquía de la interfaz: las acciones principales debían vivir en la zona del pulgar, no en la parte superior de la pantalla.",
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
                        <p className="font-Inter text-letrablanca text-lg mb-4">MegaBook es una aplicación en React JS diseñada para construir el hábito de lectura desde cero mediante psicología del comportamiento y gamificación. El proyecto aplicó la metodología Lean UX para validar rápidamente las necesidades reales de los lectores y alcanzar así su primera fase de interacción.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4">Explora la aplicación en producción, el prototipo navegable o el repositorio en <strong>GitHub</strong>:</p>
                        <div className="flex flex-col items-start gap-4">
                            <a href="https://www.megabook.cl/" target="_blank" rel="noopener noreferrer">
                                <button className="h-[54px] w-[200px] bg-azulbrillante font-bold font-Inter text-black text-[18px]">Ver app en vivo</button>
                            </a>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <a href="https://github.com/comicway/megabook" target="_blank" rel="noopener noreferrer">
                                    <button className="h-[38px] w-[150px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px]">Ver en GitHub</button>
                                </a>
                                <a href="https://www.figma.com/proto/AySPPkvqW3aVlY9kAmePuA/App-Habitos-Lectura?node-id=252-487&t=JoFhb74fzbsdCtGu-1&scaling=min-zoom&content-scaling=fixed&page-id=190%3A219&starting-point-node-id=252%3A487&hotspot-hints=0" target="_blank" rel="noopener noreferrer">
                                    <button className="h-[38px] w-[150px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px]">Ver prototipo</button>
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
                <p className="font-Inter text-letrablanca text-lg mt-4">Seis fases de Lean UX, desde las entrevistas hasta la validación del prototipo. Cada fase explica qué se hizo, por qué se tomó esa decisión y qué se aprendió antes de avanzar.</p>
                <p className="font-Inter text-letrablanca text-lg italic flex gap-3 mt-6">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-naranjo" />
                    <span>El reto: la intención de leer existe, pero se pierde frente al celular. El producto debía convertir esa intención en un hábito sostenible dentro de los micro-momentos del día.</span>
                </p>
                <nav aria-label="Fases del proceso de diseño" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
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
                titulo="Descubrimiento"
                resumen="Escuchar antes de diseñar: 10 entrevistas semiestructuradas para entender por qué la intención de leer no se convierte en hábito."
                seHizo="10 entrevistas semiestructuradas con un guion de 6 preguntas, definición de 4 objetivos de investigación, perfil general del lector y construcción de 3 proto-personas más 1 user persona."
                porQue="El hábito de lectura falla por razones conductuales, no por falta de contenido. Antes de proponer pantallas había que identificar los disparadores, las barreras y el momento exacto en que la lectura pierde frente al celular."
                seAprendio="La barrera principal no es el contenido, sino la percepción de la carga. El smartphone es el principal competidor y, al mismo tiempo, el canal donde debía ocurrir la solución."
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
                        <li key={insight} className="flex gap-3 font-Inter text-letrablanca text-[16px] leading-relaxed">
                            <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-azulbrillante" />
                            <span>{insight}</span>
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
                resumen="Convertir los hallazgos en un alcance acotado: hipótesis, perfil y un PMV que resuelve solo lo indispensable."
                seHizo="Redacción de la hipótesis del proyecto, consolidación del perfil del lector y definición del Producto Mínimo Viable separando funcionalidades imprescindibles de deseables."
                porQue="Lean UX exige validar rápido. Un alcance acotado permitía probar el núcleo del producto (trigger, registro y progreso) sin invertir en funciones que nadie había pedido."
                seAprendio="El valor está en el disparador y en el progreso visible, no en la cantidad de funciones. Cada funcionalidad deseable debía justificarse con una barrera concreta detectada en las entrevistas."
            >
                <Subtitulo>Hipótesis</Subtitulo>
                <blockquote className="font-Inter text-letrablanca text-lg leading-relaxed flex gap-3 mt-5">
                    <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-azulbrillante" />
                    <span>Al desarrollar una aplicación enfocada en mitigar las distracciones digitales y fomentar la lectura (trigger), lograremos que las personas con hábitos fragmentados fortalezcan su constancia lectora; sabremos que hemos tenido éxito cuando veamos un aumento sostenido en el tiempo de lectura semanal y en la frecuencia de apertura de la app por parte de los usuarios.</span>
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
                resumen="Traducir los insights en un recorrido mínimo: registrar un libro, activar un recordatorio y leer en micro-sesiones."
                seHizo="Construcción del moodboard y la paleta de referencia, definición de los principios visuales y diseño de 3 taskflows con sus entradas, acciones y salidas."
                porQue="Antes de dibujar pantallas había que resolver el recorrido. Los taskflows permitieron detectar pasos innecesarios y asegurar que cada tarea cupiera en un micro-momento."
                seAprendio="Cada paso extra era una salida. El flujo debía reducirse a lo mínimo: abrir, elegir y leer; cualquier configuración adicional tenía que ocurrir una sola vez."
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
                seHizo="Wireframes de baja fidelidad de 5 pantallas, un UI kit con los componentes base, el prototipo de alta fidelidad y ajustes de interacción documentados."
                porQue="Probar jerarquía y ergonomía en baja fidelidad es más barato que corregirlas en código. El UI kit aseguraba consistencia antes de escalar el número de pantallas."
                seAprendio="La zona del pulgar manda. Las acciones principales debían vivir en la parte baja de la pantalla, y el contenido relevante no podía quedar tapado por los controles."
            >
                <Subtitulo>Wireframes en baja fidelidad</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[640px] h-auto" src="/asset/img/Prototipoenbaja.png" alt="Wireframes de baja fidelidad de MegaBook" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Pantallas: {pantallasBaja}</figcaption>
                </figure>

                <Subtitulo>UI kit y componentes</Subtitulo>
                <figure className="mt-5 bg-gradient-to-tr from-[#456173] to-[#45617300] py-[20px] px-2">
                    <img className="m-auto w-full max-w-[640px] h-auto" src="/asset/img/Componentes.png" alt="Componentes del UI kit de MegaBook: racha diaria y semanal, barra inferior, referencia de libro, botón principal, temporizador, time picker y dato curioso" loading="lazy" decoding="async" />
                    <figcaption className="font-Inter text-letrablanca text-sm mt-4 px-4 text-center">Racha diaria y semanal, barra inferior, referencia de libro, botón principal, temporizador, time picker y dato curioso. El componente de dato curioso comunica: «Leer solo 15 minutos al día puede ayudarte a terminar hasta 20 libros al año».</figcaption>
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
                resumen="Probar el prototipo con 10 personas, medir el éxito de las tareas y convertir cada fricción en una decisión de diseño."
                seHizo="Prueba de usabilidad con 10 participantes, 3 tareas críticas, medición de tasa de éxito, satisfacción y escala SUS, más una matriz de hallazgos priorizada por severidad."
                porQue="El objetivo era comprobar que el flujo se completara sin asistencia y obtener evidencia para priorizar correcciones antes de pasar al prototipo definitivo."
                seAprendio="El flujo se entiende, pero el copy y la ergonomía generan fricción. El feedback dopaminérgico también es parte del producto: cerrar la sesión con una recompensa clara sostiene la constancia."
            >
                <Subtitulo>Métricas del test</Subtitulo>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-5">
                    {metricasValidacion.map((metrica) => (
                        <Dato key={metrica.etiqueta} valor={metrica.valor} etiqueta={metrica.etiqueta} />
                    ))}
                </div>
                <p className="font-Inter text-letrablanca text-sm mt-3">Escala SUS: el producto es percibido como altamente útil y sencillo. Pregunta aplicada: ¿Qué tan fácil te pareció usar esta aplicación para crear un hábito?</p>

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
                resumen="Cerrar el ciclo con evidencia: qué se validó, qué se corrigió y qué se llevaría al siguiente ciclo de diseño."
                seHizo="Consolidación de métricas, iteración del prototipo sobre los hallazgos de mayor severidad y entrega de un prototipo navegable con las mejoras priorizadas."
                porQue="Un caso de estudio no termina en el test. El valor está en demostrar que cada hallazgo se transformó en una decisión concreta y verificable."
                seAprendio="100% de éxito no significa producto terminado. La percepción de carga y el contexto de uso pesan más que la cantidad de funciones al momento de sostener un hábito."
            >
                <Subtitulo>Impacto de la validación</Subtitulo>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
                    <div className="border border-azulbrillante border-b-4 p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">100%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">De las tareas críticas se completaron sin asistencia externa, con el mínimo de clics.</p>
                    </div>
                    <div className="border border-azulbrillante border-b-4 p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">82%</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">De satisfacción promedio, con puntajes que oscilaron entre el 70% y el 95%.</p>
                    </div>
                    <div className="border border-azulbrillante border-b-4 p-6 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <p className="font-Oswald font-bold text-naranjo text-[44px] sm:text-[52px] leading-none">4.2</p>
                        <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">En la escala SUS: el producto se percibe como altamente útil y sencillo.</p>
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
                    <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">Incorporar el Smart Filter y la pantalla de cierre con recompensa en el prototipo de alta fidelidad, y repetir el test con foco en la retención semanal.</p>
                    <a href="https://www.figma.com/proto/AySPPkvqW3aVlY9kAmePuA/App-Habitos-Lectura?node-id=252-487&t=JoFhb74fzbsdCtGu-1&scaling=min-zoom&content-scaling=fixed&page-id=190%3A219&starting-point-node-id=252%3A487&hotspot-hints=0" target="_blank">
                        <button className="h-[38px] w-[150px] mt-4 border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px]">Ver prototipo</button>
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
                                    <Link href='/proyectos/toomics'>
                                        <button className="text-azulbrillante font-Inter font-medium text-[20px]">Ver proyecto</button>
                                    </Link>
                                    <img className="pl-1" src="/asset/img/vectorflecha.svg" alt="" width="20" height="20" />
                                </div>
                            </div>
                        </div>
                        <div className='mt-[90px]'>
                            <Image src="/asset/img/portadaroverapp.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Rover Photo App</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Frontend</span>
                                <div className="flex justify-between">
                                    <Link href='/proyectos/roverphotoapp'>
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
export default MegaBook
