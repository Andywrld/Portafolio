/**
 * Content of the one-page CV rendered into `public/Cv-Andy.pdf` by
 * `npm run cv:build` (scripts/build-cv.ts).
 *
 * The roster of roles comes from ./experience — the same array the site renders —
 * so a job is added or reworded in one place only. Everything here is what the
 * page prints, no more: if it does not fit on one A4 sheet, the build fails and
 * something gets cut on purpose instead of silently spilling to a second page.
 */
export const cv = {
  name: 'Andy Torres Pozo',
  role: 'Desarrollador Full Stack & Líder Técnico',

  contact: {
    email: 'andy18wrld@gmail.com',
    phone: '+53 5687 0848',
    location: 'La Habana, Cuba',
  },

  links: [
    { label: 'portafolio-aphu.vercel.app', href: 'https://portafolio-aphu.vercel.app' },
    { label: 'github.com/Andywrld', href: 'https://github.com/Andywrld' },
    {
      label: 'linkedin.com/in/andy-torres-9a1136259',
      href: 'https://www.linkedin.com/in/andy-torres-9a1136259',
    },
  ],

  summary:
    'Desarrollador full stack enfocado en arquitectura: interfaces y APIs que un equipo puede sostener sin rehacer lo entregado. React, Next.js y TypeScript en el cliente; Nest.js y Django en el servidor; Flutter y React Native en móvil. Lideré el frontend de productos hoy en producción, con foco en rendimiento, deuda técnica y código fácil de cambiar.',

  skillGroups: [
    {
      category: 'Lenguajes',
      items: 'TypeScript · JavaScript (ES2023+) · Python · SQL · HTML5 · CSS3',
    },
    {
      category: 'Frontend',
      items:
        'React 19 · Next.js (App Router) · Tailwind · TanStack Query & Table · Zustand · React Hook Form + Zod · Framer Motion',
    },
    { category: 'Móvil', items: 'Flutter · React Native' },
    {
      category: 'Backend',
      items:
        'Nest.js · Django REST Framework · PostgreSQL · Microservicios',
    },
    {
      category: 'Herramientas',
      items: 'Vite · Git · Docker · Postman · Vercel · Metodologías ágiles y revisión de código',
    },
  ],

  education: {
    degree: 'Ingeniería en Ciencias Informáticas',
    school: 'Universidad de las Ciencias Informáticas (UCI)',
    period: '2022 — 2026',
    place: 'La Habana, Cuba',
  },

  /** One line per project keeps the page on one sheet; details live on the site. */
  projects: [
    {
      name: 'Voypati',
      meta: 'Desarrollo full stack y despliegue · Oct 2026 — Actualidad · En producción',
      detail:
        'Tienda online, taxi y envíos express en Cuba: catálogo, pedidos, paneles internos y apps en Flutter.',
      url: 'voypati.com',
    },
    {
      name: 'Millos POS',
      meta: 'Creador y desarrollador full stack · 2026 · En producción',
      detail:
        'Punto de venta completo: caja, inventario, compras, tesorería y reportes, con caja que vende sin conexión.',
      url: 'millossoft.com',
    },
    {
      name: 'MaxiHabana',
      meta: 'Desarrollo fullstack · Jade Technology Group · 2026 · En producción',
      detail:
        'Supermercado online en La Habana: catálogo por departamentos, carrito y entrega por provincia y municipio.',
      url: 'maxihabana.com',
    },
    {
      name: 'TecoPOS',
      meta: 'Líder Técnico Frontend · Sep 2025 — Jul 2026 · En producción',
      detail:
        'Ventas, inventario, tienda online y fidelización; sistema de componentes y bundle de 6 MB a 3 MB.',
      url: 'tecopos.com',
    },
    {
      name: 'Portal Meteorológico INSMET',
      meta: 'Arquitectura frontend · Citmatel · 2025 · En producción',
      detail:
        'Pronósticos, ciclones, satélite y radar con mapas interactivos y panel administrativo. React · TypeScript · Vite.',
      url: 'meteo.dev.citmatel.cu',
    },
  ],
} as const;
