"use client";

import { useEffect } from "react";

// Sección "Componentes" del sistema SIX-Script.
// Contenido extraído del frame 4107 de FigCraft (página "Componentes").

// Secciones con ancla dentro de la página. El id coincide con el id de cada
// <section>, de modo que el submenú (sidebar y móvil) funciona como índice.
const SECCIONES = [
    { etiqueta: "Átomos", id: "atomo" },
    { etiqueta: "Moléculas", id: "molecula" },
    { etiqueta: "Organismos", id: "organismo" },
];

// Textos de la sección (reemplazan las "x" del frame de FigCraft).
const SUBTITULO_HERO = "Átomos, moléculas y organismos";

const INTRO_HERO =
    "Los componentes del sistema siguen la metodología Atomic Design: se organizan desde los elementos más simples hasta las piezas completas que dan forma a cada pantalla.";

const INTRO_ATOMOS =
    "Los átomos son los elementos más básicos del sistema. Funcionan por sí solos y concentran las decisiones de color, tipografía y espaciado: botones, etiquetas e iconos que se reutilizan en cualquier parte del sitio.";

const INTRO_MOLECULAS =
    "Las moléculas combinan átomos para cumplir una función concreta. Un indicador de datos personales, una barra de búsqueda o una tarjeta de proyecto son buenos ejemplos de esta unión.";

const INTRO_ORGANISMOS =
    "Los organismos agrupan moléculas y átomos en bloques complejos y reconocibles. El encabezado, la barra de navegación, el hero y la grilla de proyectos son organismos del sistema.";

// Texto del CV que se repite en la molécula experience-cv y en el organismo cv.
const TEXTO_CV =
    "Diseño de interfaces para aplicaciones web. Implementación de arquitectura de información, card sorting, tree testing, userflow, wireframe en baja y alta, prototipados, motion, user persona, usos de design systems, pruebas de usabilidad. Diseño de variadas piezas gráficas digitales para el rubro del marketing farmacéutico, como sitios web, landing page, mail, entre otros.\n\nClientes: Novartis, Sanofi, Takeda, Gilead, Asofarma, Abbott, Lundbek, Roche, Synthon, TecnoFarma, entre otros.\n\nHerramientas: CSS, HTML, Figma, Illustrator, Photoshop.";

const TEXTO_ABOUT_ME =
    "Desde el 2011, he diseñado páginas web para diversos mercados, como tecnología, salud y entretenimiento. Mi especialidad es el diseño UI y la maquetación frontend, utilizando diversas tecnologías; React JS, Tailwindcss, Bootstrap y Material Design.\n\nEn los últimos años, me he centrado en el comercio electrónico, gestionando grandes sitios web en WordPress y Shopify. Además, he aplicado metodologías como Lean UX, Design Thinking y Growth Marketing, transformando mis proyectos digitales de manera positiva y rentable.";

// ---------------------------------------------------------------------------
// Iconos y vectores
// ---------------------------------------------------------------------------

function IconoMenu({ color, className = "h-[13px] w-[18px]" }) {
    return (
        <svg viewBox="0 0 18 13" className={className} aria-hidden="true">
            <rect x="7" y="0" width="11" height="3" fill={color} />
            <rect x="3" y="5" width="15" height="3" fill={color} />
            <rect x="0" y="10" width="18" height="3" fill={color} />
        </svg>
    );
}

function IconoDescarga({ color, className = "h-[18px] w-[17px]" }) {
    return (
        <svg viewBox="0 0 16.539 17.906" className={className} aria-hidden="true">
            <path
                d="M8.269 0C8.438 0 8.6 0.073 8.719 0.202C8.838 0.331 8.905 0.506 8.905 0.689L8.905 11.423L11.637 8.466C11.695 8.399 11.765 8.344 11.843 8.307C11.921 8.269 12.005 8.249 12.091 8.247C12.176 8.246 12.261 8.263 12.34 8.297C12.419 8.332 12.491 8.384 12.552 8.449C12.612 8.514 12.66 8.592 12.692 8.678C12.724 8.764 12.739 8.856 12.738 8.948C12.736 9.041 12.718 9.132 12.683 9.216C12.648 9.301 12.598 9.377 12.536 9.44L8.719 13.572C8.6 13.701 8.438 13.773 8.269 13.773C8.101 13.773 7.939 13.701 7.82 13.572L4.003 9.44C3.941 9.377 3.891 9.301 3.856 9.216C3.821 9.132 3.802 9.041 3.801 8.948C3.799 8.856 3.815 8.764 3.847 8.678C3.879 8.592 3.927 8.514 3.987 8.449C4.047 8.384 4.119 8.332 4.199 8.297C4.278 8.263 4.363 8.246 4.448 8.247C4.534 8.249 4.618 8.269 4.696 8.307C4.774 8.344 4.844 8.399 4.902 8.466L7.633 11.423L7.633 0.689C7.633 0.506 7.7 0.331 7.82 0.202C7.939 0.073 8.101 0 8.269 0ZM0.636 12.397C0.805 12.397 0.967 12.469 1.086 12.598C1.205 12.727 1.272 12.903 1.272 13.085L1.272 15.151C1.272 15.517 1.406 15.867 1.645 16.125C1.883 16.384 2.207 16.529 2.544 16.529L13.994 16.529C14.332 16.529 14.655 16.384 14.894 16.125C15.133 15.867 15.267 15.517 15.267 15.151L15.267 13.085C15.267 12.903 15.334 12.727 15.453 12.598C15.572 12.469 15.734 12.397 15.903 12.397C16.071 12.397 16.233 12.469 16.352 12.598C16.472 12.727 16.539 12.903 16.539 13.085L16.539 15.151C16.539 15.882 16.271 16.583 15.794 17.099C15.316 17.616 14.669 17.906 13.994 17.906L2.544 17.906C1.87 17.906 1.222 17.616 0.745 17.099C0.268 16.583 0 15.882 0 15.151L0 13.085C0 12.903 0.067 12.727 0.186 12.598C0.306 12.469 0.467 12.397 0.636 12.397Z"
                fill={color}
                fillRule="evenodd"
            />
        </svg>
    );
}

