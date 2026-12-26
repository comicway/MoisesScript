// Sección "Tokens" del sistema SIX-Script.
// Los datos provienen de las Variables Locales del documento de FigCraft
// (ver datosTokens.js) y se agrupan por secciones y grupos de tokens.

import { SECCIONES_TOKENS, TOTAL_TOKENS } from "./datosTokens";

// Devuelve el color de texto (oscuro o claro) con mayor contraste sobre un fondo hex.
const colorTextoContraste = (hex) => {
    if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return "#FFFFFF";

    const canal = (inicio) => {
        const c = parseInt(hex.slice(inicio, inicio + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };

    const luminancia = 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5);
    const contrasteOscuro = (luminancia + 0.05) / 0.05;
    const contrasteClaro = 1.05 / (luminancia + 0.05);

    return contrasteOscuro >= contrasteClaro ? "#071226" : "#FFFFFF";
};

// Descompone un borde semántico tipo "4px solid" en ancho y estilo.
const analizarBorde = (valor) => {
    const [ancho = "1px", estilo = "solid"] = String(valor).split(" ");
    return { ancho: parseInt(ancho, 10) || 1, estilo };
};

// Familias tipográficas del sistema y sus alternativas si no están cargadas.
const FAMILIAS = {
    Oswald: "'Oswald', sans-serif",
    Inter: "'Inter', sans-serif",
    "Bebas Neue": "'Bebas Neue', 'Oswald', sans-serif",
};

// Etiqueta con el valor del token para los ejemplos no cromáticos.
function ValorTexto({ children }) {
    return (
        <span className="inline-flex h-[30px] items-center whitespace-nowrap rounded-[2px] border border-azulbrillante/35 bg-fondobtnmenu/60 px-3 font-Inter text-[15px] leading-none text-letrablanca">
            {children}
        </span>
    );
}

// Representación visual de un valor según el tipo de token.
function EjemploToken({ tipo, valor, sufijo }) {
    switch (tipo) {
        case "color": {
            const texto = colorTextoContraste(valor);
            return (
                <span
                    className="flex h-[30px] w-[146px] items-center justify-center font-Inter text-[13px] font-medium leading-none"
                    style={{ backgroundColor: valor, color: texto }}
                    title={valor}
                >
                    {valor}
                </span>
            );
        }

        case "space": {
            // Barra proporcional al valor, con tope para no desbordar la columna.
            const ancho = Math.min(Number(valor), 110);
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="block h-[10px] shrink-0 rounded-[2px] bg-azulbrillante"
                        style={{ width: `${ancho}px` }}
                        aria-hidden="true"
                    />
                    <ValorTexto>
                        {valor}
                        {sufijo}
                    </ValorTexto>
                </span>
            );
        }

        case "radius": {
            const radio = Math.min(Number(valor), 9999);
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="block h-[30px] w-[56px] shrink-0 border border-azulbrillante bg-fondobtnmenu"
                        style={{ borderRadius: `${radio}px` }}
                        aria-hidden="true"
                    />
                    <ValorTexto>
                        {valor}
                        {sufijo}
                    </ValorTexto>
                </span>
            );
        }

        case "border-width":
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="block h-[30px] w-[56px] shrink-0 border-azulbrillante"
                        style={{ borderStyle: "solid", borderWidth: `${valor}px` }}
                        aria-hidden="true"
                    />
                    <ValorTexto>
                        {valor}
                        {sufijo}
                    </ValorTexto>
                </span>
            );

        case "border-style":
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="block h-[30px] w-[56px] shrink-0 border-2 border-azulbrillante"
                        style={{ borderStyle: valor }}
                        aria-hidden="true"
                    />
                    <ValorTexto>{valor}</ValorTexto>
                </span>
            );

        case "border": {
            const { ancho, estilo } = analizarBorde(valor);
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="block h-[30px] w-[56px] shrink-0 border-azulbrillante"
                        style={{ borderWidth: `${ancho}px`, borderStyle: estilo }}
                        aria-hidden="true"
                    />
                    <ValorTexto>{valor}</ValorTexto>
                </span>
            );
        }

        case "font-family":
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="text-[24px] leading-none text-letrablanca"
                        style={{ fontFamily: FAMILIAS[valor] || valor }}
                        aria-hidden="true"
                    >
                        Aa
                    </span>
                    <ValorTexto>{valor}</ValorTexto>
                </span>
            );

        case "font-weight":
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="font-Inter text-[24px] leading-none text-letrablanca"
                        style={{ fontWeight: Number(valor) }}
                        aria-hidden="true"
                    >
                        Aa
                    </span>
                    <ValorTexto>{valor}</ValorTexto>
                </span>
            );

        case "font-size":
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="font-Inter leading-none text-letrablanca"
                        style={{ fontSize: `${Math.min(Number(valor), 36)}px` }}
                        aria-hidden="true"
                    >
                        Aa
                    </span>
                    <ValorTexto>
                        {valor}
                        {sufijo}
                    </ValorTexto>
                </span>
            );

        case "line-height": {
            const interlineado = Number(valor) / 100;
            return (
                <span className="flex items-center gap-3">
                    <span
                        className="font-Inter text-[13px] text-letrablanca"
                        style={{ lineHeight: interlineado }}
                        aria-hidden="true"
                    >
                        Aa
                        <br />
                        Aa
                    </span>
                    <ValorTexto>
                        {valor}
                        {sufijo}
                    </ValorTexto>
                </span>
            );
        }

        default:
            return (
                <ValorTexto>
                    {valor}
                    {sufijo}
                </ValorTexto>
            );
    }
}

