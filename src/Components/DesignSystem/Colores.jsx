// Sección "Colores" del sistema SIX-Script.
// Contenido extraído del nodo de Figma 2981 (página "Color", frame 3001).

// Texto introductorio del hero.
const INTRO_HERO =
    "El color es el canal que utilizan las marcas para transmitir sus sentimientos, y estos están ligados a sus valores, objetivos e intereses. Cada tonalidad refleja un sentir de la marca.";

// Introducción a la comunicación de la paleta (tres bloques con salto de línea).
const TEXTO_COMUNICACION = `Azul marino, pizarra y azul casi negro: profesionalismo, rigor y confianza. El aspecto técnico (frontend, datos, analítica) y con la imagen de alguien serio con quien se puede trabajar. Son la base “ingeniera” de la marca.
Naranjas, rojo ladrillo y marrón: energía, creatividad y calidez humana. El lado diseñador y comunicación visual. Evoca creatividad y diversión.
Cian y blanco: claridad y modernidad. El cian es el acento “digital” que da aire al conjunto.`;

// Grupos de color de la "Comunicación de la paleta".
// Cada grupo se muestra con su etiqueta a la izquierda y sus muestras a la derecha.
const GRUPOS_COLOR = [
    {
        id: "profesionalismo",
        etiqueta: "Profesionalismo, rigor y confianza",
        colores: [
            { color: "#2D4B73", nombre: "Navy 700" },
            { color: "#456173", nombre: "Slate 600" },
            { color: "#071226", nombre: "Navy 950", bordeClaro: true },
        ],
    },
    {
        id: "energia",
        etiqueta: "Energía, creatividad y calidez humana",
        colores: [
            { color: "#D96E11", nombre: "Principal 600" },
            { color: "#F29422", nombre: "Principal 500" },
            { color: "#591202", nombre: "Principal 900" },
            { color: "#BF3A0A", nombre: "Principal 700" },
        ],
    },
    {
        id: "acento",
        etiqueta: "Acento “digital” que da aire",
        colores: [
            { color: "#88E8F2", nombre: "Secundaria 300" },
            { color: "#FFFFFF", nombre: "Blanco" },
        ],
    },
];

// Texto de la sección "Equilibrio y jerarquía de color".
const TEXTO_EQUILIBRIO =
    "El dominante primario es el color.orange.500, pero al buscar equilibrio, el que domina la interfaz en el fondo es el color.navy.950. El contraste entre los dos, sumado al color.cyan.300, crea la función cromática que ahora posee la marca.";

// Proporción de la barra de "Equilibrio y jerarquía de color".
// Se usa el ancho original de cada bloque para mantener la proporción.
const PROPORCION_COLOR = [
    { color: "#071226", ancho: 518, nombre: "Navy 950", bordeClaro: true },
    { color: "#F29422", ancho: 208, nombre: "Principal 500" },
    { color: "#88E8F2", ancho: 90, nombre: "Secundaria 300" },
    { color: "#FFFFFF", ancho: 91, nombre: "Blanco" },
    { color: "#071226", ancho: 41, nombre: "Navy 950", bordeClaro: true },
];

// Introducción a las paletas de color.
const TEXTO_PALETAS =
    "En base a los colores corporativos seleccionados, se han completado sus familias, con un enfoque en el uso de la interfaz gráfica. De esta manera, surgieron las siguientes paletas: principal, secundaria, navy, slate y neutra. Estas paletas comprenden tonalidades desde el blanco, denominado como “0”, hasta el tono más oscuro, “1000”.";

// Tonalidades de la tabla de paletas (de 0 a 1000, con el 50 y el 950).
const TONOS_PALETA = [
    "0",
    "50",
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
    "950",
    "1000",
];