function FlechaDiagonal({ color, className = "h-[15px] w-[15px]" }) {
    return (
        <svg viewBox="0 0 14.994 14.994" className={className} aria-hidden="true">
            <path
                d="M4.077 0L14.311 0C14.492 0 14.666 0.072 14.794 0.2C14.922 0.328 14.994 0.501 14.994 0.682L14.994 10.917C14.994 11.098 14.922 11.271 14.794 11.399C14.666 11.527 14.492 11.599 14.311 11.599C14.131 11.599 13.957 11.527 13.829 11.399C13.701 11.271 13.629 11.098 13.629 10.917L13.629 2.329L1.147 14.811C1.018 14.931 0.847 14.997 0.67 14.994C0.494 14.991 0.325 14.919 0.2 14.794C0.075 14.669 0.003 14.5 0 14.324C-0.003 14.147 0.063 13.976 0.183 13.846L12.665 1.365L4.077 1.365C3.896 1.365 3.722 1.293 3.594 1.165C3.466 1.037 3.395 0.863 3.395 0.682C3.395 0.501 3.466 0.328 3.594 0.2C3.722 0.072 3.896 0 4.077 0Z"
                fill={color}
                fillRule="evenodd"
            />
        </svg>
    );
}

function ChevronVerCv({ color, className = "h-[27px] w-[53px]" }) {
    return (
        <svg viewBox="0 0 53.707 27.561" className={className} fill="none" aria-hidden="true">
            <g transform="translate(0.354 0.354)">
                <path d="M0 0L26.5 26.5L53 0" stroke={color} strokeWidth="1" />
            </g>
        </svg>
    );
}

function ChevronHero({ className = "h-[25px] w-[48px]" }) {
    return (
        <svg viewBox="0 0 48.039 24.652" className={className} fill="none" aria-hidden="true">
            <g transform="translate(0.316 0.316)">
                <path d="M0 0L23.703 23.703L47.406 0" stroke="#F4F4F4" strokeWidth="0.894" />
            </g>
        </svg>
    );
}

// ---------------------------------------------------------------------------
// Átomos
// ---------------------------------------------------------------------------

// Colores de cada estado para cada átomo (Default, Hover, Active).
// Se toman de los vectores y textos del frame 4107.
const ESTADOS = [
    { etiqueta: "Default", color: "#88E8F2" },
    { etiqueta: "Hover", color: "#D96E11" },
    { etiqueta: "Active", color: "#F29422" },
];

const ATOMOS = [
    {
        nombre: "btn/menu",
        tipo: "menu",
        tokens: "{secondary.color.cyan.300}\n{primary.color.orange.500}\n{button.primary.bg-hover}",
        alto: 87,
        colores: ["#88E8F2", "#D96E11", "#F29422"],
    },
    {
        nombre: "btn/see-cv",
        tipo: "see-cv",
        tokens: "{default.color.neutral.0}\n{primary.color.orange.500}\n{button.primary.bg-hover}\n{font.family.display.oswald}\n{font.weight.light.300}",
        alto: 160,
        colores: ["#F4F4F4", "#D96E11", "#F29422"],
    },
    {
        nombre: "btn/download-cv",
        tipo: "download-cv",
        tokens: "{default.color.neutral.0}\n{primary.color.orange.500}\n{button.primary.bg-hover}\n{font.family.body.inter}\n{font.weight.bold.700}",
        alto: 163,
        colores: ["#F4F4F4", "#D96E11", "#F29422"],
    },
    {
        nombre: "btn/see-project",
        tipo: "see-project",
        tokens: "{secondary.color.cyan.300}\n{primary.color.orange.500}\n{button.primary.bg-hover}\n{font.family.body.inter}\n{font.weight.medium.500}",
        alto: 163,
        colores: ["#88E8F2", "#D96E11", "#F29422"],
    },
    {
        nombre: "btn/write-to-me",
        tipo: "write-to-me",
        tokens: "{secondary.color.cyan.300}\n{primary.color.orange.500}\n{button.primary.bg-hover}\n{font.family.body.inter}\n{font.weight.bold.700}",
        alto: 154,
        colores: ["#88E8F2", "#D96E11", "#F29422"],
    },
    {
        nombre: "btn/see-all",
        tipo: "see-all",
        tokens: "{secondary.color.cyan.300}\n{primary.color.orange.500}\n{button.primary.bg-hover}\n{font.family.body.inter}\n{font.weight.bold.700}",
        alto: 154,
        colores: ["#88E8F2", "#D96E11", "#F29422"],
    },
    {
        nombre: "btn/index",
        tipo: "index",
        tokens: "{secondary.color.cyan.300}\n{primary.color.orange.500}\n{button.primary.bg-hover}\n{font.family.body.inter}\n{font.weight.bold.700}",
        alto: 153,
        colores: ["#88E8F2", "#D96E11", "#88E8F2"],
    },
    {
        nombre: "icon/year-cv",
        tipo: "year-cv",
        tokens: "{default.color.neutral.0}\n{font.family.display.oswald}\n{font.weight.bold.700}",
        alto: 233,
        colores: ["#F4F4F4"],
    },
];