// Tabla de tokens de un grupo: cabecera de columnas y filas.
function TablaTokens({ grupo }) {
    return (
        <div>
            <h3 className="font-Oswald text-[23px] font-medium leading-[1.2] text-azulbrillante">
                {grupo.titulo}
            </h3>

            <div className="mt-3 max-w-[1001px] overflow-x-auto overflow-y-hidden">
                <div className="min-w-[820px]">
                    {/* Cabecera de columnas */}
                    <div className="grid h-[60px] grid-cols-[minmax(0,1fr)_190px_260px] items-center border-b-2 border-azulbrillante bg-[linear-gradient(45deg,#456173_1.4%,rgba(69,97,115,0.47)_100%)] font-Inter text-[19px] font-normal leading-[1.6] text-letrablanca">
                        <span className="pl-[48px]">Token</span>
                        <span>Ejemplo</span>
                        <span className="text-center">Descripción</span>
                    </div>

                    {/* Filas de tokens */}
                    <div className="mt-5 flex flex-col gap-[18px]">
                        {grupo.filas.map(([token, tipo, valor, sufijo, alias, descripcion]) => (
                            <div
                                key={token}
                                className="grid grid-cols-[minmax(0,1fr)_190px_260px] items-center font-Inter text-[19px] font-normal leading-[1.6] text-white"
                            >
                                <span className="whitespace-nowrap pr-4">{`{${token}}`}</span>

                                <span className="flex items-center">
                                    <EjemploToken tipo={tipo} valor={valor} sufijo={sufijo} />
                                </span>

                                <span className="text-center text-[17px] leading-[1.4]">
                                    {descripcion ? (
                                        <span className="block text-white">{descripcion}</span>
                                    ) : null}
                                    {alias ? (
                                        <span className="block font-Inter text-[15px] text-azulbrillante">
                                            → {`{${alias}}`}
                                        </span>
                                    ) : null}
                                    {!descripcion && !alias ? (
                                        <span className="text-white/60">----</span>
                                    ) : null}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Tokens() {
    return (
        <div className="relative overflow-hidden">
            {/* Gradiente del hero */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[364px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[100px] lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium leading-[1.157] text-naranjo">
                    Tokens
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    Nomenclaturas del sistema
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-5 max-w-[1001px] font-Inter text-[19px] font-normal leading-[1.6] text-white">
                    Gracias al sistema de nomenclatura Style Dictionary, podemos hacer que los
                    estilos del sistema sean escalables a diferentes tecnologías y plataformas.
                </p>

                <p className="mt-2 max-w-[1001px] font-Inter text-[15px] font-light leading-[1.4] text-azulbrillante">
                    {TOTAL_TOKENS} tokens organizados en {SECCIONES_TOKENS.length} categorías.
                </p>

                {/* Secciones de tokens */}
                {SECCIONES_TOKENS.map((seccion, indice) => (
                    <section
                        key={seccion.id}
                        id={seccion.id}
                        aria-labelledby={`titulo-${seccion.id}`}
                        className={`max-w-[1001px] scroll-mt-6 overflow-hidden ${
                            indice === 0 ? "mt-16 lg:mt-[114px]" : "mt-16 lg:mt-[96px]"
                        }`}
                    >
                        <h2
                            id={`titulo-${seccion.id}`}
                            className="font-Oswald text-[clamp(30px,3vw,36px)] font-medium leading-[1.2] text-letrablanca"
                        >
                            {seccion.titulo}
                        </h2>

                        <div className="mt-6 flex flex-col gap-10">
                            {seccion.grupos.map((grupo) => (
                                <TablaTokens key={grupo.titulo} grupo={grupo} />
                            ))}
                        </div>
                    </section>
                ))}
            </section>
        </div>
    );
}
