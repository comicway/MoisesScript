// Sección "Tono y Voz" del sistema SIX-Script.
// Contenido extraído del nodo de Figma 2461 (página "Tono y Voz").

const COLUMNAS_MATRIZ = ["Experto", "Confiable", "Cercano"];

const FILAS_MATRIZ = [
    {
        etiqueta: "Concepto",
        celdas: [
            "Comunicación de experiencia y conocimiento, tanto en lo general como en los detalles, sean básicos o avanzados.",
            "Marca personal que transmite confianza, logrando atraer usuarios y clientes en proyectos con más relevancia.",
            "Debe sonar amigable sin perder respeto.",
        ],
    },
    {
        etiqueta: "Verbosidad",
        celdas: [
            "Usar de forma coherente términos del área, pero también lograr explicarlos de forma sencilla.",
            "Cuidar gramática y ortografía.",
            "Una comunicación entre amigos, donde gobierna la empatía.",
        ],
    },
    {
        etiqueta: "Vocabulario",
        celdas: [
            "Sabiduría y mentoría.",
            "Respeto y elegancia.",
            "Amistad, empatía, sin barreras.",
        ],
    },
    {
        etiqueta: "Gramática",
        celdas: [
            "Se puede hablar tanto en presente como en pasado. Primera persona.",
            "No usar lenguaje inclusivo que viole reglas gramaticales.",
            "Se pueden usar expresiones y onomatopeyas, pero manteniendo el uso correcto de las mismas.",
        ],
    },
    {
        etiqueta: "Puntuación",
        celdas: [
            "Uso correcto de los signos, como comas, puntos, etc.",
            "Respetar los signos de puntuación en todo momento. Uso correcto de las exclamaciones y preguntas.",
            "Está permitido el uso de emojis en redes sociales o en lugares específicos dentro de artículos del blog.",
        ],
    },
    {
        etiqueta: "Uso de mayúsculas",
        celdas: [
            "Usar mayúsculas para texto de llamados a la acción. Al inicio de párrafos, títulos y después de comas y puntos. No usar todas las letras de una palabra en alta, solo esta permitido en títulos.",
        ],
    },
];

// Hitos del "Journey de Tono" (coordenadas porcentuales del gráfico 1001 x 565).
const HITOS_JOURNEY = [
    {
        texto: "Ver CV",
        estilo: { left: "16.71%", top: "68.25%", width: "12.43%", height: "9.52%" },
    },
    {
        texto: "Descargar CV",
        estilo: { left: "24.87%", top: "29.26%", width: "16.21%", height: "9.52%" },
    },
    {
        texto: "Mira mi CV",
        estilo: { left: "37.94%", top: "79.42%", width: "16.21%", height: "9.52%" },
    },
    {
        texto: "Experiencia Laboral",
        estilo: { left: "52.15%", top: "5.30%", width: "19.49%", height: "9.54%" },
    },
    {
        texto: "Estudios",
        estilo: { left: "71.64%", top: "31.90%", width: "14.70%", height: "9.52%" },
    },
];

// Tallos verticales que conectan cada hito con el eje horizontal.
const TALLOS_JOURNEY = [
    { x: 226.03, y1: 271.57, y2: 385.62 },
    { x: 329.59, y1: 219.13, y2: 271.57 },
    { x: 461.25, y1: 271.57, y2: 448.72 },
    { x: 619.59, y1: 83.86, y2: 271.57 },
    { x: 789.83, y1: 234.04, y2: 271.57 },
];

