"use client";

import { useEffect } from "react";

// Sección "Accesibilidad" del sistema SIX-Script.
// Estructura extraída del nodo de FigCraft 4688 (página "Accesibilidad", frame 4689).
// Los textos reemplazan las "X" del diseño siguiendo el Tono y Voz del sistema.

const SECCIONES = [
    { etiqueta: "Lectura", id: "lectura" },
    { etiqueta: "Mensajes", id: "mensajes" },
];

const SUBTITULO_HERO = "Diseñar para todas las personas";

const INTRO_HERO =
    "En SIX-Script la accesibilidad forma parte de cada decisión de diseño: colores, tipografías y componentes se eligen para que cualquier persona pueda leer y usar el producto.";

const DESCRIPCION_LECTURA =
    "La legibilidad define cuánto esfuerzo exige leer un texto. Por eso mantenemos un contraste alto entre texto y fondo, un tamaño mínimo de 19 px en párrafos y una altura de línea de 1,6: así la lectura es cómoda en cualquier pantalla y para cualquier persona.";

const DESCRIPCION_MENSAJES =
    "Los mensajes del sistema orientan a la persona en cada paso. Los escribimos en lenguaje claro, con una sola idea por mensaje, sin depender solo del color y siempre junto a la acción que los origina. Así cualquiera sabe qué ocurrió y cómo continuar.";

// Icono de validación (✓) extraído del vector 4762 de FigCraft.
function IconoCheck({ className = "h-[64px] w-[64px]" }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <g clipPath="url(#check-circle-clip)">
                <path
                    transform="translate(18.667 22.667)"
                    d="M0 10.667L8 18.667L26.667 0"
                    fill="none"
                    stroke="#1F9AAE"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    transform="translate(5.333 5.333)"
                    d="M26.667 53.333C41.394 53.333 53.333 41.394 53.333 26.667C53.333 11.939 41.394 0 26.667 0C11.939 0 0 11.939 0 26.667C0 41.394 11.939 53.333 26.667 53.333Z"
                    fill="none"
                    stroke="#1F9AAE"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <defs>
                <clipPath id="check-circle-clip">
                    <path d="M0 0L64 0L64 64L0 64Z" />
                </clipPath>
            </defs>
        </svg>
    );
}

// Icono de advertencia (✖) extraído del vector 4754 de FigCraft.
function IconoX({ className = "h-[64px] w-[64px]" }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <path
                transform="translate(3.333 3.333)"
                d="M28.667 0C12.835 0 0 12.835 0 28.667C0 44.499 12.835 57.333 28.667 57.333C44.499 57.333 57.333 44.499 57.333 28.667C57.333 12.835 44.499 0 28.667 0ZM22.538 19.71C21.757 18.929 20.49 18.929 19.709 19.71C18.928 20.491 18.928 21.757 19.709 22.538L25.838 28.667L19.709 34.795C18.928 35.576 18.928 36.842 19.709 37.623C20.49 38.405 21.757 38.405 22.538 37.623L28.666 31.495L34.794 37.623C35.575 38.405 36.842 38.405 37.623 37.623C38.404 36.842 38.404 35.576 37.623 34.795L31.494 28.667L37.623 22.538C38.404 21.757 38.404 20.491 37.623 19.71C36.842 18.929 35.575 18.929 34.794 19.71L28.666 25.838L22.538 19.71Z"
                fill="#BF3A0A"
                fillRule="evenodd"
            />
        </svg>
    );
}

// Tarjeta con la lista de habilidades: ejemplo de contraste de texto.
// El texto usa los estilos del nodo 4775: primera línea en Oswald Medium 36
// y el resto en Oswald Regular 23 con interlineado de 185%.
function ListaHabilidades({ color }) {
    return (
        <div className="flex w-full max-w-[329px] items-start border-2 border-azulbrillante bg-[linear-gradient(180deg,rgba(69,97,115,0)_0%,rgba(69,97,115,0.31)_100%)] px-6 py-8 min-[1200px]:h-[530px] min-[1200px]:px-[63px] min-[1200px]:py-[54px]">
            <p className="font-Oswald" style={{ color }}>
                <span className="block whitespace-nowrap text-[30px] font-medium leading-[1.08] min-[1200px]:text-[36px]">
                    Diseño UX / UI
                </span>
                <span className="block text-[19px] font-normal leading-[1.85] min-[1200px]:text-[23px]">
                    Optimal Workshop
                    <br />
                    Figma
                    <br />
                    Maze
                    <br />
                    Design Systems
                    <br />
                    Lean UX
                    <br />
                    User Journey Map
                    <br />
                    Card Sorting
                    <br />
                    Agile
                    <br />
                    Design Thinking
                </span>
            </p>
        </div>
    );
}

