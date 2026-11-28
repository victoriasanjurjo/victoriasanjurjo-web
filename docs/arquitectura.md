# Decisiones de Arquitectura y Diseño

## 1. Stack Tecnológico
Se eligió **HTML5, CSS3 y JavaScript moderno (ES6+)** sin herramientas de compilación (*zero-build*).
- **Justificación:** Permite despliegue instantáneo en Vercel, carga ultrarrápida (sin *bundles* pesados), mantenimiento sencillo y compatibilidad directa con estándares web modernos.

## 2. Sistema de Diseño (Editorial Minimalista)
- **Paleta de colores:** Fondo cálido (`#faf9f6`), superficie secundaria (`#f2efe9`), tinta principal (`#18181b`), tinta secundaria (`#52525b`) y acento sobrio (`#9a3412` / terracota oscuro) con contraste WCAG AA+.
- **Tipografía:** Combinación de fuente *serif* editorial (`Instrument Serif` / `Georgia` fallback) para títulos y *sans-serif* limpia (`Plus Jakarta Sans` / sistema) para cuerpo y UI.

## 3. Internacionalización (ES / EN)
- Implementada en `src/js/i18n.js` mediante un diccionario centralizado y atributos `data-i18n`.
- El idioma seleccionado se persiste en `localStorage` y actualiza el atributo `lang` del elemento `<html>`.

## 4. Gestión de Proyectos y Modal Accesible
- Los proyectos se definen de forma declarativa en `src/js/projects.js` para facilitar su actualización sin tocar el HTML.
- El detalle de cada proyecto utiliza el elemento nativo `<dialog>` con soporte para cierre con `Escape`, clic fuera del contenido (*backdrop*) y foco accesible.