export default function TonoYVoz() {
    return (
        <div className="relative overflow-hidden">
            {/* Gradiente del hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[364px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[100px] lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                {/* Lenguaje de la marca */}
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium uppercase leading-[1.157] text-naranjo">
                    Tono y Voz
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    Lenguaje de la marca
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-11 max-w-[1001px] font-Inter text-[18px] font-normal leading-[1.6] text-white">
                    El tono y la voz complementan el objetivo de comunicar con mayor facilidad, pero
                    llegando a un arquetipo, para así diferenciarse en el mercado.
                </p>

                {/* Matriz de Voz */}
                <h2 id="matriz-de-voz" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 font-Oswald text-[clamp(40px,5.2vw,71px)] font-medium uppercase leading-[1.05] text-naranjo lg:mt-[77px]">
                    Matriz de Voz
                </h2>

                <div className="mt-10 max-w-[1001px] overflow-x-auto lg:mt-[41px]">
                    <div className="min-w-[900px]">
                        {/* Cabecera de columnas */}
                        <div className="grid grid-cols-[214px_repeat(3,minmax(0,1fr))] gap-x-[12px]">
                            <div aria-hidden="true" />
                            {COLUMNAS_MATRIZ.map((columna) => (
                                <div
                                    key={columna}
                                    className="flex h-[91px] items-center justify-center border-b-2 border-azulbrillante bg-[linear-gradient(45deg,#456173_1.4%,rgba(69,97,115,0.47)_100%)] px-3 text-center font-Inter text-[20px] font-bold leading-[1.53] text-letrablanca"
                                >
                                    {columna}
                                </div>
                            ))}
                        </div>

                        {/* Filas de la matriz */}
                        <div className="mt-1 flex flex-col gap-[7px]">
                            {FILAS_MATRIZ.map((fila) => (
                                <div
                                    key={fila.etiqueta}
                                    className="grid grid-cols-[214px_repeat(3,minmax(0,1fr))] gap-x-[12px]"
                                >
                                    <div className="flex min-h-[96px] items-center justify-center border-b-2 border-azulbrillante bg-[linear-gradient(45deg,#456173_1.4%,rgba(69,97,115,0.47)_100%)] px-3 text-center font-Inter text-[20px] font-bold leading-[1.53] text-letrablanca">
                                        {fila.etiqueta}
                                    </div>

                                    {fila.celdas.length === 1 ? (
                                        <div className="col-span-3 flex min-h-[96px] items-center border-b border-azulbrillante px-[10px] py-2">
                                            <p className="font-Inter text-[15px] font-normal leading-[1.19] text-white">
                                                {fila.celdas[0]}
                                            </p>
                                        </div>
                                    ) : (
                                        fila.celdas.map((celda, indice) => (
                                            <div
                                                key={`${fila.etiqueta}-${indice}`}
                                                className={`flex min-h-[96px] items-center border-b border-azulbrillante px-[13px] py-2 ${
                                                    indice < 2 ? "border-r border-azulbrillante" : ""
                                                }`}
                                            >
                                                <p className="font-Inter text-[15px] font-normal leading-[1.19] text-white">
                                                    {celda}
                                                </p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Journey de Tono */}
                <h2 id="journey-de-tono" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-24 font-Oswald text-[clamp(40px,5.2vw,71px)] font-medium uppercase leading-[1.05] text-naranjo lg:mt-[96px]">
                    Journey de Tono
                </h2>

                <p className="mt-5 max-w-[999px] font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    Tarea: El usuario desea ver el CV y descargarlo.
                </p>

                <div className="mt-12 max-w-[1001px] overflow-x-auto">
                    <div className="relative aspect-[1001/565] min-w-[860px]">
                        {/* Ejes, conectores y puntos del journey */}
                        <svg
                            viewBox="0 0 1001 565"
                            className="absolute inset-0 h-full w-full overflow-visible"
                            aria-hidden="true"
                        >
                            <defs>
                                <marker
                                    id="tono-arrow"
                                    viewBox="0 0 10 10"
                                    refX="9"
                                    refY="5"
                                    markerWidth="7"
                                    markerHeight="7"
                                    orient="auto-start-reverse"
                                >
                                    <path d="M0 0 L10 5 L0 10 Z" fill="#88E8F2" />
                                </marker>
                            </defs>

                            {/* Eje vertical (Confiable / Cercano) */}
                            <line
                                x1="138.31"
                                y1="4"
                                x2="138.31"
                                y2="561"
                                stroke="#88E8F2"
                                strokeWidth="2.52"
                                markerStart="url(#tono-arrow)"
                                markerEnd="url(#tono-arrow)"
                            />

                            {/* Eje horizontal (Trayecto del usuario) */}
                            <line
                                x1="138.31"
                                y1="271.57"
                                x2="994"
                                y2="271.57"
                                stroke="#88E8F2"
                                strokeWidth="2.52"
                                markerEnd="url(#tono-arrow)"
                            />

                            {/* Tallos de conexión */}
                            {TALLOS_JOURNEY.map((tallo) => (
                                <g key={tallo.x}>
                                    <line
                                        x1={tallo.x}
                                        y1={tallo.y1}
                                        x2={tallo.x}
                                        y2={tallo.y2}
                                        stroke="#88E8F2"
                                        strokeWidth="1.68"
                                    />
                                    <circle
                                        cx={tallo.x}
                                        cy={tallo.y2}
                                        r="3"
                                        fill="#88E8F2"
                                    />
                                </g>
                            ))}
                        </svg>

                        {/* Etiquetas del eje vertical */}
                        <span className="absolute left-0 top-[3.54%] w-[13.82%] pr-[2.14%] text-right font-Inter text-[22px] font-bold leading-[1.09] text-white lg:text-[25px]">
                            Confiable
                        </span>
                        <span className="absolute left-0 top-[90.44%] w-[13.82%] pr-[2.14%] text-right font-Inter text-[22px] font-bold leading-[1.09] text-white lg:text-[25px]">
                            Cercano
                        </span>

                        {/* Etiqueta del eje horizontal */}
                        <span className="absolute left-[74.53%] top-[54.16%] w-[25.27%] text-right font-Inter text-[22px] font-bold leading-[1.09] text-white lg:text-[25px]">
                            Trayecto del usuario
                        </span>

                        {/* Hitos del journey */}
                        {HITOS_JOURNEY.map((hito) => (
                            <div
                                key={hito.texto}
                                className="absolute flex items-center justify-center rounded-[6px] border border-azulbrillante bg-fondoweb px-1 text-center font-Inter text-[14px] font-bold leading-[1.09] text-white lg:text-[17px]"
                                style={hito.estilo}
                            >
                                {hito.texto}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
