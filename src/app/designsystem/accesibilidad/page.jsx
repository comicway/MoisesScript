import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Accesibilidad from "../../../Components/DesignSystem/Accesibilidad";

export const metadata = {
    title: "Accesibilidad | SIX-Script Design System",
    description:
        "Accesibilidad del sistema Moises Script: criterios de legibilidad, contraste y mensajes claros para diseñar productos que todas las personas puedan usar.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function AccesibilidadPage() {
    return (
        <DesignSystemShell>
            <Accesibilidad />
        </DesignSystemShell>
    );
}