function BotonVerCv({ color }) {
    return (
        <span className="flex flex-col items-center">
            <span className="font-Oswald text-[30px] font-light leading-[1.157]" style={{ color }}>
                ver cv
            </span>
            <ChevronVerCv color={color} className="mt-[11px] h-[27px] w-[53px]" />
        </span>
    );
}

function BotonDescargarCv({ color }) {
    return (
        <span className="flex items-center gap-[10px]">
            <IconoDescarga color={color} />
            <span className="font-Inter text-[15.27px] font-bold leading-none" style={{ color }}>
                Descargar CV
            </span>
        </span>
    );
}

function BotonVerProyecto({ color }) {
    return (
        <span className="flex h-[40px] w-[158px] items-center justify-between px-[9px]">
            <span className="font-Inter text-[15px] font-bold leading-[18px]" style={{ color }}>
                Ver proyecto
            </span>
            <FlechaDiagonal color={color} className="h-[15px] w-[15px]" />
        </span>
    );
}

function BotonEscribeme({ colorFondo }) {
    return (
        <span
            className="flex h-[50px] w-[146px] items-center justify-center"
            style={{ backgroundColor: colorFondo }}
        >
            <span className="font-Inter text-[16.67px] font-bold leading-none text-fondoweb">
                Escríbeme
            </span>
        </span>
    );
}

function BotonVerTodos({ color }) {
    return (
        <span
            className="flex h-[38px] w-[114px] items-center justify-center border-2"
            style={{ borderColor: color }}
        >
            <span className="font-Inter text-[15px] font-bold leading-[18px]" style={{ color }}>
                Ver todos
            </span>
        </span>
    );
}

function BotonIndex({ color, indice }) {
    const activo = indice === 2;
    return (
        <span
            className="relative flex h-[28px] w-[147px] items-center rounded-[6px] pl-[8px]"
            style={{ backgroundColor: activo ? "#456173" : "transparent" }}
        >
            {activo ? (
                <span className="absolute left-[8px] top-1/2 h-[15px] w-[5px] -translate-y-1/2 bg-azulbrillante" />
            ) : null}
            <span
                className={`font-Inter text-[15px] font-bold leading-[1.2] ${activo ? "pl-[14px]" : ""}`}
                style={{ color }}
            >
                COMPONENTES
            </span>
        </span>
    );
}

function IconoYearCv() {
    return (
        <span className="flex h-[152px] w-[66px] flex-col items-center">
            <span className="flex h-[66px] w-[66px] items-center justify-center rounded-full border-[1.78px] border-letrablanca">
                <span className="text-center font-Oswald text-[17px] font-bold leading-[1.157] text-letrablanca">
                    2024
                    <br />
                    2020
                </span>
            </span>
            <span
                aria-hidden="true"
                className="mt-[14px] block h-[72px] w-0 border-l-[1.78px] border-dashed border-letrablanca"
            />
        </span>
    );
}

// Previsualización de un átomo para un estado (0: Default, 1: Hover, 2: Active).
function AtomoPreview({ atomo, indice }) {
    const color = atomo.colores[indice] || atomo.colores[0];

    switch (atomo.tipo) {
        case "menu":
            return <IconoMenu color={color} />;
        case "see-cv":
            return <BotonVerCv color={color} />;
        case "download-cv":
            return <BotonDescargarCv color={color} />;
        case "see-project":
            return <BotonVerProyecto color={color} />;
        case "write-to-me":
            return <BotonEscribeme colorFondo={color} />;
        case "see-all":
            return <BotonVerTodos color={color} />;
        case "index":
            return <BotonIndex color={color} indice={indice} />;
        case "year-cv":
            return <IconoYearCv />;
        default:
            return null;
    }
}