// Botón "Ver todos": ejemplo de contraste en bordes y texto.
function BotonVerTodos({ color }) {
    return (
        <span
            className="flex h-[38px] w-[114px] items-center justify-center border-2 font-Inter text-[15px] font-bold leading-[18px]"
            style={{ borderColor: color, color }}
        >
            Ver todos
        </span>
    );
}

// Barra de créditos: ejemplo de contraste de texto secundario sobre negro.
function BarraCredito({ colorTexto, colorNombre }) {
    return (
        <div className="flex h-[89px] w-full max-w-[322px] items-center bg-black px-6 min-[1200px]:px-[41px]">
            <p className="font-Inter text-[14px] font-normal leading-[1.21]">
                <span style={{ color: colorTexto }}>Diseñado y desarrollado por </span>
                <span className="font-bold" style={{ color: colorNombre }}>
                    Moisés
                </span>
            </p>
        </div>
    );
}

// Bloque "HOME CV": ejemplo de contraste de texto grande sobre naranjo.
function BloqueHomeCv({ color }) {
    return (
        <div className="flex h-[116px] w-full max-w-[244px] items-center bg-[#D96E11] pl-[23px]">
            <span
                className="font-Oswald text-[36px] font-medium leading-[1.4] min-[1200px]:text-[55.53px]"
                style={{ color }}
            >
                HOME CV
            </span>
        </div>
    );
}

// Columna de una comparación: ejemplo, icono de validación y explicación.
function Opcion({ correcta, motivo, children }) {
    return (
        <div className="flex min-w-0 flex-col items-center">
            <div className="flex w-full justify-center">{children}</div>

            {correcta ? (
                <IconoCheck className="mt-7 h-[64px] w-[64px] shrink-0" />
            ) : (
                <IconoX className="mt-7 h-[64px] w-[64px] shrink-0" />
            )}

            <p className="mt-3 max-w-[329px] text-center">
                <span
                    className={`block font-Inter text-[16px] font-bold leading-[1.3] ${
                        correcta ? "text-azulbrillante" : "text-naranjo"
                    }`}
                >
                    {correcta ? "Correcto" : "Incorrecto"}
                </span>
                <span className="mt-1 block font-Inter text-[15px] font-normal leading-[1.5] text-letrablanca">
                    {motivo}
                </span>
            </p>
        </div>
    );
}

// Fila de comparación "Correcto" vs "Incorrecto".
// En escritorio replica las dos columnas de 329 px del frame 4689.
function FilaComparacion({ className = "", children }) {
    return (
        <div
            className={`grid grid-cols-1 gap-x-6 gap-y-10 min-[640px]:grid-cols-2 min-[1200px]:ml-[107px] min-[1200px]:grid-cols-[329px_329px] min-[1200px]:gap-x-[77px] min-[1200px]:gap-y-0 ${className}`}
        >
            {children}
        </div>
    );
}

