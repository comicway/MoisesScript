import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import TonoYVoz from "../../../Components/DesignSystem/TonoYVoz";

export const metadata = {
    title: "Tono y Voz | SIX-Script Design System",
    description:
        "El lenguaje de la marca Moises Script: matriz de voz y journey de tono para comunicar con coherencia en cada punto de contacto.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function TonoYVozPage() {
    return (
        <DesignSystemShell>
            <TonoYVoz />
        </DesignSystemShell>
    );
}
