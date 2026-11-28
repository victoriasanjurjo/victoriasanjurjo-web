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
    stack: ["HTML5", "CSS3", "JavaScript", "REST API", "SQLite"],
    demoUrl: "https://github.com/victoriasanjurjo",
    repoUrl: "https://github.com/victoriasanjurjo/RutARTINA"
  }
];