// Paletas de color con sus valores reales extraídos del nodo 3134 (Frame 77).
// Solo algunas paletas tienen los extremos 0 y 1000 definidos en el diseño.
const PALETAS_COLOR = [
    {
        nombre: "Principal",
        tonos: {
            50: "#FEF4E8",
            100: "#FDE4C4",
            200: "#FBCB8A",
            300: "#F8B052",
            400: "#F59A33",
            500: "#F29422",
            600: "#D96E11",
            700: "#BF3A0A",
            800: "#8F2A08",
            900: "#591202",
            950: "#320900",
        },
    },
    {
        nombre: "Secundaria",
        tonos: {
            50: "#EFFCFE",
            100: "#D2F7FB",
            200: "#B0F1F8",
            300: "#88E8F2",
            400: "#5DD9E8",
            500: "#34C2D6",
            600: "#1F9AAE",
            700: "#1A7889",
            800: "#1B6070",
            900: "#1B4F5C",
            950: "#0B3039",
        },
    },
    {
        nombre: "Navy",
        tonos: {
            50: "#EEF3F9",
            100: "#D6E2F0",
            200: "#AFC5E0",
            300: "#82A2CA",
            400: "#5A7FB0",
            500: "#3F6494",
            600: "#34517A",
            700: "#2D4B73",
            800: "#1B2F4B",
            900: "#101E33",
            950: "#071226",
        },
    },
    {
        nombre: "Slate",
        tonos: {
            50: "#F3F6F8",
            100: "#E2EAEF",
            200: "#C6D4DD",
            300: "#A0B5C3",
            400: "#7A94A6",
            500: "#5E7A8E",
            600: "#456173",
            700: "#384F5F",
            800: "#2A3C4A",
            900: "#1C2935",
            950: "#111A22",
        },
    },
    {
        nombre: "Neutral",
        tonos: {
            0: "#FFFFFF",
            50: "#FBF6EC",
            100: "#F3EEE3",
            200: "#E4DFD5",
            300: "#CBC6BC",
            400: "#AEA9A0",
            500: "#8A8A8A",
            600: "#6E6E6E",
            700: "#555555",
            800: "#3A3A3A",
            900: "#1A1A1A",
            950: "#101010",
            1000: "#000000",
        },
    },
];

// Introducción a los roles de color.
const TEXTO_ROLES =
    'Los "roles" de cada elemento se pueden identificar mediante colores particulares de nuestra paleta. Cada rol puede determinar una acción, un estado o una notificación.';

// Botones de ejemplo para los roles de color.
const ROLES_COLOR = [
    { rol: "Principal", boton: "Escríbeme", color: "#88E8F2" },
    { rol: "Neutral", boton: "Cancelar", color: "#E2EAEF" },
    { rol: "Advertencia", boton: "No enviado", color: "#FBCB8A" },
    { rol: "Error", boton: "Estado 404", color: "#BF3A0A" },
];

// Introducción a los estados de interacción.
const TEXTO_ESTADOS =
    "Este es un ejemplo del uso del color en los estados de interacción de los botones. Aunque se están usando *tokens* primitivos, en la sesión de \"Componentes\" hablaremos de sus *tokens* semánticos respectivos.";

// Estados de interacción de un botón con su color y token primitivo.
const ESTADOS_INTERACCION = [
    { estado: "Default", color: "#88E8F2", token: "{colo.cyan.400}" },
    { estado: "Hover", color: "#D96E11", token: "{colo.orange.600}" },
    { estado: "Pressed", color: "#F29422", token: "{colo.orange.500}" },
];

// Texto de "Usos no permitidos > Botones".
const TEXTO_BOTONES =
    'Los botones no pueden ser representados con otros colores de la paleta; solo están permitidos aquellos colores que se muestran en la sección "Componentes".';

// Grupos de botones permitidos y no permitidos.
const GRUPOS_BOTONES = [
    { permitido: true, colores: ["#88E8F2", "#F29422"] },
    { permitido: false, colores: ["#82A2CA", "#F29422"] },
];

// Texto de "Usos no permitidos > Solo modo oscuro".
const TEXTO_MODO_OSCURO =
    'Este sistema de diseño solo tiene la versión de modo oscuro, con fondo {color.navy.950}. No existe, y no está permitido, un "modo claro" ni la opción de cambiar el color de fondo.';

