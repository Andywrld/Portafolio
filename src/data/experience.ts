export type Experience = {
  company: string;
  companyUrl?: string;
  position: string;
  type: string;
  period: string;
  current?: boolean;
  bullets: string[];
  /**
   * Condensed bullets for the one-page CV. Falls back to `bullets` when absent,
   * so a new role never ships without text — it just ships longer.
   */
  cvBullets?: string[];
  /** One number worth remembering. Omit rather than invent one. */
  metric?: { value: string; label: string };
};

export const experiences: Experience[] = [
  {
    company: 'Voypati',
    position: 'Desarrollador Full Stack',
    type: 'Tiempo completo',
    period: 'Oct 2026 — Actualidad',
    current: true,
    bullets: [
      'Desarrollo full stack de la plataforma: tienda online, taxi y envíos express en una sola app para Cuba, hoy en producción.',
      'Desarrollo la aplicación móvil de la plataforma en Flutter.',
      'Mantuve la API en Django que sostiene catálogo, pedidos, devoluciones y combos, con los totales y las reglas de cobro calculados en el backend.',
      'Implementé paneles internos en Next.js y React para pedidos, productos, almacén y caja, y el checkout con precios en USD y CUP.',
      'Aporté al modelo de precios de carga en Python, con features por zona, peso y vehículo, y desplegué a staging y producción verificando cada entrega.',
    ],
    cvBullets: [
      'Desarrollo full stack de la plataforma —tienda online, taxi y envíos express— y su app móvil en Flutter.',
      'API en Django con catálogo, pedidos y combos; paneles en Next.js y React; modelo de precios de carga en Python.',
    ],
  },
  {
    company: 'Jade Technology Group',
    position: 'Desarrollador Fullstack',
    type: 'Tiempo completo',
    period: 'Jul 2026 — Sep 2026',
    current: false,
    bullets: [
      'Desarrollo fullstack de MaxiHabana, el supermercado online de la empresa, hoy en producción.',
      'Construí el catálogo, la navegación por categorías y el flujo de compra sobre Next.js con App Router, cuidando el rendimiento en conexiones lentas.',
      'Implementé la API en Nest.js que sostiene catálogo, pedidos y autenticación, manteniendo un solo contrato de tipos entre backend y frontend.',
      'Definí la estructura de componentes y las convenciones del proyecto para que el producto siga creciendo sin rehacer lo ya entregado.',
    ],
    cvBullets: [
      'Desarrollo fullstack de MaxiHabana, supermercado online en producción: catálogo, compra y renderizado en Next.js (App Router).',
      'API en Nest.js para catálogo, pedidos y autenticación, con un único contrato de tipos entre backend y frontend.',
    ],
  },
  {
    company: 'Tecopos',
    companyUrl: 'https://www.tecopos.com/',
    position: 'Líder Técnico Frontend',
    type: 'Tiempo completo',
    period: 'Sep 2025 — Jul 2026',
    current: false,
    bullets: [
      'Responsable técnico del frontend: planificación, estimaciones, revisión de pull requests y soporte al equipo para sostener entregas estables.',
      'Diseñé y consolidé una arquitectura de componentes reutilizables que redujo la deuda técnica y acortó el tiempo de entrega de nuevas funcionalidades.',
      'Lideré refactorizaciones orientadas a escalabilidad, bajando la tasa de errores recurrentes en producción.',
    ],
    cvBullets: [
      'Responsable técnico del frontend: planificación, estimaciones, revisión de pull requests y apoyo al equipo para entregas estables.',
      'Reduje el bundle de producción de 6 MB a 3 MB (−50 %) migrando a Vite y consolidé un sistema de componentes reutilizable.',
    ],
    metric: {
      value: '6 MB → 3 MB',
      label: 'bundle de producción tras migrar el build a Vite',
    },
  },
  {
    company: 'Citmatel',
    companyUrl: 'https://www.citmatel.cu/es',
    position: 'Desarrollador Frontend',
    type: 'Tiempo completo',
    period: 'Ene 2025 — Ago 2025',
    bullets: [
      'Desarrollé y lideré la arquitectura frontend del portal oficial de meteorología de Cuba (INSMET), hoy en producción.',
      'Implementé las interfaces de consulta pública priorizando legibilidad de datos y comportamiento en conexiones lentas.',
      'Optimicé el rendimiento de carga para un servicio de consulta masiva.',
    ],
    cvBullets: [
      'Lideré la arquitectura frontend del portal oficial de meteorología de Cuba (INSMET), hoy en producción.',
      'Lo migré a React 19 + TypeScript + Vite e integré la API en Django REST Framework, optimizando la carga masiva.',
    ],
  },
];
