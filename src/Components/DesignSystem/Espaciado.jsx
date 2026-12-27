// Sección "Espaciado" del sistema SIX-Script.
// Contenido extraído del nodo de Figma 3289 (página "Espaciado", frame 3413).

// Textos del hero.
const INTRO_HERO =
    "El estilo gráfico de este sistema se ve fuertemente representado por el espacio existente entre cada uno de sus elementos, logrando transmitir un estilo único y muy ligado a la marca. Es indispensable respetar cada espaciado para mantener, de esta forma, la coherencia visual.";

const PARRAFO_ESCALADO =
    "Al crear nuevos componentes, se deben tomar como base los átomos y moléculas presentados en este sistema de diseño. No está permitida la creación de nuevos espaciados fuera del listado presente.";

const PARRAFO2 =
    "Estos son varios ejemplos de cómo se usa este espaciado \"libre\" en la construcción de componentes, como moléculas y átomos.";

const PARRAFO3 =
    "No está permitido alterar el espaciado de ninguno de los componentes.";

// Títulos de sección.
const TITULO_ESCALADO = "Escalado libre, pero representativo";
const TITULO_USEDEN = "Uso en componentes";
const TITULO_NOUSE = "Uso no permitido";

// Escala de espaciados, en dos filas (como en Figma).
const ESCALA_FILA_1 = [140, 125, 117, 111, 96, 80, 72, 65, 55];
const ESCALA_FILA_2 = [50, 44, 40, 35, 32, 28, 20, 16, 12];

// Marcadores del ejemplo "alana". Las posiciones (top y right) reproducen
// la anotación de Figma respecto al bloque de imagen en escritorio.
const MARCADORES_ALANA = [
    { texto: "20 margin", valor: 20, top: -21, right: 14 },
    { texto: "44 margin", valor: 40, top: 368, right: 3 },
    { texto: "28 padding", valor: 28, top: 437, right: 6 },
    { texto: "12 margin", valor: 12, top: 469, right: 22 },
];

// Marcadores de la tarjeta de contacto.
const MARCADORES_CONTACTO = [
    { texto: "44 padding", valor: 44 },
    { texto: "18 padding", valor: 18 },
    { texto: "32 padding", valor: 32, invertido: true },
];

// Herramientas de la tarjeta de lista (primera línea en Inter Bold y
// el resto en Oswald Regular, como en Figma).
const HERRAMIENTAS = [
    "Optimal Workshop",
    "Figma",
    "Maze",
    "Design Systems",
    "Lean UX",
    "User Journey Map",
    "Card Sorting",
    "Agile",
    "Design Thinking",
];

// Flecha de "Ver proyecto" (exportada del vector 3521 de Figma).
function FlechaProyecto() {
    return (
        <span className="flex h-6 w-6 items-center justify-center">
            <svg viewBox="0 0 16.481 16.481" className="h-[16.48px] w-[16.48px]" aria-hidden="true">
                <path
                    d="M4.481 0L15.731 0C15.93 0 16.121 0.079 16.262 0.22C16.402 0.36 16.481 0.551 16.481 0.75L16.481 12C16.481 12.199 16.402 12.39 16.262 12.53C16.121 12.671 15.93 12.75 15.731 12.75C15.532 12.75 15.342 12.671 15.201 12.53C15.06 12.39 14.981 12.199 14.981 12L14.981 2.56L1.261 16.28C1.119 16.412 0.931 16.485 0.737 16.481C0.542 16.478 0.357 16.399 0.22 16.262C0.082 16.124 0.004 15.939 0 15.745C-0.003 15.55 0.069 15.362 0.201 15.22L13.921 1.5L4.481 1.5C4.282 1.5 4.092 1.421 3.951 1.28C3.81 1.14 3.731 0.949 3.731 0.75C3.731 0.551 3.81 0.36 3.951 0.22C4.092 0.079 4.282 0 4.481 0Z"
                    fill="#88E8F2"
                    fillRule="evenodd"
                />
            </svg>
        </span>
    );
}

// Enlace de ejemplo "Ver proyecto".
function VerProyecto() {
    return (
        <span className="inline-flex items-center gap-[10px] font-Inter text-[20px] font-medium leading-none text-azulbrillante">
            <span>Ver proyecto</span>
            <FlechaProyecto />
        </span>
    );
}

