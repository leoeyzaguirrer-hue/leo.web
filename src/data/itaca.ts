// Laboratorios RFT del espacio de alumnos del Máster ITACA (/itaca).
// Origen de los experimentos: repo leoeyzaguirrer-hue/RFT-Web-Leo, carpeta Laboratorio/.
// Diseño: sistema "Ítaca · Laboratorios RFT" (Claude Design). Plan del proyecto: docs/itaca/TAREAS.md
//
// BORRADOR PARA REVISAR: metas, conceptos, preguntas de apertura y relaciones entre labs
// los escribió Claude a partir del temario; Leo debe revisarlos antes de dar la clave a los alumnos.

export interface PaginaLab {
  /** Parte final de la dirección: /itaca/<lab>/<slug> */
  slug: string;
  titulo: string;
  texto: string;
  momento: 'clase' | 'despues';
}

/** Las 5 páginas de cada laboratorio (la misma estructura en los 9). */
export const paginasLab: PaginaLab[] = [
  { slug: 'experimento', titulo: 'El experimento', texto: 'Lo vives antes de que te lo expliquen.', momento: 'clase' },
  { slug: 'que-paso', titulo: 'Qué acaba de pasar', texto: 'Ponemos nombre a lo que hiciste.', momento: 'clase' },
  { slug: 'teoria', titulo: 'Teoría y video', texto: 'La explicación ampliada, con el glosario.', momento: 'despues' },
  { slug: 'practica', titulo: 'Practica', texto: 'Preguntas de repaso con respuesta comentada.', momento: 'despues' },
  { slug: 'sesion-clinica', titulo: 'En sesión clínica', texto: 'Cómo se ve este proceso con un consultante.', momento: 'despues' },
];

/** Las 3 paradas nuevas (decisión de Leo, 10 dic 2026): se migran lab por lab. */
export const paginasTres: PaginaLab[] = [
  { slug: 'experimento', titulo: 'Experimento', texto: 'Lo vives antes de que te lo expliquen.', momento: 'clase' },
  { slug: 'entender', titulo: 'Entender', texto: 'Qué acaba de pasar y la teoría que lo explica, con dibujos.', momento: 'despues' },
  { slug: 'aplicar', titulo: 'Aplicar', texto: 'Preguntas que se corrigen solas, una por una.', momento: 'despues' },
];
/** Labs que ya pasaron a las 3 paradas. Añadir el slug cuando se migre el siguiente. */
export const labsTresParadas = ['01-equivalencia', '02-clave-es', '03-clases-relacionales', '04-transformacion', '05-contextos', '06-coherencia', '07-reglas', '08-valores', '09-fabrica-yo'];
export const tieneTresParadas = (slug: string) => labsTresParadas.includes(slug);
/** Paradas de un laboratorio: 3 si ya se migró, 5 si no. */
export const paginasDe = (slug: string): PaginaLab[] => (tieneTresParadas(slug) ? paginasTres : paginasLab);

export interface LabItaca {
  numero: string;
  slug: string;
  titulo: string;
  /** Nombre corto para el mapa y los enlaces. */
  corto: string;
  resumen: string;
  /** false mientras el contenido interno del laboratorio no esté migrado a la web. */
  publicado: boolean;
  metas: string[];
  conceptos: string[];
  pregunta: string;
  /** Labs con los que se conecta y por qué (relaciones derivadas entre labs). */
  conecta: { slug: string; porque: string }[];
}

