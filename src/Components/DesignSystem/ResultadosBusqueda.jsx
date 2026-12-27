"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBusqueda } from "./BusquedaContexto";
import { crearExtracto, dividirCoincidencias } from "./utilesBusqueda";

// Cantidad de tarjetas que se muestran inicialmente y en cada "ver más".
const POR_PAGINA = 6;

// Texto con las coincidencias resaltadas.
function TextoResaltado({ texto, termino }) {
    const partes = dividirCoincidencias(texto, termino);

    return partes.map((parte, indice) =>
        indice % 2 === 1 ? (
            <mark
                key={indice}
                className="bg-naranjo/20 px-0.5 font-medium text-naranjo"
            >
                {parte}
            </mark>
        ) : (
            <span key={indice}>{parte}</span>
        )
    );
}

// Flecha diagonal del sistema, hereda el color del enlace.
function FlechaDiagonal({ className = "h-[15px] w-[15px]" }) {
    return (
        <svg className={className} viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z"
                fill="currentColor"
            />
        </svg>
    );
}

function IconoBuscar({ className = "h-8 w-8" }) {
    return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2" />
            <path
                d="M21.5 21.5L29 29"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function ResultadosBusqueda() {
    const pathname = usePathname() || "/";
    const rutaActual = pathname.replace(/\/+$/, "") || "/";

    const {
        terminoActivo,
        resultados,
        limpiarBusqueda,
        irAResultado,
    } = useBusqueda();

    const [visibles, setVisibles] = useState(POR_PAGINA);
    const tituloRef = useRef(null);

    // Reinicia la paginación y mueve el foco al encabezado con cada búsqueda.
    useEffect(() => {
        setVisibles(POR_PAGINA);
        tituloRef.current?.focus({ preventScroll: true });
    }, [terminoActivo]);

    const total = resultados.length;
    const mostrados = resultados.slice(0, visibles);
    const quedan = total - mostrados.length;

    return (
        <div className="relative overflow-hidden animate-[ds-aparecer_0.3s_ease-out_both]">
            {/* Portada: el gradiente conserva su altura de 364px (como en el
                resto de páginas) y las tarjetas comienzan después de ese
                espacio, sin sobreponerse al gradiente. */}
            <div className="relative min-h-[364px]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
                />

                <section className="relative px-6 pb-4 pt-12 sm:px-10 lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div className="min-w-0">
                            <h1
                                ref={tituloRef}
                                tabIndex={-1}
                                className="font-Oswald text-[clamp(42px,6vw,84px)] font-medium leading-[1.1] text-naranjo outline-none"
                            >
                                Resultados
                            </h1>
                            <p className="mt-1 break-words font-Oswald text-[clamp(24px,3vw,40px)] font-medium leading-[1.157] tracking-[-0.02em] text-letrablanca">
                                Búsqueda: “{terminoActivo}”
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={limpiarBusqueda}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[2px] border-2 border-azulbrillante px-5 py-2.5 font-Inter text-[15px] font-bold leading-none text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                        >
                            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
                                <path
                                    d="M9.5 2.5L4 8L9.5 13.5"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            Volver al contenido
                        </button>
                    </div>

                    <div className="mt-4 h-px w-full max-w-[999px] bg-azulbrillante" />

                    <p
                        aria-live="polite"
                        className="mt-5 max-w-[1001px] break-words font-Inter text-[15px] font-light leading-[1.4] text-azulbrillante"
                    >
                        {total === 1
                            ? "1 resultado encontrado en el sistema de diseño."
                            : `${total} resultados encontrados en el sistema de diseño.`}
                    </p>
                </section>
            </div>

            {/* Resultados: tienen su propio espacio, debajo del gradiente. */}
            <section className="relative px-6 pb-24 pt-8 sm:px-10 lg:pb-[100px] lg:pl-[38px] lg:pr-[39px]">
                {total === 0 ? (
                    <div className="max-w-[1007px] rounded-[6px] border border-azulbrillante/50 bg-[linear-gradient(180deg,rgba(69,97,115,0.28)_0%,rgba(69,97,115,0.08)_100%)] px-6 py-12 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-azulbrillante text-azulbrillante">
                            <IconoBuscar />
                        </div>
                        <h2 className="mt-6 break-words font-Oswald text-[clamp(26px,3vw,36px)] font-medium leading-[1.2] text-letrablanca">
                            Sin coincidencias para “{terminoActivo}”
                        </h2>
                        <p className="mx-auto mt-3 max-w-[620px] font-Inter text-[17px] font-normal leading-[1.6] text-white">
                            No encontramos contenido del sistema de diseño que coincida con tu
                            búsqueda. Prueba con otra palabra clave o revisa la ortografía.
                        </p>
                        <p className="mx-auto mt-2 max-w-[620px] font-Inter text-[15px] font-light leading-[1.5] text-azulbrillante">
                            Puedes buscar términos como color, tipografía, botón, espaciado,
                            tokens o accesibilidad.
                        </p>
                        <button
                            type="button"
                            onClick={limpiarBusqueda}
                            className="mt-7 inline-flex h-[46px] cursor-pointer items-center justify-center bg-azulbrillante px-6 font-Inter text-[15px] font-bold leading-none text-fondoweb transition-colors duration-200 ease-in-out hover:bg-naranjo-hover active:bg-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                        >
                            Limpiar búsqueda
                        </button>
                    </div>
                ) : (
                    <>
                        <ul className="grid max-w-[1007px] grid-cols-1 gap-6 md:grid-cols-2">
                            {mostrados.map((entrada, indice) => {
                                const [rutaBase] = entrada.ruta.split("#");
                                const extracto = crearExtracto(entrada.texto, terminoActivo);

                                return (
                                    <li key={entrada.id} className="h-full">
                                        <article
                                            className="flex h-full flex-col rounded-[6px] border border-azulbrillante/50 bg-[linear-gradient(180deg,rgba(69,97,115,0.28)_0%,rgba(69,97,115,0.08)_100%)] p-5 transition-colors duration-200 ease-in-out hover:border-azulbrillante sm:p-6 animate-[ds-aparecer_0.3s_ease-out_both]"
                                            style={{ animationDelay: `${Math.min(indice, 6) * 45}ms` }}
                                        >
                                            <p className="font-Inter text-[12px] font-bold uppercase tracking-[0.08em] leading-[1.4] text-azulbrillante">
                                                {entrada.categoria}
                                            </p>

                                            <h2 className="mt-2 font-Oswald text-[clamp(24px,2.4vw,29px)] font-medium leading-[1.2] text-naranjo">
                                                {entrada.titulo}
                                            </h2>

                                            <p className="mt-2 font-Inter text-[15px] font-normal leading-[1.5] text-letrablanca">
                                                {entrada.resumen}
                                            </p>

                                            <p className="mt-4 border-l-2 border-azulbrillante/60 pl-3 font-Inter text-[15px] font-light leading-[1.6] text-white">
                                                <TextoResaltado
                                                    texto={extracto}
                                                    termino={terminoActivo}
                                                />
                                            </p>

                                            <div className="mt-auto pt-5">
                                                <Link
                                                    href={entrada.ruta}
                                                    onClick={(evento) => {
                                                        // Respeta abrir en pestaña nueva con teclado o botón central.
                                                        if (
                                                            evento.metaKey ||
                                                            evento.ctrlKey ||
                                                            evento.shiftKey ||
                                                            evento.altKey
                                                        ) {
                                                            return;
                                                        }

                                                        if (rutaActual === rutaBase) {
                                                            evento.preventDefault();
                                                            irAResultado(entrada.ruta);
                                                            return;
                                                        }
                                                        limpiarBusqueda();
                                                    }}
                                                    className="group inline-flex cursor-pointer items-center gap-1 font-Inter text-[15px] font-bold leading-[18px] text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                                                >
                                                    Ir a la sección
                                                    <FlechaDiagonal />
                                                </Link>
                                            </div>
                                        </article>
                                    </li>
                                );
                            })}
                        </ul>

                        {quedan > 0 ? (
                            <div className="mt-10 flex max-w-[1007px] flex-col items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setVisibles((valor) => valor + POR_PAGINA)}
                                    className="inline-flex h-[46px] cursor-pointer items-center justify-center border-2 border-azulbrillante px-6 font-Inter text-[15px] font-bold leading-none text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                                >
                                    Ver más resultados
                                </button>
                                <p className="font-Inter text-[13px] font-light leading-[1.4] text-azulbrillante">
                                    Mostrando {mostrados.length} de {total} resultados
                                </p>
                            </div>
                        ) : null}
                    </>
                )}
            </section>
        </div>
    );
}
