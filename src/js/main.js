import { applyLanguage, translations, updateDocumentTitle } from "./i18n.js";
import { projects } from "./projects.js";

let currentLang = localStorage.getItem("vs_lang") === "en" ? "en" : "es";
let currentFilter = "all";
let currentSection = window.location.hash.replace("#", "") || "inicio";

const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const langToggle = document.getElementById("lang-toggle");
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

/**
 * Renderiza las tarjetas de proyectos según el filtro y el idioma activos.
 */
function renderProjects() {
  projectsGrid.setAttribute("aria-busy", "true");
  const dict = translations[currentLang];
  const filtered =
    currentFilter === "all"
      ? projects
      : projects.filter((p) => p.category === currentFilter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div>
          <span class="project-tag">${project.tag[currentLang]}</span>
          <h3 class="project-name">${project.title[currentLang]}</h3>
          <p class="project-summary">${project.summary[currentLang]}</p>
        </div>
        <div>
          <div class="project-stack">
            ${project.stack.map((tech) => `<span class="stack-pill">${tech}</span>`).join("")}
          </div>
          <button class="card-btn" type="button" data-project-id="${project.id}">
            ${dict.viewDetails}
          </button>
        </div>
      </article>
    `
    )
    .join("");
  projectsGrid.setAttribute("aria-busy", "false");
}

/**
 * Abre el modal nativo <dialog> con la información del proyecto seleccionado.
 * @param {string} projectId
 */
function openProjectModal(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;

  document.getElementById("modal-category").textContent = project.tag[currentLang];
  document.getElementById("modal-title").textContent = project.title[currentLang];
  document.getElementById("modal-desc").textContent = project.details[currentLang];
  document.getElementById("modal-stack").innerHTML = project.stack
    .map((tech) => `<span class="stack-pill">${tech}</span>`)
    .join("");
  document.getElementById("modal-demo").href = project.demoUrl;
  document.getElementById("modal-repo").href = project.repoUrl;

  modal.showModal();
}

// Cambio de idioma
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  applyLanguage(currentLang, currentSection);
  renderProjects();
});

// Filtros de proyectos
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.getAttribute("data-filter");
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    renderProjects();
  });
});

// Delegación de eventos para abrir el modal
projectsGrid.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-project-id]");
  if (btn) {
    openProjectModal(btn.getAttribute("data-project-id"));
  }
});

// Cierre del modal (botón y clic en backdrop)
modalClose.addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

// Meta title dinámico por sección visible
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (visible) {
      currentSection = visible.target.id;
      updateDocumentTitle(currentLang, currentSection);
    }
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "");
  if (hash) {
    currentSection = hash;
    updateDocumentTitle(currentLang, currentSection);
  }
});

// Inicialización
document.getElementById("year").textContent = String(new Date().getFullYear());
applyLanguage(currentLang, currentSection);
renderProjects();
