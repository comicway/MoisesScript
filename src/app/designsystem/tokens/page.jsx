import DesignSystemShell from "../../../Components/DesignSystem/DesignSystemShell";
import Tokens from "../../../Components/DesignSystem/Tokens";

export const metadata = {
    title: "Tokens | SIX-Script Design System",
    description:
        "Nomenclaturas del sistema moises.script y tabla de tokens Color/Primitive con la escala base de color.",
};

export default function TokensPage() {
    return (
        <DesignSystemShell>
            <Tokens />
        </DesignSystemShell>
    );
}
