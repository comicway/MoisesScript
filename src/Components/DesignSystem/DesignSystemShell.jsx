"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import DesignSystemSidebar from "./DesignSystemSidebar";
import ResultadosBusqueda from "./ResultadosBusqueda";
import { ProveedorBusqueda, useBusqueda } from "./BusquedaContexto";

// Desplaza la vista hasta la sección indicada respetando el margen superior.
function desplazarAlAncla(id) {
    if (!id) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    const destino = document.getElementById(id);

    if (!destino) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    const rect = destino.getBoundingClientRect();
    const margen = parseFloat(window.getComputedStyle(destino).scrollMarginTop) || 0;
    const posicion = window.scrollY + rect.top - Math.max(margen, 16);

    window.scrollTo({ top: Math.max(0, posicion), behavior: "smooth" });
    window.history.replaceState(null, "", `${window.location.pathname}#${id}`);
}

// Zona de contenido principal: muestra el contenido normal de la página o,
// si hay una búsqueda activa, las tarjetas de resultados. El menú lateral
// permanece montado y visible en ambos casos.
function ContenidoPrincipal({ children }) {
    const pathname = usePathname() || "/";
    const rutaActual = pathname.replace(/\/+$/, "") || "/";
    const {
        buscando,
        terminoActivo,
        destinoPendiente,
        setDestinoPendiente,
    } = useBusqueda();

    // Al ejecutar una búsqueda, los resultados se ven desde el inicio.
    useEffect(() => {
        if (!buscando) return;
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [buscando, terminoActivo]);

    // Si el resultado apunta a una sección de la página actual, se espera a
    // que el contenido vuelva a mostrarse y luego se desplaza hasta el ancla.
    useEffect(() => {
        if (!destinoPendiente) return undefined;

        const [rutaBase, ancla] = destinoPendiente.split("#");
        if (rutaBase !== rutaActual) return undefined;

        let frameA = window.requestAnimationFrame(() => {
            frameA = window.requestAnimationFrame(() => {
                desplazarAlAncla(ancla);
                setDestinoPendiente(null);
            });
        });

        return () => {
            if (frameA !== null) window.cancelAnimationFrame(frameA);
        };
    }, [destinoPendiente, rutaActual, setDestinoPendiente]);

    return (
        <div className="min-w-0 flex-1">
            <div className={buscando ? "hidden" : ""}>{children}</div>
            {buscando ? (
                <div id="ds-resultados">
                    <ResultadosBusqueda />
                </div>
            ) : null}
        </div>
    );
}

// Estructura de la sección Design System. El Header y el menú globales
// vienen del layout raíz, igual que en el resto del sitio.
export default function DesignSystemShell({ children }) {
    return (
        <ProveedorBusqueda>
            <div className="relative flex min-h-full flex-col border-t border-azulbrillante bg-fondoweb font-Inter text-letrablanca lg:min-h-[calc(100dvh-106px)] lg:flex-row">
                <DesignSystemSidebar />
                <ContenidoPrincipal>{children}</ContenidoPrincipal>

                {/* Línea vertical divisoria: recorre todo el alto del sistema de
                    diseño (aunque el contenido sea corto) y cruza el margen
                    superior de 80px del footer para tocar su borde. */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[288px] top-0 -bottom-20 hidden w-px bg-azulbrillante lg:block"
                />
            </div>
        </ProveedorBusqueda>
    );
}
