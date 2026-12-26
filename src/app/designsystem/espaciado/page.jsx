import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Espaciado from "../../../Components/DesignSystem/Espaciado";

export const metadata = {
    title: "Espaciado | SIX-Script Design System",
    description:
        "El espaciado del sistema Moises Script: escalado de espaciados, ejemplos de uso en componentes y usos no permitidos.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function EspaciadoPage() {
    return (
        <DesignSystemShell>
            <Espaciado />
        </DesignSystemShell>
    );
}
