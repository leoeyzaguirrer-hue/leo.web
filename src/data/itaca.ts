// Laboratorios RFT del espacio de alumnos del Máster ITACA (/itaca).
// Origen: repo leoeyzaguirrer-hue/RFT-Web-Leo, carpeta Laboratorio/.
// Plan y estado del proyecto: docs/itaca/TAREAS.md

export interface LabItaca {
  numero: string;
  slug: string;
  titulo: string;
  resumen: string;
  /** false mientras el laboratorio no esté migrado a la web. */
  publicado: boolean;
}

export const labsItaca: LabItaca[] = [
  { numero: '01', slug: '01-equivalencia', titulo: 'Equivalencia de estímulos', resumen: 'La base experimental del lenguaje simbólico.', publicado: false },
  { numero: '02', slug: '02-clave-es', titulo: 'La clave relacional "es"', resumen: 'Cómo una palabra controla la forma de relacionar.', publicado: false },
  { numero: '03', slug: '03-clases-relacionales', titulo: 'Formación de clases relacionales', resumen: 'Responder relacional arbitrario bajo distintas claves.', publicado: false },
  { numero: '04', slug: '04-transformacion', titulo: 'Transformación de funciones', resumen: 'Cambio de función sin contacto directo.', publicado: false },
  { numero: '05', slug: '05-contextos', titulo: 'Contexto relacional y funcional', resumen: 'Crel y Cfunc: qué controla cómo respondemos.', publicado: false },
  { numero: '06', slug: '06-coherencia', titulo: 'Coherencia', resumen: 'Por qué la coherencia sostiene al lenguaje (y a veces nos atrapa).', publicado: false },
  { numero: '07', slug: '07-reglas', titulo: 'Reglas: pliance, tracking y augmenting', resumen: 'El control verbal de la conducta y su aplicación clínica.', publicado: false },
  { numero: '08', slug: '08-valores', titulo: 'Valores y jerarquía', resumen: 'Organización motivacional desde el augmenting.', publicado: false },
  { numero: '09', slug: '09-fabrica-yo', titulo: 'La fábrica del yo', resumen: 'Deícticos, perspectiva y el yo como contexto.', publicado: false },
];
