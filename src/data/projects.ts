import maxiHabanaCover from '@/assets/images/maxihabana.webp';  
import meteoCover from '@/assets/images/meteo-portal.webp';
import voypatiCover from '@/assets/images/voypati.webp';
import { chipsFor, type TechChip } from './tech';

export type ProjectStatus = 'live' | 'archived' | 'wip';

/** Which framework a project is presented with when the same work exists in two stacks. */
export type StackVariant = 'next' | 'vue';

export type Project = {
  /** URL segment under /proyectos/ — never change one that is already shared. */
  slug: string;
  name: string;
  year: string;
  status: ProjectStatus;
  /** One line, shown in the index row. Keep it under ~140 characters. */
  tagline: string;
  cover?: { src: string; alt: string };
  /** Chips in the index row; only tech with a registered mark survives. */
  chips: TechChip[];
  /** Set only on projects that ship a stack variant — drives chips, stack and overview. */
  stackVariant?: StackVariant;

  /* Detail page */
  role: string;
  context: string;
  overview: string;
  features: string[];
  /** Full stack as prose lines — richer than a chip, no icon required. */
  stack: string[];
  links: {
    demo?: string;
    repo?: string;
    /** Caveat about the links above — restricted region, private repository. */
    note?: string;
  };
};

/**
 * MaxiHabana ships in two framework flavours. Everything outside these three
 * fields — features, links, cover — describes the same product either way.
 */
const maxiHabanaByVariant: Record<
  StackVariant,
  Pick<Project, 'chips' | 'overview' | 'stack'>
> = {
  next: {
    chips: chipsFor(['Next.js', 'React', 'TypeScript', 'Nest.js', 'Tailwind CSS']),
    overview:
      'Tienda online construida de punta a punta: Next.js con App Router en el cliente, Nest.js en el servidor. El reto real no era listar productos: era que alguien con una conexión lenta pudiera encontrar lo que busca, entender qué está disponible en su municipio y llegar al carrito sin fricción. Cada decisión de renderizado se tomó mirando ese escenario, no el de una oficina con fibra.',
    stack: [
      'Next.js (App Router) · React · TypeScript',
      'Nest.js para la API: catálogo, pedidos y autenticación',
      'Tailwind CSS para el sistema visual',
      'Renderizado en servidor y componentes de cliente según el costo de cada vista',
      'Despliegue en producción bajo dominio propio',
    ],
  },
  vue: {
    chips: chipsFor(['Nuxt', 'Vue', 'TypeScript', 'Nest.js', 'Tailwind CSS']),
    overview:
      'Tienda online construida de punta a punta: Nuxt y Vue 3 en el cliente, Nest.js en el servidor. El reto real no era listar productos: era que alguien con una conexión lenta pudiera encontrar lo que busca, entender qué está disponible en su municipio y llegar al carrito sin fricción. Cada decisión de renderizado se tomó mirando ese escenario, no el de una oficina con fibra.',
    stack: [
      'Nuxt · Vue 3 · TypeScript',
      'Nest.js para la API: catálogo, pedidos y autenticación',
      'Tailwind CSS para el sistema visual',
      'Renderizado en servidor e hidratación selectiva según el costo de cada vista',
      'Despliegue en producción bajo dominio propio',
    ],
  },
};

