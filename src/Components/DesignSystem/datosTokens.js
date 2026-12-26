// Datos de tokens extraídos de las Variables Locales del archivo de FigCraft
// "Design Systems Moises.Script" (página "Tokens").
// No editar a mano: regenerar desde el MCP de FigCraft con variable.list.
//
// Cada fila tiene el formato:
// [ token, tipoEjemplo, valor, sufijo, alias, descripcion ]
// - token: nombre de la variable en Figma en notación con puntos.
// - tipoEjemplo: cómo se representa el valor en la columna "Ejemplo".
// - valor: valor resuelto del token (hex, número, texto...).
// - sufijo: unidad a mostrar (px, %).
// - alias: token primitivo al que apunta, si es una variable semántica.
// - descripcion: nota opcional de la variable en Figma.

export const SECCIONES_TOKENS = [
    {
        id: "color-primitive",
        titulo: "Color Primitive",
        grupos: [
            {
                titulo: "Cyan",
                filas: [
                    ["color.cyan.50", "color", "#EFFCFE", "", null, null],
                    ["color.cyan.100", "color", "#D2F7FB", "", null, null],
                    ["color.cyan.200", "color", "#B0F1F8", "", null, null],
                    ["color.cyan.300", "color", "#88E8F2", "", null, null],
                    ["color.cyan.400", "color", "#5DD9E8", "", null, null],
                    ["color.cyan.500", "color", "#34C2D6", "", null, null],
                    ["color.cyan.600", "color", "#1F9AAE", "", null, null],
                    ["color.cyan.700", "color", "#1A7889", "", null, null],
                    ["color.cyan.800", "color", "#1B6070", "", null, null],
                    ["color.cyan.900", "color", "#1B4F5C", "", null, null],
                    ["color.cyan.950", "color", "#0B3039", "", null, null],
                ],
            },
            {
                titulo: "Navy",
                filas: [
                    ["color.navy.50", "color", "#EEF3F9", "", null, null],
                    ["color.navy.100", "color", "#D6E2F0", "", null, null],
                    ["color.navy.200", "color", "#AFC5E0", "", null, null],
                    ["color.navy.300", "color", "#82A2CA", "", null, null],
                    ["color.navy.400", "color", "#5A7FB0", "", null, null],
                    ["color.navy.500", "color", "#3F6494", "", null, null],
                    ["color.navy.600", "color", "#34517A", "", null, null],
                    ["color.navy.700", "color", "#2D4B73", "", null, null],
                    ["color.navy.800", "color", "#1B2F4B", "", null, null],
                    ["color.navy.900", "color", "#101E33", "", null, null],
                    ["color.navy.950", "color", "#071226", "", null, null],
                ],
            },
            {
                titulo: "Orange",
                filas: [
                    ["color.orange.50", "color", "#FEF4E8", "", null, null],
                    ["color.orange.100", "color", "#FDE4C4", "", null, null],
                    ["color.orange.200", "color", "#FBCB8A", "", null, null],
                    ["color.orange.300", "color", "#F8B052", "", null, null],
                    ["color.orange.400", "color", "#F59A33", "", null, null],
                    ["color.orange.500", "color", "#F29422", "", null, null],
                    ["color.orange.600", "color", "#D96E11", "", null, null],
                    ["color.orange.700", "color", "#BF3A0A", "", null, null],
                    ["color.orange.800", "color", "#8F2A08", "", null, null],
                    ["color.orange.900", "color", "#591202", "", null, null],
                    ["color.orange.950", "color", "#320900", "", null, null],
                ],
            },
            {
                titulo: "Slate",
                filas: [
                    ["color.slate.50", "color", "#F3F6F8", "", null, null],
                    ["color.slate.100", "color", "#E2EAEF", "", null, null],
                    ["color.slate.200", "color", "#C6D4DD", "", null, null],
                    ["color.slate.300", "color", "#A0B5C3", "", null, null],
                    ["color.slate.400", "color", "#7A94A6", "", null, null],
                    ["color.slate.500", "color", "#5E7A8E", "", null, null],
                    ["color.slate.600", "color", "#456173", "", null, null],
                    ["color.slate.700", "color", "#384F5F", "", null, null],
                    ["color.slate.800", "color", "#2A3C4A", "", null, null],
                    ["color.slate.900", "color", "#1C2935", "", null, null],
                    ["color.slate.950", "color", "#111A22", "", null, null],
                ],
            },
            {
                titulo: "Neutral",
                filas: [
                    ["color.neutral.0", "color", "#FFFFFF", "", null, null],
                    ["color.neutral.50", "color", "#FBF6EC", "", null, null],
                    ["color.neutral.100", "color", "#F3EEE3", "", null, null],
                    ["color.neutral.200", "color", "#E4DFD5", "", null, null],
                    ["color.neutral.300", "color", "#CBC6BC", "", null, null],
                    ["color.neutral.400", "color", "#AEA9A0", "", null, null],
                    ["color.neutral.500", "color", "#8A8A8A", "", null, null],
                    ["color.neutral.600", "color", "#6E6E6E", "", null, null],
                    ["color.neutral.700", "color", "#555555", "", null, null],
                    ["color.neutral.800", "color", "#3A3A3A", "", null, null],
                    ["color.neutral.900", "color", "#1A1A1A", "", null, null],
                    ["color.neutral.950", "color", "#101010", "", null, null],
                    ["color.neutral.1000", "color", "#000000", "", null, null],
                ],
            },
        ],
    },
    {
        id: "color-semantic",
        titulo: "Color Semantic",
        grupos: [
            {
                titulo: "Semantic",
                filas: [
                    ["brand.primary", "color", "#F29422", "", "color.orange.500", null],
                    ["brand.primary-hover", "color", "#D96E11", "", "color.orange.600", null],
                    ["brand.secondary", "color", "#88E8F2", "", "color.cyan.300", null],
                    ["bg.page", "color", "#071226", "", "color.navy.950", null],
                    ["bg.surface", "color", "#2D4B73", "", "color.navy.700", null],
                    ["bg.surface-hover", "color", "#1B2F4B", "", "color.navy.800", null],
                    ["text.default", "color", "#FFFFFF", "", "color.neutral.0", null],
                    ["text.muted", "color", "#A0B5C3", "", "color.slate.300", null],
                    ["text.inverse", "color", "#071226", "", "color.navy.950", null],
                    ["border.default", "color", "#384F5F", "", "color.slate.700", null],
                    ["border.focus", "color", "#88E8F2", "", "color.cyan.300", null],
                ],
            },
            {
                titulo: "Components",
                filas: [
                    ["button.primary.bg", "color", "#F29422", "", "color.orange.500", null],
                    ["button.primary.bg-hover", "color", "#D96E11", "", "color.orange.600", null],
                    ["button.primary.text", "color", "#071226", "", "color.navy.950", null],
                    ["button.secondary.bg", "color", "#88E8F2", "", "color.cyan.300", null],
                    ["button.secondary.text", "color", "#071226", "", "color.navy.950", null],
                    ["button.outline.border", "color", "#88E8F2", "", "color.cyan.300", null],
                    ["button.outline.text", "color", "#88E8F2", "", "color.cyan.300", null],
                    ["button.outline.bg-hover", "color", "#2D4B73", "", "color.navy.700", null],
                    ["button.ghost.text", "color", "#F29422", "", "color.orange.500", null],
                    ["button.disabled.bg", "color", "#384F5F", "", "color.slate.700", null],
                    ["button.disabled.text", "color", "#A0B5C3", "", "color.slate.300", null],
                ],
            },
        ],
    },
    {
        id: "typography-primitive",
        titulo: "Typography Primitive",
        grupos: [
            {
                titulo: "Family",
                filas: [
                    ["font.family.display", "font-family", "Oswald", "", null, null],
                    ["font.family.body", "font-family", "Inter", "", null, null],
                    ["font.family.numeric", "font-family", "Bebas Neue", "", null, null],
                ],
            },
            {
                titulo: "Weight",
                filas: [
                    ["font.weight.light", "font-weight", 300, "", null, null],
                    ["font.weight.regular", "font-weight", 400, "", null, null],
                    ["font.weight.medium", "font-weight", 500, "", null, null],
                    ["font.weight.blod", "font-weight", 700, "", null, null],
                ],
            },
            {
                titulo: "Size",
                filas: [
                    ["font.size.15", "font-size", 15, "px", null, null],
                    ["font.size.19", "font-size", 19, "px", null, null],
                    ["font.size.23", "font-size", 23, "px", null, null],
                    ["font.size.29", "font-size", 29, "px", null, null],
                    ["font.size.36", "font-size", 36, "px", null, null],
                    ["font.size.71", "font-size", 71, "px", null, null],
                    ["font.size.111", "font-size", 111, "px", null, null],
                ],
            },
            {
                titulo: "Line height",
                filas: [
                    ["font.line-height.tight", "line-height", 100, "%", null, null],
                    ["font.line-height.snug", "line-height", 105, "%", null, null],
                    ["font.line-height.heading", "line-height", 115, "%", null, null],
                    ["font.line-height.base", "line-height", 120, "%", null, null],
                    ["font.line-height.relaxed", "line-height", 150, "%", null, null],
                    ["font.line-height.reading", "line-height", 160, "%", null, null],
                ],
            },
            {
                titulo: "Letter spacing",
                filas: [
                    ["font.letter-spacing.normal", "texto", 0, "", null, null],
                ],
            },
        ],
    },
    {
        id: "space",
        titulo: "Space",
        grupos: [
            {
                titulo: "Primitive",
                filas: [
                    ["space.16", "space", 16, "px", null, null],
                    ["space.20", "space", 20, "px", null, null],
                    ["space.28", "space", 28, "px", null, null],
                    ["space.30", "space", 30, "px", null, null],
                    ["space.35", "space", 35, "px", null, null],
                    ["space.40", "space", 40, "px", null, null],
                    ["space.44", "space", 44, "px", null, null],
                    ["space.45", "space", 45, "px", null, null],
                    ["space.46", "space", 46, "px", null, null],
                    ["space.50", "space", 50, "px", null, null],
                    ["space.55", "space", 55, "px", null, null],
                    ["space.65", "space", 65, "px", null, null],
                    ["space.72", "space", 72, "px", null, null],
                    ["space.80", "space", 80, "px", null, null],
                    ["space.96", "space", 96, "px", null, null],
                    ["space.111", "space", 111, "px", null, null],
                    ["space.117", "space", 117, "px", null, null],
                    ["space.125", "space", 125, "px", null, null],
                    ["space.140", "space", 140, "px", null, null],
                ],
            },
            {
                titulo: "Inset",
                filas: [
                    ["inset.xs", "space", 16, "px", "space.16", "Padding interno de etiquetas y cajas pequeñas"],
                    ["inset.sm", "space", 28, "px", "space.28", "Padding de tarjetas de proyecto (texto bajo imagen)"],
                    ["inset.md", "space", 44, "px", "space.44", "Padding de botones y bloques de contenido"],
                    ["inset.lg", "space", 72, "px", "space.72", "Padding de secciones con fondo"],
                    ["inset.xl", "space", 125, "px", "space.125", "Padding de bloques principales (hero y proyectos)"],
                ],
            },
            {
                titulo: "Stack",
                filas: [
                    ["stack.xs", "space", 20, "px", "space.20", "Separación entre imagen y título de proyecto"],
                    ["stack.sm", "space", 30, "px", "space.30", "Separación entre bloques de texto y botones"],
                    ["stack.md", "space", 46, "px", "space.46", "Separación título → subtítulo"],
                    ["stack.lg", "space", 55, "px", "space.55", "Separación entre bloques de contenido"],
                    ["stack.xl", "space", 96, "px", "space.96", "Separación entre secciones"],
                ],
            },
            {
                titulo: "Section",
                filas: [
                    ["section.sm", "space", 80, "px", "space.80", "Separación entre bloques pequeños de página"],
                    ["section.md", "space", 117, "px", "space.117", "Separación entre secciones"],
                    ["section.lg", "space", 140, "px", "space.140", "Separación entre secciones principales (hero y proyectos)"],
                ],
            },
        ],
    },
    {
        id: "border",
        titulo: "Border",
        grupos: [
            {
                titulo: "Width",
                filas: [
                    ["width.1", "border-width", 1, "px", null, null],
                    ["width.2", "border-width", 2, "px", null, null],
                    ["width.4", "border-width", 4, "px", null, null],
                ],
            },
            {
                titulo: "Style",
                filas: [
                    ["style.solid", "border-style", "solid", "", null, null],
                    ["style.dashed", "border-style", "dashed", "", null, null],
                ],
            },
            {
                titulo: "Semantic",
                filas: [
                    ["default", "border", "1px solid", "", null, null],
                    ["dashed", "border", "1px dashed", "", null, null],
                    ["accent", "border", "4px solid", "", null, null],
                ],
            },
        ],
    },
    {
        id: "radius",
        titulo: "Radius",
        grupos: [
            {
                titulo: "Primitive",
                filas: [
                    ["sm", "radius", 2, "px", null, null],
                    ["md", "radius", 20, "px", null, null],
                    ["full", "radius", 9999, "px", null, null],
                ],
            },
            {
                titulo: "Semantic",
                filas: [
                    ["input", "radius", 2, "px", "sm", null],
                    ["media", "radius", 20, "px", "md", null],
                    ["pill", "radius", 9999, "px", "full", null],
                ],
            },
        ],
    },
];

export const TOTAL_TOKENS = SECCIONES_TOKENS.reduce(
    (total, seccion) =>
        total + seccion.grupos.reduce((suma, grupo) => suma + grupo.filas.length, 0),
    0
);