// Cabecera y tabla de átomos en escritorio, con las posiciones exactas del
// frame 4107. Debajo de 1200px se muestra la versión apilada por átomo.
function TablaAtomos() {
    const columnas = "grid-cols-[163px_175px_176px_175px_310px]";

    return (
        <>
            {/* Escritorio */}
            <div className="hidden min-[1200px]:block">
                <div
                    className={`${columnas} grid font-Oswald text-[29px] font-medium leading-none text-white`}
                >
                    <span>Nombre</span>
                    <span className="pl-[10px]">Default</span>
                    <span className="pl-[12px]">Hover</span>
                    <span className="pl-[11px]">Active</span>
                    <span className="pl-[11px]">Tokens consumidos</span>
                </div>

                <div className="mt-[24px] w-[999px] border-t-2 border-azulbrillante">
                    {ATOMOS.map((atomo) => (
                        <div
                            key={atomo.nombre}
                            className={`${columnas} grid border-b-2 border-azulbrillante last:border-b-0`}
                            style={{ minHeight: `${atomo.alto}px` }}
                        >
                            <div className="flex items-center border-r-2 border-azulbrillante py-5 font-Inter text-[19px] font-normal leading-relaxed text-white">
                                {atomo.nombre}
                            </div>

                            {ESTADOS.map((estado, indice) => (
                                <div
                                    key={estado.etiqueta}
                                    className={`flex items-center border-r-2 border-azulbrillante py-5 ${
                                        atomo.tipo === "see-project"
                                            ? "justify-start pl-[10px]"
                                            : "justify-center"
                                    }`}
                                >
                                    {atomo.tipo === "year-cv" && indice > 0 ? null : (
                                        <AtomoPreview atomo={atomo} indice={indice} />
                                    )}
                                </div>
                            ))}

                            <div className="flex items-center whitespace-pre-line py-5 pl-[17px] pr-4 font-Inter text-[19px] font-normal leading-relaxed text-white">
                                {atomo.tokens}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Móvil y tablet: una tarjeta por átomo */}
            <div className="flex flex-col min-[1200px]:hidden">
                {ATOMOS.map((atomo) => (
                    <div key={atomo.nombre} className="border-b border-azulbrillante/60 py-6 first:pt-0">
                        <p className="font-Inter text-[19px] font-normal leading-[1.6] text-white">
                            {atomo.nombre}
                        </p>

                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            {ESTADOS.map((estado, indice) => {
                                if (atomo.tipo === "year-cv" && indice > 0) return null;
                                return (
                                    <div
                                        key={estado.etiqueta}
                                        className="rounded-[6px] border border-azulbrillante/30 p-3"
                                    >
                                        <span className="font-Oswald text-[15px] font-medium leading-none text-white">
                                            {estado.etiqueta}
                                        </span>
                                        <div className="mt-3 flex min-h-[70px] items-center justify-center">
                                            <AtomoPreview atomo={atomo} indice={indice} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="mt-4 whitespace-pre-line font-Inter text-[16px] font-normal leading-relaxed text-white opacity-90">
                            {atomo.tokens}
                        </p>
                    </div>
                ))}
            </div>
        </>
    );
}

// ---------------------------------------------------------------------------
// Moléculas
// ---------------------------------------------------------------------------

// Bloque de nombre + línea + tokens consumidos que acompaña a cada molécula.
function BloqueMolecula({ nombre, tokens }) {
    return (
        <div className="w-full">
            <p className="max-w-[417px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                <span className="font-extrabold">Nombre:</span> {nombre}
            </p>
            <span className="mt-[11px] block h-[2px] w-full bg-azulbrillante" />
            <p className="mt-[15px] max-w-[417px] whitespace-pre-line font-Inter text-[19px] font-normal leading-[1.6] text-white">
                <span className="font-extrabold">Tokens consumidos:</span>
                {"\n"}
                {tokens}
            </p>
        </div>
    );
}

function MoleculaPersonalData() {
    return (
        <div className="flex h-[217px] w-full max-w-[331px] items-start border border-azulbrillante bg-[linear-gradient(56.7deg,rgba(69,97,115,1)_1.4%,rgba(69,97,115,0.47)_100%)] pl-[59px] pr-[24px] pt-[29px]">
            <p className="whitespace-pre-line font-Inter text-[20.09px] font-light leading-[1.53] text-letrablanca">
                <span className="font-bold">Moisés Contreras</span>
                {"\n+56 9 77 65 80 72\nmoiselias7@gmail.com\ngithub.com/comicway\nSantiago Centro"}
            </p>
        </div>
    );
}

function MoleculaSkillData() {
    return (
        <div className="flex h-[530px] w-full max-w-[329px] items-start border-2 border-azulbrillante bg-[linear-gradient(180deg,rgba(69,97,115,0)_0%,rgba(69,97,115,0.31)_100%)] pl-[63px] pr-[40px] pt-[54px]">
            <p className="whitespace-pre-line font-Oswald text-[23px] font-normal leading-[1.85] text-white">
                <span className="text-[36px] font-medium">Diseño UX / UI</span>
                {"\nOptimal Workshop\nFigma\nMaze\nDesign Systems\nLean UX\nUser Journey Map\nCard Sorting\nAgile\nDesign Thinking"}
            </p>
        </div>
    );
}

function MoleculaSeeCv() {
    return (
        <div className="w-full max-w-[505px]">
            <p className="font-Oswald text-[clamp(32px,3.23vw,44px)] font-medium leading-[1.157] text-naranjo">
                MIRA MI CV
            </p>
            <div className="flex items-center justify-between px-[2px] font-Oswald text-[18.34px] font-bold leading-[1.4] text-letrablanca">
                <span>Experiencia Laboral</span>
                <span className="text-letrablanca/30">Estudios</span>
            </div>
            <span className="mt-[11px] mx-[2px] block h-[3.4px] w-[calc(100%-4px)] bg-azulbrillante" />
        </div>
    );
}

function EnlaceVerProyecto({ color }) {
    return (
        <span
            className="flex items-center gap-[7px] font-Inter text-[15px] font-bold leading-[18px]"
            style={{ color }}
        >
            Ver proyecto
            <FlechaDiagonal color={color} className="h-[12px] w-[12px]" />
        </span>
    );
}

function MoleculaCardPost() {
    return (
        <div className="w-full max-w-[504px]">
            <img
                src="/asset/img/componentes-card-post.png"
                alt="Persona trabajando en un notebook dentro de una oficina."
                width={1001}
                height={670}
                className="block h-auto w-full rounded-[18px]"
            />
            <h3 className="mt-[34px] font-Oswald text-[24.56px] font-bold leading-[1.4] text-letrablanca">
                Diseñador UI - Comware Digital
            </h3>
            <span className="mt-[20px] block h-[1.82px] w-full bg-azulbrillante" />
            <div className="mt-[8px] flex items-center justify-between">
                <span className="font-Oswald text-[16.37px] font-semibold leading-[1.157] text-letrablanca">
                    Frontend
                </span>
                <EnlaceVerProyecto color="#88E8F2" />
            </div>
        </div>
    );
}

function MoleculaExperienceCv() {
    return (
        <div className="w-full max-w-[503px]">
            <div className="flex gap-[14px]">
                <div className="flex shrink-0 flex-col items-center">
                    <span className="flex h-[45px] w-[45px] items-center justify-center rounded-full border-[1.21px] border-letrablanca">
                        <span className="text-center font-Oswald text-[11.55px] font-semibold leading-[1.157] text-letrablanca">
                            2024
                            <br />
                            2020
                        </span>
                    </span>
                    <span
                        aria-hidden="true"
                        className="mt-[9px] block h-[215px] w-0 border-l-[1.21px] border-dashed border-letrablanca"
                    />
                </div>
                <div className="min-w-0 pt-[10px]">
                    <h3 className="font-Oswald text-[18.26px] font-bold leading-[1.4] text-letrablanca">
                        Webmaster E-commers Comic Way Spa
                    </h3>
                    <p className="mt-[10px] whitespace-pre-line font-Inter text-[14px] font-light leading-[1.4] text-letrablanca">
                        {TEXTO_CV}
                    </p>
                </div>
            </div>
        </div>
    );
}

function MoleculaTitleGrid() {
    return (
        <div className="flex w-full max-w-[503px] items-end justify-between min-[1200px]:self-start">
            <div>
                <p className="font-Oswald text-[9.88px] font-semibold leading-[1.157] text-letrablanca">
                    Mis entradas recientes
                </p>
                <p className="mt-[7px] font-Oswald text-[29.19px] font-medium leading-[1.157] text-naranjo">
                    MIRA MI BLOG
                </p>
            </div>
            <span className="flex h-[17px] w-[51.2px] shrink-0 items-center justify-center border border-azulbrillante">
                <span className="font-Inter text-[6.74px] font-bold leading-none text-azulbrillante">
                    Ver todos
                </span>
            </span>
        </div>
    );
}

function MoleculaHeadPost() {
    return (
        <div className="w-full max-w-[503px]">
            <h3 className="whitespace-pre-line font-Oswald text-[clamp(30px,3.08vw,42.17px)] font-medium leading-[1.157] text-naranjo">
                {"MI PRIMER ARTICULO SOBRE\nDISEÑO UX"}
            </h3>
            <p className="font-Oswald text-[21px] font-medium leading-[1.157] text-letrablanca">
                También hablo sobre programación y AI
            </p>
            <span className="mt-[3px] block h-px w-full bg-azulbrillante" />
            <p className="mt-[8px] font-Oswald text-[8.94px] font-medium leading-[1.157] text-letrablanca">
                Moises Contreras <span className="font-extralight">13/05/2024</span>
            </p>
        </div>
    );
}

function MoleculaForms() {
    const campos = [
        { etiqueta: "Nombre", alto: "h-[34px]", margen: "" },
        { etiqueta: "Teléfono", alto: "h-[35px]", margen: "mt-[7px]" },
        { etiqueta: "Email", alto: "h-[34px]", margen: "mt-[6px]" },
    ];

    return (
        <div className="w-full max-w-[504px]">
            {campos.map((campo) => (
                <div
                    key={campo.etiqueta}
                    className={`${campo.margen} ${campo.alto} flex items-center rounded-[1px] border border-[#456173] bg-[#1E293B] px-[9px]`}
                >
                    <span className="font-Inter text-[11px] font-normal leading-none text-azulbrillante">
                        {campo.etiqueta}
                    </span>
                </div>
            ))}

            <div className="mt-[6px] flex h-[182px] items-start rounded-[1px] border border-[#456173] bg-[#1E293B] px-[9px] pt-[10px]">
                <span className="font-Inter text-[11px] font-normal leading-none text-azulbrillante">
                    Mensaje
                </span>
            </div>

            <span className="mt-[12px] flex h-[29px] w-[87px] items-center justify-center rounded-[1px] border border-azulbrillante ml-auto">
                <span className="font-Inter text-[9.79px] font-bold leading-none text-azulbrillante">
                    Enviar
                </span>
            </span>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Organismos
// ---------------------------------------------------------------------------

// Bloque de nombre + línea + componentes consumidos de cada organismo.
function BloqueOrganismo({ nombre, consumidos }) {
    return (
        <div className="w-full max-w-[504px]">
            <p className="font-Inter text-[19px] font-normal leading-[1.6] text-white">
                <span className="font-extrabold">Nombre:</span> {nombre}
            </p>
            <span className="mt-[11px] block h-[2px] w-full bg-azulbrillante" />
            <p className="mt-[15px] whitespace-pre-line font-Inter text-[19px] font-normal leading-[1.6] text-white">
                <span className="font-extrabold">Componentes consumidos:</span>
                {"\n"}
                {consumidos}
            </p>
        </div>
    );
}

function OrganismoHead() {
    return (
        <div className="relative flex h-[20px] w-full max-w-[1002px] items-center justify-between min-[1200px]:h-[26px]">
            <span className="font-Oswald text-[17px] font-light italic leading-none text-naranjo min-[1200px]:text-[25px]">
                &lt;moises.script/&gt;
            </span>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-Oswald text-[16px] font-light leading-[1.157] text-letrablanca min-[1200px]:text-[25px]">
                HOME Y CV
            </span>
            <IconoMenu color="#88E8F2" className="h-[10px] w-[13px] min-[1200px]:h-[12px] min-[1200px]:w-[16px]" />
        </div>
    );
}

function OrganismoHero() {
    return (
        <div className="relative w-full max-w-[1002px] min-[1200px]:h-[339px]">
            <p className="font-Oswald text-[clamp(40px,7.27vw,99px)] font-bold leading-[1.157] text-naranjo">
                NECESITAS AYUDA CON:
            </p>
            <p className="font-Oswald text-[clamp(40px,7.27vw,99px)] font-light leading-[1.157] text-azulbrillante">
                diseño UX/UI
            </p>
            <span className="block h-px w-full max-w-[435px] bg-azulbrillante min-[1200px]:-mt-[6px]" />

            <div className="mt-6 flex items-start min-[1200px]:absolute min-[1200px]:left-[473px] min-[1200px]:top-[274px] min-[1200px]:mt-0">
                <span className="flex flex-col items-start">
                    <span className="font-Oswald text-[26.87px] font-light leading-[1.157] text-letrablanca">
                        ver cv
                    </span>
                    <ChevronHero className="ml-[3px] mt-[10px] h-[25px] w-[48px]" />
                </span>
            </div>
        </div>
    );
}

function OrganismoAboutMe() {
    return (
        <div className="flex w-full max-w-[1002px] flex-col gap-6 min-[1200px]:h-[290px] min-[1200px]:flex-row min-[1200px]:gap-0">
            <img
                src="/asset/img/componentes-about-me.png"
                alt="Retrato de Moisés Contreras, diseñador UX/UI y desarrollador frontend."
                width={645}
                height={581}
                className="block h-auto w-full max-w-[322px] shrink-0 rounded-[18px] min-[1200px]:h-[290px] min-[1200px]:w-[322px] min-[1200px]:object-cover"
            />
            <div className="min-w-0 flex-1 min-[1200px]:pl-[18px] min-[1200px]:pt-[14px]">
                <p className="whitespace-pre-line font-Inter text-[16.11px] font-normal leading-[25.06px] text-letrablanca">
                    {TEXTO_ABOUT_ME}
                </p>
                <span className="mt-[6px] flex items-center justify-end gap-[10px] font-Inter text-[16.11px] font-bold leading-none text-letrablanca">
                    <IconoDescarga color="#F4F4F4" className="h-[19px] w-[17px]" />
                    Descargar CV
                </span>
            </div>
        </div>
    );
}

function OrganismoCv() {
    return (
        <div className="w-full max-w-[1002px] min-[1200px]:h-[567px]">
            <p className="font-Oswald text-[clamp(40px,4.75vw,65px)] font-medium leading-[1.157] text-naranjo min-[1200px]:pl-[136px]">
                MIRA MI CV
            </p>
            <div className="flex items-end justify-between font-Oswald text-[clamp(20px,1.98vw,27px)] font-bold leading-[1.4] text-letrablanca min-[1200px]:pl-[140px] min-[1200px]:pr-[122px]">
                <span>Experiencia Laboral</span>
                <span>Estudios</span>
            </div>
            <span className="block h-[5px] w-full max-w-[740px] bg-azulbrillante min-[1200px]:ml-[140px] min-[1200px]:mt-[18px]" />

            <div className="mt-8 flex gap-5 min-[1200px]:mt-[35px] min-[1200px]:pl-[140px]">
                <div className="flex shrink-0 flex-col items-center">
                    <span className="flex h-[66px] w-[66px] items-center justify-center rounded-full border-[1.78px] border-letrablanca">
                        <span className="text-center font-Oswald text-[17px] font-semibold leading-[1.157] text-letrablanca">
                            2024
                            <br />
                            2020
                        </span>
                    </span>
                    <span
                        aria-hidden="true"
                        className="mt-[14px] block h-[302px] w-0 border-l-[1.78px] border-dashed border-letrablanca"
                    />
                </div>
                <div className="min-w-0 pt-[14px]">
                    <h3 className="font-Oswald text-[26.87px] font-bold leading-[1.4] text-letrablanca">
                        Webmaster E-commers Comic Way Spa
                    </h3>
                    <p className="mt-[18px] whitespace-pre-line font-Inter text-[20.6px] font-light leading-[1.4] text-letrablanca">
                        {TEXTO_CV}
                    </p>
                </div>
            </div>
        </div>
    );
}

function OrganismoGrid() {
    return (
        <div className="w-full max-w-[1002px] min-[1200px]:h-[659px]">
            <div className="relative">
                <p className="font-Oswald text-[19.58px] font-semibold leading-[1.157] text-letrablanca">
                    Mis proyectos recientes
                </p>
                <p className="mt-[14px] font-Oswald text-[clamp(36px,4.24vw,57.84px)] font-medium leading-[1.157] text-naranjo">
                    MIRA MI PORTAFOLIO
                </p>
                <span className="mt-4 flex h-[34px] w-[101.5px] items-center justify-center border-[1.78px] border-azulbrillante min-[1200px]:absolute min-[1200px]:right-0 min-[1200px]:top-[76px] min-[1200px]:mt-0">
                    <span className="font-Inter text-[14px] font-bold leading-none text-azulbrillante">
                        Ver todos
                    </span>
                </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 min-[1200px]:mt-[104px] min-[1200px]:grid-cols-2 min-[1200px]:gap-x-[18px] min-[1200px]:gap-y-0">
                {[1, 2].map((numero) => (
                    <div key={numero}>
                        <img
                            src={`/asset/img/componentes-grid-${numero}.png`}
                            alt={
                                numero === 1
                                    ? "Libros de diseño y metodologías sobre un escritorio."
                                    : "Escritorio con un monitor que muestra una interfaz de diseño."
                            }
                            width={979}
                            height={655}
                            className="block h-auto w-full rounded-[18px]"
                        />
                        <h3 className="mt-[34px] font-Oswald text-[24px] font-bold leading-[1.4] text-letrablanca">
                            Diseñador UI - Comware Digital
                        </h3>
                        <span className="mt-[20px] block h-[1.78px] w-full bg-azulbrillante" />
                        <div className="mt-[8px] flex items-center justify-between">
                            <span className="font-Oswald text-[16.02px] font-semibold leading-[1.157] text-letrablanca">
                                Frontend
                            </span>
                            <EnlaceVerProyecto color="#88E8F2" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Página "Componentes"
// ---------------------------------------------------------------------------

export default function Componentes() {
    // Si la página se abre con un ancla en la URL (por ejemplo desde el
    // sidebar), hace scroll hasta esa sección una vez montado el contenido.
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

        // Primer intento tras montar; se repite cuando terminan de cargar las
        // fuentes e imágenes de arriba, que desplazan la sección hacia abajo.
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
                aria-label="Secciones de componentes"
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
            <header className="relative px-6 pb-8 pt-10 sm:px-10 min-[1200px]:h-[315px] min-[1200px]:px-0 min-[1200px]:pb-0 min-[1200px]:pl-[38px] min-[1200px]:pr-[39px] min-[1200px]:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.88vw,94px)] font-medium leading-[1.157] text-naranjo">
                    Atomic design
                </h1>
                <p className="mt-[4px] font-Oswald text-[clamp(28px,3.43vw,47px)] font-medium leading-[1.157] text-letrablanca">
                    {SUBTITULO_HERO}
                </p>
                <div className="mt-[8px] h-px w-full max-w-[999px] bg-azulbrillante" />
                <p className="mt-[20px] max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    {INTRO_HERO}
                </p>
            </header>

            <div className="px-6 pb-24 sm:px-10 min-[1200px]:px-0 min-[1200px]:pb-[140px] min-[1200px]:pl-[38px] min-[1200px]:pr-[25px]">
                <div className="max-w-[1007px]">
                    {/* ------------------------------ Átomos ------------------------------ */}
                    <section
                        id="atomo"
                        className="scroll-mt-[72px] min-[1200px]:scroll-mt-0"
                    >
                        <h2 className="max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca min-[1200px]:mt-[47px]">
                            Átomos
                        </h2>
                        <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1200px]:mt-[5px]">
                            {INTRO_ATOMOS}
                        </p>
                        <div className="mt-8 min-[1200px]:mt-[37px]">
                            <TablaAtomos />
                        </div>
                    </section>

                    {/* ----------------------------- Moléculas ---------------------------- */}
                    <section
                        id="molecula"
                        className="mt-16 scroll-mt-[72px] min-[1200px]:mt-[259px] min-[1200px]:scroll-mt-0"
                    >
                        <h2 className="max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca">
                            Moléculas
                        </h2>
                        <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1200px]:mt-[5px]">
                            {INTRO_MOLECULAS}
                        </p>

                        <div className="mt-8 flex flex-col min-[1200px]:mt-[38px] min-[1200px]:block">
                            {/* molecule/personal-data */}
                            <div className="grid grid-cols-1 gap-y-6 min-[1200px]:h-[336px] min-[1200px]:grid-cols-[331px_627px] min-[1200px]:gap-x-[44px] min-[1200px]:gap-y-0">
                                <MoleculaPersonalData />
                                <div className="min-[1200px]:-mt-[5px]">
                                    <BloqueMolecula
                                        nombre="molecule/personal-data"
                                        tokens={"{secondary.color.cyan.300}\n{default.color.neutral.0}\n{font.family.body.inter}\n{font.weight.bold.700}\n{font.weight.light.300}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/skill-data */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[587px] min-[1200px]:grid-cols-[329px_627px] min-[1200px]:gap-x-[46px] min-[1200px]:gap-y-0">
                                <MoleculaSkillData />
                                <div>
                                    <BloqueMolecula
                                        nombre="molecule/skill-data"
                                        tokens={"{secondary.color.cyan.300}\n{default.color.neutral.0}\n{font.family.display.oswald}\n{font.weight.medium.500}\n{font.weight.regular.400}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/see-cv */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[340px] min-[1200px]:grid-cols-[505px_458px] min-[1200px]:gap-x-[44px] min-[1200px]:gap-y-0">
                                <MoleculaSeeCv />
                                <div className="min-[1200px]:-mt-[4px]">
                                    <BloqueMolecula
                                        nombre="molecule/see-cv"
                                        tokens={"{secondary.color.cyan.300}\n{primary.color.orange.500}\n{default.color.neutral.0}\n{font.family.display.oswald}\n{font.weight.medium.500}\n{font.weight.bold.700}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/card-post */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[559px] min-[1200px]:grid-cols-[504px_458px] min-[1200px]:gap-x-[45px] min-[1200px]:gap-y-0">
                                <MoleculaCardPost />
                                <div className="min-[1200px]:-mt-[8px]">
                                    <BloqueMolecula
                                        nombre="molecule/card-post"
                                        tokens={"{secondary.color.cyan.300}\n{default.color.neutral.0}\n{font.family.display.oswald}\n{font.weight.bold.700}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/experience-cv */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[385px] min-[1200px]:grid-cols-[503px_458px] min-[1200px]:gap-x-[46px] min-[1200px]:gap-y-0">
                                <MoleculaExperienceCv />
                                <div className="min-[1200px]:-mt-[8px]">
                                    <BloqueMolecula
                                        nombre="molecule/experience-cv"
                                        tokens={"{default.color.neutral.0}\n{font.family.display.oswald}\n{font.family.body.inter}\n{font.weight.bold.700}\n{font.weight.light.300}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/title-grid */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[334px] min-[1200px]:grid-cols-[503px_458px] min-[1200px]:gap-x-[46px] min-[1200px]:gap-y-0">
                                <MoleculaTitleGrid />
                                <div className="min-[1200px]:-mt-[8px]">
                                    <BloqueMolecula
                                        nombre="molecule/title-grid"
                                        tokens={"{primary.color.orange.500}\n{default.color.neutral.0}\n{font.family.display.oswald}\n{font.weight.medium.500}\n{font.weight.bold.700}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/head-post */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[379px] min-[1200px]:grid-cols-[503px_458px] min-[1200px]:gap-x-[46px] min-[1200px]:gap-y-0">
                                <MoleculaHeadPost />
                                <div className="min-[1200px]:-mt-[9px]">
                                    <BloqueMolecula
                                        nombre="molecule/head-post"
                                        tokens={"{primary.color.orange.500}\n{secondary.color.cyan.300}\n{default.color.neutral.0}\n{font.family.display.oswald}\n{font.weight.medium.500}\n{font.weight.bold.700}\n{font.weight.light.300}"}
                                    />
                                </div>
                            </div>

                            {/* molecule/forms */}
                            <div className="mt-14 grid grid-cols-1 gap-y-6 min-[1200px]:mt-0 min-[1200px]:h-[345px] min-[1200px]:grid-cols-[504px_458px] min-[1200px]:gap-x-[45px] min-[1200px]:gap-y-0">
                                <MoleculaForms />
                                <div className="min-[1200px]:-mt-[7px]">
                                    <BloqueMolecula
                                        nombre="molecule/forms"
                                        tokens={"{secondary.color.cyan.300}\n{font.family.body.inter}\n{font.weight.regular.400}"}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ----------------------------- Organismos --------------------------- */}
                    <section
                        id="organismo"
                        className="mt-16 scroll-mt-[72px] min-[1200px]:mt-[96px] min-[1200px]:scroll-mt-0"
                    >
                        <h2 className="max-w-[1005px] font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca">
                            Organismos
                        </h2>
                        <p className="mt-2 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white min-[1200px]:mt-[5px]">
                            {INTRO_ORGANISMOS}
                        </p>

                        <div className="mt-8 flex flex-col min-[1200px]:mt-[24px] min-[1200px]:block">
                            {/* organism/head */}
                            <div className="mb-14 min-[1200px]:mb-0 min-[1200px]:h-[263px]">
                                <OrganismoHead />
                                <div className="mt-6 min-[1200px]:mt-[52px]">
                                    <BloqueOrganismo nombre="organism/head" consumidos="btn/menu" />
                                </div>
                            </div>

                            {/* organism/hero */}
                            <div className="mb-14 min-[1200px]:mb-0 min-[1200px]:h-[590px]">
                                <OrganismoHero />
                                <div className="mt-6 min-[1200px]:mt-[53px]">
                                    <BloqueOrganismo nombre="organism/hero" consumidos="btn/see-cv" />
                                </div>
                            </div>

                            {/* organism/about-me */}
                            <div className="mb-14 min-[1200px]:mb-0 min-[1200px]:h-[580px]">
                                <OrganismoAboutMe />
                                <div className="mt-8 min-[1200px]:mt-[64px]">
                                    <BloqueOrganismo
                                        nombre="organism/about-me"
                                        consumidos="btn/download-cv"
                                    />
                                </div>
                            </div>

                            {/* organism/cv */}
                            <div className="mb-14 min-[1200px]:mb-0 min-[1200px]:h-[877px]">
                                <OrganismoCv />
                                <div className="mt-8 min-[1200px]:mt-[57px]">
                                    <BloqueOrganismo
                                        nombre="organism/cv"
                                        consumidos={"molecule/see-cv\nmolecule/experience-cv"}
                                    />
                                </div>
                            </div>

                            {/* organism/grid */}
                            <div className="mb-14 min-[1200px]:mb-0 min-[1200px]:h-[1137px]">
                                <OrganismoGrid />
                                <div className="mt-8 min-[1200px]:mt-[57px]">
                                    <BloqueOrganismo
                                        nombre="organism/grid"
                                        consumidos={"molecule/card-post\nmolecule/title-grid"}
                                    />
                                </div>
                            </div>

                            {/* organism/write-to-me (sin previsualización en el frame) */}
                            <div>
                                <BloqueOrganismo
                                    nombre="organism/write-to-me"
                                    consumidos="btn/write-to-me"
                                />
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
