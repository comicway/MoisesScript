"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Categorías de la página "Tokens". El id coincide con el id de cada sección
// en /designsystem/tokens, de modo que el menú sirve como índice con anclas.
const SUBCATEGORIAS_TOKENS = [
    { etiqueta: "Color Primitive", id: "color-primitive" },
    { etiqueta: "Color Semantic", id: "color-semantic" },
    { etiqueta: "Typography Primitive", id: "typography-primitive" },
    { etiqueta: "Space", id: "space" },
    { etiqueta: "Border", id: "border" },
    { etiqueta: "Radius", id: "radius" },
];

// Secciones de la página "Componentes". Sus ids coinciden con los ids de las
// secciones en /designsystem/componentes.
const SECCIONES_COMPONENTES = [
    { etiqueta: "Átomos", id: "atomo" },
    { etiqueta: "Moléculas", id: "molecula" },
    { etiqueta: "Organismos", id: "organismo" },
];

// Secciones de la página "Accesibilidad". Sus ids coinciden con los ids de las
// secciones en /designsystem/accesibilidad.
const SECCIONES_ACCESIBILIDAD = [
    { etiqueta: "Lectura", id: "lectura" },
    { etiqueta: "Mensajes", id: "mensajes" },
];

// Páginas que usan anclas internas y el índice de sus secciones.
const SECCIONES_POR_RUTA = {
    "/designsystem/tokens": SUBCATEGORIAS_TOKENS,
    "/designsystem/componentes": SECCIONES_COMPONENTES,
    "/designsystem/accesibilidad": SECCIONES_ACCESIBILIDAD,
};

// Estructura del menú del sistema SIX-Script.
// Cada elemento puede tener una ruta para navegar entre las páginas del sistema
// y subitems para saltar a secciones internas (anclas) de esa página.
const navegacion = [
    { tipo: "grupo", etiqueta: "INTRODUCCIÓN", ruta: "/designsystem" },
    { tipo: "grupo", etiqueta: "PRINCIPIOS DE MARCA" },
    { tipo: "item", etiqueta: "Círculo de oro", ruta: "/designsystem/circulo-oro" },
    { tipo: "item", etiqueta: "Tono y Voz", ruta: "/designsystem/tono-y-voz" },
    { tipo: "grupo", etiqueta: "FUNDAMENTOS" },
    { tipo: "item", etiqueta: "Tokens", ruta: "/designsystem/tokens", subitems: SUBCATEGORIAS_TOKENS },
    { tipo: "item", etiqueta: "Colores", ruta: "/designsystem/colores" },
    { tipo: "item", etiqueta: "Tipografías", ruta: "/designsystem/tipografia" },
    { tipo: "item", etiqueta: "Espaciado", ruta: "/designsystem/espaciado" },
    { tipo: "item", etiqueta: "Imágenes", ruta: "/designsystem/imagenes" },
    { tipo: "grupo", etiqueta: "COMPONENTES", ruta: "/designsystem/componentes" },
    {
        tipo: "item",
        etiqueta: "Átomos",
        ruta: "/designsystem/componentes#atomo",
        ancla: "atomo",
        seccion: "componentes",
    },
    {
        tipo: "item",
        etiqueta: "Moléculas",
        ruta: "/designsystem/componentes#molecula",
        ancla: "molecula",
        seccion: "componentes",
    },
    {
        tipo: "item",
        etiqueta: "Organismos",
        ruta: "/designsystem/componentes#organismo",
        ancla: "organismo",
        seccion: "componentes",
    },
    { tipo: "grupo", etiqueta: "LAYOUT" },
    { tipo: "grupo", etiqueta: "ACCESIBILIDAD", ruta: "/designsystem/accesibilidad" },
    {
        tipo: "item",
        etiqueta: "Lectura",
        ruta: "/designsystem/accesibilidad#lectura",
        ancla: "lectura",
        seccion: "accesibilidad",
    },
    {
        tipo: "item",
        etiqueta: "Mensajes",
        ruta: "/designsystem/accesibilidad#mensajes",
        ancla: "mensajes",
        seccion: "accesibilidad",
    },
    { tipo: "grupo", etiqueta: "STORYBOOK" },
];

