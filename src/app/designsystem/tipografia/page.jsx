import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Tipografia from "../../../Components/DesignSystem/Tipografia";

export const metadata = {
    title: "Tipografías | SIX-Script Design System",
    description:
        "Las familias tipográficas del sistema Moises Script: estilos de Inter, Oswald y Bebas Neue, escala tipográfica, roles y usos permitidos.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function TipografiaPage() {
    return (
        <DesignSystemShell>
            <Tipografia />
        </DesignSystemShell>
    );
}
