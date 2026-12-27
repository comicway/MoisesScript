# Documentación de moises-script

Bienvenido/a al proyecto. Esta carpeta reúne la documentación técnica pensada para que una persona nueva en el equipo pueda entender el código, levantarlo en local y hacer cambios con confianza.

## Por dónde empezar

| Si quieres... | Lee |
| --- | --- |
| Entender qué es el sitio, qué tecnologías usa y cómo levantarlo | [overview.md](./overview.md) |
| Saber dónde vive cada cosa, cómo se conectan las páginas, los componentes y la API | [architecture.md](./architecture.md) |
| Trabajar en `/designsystem` (tokens, componentes, navegación) | [design-system.md](./design-system.md) |
| Entender o modificar el buscador del Design System | [busqueda-design-system.md](./busqueda-design-system.md) |
| Entender o modificar metadatos, JSON-LD, `llms.txt`, `sitemap.xml` y GEO | [seo-strategy.md](./seo-strategy.md) |
| Conocer en profundidad la implementación de Next.js (App Router, renderizado, rutas, imágenes) | [nextjs-implementation.md](./nextjs-implementation.md) |
| Ver qué viene después (blog, proyectos, CMS) | [roadmap.md](./roadmap.md) |

## Reglas de oro del repositorio

1. **Idioma**: la interfaz, los comentarios y esta documentación están en español. Mantén ese idioma al escribir código y contenido.
2. **Rutas y metadata**: las páginas que exportan `metadata` deben ser *Server Components*. Si la parte visual necesita estado o hooks, se separa en un componente cliente (mira `ContactoClient.jsx` o `LandingDisenoUxUiClient.jsx`).
3. **Contenido nuevo**: cada artículo de blog o proyecto nuevo requiere tocar varios archivos a la vez. Sigue la checklist de [roadmap.md](./roadmap.md) para no olvidar ninguno.
4. **Estilos**: usa los tokens de Tailwind definidos en `src/app/globals.css` (`bg-fondoweb`, `text-naranjo`, `font-Oswald`, etc.) antes de inventar colores o tamaños nuevos.
5. **Rama de trabajo**: este repositorio trabaja con ramas de versión (`main`, `v6sistemadiseno`, `v8mejorassixsystem`, ...). No cambies de rama ni hagas `push` sin que el equipo lo pida.

## Comandos rápidos

```bash
npm install        # instalar dependencias
npm run dev        # levantar el sitio en http://localhost:3002
npm run build      # compilar para producción
npm run start      # servir el build en el puerto 3001
```

> **Sistema de diseño público**: la documentación del sistema SIX-Script vive en `/designsystem`, está abierta a la comunidad y es indexable por buscadores. Se mantiene con los archivos de `src/Components/DesignSystem/` y `datosTokens.js`.
