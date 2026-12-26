import DesignSystemSidebar from "./DesignSystemSidebar";

// Estructura de la sección Design System. El Header y el menú globales
// vienen del layout raíz, igual que en el resto del sitio.
export default function DesignSystemShell({ children }) {
    return (
        <div className="flex flex-col border-t border-azulbrillante bg-fondoweb font-Inter text-letrablanca lg:flex-row">
            <DesignSystemSidebar />
            <div className="min-w-0 flex-1">{children}</div>
        </div>
    );
}