// Icono x de "Uso no permitido" (exportado del vector 3546 de Figma).
function IconoX({ className = "" }) {
    return (
        <span className={`flex h-16 w-16 shrink-0 items-center justify-center ${className}`}>
            <svg viewBox="0 0 57.333 57.333" className="h-[57.33px] w-[57.33px]" aria-hidden="true">
                <path
                    d="M28.667 0C12.835 0 0 12.835 0 28.667C0 44.499 12.835 57.333 28.667 57.333C44.499 57.333 57.333 44.499 57.333 28.667C57.333 12.835 44.499 0 28.667 0ZM22.538 19.71C21.757 18.929 20.49 18.929 19.709 19.71C18.928 20.491 18.928 21.757 19.709 22.538L25.838 28.667L19.709 34.795C18.928 35.576 18.928 36.842 19.709 37.623C20.49 38.405 21.757 38.405 22.538 37.623L28.666 31.495L34.794 37.623C35.575 38.405 36.842 38.405 37.623 37.623C38.404 36.842 38.404 35.576 37.623 34.795L31.494 28.667L37.623 22.538C38.404 21.757 38.404 20.491 37.623 19.71C36.842 18.929 35.575 18.929 34.794 19.71L28.666 25.838L22.538 19.71Z"
                    fill="#BF3A0A"
                    fillRule="evenodd"
                />
            </svg>
        </span>
    );
}

// Marcador individual: cuadrado naranjo + etiqueta (o invertido).
function Marcador({ texto, valor, invertido = false }) {
    const cuadrado = (
        <span className="block shrink-0 bg-naranjo" style={{ width: `${valor}px`, height: `${valor}px` }} />
    );
    const etiqueta = (
        <span className="whitespace-nowrap font-Inter text-[15px] font-medium leading-[23px] text-white">
            {texto}
        </span>
    );

    return (
        <span className="inline-flex items-center gap-3">
            {invertido ? (
                <>
                    {cuadrado}
                    {etiqueta}
                </>
            ) : (
                <>
                    {etiqueta}
                    {cuadrado}
                </>
            )}
        </span>
    );
}

// Fila de la escala de espaciados: cuadrados alineados por la base.
function FilaEscala({ valores, altura }) {
    return (
        <div className="flex items-end justify-center gap-4">
            {valores.map((valor) => (
                <div key={valor} className="flex flex-col items-center">
                    <div className="flex items-end justify-center" style={{ height: `${altura}px` }}>
                        <span
                            className="block bg-naranjo"
                            style={{ width: `${valor}px`, height: `${valor}px` }}
                        />
                    </div>
                    <span className="mt-[36px] font-Inter text-[15px] font-medium leading-[23px] text-white">
                        {valor}
                    </span>
                </div>
            ))}
        </div>
    );
}

// Bloque "alana": imagen, título, línea, "Frontend" y "Ver proyecto".
// variant: "componentes" (uso permitido) o "no-permitido".
function BloqueAlana({ variant = "componentes" }) {
    const permitido = variant === "componentes";

    return (
        <div className="w-full max-w-[550px]">
            <img
                src="/asset/img/espaciado-alana.png"
                alt="Fotografía de una mano escultórica apoyada sobre una superficie clara, usada como ejemplo del proyecto Alana."
                width={550}
                height={368}
                className="block h-auto w-full rounded-[20px]"
            />
            <h3
                className={`${
                    permitido ? "mt-[38px]" : "mt-[65px]"
                } font-Oswald text-[27px] font-bold leading-[140%] text-white`}
            >
                Diseñador UI - Comware Digital
            </h3>
            <div className={`${permitido ? "mt-[22px]" : "mt-[65px]"} h-[2px] w-full bg-azulbrillante`} />
            <div className={`${permitido ? "mt-[9px]" : "mt-[18px]"} flex items-center justify-between gap-4`}>
                <span className="font-Oswald text-[18px] font-semibold leading-[115.7%] text-azulbrillante">
                    Frontend
                </span>
                <VerProyecto />
            </div>
        </div>
    );
}