// Flecha vertical hacia abajo usada entre botones y etiquetas.
function FlechaAbajo({ className = "" }) {
    return (
        <svg viewBox="0 0 24 32" className={className} fill="none" aria-hidden="true">
            <path d="M12 0V29" stroke="currentColor" strokeWidth="2" />
            <path d="M5 22L12 29.5L19 22" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

// Botón de ejemplo con el color de fondo indicado.
function BotonEjemplo({ color, children }) {
    return (
        <span
            className="inline-flex h-[54px] items-center justify-center whitespace-nowrap px-5 font-Inter text-[18px] font-bold leading-none text-fondoweb sm:px-8"
            style={{ backgroundColor: color }}
        >
            {children}
        </span>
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

// Ilustración de una interfaz web simplificada que se usa en
// "Equilibrio y jerarquía de color" y en "Solo modo oscuro".
// Las medidas son porcentajes del área interior (882 x 653 en Figma)
// para que escale sin deformarse en cualquier tamaño.
function MockupNavegador({ variante = "oscuro", etiqueta }) {
    const esClaro = variante === "claro";

    return (
        <div
            role="img"
            aria-label={etiqueta}
            className={`relative w-full overflow-hidden ${
                esClaro ? "border border-[#071226] bg-[#F3F6F8]" : "bg-[#071226]"
            }`}
            style={{ aspectRatio: "882 / 653" }}
        >
            {/* Barra superior: indicadores de color y blanco */}
            <span className="absolute left-[2.834%] top-[3.063%] h-[3.522%] w-[11.224%] bg-[#F29422]" />
            <span className="absolute left-[48.186%] top-[3.063%] h-[3.522%] w-[5.556%] bg-white" />
            <span className="absolute left-[94.331%] top-[3.063%] h-[3.522%] w-[3.288%] bg-[#F29422]" />

            {/* Bloques principales: naranja y cian */}
            <span className="absolute left-[2.834%] top-[17.458%] h-[9.648%] w-[71.202%] bg-[#F29422]" />
            <span className="absolute left-[2.834%] top-[28.944%] h-[9.648%] w-[38.889%] bg-[#88E8F2]" />

            {/* Tres tarjetas de contenido crema */}
            <span className="absolute left-[2.834%] top-[53.905%] h-[29.403%] w-[31.179%] bg-[#FBF6EC]" />
            <span className="absolute left-[34.694%] top-[53.905%] h-[29.403%] w-[31.066%] bg-[#FBF6EC]" />
            <span className="absolute left-[66.44%] top-[53.905%] h-[29.403%] w-[31.179%] bg-[#FBF6EC]" />

            {/* Líneas blancas inferiores de cada tarjeta */}
            <span className="absolute left-[2.834%] top-[84.992%] h-[1.531%] w-[31.179%] bg-white" />
            <span className="absolute left-[34.694%] top-[84.992%] h-[1.531%] w-[31.066%] bg-white" />
            <span className="absolute left-[66.44%] top-[84.992%] h-[1.531%] w-[31.179%] bg-white" />

            {/* Botones cian inferiores */}
            <span className="absolute left-[28.005%] top-[88.514%] h-[4.288%] w-[6.009%] bg-[#88E8F2]" />
            <span className="absolute left-[59.751%] top-[88.514%] h-[4.288%] w-[6.009%] bg-[#88E8F2]" />
            <span className="absolute left-[91.61%] top-[88.514%] h-[4.288%] w-[6.009%] bg-[#88E8F2]" />
        </div>
    );
}

export default function Colores() {
    return (
        <div className="relative overflow-hidden">
            {/* Gradiente del hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[364px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[100px] lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium leading-[1.157] text-naranjo">
                    Colores
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    Tonalidades y sentimientos
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-5 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {INTRO_HERO}
                </p>

                {/* Comunicación de la paleta */}
                <h2 id="comunicacion-paleta" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[94px]">
                    Comunicación de la paleta
                </h2>

                <p className="mt-2 max-w-[1002px] whitespace-pre-line font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_COMUNICACION}
                </p>

                {/* Tabla de grupos de color con separadores celestes */}
                <div className="relative mt-10 max-w-[1002px] lg:mt-[60px]">
                    <span
                        aria-hidden="true"
                        className="absolute bottom-[-16px] left-[392px] top-[-14px] hidden w-px bg-azulbrillante lg:block"
                    />

                    {GRUPOS_COLOR.map((grupo, indice) => (
                        <div
                            key={grupo.id}
                            className={`grid grid-cols-1 items-center gap-4 py-4 lg:grid-cols-[392px_minmax(0,1fr)] lg:gap-0 lg:py-[13px] ${
                                indice < GRUPOS_COLOR.length - 1
                                    ? "border-b-2 border-azulbrillante"
                                    : ""
                            }`}
                        >
                            <span className="font-Inter text-[19px] font-normal leading-[1.6] text-white">
                                {grupo.etiqueta}
                            </span>

                            <div className="flex flex-wrap gap-[14px] lg:pl-[30px]">
                                {grupo.colores.map((muestra) => (
                                    <span
                                        key={muestra.nombre}
                                        role="img"
                                        aria-label={muestra.nombre}
                                        title={muestra.nombre}
                                        className={`block h-[80px] max-w-[115px] flex-1 basis-[64px] sm:h-[100px] lg:h-[115px] lg:w-[115px] lg:flex-none ${
                                            muestra.bordeClaro
                                                ? "border-[1.5px] border-white"
                                                : ""
                                        }`}
                                        style={{ backgroundColor: muestra.color }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Equilibrio y jerarquía de color */}
                <h2 id="equilibrio-jerarquia" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[80px]">
                    Equilibrio y jerarquía de color
                </h2>

                {/* Barra de proporción de color */}
                <div
                    role="img"
                    aria-label="Proporción de color: fondo navy dominante, bloque naranja, acento cian, blanco y líneas navy"
                    className="mt-6 grid h-[64px] w-full max-w-[1001px] gap-[6px] sm:h-[90px] sm:gap-[10px] lg:mt-[26px] lg:h-[115px] lg:gap-[12px]"
                    style={{
                        gridTemplateColumns: PROPORCION_COLOR.map(
                            (bloque) => `${bloque.ancho}fr`
                        ).join(" "),
                    }}
                >
                    {PROPORCION_COLOR.map((bloque, indice) => (
                        <span
                            key={`${bloque.nombre}-${indice}`}
                            className={`block h-full ${
                                bloque.bordeClaro ? "border-[1.5px] border-white" : ""
                            }`}
                            style={{ backgroundColor: bloque.color }}
                        />
                    ))}
                </div>

                <p className="mt-8 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white lg:mt-[40px]">
                    {TEXTO_EQUILIBRIO}
                </p>

                {/* Ilustración grande de la interfaz */}
                <div className="mt-8 max-w-[1002px] lg:mt-[40px]">
                    <div
                        className="relative w-full bg-white"
                        style={{ aspectRatio: "1002 / 730" }}
                    >
                        <div className="absolute left-[7.285%] top-[10.548%] w-[88.025%]">
                            <MockupNavegador
                                variante="oscuro"
                                etiqueta="Ejemplo de interfaz que muestra la jerarquía de color: fondo navy dominante, bloques naranja y acentos cian y blanco"
                            />
                        </div>
                    </div>
                </div>

                {/* Paletas de color */}
                <h2 id="paletas-color" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-12 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[48px]">
                    Paletas de color
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_PALETAS}
                </p>

                {/* Tabla de paletas con scroll horizontal controlado en móvil */}
                <div className="mt-8 max-w-[1002px] overflow-x-auto overflow-y-hidden lg:mt-[42px]">
                    <div className="min-w-[900px] bg-white px-6 py-6 sm:px-8 sm:py-7">
                        <table className="w-full border-separate border-spacing-x-[20px] border-spacing-y-[9px]">
                            <caption className="sr-only">
                                Paletas de color Principal, Secundaria, Navy, Slate y Neutral con
                                sus tonalidades de 0 a 1000
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col" aria-label="Tonalidad" className="w-[40px]" />
                                    {PALETAS_COLOR.map((paleta) => (
                                        <th
                                            key={paleta.nombre}
                                            scope="col"
                                            className="pb-2 text-left font-Inter text-[19px] font-normal leading-[1.6] text-black"
                                        >
                                            {paleta.nombre}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {TONOS_PALETA.map((tono) => (
                                    <tr key={tono}>
                                        <th
                                            scope="row"
                                            className="whitespace-nowrap pr-4 text-left align-middle font-Inter text-[19px] font-normal leading-[1.6] text-black"
                                        >
                                            {tono}
                                        </th>
                                        {PALETAS_COLOR.map((paleta) => {
                                            const color = paleta.tonos[tono];

                                            return (
                                                <td
                                                    key={`${paleta.nombre}-${tono}`}
                                                    className="p-0 align-middle"
                                                >
                                                    {color ? (
                                                        <span
                                                            role="img"
                                                            aria-label={`${paleta.nombre} ${tono}: ${color}`}
                                                            title={`${paleta.nombre} ${tono} · ${color}`}
                                                            className={`block h-[30px] w-full ${
                                                                color === "#FFFFFF"
                                                                    ? "border border-[#8A8A8A]"
                                                                    : ""
                                                            }`}
                                                            style={{
                                                                backgroundColor: color,
                                                            }}
                                                        />
                                                    ) : (
                                                        <span
                                                            aria-hidden="true"
                                                            className="block h-[30px] w-full"
                                                        />
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Roles de color */}
                <h2 id="roles-color" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[76px]">
                    Roles de color
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_ROLES}
                </p>

                <div className="mx-auto mt-10 grid max-w-[824px] grid-cols-1 gap-y-10 sm:grid-cols-2 lg:mt-[40px] lg:grid-cols-4 lg:gap-y-0">
                    {ROLES_COLOR.map((rol) => (
                        <div key={rol.rol} className="flex flex-col items-center">
                            <BotonEjemplo color={rol.color}>{rol.boton}</BotonEjemplo>
                            <FlechaAbajo className="mt-3 h-[31px] w-6 text-white" />
                            <span className="mt-1 font-Oswald text-[29px] font-medium leading-[1.2] text-white">
                                {rol.rol}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Estados de interacción */}
                <h2 id="estados-interaccion" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[78px]">
                    Estados de interacción
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_ESTADOS}
                </p>

                <div className="mx-auto mt-12 flex max-w-[620px] flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-6 lg:mt-[130px]">
                    {ESTADOS_INTERACCION.map((estado) => (
                        <div key={estado.estado} className="flex flex-col items-center">
                            <BotonEjemplo color={estado.color}>Escríbeme</BotonEjemplo>
                            <FlechaAbajo className="mt-[20px] h-[31px] w-6 text-white" />
                            <span className="mt-1 font-Oswald text-[29px] font-medium leading-[1.2] text-white">
                                {estado.estado}
                            </span>
                            <span className="mt-1 whitespace-nowrap font-Inter text-[19px] font-normal leading-[1.6] text-white">
                                {estado.token}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Usos no permitidos */}
                <h2 id="usos-no-permitidos-color" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[84px]">
                    Usos no permitidos
                </h2>

                <h3 className="mt-2 max-w-[1005px] font-Oswald text-[clamp(24px,2.4vw,29px)] font-medium leading-[1.2] text-letrablanca">
                    Botones
                </h3>

                <p className="mt-4 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_BOTONES}
                </p>

                <div className="mx-auto mt-10 flex max-w-[1001px] flex-col items-center gap-y-12 sm:flex-row sm:justify-center sm:gap-x-[60px] lg:mt-[52px] lg:gap-x-[154px]">
                    {GRUPOS_BOTONES.map((grupo) => (
                        <div
                            key={grupo.permitido ? "permitido" : "no-permitido"}
                            className="flex flex-col items-center"
                        >
                            <div className="flex items-center justify-center gap-3 sm:gap-5">
                                {grupo.colores.map((color, indice) => (
                                    <BotonEjemplo
                                        key={`${grupo.permitido ? "ok" : "no"}-${indice}`}
                                        color={color}
                                    >
                                        Escríbeme
                                    </BotonEjemplo>
                                ))}
                            </div>

                            {grupo.permitido ? (
                                <IconoCheck className="mt-4 h-12 w-12 sm:h-16 sm:w-16" />
                            ) : (
                                <IconoX className="mt-4 h-12 w-12 sm:h-16 sm:w-16" />
                            )}

                            <span className="sr-only">
                                {grupo.permitido
                                    ? "Colores permitidos para botones"
                                    : "Colores no permitidos para botones"}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Solo modo oscuro */}
                <h3 className="mt-12 max-w-[1005px] font-Oswald text-[clamp(24px,2.4vw,29px)] font-medium leading-[1.2] text-letrablanca lg:mt-[66px]">
                    Solo modo oscuro
                </h3>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_MODO_OSCURO}
                </p>

                <div className="mx-auto mt-4 flex max-w-[1001px] flex-col items-center gap-y-10 sm:flex-row sm:justify-center sm:gap-x-[60px] lg:mt-[14px] lg:gap-x-[123px]">
                    {/* Modo oscuro permitido */}
                    <div className="flex w-full max-w-[379px] flex-col items-center sm:w-[379px]">
                        <div
                            className="relative w-full max-w-[379px] bg-white"
                            style={{ aspectRatio: "379 / 244" }}
                        >
                            <div className="absolute left-[11.61%] top-[11.885%] w-[76.517%]">
                                <MockupNavegador
                                    variante="oscuro"
                                    etiqueta="Ejemplo permitido: interfaz en modo oscuro con fondo navy 950"
                                />
                            </div>
                        </div>
                        <IconoCheck className="mt-4 h-12 w-12 sm:h-16 sm:w-16" />
                        <span className="sr-only">Modo oscuro permitido</span>
                    </div>

                    {/* Modo claro no permitido */}
                    <div className="flex w-full max-w-[379px] flex-col items-center sm:w-[379px]">
                        <div
                            className="relative w-full max-w-[379px] bg-white"
                            style={{ aspectRatio: "379 / 244" }}
                        >
                            <div className="absolute left-[11.61%] top-[11.885%] w-[76.517%]">
                                <MockupNavegador
                                    variante="claro"
                                    etiqueta="Ejemplo no permitido: interfaz en modo claro"
                                />
                            </div>
                        </div>
                        <IconoX className="mt-4 h-12 w-12 sm:h-16 sm:w-16" />
                        <span className="sr-only">Modo claro no permitido</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