export default function Accesibilidad() {
    // Si la página se abre con un ancla en la URL, hace scroll hasta la sección
    // una vez montado el contenido y la reajusta al cargar fuentes e imágenes.
    useEffect(() => {
        const hash = window.location.hash.replace("#", "");
        if (!hash) return undefined;

        const destino = document.getElementById(hash);
        if (!destino) return undefined;

        const irAlDestino = () => {
            if (document.getElementById(hash)) {
                destino.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        };

        const temporizador = window.setTimeout(irAlDestino, 150);
        const alCargar = () => window.setTimeout(irAlDestino, 80);

        if (document.readyState === "complete") {
            document.fonts?.ready.then(alCargar);
        } else {
            window.addEventListener("load", alCargar, { once: true });
        }

        return () => {
            window.clearTimeout(temporizador);
            window.removeEventListener("load", alCargar);
        };
    }, []);

    const irASeccion = (evento, id) => {
        evento.preventDefault();
        const destino = document.getElementById(id);
        if (!destino) return;

        destino.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
    };

    return (
        <div className="relative overflow-x-clip">
            {/* Gradiente del hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[315px] bg-[linear-gradient(60.7deg,rgba(69,97,115,0.6)_1.4%,rgba(69,97,115,0)_100%)]"
            />

            {/* Submenú de anclas para móvil y tablet (el sidebar está oculto) */}
            <nav
                aria-label="Secciones de accesibilidad"
                className="sticky top-0 z-30 flex gap-2 overflow-x-auto border-b border-azulbrillante/40 bg-fondoweb/95 px-4 py-3 backdrop-blur min-[1200px]:hidden"
            >
                {SECCIONES.map((seccion) => (
                    <a
                        key={seccion.id}
                        href={`#${seccion.id}`}
                        onClick={(evento) => irASeccion(evento, seccion.id)}
                        className="shrink-0 rounded-full border border-azulbrillante px-4 py-1.5 font-Inter text-[14px] font-medium leading-none text-azulbrillante transition-colors hover:bg-azulbrillante hover:text-fondoweb"
                    >
                        {seccion.etiqueta}
                    </a>
                ))}
            </nav>

            {/* Hero */}
            <header className="relative px-6 pb-8 pt-10 sm:px-10 min-[1200px]:min-h-[315px] min-[1200px]:px-0 min-[1200px]:pb-0 min-[1200px]:pl-[38px] min-[1200px]:pr-[25px] min-[1200px]:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.88vw,94px)] font-medium leading-[1.157] text-naranjo">
                    Accesibilidad
                </h1>

                <p className="mt-[4px] font-Oswald text-[clamp(28px,3.43vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    {SUBTITULO_HERO}
                </p>

                <div className="mt-[8px] h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-[20px] max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {INTRO_HERO}
                </p>
            </header>

            <div className="px-6 pb-24 sm:px-10 min-[1200px]:px-0 min-[1200px]:pb-[126px] min-[1200px]:pl-[38px] min-[1200px]:pr-[25px]">
                <div className="max-w-[1007px]">
                    {/* ------------------------------ Lectura ------------------------------ */}
                    <section id="lectura" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0">
                        <h2 className="max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px] min-[1200px]:mt-[61px]">
                            Lectura
                        </h2>

                        <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                            {DESCRIPCION_LECTURA}
                        </p>

                        {/* Contraste de texto sobre fondo con gradiente */}
                        <FilaComparacion className="mt-8 min-[1200px]:mb-[91px]">
                            <Opcion
                                correcta
                                motivo="Blanco sobre el fondo atenuado: más de 13:1 (AAA)."
                            >
                                <ListaHabilidades color="#FFFFFF" />
                            </Opcion>
                            <Opcion
                                correcta={false}
                                motivo="Gris azulado sobre el mismo fondo: menos de 2:1."
                            >
                                <ListaHabilidades color="#384F5F" />
                            </Opcion>
                        </FilaComparacion>

                        {/* Contraste de borde y texto en botón */}
                        <FilaComparacion className="mt-12 min-[1200px]:mt-0 min-[1200px]:mb-[48px]">
                            <Opcion
                                correcta
                                motivo="Cian sobre el fondo oscuro: 13:1 (AAA)."
                            >
                                <BotonVerTodos color="#88E8F2" />
                            </Opcion>
                            <Opcion
                                correcta={false}
                                motivo="Gris sobre el fondo oscuro: 2,5:1; no cumple AA."
                            >
                                <BotonVerTodos color="#555555" />
                            </Opcion>
                        </FilaComparacion>

                        {/* Contraste de texto secundario sobre negro */}
                        <FilaComparacion className="mt-12 min-[1200px]:mt-0 min-[1200px]:mb-[48px]">
                            <Opcion
                                correcta
                                motivo="Texto claro y naranjo sobre negro: contraste suficiente."
                            >
                                <BarraCredito colorTexto="#F4F4F4" colorNombre="#F29422" />
                            </Opcion>
                            <Opcion
                                correcta={false}
                                motivo="Texto oscuro sobre negro: contraste insuficiente."
                            >
                                <BarraCredito colorTexto="#0B3039" colorNombre="#320900" />
                            </Opcion>
                        </FilaComparacion>

                        {/* Contraste de texto grande sobre naranjo */}
                        <FilaComparacion className="mt-12 min-[1200px]:mt-0 min-[1200px]:mb-[80px]">
                            <Opcion
                                correcta
                                motivo="Texto claro sobre naranjo: 3,1:1; cumple AA en texto grande."
                            >
                                <BloqueHomeCv color="#F4F4F4" />
                            </Opcion>
                            <Opcion
                                correcta={false}
                                motivo="Cian sobre naranjo: 2,4:1; no cumple para texto grande."
                            >
                                <BloqueHomeCv color="#88E8F2" />
                            </Opcion>
                        </FilaComparacion>
                    </section>

                    {/* ----------------------------- Mensajes ----------------------------- */}
                    <section id="mensajes" className="mt-16 scroll-mt-[72px] min-[1200px]:mt-0 min-[1200px]:scroll-mt-0">
                        <h2 className="max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:-ml-[4px]">
                            Mensajes
                        </h2>

                        <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                            {DESCRIPCION_MENSAJES}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
