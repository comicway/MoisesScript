// Sección "Círculo de Oro" del sistema SIX-Script.
// Contenido extraído del nodo de Figma "Circulo de Oro" (página 2376 / frame 2377).
// Diagrama de círculos concéntricos (Qué, Cómo, Porqué) conectado con las
// tres cajas descriptivas de la derecha.

const CAJAS = [
    {
        id: "que",
        texto: "Productora de productos digitales, indie studio.",
    },
    {
        id: "como",
        texto: "Productos digitales de alta calidad y profesionalismo, que logren resolver problemas del usuario.",
    },
    {
        id: "porque",
        texto: "Ayudar a los usuarios y clientes a encontrar un punto de bienestar por medio de la tecnología.",
    },
];

const CONECTORES = [
    // Vector 80 (Qué)
    { top: "6.43%", ancho: "47.3%", etiqueta: "Conector Qué" },
    // Vector 79 (Cómo)
    { top: "25.22%", ancho: "47.3%", etiqueta: "Conector Cómo" },
    // Vector 78 (Porqué)
    { top: "61.74%", ancho: "47.3%", etiqueta: "Conector Porqué" },
];

export default function CirculoOro() {
    return (
        <div id="circulo-de-oro" className="relative overflow-hidden">
            {/* Gradiente del hero, como en las páginas interiores del sistema */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[391px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[111px] lg:pl-[38px] lg:pr-[39px] lg:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium uppercase leading-[1.157] text-naranjo">
                    Círculo de Oro
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    El porqué, el cómo y el qué de la marca
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-11 max-w-[1001px] font-Inter text-[18px] font-normal leading-[1.6] text-white">
                    En este sistema de diseño inicié con el “círculo de oro”, porque considero que
                    es fundamental para poder construir una marca, sea personal o corporativa. Este
                    círculo es el cimiento sobre el cual se construirían, ladrillo por ladrillo, los
                    aspectos más relevantes del sistema de diseño.
                </p>

                {/* Diagrama + cajas descriptivas */}
                <div className="mt-14 max-w-[1001px] xl:mt-[203px]">
                    <div className="grid grid-cols-1 items-start gap-y-10 xl:grid-cols-[510fr_425fr] xl:gap-x-[6.6%]">
                        {/* Diagrama de círculos concéntricos */}
                        <div className="relative mx-auto aspect-square w-full max-w-[510px]">
                            {/* Círculo exterior (Qué) */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full border-[3px] border-naranjo"
                            />
                            {/* Círculo intermedio (Cómo) */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-[14%] rounded-full border-[3px] border-naranjo"
                            />
                            {/* Círculo interior (Porqué) */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-[32.5%] rounded-full border-[3px] border-naranjo bg-naranjo"
                            />

                            {/* Conectores horizontales del diagrama a las cajas (solo escritorio) */}
                            {CONECTORES.map((conector) => (
                                <span
                                    key={conector.etiqueta}
                                    aria-hidden="true"
                                    className="absolute left-[62.42%] hidden h-px bg-naranjo xl:block"
                                    style={{ top: conector.top, width: conector.ancho }}
                                >
                                    <span className="absolute -right-[1px] top-1/2 h-0 w-0 -translate-y-1/2 border-y-[4px] border-l-[7px] border-y-transparent border-l-naranjo" />
                                </span>
                            ))}

                            {/* Etiquetas de cada círculo */}
                            <span className="absolute left-1/2 top-[3.5%] z-10 -translate-x-1/2 font-Oswald text-[clamp(22px,2.6vw,36px)] font-medium leading-none text-naranjo">
                                Qué
                            </span>
                            <span className="absolute left-1/2 top-[22%] z-10 -translate-x-1/2 font-Oswald text-[clamp(22px,2.6vw,36px)] font-medium leading-none text-naranjo">
                                Cómo
                            </span>
                            <span className="absolute left-1/2 top-[45%] z-10 -translate-x-1/2 font-Oswald text-[clamp(22px,2.6vw,36px)] font-medium leading-none text-fondoweb">
                                Porqué
                            </span>
                        </div>

                        {/* Cajas de información */}
                        <div className="flex w-full flex-col items-stretch gap-5 xl:mt-[-7px] xl:gap-0">
                            <article className="flex min-h-[82px] items-center justify-center rounded-[16px] border border-naranjo px-6 py-3 text-center xl:px-[58px] xl:py-3">
                                <p className="font-Inter text-[16px] font-normal leading-[1.6] text-white lg:text-[17px] xl:text-[19px]">
                                    {CAJAS[0].texto}
                                </p>
                            </article>

                            <article className="flex min-h-[111px] items-center justify-center rounded-[16px] border border-naranjo px-6 py-4 text-center xl:mt-[27px] xl:px-[29px] xl:py-[10px]">
                                <p className="font-Inter text-[16px] font-normal leading-[1.6] text-white lg:text-[17px] xl:text-[19px]">
                                    {CAJAS[1].texto}
                                </p>
                            </article>

                            <article className="flex min-h-[111px] items-center justify-center rounded-[16px] border border-naranjo px-6 py-4 text-center xl:mt-[46px] xl:px-[29px] xl:py-[10px]">
                                <p className="font-Inter text-[16px] font-normal leading-[1.6] text-white lg:text-[17px] xl:text-[19px]">
                                    {CAJAS[2].texto}
                                </p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
