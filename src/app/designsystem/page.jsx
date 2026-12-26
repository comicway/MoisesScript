import DesignSystemShell from "../../Components/DesignSystem/DesignSystemShell";
import IntroContent from "../../Components/DesignSystem/IntroContent";

export const metadata = {
    title: "Introducción | SIX-Script Design System",
    description:
        "SIX-Script es el sistema de diseño de Moises Script: principios de marca, fundamentos, componentes y accesibilidad para construir productos digitales coherentes.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function DesignSystemPage() {
    return (
        <DesignSystemShell>
            <IntroContent />
        </DesignSystemShell>
    );
}
