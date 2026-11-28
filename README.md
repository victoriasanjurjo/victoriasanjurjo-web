# Victoria Sanjurjo — Web Personal & Portafolio

Portafolio web personal diseñado con una estética **clara editorial minimalista** y soporte **bilingüe (Español / Inglés)** para presentar proyectos de desarrollo de software, experiencia técnica y canales de contacto.

## Arquitectura y Componentes

- **HTML5 Semántico (`index.html`):** Estructura accesible con *skip-link*, navegación fija, secciones diferenciadas (Hero, Proyectos, Sobre mí, Contacto) y modal nativo `<dialog>`.
- **CSS3 Moderno (`src/css/styles.css`):** Uso de *Custom Properties*, CSS Grid, Flexbox, tipografía fluida (`clamp()`), transiciones suaves y respeto por `prefers-reduced-motion`.
- **JavaScript Modular (`src/js/`):**
  - `projects.js`: Catálogo de proyectos con soporte de filtrado por categoría y renderizado dinámico.
  - `i18n.js`: Motor de traducción ES/EN en tiempo real con persistencia en `localStorage`.
  - `main.js`: Inicialización, gestión del modal `<dialog>`, menú móvil y animaciones de aparición (*IntersectionObserver*).

## Estructura de Directorios

```text
victoriasanjurjo-web/
├── assets/
│   └── favicon.svg          # Ícono SVG minimalista (VS)
├── config/
│   └── site.config.json     # Metadatos y configuración base del sitio
├── docs/
│   └── arquitectura.md      # Decisiones de diseño y arquitectura
├── src/
│   ├── css/
│   │   └── styles.css       # Hoja de estilos principal
│   └── js/
│       ├── i18n.js          # Diccionario y lógica bilingüe ES/EN
│       ├── main.js          # Lógica de UI, modal y observadores
│       └── projects.js      # Datos y renderizado de proyectos
├── tests/
│   └── checklist.md         # Lista de verificación manual y funcional
├── .gitignore               # Exclusiones de Git
├── index.html               # Punto de entrada principal
├── LICENSE.txt              # Licencia MIT
├── README.md                # Documentación principal
└── vercel.json              # Configuración de despliegue en Vercel
```

## Cómo Ejecutar Localmente

Al ser un proyecto estático *zero-build*, puedes abrir `index.html` directamente o usar cualquier servidor local:

```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: VS Code
# Usar la extensión "Live Server" sobre index.html
```

Luego abre `http://localhost:8000` en tu navegador.

## Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo [LICENSE.txt](LICENSE.txt) para más detalles.