// Ejemplo "alana" con sus anotaciones de espaciado.
function EjemploAlana() {
    return (
        <div className="flex flex-col items-center gap-6 min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:justify-start min-[1200px]:gap-0 min-[1200px]:pl-[126px]">
            {/* Marcadores en pantallas menores a 1200px */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 min-[1200px]:hidden">
                {MARCADORES_ALANA.map((m) => (
                    <Marcador key={m.texto} texto={m.texto} valor={m.valor} />
                ))}
            </div>

            {/* Anotaciones en escritorio, ancladas al borde izquierdo de la imagen */}
            <div
                aria-hidden="true"
                className="relative hidden w-[125px] shrink-0 self-stretch min-[1200px]:block"
            >
                {MARCADORES_ALANA.map((m) => (
                    <span key={m.texto} className="absolute" style={{ top: `${m.top}px`, right: `${m.right}px` }}>
                        <Marcador texto={m.texto} valor={m.valor} />
                    </span>
                ))}
            </div>

            <BloqueAlana variant="componentes" />
        </div>
    );
}

// Tarjeta de contacto con botón "Escríbeme" y sus anotaciones.
function EjemploContacto() {
    return (
        <div className="w-full max-w-[329px] min-[1366px]:w-[479px] min-[1366px]:max-w-none min-[1366px]:shrink-0 min-[1366px]:pl-[150px] min-[1366px]:pt-[5px]">
            <div className="relative w-full min-[1366px]:w-[329px]">
                {/* Marcadores en pantallas menores a 1366px */}
                <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 min-[1366px]:hidden">
                    {MARCADORES_CONTACTO.map((m) => (
                        <Marcador key={m.texto} texto={m.texto} valor={m.valor} invertido={m.invertido} />
                    ))}
                </div>

                {/* Anotaciones en escritorio */}
                <div aria-hidden="true" className="hidden min-[1366px]:block">
                    <span className="absolute -left-[150px] top-0">
                        <Marcador texto="44 padding" valor={44} />
                    </span>
                    <span className="absolute -left-[118px] top-[291px]">
                        <Marcador texto="18 padding" valor={18} />
                    </span>
                    <span className="absolute left-[126px] top-[251px]">
                        <Marcador texto="32 padding" valor={32} invertido />
                    </span>
                </div>

                {/* Tarjeta */}
                <div className="flex min-h-[216px] w-full items-center justify-center border-b-4 border-azulbrillante bg-[#566E7E] px-[44px] py-[28px]">
                    <p className="whitespace-pre-line font-Inter text-[20px] font-light leading-[153%] text-letrablanca">
                        <span className="font-bold">Moisés Contreras</span>
                        {"\n+56 9 77 65 80 72\nmoiselias7@gmail.com\ngithub.com/comicway\nSantiago Centro"}
                    </p>
                </div>

                {/* Botón de ejemplo */}
                <span className="mt-[79px] flex h-[54px] w-[158px] items-center justify-center bg-azulbrillante font-Inter text-[18px] font-bold leading-none text-fondoweb">
                    Escríbeme
                </span>
            </div>
        </div>
    );
}

// Tarjeta de herramientas. En "Uso no permitido" el texto se desplaza
// a la derecha tal como aparece en el diseño de Figma.
function TarjetaLista({ alineacion = "centro" }) {
    const alDerecha = alineacion === "derecha";

    return (
        <div
            className={`flex h-[530px] w-full items-center border-2 border-azulbrillante bg-[#566E7E] ${
                alDerecha ? "justify-end pr-[14px]" : "justify-center px-11"
            }`}
        >
            <div className="w-[203px] max-w-full">
                <p className="font-Inter text-[20px] font-bold leading-[153%] text-white">Diseño UX / UI</p>
                <div className="font-Oswald text-[23px] font-normal leading-[185%] text-white">
                    {HERRAMIENTAS.map((herramienta) => (
                        <span key={herramienta} className="block">
                            {herramienta}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Espaciado() {
    return (
        <div className="relative overflow-hidden">
            {/* Gradiente del hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[364px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[58px] lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium leading-[1.157] text-naranjo">
                    Espaciado
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    Pieza de la marca
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-5 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {INTRO_HERO}
                </p>

                {/* Escalado libre, pero representativo */}
                <h2 id="escalado-libre" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[87px]">
                    {TITULO_ESCALADO}
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {PARRAFO_ESCALADO}
                </p>

                {/* Escala de cuadrados en dos filas */}
                <div className="mt-10 flex flex-col gap-8 lg:mt-[92px] lg:gap-[83px]">
                    <FilaEscala valores={ESCALA_FILA_1} altura={140} />
                    <FilaEscala valores={ESCALA_FILA_2} altura={50} />
                </div>

                {/* Uso en componentes */}
                <h2 id="uso-en-componentes" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[84px]">
                    {TITULO_USEDEN}
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {PARRAFO2}
                </p>

                {/* Ejemplo de imagen con anotaciones */}
                <div className="mt-10 max-w-[1001px] lg:mt-[97px]">
                    <EjemploAlana />
                </div>

                {/* Ejemplos de tarjetas */}
                <div className="mt-12 flex flex-col items-center gap-12 lg:mt-[133px] min-[1366px]:flex-row min-[1366px]:items-start min-[1366px]:justify-start min-[1366px]:gap-[103px] min-[1366px]:pl-[26px]">
                    <EjemploContacto />
                    <div className="w-full max-w-[329px] min-[1366px]:shrink-0">
                        <TarjetaLista alineacion="centro" />
                    </div>
                </div>

                {/* Uso no permitido */}
                <h2 id="usos-no-permitidos-espaciado" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca lg:mt-[125px]">
                    {TITULO_NOUSE}
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {PARRAFO3}
                </p>

                <div className="mt-10 flex flex-col items-center gap-12 lg:mt-[64px] min-[1366px]:flex-row min-[1366px]:items-start min-[1366px]:justify-start min-[1366px]:gap-[114px] min-[1366px]:pl-[7px]">
                    <div className="flex w-full max-w-[550px] flex-col items-center">
                        <BloqueAlana variant="no-permitido" />
                        <IconoX className="mt-[41px]" />
                    </div>
                    <div className="flex w-full max-w-[329px] flex-col items-center min-[1366px]:mt-[10px] min-[1366px]:shrink-0">
                        <TarjetaLista alineacion="derecha" />
                        <IconoX className="mt-[81px]" />
                    </div>
                </div>
            </section>
        </div>
    );
}