// Relación entre la ruta actual y el grupo / elemento que debe resaltarse.
const obtenerEstadoRuta = (ruta) => {
    if (ruta === "/designsystem") {
        return { grupo: "INTRODUCCIÓN" };
    }

    if (ruta === "/designsystem/circulo-oro" || ruta.startsWith("/designsystem/circulo-oro/")) {
        return { grupo: "PRINCIPIOS DE MARCA", item: "Círculo de oro" };
    }

    if (ruta === "/designsystem/tono-y-voz" || ruta.startsWith("/designsystem/tono-y-voz/")) {
        return { grupo: "PRINCIPIOS DE MARCA", item: "Tono y Voz" };
    }

    if (ruta === "/designsystem/tokens" || ruta.startsWith("/designsystem/tokens/")) {
        return { grupo: "FUNDAMENTOS", item: "Tokens" };
    }

    if (ruta === "/designsystem/colores" || ruta.startsWith("/designsystem/colores/")) {
        return { grupo: "FUNDAMENTOS", item: "Colores" };
    }

    if (ruta === "/designsystem/tipografia" || ruta.startsWith("/designsystem/tipografia/")) {
        return { grupo: "FUNDAMENTOS", item: "Tipografías" };
    }

    if (ruta === "/designsystem/espaciado" || ruta.startsWith("/designsystem/espaciado/")) {
        return { grupo: "FUNDAMENTOS", item: "Espaciado" };
    }

    if (ruta === "/designsystem/imagenes" || ruta.startsWith("/designsystem/imagenes/")) {
        return { grupo: "FUNDAMENTOS", item: "Imágenes" };
    }

    if (ruta === "/designsystem/componentes" || ruta.startsWith("/designsystem/componentes/")) {
        return { grupo: "COMPONENTES" };
    }

    if (ruta === "/designsystem/accesibilidad" || ruta.startsWith("/designsystem/accesibilidad/")) {
        return { grupo: "ACCESIBILIDAD" };
    }

    return {};
};

function Buscador() {
    const [consulta, setConsulta] = useState("");

    return (
        <div className="flex h-[47px] w-full items-center gap-[10px] rounded-[2px] border-[1.5px] border-[#456173] bg-[#1E293B] pl-[17px] pr-[8px] focus-within:border-azulbrillante">
            <svg
                viewBox="0 0 12 12"
                className="h-3 w-3 shrink-0"
                fill="none"
                aria-hidden="true"
            >
                <circle cx="5.2" cy="5.2" r="4.4" stroke="#88E8F2" strokeWidth="1.4" />
                <path d="M8.6 8.6L11.2 11.2" stroke="#88E8F2" strokeWidth="1.4" strokeLinecap="round" />
            </svg>

            <input
                type="text"
                value={consulta}
                onChange={(evento) => setConsulta(evento.target.value)}
                placeholder="Buscar"
                aria-label="Buscar en el sistema de diseño"
                className="min-w-0 flex-1 bg-transparent font-Inter text-[15px] font-normal leading-[1.2] text-azulbrillante outline-none placeholder:text-azulbrillante/50"
            />

            <button
                type="button"
                onClick={() => setConsulta("")}
                aria-label="Limpiar búsqueda"
                className="flex h-[11px] w-[11px] shrink-0 cursor-pointer items-center justify-center"
            >
                <svg viewBox="0 0 11 11" className="h-[11px] w-[11px]" fill="none" aria-hidden="true">
                    <path d="M1 1L10 10M10 1L1 10" stroke="#88E8F2" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
            </button>
        </div>
    );
}

