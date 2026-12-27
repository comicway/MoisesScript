// Sección "Tipografías" del sistema SIX-Script.
// Contenido extraído del nodo de Figma 2731 (página "Typography", frame 2787).

// Relación entre nombre de familia y clase de Tailwind (definida en globals.css).
const CLASE_FAMILIA = {
    Inter: "font-Inter",
    Oswald: "font-Oswald",
    "Bebas Neue": "font-Bebas",
};

// Familias tipográficas y sus estilos disponibles en el sistema.
const FAMILIAS_TIPOGRAFICAS = [
    {
        id: "inter",
        titulo: "Estilos / Inter",
        familia: "Inter",
        filas: [
            { etiqueta: "Light", peso: 300, interlineado: 1.6 },
            { etiqueta: "Regular", peso: 400, interlineado: 1.6 },
            { etiqueta: "Medium", peso: 500, interlineado: 1.5 },
            { etiqueta: "Bold", peso: 700, interlineado: 1.5 },
        ],
    },
    {
        id: "oswald",
        titulo: "Estilos / Oswald",
        familia: "Oswald",
        filas: [
            { etiqueta: "Regular", peso: 400, interlineado: 1.6 },
            { etiqueta: "Medium", peso: 500, interlineado: 1.5 },
        ],
    },
    {
        id: "bebas",
        titulo: "Estilos / Bebas Neue",
        familia: "Bebas Neue",
        filas: [{ etiqueta: "Regular", peso: 400, interlineado: 1.6 }],
    },
];

// Escala tipográfica (Major Third, 1.25) con base en 111px = 1rem.
// Los valores en rem se calculan respecto de la base (px / 111).
const ESCALA_TIPOGRAFICA = [
    { px: 111, rem: "1.000rem", familia: "Oswald", peso: 500, interlineado: 1, texto: "Feel close to your" },
    { px: 71, rem: "0.640rem", familia: "Oswald", peso: 500, interlineado: 1.05, texto: "Feel close to your favorite" },
    { px: 36, rem: "0.324rem", familia: "Oswald", peso: 500, interlineado: 1.2, texto: "Feel close to your favorite artists" },
    { px: 29, rem: "0.261rem", familia: "Oswald", peso: 500, interlineado: 1.2, texto: "Feel close to your favorite artists" },
    { px: 23, rem: "0.207rem", familia: "Oswald", peso: 500, interlineado: 1.2, texto: "Feel close to your favorite artists" },
    { px: 19, rem: "0.171rem", familia: "Inter", peso: 400, interlineado: 1.6, texto: "Feel close to your favorite artists" },
    { px: 19, rem: "0.171rem", familia: "Oswald", peso: 400, interlineado: 1.2, texto: "Feel close to your favorite artists" },
    { px: 15, rem: "0.135rem", familia: "Inter", peso: 500, interlineado: 1.5, texto: "Feel close to your favorite artists" },
    { px: 15, rem: "0.135rem", familia: "Oswald", peso: 400, interlineado: 1.2, texto: "Feel close to your favorite artists" },
];

// Roles tipográficos según su uso dentro de las interfaces.
const ROLES_TIPOGRAFICOS = [
    { nombre: "Display", familia: "Oswald", muestra: "A", tamano: 111, peso: 500, interlineado: 1 },
    { nombre: "Headline", familia: "Oswald", muestra: "A A", tamano: 71, peso: 500, interlineado: 1.05 },
    { nombre: "Body", familia: "Inter", muestra: "A", tamano: 19, peso: 400, interlineado: 1.6 },
    { nombre: "Label", familia: "Inter", muestra: "A", tamano: 23, peso: 700, interlineado: 1.2 },
];

// Columnas de ejemplo para el uso de la tipografía en botones.
const EJEMPLOS_BOTON = [
    { familia: "Inter", permitido: true },
    { familia: "Oswald", permitido: false },
];

// Ejemplos de títulos largos (permitido de hasta dos líneas / no permitido).
const EJEMPLOS_TITULOS = [
    { texto: "Piérdele el miedo a las métricas", permitido: true },
    { texto: "Piérdele el miedo a las métricas, y sorprende a tus clientes", permitido: false },
];

