"use client";

import { useEffect } from "react";

/**
 * Empuja un evento de conversión a GTM al llegar a la página de gracias.
 * Sirve para medir los leads del formulario en Google Analytics / Google Ads.
 * No renderiza nada visible.
 */
export default function EventoGracias() {
    useEffect(() => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: "generate_lead",
            form: "diseno-ux-ui",
            page: "/diseno-ux-ui/gracias",
        });
    }, []);

    return null;
}
