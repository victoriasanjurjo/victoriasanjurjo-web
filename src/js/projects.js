/**
 * Catálogo de proyectos destacados.
 * Cada proyecto incluye textos en español (es) e inglés (en).
 */
export const projects = [
  {
    id: "rutartina",
    category: "web",
    tag: { es: "Web App", en: "Web App" },
    title: { es: "RutARTINA", en: "RutARTINA" },
    summary: {
      es: "Aplicación web para calcular y visualizar costos, distancia y consumo de combustible en viajes en auto o moto por Argentina.",
      en: "Web application to calculate and visualize costs, distance, and fuel consumption for car or motorcycle trips across Argentina."
    },
    details: {
      es: "Permite planificar viajes entre dos puntos de Argentina calculando distancia, gasto de combustible y costos estimados. Incluye una base de datos propia con modelos y marcas de autos y motos, integrada con un endpoint de datos energéticos del gobierno argentino.",
      en: "Enables trip planning between two points in Argentina by calculating distance, fuel consumption, and estimated costs. Features a custom database of car and motorcycle makes/models integrated with an Argentine government energy data endpoint."
    },
    stack: ["HTML5", "CSS3", "JavaScript", "REST API", "Base de datos"],
    demoUrl: "https://github.com/victoriasanjurjo",
    repoUrl: "https://github.com/victoriasanjurjo"
  },
  {
    id: "editorial-cms",
    category: "web",
    tag: { es: "Web App", en: "Web App" },
    title: { es: "Editorial CMS", en: "Editorial CMS" },
    summary: {
      es: "Gestor de contenido minimalista enfocado en escritura sin distracciones y publicación estática.",
      en: "Minimalist content manager focused on distraction-free writing and static publishing."
    },
    details: {
      es: "Aplicación web ligera con editor Markdown en tiempo real, vista previa instantánea y exportación directa a sitios estáticos.",
      en: "Lightweight web application featuring a real-time Markdown editor, instant preview, and direct static site export."
    },
    stack: ["HTML5", "CSS3", "JavaScript", "Markdown"],
    demoUrl: "https://github.com/victoriasanjurjo",
    repoUrl: "https://github.com/victoriasanjurjo"
  },
  {
    id: "pulse-api",
    category: "backend",
    tag: { es: "Backend / API", en: "Backend / API" },
    title: { es: "Pulse Metrics API", en: "Pulse Metrics API" },
    summary: {
      es: "Servicio REST de telemetría y monitoreo de latencia con alertas configurables.",
      en: "REST telemetry and latency monitoring service with configurable alerts."
    },
    details: {
      es: "API diseñada para registrar métricas de rendimiento de servicios web, calcular percentiles y emitir notificaciones ante degradaciones.",
      en: "API designed to ingest web service performance metrics, compute percentiles, and trigger notifications on degradation."
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    demoUrl: "https://github.com/victoriasanjurjo",
    repoUrl: "https://github.com/victoriasanjurjo"
  },
  {
    id: "svg-optimizer-cli",
    category: "tools",
    tag: { es: "Herramienta CLI", en: "CLI Tool" },
    title: { es: "SVG Clean CLI", en: "SVG Clean CLI" },
    summary: {
      es: "Utilidad de línea de comandos para limpiar, optimizar y estandarizar íconos SVG.",
      en: "Command-line utility to clean, optimize, and standardize SVG icons."
    },
    details: {
      es: "Herramienta automatizada que elimina metadatos innecesarios, unifica viewBox y reduce el peso de archivos SVG hasta un 60%.",
      en: "Automated tool that strips unnecessary metadata, normalizes viewBox attributes, and reduces SVG file size by up to 60%."
    },
    stack: ["Node.js", "CLI", "SVG"],
    demoUrl: "https://github.com/victoriasanjurjo",
    repoUrl: "https://github.com/victoriasanjurjo"
  }
];