export const labsItaca: LabItaca[] = [
  {
    numero: '01', slug: '01-equivalencia', titulo: 'Equivalencia de estímulos', corto: 'Equivalencia',
    resumen: 'La base experimental del lenguaje simbólico.', publicado: false,
    metas: [
      'Cómo se estudia la equivalencia: igualación a la muestra, formas de entrenar y pruebas sin consecuencias.',
      'Qué es una clase de equivalencia: reflexividad, simetría, transitividad y equivalencia.',
      'Por qué al entrenar dos relaciones aparecen cuatro nuevas, y qué tiene que ver eso con el lenguaje.',
    ],
    conceptos: ['Igualación a la muestra', 'Simetría', 'Transitividad', 'Equivalencia', 'Relación derivada'],
    pregunta: 'Si aprendes que VEK va con ZUG y que VEK va con MOL, ¿qué esperas de ZUG y MOL?',
    conecta: [
      { slug: '02-clave-es', porque: 'La palabra que nombra la equivalencia' },
      { slug: '04-transformacion', porque: 'Cuando un miembro de la clase cambia de función' },
    ],
  },
  {
    numero: '02', slug: '02-clave-es', titulo: 'La clave relacional «es»', corto: '«Es»',
    resumen: 'Cómo una palabra controla la forma de relacionar.', publicado: false,
    metas: [
      'Qué es una clave relacional y cómo se aprende: muchos ejemplos, en las dos direcciones.',
      'La diferencia entre relacionar por parecido y relacionar por una clave (RRAA).',
      'Qué se deriva con «es»: el marco de coordinación, con su implicación mutua y combinatoria.',
    ],
    conceptos: ['Clave relacional', 'Marco de coordinación', 'Implicación mutua', 'Implicación combinatoria', 'RRAA'],
    pregunta: 'Si te digo que un DAX es una manzana, ¿qué sabes ya de un DAX sin haberlo visto nunca?',
    conecta: [
      { slug: '01-equivalencia', porque: 'La equivalencia que «es» pone en palabras' },
      { slug: '03-clases-relacionales', porque: 'Otras claves además de «es»' },
    ],
  },
  {
    numero: '03', slug: '03-clases-relacionales', titulo: 'Formación de clases relacionales', corto: 'Clases',
    resumen: 'Responder relacional arbitrariamente aplicable bajo distintas claves.', publicado: false,
    metas: [
      'Qué significa el responder relacional arbitrariamente aplicable (RRAA).',
      'Cómo claves distintas (igual, opuesto, más que) forman redes distintas con los mismos estímulos.',
      'Por qué la RFT cambió los nombres de Sidman, y qué es un marco relacional.',
    ],
    conceptos: ['Marco relacional', 'Implicación mutua', 'Implicación combinatoria', 'Comparación', 'Oposición', 'Distinción'],
    pregunta: 'Si A es más grande que B y B es más grande que C, ¿cómo es C respecto de A? ¿Necesitaste verlos?',
    conecta: [
      { slug: '02-clave-es', porque: 'La primera clave que trabajamos' },
      { slug: '05-contextos', porque: 'Qué contexto selecciona cada clave' },
    ],
  },
  {
    numero: '04', slug: '04-transformacion', titulo: 'Transformación de funciones', corto: 'Transformación',
    resumen: 'Cambio de función sin contacto directo.', publicado: false,
    metas: [
      'Qué es una función de estímulo y tres caminos para adquirirla: contacto, parecido y relación.',
      'Cómo una función se copia, crece, se achica o se invierte según la relación, sin experiencia directa.',
      'Por qué esto ayuda a entender miedos y evitaciones de cosas que nunca nos pasaron.',
    ],
    conceptos: ['Función de estímulo', 'Condicionamiento', 'Generalización', 'Transformación de funciones', 'Evitación'],
    pregunta: '¿Alguna vez algo te dio miedo sin que nada malo te pasara con eso?',
    conecta: [
      { slug: '01-equivalencia', porque: 'Las clases por las que viaja la función' },
      { slug: '07-reglas', porque: 'Las reglas también transforman funciones' },
    ],
  },
  {
    numero: '05', slug: '05-contextos', titulo: 'Claves relacionales y funcionales', corto: 'Claves',
    resumen: 'Crel y Cfunc: qué controla cómo respondemos.', publicado: false,
    metas: [
      'Por qué una misma frase hace cosas distintas según el contexto: no viaja todo.',
      'La diferencia entre clave relacional (Crel), que decide qué relación, y clave funcional (Cfunc), que decide qué función viaja.',
      'Por qué en consulta a veces conviene cambiar el contexto de un pensamiento en vez de discutir su contenido.',
    ],
    conceptos: ['Clave relacional (Crel)', 'Clave funcional (Cfunc)', 'Contenido y contexto', 'Defusión'],
    pregunta: '¿Te pasa lo mismo al leer «limón» en una receta que al imaginarlo en tu boca?',
    conecta: [
      { slug: '03-clases-relacionales', porque: 'Las claves relacionales (Crel)' },
      { slug: '04-transformacion', porque: 'El Cfunc elige qué función se transforma' },
    ],
  },
  {
    numero: '06', slug: '06-coherencia', titulo: 'Coherencia', corto: 'Coherencia',
    resumen: 'Por qué la coherencia sostiene al lenguaje (y a veces nos atrapa).', publicado: false,
    metas: [
      'Por qué buscamos que las cosas tengan sentido aunque nadie nos corrija.',
      'Qué muestran los estudios: muchas personas prefieren lo que tiene sentido, y eso compite con otras consecuencias.',
      'Cómo se mantiene una historia que hace daño: a lo que no encaja se le cambia el sentido.',
    ],
    conceptos: ['Coherencia', 'Dar sentido', 'Reforzador generalizado', 'Red que se confirma sola', 'Funcionalidad'],
    pregunta: '¿Te ha pasado sostener una explicación sobre ti solo porque «encaja»?',
    conecta: [
      { slug: '05-contextos', porque: 'El contexto que sostiene la red' },
      { slug: '07-reglas', porque: 'Seguir reglas para mantener la coherencia' },
    ],
  },
  {
    numero: '07', slug: '07-reglas', titulo: 'Reglas: pliance, tracking y augmenting', corto: 'Reglas',
    resumen: 'El control verbal de la conducta y su aplicación clínica.', publicado: false,
    metas: [
      'Qué es la conducta gobernada por reglas.',
      'La diferencia entre pliance, tracking y augmenting.',
      'Cómo se ve la rigidez por reglas en la consulta.',
    ],
    conceptos: ['Conducta gobernada por reglas', 'Pliance', 'Tracking', 'Augmenting', 'Insensibilidad a las contingencias'],
    pregunta: 'Piensa en una regla que sigues aunque ya no te sirve. ¿Por qué la sigues?',
    conecta: [
      { slug: '06-coherencia', porque: 'La coherencia que mantiene una regla en pie' },
      { slug: '08-valores', porque: 'El augmenting abre la puerta a los valores' },
    ],
  },
  {
    numero: '08', slug: '08-valores', titulo: 'Valores y jerarquía', corto: 'Valores',
    resumen: 'Organización motivacional desde el augmenting.', publicado: false,
    metas: [
      'Qué es un valor desde la RFT: augmenting y marcos de jerarquía.',
      'Cómo una red jerárquica organiza lo que más importa.',
      'Cómo trabajar valores en sesión sin convertirlos en reglas.',
    ],
    conceptos: ['Valores', 'Augmenting', 'Marco de jerarquía', 'Reforzador verbal'],
    pregunta: 'Si nadie fuera a enterarse nunca, ¿qué seguirías haciendo igual?',
    conecta: [
      { slug: '07-reglas', porque: 'El augmenting que da fuerza a un valor' },
      { slug: '09-fabrica-yo', porque: 'El yo que elige una dirección' },
    ],
  },
  {
    numero: '09', slug: '09-fabrica-yo', titulo: 'La fábrica del yo', corto: 'El yo',
    resumen: 'Deícticos, perspectiva y el yo como contexto.', publicado: false,
    metas: [
      'Qué son los marcos deícticos: yo–tú, aquí–allí, ahora–entonces.',
      'Tres formas del yo: como contenido, como proceso y como contexto.',
      'Por qué la toma de perspectiva es central en la terapia.',
    ],
    conceptos: ['Marcos deícticos', 'Toma de perspectiva', 'Yo como contexto', 'Yo como contenido', 'Yo como proceso'],
    pregunta: '¿Quién es el que nota que estás pensando?',
    conecta: [
      { slug: '08-valores', porque: 'Los valores, vistos desde la perspectiva' },
      { slug: '03-clases-relacionales', porque: 'Los deícticos son otra familia de marcos' },
    ],
  },
];

