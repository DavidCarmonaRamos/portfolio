import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "David Carmona Ramos",
  DESCRIPTION:"Portfolio de David Carmona Ramos. Técnico en Sistemas Microinformáticos y Redes, desarrollador web y apasionado por la tecnología, la administración de sistemas y el desarrollo de aplicaciones.",
  AUTHOR: "David Carmona Ramos",
}

// Work Page
export const WORK: Page = {
  TITLE: "Experiencia",
  DESCRIPTION: "Trayectoria profesional, formación académica y conocimientos técnicos.",
}

// Education, shown on the work page
export const EDUCATION = [
  { YEAR: "2026", TITLE: "Confección y publicación de páginas web (605 horas)", CENTER: "MataroIn, Mataró" },
  { YEAR: "2016", TITLE: "Técnico en Sistemas Microinformáticos y Redes", CENTER: "Thos i Codina, Mataró" },
]

export const COURSES = [
  { YEAR: "2025", TITLE: "Ciberseguridad, Big Data y Marketing Digital", CENTER: "Mainjobs" },
  { YEAR: "2021", TITLE: "Machine Learning con Python", CENTER: "Nanfor" },
  { YEAR: "2017", TITLE: "Diseño y desarrollo de videojuegos con Game Maker", CENTER: "Deusto Formación" },
]

// Projects Page
export const PROJECTS: Page = {
  TITLE: "Proyectos",
  DESCRIPTION: "Proyectos personales y profesionales desarrollados con distintas tecnologías.",
}

// Contact Page
export const CONTACT: Page = {
  TITLE: "Contacto",
  DESCRIPTION: "Escríbeme por correo o encuéntrame en GitHub y LinkedIn.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Buscar",
  DESCRIPTION: "Busca proyectos por palabras clave.",
}

export const LINKS: Links = [
  {
    TEXT: "Inicio",
    HREF: "/",
  },
  {
    TEXT: "Experiencia",
    HREF: "/work",
  },
  {
    TEXT: "Proyectos",
    HREF: "/projects",
  },
  {
    TEXT: "Contacto",
    HREF: "/contact",
  },
]

// Socials
export const SOCIALS: Socials = [
  {
    NAME: "Email",
    ICON: "email",
    TEXT: "dcrcarmona@gmail.com",
    HREF: "mailto:dcrcarmona@gmail.com",
  },
  {
    NAME: "GitHub",
    ICON: "github",
    TEXT: "DavidCarmonaRamos",
    HREF: "https://github.com/DavidCarmonaRamos",
  },
  { 
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "David Carmona Ramos",
    HREF: "https://www.linkedin.com/in/david-carmona-ramos-bb4a71143/",
  },
  {
    NAME: "CV",
    ICON: "download",
    TEXT: "Currículum",
    HREF: "/cv.pdf",
  }
]

