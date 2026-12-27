// Contenido de la página Introducción del sistema SIX-Script.
// El frame de Figma viene vacío: esta lámina se construye con los estilos
// reales del sistema (título naranjo Oswald, subtítulo blanco, línea celeste,
// párrafo Inter y cards con borde naranjo).

const bloques = [
    {
        titulo: "Principios de marca",
        texto: "El círculo de oro, el tono y la voz definen el porqué, el cómo y el qué de cada decisión.",
    },
    {
        titulo: "Fundamentos",
        texto: "Tokens, colores, tipografías, spacing e imágenes: las piezas base que dan coherencia al sistema.",
    },
    {
        titulo: "Componentes",
        texto: "Átomos, moléculas y organismos reutilizables, construidos sobre los tokens fundamentales.",
    },
];

export default function IntroContent() {
    return (
        <div className="relative overflow-hidden">
            {/* Gradiente sutil del hero, como en las páginas interiores del sistema */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[412px] bg-[linear-gradient(86.5deg,rgba(69,97,115,0.58)_0%,rgba(69,97,115,0.08)_100%)]"
            />

            <section className="relative px-6 pb-24 pt-12 sm:px-10 lg:pb-[111px] lg:pl-[37px] lg:pr-[39px] lg:pt-[51px]">
                <h1 className="font-Oswald text-[clamp(48px,6.9vw,94px)] font-medium uppercase leading-[1.157] text-naranjo">
                    Introducción
                </h1>

                <p className="mt-1 font-Oswald text-[clamp(28px,3.44vw,47px)] font-medium leading-[1.157] tracking-[-0.025em] text-letrablanca">
                    El punto de partida del sistema de diseño
                </p>

                <div className="mt-2 h-px w-full max-w-[999px] bg-azulbrillante" />

                <p className="mt-5 max-w-[1001px] font-Inter text-[18px] font-normal leading-[1.6] text-white">
                    SIX-Script es el sistema de diseño de Moises Script. Nace para documentar y unificar las
                    decisiones de diseño y código que uso en mis productos digitales: color, tipografía,
                    espaciados, componentes y accesibilidad.
                </p>

                <p className="mt-4 max-w-[1001px] font-Inter text-[18px] font-normal leading-[1.6] text-white">
                    Su propósito es construir interfaces coherentes, accesibles y rápidas de implementar. Cada
                    decisión está respaldada por tokens y documentada para que el diseño y el desarrollo
                    compartan el mismo lenguaje.
                </p>

                <h2 id="estructura-del-sistema" className="scroll-mt-[72px] min-[1200px]:scroll-mt-0 mt-12 font-Oswald text-[36px] font-medium leading-[1.2] text-letrablanca">
                    Estructura del sistema
                </h2>

                <div className="mt-6 grid max-w-[1001px] gap-6 md:grid-cols-3">
                    {bloques.map((bloque) => (
                        <article
                            key={bloque.titulo}
                            className="rounded-[16px] border border-naranjo p-6 lg:p-[28px]"
                        >
                            <h3 className="font-Oswald text-[28px] font-medium leading-[1.15] text-naranjo">
                                {bloque.titulo}
                            </h3>
                            <p className="mt-3 font-Inter text-[17px] font-normal leading-[1.6] text-white">
                                {bloque.texto}
                            </p>
                        </article>
                    ))}
                </div>

                <p className="mt-8 max-w-[1001px] font-Inter text-[18px] font-normal leading-[1.6] text-white">
                    Este documento es el punto de partida: recorre los principios de marca, los fundamentos y
                    los componentes en el orden propuesto para entender cómo se conectan entre sí.
                </p>
            </section>
        </div>
    );
}
