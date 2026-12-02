import Link from "next/link";
import EventoGracias from "./EventoGracias";

// SEO: la página de agradecimiento no debe indexarse ni seguir sus enlaces.
// Next genera: <meta name="robots" content="noindex, nofollow">
export const metadata = {
    title: "Gracias por escribirme | Moisés Contreras",
    description: "Tu solicitud fue enviada correctamente. Te contacto en menos de 24 horas hábiles.",
    robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
        },
    },
};

const PASOS = [
    {
        numero: "01",
        titulo: "Reviso tu proyecto",
        texto: "Analizo tu idea, tu producto actual y el problema que necesitas resolver antes de responderte.",
    },
    {
        numero: "02",
        titulo: "Te escribo",
        texto: "Te contacto por email o WhatsApp en menos de 24 horas hábiles con mis primeras observaciones.",
    },
    {
        numero: "03",
        titulo: "Agendamos la conversación",
        texto: "30 minutos para entender tu contexto y definir alcance, etapas y siguientes pasos. Sin costo.",
    },
];

export default function GraciasPage() {
    return (
        <section className="container mx-auto px-4 mt-16 sm:mt-28 mb-20">
            <p className="font-Oswald uppercase text-naranjo text-[19px] tracking-wide">
                Mensaje enviado con éxito
            </p>
            <h1 className="font-bold font-Oswald uppercase text-naranjo mt-2 text-[70px] sm:text-h1pagina leading-none sm:leading-normal">
                ¡Gracias por <span className="text-azulbrillante border-b border-azulbrillante">escribirme!</span>
            </h1>
            <p className="text-white font-Inter font-medium text-[19px] max-w-3xl mt-10">
                Recibí tu solicitud correctamente. Te contacto en menos de 24 horas hábiles con los siguientes pasos.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
                {PASOS.map((paso) => (
                    <div key={paso.numero} className="border border-colorborder p-5">
                        <p className="font-Oswald text-azulbrillante text-[40px] leading-none">{paso.numero}</p>
                        <h2 className="font-Oswald text-letrablanca text-[25px] mt-2 leading-tight">{paso.titulo}</h2>
                        <p className="font-Inter font-medium text-letrablanca text-[15px] mt-2">{paso.texto}</p>
                    </div>
                ))}
            </div>

            <div className="mt-12">
                <p className="font-Inter font-medium text-letrablanca text-[20px]">
                    ¿Es urgente? Escríbeme directo por WhatsApp y lo vemos hoy.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-5">
                    <a
                        href="https://wa.me/56977658072"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center h-[48px] px-8 border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] hover:bg-azulbrillante hover:text-fondoweb transition-colors"
                    >
                        Escribirme por WhatsApp
                    </a>
                    <Link
                        href="/diseno-ux-ui"
                        className="inline-flex items-center justify-center h-[48px] px-8 border-2 border-colorborder font-bold font-Inter text-letrablanca text-[15px] hover:border-azulbrillante transition-colors"
                    >
                        Volver a la landing
                    </Link>
                </div>
            </div>

            {/* Evento de conversión para GTM (no visible para el usuario) */}
            <EventoGracias />
        </section>
    );
}
