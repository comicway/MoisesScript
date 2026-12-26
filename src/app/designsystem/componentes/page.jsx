import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Componentes from "../../../Components/DesignSystem/Componentes";

export const metadata = {
    title: "Componentes | SIX-Script Design System",
    description:
        "Los componentes del sistema Moises Script organizados en átomos, moléculas y organismos según Atomic Design.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function ComponentesPage() {
    return (
        <DesignSystemShell>
            <Componentes />
        </DesignSystemShell>
    );
}
