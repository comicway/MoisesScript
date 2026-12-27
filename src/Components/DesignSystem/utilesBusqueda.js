// Utilidades de búsqueda: patrón tolerante a tildes para resaltar coincidencias
// en el texto original y extracción de un extracto alrededor de la palabra buscada.

const VARIANTES = {
    a: "aáàä",
    e: "eéèë",
    i: "iíìï",
    o: "oóòö",
    u: "uúùü",
    n: "nñ",
    c: "cç",
};

function escaparRegex(caracter) {
    return caracter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Construye una expresión regular (con un grupo de captura) que encuentra
// cualquiera de las palabras buscadas sin distinguir mayúsculas ni tildes.
export function crearRegexBusqueda(consulta = "") {
    const palabras = consulta
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((palabra) =>
            Array.from(palabra)
                .map((caracter) => {
                    const base = caracter
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .toLowerCase();
                    return VARIANTES[base] ? `[${VARIANTES[base]}]` : escaparRegex(caracter);
                })
                .join("")
        )
        .filter(Boolean)
        // Primero las palabras más largas para priorizar coincidencias completas.
        .sort((a, b) => b.length - a.length);

    if (palabras.length === 0) return null;

    return new RegExp(`(${palabras.join("|")})`, "gi");
}

// Crea un extracto del texto alrededor de la primera coincidencia.
export function crearExtracto(texto = "", consulta = "", antes = 75, despues = 115) {
    const limpio = texto.replace(/\s+/g, " ").trim();
    const regex = crearRegexBusqueda(consulta);

    if (!regex) {
        return limpio.length > antes + despues ? `${limpio.slice(0, antes + despues)}…` : limpio;
    }

    const coincidencia = regex.exec(limpio);

    if (!coincidencia) {
        return limpio.length > antes + despues ? `${limpio.slice(0, antes + despues)}…` : limpio;
    }

    let desde = Math.max(0, coincidencia.index - antes);
    let hasta = Math.min(limpio.length, coincidencia.index + coincidencia[0].length + despues);

    // Ajusta los bordes para no cortar palabras a la mitad.
    if (desde > 0) {
        const espacio = limpio.indexOf(" ", desde);
        if (espacio !== -1 && espacio < coincidencia.index) desde = espacio + 1;
    }

    if (hasta < limpio.length) {
        const espacio = limpio.lastIndexOf(" ", hasta);
        if (espacio > coincidencia.index + coincidencia[0].length) hasta = espacio;
    }

    const extracto = limpio.slice(desde, hasta);
    return `${desde > 0 ? "…" : ""}${extracto}${hasta < limpio.length ? "…" : ""}`;
}

// Divide el texto en partes para poder resaltar las coincidencias con <mark>.
// Los elementos en posiciones impares son coincidencias (grupo de captura).
export function dividirCoincidencias(texto = "", consulta = "") {
    const regex = crearRegexBusqueda(consulta);
    if (!regex) return [texto];
    return texto.split(regex);
}
