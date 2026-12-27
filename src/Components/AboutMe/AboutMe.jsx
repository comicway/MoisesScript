const AboutMe = () => {
    return (
        <>
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-5 mt-24">
                <section className="container mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
                        <div className="p-5">
                            <img src="/asset/img/moisescontreras.webp" alt="" />
                        </div>
                        <div className="p-5 sm:col-span-3">
                            <p className="font-Inter text-letrablanca text-lg mb-4">Desde el 2011, he diseñado páginas web para diversos mercados, como tecnología, salud y entretenimiento. Mi especialidad es el diseño UI y la maquetación frontend, utilizando diversas tecnologías; React JS, Tailwindcss, Bootstrap y Material Design.</p>
                            <p className="font-Inter text-letrablanca text-lg mb-4">En los últimos años, me he centrado en el comercio electrónico, gestionando grandes sitios web en Wordpress y Shopify. Además, he aplicado metodologías como Lean UX, Design Thinking y Growth Marketing, transformando mis proyectos digitales de manera positiva y rentable.</p>
                            <p className="font-Inter text-letrablanca text-lg mb-4">Me considero un apasionado del diseño de interfaces gráficas centradas en el usuario, sin descuidar los objetivos de la organización. Soy una persona tranquila y paciente, dispuesto a ayudar en lo que necesites.</p>
                            <p className="font-Inter text-letrablanca text-lg">Te invito a revisar mi currículum y, posteriormente, explorar mi portafolio con mis proyectos más impactantes y recientes.</p>
                            <a
                                href="/asset/img/CV-2026-V6-Moises-Contreras-Informatica.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 flex w-full cursor-pointer items-center justify-end gap-2.5 text-letrablanca transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                            >
                                <svg
                                    viewBox="0 0 20 22"
                                    className="h-[22px] w-[20px]"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M9.75 0C9.94891 0 10.1397 0.0855506 10.2803 0.237832C10.421 0.390113 10.5 0.596651 10.5 0.812009V13.4685L13.72 9.9823C13.7887 9.90252 13.8715 9.83853 13.9635 9.79415C14.0555 9.74977 14.1548 9.7259 14.2555 9.72398C14.3562 9.72206 14.4562 9.74211 14.5496 9.78295C14.643 9.82379 14.7278 9.88458 14.799 9.96169C14.8703 10.0388 14.9264 10.1306 14.9641 10.2318C15.0018 10.3329 15.0204 10.4412 15.0186 10.5502C15.0168 10.6592 14.9948 10.7667 14.9538 10.8663C14.9128 10.966 14.8537 11.0556 14.78 11.1299L10.28 16.002C10.1394 16.1541 9.94875 16.2395 9.75 16.2395C9.55125 16.2395 9.36063 16.1541 9.22 16.002L4.72 11.1299C4.64631 11.0556 4.58721 10.966 4.54622 10.8663C4.50523 10.7667 4.48319 10.6592 4.48141 10.5502C4.47963 10.4412 4.49816 10.3329 4.53588 10.2318C4.5736 10.1306 4.62974 10.0388 4.70096 9.96169C4.77218 9.88458 4.85701 9.82379 4.9504 9.78295C5.04379 9.74211 5.14382 9.72206 5.24452 9.72398C5.34523 9.7259 5.44454 9.74977 5.53654 9.79415C5.62854 9.83853 5.71134 9.90252 5.78 9.9823L9 13.4685V0.812009C9 0.596651 9.07902 0.390113 9.21967 0.237832C9.36032 0.0855506 9.55109 0 9.75 0ZM0.75 14.6162C0.948912 14.6162 1.13968 14.7017 1.28033 14.854C1.42098 15.0063 1.5 15.2128 1.5 15.4282V17.8642C1.5 18.2949 1.65804 18.708 1.93934 19.0126C2.22064 19.3171 2.60218 19.4882 3 19.4882H16.5C16.8978 19.4882 17.2794 19.3171 17.5607 19.0126C17.842 18.708 18 18.2949 18 17.8642V15.4282C18 15.2128 18.079 15.0063 18.2197 14.854C18.3603 14.7017 18.5511 14.6162 18.75 14.6162C18.9489 14.6162 19.1397 14.7017 19.2803 14.854C19.421 15.0063 19.5 15.2128 19.5 15.4282V17.8642C19.5 18.7256 19.1839 19.5518 18.6213 20.1609C18.0587 20.77 17.2956 21.1122 16.5 21.1122H3C2.20435 21.1122 1.44129 20.77 0.87868 20.1609C0.316071 19.5518 0 18.7256 0 17.8642V15.4282C0 15.2128 0.0790175 15.0063 0.21967 14.854C0.360322 14.7017 0.551088 14.6162 0.75 14.6162Z"
                                        fill="currentColor"
                                    />
                                </svg>
                                <span className="font-Inter font-bold text-18">Descargar CV</span>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
export default AboutMe
