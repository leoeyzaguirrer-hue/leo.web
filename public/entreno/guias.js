// Guías de técnica de la app Entreno: pasos clave de cada ejercicio y un muñeco animado que lo muestra.
// El muñeco se dibuja con SVG a partir de dos (o más) posturas: la app pasa de una a otra en bucle.
// Ángulos en grados: 0 apunta hacia arriba, 90 hacia adelante (el muñeco mira a la derecha), 180 hacia abajo.
'use strict';
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const R = Math.PI / 180;
  const L = { sh: 38, th: 40, to: 50, ar: 28, fo: 26, cab: 15, pie: 14 };
  const SUELO = 188;

  // ---------- Posturas ----------
  const PIE = { x: 100, y: SUELO, sh: 0, th: 0, to: 0, ar: 180, fo: 180, pie: 0 };
  const BANCO_ACOSTADO = { x: 152, y: SUELO, sh: 0, th: -100, to: -90, pie: 0 };
  const AGACHADO = { x: 100, y: SUELO, sh: 28, th: -62, to: 40, ar: -150, fo: -170, pie: 0 };

  const FIG = {
    balon: { periodo: 1.7, poses: [
      { ...PIE, to: -4, ar: -8, fo: -4 },
      { ...PIE, sh: 25, th: -60, to: 55, ar: 150, fo: 165 },
    ], objetos: [{ t: 'balon', en: 'mano', hasta: [150, 179] }] },

    banca: { fijos: [{ t: 'rect', x: 34, y: 164, w: 84, h: 7 }, { t: 'rect', x: 42, y: 171, w: 6, h: 17 }, { t: 'rect', x: 104, y: 171, w: 6, h: 17 }],
      poses: [{ ...BANCO_ACOSTADO, ar: 0, fo: 0 }, { ...BANCO_ACOSTADO, ar: 150, fo: -20 }], objetos: [{ t: 'disco', en: 'mano', r: 13 }] },

    dominada: { suelo: false, fijos: [{ t: 'linea', x1: 56, y1: 30, x2: 150, y2: 30, g: 5 }, { t: 'linea', x1: 150, y1: 30, x2: 150, y2: 196, g: 5 }],
      poses: [
        { raiz: 'mano', x: 100, y: 32, to: 0, ar: 0, fo: 0, th: 0, sh: 150, pie: 60 },
        { raiz: 'mano', x: 100, y: 32, to: -10, ar: 168, fo: -12, th: -5, sh: 150, pie: 60 },
      ] },

    inclinado: { fijos: [{ t: 'linea', x1: 98, y1: 160, x2: 52, y2: 122, g: 10 }, { t: 'rect', x: 80, y: 157, w: 40, h: 7 }, { t: 'rect', x: 96, y: 164, w: 6, h: 24 }],
      poses: [
        { raiz: 'cadera', x: 102, y: 152, th: -90, sh: 0, to: -50, ar: 0, fo: 0, pie: 0 },
        { raiz: 'cadera', x: 102, y: 152, th: -90, sh: 0, to: -50, ar: 172, fo: 6, pie: 0 },
      ], objetos: [{ t: 'mancuerna', en: 'mano' }] },

    remo_barra: { poses: [
      { ...PIE, sh: 12, th: -25, to: 58, ar: 180, fo: 180 },
      { ...PIE, sh: 12, th: -25, to: 58, ar: -112, fo: 172 },
    ], objetos: [{ t: 'disco', en: 'mano', r: 13 }] },

    curl: { poses: [{ ...PIE, ar: 178, fo: 178 }, { ...PIE, ar: 172, fo: 28 }], objetos: [{ t: 'disco', en: 'mano', r: 10 }] },

    frances: { fijos: [{ t: 'rect', x: 34, y: 164, w: 84, h: 7 }, { t: 'rect', x: 42, y: 171, w: 6, h: 17 }, { t: 'rect', x: 104, y: 171, w: 6, h: 17 }],
      poses: [{ ...BANCO_ACOSTADO, ar: -12, fo: -8 }, { ...BANCO_ACOSTADO, ar: -18, fo: -150 }], objetos: [{ t: 'disco', en: 'mano', r: 11 }] },

    lateral: { vista: 'frente', poses: [
      { x: 100, y: 110, ar: 12, fo: 14, arI: 6, foI: 6 },
      { x: 100, y: 110, ar: 86, fo: 90, arI: 6, foI: 6 },
    ], objetos: [{ t: 'cable', desde: [46, 182], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    sentadilla: { poses: [
      { ...PIE, to: 4, ar: -140, fo: 15 },
      { ...PIE, sh: 30, th: -82, to: 44, ar: -140, fo: 15 },
    ], objetos: [{ t: 'disco', en: 'nuca', r: 14 }] },

    rumano: { poses: [
      { ...PIE, ar: 180, fo: 180 },
      { ...PIE, sh: 8, th: -34, to: 74, ar: -168, fo: -166 },
    ], objetos: [{ t: 'disco', en: 'mano', r: 13 }] },

    bulgara: { fijos: [{ t: 'rect', x: 26, y: 150, w: 50, h: 8 }, { t: 'rect', x: 46, y: 158, w: 6, h: 30 }],
      poses: [
        { ...PIE, x: 124, sh: 4, th: -6, to: 6, atras: [64, 146], rodilla2: 'abajo', pie2: 175 },
        { ...PIE, x: 124, sh: 28, th: -72, to: 16, atras: [64, 146], rodilla2: 'abajo', pie2: 175 },
      ], objetos: [{ t: 'mancuerna', en: 'mano' }] },

    gemelos: { fijos: [{ t: 'rect', x: 98, y: 180, w: 30, h: 8 }],
      poses: [
        { ...PIE, y: 184, ar: -140, fo: 15, pie: -15 },
        { ...PIE, y: 172, ar: -140, fo: 15, pie: 34 },
      ], objetos: [{ t: 'disco', en: 'nuca', r: 14 }] },

    pallof: { fijos: [{ t: 'rect', x: 24, y: 40, w: 8, h: 148 }],
      poses: [
        { ...PIE, sh: 5, th: -8, ar: 170, fo: 22 },
        { ...PIE, sh: 5, th: -8, ar: 94, fo: 92 },
      ], objetos: [{ t: 'cable', desde: [32, 96], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    militar: { poses: [{ ...PIE, ar: 160, fo: -10 }, { ...PIE, ar: -3, fo: 0 }], objetos: [{ t: 'disco', en: 'mano', r: 12 }] },

    jalon: { fijos: [{ t: 'rect', x: 70, y: 147, w: 46, h: 7 }, { t: 'rect', x: 90, y: 154, w: 6, h: 34 }, { t: 'rect', x: 120, y: 122, w: 24, h: 8 }],
      poses: [
        { raiz: 'cadera', x: 96, y: 141, th: -90, sh: 0, to: -6, ar: 8, fo: 6, pie: 0 },
        { raiz: 'cadera', x: 96, y: 141, th: -90, sh: 0, to: -16, ar: -168, fo: 18, pie: 0 },
      ], objetos: [{ t: 'cable', desde: [112, 8], en: 'mano' }, { t: 'barra', en: 'mano' }] },

    fondos: { fijos: [{ t: 'rect', x: 80, y: 101, w: 52, h: 6 }, { t: 'rect', x: 120, y: 107, w: 6, h: 81 }],
      poses: [
        { raiz: 'mano', x: 104, y: 102, to: 6, ar: 178, fo: 180, th: 10, sh: 150, pie: 60 },
        { raiz: 'mano', x: 104, y: 102, to: 28, ar: -95, fo: 178, th: 25, sh: 155, pie: 60 },
      ], objetos: [{ t: 'lastre', en: 'cadera' }] },

    remo_cable: { fijos: [{ t: 'rect', x: 26, y: 176, w: 64, h: 6 }, { t: 'rect', x: 142, y: 160, w: 6, h: 28 }, { t: 'rect', x: 178, y: 96, w: 8, h: 92 }],
      poses: [
        { raiz: 'cadera', x: 60, y: 170, th: -100, sh: -60, to: 20, ar: 88, fo: 90, pie: -80 },
        { raiz: 'cadera', x: 60, y: 170, th: -100, sh: -60, to: 0, ar: -150, fo: 88, pie: -80 },
      ], objetos: [{ t: 'cable', desde: [178, 124], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    aperturas: { vista: 'frente', fijos: [{ t: 'rect', x: 80, y: 26, w: 40, h: 112, suave: true }],
      poses: [
        { x: 100, y: 138, sentado: 1, ar: 88, fo: 98, arI: 88, foI: 98 },
        { x: 100, y: 138, sentado: 1, ar: 44, fo: -96, arI: 44, foI: -96, k: 0.82 },
      ], objetos: [{ t: 'agarre', en: 'mano' }, { t: 'agarre', en: 'mano2' }] },

    vuelos: { vista: 'frente', poses: [
      { x: 100, y: 110, ar: -72, fo: -84, arI: 6, foI: 6 },
      { x: 100, y: 110, ar: 88, fo: 92, arI: 6, foI: 6 },
    ], objetos: [{ t: 'cable', desde: [22, 56], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    martillo: { poses: [{ ...PIE, ar: 178, fo: 176 }, { ...PIE, ar: 172, fo: 26 }],
      objetos: [{ t: 'cable', desde: [112, 186], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    triceps_alto: { poses: [
      { ...PIE, x: 112, sh: -4, th: 12, to: 28, ar: 18, fo: -150, atras: [66, SUELO], rodilla2: 'abajo', pie2: 0 },
      { ...PIE, x: 112, sh: -4, th: 12, to: 28, ar: 30, fo: 36, atras: [66, SUELO], rodilla2: 'abajo', pie2: 0 },
    ], objetos: [{ t: 'cable', desde: [20, 124], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    pogo: { periodo: 0.7, poses: [
      { ...PIE, y: 179, sh: 4, th: -4, to: 2, ar: 168, fo: 150, pie: 40 },
      { ...PIE, y: 160, ar: 176, fo: 166, pie: 48 },
    ] },

    drop: { periodo: 3.4, fijos: [{ t: 'rect', x: 16, y: 142, w: 54, h: 46 }], poses: [
      { ...PIE, x: 50, y: 142, ar: 176, fo: 174 },
      { ...AGACHADO, x: 104 },
      { ...PIE, x: 112, y: 146, ar: 8, fo: 4, pie: 45 },
    ] },

    salto_carrera: { periodo: 2.2, fijos: [{ t: 'rect', x: 116, y: 8, w: 40, h: 5 }], poses: [
      { ...AGACHADO },
      { ...PIE, x: 104, y: 142, sh: -4, th: 4, to: -3, ar: 6, fo: 0, ar2: 26, fo2: 30, pie: 45 },
    ] },

    cargada: { periodo: 2.4, poses: [
      { ...PIE, sh: 16, th: -48, to: 62, ar: -172, fo: -172 },
      { ...PIE, sh: 16, th: -22, to: 8, ar: 100, fo: -35 },
    ], objetos: [{ t: 'disco', en: 'mano', r: 14 }] },

    hex: { periodo: 1.8, poses: [
      { ...PIE, sh: 22, th: -45, to: 30, ar: 180, fo: 180 },
      { ...PIE, y: 156, ar: 180, fo: 180, pie: 40 },
    ], objetos: [{ t: 'disco', en: 'mano', r: 12 }] },

    cajon: { fijos: [{ t: 'rect', x: 112, y: 146, w: 64, h: 42 }], poses: [
      { ...PIE, x: 132, y: 146, sh: 22, th: -56, to: 22, atras: [94, SUELO], rodilla2: 'adelante', pie2: 0 },
      { ...PIE, x: 132, y: 146, to: 2, atras: [112, 134], rodilla2: 'adelante', pie2: 40 },
    ], objetos: [{ t: 'mancuerna', en: 'mano' }] },

    femoral: { fijos: [{ t: 'rect', x: 52, y: 70, w: 10, h: 80 }, { t: 'rect', x: 58, y: 144, w: 56, h: 8 }, { t: 'rect', x: 82, y: 152, w: 6, h: 36 }, { t: 'rect', x: 100, y: 124, w: 26, h: 7 }],
      poses: [
        { raiz: 'cadera', x: 78, y: 138, th: -90, sh: -90, to: -8, ar: 160, fo: 110, pie: -90 },
        { raiz: 'cadera', x: 78, y: 138, th: -90, sh: 25, to: -8, ar: 160, fo: 110, pie: -20 },
      ], objetos: [{ t: 'rodillo', en: 'tobillo' }] },
  };

  // ---------- Guías por ejercicio ----------
  const G = (fig, trabaja, pasos, evita) => ({ fig, trabaja, pasos, evita });
  const LATERAL = G('lateral', 'Deltoides lateral (el costado del hombro).', [
    'Polea abajo. Ponte de costado y toma el cable con la mano más lejana.',
    'Sube el brazo hacia el costado, con el codo apenas flexionado, hasta la altura del hombro.',
    'Baja lento, sin dejar que el peso caiga.',
  ], 'Encoger el hombro hacia la oreja o impulsarte con el torso.');

  const GUIAS = {
    lunes_golpes_con_balon_medicinal: G('balon', 'Potencia de todo el cuerpo y abdomen.', [
      'Pies al ancho de hombros y el balón sobre la cabeza, brazos estirados.',
      'Lánzalo al suelo con todo: abdomen, cadera y brazos a la vez.',
      'Recógelo flexionando las piernas y repite sin pausa larga.',
    ], 'Lanzar solo con los brazos o redondear la espalda al recogerlo.'),
    lunes_press_de_banca_barra: G('banca', 'Pecho, tríceps y la parte delantera del hombro.', [
      'Escápulas juntas y hacia abajo, pies firmes en el suelo, un ligero arco en la espalda.',
      'Baja la barra controlada hasta tocar la parte baja del pecho, codos a unos 45° del cuerpo.',
      'Empuja hacia arriba y un poco hacia atrás hasta estirar los brazos.',
    ], 'Rebotar la barra en el pecho o despegar los glúteos del banco.'),
    lunes_dominada: G('dominada', 'Dorsales, bíceps y agarre.', [
      'Cuélgate con un agarre algo más ancho que los hombros, brazos estirados.',
      'Saca el pecho y lleva los codos hacia abajo y atrás hasta pasar el mentón por encima de la barra.',
      'Baja controlado hasta estirar los brazos del todo.',
    ], 'Balancearte o hacer medio recorrido.'),
    lunes_press_inclinado_mancuerna: G('inclinado', 'Pecho superior, hombro delantero y tríceps.', [
      'Banco a 30–45°, mancuernas a la altura del pecho, escápulas atrás.',
      'Empuja hacia arriba acercando un poco las mancuernas al final.',
      'Baja lento hasta sentir que el pecho se estira.',
    ], 'Abrir los codos a 90° o arquear demasiado la espalda.'),
    lunes_remo_inclinado_barra: G('remo_barra', 'Espalda media, dorsales, bíceps y zona lumbar.', [
      'Inclina el torso unos 45°, espalda recta, rodillas un poco flexionadas.',
      'Tira de la barra hacia el ombligo llevando los codos hacia atrás.',
      'Baja controlado sin perder la postura.',
    ], 'Enderezar el torso para ayudarte con impulso.'),
    lunes_curl_con_barra_ez: G('curl', 'Bíceps y braquial.', [
      'De pie, codos pegados al cuerpo, barra a la altura de los muslos.',
      'Sube la barra doblando solo los codos.',
      'Baja en 2–3 segundos hasta estirar los brazos.',
    ], 'Balancear el torso o adelantar los codos.'),
    lunes_press_frances_barra: G('frances', 'Tríceps, sobre todo la cabeza larga.', [
      'Acostado, brazos estirados sobre la cara, codos apuntando al techo.',
      'Dobla solo los codos y baja la barra hacia la frente o un poco detrás de la cabeza.',
      'Estira los brazos sin mover los codos de su sitio.',
    ], 'Abrir los codos hacia los lados o mover los hombros.'),
    lunes_elevacion_lateral_a_un_brazo_cable: LATERAL,
    miercoles_sentadilla_barra: G('sentadilla', 'Cuádriceps, glúteos, aductores y abdomen.', [
      'Barra sobre los trapecios, pies al ancho de hombros, puntas un poco hacia afuera.',
      'Baja como si te sentaras atrás, rodillas en la dirección de las puntas, pecho alto.',
      'Llega al menos hasta que el muslo quede paralelo al suelo y sube empujando el suelo.',
    ], 'Que las rodillas se vayan hacia adentro o que se levanten los talones.'),
    miercoles_peso_muerto_rumano_barra: G('rumano', 'Isquiotibiales (atrás del muslo), glúteos y zona lumbar.', [
      'De pie con la barra, rodillas apenas flexionadas.',
      'Lleva la cadera hacia atrás y baja la barra pegada a las piernas, espalda recta.',
      'Baja hasta sentir el tirón atrás del muslo (más o menos media tibia) y sube empujando la cadera adelante.',
    ], 'Redondear la espalda o doblar mucho las rodillas: eso ya es otra sentadilla.'),
    miercoles_sentadilla_bulgara: G('bulgara', 'Cuádriceps, glúteo y equilibrio.', [
      'Empeine de atrás apoyado en el banco y el pie delantero un paso largo adelante.',
      'Baja recto hasta que la rodilla de atrás casi toque el suelo.',
      'Sube empujando con el talón delantero.',
    ], 'Que la rodilla delantera se vaya hacia adentro.'),
    miercoles_elevacion_de_gemelos_de_pie_smith: G('gemelos', 'Gemelos y sóleo.', [
      'Puntas de los pies sobre un disco o escalón, barra sobre los trapecios.',
      'Baja el talón hasta estirar y aguanta 1 segundo abajo.',
      'Sube lo más alto que puedas, sobre la punta de los pies.',
    ], 'Rebotar abajo o doblar las rodillas para ayudarte.'),
    miercoles_press_pallof_con_cable: G('pallof', 'Abdomen y oblicuos: aguantar sin girar.', [
      'De costado a la polea, cable a la altura del pecho, manos juntas en el esternón.',
      'Estira los brazos al frente sin dejar que el cable te gire.',
      'Aguanta 2 segundos con los brazos estirados y vuelve al pecho.',
    ], 'Girar el torso o la cadera hacia la polea.'),
    jueves_press_militar_de_pie_barra: G('militar', 'Hombros, tríceps y abdomen.', [
      'De pie, barra sobre la parte alta del pecho, glúteos y abdomen apretados.',
      'Empuja la barra recto hacia arriba y mete la cabeza debajo cuando pase.',
      'Termina con los brazos estirados y la barra encima de la mitad del pie.',
    ], 'Arquear la zona lumbar para ayudarte.'),
    jueves_jalon_al_pecho_cable: G('jalon', 'Dorsales y bíceps.', [
      'Siéntate con las piernas fijas bajo el rodillo, agarre algo más ancho que los hombros.',
      'Saca el pecho y tira de la barra hasta la parte alta del pecho, codos hacia abajo.',
      'Sube controlado hasta estirar los brazos.',
    ], 'Echarte muy atrás o tirar con impulso.'),
    jueves_fondos_con_lastre: G('fondos', 'Pecho bajo, tríceps y hombro delantero.', [
      'Sujétate en las paralelas con los brazos estirados y el lastre colgando del cinturón.',
      'Baja inclinándote un poco adelante hasta que el brazo quede paralelo al suelo.',
      'Sube empujando hasta estirar los codos.',
    ], 'Bajar de más si te molesta el hombro, o encoger los hombros.'),
    jueves_remo_sentado_en_cable_agarre_recto: G('remo_cable', 'Espalda media, dorsales y bíceps.', [
      'Siéntate con la espalda recta y las rodillas un poco flexionadas.',
      'Tira del agarre hacia el abdomen juntando las escápulas.',
      'Estira los brazos controlado, sin redondear la espalda.',
    ], 'Balancear el torso adelante y atrás.'),
    jueves_aperturas_pec_fly_maquina: G('aperturas', 'Pecho.', [
      'Ajusta el asiento para que las manos queden a la altura del pecho.',
      'Junta las manos al frente con los codos un poco flexionados.',
      'Abre lento hasta sentir que el pecho se estira.',
    ], 'Doblar los codos y convertirlo en un press.'),
    jueves_elevacion_lateral_a_un_brazo_cable: LATERAL,
    jueves_vuelos_posteriores_a_un_brazo_cable: G('vuelos', 'Deltoides posterior y espalda alta.', [
      'Polea a la altura del hombro. Toma el cable con la mano contraria, cruzado delante del cuerpo.',
      'Lleva el brazo hacia afuera y atrás a la altura del hombro, con el codo casi estirado.',
      'Vuelve lento hasta cruzar otra vez el cuerpo.',
    ], 'Girar el torso o tirar con la espalda.'),
    jueves_curl_martillo_cable: G('martillo', 'Braquial, antebrazo y bíceps.', [
      'Polea abajo con cuerda, palmas mirándose.',
      'Sube doblando los codos, pegados al cuerpo.',
      'Baja lento hasta estirar.',
    ], 'Adelantar los codos o balancearte.'),
    jueves_extension_de_triceps_por_encima_de_la_cabeza_cable: G('triceps_alto', 'Tríceps, sobre todo la cabeza larga.', [
      'De espaldas a la polea, cuerda detrás de la cabeza, un pie adelante.',
      'Estira los brazos hacia adelante y arriba, codos cerca de la cabeza.',
      'Vuelve lento hasta sentir que el tríceps se estira.',
    ], 'Abrir los codos o mover los hombros.'),
    sabado_pogo_hops: G('pogo', 'Tobillos y tendón de Aquiles: rebote rápido.', [
      'De pie, rodillas casi estiradas y tobillos firmes.',
      'Rebota sobre la punta de los pies tocando el suelo lo menos posible.',
      'Usa los brazos para el ritmo; busca rapidez, no altura máxima.',
    ], 'Doblar mucho las rodillas o apoyar los talones.'),
    sabado_salto_en_profundidad_drop_jump: G('drop', 'Reactividad y potencia de piernas.', [
      'Párate al borde de un cajón bajo (30–40 cm).',
      'Déjate caer (no saltes) y aterriza con los dos pies.',
      'Apenas toques el suelo, rebota hacia arriba lo más rápido y alto que puedas.',
    ], 'Quedarte mucho tiempo en el suelo o aterrizar con las rodillas hacia adentro.'),
    sabado_salto_con_carrera_23_pasos: G('salto_carrera', 'Salto vertical y coordinación.', [
      'Toma 2 o 3 pasos de carrera, como para clavar.',
      'Último paso largo y rápido: frena con los dos pies y lleva los brazos atrás.',
      'Salta lanzando los brazos arriba y toca lo más alto posible.',
    ], 'Hacer la carrera demasiado larga o lenta.'),
    sabado_cargada_de_potencia: G('cargada', 'Potencia de cadera, piernas y espalda.', [
      'Barra sobre la mitad del pie, espalda recta, brazos estirados.',
      'Sube la barra pegada al cuerpo y, al pasar las rodillas, extiende la cadera con fuerza.',
      'Mete los codos rápido hacia adelante y recibe la barra en los hombros con las rodillas un poco flexionadas.',
    ], 'Tirar con los brazos antes de extender la cadera.'),
    sabado_salto_con_barra_hexagonal: G('hex', 'Potencia de piernas.', [
      'Dentro de la barra hexagonal, brazos estirados y carga ligera.',
      'Baja rápido un cuarto de sentadilla y salta lo más alto que puedas.',
      'Aterriza suave, con las rodillas flexionadas, y reacomódate antes de la siguiente.',
    ], 'Usar demasiado peso: si casi no despegas, es mucho.'),
    sabado_subida_al_cajon_mancuerna: G('cajon', 'Cuádriceps, glúteo y potencia.', [
      'Pie completo sobre el cajón, mancuernas a los costados.',
      'Sube rápido empujando con la pierna de arriba hasta estirarla.',
      'Baja controlado con la misma pierna.',
    ], 'Impulsarte con la pierna que está abajo.'),
    sabado_curl_de_pierna_sentado_maquina: G('femoral', 'Isquiotibiales (atrás del muslo).', [
      'Ajusta la máquina: rodilla alineada con el eje y el rodillo justo sobre el tobillo.',
      'Lleva los talones hacia abajo y atrás todo lo que puedas.',
      'Vuelve lento hasta estirar las piernas.',
    ], 'Despegar la cadera del asiento.'),
  };

  // ---------- Geometría ----------
  const dir = (a, l) => [Math.sin(a * R) * l, -Math.cos(a * R) * l];
  const suma = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const mezcla = (a, b, s) => a + (b - a) * s;

  function rodillaIK(H, T, l1, l2, hacia) {
    const dx = T[0] - H[0]; const dy = T[1] - H[1];
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
    const base = Math.atan2(dy, dx);
    const alfa = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    const k1 = [H[0] + Math.cos(base + alfa) * l1, H[1] + Math.sin(base + alfa) * l1];
    const k2 = [H[0] + Math.cos(base - alfa) * l1, H[1] + Math.sin(base - alfa) * l1];
    if (hacia === 'adelante') return k1[0] > k2[0] ? k1 : k2;
    return k1[1] > k2[1] ? k1 : k2;
  }

  // Puntos del muñeco de perfil.
  function lado(p) {
    const A = [0, 0];
    const K = suma(A, dir(p.sh, L.sh)); const H = suma(K, dir(p.th, L.th));
    const S = suma(H, dir(p.to, L.to)); const C = suma(S, dir(p.to + (p.cab || 0), L.cab));
    const E = suma(S, dir(p.ar, L.ar)); const W = suma(E, dir(p.fo, L.fo));
    const T = suma(A, [Math.cos((p.pie || 0) * R) * L.pie, Math.sin((p.pie || 0) * R) * L.pie]);
    const pts = { A, K, H, S, C, E, W, T };
    if (p.ar2 != null) { pts.E2 = suma(S, dir(p.ar2, L.ar)); pts.W2 = suma(pts.E2, dir(p.fo2, L.fo)); }
    const raiz = p.raiz === 'cadera' ? H : p.raiz === 'mano' ? W : A;
    const dx = p.x - raiz[0]; const dy = p.y - raiz[1];
    for (const k of Object.keys(pts)) pts[k] = [pts[k][0] + dx, pts[k][1] + dy];
    if (p.atras) {
      pts.A2 = p.atras; pts.K2 = rodillaIK(pts.H, p.atras, L.th, L.sh, p.rodilla2);
      const a2 = p.pie2 || 0; pts.T2 = suma(p.atras, [Math.cos(a2 * R) * L.pie, Math.sin(a2 * R) * L.pie]);
    }
    pts.nuca = suma(pts.S, suma(dir(p.to - 90, 9), dir(p.to, -4)));
    pts.mano = pts.W; pts.cadera = pts.H; pts.tobillo = pts.A;
    return pts;
  }

  // Puntos del muñeco de frente (para laterales, vuelos y aperturas).
  function frente(p) {
    const x = p.x; const y = p.y; const k = p.k || 1;
    const pts = { cadD: [x + 8, y], cadI: [x - 8, y], cuello: [x, y - 50], SD: [x + 16, y - 47], SI: [x - 16, y - 47], C: [x, y - 63] };
    if (p.sentado) {
      pts.KD = [x + 15, y + 12]; pts.KI = [x - 15, y + 12]; pts.AD = [x + 15, y + 50]; pts.AI = [x - 15, y + 50];
    } else {
      pts.KD = [x + 10, y + 39]; pts.KI = [x - 10, y + 39]; pts.AD = [x + 12, y + 78]; pts.AI = [x - 12, y + 78];
    }
    const brazo = (S, ar, fo, s) => { const E = [S[0] + s * Math.sin(ar * R) * L.ar * k, S[1] + Math.cos(ar * R) * L.ar * k]; return [E, [E[0] + s * Math.sin(fo * R) * L.fo, E[1] + Math.cos(fo * R) * L.fo]]; };
    [pts.ED, pts.WD] = brazo(pts.SD, p.ar, p.fo, 1);
    [pts.EI, pts.WI] = brazo(pts.SI, p.arI ?? 6, p.foI ?? 6, -1);
    pts.mano = pts.WD; pts.mano2 = pts.WI; pts.cadera = [x, y];
    return pts;
  }

  // ---------- Dibujo ----------
  function el(padre, tag, attrs) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
    padre.appendChild(e); return e;
  }
  const lista = (ps) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  function montar(svg, clave) {
    const fig = FIG[clave]; if (!fig) return null;
    svg.textContent = '';
    svg.setAttribute('viewBox', '-4 -18 208 218');
    if (fig.suelo !== false) el(svg, 'line', { x1: 8, y1: SUELO + 2, x2: 192, y2: SUELO + 2, class: 'f-suelo' });
    for (const f of fig.fijos || []) {
      if (f.t === 'rect') el(svg, 'rect', { x: f.x, y: f.y, width: f.w, height: f.h, rx: 3, class: f.suave ? 'f-fijo suave' : 'f-fijo' });
      else el(svg, 'line', { x1: f.x1, y1: f.y1, x2: f.x2, y2: f.y2, class: 'f-barra-fija', 'stroke-width': f.g || 6 });
    }
    const n = {};
    const cables = (fig.objetos || []).filter((o) => o.t === 'cable').map((o) => {
      el(svg, 'circle', { cx: o.desde[0], cy: o.desde[1], r: 5, class: 'f-polea' });
      return { o, l: el(svg, 'line', { class: 'f-cable' }) };
    });
    if (fig.vista === 'frente') {
      n.piernas = el(svg, 'polyline', { class: 'f-cuerpo' });
      n.pierna2 = el(svg, 'polyline', { class: 'f-cuerpo' });
      n.torso = el(svg, 'polyline', { class: 'f-cuerpo f-torso' });
      n.hombros = el(svg, 'line', { class: 'f-cuerpo' });
      n.brazoI = el(svg, 'polyline', { class: 'f-cuerpo' });
      n.brazoD = el(svg, 'polyline', { class: 'f-cuerpo f-activo' });
    } else {
      n.pierna2 = el(svg, 'polyline', { class: 'f-lejos' });
      n.brazo2 = el(svg, 'polyline', { class: 'f-lejos' });
      n.torso = el(svg, 'line', { class: 'f-cuerpo f-torso' });
      n.pierna = el(svg, 'polyline', { class: 'f-cuerpo' });
    }
    n.cabeza = el(svg, 'circle', { r: 10, class: 'f-cabeza' });
    if (fig.vista !== 'frente') n.brazo = el(svg, 'polyline', { class: 'f-cuerpo f-activo' });
    const objs = (fig.objetos || []).filter((o) => o.t !== 'cable').map((o) => {
      let e;
      if (o.t === 'disco') e = el(svg, 'circle', { r: o.r || 12, class: 'f-disco' });
      else if (o.t === 'balon') e = el(svg, 'circle', { r: 10, class: 'f-balon' });
      else if (o.t === 'mancuerna') e = el(svg, 'rect', { width: 16, height: 9, rx: 3, class: 'f-disco' });
      else if (o.t === 'barra') e = el(svg, 'rect', { width: 34, height: 5, rx: 2.5, class: 'f-disco' });
      else if (o.t === 'rodillo') e = el(svg, 'circle', { r: 7, class: 'f-disco' });
      else if (o.t === 'lastre') { e = el(svg, 'circle', { r: 9, class: 'f-disco' }); o.cadena = el(svg, 'line', { class: 'f-cable' }); }
      else e = el(svg, 'circle', { r: 4.5, class: 'f-agarre' });
      return { o, e };
    });
    return { fig, n, cables, objs, ghost: null };
  }

  const suave = (s) => 0.5 - 0.5 * Math.cos(Math.PI * s);
  // De perfil, los ángulos giran por el camino corto (así el brazo baja en vez de dar la vuelta por arriba).
  const ANGULOS = new Set(['sh', 'th', 'to', 'ar', 'fo', 'ar2', 'fo2', 'cab']);
  function postura(fig, t) {
    const ps = fig.poses; const per = fig.periodo || 2.6;
    const nTramos = ps.length === 2 ? 2 : ps.length;
    const fase = ((t / per) % 1 + 1) % 1 * nTramos;
    const i = Math.floor(fase); const s = suave(fase - i);
    const a = ps.length === 2 ? (i === 0 ? ps[0] : ps[1]) : ps[i % ps.length];
    const b = ps.length === 2 ? (i === 0 ? ps[1] : ps[0]) : ps[(i + 1) % ps.length];
    const p = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const va = a[k] ?? b[k]; const vb = b[k] ?? a[k];
      if (typeof va === 'number' && ANGULOS.has(k) && fig.vista !== 'frente') p[k] = va + ((((vb - va) % 360) + 540) % 360 - 180) * s;
      else if (typeof va === 'number') p[k] = mezcla(va, vb, s);
      else if (Array.isArray(va)) p[k] = [mezcla(va[0], vb[0], s), mezcla(va[1], vb[1], s)];
      else p[k] = s < 0.5 ? va : vb;
    }
    const haciaB = ps.length === 2 ? (i === 0 ? s : 1 - s) : null;
    return { p, haciaB };
  }

  function pintar(m, t) {
    const { fig, n } = m;
    const { p, haciaB } = postura(fig, t);
    const q = fig.vista === 'frente' ? frente(p) : lado(p);
    if (fig.vista === 'frente') {
      n.piernas.setAttribute('points', lista([q.AD, q.KD, q.cadD]));
      n.pierna2.setAttribute('points', lista([q.AI, q.KI, q.cadI]));
      n.torso.setAttribute('points', lista([q.cadI, q.cadD, [p.x, p.y], q.cuello]));
      n.hombros.setAttribute('x1', q.SI[0]); n.hombros.setAttribute('y1', q.SI[1]);
      n.hombros.setAttribute('x2', q.SD[0]); n.hombros.setAttribute('y2', q.SD[1]);
      n.brazoI.setAttribute('points', lista([q.SI, q.EI, q.WI]));
      n.brazoD.setAttribute('points', lista([q.SD, q.ED, q.WD]));
    } else {
      if (q.A2) n.pierna2.setAttribute('points', lista([q.H, q.K2, q.A2, q.T2]));
      else n.pierna2.setAttribute('points', lista([q.H, q.K, q.A, q.T]));
      n.brazo2.setAttribute('points', q.E2 ? lista([q.S, q.E2, q.W2]) : '');
      n.torso.setAttribute('x1', q.H[0]); n.torso.setAttribute('y1', q.H[1]);
      n.torso.setAttribute('x2', q.S[0]); n.torso.setAttribute('y2', q.S[1]);
      n.pierna.setAttribute('points', lista([q.T, q.A, q.K, q.H]));
      n.brazo.setAttribute('points', lista([q.S, q.E, q.W]));
    }
    n.cabeza.setAttribute('cx', q.C[0]); n.cabeza.setAttribute('cy', q.C[1]);
    for (const { o, l } of m.cables) {
      const w = q[o.en];
      l.setAttribute('x1', o.desde[0]); l.setAttribute('y1', o.desde[1]); l.setAttribute('x2', w[0]); l.setAttribute('y2', w[1]);
    }
    for (const { o, e } of m.objs) {
      let pos = q[o.en];
      if (o.hasta && haciaB != null) { const s2 = haciaB * haciaB; pos = [mezcla(pos[0], o.hasta[0], s2), mezcla(pos[1], o.hasta[1], s2)]; }
      if (o.t === 'lastre') {
        const c = [pos[0] + 2, pos[1] + 24];
        o.cadena.setAttribute('x1', pos[0]); o.cadena.setAttribute('y1', pos[1]); o.cadena.setAttribute('x2', c[0]); o.cadena.setAttribute('y2', c[1]);
        pos = c;
      }
      if (e.tagName === 'rect') {
        e.setAttribute('x', (pos[0] - Number(e.getAttribute('width')) / 2).toFixed(1));
        e.setAttribute('y', (pos[1] - Number(e.getAttribute('height')) / 2).toFixed(1));
      } else { e.setAttribute('cx', pos[0].toFixed(1)); e.setAttribute('cy', pos[1].toFixed(1)); }
    }
  }

  // Animación de todas las figuras visibles con un solo bucle.
  const activas = new Set();
  let bucle = null;
  const quieto = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animar() {
    for (const m of activas) {
      if (!m.svg.isConnected) { activas.delete(m); continue; }
      pintar(m, performance.now() / 1000);
    }
    bucle = activas.size ? requestAnimationFrame(animar) : null;
  }
  function iniciar(raiz) {
    raiz.querySelectorAll('svg[data-figura]').forEach((svg) => {
      const m = montar(svg, svg.dataset.figura); if (!m) return;
      m.svg = svg;
      const per = m.fig.periodo || 2.6;
      if (quieto() || svg.dataset.quieto) { pintar(m, per / 2); return; }
      activas.add(m);
    });
    if (activas.size && !bucle) bucle = requestAnimationFrame(animar);
  }

  window.ENTRENO_GUIAS = {
    guia: (id) => GUIAS[id] || null,
    iniciar,
    // Para pruebas: dibuja una figura en un instante dado (0 = primera postura).
    dibujar: (svg, clave, t) => { const m = montar(svg, clave); if (m) pintar(m, t); },
    figuras: () => Object.keys(FIG),
    periodo: (clave) => FIG[clave]?.periodo || 2.6,
    poses: (clave) => FIG[clave]?.poses.length || 0,
  };
})();
