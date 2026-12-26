import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import CirculoOro from "../../../Components/DesignSystem/CirculoOro";

export const metadata = {
    title: "Círculo de Oro | SIX-Script Design System",
    description:
        "El círculo de oro de Moises Script: el porqué, el cómo y el qué que sirven de cimiento para la marca y el sistema de diseño.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function CirculoOroPage() {
    return (
        <DesignSystemShell>
            <CirculoOro />
        </DesignSystemShell>
    );
}
