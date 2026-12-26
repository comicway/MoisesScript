import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Colores from "../../../Components/DesignSystem/Colores";

export const metadata = {
    title: "Colores | SIX-Script Design System",
    description:
        "La paleta de colores del sistema Moises Script: comunicación de la paleta, equilibrio y jerarquía, paletas Principal, Secundaria, Navy, Slate y Neutral, roles de color y usos permitidos.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function ColoresPage() {
    return (
        <DesignSystemShell>
            <Colores />
        </DesignSystemShell>
    );
}
