/**
 * Diccionario de traducciones ES / EN para la interfaz estática.
 */
export const translations = {
  es: {
    skipLink: "Saltar al contenido principal",
    navProjects: "Proyectos",
    navAbout: "Sobre mí",
    navContact: "Contacto",
    heroEyebrow: "Desarrolladora de Software · Disponible para proyectos",
    heroTitle: "Construyo productos digitales claros, rápidos y bien diseñados.",
    heroSubtitle:
      "Soy Victoria Sanjurjo. Me especializo en desarrollo de aplicaciones web y aplicaciones Android, interfaces accesibles y arquitectura limpia orientada a resolver problemas reales.",
    heroCtaPrimary: "Ver proyectos",
    heroCtaSecondary: "Hablemos",
    projectsKicker: "Selección",
    projectsTitle: "Proyectos destacados",
    filterAll: "Todos",
    filterWeb: "Web",
    filterBackend: "Backend",
    filterTools: "Herramientas",
    viewDetails: "Ver detalles →",
    aboutKicker: "Perfil",
    aboutTitle: "Sobre mí",
    aboutP1:
      "Disfruto transformar ideas complejas en experiencias web y aplicaciones Android simples y mantenibles. Trabajo con foco en la calidad del código, la accesibilidad y el rendimiento desde el primer boceto hasta el despliegue.",
    aboutP2:
      "Mi prioridad por encima de todo es la privacidad de los clientes y usuarios, diseñando soluciones que respetan y protegen sus datos en cada etapa.",
    skillsTitle: "Tecnologías habituales",
    contactKicker: "Contacto",
    contactTitle: "¿Trabajamos juntos?",
    contactDesc:
      "Si tienes un proyecto en mente, una oportunidad laboral o simplemente quieres charlar sobre tecnología, escríbeme.",
    footerNote: "Diseñado y desarrollado con código limpio.",
    footerPrivacy: "Privacidad",
    footerTerms: "Términos",
    modalDemo: "Ir a la web",
    modalRepo: "Código fuente",
    formNameLabel: "Nombre",
    formEmailLabel: "Email",
    formMessageLabel: "Mensaje",
    formSubmit: "Enviar mensaje",
    errNameRequired: "Por favor, ingresa tu nombre.",
    errEmailRequired: "Por favor, ingresa tu email.",
    errEmailInvalid: "Ingresa un formato de email válido.",
    errMessageRequired: "Por favor, escribe un mensaje.",
    formSending: "Enviando...",
    formSuccess: "¡Mensaje enviado! Te responderé pronto.",
    formError: "No se pudo enviar el mensaje. Intenta nuevamente.",
    pageTitle: "Victoria Sanjurjo — Desarrolladora de Software",
    sectionTitles: {
      inicio: "Victoria Sanjurjo — Desarrolladora de Software",
      proyectos: "Proyectos — Victoria Sanjurjo",
      "sobre-mi": "Sobre mí — Victoria Sanjurjo",
      contacto: "Contacto — Victoria Sanjurjo"
    },
    sectionDescriptions: {
      inicio: "Portafolio personal de Victoria Sanjurjo. Desarrollo de aplicaciones web y Android, interfaces accesibles y arquitectura limpia.",
      proyectos: "Proyectos destacados de Victoria Sanjurjo, incluyendo RutARTINA y soluciones web orientadas a resolver problemas reales.",
      "sobre-mi": "Conoce el perfil profesional de Victoria Sanjurjo, sus tecnologías habituales y su prioridad en la privacidad de los usuarios.",
      contacto: "Contacta con Victoria Sanjurjo por correo, GitHub o LinkedIn para proyectos y oportunidades laborales."
    }
  },
  en: {
    skipLink: "Skip to main content",
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    heroEyebrow: "Software Developer · Available for projects",
    heroTitle: "I build clear, fast, and thoughtfully designed digital products.",
    heroSubtitle:
      "I'm Victoria Sanjurjo. I specialize in web and Android application development, accessible interfaces, and clean architecture focused on solving real problems.",
    heroCtaPrimary: "View projects",
    heroCtaSecondary: "Let's talk",
    projectsKicker: "Selected Work",
    projectsTitle: "Featured Projects",
    filterAll: "All",
    filterWeb: "Web",
    filterBackend: "Backend",
    filterTools: "Tools",
    viewDetails: "View details →",
    aboutKicker: "Profile",
    aboutTitle: "About me",
    aboutP1:
      "I enjoy turning complex ideas into simple, maintainable web experiences and Android applications. I focus on code quality, accessibility, and performance from initial sketch to deployment.",
    aboutP2:
      "Above all, my priority is client and user privacy, designing solutions that respect and protect their data at every stage.",
    skillsTitle: "Core Technologies",
    contactKicker: "Contact",
    contactTitle: "Let's work together",
    contactDesc:
      "If you have a project in mind, a job opportunity, or simply want to chat about technology, feel free to reach out.",
    footerNote: "Designed and built with clean code.",
    footerPrivacy: "Privacy",
    footerTerms: "Terms",
    modalDemo: "Visit website",
    modalRepo: "Source code",
    formNameLabel: "Name",
    formEmailLabel: "Email",
    formMessageLabel: "Message",
    formSubmit: "Send message",
    errNameRequired: "Please enter your name.",
    errEmailRequired: "Please enter your email.",
    errEmailInvalid: "Please enter a valid email address.",
    errMessageRequired: "Please write a message.",
    formSending: "Sending...",
    formSuccess: "Message sent! I'll get back to you soon.",
    formError: "Could not send message. Please try again.",
    pageTitle: "Victoria Sanjurjo — Software Developer",
    sectionTitles: {
      inicio: "Victoria Sanjurjo — Software Developer",
      proyectos: "Projects — Victoria Sanjurjo",
      "sobre-mi": "About me — Victoria Sanjurjo",
      contacto: "Contact — Victoria Sanjurjo"
    },
    sectionDescriptions: {
      inicio: "Personal portfolio of Victoria Sanjurjo. Web and Android application development, accessible interfaces, and clean architecture.",
      proyectos: "Featured projects by Victoria Sanjurjo, including RutARTINA and web solutions built to solve real problems.",
      "sobre-mi": "Learn about Victoria Sanjurjo's profile, core technologies, and user privacy-first approach.",
      contacto: "Get in touch with Victoria Sanjurjo via email, GitHub, or LinkedIn for projects and job opportunities."
    }
  }
};

export function updateDocumentTitle(lang, sectionId = "inicio") {
  const dict = translations[lang] || translations.es;
  document.title = dict.sectionTitles?.[sectionId] || dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.sectionDescriptions?.[sectionId]) {
    metaDesc.setAttribute("content", dict.sectionDescriptions[sectionId]);
  }
}

/**
 * Aplica el idioma seleccionado al documento y actualiza los nodos con [data-i18n].
 * @param {"es"|"en"} lang
 * @param {string} [sectionId]
 */
export function applyLanguage(lang, sectionId = "inicio") {
  const dict = translations[lang] || translations.es;
  document.documentElement.lang = lang;
  updateDocumentTitle(lang, sectionId);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-lang-label") === lang);
  });

  localStorage.setItem("vs_lang", lang);
}