const maxiHabana = (stackVariant: StackVariant): Project => ({
  slug: 'maxihabana',
  name: 'MaxiHabana',
  year: '2026',
  status: 'live',
  tagline:
    'Supermercado online para La Habana: catálogo por departamentos, ofertas, carrito y entrega según provincia y municipio.',
  cover: {
    src: maxiHabanaCover,
    alt: 'Catálogo de MaxiHabana con los filtros por departamento y precio junto a la grilla de productos',
  },
  stackVariant,
  ...maxiHabanaByVariant[stackVariant],
  role: 'Desarrollo fullstack',
  context: 'Jade Technology Group',
  features: [
    'Catálogo con búsqueda, navegación por categorías y vistas dedicadas para destacados y productos en oferta.',
    'Selector de ubicación por provincia y municipio que condiciona la disponibilidad y la entrega.',
    'Carrito de compra persistente y flujo de checkout con los métodos de pago del negocio.',
    'Cuentas de usuario con autenticación y seguimiento de pedidos, resueltas contra una API propia en Nest.js.',
    'Páginas institucionales y de contacto gestionadas como contenido, no como código.',
    'Estados vacíos diseñados: cuando una sección todavía no tiene productos, explica qué falta en vez de mostrar un hueco.',
  ],
  links: {
    demo: 'https://www.maxihabana.com/',
    note: 'Repositorio privado por acuerdo con el cliente; el sitio en producción es público.',
  },
});

