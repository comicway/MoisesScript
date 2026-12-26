import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Imagenes from "../../../Components/DesignSystem/Imagenes";

export const metadata = {
    title: "Imágenes | SIX-Script Design System",
    description:
        "Las imágenes del sistema Moises Script: usos en blogs y proyectos, filtros personalizados y usos no permitidos.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function ImagenesPage() {
    return (
        <DesignSystemShell>
            <Imagenes />
        </DesignSystemShell>
    );
}
