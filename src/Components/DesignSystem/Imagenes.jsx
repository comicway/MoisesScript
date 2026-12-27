// Sección "Imágenes" del sistema SIX-Script.
// Contenido extraído del nodo de Figma 3696 (página "Imagenes", frame 3708).

// Textos del hero.
const INTRO_HERO =
    "Nuestro sistema solo usa imágenes bajo dos contextos: blogs y proyectos.";

const TEXTO_PARA_BLOGS =
    "Las imágenes de los artículos poseen tres funciones: portada en la grilla del home, portada en la grilla de la sección blog y contenido complementario para los artículos.";

const TEXTO_PARA_PROYECTOS =
    "Mantienen las mismas medidas para los blogs, pero para los contenidos dentro de los proyectos las imágenes deben tener un ancho de 882; la altura se adapta a la necesidad.";

const TEXTO_FILTROS =
    "Para tener un tono uniforme en las imágenes del producto digital, se deben aplicar estos filtros personalizados:";

const TEXTO_BORDES_REDONDOS =
    "El único elemento que tiene bordes redondeados son las imágenes; este es de 20px.";

// Encabezados de las subsecciones.
const TITULO_PARA_BLOGS = "Para blogs";
const TITULO_PARA_PROYECTOS = "Para proyectos";
const TITULO_PERSONALIZACION = "Personalización";
const TITULO_BORDES_REDONDOS = "Bordes redondeados, geometría";
const TITULO_USOS_NO = "Usos no permitidos";

// Tabla "Para blogs": medidas de imágenes según su uso.
const FILAS_BLOGS = [
    { etiqueta: "Grilla en home", valor: "766 x 525" },
    { etiqueta: "Grilla sesión blog", valor: "489 x 336" },
    { etiqueta: "Artículos", valor: "882 x 476" },
];

// Tabla "Personalización": valores de los filtros.
const FILAS_FILTROS = [
    { etiqueta: "Exposición", valor: "0,10" },
    { etiqueta: "Contraste", valor: "0,10" },
    { etiqueta: "Saturación", valor: "0,21" },
    { etiqueta: "Temperatura", valor: "0,13" },
    { etiqueta: "Tinte", valor: "0,00" },
    { etiqueta: "Luces", valor: "0,00" },
    { etiqueta: "Sombras", valor: "0,14" },
];

// Textos de "Usos no permitidos".
const TEXTO_NO_PROPORCION = "Alterar las proporciones y dimensiones de la imagen.";
const TEXTO_NO_FILTROS = "No está permitido cambiar los valores de los filtros.";