function FlechaVertical({ className = "" }) {
    return (
        <svg viewBox="0 0 24 34" className={className} fill="none" aria-hidden="true">
            <path d="M12 1V31" stroke="currentColor" strokeWidth="2" />
            <path d="M4.5 24L12 32L19.5 24" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

function FlechaHorizontal({ className = "" }) {
    return (
        <svg viewBox="0 0 32 12" className={className} fill="none" aria-hidden="true">
            <path d="M1 6H30" stroke="currentColor" strokeWidth="2" />
            <path d="M23 1L31 6L23 11" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

// Icono de corrección: círculo delineado con un visto bueno.
function IconoCheck({ className = "" }) {
    return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="26.67" stroke="#1F9AAE" strokeWidth="1.6" />
            <path
                d="M21 33.5L28.5 41L44 24"
                stroke="#1F9AAE"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

// Icono de prohibición: círculo relleno con una cruz.
function IconoX({ className = "" }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <circle cx="32" cy="32" r="28.67" fill="#BF3A0A" />
            <path
                d="M22 22L42 42M42 22L22 42"
                stroke="#071226"
                strokeWidth="3.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function Tipografia() {
    return (
        <div className="relative overflow-hidden">
            {/* Portada: el gradiente se ajusta al alto real del texto introductorio */}
            <div className="relative">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
                />

                <section className="relative px-6 pb-2 pt-12 sm:px-10 lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                    <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium leading-[1.157] text-naranjo">
                        Tipografías
                    </h1>

                    <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                        Las letras también comunican
                    </p>

                    <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                    <p className="mt-5 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                        En esta sesión hablaremos de la tipografía usada en el sistema de diseño:
                        la familia, su escalado y su interlineado. Pero es importante destacar que
                        la tipografía forma parte del alma del diseño; tener la letra correcta que
                        exprese la identidad de la marca no solo comunica, sino que también genera
                        confianza y profesionalismo.
                    </p>
                </section>
            </div>

            <section className="relative px-6 pb-24 sm:px-10 lg:pb-[100px] lg:pl-[38px] lg:pr-[39px]">

                {/* Familias tipográficas */}
                <h2 id="familias-tipograficas" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1001px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[94px]">
                    Las familias tipográficas
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    Para este sistema de diseño se utilizaron dos familias tipográficas: Inter y
                    Oswald, usando estilos particulares de cada una.
                </p>

                {FAMILIAS_TIPOGRAFICAS.map((familiaTipografica) => (
                    <div
                        key={familiaTipografica.id}
                        className="mt-10 max-w-[1001px] lg:mt-[64px]"
                    >
                        <h3 className="font-Oswald text-[clamp(26px,2.6vw,36px)] font-medium leading-[1.2] text-letrablanca">
                            {familiaTipografica.titulo}
                        </h3>

                        <div className="relative mt-6 lg:mt-[42px]">
                            {/* Línea vertical divisoria entre el estilo y la muestra */}
                            <span
                                aria-hidden="true"
                                className="absolute left-[88px] top-0 block h-full w-px bg-azulbrillante sm:left-[117px]"
                            />

                            <div className="flex flex-col gap-5 sm:gap-[30px]">
                                {familiaTipografica.filas.map((fila) => (
                                    <div
                                        key={fila.etiqueta}
                                        className="grid grid-cols-[88px_minmax(0,1fr)] items-center sm:grid-cols-[117px_minmax(0,1fr)]"
                                    >
                                        <span className="pr-3 font-Inter text-[19px] font-normal leading-[1.6] text-white sm:pr-4">
                                            {fila.etiqueta}
                                        </span>
                                        <span
                                            className={`pl-4 text-white sm:pl-[37px] ${
                                                CLASE_FAMILIA[familiaTipografica.familia]
                                            } ${familiaTipografica.familia === "Bebas Neue" ? "uppercase" : ""}`}
                                            style={{
                                                fontSize: "19px",
                                                fontWeight: fila.peso,
                                                lineHeight: fila.interlineado,
                                            }}
                                        >
                                            Feel close to your favorite artists
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Escala tipográfica */}
                <h2 id="typo-scale" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-12 max-w-[1001px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[57px]">
                    Typo Scale
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    El escalado tipográfico es muy importante de definir porque permite establecer
                    una coherencia visual en el sistema. Los mensajes, títulos y textos se van a
                    clasificar por su nivel de importancia: un título, un párrafo y un texto de
                    llamada a la acción representan diferentes grados de importancia para el
                    usuario. Esto es importante a la hora de establecerlos. Para lograr esto, se ha
                    utilizado la armonía de la escala musical, en este caso el “Major Third” (1.25).
                </p>

                <div className="mt-6 max-w-[1001px] overflow-x-auto overflow-y-hidden">
                    <div className="min-w-[880px] pb-2 pl-[14px] pr-[40px] pt-4">
                        {/* Datos de la escala */}
                        <div className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-[32px]">
                            <span aria-hidden="true" />
                            <div className="flex items-center gap-3 font-Inter text-[12px] font-normal leading-[1.25] text-white">
                                <span>Base Value: 111</span>
                                <span>Scale: 1.25</span>
                            </div>
                        </div>

                        {/* Muestras de la escala */}
                        <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:gap-12">
                            {ESCALA_TIPOGRAFICA.map((fila) => (
                                <div
                                    key={`${fila.px}-${fila.familia}-${fila.rem}-${fila.peso}`}
                                    className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-[32px]"
                                >
                                    <span className="flex flex-col items-end font-Inter text-[12px] font-normal leading-[1.25] text-white">
                                        <span>{fila.px}px</span>
                                        <span>{fila.rem}</span>
                                    </span>
                                    <span
                                        className={`whitespace-nowrap text-white ${
                                            CLASE_FAMILIA[fila.familia]
                                        }`}
                                        style={{
                                            fontSize: `${fila.px}px`,
                                            fontWeight: fila.peso,
                                            lineHeight: fila.interlineado,
                                        }}
                                    >
                                        {fila.texto}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Roles tipográficos */}
                <h2 id="style-roles" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-10 max-w-[1001px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[34px]">
                    Style roles
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    El sistema posee los siguientes roles tipográficos en función de sus usos
                    determinados, en orden de tamaño: Display, Headline, Body y Label. Display usado
                    en texto dentro del hero. Headline relacionado con títulos H1, H2, H3, etc. Body
                    haciendo referencia a los párrafos, y Label para botones y campos de formulario.
                </p>

                <div className="mt-10 grid max-w-[1001px] grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 lg:mt-[52px]">
                    {ROLES_TIPOGRAFICOS.map((rol) => (
                        <div
                            key={rol.nombre}
                            className="flex min-h-[229px] flex-col items-center justify-center gap-1 border-2 border-azulbrillante bg-[linear-gradient(180deg,rgba(69,97,115,0)_0%,rgba(69,97,115,0.31)_100%)] px-6 py-7 text-center"
                        >
                            <span
                                className={`text-naranjo ${CLASE_FAMILIA[rol.familia]}`}
                                style={{
                                    fontSize: `${rol.tamano}px`,
                                    fontWeight: rol.peso,
                                    lineHeight: rol.interlineado,
                                }}
                                aria-hidden="true"
                            >
                                {rol.muestra}
                            </span>
                            <span className="font-Inter text-[19px] font-normal leading-[1.6] text-white">
                                {rol.nombre}
                            </span>
                            <span className="font-Inter text-[19px] font-normal leading-[1.6] text-white">
                                {rol.familia}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Corrección de monoespaciados numéricos */}
                <h2 id="monoespaciados" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1001px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[80px]">
                    Corrección de monoespaciados numéricos
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    La fuente Oswald, en su catálogo de números, no es monoespaciada, lo cual no es
                    factible al representar listas numéricas o en el uso de interfaces como relojes.
                    Para solucionar esto, sin afectar la construcción tipográfica, se optó por usar
                    la fuente Bebas Neue para representar números.
                </p>

                <div className="mx-auto mt-10 flex max-w-[760px] flex-col items-center justify-center gap-6 lg:mt-[70px] lg:flex-row lg:gap-[46px]">
                    {/* Números con Oswald (no monoespaciada) */}
                    <div className="flex h-[248px] w-full max-w-[293px] items-center justify-center border-2 border-azulbrillante bg-[linear-gradient(180deg,rgba(69,97,115,0)_0%,rgba(69,97,115,0.31)_100%)] px-6 py-7">
                        <span
                            className="text-left font-Oswald text-[clamp(56px,16vw,80px)] font-bold leading-none text-naranjo"
                            aria-label="11:59 y 12:00 con la fuente Oswald"
                        >
                            11:59
                            <br />
                            12:00
                        </span>
                    </div>

                    <FlechaHorizontal className="h-6 w-8 shrink-0 rotate-90 text-white lg:rotate-0" />

                    {/* Números con Bebas Neue (monoespaciada) */}
                    <div className="flex h-[248px] w-full max-w-[292px] items-center justify-center border-2 border-azulbrillante bg-[linear-gradient(180deg,rgba(69,97,115,0)_0%,rgba(69,97,115,0.31)_100%)] px-6 py-7">
                        <span
                            className="text-left font-Bebas text-[clamp(56px,16vw,80px)] font-normal leading-none text-naranjo"
                            aria-label="11:59 y 12:00 con la fuente Bebas Neue"
                        >
                            11:59
                            <br />
                            12:00
                        </span>
                    </div>
                </div>

                {/* Usos de títulos */}
                <h2 id="usos-de-titulos" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1001px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[94px]">
                    Usos de títulos
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    En cada página del sitio se debe tener una jerarquía de encabezados clara (H1,
                    H2, H3...). Solo está permitido usar un H1 por página. Esto ayuda tanto a la
                    accesibilidad como al diseño UX.
                </p>

                {/* Usos no permitidos */}
                <h2 id="usos-no-permitidos-tipografia" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-14 max-w-[1001px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[80px]">
                    Usos no permitidos
                </h2>

                <h3 className="mt-3 max-w-[1001px] font-Oswald text-[clamp(24px,2.4vw,29px)] font-medium leading-[1.2] text-letrablanca">
                    Cada rol en su lugar
                </h3>

                <p className="mt-3 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    Las fuentes Inter como Oswald están relacionadas a cada rol; no está permitido
                    sacarlas o usarlas en otros roles que no fueron asignados. Un ejemplo es usar la
                    fuente Oswald (display) en el rol de párrafos, ya que la misma complica la
                    legibilidad del texto.
                </p>

                <div className="mx-auto mt-10 flex w-full max-w-[620px] flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    {EJEMPLOS_BOTON.map((columna) => (
                        <div key={columna.familia} className="flex flex-col items-center">
                            <span className="font-Oswald text-[29px] font-medium leading-[1.2] text-white">
                                {columna.familia}
                            </span>

                            <FlechaVertical className="mt-2 h-8 w-6 text-white" />

                            <span
                                className={`mt-3 inline-flex h-[54px] items-center justify-center whitespace-nowrap bg-azulbrillante px-8 text-[18px] font-bold leading-none text-fondoweb ${
                                    CLASE_FAMILIA[columna.familia]
                                }`}
                            >
                                Escríbeme
                            </span>

                            {columna.permitido ? (
                                <IconoCheck className="mt-3.5 h-12 w-12 sm:h-16 sm:w-16" />
                            ) : (
                                <IconoX className="mt-3.5 h-12 w-12 sm:h-16 sm:w-16" />
                            )}
                            <span className="sr-only">
                                {columna.permitido
                                    ? `${columna.familia}: uso permitido para botones`
                                    : `${columna.familia}: uso no permitido para botones`}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Títulos largos */}
                <h3 className="mt-14 max-w-[1001px] font-Oswald text-[clamp(24px,2.4vw,29px)] font-medium leading-[1.2] text-letrablanca lg:mt-[80px]">
                    Títulos largos
                </h3>

                <p className="mt-3 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    No está permitido el uso de títulos largos, haciendo que ocupen más de dos
                    líneas de contenido.
                </p>

                <div className="mt-10 flex max-w-[1001px] flex-col gap-14 lg:mt-11 lg:gap-[99px]">
                    {EJEMPLOS_TITULOS.map((ejemplo) => (
                        <div key={ejemplo.texto} className="flex items-start gap-3 sm:gap-5">
                            {ejemplo.permitido ? (
                                <IconoCheck className="mt-1 h-10 w-10 shrink-0 sm:mt-2 sm:h-16 sm:w-16" />
                            ) : (
                                <IconoX className="mt-1 h-10 w-10 shrink-0 sm:mt-2 sm:h-16 sm:w-16" />
                            )}
                            <p className="font-Oswald text-[clamp(30px,7.7vw,111px)] font-medium leading-none text-naranjo">
                                {ejemplo.texto}
                            </p>
                            <span className="sr-only">
                                {ejemplo.permitido
                                    ? "Ejemplo permitido: título de máximo dos líneas"
                                    : "Ejemplo no permitido: título de más de dos líneas"}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
