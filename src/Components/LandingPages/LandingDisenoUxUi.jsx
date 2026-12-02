"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "axios";

/*
 * Embudo de la landing de Diseño UX/UI (AIDA + PAS):
 * 1. Hero / promesa ....... Atención + claridad del servicio
 * 2. Dolores .............. Problema (señales de un producto sin UX)
 * 3. Banda de costo ....... Agitación (qué pasa si no se corrige)
 * 4. Servicios ............ Solución concreta (UX, UI y desarrollo)
 * 5. Método ............... Cómo se trabaja, paso a paso
 * 6. Autoridad ............ Quién está detrás
 * 7. Entregables .......... Qué recibe el cliente
 * 8. FAQ .................. Objeciones
 * 9. Formulario ........... Conversión (#cotizar)
 * 10. Cierre .............. Último CTA
 */

// Normaliza los valores antes de validar y enviar: evita que un campo con solo
// espacios pase la validación del navegador y falle después en el servidor.
const limpiar = (valor) => String(valor ?? "").trim();

const validate = (values) => {
    const errors = {};
    const nombre = limpiar(values.nombre);
    const telefono = limpiar(values.telefono);
    const email = limpiar(values.email);
    const about = limpiar(values.about);

    if (!nombre) {
        errors.nombre = "El nombre es obligatorio";
    } else if (!/^[\p{L}\s.'-]+$/u.test(nombre)) {
        errors.nombre = "El nombre solo puede contener letras";
    }

    if (!telefono) {
        errors.telefono = "El teléfono es obligatorio";
    } else if (!/^[\d\s()+.-]+$/.test(telefono)) {
        errors.telefono = "El teléfono solo puede contener números y los signos + ( ) . -";
    } else if (telefono.replace(/\D/g, "").length < 7) {
        errors.telefono = "Ingresa un teléfono válido (mínimo 7 dígitos)";
    }

    if (!email) {
        errors.email = "El email es obligatorio";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
        errors.email = "Ingresa un email válido, por ejemplo nombre@dominio.cl";
    }

    if (!about) {
        errors.about = "Cuéntame brevemente tu proyecto";
    }

    return errors;
};

// Señales de que el producto necesita orden UX (PAS - Problema)
const DOLORES = [
    {
        titulo: "El producto se ve bien, pero nadie lo entiende",
        texto: "Los usuarios se pierden, preguntan lo mismo al soporte y abandonan antes de terminar. No es un problema de estética: es un problema de arquitectura y de flujo.",
    },
    {
        titulo: "Cada cambio se decide por opiniones",
        texto: "Sin investigación ni evidencia, gana quien habla más fuerte en la reunión. El equipo rediseña una y otra vez lo mismo sin saber qué falla realmente.",
    },
    {
        titulo: "Hay pantallas, pero no un sistema",
        texto: "Cada pantalla se resuelve por separado: colores distintos, botones distintos, componentes duplicados. El desarrollo se vuelve más lento y la marca pierde consistencia.",
    },
    {
        titulo: "Tienes una idea y no sabes cómo validarla",
        texto: "Meses de desarrollo y presupuesto invertido en algo que nadie pidió. Sin prototipos ni pruebas, el primer aprendizaje llega cuando ya es caro corregir.",
    },
];

// Servicios ofrecidos
const SERVICIOS = [
    {
        etiqueta: "01 / Investigación y estrategia",
        titulo: "Diseño UX",
        descripcion:
            "Entiendo a las personas, el negocio y el contexto antes de dibujar una sola pantalla. Trabajo desde el descubrimiento hasta la validación con usuarios reales.",
        items: [
            "Investigación con usuarios",
            "Pruebas de usabilidad",
            "Prototipado de alta y baja fidelidad",
            "Arquitectura de información",
            "Journey map",
            "Proto personas y user personas",
            "Taskflow",
            "Wireframes",
            "Atomic Design",
            "Desk research y benchmarking",
            "Geralflow",
            "Matriz de factibilidad, viabilidad y deseabilidad",
        ],
        nota: "Me adapto al método que mejor calce con tu equipo: Doble Diamante, Design Thinking o Lean UX.",
    },
    {
        etiqueta: "02 / Interfaz y sistema",
        titulo: "Diseño UI",
        descripcion:
            "Convierto la estrategia en interfaces claras, consistentes y listas para construir. No entrego pantallas sueltas: entrego un sistema que escala.",
        items: [
            "Diseño de interfaces para productos digitales",
            "Trabajo colaborativo en Figma",
            "Sistema de diseño y librerías de componentes",
            "Documentación en Storybook",
            "Estados, errores y casos borde",
            "Handoff listo para desarrollo",
        ],
        nota: "Cada componente queda documentado para que el equipo pueda reutilizarlo sin depender de mí.",
    },
    {
        etiqueta: "03 / Validación en producción",
        titulo: "Desarrollo de MVP",
        descripcion:
            "Llevo la idea a un producto real en producción para validar el negocio con usuarios, no con diapositivas. Construyo rápido, mido y itero.",
        items: [
            "MVP funcional en producción",
            "Next.js, React y Tailwind CSS",
            "Formularios, analítica y medición de conversiones",
            "Iteración sobre feedback real",
            "Base técnica preparada para escalar",
        ],
        nota: "El objetivo del MVP no es tener todo: es aprender lo máximo con el menor riesgo.",
    },
];

// Método de trabajo (Design Thinking en 5 etapas)
const PASOS = [
    {
        numero: "01",
        titulo: "Empatizar",
        texto: "Investigo a las personas y su contexto con entrevistas, observación y desk research. Busco necesidades, frustraciones y motivaciones reales, no supuestos.",
        columnas: "md:col-span-2",
    },
    {
        numero: "02",
        titulo: "Definir",
        texto: "Sintetizo los hallazgos en insights, personas y mapas de experiencia. Del ruido de la investigación sale un problema concreto, priorizado y medible.",
        columnas: "md:col-span-2",
    },
    {
        numero: "03",
        titulo: "Idear",
        texto: "Genero y priorizo soluciones con dinámicas de ideación y la matriz de factibilidad, viabilidad y deseabilidad. Exploramos alternativas antes de elegir una.",
        columnas: "md:col-span-2",
    },
    {
        numero: "04",
        titulo: "Prototipar",
        texto: "Convierto las ideas en artefactos tangibles: wireframes, flujos y prototipos navegables en Figma. Diseñamos lo mínimo necesario para aprender rápido.",
        columnas: "md:col-span-3",
    },
    {
        numero: "05",
        titulo: "Testear",
        texto: "Pongo el prototipo frente a usuarios reales con pruebas de usabilidad. Observo, mido la fricción y refino la solución antes de pasar a desarrollo.",
        columnas: "md:col-span-3",
    },
];

// Entregables concretos
const ENTREGABLES = [
    {
        titulo: "Decisiones con evidencia",
        texto: "Investigación documentada y hallazgos priorizados. Sabes qué problema estás resolviendo y por qué.",
    },
    {
        titulo: "Prototipo navegable",
        texto: "Un flujo completo en Figma que puedes probar con usuarios y presentar a inversionistas o al equipo.",
    },
    {
        titulo: "Sistema de diseño",
        texto: "Componentes, tokens y documentación en Storybook para que desarrollo construya sin adivinar.",
    },
    {
        titulo: "Producto validado",
        texto: "Un MVP en producción con medición instalada, listo para aprender de usuarios reales.",
    },
];

// Objeciones frecuentes (FAQ)
const FAQS = [
    {
        pregunta: "¿Trabajas con ideas que todavía no existen?",
        respuesta: "Sí. De hecho, es el mejor momento para empezar. Puedo acompañarte desde la validación de la idea con desk research y prototipos hasta el desarrollo de un MVP en producción. Validar antes de construir ahorra tiempo y dinero.",
    },
    {
        pregunta: "¿Cuánto demora un proyecto de diseño UX/UI?",
        respuesta: "Depende del alcance. Una auditoría y un prototipo acotado pueden tomar de 2 a 3 semanas. Un proceso completo de investigación, diseño de interfaz y sistema de diseño suele tomar entre 6 y 10 semanas. En la primera conversación te entrego un rango claro por etapa.",
    },
    {
        pregunta: "¿Qué necesitas de mi parte para empezar?",
        respuesta: "Una reunión para entender el negocio, acceso a los usuarios o al equipo que los conoce, y el material existente (producto, datos, marca). Si no tienes investigación previa, la construimos desde cero.",
    },
    {
        pregunta: "¿Puedes trabajar con mi equipo de desarrollo actual?",
        respuesta: "Sí. Entrego archivos ordenados en Figma, componentes documentados en Storybook y especificaciones de estados, errores y responsive. También puedo sumarme al equipo como diseñador embebido y trabajar con sus ceremonias ágiles.",
    },
    {
        pregunta: "¿Cómo cobras?",
        respuesta: "Por proyecto o por etapa, con un alcance y entregables definidos antes de comenzar. No cobro por hora: cobro por resultados concretos. Así sabes desde el primer día qué vas a recibir y cuándo.",
    },
    {
        pregunta: "¿Qué herramientas usas?",
        respuesta: "Figma y FigJam para diseño y colaboración, Maze o pruebas moderadas para validación, Storybook para documentar componentes y Next.js, React y Tailwind CSS para desarrollo. Si tu equipo ya usa otras herramientas, me adapto.",
    },
];

const LandingDisenoUxUi = () => {
    const router = useRouter();
    const [currentText, setCurrentText] = useState("entiende");
    const texts = ["entiende", "usa", "recomienda", "elige"];
    const [mensajeEnvio, setMensajeEnvio] = useState("");

    // Precarga la página de agradecimiento para que la redirección sea instantánea
    useEffect(() => {
        router.prefetch("/diseno-ux-ui/gracias");
    }, [router]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentText((prevText) => {
                const currentIndex = texts.indexOf(prevText);
                const nextIndex = (currentIndex + 1) % texts.length;
                return texts[nextIndex];
            });
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <>
            {/* 1. HERO: propuesta de valor + CTA inmediato */}
            <div className="container mx-auto px-4">
                <p className="font-Oswald uppercase text-naranjo mt-5 sm:mt-28 text-[19px] tracking-wide">
                    Diseño UX/UI + Desarrollo de MVP
                </p>
                <h1 className="font-bold font-Oswald uppercase text-naranjo mt-2 text-[70px] sm:text-h1pagina leading-none sm:leading-normal">
                    Diseño productos digitales que la gente{" "}
                    <span className="text-azulbrillante border-b border-azulbrillante">{currentText}</span>
                </h1>
                <p className="text-white font-Inter font-medium text-[19px] max-w-3xl mt-10">
                    Investigo, diseño y desarrollo experiencias digitales completas: desde la estrategia y la
                    investigación hasta la interfaz y el MVP en producción. Menos suposiciones, más evidencia.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a
                        href="#cotizar"
                        className="inline-flex items-center justify-center h-[48px] px-8 border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] hover:bg-azulbrillante hover:text-fondoweb transition-colors"
                    >
                        Cotizar mi proyecto UX
                    </a>
                    <a
                        href="#servicios"
                        className="inline-flex items-center justify-center h-[48px] px-8 border-2 border-colorborder font-bold font-Inter text-letrablanca text-[15px] hover:border-azulbrillante transition-colors"
                    >
                        Ver los servicios
                    </a>
                </div>

                <p className="font-Inter text-letrablanca text-[15px] mt-3">
                    Respuesta en menos de 24 horas hábiles · Primera conversación sin costo
                </p>

                <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 mb-10 font-Inter font-medium text-letrablanca text-[15px]">
                    <li><span className="text-azulbrillante">✓</span> +6 años diseñando productos digitales</li>
                    <li><span className="text-azulbrillante">✓</span> UX/UI + desarrollo frontend en un solo perfil</li>
                    <li><span className="text-azulbrillante">✓</span> De la investigación al MVP en producción</li>
                </ul>
            </div>

            {/* 2. DOLORES: el visitante se reconoce en el problema */}
            <section id="problemas" className="container mx-auto mt-[80px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Si te pasa esto, estás perdiendo la inversión.
                </h2>
                <p className="font-Inter font-medium text-letrablanca text-[20px] text-center mt-4 max-w-3xl mx-auto">
                    La mayoría de los productos no falla por falta de funcionalidades. Falla porque nadie entiende
                    cómo usarlas.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-[45px]">
                    {DOLORES.map((dolor) => (
                        <div key={dolor.titulo} className="border border-colorborder p-5">
                            <h3 className="font-Oswald text-naranjo text-[25px] leading-tight">{dolor.titulo}</h3>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-2">{dolor.texto}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. BANDA DE AGITACIÓN: costo de no actuar */}
            <section className="mt-[80px] sm:mt-[160px] pt-[72px] pb-[65px] border-t-4 border-azulbrillante bg-[#D96E11]">
                <div className="container mx-auto px-4">
                    <h2 className="text-[#071226] font-medium font-Oswald text-[38px] sm:text-[55px] text-left leading-tight sm:leading-normal">
                        Una mala experiencia no aparece en el reporte. Aparece en el soporte, en el abandono y en la caja.
                    </h2>
                    <p className="font-Inter font-medium text-[#071226] text-[20px] mt-4">
                        Cada pantalla que el usuario no entiende es una venta, una suscripción o una recomendación
                        que se pierde. La buena noticia: se puede corregir antes de seguir construyendo.
                    </p>
                </div>
        </section>

        {/* 9. OFERTA + FORMULARIO: el paso de conversión */}
        <section
            id="cotizar"
            className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24 border-b-4 border-azulbrillante pb-40"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                    <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-left leading-tight">
                        Cuéntame qué quieres construir
                    </h2>
                    <p className="font-Inter font-medium text-letrablanca text-[20px] mt-4">
                        30 minutos sin costo para entender tu producto, tu equipo y el problema que necesitas
                        resolver. Sales con un plan claro, trabajes conmigo o no.
                    </p>
                    <p className="font-Oswald text-letrablanca text-[25px] mt-6">Qué recibes en la primera conversación:</p>
                    <ul className="font-Inter font-medium text-letrablanca text-[15px] mt-3 space-y-2">
                        <li><span className="text-azulbrillante">✓</span> Diagnóstico del estado actual de tu producto o idea.</li>
                        <li><span className="text-azulbrillante">✓</span> Las 3 mejoras de mayor impacto, ordenadas por prioridad.</li>
                        <li><span className="text-azulbrillante">✓</span> Alcance, etapas y tiempos estimados para tu proyecto.</li>
                        <li><span className="text-azulbrillante">✓</span> Recomendación honesta: qué hacer ahora y qué dejar para después.</li>
                    </ul>
                    <p className="font-Inter font-medium text-letrablanca text-[15px] mt-6 border-l-2 border-naranjo pl-4">
                        Atiendo un número limitado de proyectos al mes para mantener la calidad del trabajo. Si el
                        cupo está lleno, quedas en lista de espera.
                    </p>
                </div>

                <div>
                    <h3 className="text-naranjo font-light font-Oswald text-[40px] sm:text-[55px] text-left leading-tight">
                        Solicita tu cotización
                    </h3>
                    <h4 className="text-white font-light font-Oswald text-[23px] sm:text-[35px] text-left mt-[10px]">
                        Te contacto en menos de 24 horas hábiles:
                    </h4>
                    <Formik
                        initialValues={{
                            nombre: "",
                            telefono: "",
                            email: "",
                            about: "",
                        }}
                        validate={validate}
                        onSubmit={async (values, { setSubmitting, resetForm }) => {
                            setMensajeEnvio("");
                            try {
                                // Se envían los valores normalizados para que frontend y backend
                                // evalúen exactamente el mismo contenido.
                                const datos = {
                                    nombre: limpiar(values.nombre),
                                    telefono: limpiar(values.telefono),
                                    email: limpiar(values.email),
                                    about: limpiar(values.about),
                                };
                                const response = await axios.post("/api/sendEmail", datos);
                                // 200 OK → redirige a la página de agradecimiento
                                if (response.status === 200) {
                                    resetForm();
                                    router.push("/diseno-ux-ui/gracias");
                                    return;
                                }
                                setMensajeEnvio("No se pudo enviar el correo. Por favor, inténtalo de nuevo.");
                            } catch (error) {
                                // Error → se queda en la landing y muestra el mensaje
                                console.error("Error al enviar el email:", error);
                                setMensajeEnvio(
                                    error?.response?.data?.error ||
                                        "Hubo un error al enviar el correo. Por favor, inténtalo de nuevo o escríbeme directo por WhatsApp."
                                );
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting, errors, touched, submitCount }) => (
                            <Form noValidate>
                                <p className="font-Inter text-letrablanca text-[13px] mb-2 max-w-2xl mx-auto">
                                    <span className="text-naranjo">*</span> Todos los campos son obligatorios.
                                </p>
                                <div className="max-w-2xl w-full mx-auto">
                                    <label htmlFor="nombre" className="block font-Inter font-medium text-letrablanca text-[14px]">
                                        Nombre <span className="text-naranjo">*</span>
                                    </label>
                                    <Field
                                        id="nombre"
                                        name="nombre"
                                        type="text"
                                        placeholder="Tu nombre"
                                        autoComplete="name"
                                        required
                                        aria-required="true"
                                        aria-label="Nombre"
                                        aria-invalid={touched.nombre && errors.nombre ? "true" : "false"}
                                        aria-describedby={touched.nombre && errors.nombre ? "nombre-error" : undefined}
                                        className="mt-1 w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"
                                    />
                                </div>
                                <div id="nombre-error" role="alert" aria-live="polite" className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="nombre" />
                                </div>
                                <div className="max-w-2xl w-full mx-auto mt-[12px]">
                                    <label htmlFor="telefono" className="block font-Inter font-medium text-letrablanca text-[14px]">
                                        Teléfono <span className="text-naranjo">*</span>
                                    </label>
                                    <Field
                                        id="telefono"
                                        name="telefono"
                                        placeholder="+56 9 1234 5678"
                                        type="tel"
                                        autoComplete="tel"
                                        required
                                        aria-required="true"
                                        aria-label="Teléfono"
                                        aria-invalid={touched.telefono && errors.telefono ? "true" : "false"}
                                        aria-describedby={touched.telefono && errors.telefono ? "telefono-error" : undefined}
                                        className="mt-1 w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"
                                    />
                                </div>
                                <div id="telefono-error" role="alert" aria-live="polite" className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="telefono" />
                                </div>
                                <div className="max-w-2xl w-full mx-auto mt-[12px]">
                                    <label htmlFor="email" className="block font-Inter font-medium text-letrablanca text-[14px]">
                                        Email <span className="text-naranjo">*</span>
                                    </label>
                                    <Field
                                        id="email"
                                        name="email"
                                        placeholder="tu@email.com"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        aria-required="true"
                                        aria-label="Email"
                                        aria-invalid={touched.email && errors.email ? "true" : "false"}
                                        aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                                        className="mt-1 w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"
                                    />
                                </div>
                                <div id="email-error" role="alert" aria-live="polite" className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="email" />
                                </div>
                                <div className="max-w-2xl w-full mx-auto mt-[12px]">
                                    <label htmlFor="about" className="block font-Inter font-medium text-letrablanca text-[14px]">
                                        Cuéntame tu proyecto <span className="text-naranjo">*</span>
                                    </label>
                                    <Field
                                        id="about"
                                        name="about"
                                        placeholder="¿Qué producto tienes o quieres construir? ¿Cuál es el problema principal?"
                                        as="textarea"
                                        rows="4"
                                        required
                                        aria-required="true"
                                        aria-label="Comentario"
                                        aria-invalid={touched.about && errors.about ? "true" : "false"}
                                        aria-describedby={touched.about && errors.about ? "about-error" : undefined}
                                        className="mt-1 w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"
                                    />
                                </div>
                                <div id="about-error" role="alert" aria-live="polite" className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="about" />
                                </div>
                                {submitCount > 0 && Object.keys(errors).length > 0 && (
                                    <p role="alert" className="text-center mt-3 font-Inter font-medium text-[#BF3A0A] text-[14px]">
                                        Revisa los campos marcados antes de enviar.
                                    </p>
                                )}
                                <div className="flex justify-center">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="h-[48px] max-w-2xl w-full mt-[21px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] hover:bg-azulbrillante hover:text-fondoweb transition-colors disabled:opacity-50"
                                    >
                                        {isSubmitting ? "Enviando..." : "Solicitar cotización"}
                                    </button>
                                </div>
                                <p className="font-Inter text-letrablanca text-[15px] text-center mt-3">
                                    Tus datos no se comparten con terceros. Cero spam.
                                </p>
                                {mensajeEnvio && (
                                    <div aria-live="polite" className="text-center mt-4 font-Inter text-red-500">
                                        {mensajeEnvio}
                                    </div>
                                )}
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </section>

            {/* 4. SERVICIOS: la solución concreta */}
            <section id="servicios" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Tres formas de trabajar conmigo
                </h2>
                <p className="font-Inter font-medium text-letrablanca text-[20px] text-center mt-4 max-w-3xl mx-auto">
                    Puedes contratar una etapa puntual o el proceso completo, de la investigación al MVP.
                </p>

                <div className="grid grid-cols-1 gap-5 mt-[45px]">
                    {SERVICIOS.map((servicio) => (
                        <article key={servicio.titulo} className="border border-colorborder p-5 sm:p-8">
                            <p className="font-Oswald uppercase text-azulbrillante text-[15px] tracking-wide">
                                {servicio.etiqueta}
                            </p>
                            <h3 className="font-Oswald text-naranjo text-[40px] sm:text-[55px] mt-1 leading-none">
                                {servicio.titulo}
                            </h3>
                            <p className="font-Inter font-medium text-letrablanca text-[17px] mt-4 max-w-4xl">
                                {servicio.descripcion}
                            </p>

                            <ul className="flex flex-wrap gap-2 mt-6">
                                {servicio.items.map((item) => (
                                    <li
                                        key={item}
                                        className="border border-colorborder px-3 py-1.5 font-Inter font-medium text-letrablanca text-[14px]"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-6 border-l-2 border-naranjo pl-4">
                                {servicio.nota}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* 5. MÉTODO: proceso paso a paso */}
            <section id="metodo" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Un proceso claro, sin cajas negras
                </h2>
                <p className="font-Inter font-medium text-letrablanca text-[20px] text-center mt-4 max-w-3xl mx-auto">
                    Cinco etapas para pasar de la intuición a una solución validada. Sabes qué se hace en cada
                    fase, por qué se hace y qué evidencia la respalda.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-6 gap-5 mt-[45px]">
                    {PASOS.map((paso) => (
                        <div key={paso.numero} className={`border border-colorborder p-5 ${paso.columnas}`}>
                            <p className="font-Oswald text-azulbrillante text-[40px] leading-none">{paso.numero}</p>
                            <h3 className="font-Oswald text-letrablanca text-[25px] mt-2 leading-tight">{paso.titulo}</h3>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-2">{paso.texto}</p>
                        </div>
                    ))}
                </div>

                <div className="border border-colorborder p-5 mt-5">
                    <h3 className="font-Oswald text-naranjo text-[25px] leading-tight">
                        Me adapto al método que ya usa tu equipo
                    </h3>
                    <ul className="flex flex-wrap gap-2 mt-4">
                        {["Doble Diamante", "Lean UX", "Scrum", "Kanban", "Design Sprint"].map((metodo) => (
                            <li
                                key={metodo}
                                className="border border-colorborder px-3 py-1.5 font-Inter font-medium text-letrablanca text-[14px]"
                            >
                                {metodo}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* 6. AUTORIDAD: quién está detrás del servicio */}
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-5 mt-[80px] sm:mt-[160px]">
                <section className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
                        <div className="p-5">
                            <Image
                                src="/asset/img/moisescontreras.png"
                                alt="Moisés Contreras, diseñador UX/UI y desarrollador frontend"
                                width={360}
                                height={325}
                                className=""
                            />
                        </div>
                        <div className="p-5 sm:col-span-3">
                            <p className="font-Inter text-letrablanca text-lg mb-4">
                                Hola, soy Moisés. Llevo más de 6 años diseñando productos digitales y construyendo
                                interfaces, con experiencia en investigación, sistemas de diseño y desarrollo frontend.
                            </p>
                            <p className="font-Inter text-letrablanca text-lg mb-4">
                                No entrego pantallas sueltas. Entrego decisiones justificadas: por qué este flujo,
                                por qué este componente y qué evidencia lo respalda. Y si el proyecto lo necesita,
                                lo llevo yo mismo a producción.
                            </p>
                            <p className="font-Inter text-letrablanca text-lg mb-4">
                                Trabajo con emprendedores, startups y equipos de producto que necesitan claridad antes
                                de seguir invirtiendo en desarrollo. Mi compromiso es simple: transparencia en el
                                proceso y decisiones explicadas en español, no en siglas.
                            </p>
                            <a
                                href="#cotizar"
                                className="inline-flex items-center font-bold font-Inter text-azulbrillante text-[15px] border-b border-azulbrillante"
                            >
                                Cuéntame tu proyecto
                            </a>
                        </div>
                    </div>
                </section>
            </div>

            {/* 7. ENTREGABLES: qué recibe el cliente */}
            <section className="container mx-auto mt-[80px] sm:mt-[160px] px-4">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Qué te llevas al terminar
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-[45px]">
                    {ENTREGABLES.map((entregable) => (
                        <div key={entregable.titulo} className="border border-colorborder p-5">
                            <h3 className="font-Oswald text-letrablanca text-[25px] leading-tight">
                                {entregable.titulo}
                            </h3>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-2">
                                {entregable.texto}
                            </p>
                        </div>
                    ))}
                </div>
                <p className="font-Inter font-medium text-letrablanca text-[15px] text-center mt-6">
                    Cada proyecto se define contigo: no todos necesitan las cuatro etapas.
                </p>
            </section>

            {/* 8. FAQ: objeciones antes del CTA */}
            <section id="faq" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Preguntas antes de escribirme
                </h2>
                <div className="max-w-3xl mx-auto mt-[45px]">
                    {FAQS.map((faq) => (
                        <details key={faq.pregunta} className="group border-b border-colorborder py-4">
                            <summary className="flex justify-between items-start gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                                <span className="font-Oswald text-letrablanca text-[25px] leading-tight">
                                    {faq.pregunta}
                                </span>
                                <span
                                    className="font-Oswald text-naranjo text-[25px] leading-none group-open:hidden"
                                    aria-hidden="true"
                                >
                                    +
                                </span>
                                <span
                                    className="font-Oswald text-naranjo text-[25px] leading-none hidden group-open:block"
                                    aria-hidden="true"
                                >
                                    −
                                </span>
                            </summary>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-3">{faq.respuesta}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* 10. CIERRE: último CTA para quien llegó al final */}
            <section className="container mx-auto mt-[80px] sm:mt-[160px] mb-20 px-4">
                <div className="border-t border-colorborder pt-10 text-center">
                    <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center leading-tight">
                        Tu producto no necesita más pantallas. Necesita mejores decisiones
                    </h2>
                    <p className="font-Inter font-medium text-letrablanca text-[20px] mt-4 max-w-3xl mx-auto">
                        Cada semana sin claridad es desarrollo que se tira a la basura. Empecemos por entender qué
                        necesita realmente tu usuario.
                    </p>
                    <a
                        href="#cotizar"
                        className="inline-flex items-center justify-center h-[48px] px-8 mt-8 border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] hover:bg-azulbrillante hover:text-fondoweb transition-colors"
                    >
                        Cotizar mi proyecto UX
                    </a>
                </div>
            </section>
        </>
    );
};

export default LandingDisenoUxUi;