// Icono x de "Usos no permitidos" (vector 3820/3819 de Figma).
function IconoX({ className = "" }) {
    return (
        <span className={`flex h-[57.33px] w-[57.33px] shrink-0 items-center justify-center ${className}`}>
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

// Tabla de datos con línea vertical central y líneas horizontales por fila.
// En escritorio replica las posiciones exactas de Figma; en pantallas
// menores usa una versión fluida equivalente.
function TablaDatos({ filas, tipo }) {
    const esBlogs = tipo === "blogs";

    // Posiciones exactas (px) tomadas del frame 3708 de Figma.
    const contenidoEscritorio = esBlogs
        ? {
              alto: 455,
              filas: [
                  { top: 57, etiqueta: filas[0].etiqueta, valor: filas[0].valor },
                  { top: 199, etiqueta: filas[1].etiqueta, valor: filas[1].valor },
                  { top: 341, etiqueta: filas[2].etiqueta, valor: filas[2].valor },
              ],
              lineas: [141.5, 283.5],
          }
        : {
              alto: 689,
              filas: [
                  { top: 37, etiqueta: filas[0].etiqueta, valor: filas[0].valor },
                  { top: 121, etiqueta: filas[1].etiqueta, valor: filas[1].valor },
                  { top: 209, etiqueta: filas[2].etiqueta, valor: filas[2].valor },
                  { top: 298, etiqueta: filas[3].etiqueta, valor: filas[3].valor },
                  { top: 384, etiqueta: filas[4].etiqueta, valor: filas[4].valor },
                  { top: 470, etiqueta: filas[5].etiqueta, valor: filas[5].valor },
                  { top: 563, etiqueta: filas[6].etiqueta, valor: filas[6].valor },
              ],
              lineas: [91.5, 179.5, 264.5, 353.5, 439.5, 525.5, 618.5],
          };

    return (
        <>
            {/* Escritorio: posiciones exactas de Figma */}
            <div
                className={`relative hidden w-[555px] min-[1200px]:ml-[235px] min-[1200px]:block ${
                    esBlogs ? "min-[1200px]:mt-[76px]" : "min-[1200px]:mt-[81px]"
                }`}
                style={{ height: `${contenidoEscritorio.alto}px` }}
            >
                <span
                    aria-hidden="true"
                    className="absolute left-[220px] w-[2px] bg-azulbrillante/75"
                    style={{
                        top: "-1.5px",
                        height: `${contenidoEscritorio.alto}px`,
                    }}
                />

                {contenidoEscritorio.filas.map((fila) => (
                    <div
                        key={fila.etiqueta}
                        className="absolute inset-x-0 grid grid-cols-[281px_1fr] font-Inter text-[19px] font-normal leading-[1.6] text-white"
                        style={{ top: `${fila.top}px` }}
                    >
                        <span>{fila.etiqueta}</span>
                        <span>{fila.valor}</span>
                    </div>
                ))}

                {contenidoEscritorio.lineas.map((top) => (
                    <span
                        key={top}
                        aria-hidden="true"
                        className="absolute left-0 h-[2px] w-[555px] bg-azulbrillante"
                        style={{ top: `${top}px` }}
                    />
                ))}
            </div>

            {/* Móvil y tablet: versión fluida */}
            <div className="mt-6 w-full max-w-[555px] min-[1200px]:hidden">
                <div className="relative">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-azulbrillante"
                    />
                    {filas.map((fila, indice) => (
                        <div key={fila.etiqueta}>
                            <div
                                className={`grid grid-cols-2 font-Inter text-[19px] font-normal leading-[1.6] text-white ${
                                    indice === 0 ? "pt-4" : "pt-4"
                                }`}
                            >
                                <span>{fila.etiqueta}</span>
                                <span>{fila.valor}</span>
                            </div>
                            {!(esBlogs && indice === filas.length - 1) ? (
                                <span
                                    aria-hidden="true"
                                    className="mt-4 block h-[2px] w-full bg-azulbrillante"
                                />
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default function Imagenes() {
    return (
        <div className="relative overflow-hidden">
            {/* Gradiente del hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[315px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[126px] lg:pl-[37px] lg:pr-[39px] lg:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium leading-[1.157] text-naranjo">
                    Imágenes
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    Para blogs y proyectos
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-5 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {INTRO_HERO}
                </p>

                {/* Sección "Para blogs" */}
                <h2 id="para-blogs" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px] min-[1200px]:mt-[84px]">
                    {TITULO_PARA_BLOGS}
                </h2>

                <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {TEXTO_PARA_BLOGS}
                </p>

                <TablaDatos filas={FILAS_BLOGS} tipo="blogs" />

                {/* Sección "Para proyectos" */}
                <h2 id="para-proyectos" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px] min-[1200px]:mt-[36px]">
                    {TITULO_PARA_PROYECTOS}
                </h2>

                <p className="relative mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1200px]:-top-px">
                    {TEXTO_PARA_PROYECTOS}
                </p>

                {/* Sección "Personalización" */}
                <h2 id="personalizacion" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px] min-[1200px]:mt-[55px]">
                    {TITULO_PERSONALIZACION}
                </h2>

                <p className="relative mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1200px]:-top-px">
                    {TEXTO_FILTROS}
                </p>

                <TablaDatos filas={FILAS_FILTROS} tipo="filtros" />

                {/* Sección "Bordes redondeados, geometría" */}
                <h2 id="bordes-redondeados" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px] min-[1200px]:mt-[63px]">
                    {TITULO_BORDES_REDONDOS}
                </h2>

                <p className="relative mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1200px]:top-[2px]">
                    {TEXTO_BORDES_REDONDOS}
                </p>

                {/* Sección "Usos no permitidos" */}
                <h2 id="usos-no-permitidos-imagenes" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-16 max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px] min-[1200px]:mt-[123px]">
                    {TITULO_USOS_NO}
                </h2>

                <div className="mt-2 grid max-w-[1001px] gap-2 font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1024px]:grid-cols-2 min-[1024px]:gap-6">
                    <p>{TEXTO_NO_PROPORCION}</p>
                    <p>{TEXTO_NO_FILTROS}</p>
                </div>

                <div className="mt-6 flex flex-col items-center gap-10 min-[1200px]:mt-[17px] min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:justify-start min-[1200px]:gap-[164px] min-[1200px]:pl-[122px]">
                    <div className="flex w-full max-w-[225px] flex-col items-center min-[1200px]:items-start">
                        <img
                            src="/asset/img/designsystem-usos-no-permitidos-pequena.png"
                            alt="Imagen de ejemplo recortada en formato vertical, mostrando un escritorio con un monitor."
                            width={225}
                            height={336}
                            className="block h-auto w-full rounded-[20px]"
                        />
                        <IconoX className="mt-[24px] min-[1200px]:ml-[95px]" />
                    </div>

                    <div className="flex w-full max-w-[490px] flex-col items-center min-[1200px]:mt-[7px] min-[1200px]:items-start">
                        <img
                            src="/asset/img/designsystem-usos-no-permitidos-grande.png"
                            alt="Imagen de ejemplo en formato horizontal, mostrando un escritorio con un monitor."
                            width={490}
                            height={336}
                            className="block h-auto w-full rounded-[20px]"
                        />
                        <IconoX className="mt-[17px] min-[1200px]:ml-[216px]" />
                    </div>
                </div>
            </section>
        </div>
    );
}
