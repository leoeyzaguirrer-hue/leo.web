// Datos generales del sitio. Todo lo que se repite en varias páginas vive aquí.

export const site = {
  name: 'Leo Eyzaguirre',
  fullName: 'Leonardo Eyzaguirre Rojas',
  role: 'Psicólogo y psicoterapeuta conductual-contextual',
  roleShort: 'Psicoterapeuta Conductual-Contextual',
  // Título de la portada en Google y al compartir: lo que la gente busca, no la jerga.
  homeTitle: 'Psicólogo en La Paz y online · Terapia y formación en psicología contextual',
  description:
    'Psicólogo en La Paz: terapia para ansiedad, depresión, falta de sentido, duelo, rupturas y problemas de pareja, con terapias contextuales basadas en evidencia. Presencial en La Paz y online.',
  locale: 'es-BO',

  // Año en que empezó la atención clínica. Los «años de experiencia» se calculan solos a partir de aquí.
  clinicalSince: 2017,

  // WhatsApp: solo dígitos, con código de país y sin el signo +.
  whatsapp: '59165677086',
  whatsappDisplay: '+591 65677086',

  email: 'leo.eyzaguirrer@gmail.com',
  instagram: [
    { handle: '@leo.eyzaguirre', url: 'https://www.instagram.com/leo.eyzaguirre/' },  ],
  address: {
    short: 'Irpavi, Calle 16, La Paz – Bolivia',
    full: 'Irpavi, Calle 16, Edificio «Jumeray», La Paz',
    city: 'La Paz',
    country: 'BO',
  },

  // Horario de atención (presencial u online, con cita previa). Lo usan Contacto y los datos para Google.
  horario: [
    { dias: 'Lunes, miércoles, jueves y viernes', horas: '9:00 a 19:00', schemaDias: ['Monday', 'Wednesday', 'Thursday', 'Friday'], abre: '09:00', cierra: '19:00' },
    { dias: 'Martes', horas: '15:00 a 19:00', schemaDias: ['Tuesday'], abre: '15:00', cierra: '19:00' },
  ],
} as const;

/** Años de experiencia clínica, calculados al construir el sitio. */
export const yearsOfPractice = new Date().getFullYear() - site.clinicalSince;

/** Las tres zonas del sitio: la portada (y lo común), el consultorio y la formación. */
/**
 * Accesos al espacio de alumnos del Máster Ítaca: quedan ocultos hasta esta fecha (hora de Bolivia)
 * y aparecen solos ese día. Para cambiarla, edita solo esta línea.
 */
export const itacaDesde = '2027-01-15';

/** ¿Ya llegó la fecha? Se calcula al compilar; en el navegador, main.js revisa lo mismo cada visita. */
export const yaVisible = (desde?: string) => !desde || Date.now() >= new Date(`${desde}T00:00:00-04:00`).getTime();

export type Zona = 'inicio' | 'consultorio' | 'formacion';

/** Zona a la que pertenece una ruta. Decide el menú, el pie y la miga de pan. */
export function zonaDe(pathname: string): Zona {
  if (pathname === '/consultorio' || pathname.startsWith('/consultorio/')) return 'consultorio';
  if (pathname === '/formacion' || pathname.startsWith('/formacion/')) return 'formacion';
  return 'inicio';
}

export const zonas = {
  inicio: { label: 'Inicio', href: '/' },
  consultorio: { label: 'Consultorio', href: '/consultorio' },
  formacion: { label: 'Formación', href: '/formacion' },
} as const;

/** Instagram de cada zona. El del consultorio queda en null hasta que exista: así no aparece en ninguna página. */
export const instagramPorZona: Record<'consultorio' | 'formacion', { handle: string; url: string } | null> = {
  consultorio: null,
  formacion: { handle: '@leo.eyzaguirre', url: 'https://www.instagram.com/leo.eyzaguirre/' },
};

/** Orden lineal de las páginas del consultorio (lo usan los enlaces «Anterior / Siguiente»). */
export const nav = [
  { href: '/consultorio', label: 'Consultorio' },
  { href: '/consultorio/como-trabajo', label: 'Cómo trabajo' },
  { href: '/consultorio/enfoques', label: 'Enfoques' },
  { href: '/consultorio/proceso', label: 'Proceso' },
  { href: '/consultorio/tarifas', label: 'Tarifas' },
  { href: '/consultorio/preguntas-frecuentes', label: 'Preguntas' },
  { href: '/consultorio/contacto', label: 'Contacto' },
] as const;

/** Menú principal agrupado: pocas opciones arriba y el detalle en desplegables. */
export interface MenuLink {
  href: string;
  label: string;
  desc?: string;
  /** Fecha (AAAA-MM-DD) desde la que se muestra el enlace; antes queda oculto. */
  desde?: string;
  /** Enlace que cambia de zona (se muestra más discreto). */
  cambio?: boolean;
}
export interface MenuGroup {
  label: string;
  items: MenuLink[];
}