// Etiqueta de un elemento de navegación.
// Se pinta una copia oculta en negrita en la misma celda para reservar el ancho
// del estado hover: así el texto no empuja el contenedor al cambiar de grosor.
function EtiquetaItem({ texto, activo }) {
    return (
        <span className="inline-grid font-Inter text-[15px] leading-[1.2] text-azulbrillante">
            <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 whitespace-nowrap font-bold"
            >
                {texto}
            </span>
            <span
                className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-200 ${
                    activo ? "font-bold" : "font-light group-hover:font-bold"
                }`}
            >
                {texto}
            </span>
        </span>
    );
}

export default function DesignSystemSidebar() {
    const pathname = usePathname() || "/";
    const rutaActual = pathname.replace(/\/+$/, "") || "/";
    const estadoRuta = obtenerEstadoRuta(rutaActual);
    const seccionesAncla = SECCIONES_POR_RUTA[rutaActual] || null;
    const esRutaConAnclas = Boolean(seccionesAncla);
    const esRutaTokens = rutaActual === "/designsystem/tokens";

    // Id de la sección que se está viendo en la página actual (si tiene anclas),
    // para resaltar su ancla en el menú.
    const [seccionActiva, setSeccionActiva] = useState(null);

    // Detecta la sección visible mientras se desplaza la página actual.
    useEffect(() => {
        const secciones = SECCIONES_POR_RUTA[rutaActual];

        if (!secciones) {
            setSeccionActiva(null);
            return undefined;
        }

        let frame = null;
        let temporizador = null;

        const calcularSeccionActiva = () => {
            const ids = secciones.map((seccion) => seccion.id);
            const umbral = window.innerHeight * 0.45;
            const alFinalDePagina =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 4;

            if (alFinalDePagina) {
                setSeccionActiva(ids[ids.length - 1]);
                return;
            }

            // La última sección cuyo inicio ya pasó el umbral es la visible.
            let activa = null;
            for (const id of ids) {
                const elemento = document.getElementById(id);
                if (!elemento) continue;
                if (elemento.getBoundingClientRect().top <= umbral) activa = id;
            }
            setSeccionActiva(activa);
        };

        const alDesplazar = () => {
            if (frame !== null) return;
            frame = window.requestAnimationFrame(() => {
                frame = null;
                calcularSeccionActiva();
            });
        };

        // Primer cálculo tras el layout y refuerzo después del posible salto
        // inicial del navegador cuando la URL ya trae un ancla.
        frame = window.requestAnimationFrame(() => {
            frame = null;
            calcularSeccionActiva();
        });
        temporizador = window.setTimeout(calcularSeccionActiva, 350);

        window.addEventListener("scroll", alDesplazar, { passive: true });
        window.addEventListener("resize", alDesplazar);

        return () => {
            if (frame !== null) window.cancelAnimationFrame(frame);
            window.clearTimeout(temporizador);
            window.removeEventListener("scroll", alDesplazar);
            window.removeEventListener("resize", alDesplazar);
        };
    }, [rutaActual]);

    // Desplazamiento suave al ancla. Si no estamos en la página que contiene el
    // ancla, se deja que el Link navegue normalmente a la ruta con #id.
    const manejarAncla = (evento, id) => {
        if (!esRutaConAnclas) return;

        evento.preventDefault();

        const destino = document.getElementById(id);
        if (!destino) return;

        // Las secciones más altas que la pantalla se alinean arriba (respetando
        // el scroll-mt de la sección) para que su encabezado quede visible;
        // las más cortas se centran verticalmente en la vista.
        const rect = destino.getBoundingClientRect();
        const altoViewport = window.innerHeight;
        const margenSuperior =
            parseFloat(window.getComputedStyle(destino).scrollMarginTop) || 0;
        const cabeCompleta = rect.height + margenSuperior * 2 <= altoViewport;
        const posicionDestino = cabeCompleta
            ? window.scrollY + rect.top - Math.max(margenSuperior, (altoViewport - rect.height) / 2)
            : window.scrollY + rect.top - margenSuperior;

        window.scrollTo({ top: Math.max(0, posicionDestino), behavior: "smooth" });
        setSeccionActiva(id);

        // Sincroniza la URL con el ancla sin recargar ni añadir historial.
        window.history.replaceState(null, "", `${rutaActual}#${id}`);
    };

    return (
        <aside
            id="ds-sidebar"
            className="hidden w-[289px] max-w-full shrink-0 flex-col border-r border-azulbrillante bg-fondoweb lg:sticky lg:top-0 lg:flex lg:h-dvh lg:overflow-y-auto"
        >
            {/* Buscador: bloque de 81px con línea inferior */}
            <div className="flex h-[81px] items-center border-b border-azulbrillante px-6 py-[17px]">
                <Buscador />
            </div>

            <nav aria-label="Navegación del sistema de diseño" className="px-[25px] pb-10 pr-[23px] pt-[21px]">
                <ul className="flex flex-col gap-[6px]">
                    {navegacion.map((fila) => {
                        if (fila.tipo === "grupo") {
                            const grupoActivo = estadoRuta.grupo === fila.etiqueta;

                            const contenidoGrupo = (
                                <>
                                    {grupoActivo && (
                                        <span className="absolute left-[8px] top-1/2 block h-[15px] w-[5px] -translate-y-1/2 bg-azulbrillante" />
                                    )}
                                    <span
                                        className={`font-Inter text-[15px] font-bold leading-[1.2] text-azulbrillante ${
                                            grupoActivo ? "pl-[24px]" : "pl-[8px]"
                                        }`}
                                    >
                                        {fila.etiqueta}
                                    </span>
                                </>
                            );

                            const clasesGrupo = `relative flex h-[28px] items-center rounded-[6px] pr-[7px] ${
                                grupoActivo ? "bg-fondobtnmenu" : ""
                            }`;

                            return (
                                <li key={fila.etiqueta} aria-current={grupoActivo ? "page" : undefined}>
                                    {fila.ruta ? (
                                        <Link href={fila.ruta} className={`${clasesGrupo} cursor-pointer`}>
                                            {contenidoGrupo}
                                        </Link>
                                    ) : (
                                        <div className={clasesGrupo}>{contenidoGrupo}</div>
                                    )}
                                </li>
                            );
                        }

                        const itemActivo =
                            estadoRuta.item === fila.etiqueta ||
                            (Boolean(fila.seccion) && seccionActiva === fila.ancla);

                        const contenidoItem = (
                            <EtiquetaItem texto={fila.etiqueta} activo={itemActivo} />
                        );

                        const clasesItem =
                            "group flex h-[24px] cursor-pointer items-center px-[25px]";

                        return (
                            <li key={fila.etiqueta} aria-current={itemActivo ? "page" : undefined}>
                                {fila.ruta ? (
                                    <Link
                                        href={fila.ruta}
                                        className={clasesItem}
                                        onClick={
                                            fila.ancla
                                                ? (evento) => manejarAncla(evento, fila.ancla)
                                                : undefined
                                        }
                                    >
                                        {contenidoItem}
                                    </Link>
                                ) : (
                                    <div className={clasesItem}>{contenidoItem}</div>
                                )}

                                {fila.subitems ? (
                                    <ul className="mt-[6px] flex flex-col gap-[4px] pb-[6px]">
                                        {fila.subitems.map((subitem) => {
                                            const subitemActivo =
                                                esRutaTokens && seccionActiva === subitem.id;

                                            return (
                                                <li
                                                    key={subitem.id}
                                                    aria-current={subitemActivo ? "location" : undefined}
                                                >
                                                    <Link
                                                        href={`${fila.ruta}#${subitem.id}`}
                                                        onClick={(evento) => manejarAncla(evento, subitem.id)}
                                                        className="group relative flex h-[22px] cursor-pointer items-center pl-[41px] pr-[7px]"
                                                    >
                                                        {/* Punto indicador de la sección visible */}
                                                        <span
                                                            aria-hidden="true"
                                                            className={`absolute left-[29px] top-1/2 block h-[5px] w-[5px] -translate-y-1/2 rounded-full bg-azulbrillante transition-opacity duration-200 ${
                                                                subitemActivo
                                                                    ? "opacity-100"
                                                                    : "opacity-0 group-hover:opacity-60"
                                                            }`}
                                                        />
                                                        <span className="inline-grid font-Inter text-[13px] leading-[1.2] text-azulbrillante">
                                                            <span
                                                                aria-hidden="true"
                                                                className="invisible col-start-1 row-start-1 whitespace-nowrap font-bold"
                                                            >
                                                                {subitem.etiqueta}
                                                            </span>
                                                            <span
                                                                className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-200 ${
                                                                    subitemActivo
                                                                        ? "font-bold"
                                                                        : "font-light group-hover:font-bold"
                                                                }`}
                                                            >
                                                                {subitem.etiqueta}
                                                            </span>
                                                        </span>
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                ) : null}
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
}
