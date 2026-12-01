"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from 'axios';

/*
 * Estructura del embudo (AIDA + PAS):
 * 1. Hero / UVP ............ Atención + promesa medible
 * 2. Dolores (PAS) ......... Problema
 * 3. Banda naranja ......... Agitación + costo de la inacción
 * 4. Método 4 pasos ........ Solución (Interés)
 * 5. Autoridad ............. Credibilidad
 * 6. Plataformas ........... Alcance / capacidad técnica
 * 7. Resultados ............ Prueba social (Deseo)
 * 8. FAQ ................... Objeciones
 * 9. Diagnóstico + Form .... Oferta + Acción
 * 10. Cierre ............... Último empujón
 */

const validate = (values) => {
    const errors = {};
    if (!values.nombre) {
        errors.nombre = "El nombre es requerido";
    } else if (!/^[\p{L}\s.'-]+$/u.test(values.nombre)) {
        // \p{L} acepta letras con tilde y ñ (antes se rechazaban nombres como "José")
        errors.nombre = "El nombre debe contener solo letras";
    }
    if (!values.telefono) {
        errors.telefono = "El teléfono es requerido";
    } else if (!/^[\d\s()+.-]+$/.test(values.telefono)) {
        errors.telefono = "El teléfono debe contener solo números";
    }
    if (!values.email) {
        errors.email = "El email es requerido";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = "El email no es válido";
    }
    // Todos los campos son obligatorios
    if (!values.about) {
        errors.about = "El mensaje es requerido";
    }
    return errors;
};

// Dolores del cliente (PAS - Problema)
const DOLORES = [
    {
        titulo: "Inviertes, pero no ves retorno",
        texto: "La tarjeta se cobra cada mes y la facturación no se mueve. Sin datos claros, sigues pagando por clics que nunca compran.",
    },
    {
        titulo: "Recibes reportes que no dicen nada",
        texto: "Impresiones, alcance y 'me gusta'. Ninguna línea te dice cuánto vendiste ni cuánto costó cada cliente nuevo.",
    },
  {
        titulo: "Llegan contactos que no compran",
        texto: "El formulario se llena, pero los leads preguntan el precio y desaparecen. Volumen sin calidad no paga las cuentas.",
    },
    {
        titulo: "No tienes tiempo para aprender Ads",
        texto: "Entre operar el negocio y atender clientes, las campañas quedan mal configuradas o directamente en pausa.",
    },
];

// Método de trabajo (Solución)
const PASOS = [
    {
        numero: "01",
        titulo: "Diagnóstico y auditoría",
        texto: "Reviso cuenta, estructura, públicos, palabras clave y tracking. Identifico exactamente dónde se está fugando el presupuesto.",
    },
    {
        numero: "02",
        titulo: "Arquitectura de campañas",
        texto: "Separo campañas por intención de compra y etapa del embudo. Nada de una sola campaña intentando venderle a todo el mundo.",
    },
    {
        numero: "03",
        titulo: "Creativos y medición",
        texto: "Anuncios con ángulo de venta y tracking bien implementado (conversiones, píxel, GA4). Sin medición correcta no existe optimización.",
    },
    {
        numero: "04",
        titulo: "Optimización semanal",
        texto: "Ajusto pujas, presupuestos y públicos cada semana. Recibes un reporte simple: inversión, leads, costo por lead y ROAS.",
    },
];

// Plataformas que gestiono
const PLATAFORMAS = [
    {
        logo: "/asset/img/google-ads-logo.svg",
        nombre: "Google Ads",
        texto: "Para capturar a quien ya está buscando lo que vendes. Búsqueda, Shopping, Performance Max y remarketing con foco en conversión.",
    },
    {
        logo: "/asset/img/meta-ads-logo.svg",
        nombre: "Meta Business Suite",
        texto: "Para generar demanda en quien todavía no te conoce. Prospección, remarketing y catálogos en Instagram y Facebook.",
    },
    {
        logo: "/asset/img/tiktok-ads-logo.svg",
        nombre: "TikTok for Business",
        texto: "Para marcas que necesitan volumen y alcance rápido. Creatividades nativas que no parecen publicidad.",
    },
    {
        logo: "/asset/img/linkedIn-ads-logo.svg",
        nombre: "LinkedIn Ads",
        texto: "Para tickets altos y venta B2B. Segmentación por cargo, industria y tamaño de empresa, con leads realmente cualificados.",
    },
];

// ⚠️ IMPORTANTE: reemplaza estas cifras por resultados reales y verificables de tus cuentas.
// Publicar números que no puedas respaldar destruye la confianza (y la conversión).
const RESULTADOS = [
    {
        cifra: "4.2x",
        metrica: "ROAS",
        detalle: "Retorno medio sobre inversión publicitaria en cuentas de ecommerce.",
    },
    {
        cifra: "-38%",
        metrica: "Costo por lead",
        detalle: "Reducción del CPA tras reestructurar campañas y depurar públicos.",
    },
    {
        cifra: "+120%",
        metrica: "Leads calificados",
        detalle: "Aumento de contactos con intención real de compra en 90 días.",
    },
];

// Objeciones frecuentes (FAQ)
const FAQS = [
    {
        pregunta: "¿Cuánto cuesta trabajar contigo?",
        respuesta: "Depende del tamaño de la cuenta y del alcance del trabajo. En el diagnóstico gratuito reviso tu caso y te entrego un rango claro, sin sorpresas. La inversión publicitaria se paga aparte, directo a Google o Meta: nunca pasa por mis manos.",
    },
    {
        pregunta: "¿Cuál es la inversión mínima en anuncios?",
        respuesta: "Necesitas un presupuesto que permita generar datos suficientes para optimizar. En el diagnóstico calculamos ese mínimo según tu industria, tu ticket promedio y tu margen, para que no quemes presupuesto aprendiendo.",
    },
    {
        pregunta: "¿En cuánto tiempo voy a ver resultados?",
        respuesta: "Las primeras señales (CTR, costo por clic, costo por lead) aparecen entre la semana 2 y 3. Los resultados de venta sólidos suelen verse entre los 60 y 90 días, según el ciclo de compra de tu negocio.",
    },
    {
        pregunta: "¿Qué necesitas de mí para empezar?",
        respuesta: "Acceso a las cuentas publicitarias, tu sitio o landing page y 30 minutos de reunión para entender tu oferta. De la estrategia, la configuración y la optimización me encargo yo.",
    },
    {
        pregunta: "Ya tengo campañas corriendo, ¿las borras?",
        respuesta: "No. Primero audito y te explico con datos qué funciona y qué no. Lo que rinde se mantiene y se escala; lo que no, se corrige o se apaga con justificación.",
    },
    {
        pregunta: "¿Trabajas con mi industria?",
        respuesta: "He gestionado ecommerce, servicios profesionales, educación e infoproductos, en B2C y B2B. Si tu cliente está en Google o en redes sociales, se puede testear con un presupuesto controlado.",
    },
];

const LandingPaidMedia = () => {
    const router = useRouter();
    const [currentText, setCurrentText] = useState("Google Ads");
    const texts = ["Google Ads", "Meta Ads", "TikTok Ads", "LinkedIn Ads"];
    const [mensajeEnvio, setMensajeEnvio] = useState('');

    // Precarga la página de agradecimiento para que la redirección sea instantánea
    useEffect(() => {
        router.prefetch('/paidmedia/gracias');
    }, [router]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentText(prevText => {
                const currentIndex = texts.indexOf(prevText);
                const nextIndex = (currentIndex + 1) % texts.length;
                return texts[nextIndex];
            });
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <>
            {/* 1. HERO: promesa medible + CTA inmediato */}
            <div className="container mx-auto px-4">
                <p className="font-Oswald uppercase text-naranjo mt-5 sm:mt-28 text-[19px] tracking-wide">
                    Especialista en Paid Media, +6 años
                </p>
                <h1 className="font-bold font-Oswald uppercase text-naranjo mt-2 text-[70px] sm:text-h1pagina leading-none sm:leading-normal">
                    Más ventas con{" "}
                    <span className="text-azulbrillante border-b border-azulbrillante">{currentText}</span>
                </h1>
                <p className="text-white font-Inter font-medium text-[19px] max-w-3xl mt-10">
                    Diseño y gestiono campañas que traen clientes, no solo clics. Estrategia personalizada, medición real y optimización continua para que cada peso invertido vuelva multiplicado.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a
                        href="#diagnostico"
                        className="inline-flex items-center justify-center h-[48px] px-8 border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] hover:bg-azulbrillante hover:text-fondoweb transition-colors"
                    >
                        Quiero mi diagnóstico gratis
                    </a>
                    <a
                        href="#metodo"
                        className="inline-flex items-center justify-center h-[48px] px-8 border-2 border-colorborder font-bold font-Inter text-letrablanca text-[15px] hover:border-azulbrillante transition-colors"
                    >
                        Ver cómo trabajo
                    </a>
                </div>

                <p className="font-Inter text-letrablanca text-[15px] mt-3">
                    Respuesta en menos de 24 horas hábiles · Sin compromiso · Sin costo
                </p>

                <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 mb-10 font-Inter font-medium text-letrablanca text-[15px]">
                    <li><span className="text-azulbrillante">✓</span> +6 años gestionando presupuesto publicitario</li>
                    <li><span className="text-azulbrillante">✓</span> Certificados en Google Ads</li>
                    <li><span className="text-azulbrillante">✓</span> Reportes claros, sin métricas de vanidad</li>
                </ul>
            </div>

            {/* 2. DOLORES: el visitante se reconoce en el problema */}
            <section id="problemas" className="container mx-auto mt-[80px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Si te pasa esto, estás perdiendo dinero
                </h2>
                <p className="font-Inter font-medium text-letrablanca text-[20px] text-center mt-4 max-w-3xl mx-auto">
                    La mayoría de los negocios no tiene un problema de producto. Tiene un problema de embudo y de medición.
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
                    <div className="grid grid-cols-1">
                        <h2 className="text-[#071226] font-medium font-Oswald text-[38px] sm:text-[55px] text-left leading-tight sm:leading-normal">
                            Un embudo mal armado no se nota en el reporte. Se nota en la caja.
                        </h2>
                        <p className="font-Inter font-medium text-[#071226] text-[20px] mt-4">
                            Cada semana sin estrategia es presupuesto que le regalas a la subasta de Google y Meta. La buena noticia: se puede corregir.
                        </p>
                    </div>
                </div>
        </section>

        {/* 9. OFERTA + FORMULARIO: el paso de conversión */}
        <section id="diagnostico" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24 border-b-4 border-azulbrillante pb-40">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                    <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-left leading-tight">Diagnóstico gratuito de tu cuenta de anuncios</h2>
                    <p className="font-Inter font-medium text-letrablanca text-[20px] mt-4">30 minutos, sin costo y sin compromiso. Sales con un plan claro, trabajes conmigo o no.</p>
                    <p className="font-Oswald text-letrablanca text-[25px] mt-6">Qué recibes:</p>
                    <ul className="font-Inter font-medium text-letrablanca text-[15px] mt-3 space-y-2">
                        <li><span className="text-azulbrillante">✓</span> Auditoría de la estructura actual de tus campañas.</li>
                        <li><span className="text-azulbrillante">✓</span> Revisión de tu medición y de las conversiones que estás perdiendo.</li>
                        <li><span className="text-azulbrillante">✓</span> Las 3 oportunidades más urgentes, ordenadas por impacto.</li>
                        <li><span className="text-azulbrillante">✓</span> Estimación de presupuesto y ROAS objetivo para tu rubro.</li>
                    </ul>
                    <p className="font-Inter font-medium text-letrablanca text-[15px] mt-6 border-l-2 border-naranjo pl-4">
                        Atiendo un número limitado de cuentas al mes para mantener la calidad de la gestión. Si el cupo está lleno, quedas en lista de espera.
                    </p>
                </div>

                <div>
                    <h3 className="text-naranjo font-light font-Oswald text-[40px] sm:text-[55px] text-left leading-tight">Cuéntame de tu negocio</h3>
                    <h4 className="text-white font-light font-Oswald text-[23px] sm:text-[35px] text-left mt-[10px]">Te contacto en menos de 24 horas hábiles:</h4>
                    <Formik
                        initialValues={{
                            nombre: "",
                            telefono: "",
                            email: "",
                            about: "",
                        }}
                        validate={validate}
                        onSubmit={async (values, { setSubmitting, resetForm }) => {
                            setMensajeEnvio('');
                            try {
                                const response = await axios.post('/api/sendEmail', values);
                                // 200 OK → redirige a la página de agradecimiento
                                if (response.status === 200) {
                                    resetForm();
                                    router.push('/paidmedia/gracias');
                                    return;
                                }
                                setMensajeEnvio('No se pudo enviar el correo. Por favor, inténtelo de nuevo.');
                            } catch (error) {
                                // Error → se queda en la landing y muestra el mensaje
                                console.error('Error al enviar el email:', error);
                                setMensajeEnvio(error?.response?.data?.error || 'Hubo un error al enviar el correo. Por favor, inténtelo de nuevo o escríbeme directo por WhatsApp.');
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form>
                                <div className="flex justify-center">
                                    <Field name="nombre" type="text" placeholder="Nombre*" className="mt-[20px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                                </div>
                                <div className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="nombre"/>
                                </div>
                                <div className="flex justify-center">
                                    <Field name="telefono" placeholder="Teléfono*" type="tel" className="mt-[12px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                                </div>
                                <div className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="telefono"/>
                                </div>
                                <div className="flex justify-center">
                                    <Field name="email" placeholder="Email*" type="email" className="mt-[12px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                                </div>
                                <div className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="email"/>
                                </div>
                                <div className="flex justify-center">
                                    <Field name="about" placeholder="Cuéntame tu objetivo*" as="textarea" rows="4" className="mt-[12px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                                </div>
                                <div className="text-[#BF3A0A] flex justify-center">
                                    <ErrorMessage name="about"/>
                                </div>
                                <div className="flex justify-center">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="h-[48px] max-w-2xl w-full mt-[21px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] hover:bg-azulbrillante hover:text-fondoweb transition-colors disabled:opacity-50"
                                    >
                                        {isSubmitting ? 'Enviando...' : 'Quiero mi diagnóstico gratis'}
                                    </button>
                                </div>
                                <p className="font-Inter text-letrablanca text-[15px] text-center mt-3">Tus datos no se comparten con terceros. Cero spam.</p>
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

            {/* 4. MÉTODO: la solución concreta, paso a paso */}
            <section id="metodo" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">
                    Mi método en 4 pasos
                </h2>
                <p className="font-Inter font-medium text-letrablanca text-[20px] text-center mt-4 max-w-3xl mx-auto">
                    Un proceso ordenado, medible y transparente. Sabes qué se hace, por qué se hace y qué resultado se espera.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-[45px]">
                    {PASOS.map((paso) => (
                        <div key={paso.numero} className="border border-colorborder p-5">
                            <p className="font-Oswald text-azulbrillante text-[40px] leading-none">{paso.numero}</p>
                            <h3 className="font-Oswald text-letrablanca text-[25px] mt-2 leading-tight">{paso.titulo}</h3>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-2">{paso.texto}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. AUTORIDAD: quién está detrás del servicio */}
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-5 mt-24 mt-[160px]">
                <section className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
                        <div className="p-5">
                            <Image src="/asset/img/moisescontreras.png" alt="Moisés Contreras, especialista en Paid Media" width={360} height={325} className="" />
                        </div>
                        <div className="p-5 sm:col-span-3">
                            <p className="font-Inter text-letrablanca text-lg mb-4">Hola, soy Moisés. Llevo más de 6 años administrando presupuestos publicitarios en Google Ads y Meta Business Suite, con conocimientos sólidos en marketing digital, programación y diseño.</p>
                            <p className="font-Inter text-letrablanca text-lg mb-4">No vendo &quot;presencia en redes&quot;. Diseño embudos: capto la demanda que ya existe, genero la que falta y mido cada conversión hasta la venta. Si estás solo en tu emprendimiento, delega esto en alguien que ya recorrió el camino.</p>
                            <p className="font-Inter text-letrablanca text-lg mb-4">Trabajo con negocios que ya venden y quieren escalar sin quemar presupuesto. Mi compromiso es simple: transparencia total en los números y decisiones explicadas en español, no en siglas.</p>
                            <a href="#diagnostico" className="inline-flex items-center font-bold font-Inter text-azulbrillante text-[15px] border-b border-azulbrillante">
                                Agenda tu diagnóstico gratuito
                            </a>
                        </div>
                    </div>
                </section>
            </div>

            {/* 6. PLATAFORMAS: alcance técnico */}
            <section className="container mx-auto mt-[80px] sm:mt-[160px] px-4">
                <div className="grid grid-cols-1">
                    <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">Dónde puedo hacer crecer tu negocio</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mt-[65px]">
                    {PLATAFORMAS.map((plataforma) => (
                        <div key={plataforma.nombre}>
                            <img src={plataforma.logo} alt={`Logo de ${plataforma.nombre}`} className="sm:w-[60%] w-[40%] mx-auto mt-4" width="150" height="50" />
                            <p className="font-Oswald text-letrablanca text-[25px] mt-2 text-center">{plataforma.nombre}</p>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-1 text-center">{plataforma.texto}</p>
                        </div>
                    ))}
                </div>
                <h3 className="text-naranjo font-light font-Oswald text-[40px] sm:text-[55px] text-left mt-[70px] leading-tight sm:leading-normal">Una sola plataforma rara vez alcanza. La estrategia se arma según dónde está tu cliente.</h3>
            </section>

            {/* 7. RESULTADOS: prueba social cuantificada */}
            <section id="resultados" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">Resultados que persigo en cada cuenta</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-[45px]">
                    {RESULTADOS.map((resultado) => (
                        <div key={resultado.metrica} className="border border-colorborder p-5 text-center">
                            <p className="font-Oswald text-naranjo text-[40px] leading-none">{resultado.cifra}</p>
                            <p className="font-Oswald text-letrablanca text-[25px] mt-2">{resultado.metrica}</p>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-2">{resultado.detalle}</p>
                        </div>
                    ))}
                </div>
                <p className="font-Inter font-medium text-letrablanca text-[15px] text-center mt-6">
                    Cifras de referencia de cuentas gestionadas. Los resultados varían según industria, oferta, competencia y presupuesto.
                </p>

                {/* ⚠️ Reemplaza estos testimonios por declaraciones reales de tus clientes (nombre, negocio y resultado). */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-[80px] sm:mt-[160px] hidden">
                    <blockquote className="border-l-2 border-azulbrillante pl-5">
                        <p className="font-Inter text-letrablanca text-lg">&quot;Bajamos el costo por lead casi a la mitad en dos meses. Lo que más valoro es que ahora entiendo qué estoy pagando y por qué.&quot;</p>
                        <footer className="font-Oswald text-azulbrillante text-[25px] mt-3">Nombre del cliente · Rubro</footer>
                    </blockquote>
                    <blockquote className="border-l-2 border-azulbrillante pl-5">
                        <p className="font-Inter text-letrablanca text-lg">&quot;Dejé de adivinar. Cada semana sé cuántos leads entraron, cuánto costaron y cuánto vendí. Eso cambió la forma en que invierto.&quot;</p>
                        <footer className="font-Oswald text-azulbrillante text-[25px] mt-3">Nombre del cliente · Rubro</footer>
                    </blockquote>
                </div>
            </section>

            {/* 8. FAQ: desarmar objeciones antes del CTA */}
            <section id="faq" className="container mx-auto mt-[80px] sm:mt-[160px] px-4 scroll-mt-24">
                <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center">Preguntas antes de escribirme</h2>
                <div className="max-w-3xl mx-auto mt-[45px]">
                    {FAQS.map((faq) => (
                        <details key={faq.pregunta} className="group border-b border-colorborder py-4">
                            <summary className="flex justify-between items-start gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                                <span className="font-Oswald text-letrablanca text-[25px] leading-tight">{faq.pregunta}</span>
                                <span className="font-Oswald text-naranjo text-[25px] leading-none group-open:hidden" aria-hidden="true">+</span>
                                <span className="font-Oswald text-naranjo text-[25px] leading-none hidden group-open:block" aria-hidden="true">−</span>
                            </summary>
                            <p className="font-Inter font-medium text-letrablanca text-[15px] mt-3">{faq.respuesta}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* 10. CIERRE: último CTA para quien llegó al final */}
            <section className="container mx-auto mt-[80px] sm:mt-[160px] mb-20 px-4">
                <div className="border-t border-colorborder pt-10 text-center">
                    <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px] text-center leading-tight">Tu competencia ya está invirtiendo con método</h2>
                    <p className="font-Inter font-medium text-letrablanca text-[20px] mt-4 max-w-3xl mx-auto">
                        Cada día sin una estrategia medible es un día de ventas que se lleva otro. Empecemos por revisar tu cuenta.
                    </p>
                </div>
            </section>
        </>
    )
}
export default LandingPaidMedia;