/** Labs cuyo experimento ya está en la web (página 1). Añadir aquí el slug cuando se publique el siguiente. */
export const labsConExperimento = ['01-equivalencia', '02-clave-es', '03-clases-relacionales', '04-transformacion', '05-contextos', '06-coherencia', '07-reglas', '08-valores', '09-fabrica-yo'];
export const tieneExperimento = (slug: string) => labsConExperimento.includes(slug);

/** Las tres etapas del recorrido (salen de la frase de portada: relaciona, transforma y organiza). BORRADOR: Leo debe validar nombres y textos. */
export const etapasItaca = [
  { numero: 1, nombre: 'Relacionar', texto: 'Cómo aprendemos a unir cosas que nunca vimos juntas.', labs: labsItaca.slice(0, 3) },
  { numero: 2, nombre: 'Transformar', texto: 'Cómo esas relaciones cambian lo que sentimos y hacemos.', labs: labsItaca.slice(3, 6) },
  { numero: 3, nombre: 'Organizar', texto: 'Cómo el lenguaje ordena reglas, valores y el yo.', labs: labsItaca.slice(6, 9) },
];
export const etapaDe = (slug: string) => etapasItaca.find((e) => e.labs.some((l) => l.slug === slug))!;

/** Ícono (Ico.astro) de cada una de las 5 páginas, por slug. */
export const iconoPagina: Record<string, 'flask' | 'bulb' | 'play' | 'list' | 'chat'> = {
  experimento: 'flask', 'que-paso': 'bulb', teoria: 'play', practica: 'list', 'sesion-clinica': 'chat', entender: 'bulb', aplicar: 'list',
};

export const labPorSlug = (slug: string) => labsItaca.find((l) => l.slug === slug);
