"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { buscarEnIndice } from "./indiceBusqueda";

const BusquedaContexto = createContext(null);

// Estado compartido de la búsqueda del Design System. Vive en el shell para
// que el índice lateral y la zona de contenido usen la misma consulta sin que
// el menú se desmonte al mostrar los resultados.
export function ProveedorBusqueda({ children }) {
    const pathname = usePathname();

    // Texto que el usuario escribe en el campo Buscar.
    const [consulta, setConsulta] = useState("");

    // Consulta ya ejecutada (con Enter). Vacía = se muestra el contenido normal.
    const [terminoActivo, setTerminoActivo] = useState("");

    // Destino pendiente para desplazar la vista tras cerrar los resultados
    // cuando el enlace apunta a una sección de la página actual.
    const [destinoPendiente, setDestinoPendiente] = useState(null);

    const rutaAnteriorRef = useRef(pathname);

    // Al cambiar de página, la búsqueda se limpia para mostrar la nueva sección.
    useEffect(() => {
        if (rutaAnteriorRef.current === pathname) return;
        rutaAnteriorRef.current = pathname;
        setConsulta("");
        setTerminoActivo("");
        setDestinoPendiente(null);
    }, [pathname]);

    const resultados = useMemo(() => buscarEnIndice(terminoActivo), [terminoActivo]);

    const ejecutarBusqueda = () => {
        const termino = consulta.trim();
        setTerminoActivo(termino);
        setDestinoPendiente(null);
    };

    const limpiarBusqueda = () => {
        setConsulta("");
        setTerminoActivo("");
        setDestinoPendiente(null);
    };

    const irAResultado = (ruta) => {
        setConsulta("");
        setTerminoActivo("");
        setDestinoPendiente(ruta);
    };

    const valor = {
        consulta,
        setConsulta,
        terminoActivo,
        buscando: terminoActivo.length > 0,
        resultados,
        ejecutarBusqueda,
        limpiarBusqueda,
        destinoPendiente,
        setDestinoPendiente,
        irAResultado,
    };

    return <BusquedaContexto.Provider value={valor}>{children}</BusquedaContexto.Provider>;
}

export function useBusqueda() {
    const contexto = useContext(BusquedaContexto);

    if (!contexto) {
        throw new Error("useBusqueda debe usarse dentro de ProveedorBusqueda");
    }

    return contexto;
}