// Menú principal: el mismo en todo el sitio, con desplegables que muestran lo que hay dentro de cada sección.
const menuGeneral: (MenuLink | MenuGroup)[] = [
  { href: '/', label: 'Inicio' },
  {
    label: 'Sobre mí',
    items: [
      { href: '/quien-soy', label: 'Quién soy', desc: 'Mi presentación y la base de mi trabajo' },
      { href: '/formacion/hoja-de-vida', label: 'Hoja de vida', desc: 'Formación, experiencia clínica y docencia' },
      { href: '/consultorio/enfoques', label: 'Enfoques', desc: 'ACT, FAP, Activación Conductual y DBT' },
    ],
  },
  {
    label: 'Terapia',
    items: [
      { href: '/consultorio#que-atiendo', label: 'Qué atiendo', desc: 'Ansiedad, depresión, duelo y pareja, bipolaridad' },
      { href: '/consultorio/como-trabajo', label: 'Cómo trabajo', desc: 'Análisis funcional y flexibilidad psicológica' },
      { href: '/consultorio/proceso', label: 'El proceso', desc: 'Paso a paso, presencial u online' },
    ],
  },
  {
    label: 'Consulta',
    items: [
      { href: '/consultorio/tarifas', label: 'Tarifas', desc: 'Precios por sesión y paquetes' },
      { href: '/consultorio/preguntas-frecuentes', label: 'Preguntas frecuentes', desc: 'Primera sesión, pagos y confidencialidad' },
      { href: '/consultorio/contacto', label: 'Contacto', desc: 'WhatsApp, correo y consultorio' },
      { href: '/consultorio/medicos', label: 'Para médicos', desc: 'Derivar a un paciente y coordinar el tratamiento' },
    ],
  },
  {
    label: 'Formación',
    items: [
      { href: '/itaca', label: 'Máster Ítaca', desc: 'Laboratorios RFT para alumnos (con clave)', desde: itacaDesde },
      { href: '/formacion/recursos', label: 'Recursos', desc: 'Materiales para consultantes y clínicos' },
      { href: '/formacion/blog', label: 'Blog', desc: 'Artículos de psicología contextual' },
      { href: '/formacion/profesionales', label: 'Para profesionales', desc: 'Supervisión y formación para terapeutas' },
    ],
  },
];

export const menus: Record<Zona, (MenuLink | MenuGroup)[]> = {
  inicio: menuGeneral,
  consultorio: menuGeneral,
  formacion: menuGeneral,
};

/** Enlaces del pie, por zona. */
export const footerNavs: Record<Zona, MenuLink[]> = {
  inicio: [
    { href: '/consultorio', label: 'Consultorio' },
    { href: '/consultorio/medicos', label: 'Para médicos' },
    { href: '/formacion', label: 'Formación' },
    { href: '/quien-soy', label: 'Quién soy' },
    { href: '/consultorio/contacto', label: 'Contacto' },
    { href: '/privacidad', label: 'Privacidad' },
  ],
  consultorio: [
    { href: '/consultorio/ansiedad', label: 'Ansiedad' },
    { href: '/consultorio/depresion', label: 'Depresión' },
    { href: '/consultorio/bipolaridad', label: 'Bipolaridad' },
    { href: '/consultorio/ruptura-de-pareja', label: 'Ruptura de pareja y duelo' },
    { href: '/consultorio/como-trabajo', label: 'Cómo trabajo' },
    { href: '/consultorio/proceso', label: 'El proceso' },
    { href: '/consultorio/tarifas', label: 'Tarifas' },
    { href: '/consultorio/preguntas-frecuentes', label: 'Preguntas frecuentes' },
    { href: '/consultorio/medicos', label: 'Para médicos' },
    { href: '/consultorio/contacto', label: 'Contacto' },
    { href: '/quien-soy', label: 'Quién soy' },
    { href: '/privacidad', label: 'Privacidad' },
  ],
  formacion: [
    { href: '/itaca', label: 'Máster Ítaca', desde: itacaDesde },
    { href: '/formacion/blog', label: 'Blog' },
    { href: '/formacion/recursos', label: 'Recursos' },
    { href: '/formacion/profesionales', label: 'Para profesionales' },
    { href: '/formacion/hoja-de-vida', label: 'Hoja de vida' },
    { href: '/quien-soy', label: 'Quién soy' },
    { href: '/privacidad', label: 'Privacidad' },
  ],
};

/** Enlace a WhatsApp con un mensaje prellenado. Toda la agenda pasa por aquí. */
export function whatsappUrl(message = 'Hola Leo, vi tu página y quisiera más información.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: 'Hola Leo, vi tu página y quisiera más información.',
  agendar: 'Hola Leo, quisiera agendar una primera sesión.',
  presencial: 'Hola Leo, quisiera agendar una sesión presencial en La Paz.',
  online: 'Hola Leo, quisiera agendar una sesión online.',
  tarifasBolivia: 'Hola Leo, vi tus tarifas y quisiera agendar una sesión (estoy en Bolivia).',
  tarifasExterior: 'Hola Leo, vi tus tarifas y quisiera agendar una sesión online (estoy fuera de Bolivia).',
  profesionales: 'Hola Leo, soy profesional de la psicología y quisiera información sobre supervisión o formación.',
  blog: 'Hola Leo, leí tu blog y quisiera hacerte una consulta.',
  noSe: 'Hola Leo, quisiera consultarte por algo que no vi en la lista de tu página.',
  medicos: 'Hola Leo, soy médico y quisiera derivarte a un paciente.',
  bipolaridad: 'Hola Leo, vi tu página sobre bipolaridad y quisiera agendar una primera sesión.',
  formacion: 'Hola Leo, vi tu espacio de formación y quisiera más información.',
} as const;

/**
 * Cartel «Agenda abierta» que aparece al entrar a la web (con X para cerrarlo).
 * Para apagarlo cuando la agenda esté llena, cambia activa a false.
 */
export const agendaAbierta = {
  activa: true,
  mensaje: 'Hola Leo, vi que tienes agenda abierta y quisiera agendar una primera sesión.',
};