export const projects: Project[] = [
  {
    slug: 'voypati',
    name: 'Voypati',
    year: '2026',
    status: 'live',
    tagline:
      'Tienda online, taxi y envíos express en Cuba: catálogo, pedidos, paneles internos y apps en una sola plataforma.',
    cover: {
      src: voypatiCover,
      alt: 'Un taxi de Voypati frente a la tienda y el mapa de entregas',
    },
    chips: chipsFor(['Python', 'Django REST', 'TypeScript', 'Next.js', 'Flutter', 'Docker']),
    role: 'Desarrollo full stack y despliegue',
    context: 'Voypati',
    overview:
      'Voypati reúne en una sola plataforma la tienda online, el servicio de taxi y los envíos express de Cuba. El trabajo no era sumar pantallas: pedidos, combos, devoluciones y precios en USD y CUP tenían que cuadrar entre la tienda, los paneles internos y la app móvil. Por eso los totales y las reglas de cobro viven en el backend, y cada cliente —web, paneles o app— consume el mismo contrato.',
    features: [
      'Catálogo con categorías, colecciones y combos, filtrado y ordenado desde el backend.',
      'Flujo de compra con carrito persistente, checkout y precios en USD y CUP.',
      'Órdenes con devoluciones y total a pagar calculado en el servidor, no en el cliente.',
      'Paneles internos para pedidos, productos, variantes, precios, almacén y caja.',
      'Servicio de taxi y envíos express integrados en la misma plataforma.',
      'Apps de cliente y conductor publicadas en Google Play y App Store, más el punto de venta interno.',
    ],
    stack: [
      'Django + Django REST Framework para pedidos, combos, devoluciones y envíos',
      'Astro + React en la tienda pública',
      'Next.js y React + TypeScript en los paneles internos',
      'Python para el modelo de precios de carga',
      'Flutter en las apps de cliente, conductor y punto de venta',
      'Docker para staging y producción',
    ],
    links: {
      demo: 'https://voypati.com/',
      note: 'Repositorios privados; el sitio en producción es público.',
    },
  },
  {
    slug: 'millos-pos',
    name: 'Millos POS',
    year: '2026',
    status: 'live',
    tagline:
      'Punto de venta completo: caja que sigue vendiendo sin conexión, inventario por sucursal, compras, tesorería y reportes.',
    chips: chipsFor(['Django REST', 'React', 'TypeScript', 'React Native', 'Tailwind CSS']),
    role: 'Creador de la plataforma y desarrollo full stack',
    context: 'Producto propio',
    overview:
      'Millos POS junta en un mismo sistema la caja, el inventario y la administración del negocio. La venta no puede depender de la conexión: la caja sigue vendiendo sin internet y sincroniza cuando vuelve. Sirve a varios negocios a la vez, cada uno con sus datos aislados.',
    features: [
      'Caja con lector de código de barras, impresión térmica, pago en efectivo, tarjeta o mixto, y apertura y cierre.',
      'Ventas sin conexión, sincronizadas al recuperar la red.',
      'Inventario por sucursal, con transferencias y mermas.',
      'Compras, pedidos, apartados y devoluciones.',
      'Reportes y tesorería con tasas de cambio.',
      'Aplicación móvil y soporte multinegocio con datos aislados.',
    ],
    stack: [
      'Django + Django REST Framework en la API',
      'React · TypeScript · Vite en el panel del negocio',
      'TanStack Query, Zustand y React Hook Form + Zod',
      'React Native con Expo en la app móvil',
      'Tailwind CSS para el sistema visual',
      'Astro en el sitio público',
    ],
    links: {
      demo: 'https://millossoft.com/',
    },
  },
  maxiHabana('next'),
  {
    slug: 'tecopos',
    name: 'TecoPOS',
    year: '2025 — 2026',
    status: 'live',
    tagline:
      'Ventas, inventario, tienda online y fidelización para negocios en una sola plataforma.',
    chips: [],
    role: 'Líder Técnico Frontend',
    context: 'Tecopos · Sep 2025 — Jul 2026',
    overview:
      'TecoPOS reúne en una plataforma las ventas, el inventario, la tienda online y la fidelización de un negocio. Fui responsable técnico del frontend: planificación, estimaciones, revisión de pull requests y apoyo al equipo. Consolidé una arquitectura de componentes reutilizables y lideré refactorizaciones que bajaron la tasa de errores recurrentes en producción.',
    features: [
      'Gestión de ventas.',
      'Control de inventario.',
      'Tienda online para el negocio.',
      'Fidelización de clientes.',
    ],
    stack: ['Vite para el build: la migración redujo el bundle de producción de 6 MB a 3 MB'],
    links: {
      demo: 'https://www.tecopos.com/',
    },
  },
  {
    slug: 'portal-meteorologico-insmet',
    name: 'Portal Meteorológico INSMET',
    year: '2025',
    status: 'live',
    tagline:
      'Portal público del Instituto de Meteorología de Cuba: pronósticos, avisos de ciclones, satélite y radar, en producción para consulta nacional.',
    cover: {
      src: meteoCover,
      alt: 'Portada del portal meteorológico con el pronóstico nacional y accesos a satélite y radar',
    },
    chips: chipsFor(['React', 'TypeScript', 'Tailwind CSS', 'Docker']),
    role: 'Arquitectura frontend y desarrollo',
    context: 'Citmatel · Instituto de Meteorología de Cuba',
    overview:
      'Rediseño completo del portal público del INSMET, reemplazando una interfaz heredada por una aplicación en React 19 y TypeScript. El sitio es la vía oficial de consulta meteorológica del país, así que el trabajo se midió por dos cosas: que la información se entienda de un vistazo y que cargue rápido en conexiones lentas.',
    features: [
      'Módulos de visualización: pronóstico territorial, avisos de ciclones tropicales, imágenes de satélite y radar, red de estaciones, sequía y resúmenes climáticos.',
      'Mapas interactivos con Leaflet para pronóstico por provincia y lectura de estaciones en tiempo real.',
      'Panel administrativo con gestión de usuarios, roles y artículos, autenticación JWT y control de acceso por permisos.',
      'Estado de servidor separado del estado de UI: TanStack Query para datos remotos, Zustand para lo que es puramente local.',
      'Formularios validados en el borde con React Hook Form y Zod, de modo que el tipo del formulario y el del backend no se puedan separar en silencio.',
    ],
    stack: [
      'React 19 · TypeScript · Vite',
      'TanStack Query para caché e invalidación de datos remotos',
      'Zustand para estado de interfaz',
      'React Hook Form + Zod para formularios y validación tipada',
      'Leaflet / React-Leaflet para cartografía',
      'Framer Motion para transiciones de vista',
      'Docker para empaquetado y despliegue',
    ],
    links: {
      demo: 'https://meteo.dev.citmatel.cu/',
      note: 'El portal está alojado en infraestructura nacional: solo es accesible desde Cuba.',
    },
  },
];

export const findProject = (slug?: string) =>
  projects.find((project) => project.slug === slug);

/** Wraps around, so the last project points back at the first. */
export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
};
