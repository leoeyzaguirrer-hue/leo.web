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


  // ---------- Figuras de reemplazos y niveles de salto ----------
  const RIEL = { t: 'linea', x1: 150, y1: 6, x2: 150, y2: 188, g: 4 };
  const con = (base, extra) => ({ ...FIG[base], ...extra });
  const VALLA = (x, h = 24) => [{ t: 'rect', x: x - 2, y: SUELO - h, w: 4, h }, { t: 'linea', x1: x - 9, y1: SUELO - h, x2: x + 9, y2: SUELO - h, g: 4 }];
  const AIRE = (x, y) => ({ ...PIE, x, y, sh: 55, th: -45, to: 12, ar: 40, fo: 30 });
  Object.assign(FIG, {
    banca_mancuerna: con('banca', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    banca_smith: con('banca', { fijos: [...FIG.banca.fijos, RIEL] }),
    inclinado_barra: con('inclinado', { objetos: [{ t: 'disco', en: 'mano', r: 12 }] }),
    inclinado_smith: con('inclinado', { fijos: [...FIG.inclinado.fijos, RIEL], objetos: [{ t: 'disco', en: 'mano', r: 12 }] }),
    curl_mancuerna: con('curl', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    curl_polea: con('curl', { objetos: [{ t: 'cable', desde: [112, 186], en: 'mano' }, { t: 'barra', en: 'mano' }] }),
    frances_mancuerna: con('frances', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    lateral_mancuerna: con('lateral', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    sentadilla_smith: con('sentadilla', { fijos: [RIEL] }),
    rumano_mancuerna: con('rumano', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    militar_mancuerna: con('militar', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    militar_smith: con('militar', { fijos: [RIEL] }),
    salto_mancuernas: con('hex', { objetos: [{ t: 'mancuerna', en: 'mano' }] }),
    bulgara_smith: { fijos: [...FIG.bulgara.fijos, RIEL], poses: FIG.bulgara.poses.map((p) => ({ ...p, ar: -140, fo: 15 })), objetos: [{ t: 'disco', en: 'nuca', r: 14 }] },
    cajon_barra: { fijos: FIG.cajon.fijos, poses: FIG.cajon.poses.map((p) => ({ ...p, ar: -140, fo: 15 })), objetos: [{ t: 'disco', en: 'nuca', r: 14 }] },

    hex_peso: { poses: [
      { ...PIE, ar: 180, fo: 180 },
      { ...PIE, sh: 30, th: -62, to: 48, ar: 180, fo: 180 },
    ], objetos: [{ t: 'disco', en: 'mano', r: 12 }] },

    zancada: { poses: [
      { ...PIE, x: 112, ar: 180, fo: 180, atras: [100, SUELO], rodilla2: 'adelante', pie2: 0 },
      { ...PIE, x: 124, sh: 18, th: -70, to: 6, ar: 180, fo: 180, atras: [58, SUELO], rodilla2: 'abajo', pie2: 160 },
    ], objetos: [{ t: 'mancuerna', en: 'mano' }] },

    prensa: { fijos: [{ t: 'linea', x1: 36, y1: 104, x2: 78, y2: 160, g: 8 }, { t: 'rect', x: 66, y: 158, w: 40, h: 7 }, { t: 'rect', x: 80, y: 165, w: 6, h: 23 }],
      poses: [
        { raiz: 'cadera', x: 78, y: 154, th: 172, sh: -78, to: -36, ar: 150, fo: 150, pie: -45, cab: 10 },
        { raiz: 'cadera', x: 78, y: 154, th: -135, sh: -135, to: -36, ar: 150, fo: 150, pie: -45, cab: 10 },
      ], objetos: [{ t: 'placa', en: 'tobillo', mas: [5, -5], d: [16, 16] }] },

    gemelos_prensa: { fijos: [{ t: 'linea', x1: 36, y1: 104, x2: 78, y2: 160, g: 8 }, { t: 'rect', x: 66, y: 158, w: 40, h: 7 }, { t: 'rect', x: 80, y: 165, w: 6, h: 23 }],
      poses: [
        { raiz: 'cadera', x: 78, y: 154, th: -135, sh: -135, to: -36, ar: 150, fo: 150, pie: -20, cab: 10 },
        { raiz: 'cadera', x: 78, y: 154, th: -135, sh: -135, to: -36, ar: 150, fo: 150, pie: -75, cab: 10 },
      ], objetos: [{ t: 'placa', en: 'punta', mas: [3, -3], d: [16, 16] }] },

    remo_mancuerna: { fijos: [{ t: 'rect', x: 132, y: 150, w: 62, h: 7 }, { t: 'rect', x: 182, y: 157, w: 6, h: 31 }],
      poses: [
        { ...PIE, x: 92, sh: 8, th: -18, to: 78, ar: 180, fo: 180, ar2: 178, fo2: 178 },
        { ...PIE, x: 92, sh: 8, th: -18, to: 78, ar: -118, fo: 172, ar2: 178, fo2: 178 },
      ], objetos: [{ t: 'mancuerna', en: 'mano' }] },

    jalon_triceps: { poses: [
      { ...PIE, ar: 172, fo: 20 },
      { ...PIE, ar: 176, fo: 176 },
    ], objetos: [{ t: 'cable', desde: [124, -6], en: 'mano' }, { t: 'agarre', en: 'mano' }] },

    triceps_mancuerna: { poses: [
      { ...PIE, ar: -12, fo: -160 },
      { ...PIE, ar: -6, fo: -2 },
    ], objetos: [{ t: 'mancuerna', en: 'mano' }] },

    high_pull: { periodo: 2.2, poses: [
      { ...PIE, sh: 10, th: -24, to: 34, ar: -178, fo: -178 },
      { ...PIE, y: 182, pie: 30, to: -4, ar: -110, fo: 95 },
    ], objetos: [{ t: 'disco', en: 'mano', r: 14 }] },

    femoral_acostado: { fijos: [{ t: 'rect', x: 30, y: 150, w: 128, h: 7 }, { t: 'rect', x: 44, y: 157, w: 6, h: 31 }, { t: 'rect', x: 140, y: 157, w: 6, h: 31 }],
      poses: [
        { raiz: 'cadera', x: 96, y: 143, th: -90, sh: -90, to: -88, ar: 180, fo: 150, pie: 90, cab: -20 },
        { raiz: 'cadera', x: 96, y: 143, th: -90, sh: 175, to: -88, ar: 180, fo: 150, pie: 0, cab: -20 },
      ], objetos: [{ t: 'rodillo', en: 'tobillo' }] },

    pase_pecho: { periodo: 1.6, fijos: [{ t: 'rect', x: 184, y: 10, w: 10, h: 178 }],
      poses: [
        { ...PIE, x: 96, sh: 8, th: -14, to: 8, ar: -160, fo: 60 },
        { ...PIE, x: 96, sh: 4, th: -6, to: 14, ar: 86, fo: 88 },
      ], objetos: [{ t: 'balon', en: 'mano', hasta: [173, 92] }] },

    press_maquina: { fijos: [{ t: 'rect', x: 70, y: 80, w: 8, h: 66 }, { t: 'rect', x: 70, y: 146, w: 50, h: 7 }, { t: 'rect', x: 92, y: 153, w: 6, h: 35 }],
      poses: [
        { raiz: 'cadera', x: 86, y: 141, th: -90, sh: 0, to: -4, ar: -160, fo: 62, pie: 0 },
        { raiz: 'cadera', x: 86, y: 141, th: -90, sh: 0, to: -4, ar: 86, fo: 88, pie: 0 },
      ], objetos: [{ t: 'agarre', en: 'mano' }] },

    cruce: { vista: 'frente', poses: [
      { x: 100, y: 110, ar: 120, fo: 116, arI: 120, foI: 116 },
      { x: 100, y: 110, ar: 24, fo: -40, arI: 24, foI: -40 },
    ], objetos: [{ t: 'cable', desde: [190, 22], en: 'mano' }, { t: 'cable', desde: [10, 22], en: 'mano2' }, { t: 'agarre', en: 'mano' }, { t: 'agarre', en: 'mano2' }] },

    caida: { periodo: 3.2, fijos: [{ t: 'rect', x: 16, y: 142, w: 54, h: 46 }], poses: [
      { ...PIE, x: 50, y: 142, ar: 176, fo: 174 },
      { ...PIE, x: 104, sh: 22, th: -50, to: 34, ar: 150, fo: 120 },
      { ...PIE, x: 104, sh: 22, th: -50, to: 34, ar: 150, fo: 120 },
    ] },

    drop_alto: { periodo: 3.4, fijos: [{ t: 'rect', x: 16, y: 128, w: 54, h: 60 }], poses: [
      { ...PIE, x: 50, y: 128, sh: 14, th: -30, to: 20, ar: 176, fo: 174 },
      { ...AGACHADO, x: 104 },
      { ...PIE, x: 112, y: 146, ar: 8, fo: 4, pie: 45 },
    ] },

    drop_una: { periodo: 3.4, fijos: [{ t: 'rect', x: 16, y: 154, w: 54, h: 34 }], poses: [
      { ...PIE, x: 50, y: 154, ar: 176, fo: 174, atras: [60, 128], rodilla2: 'adelante', pie2: 20 },
      { ...PIE, x: 104, sh: 24, th: -54, to: 36, ar: 150, fo: 130, atras: [100, 156], rodilla2: 'adelante', pie2: 20 },
      { ...PIE, x: 112, y: 146, ar: 8, fo: 4, pie: 45, atras: [120, 108], rodilla2: 'adelante', pie2: 30 },
    ] },

    salto_una: { periodo: 2.2, fijos: [{ t: 'rect', x: 116, y: 8, w: 40, h: 5 }], poses: [
      { ...AGACHADO, atras: [98, SUELO], rodilla2: 'adelante', pie2: 0 },
      { ...PIE, x: 104, y: 142, sh: -4, th: 4, to: -3, ar: 6, fo: 0, ar2: 26, fo2: 30, pie: 45, atras: [126, 100], rodilla2: 'adelante', pie2: 40 },
    ] },

    valla_lateral: { vista: 'frente', periodo: 1.5, fijos: [{ t: 'rect', x: 97, y: 166, w: 6, h: 22 }], poses: [
      { x: 68, y: 110, ar: 24, fo: 30, arI: 24, foI: 30 },
      { x: 100, y: 88, ar: 40, fo: 46, arI: 40, foI: 46 },
      { x: 132, y: 110, ar: 24, fo: 30, arI: 24, foI: 30 },
      { x: 100, y: 88, ar: 40, fo: 46, arI: 40, foI: 46 },
    ] },

    vallas: { periodo: 2.6, fijos: [...VALLA(76, 30), ...VALLA(140, 30)], poses: [
      { ...AGACHADO, x: 36, sh: 20, th: -46, to: 30 },
      AIRE(70, 140),
      { ...AGACHADO, x: 104, sh: 20, th: -46, to: 30 },
      AIRE(134, 140),
      { ...AGACHADO, x: 170, sh: 20, th: -46, to: 30 },
    ] },

    valla_salto: { periodo: 3, fijos: [...VALLA(66, 30), { t: 'rect', x: 120, y: 8, w: 40, h: 5 }], poses: [
      { ...AGACHADO, x: 26, sh: 20, th: -46, to: 30 },
      AIRE(60, 140),
      { ...AGACHADO, x: 112 },
      { ...PIE, x: 118, y: 142, sh: -4, th: 4, to: -3, ar: 6, fo: 0, ar2: 26, fo2: 30, pie: 45 },
    ] },
  });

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

  // Reemplazos: trabajan la misma parte del músculo que el original.
  Object.assign(GUIAS, {
    alt_pase_pecho_pared: G('pase_pecho', 'Potencia de pecho, hombros y tríceps.', [
      'De frente a la pared, a un par de metros, balón en el pecho.',
      'Lánzalo fuerte y recto contra la pared estirando los brazos de golpe.',
      'Recíbelo con los brazos flexionados y lanza otra vez sin pausa.',
    ], 'Lanzar suave o arquear la espalda para ayudarte.'),
    alt_banca_smith: G('banca_smith', 'Pecho, tríceps y la parte delantera del hombro.', [
      'Banco centrado: la barra baja a la parte baja del pecho.',
      'Desengancha, baja controlado con los codos a unos 45°.',
      'Empuja hasta estirar y engancha girando las muñecas.',
    ], 'Poner el banco de modo que la barra caiga en el cuello o en el abdomen.'),
    alt_banca_mancuerna: G('banca_mancuerna', 'Pecho, tríceps y la parte delantera del hombro.', [
      'Siéntate con las mancuernas en los muslos y recuéstate llevándolas al pecho.',
      'Empuja hacia arriba acercándolas un poco al final.',
      'Baja lento hasta sentir que el pecho se estira, codos a unos 45°.',
    ], 'Dejar caer las mancuernas al final: bájalas al pecho antes de soltarlas.'),
    alt_press_pecho_maquina: G('press_maquina', 'Pecho, tríceps y la parte delantera del hombro.', [
      'Ajusta el asiento para que los agarres queden a la altura del pecho.',
      'Empuja hasta estirar los brazos sin despegar la espalda del respaldo.',
      'Vuelve lento hasta sentir que el pecho se estira.',
    ], 'Despegar los hombros del respaldo o rebotar al final.'),
    alt_jalon_ancho: G('jalon', 'Dorsales y bíceps.', [
      'Agarre algo más ancho que los hombros y piernas fijas bajo el rodillo.',
      'Saca el pecho y tira de la barra hasta la parte alta del pecho.',
      'Sube controlado hasta estirar los brazos del todo.',
    ], 'Echarte muy atrás o tirar con impulso.'),
    alt_jalon_neutro: G('jalon', 'Dorsales y bíceps, con los codos más cerrados.', [
      'Engancha el triángulo (o un agarre de palmas enfrentadas) y siéntate firme.',
      'Lleva los codos hacia abajo y pegados al cuerpo hasta tocar el pecho.',
      'Sube lento hasta estirar los brazos.',
    ], 'Tirar solo con los brazos: piensa en llevar los codos al bolsillo.'),
    alt_inclinado_barra: G('inclinado_barra', 'Pecho superior, hombro delantero y tríceps.', [
      'Banco a 30–45°, agarre algo más ancho que los hombros.',
      'Baja la barra a la parte alta del pecho, codos a unos 45°.',
      'Empuja hasta estirar los brazos.',
    ], 'Bajar la barra hacia el cuello o despegar los glúteos.'),
    alt_inclinado_smith: G('inclinado_smith', 'Pecho superior, hombro delantero y tríceps.', [
      'Banco a 30–45° colocado para que la barra caiga en la parte alta del pecho.',
      'Desengancha y baja controlado.',
      'Empuja hasta estirar y engancha al terminar.',
    ], 'Poner el banco demasiado vertical: se vuelve un press de hombro.'),
    alt_remo_mancuerna: G('remo_mancuerna', 'Dorsal, espalda media y bíceps.', [
      'Una mano y una rodilla en el banco, espalda recta y paralela al suelo.',
      'Tira de la mancuerna hacia la cadera llevando el codo atrás.',
      'Baja hasta estirar el brazo sin girar el torso.',
    ], 'Girar el torso para subir más peso.'),
    alt_remo_polea: G('remo_cable', 'Espalda media, dorsales y bíceps.', [
      'Siéntate con la espalda recta y las rodillas un poco flexionadas.',
      'Tira del agarre hacia el abdomen juntando las escápulas.',
      'Estira los brazos controlado, sin redondear la espalda.',
    ], 'Balancear el torso adelante y atrás.'),
    alt_curl_mancuerna: G('curl_mancuerna', 'Bíceps y braquial.', [
      'De pie, codos pegados al cuerpo y palmas mirando al frente.',
      'Sube las mancuernas doblando solo los codos.',
      'Baja en 2–3 segundos hasta estirar.',
    ], 'Balancear el torso o adelantar los codos.'),
    alt_curl_polea: G('curl_polea', 'Bíceps y braquial, con tensión todo el recorrido.', [
      'Barra recta o EZ en la polea baja, un paso atrás de la máquina.',
      'Sube doblando solo los codos, pegados al cuerpo.',
      'Baja lento hasta estirar los brazos.',
    ], 'Inclinarte atrás para ayudarte.'),
    alt_frances_mancuerna: G('frances_mancuerna', 'Tríceps, sobre todo la cabeza larga.', [
      'Acostado, una mancuerna en cada mano, brazos estirados sobre los hombros.',
      'Dobla solo los codos y baja las mancuernas a los lados de la cabeza.',
      'Estira los brazos sin mover los codos.',
    ], 'Abrir los codos hacia los lados.'),
    alt_triceps_polea: G('jalon_triceps', 'Tríceps.', [
      'Cuerda en la polea alta, codos pegados al cuerpo.',
      'Estira los brazos hacia abajo y separa un poco la cuerda al final.',
      'Sube lento hasta que los antebrazos pasen la horizontal.',
    ], 'Despegar los codos del cuerpo o inclinarte encima del peso.'),
    alt_lateral_mancuerna: G('lateral_mancuerna', 'Deltoides lateral (el costado del hombro).', [
      'De pie, mancuerna al costado y el codo apenas flexionado.',
      'Sube el brazo hacia el costado hasta la altura del hombro.',
      'Baja lento, sin dejar caer el peso.',
    ], 'Encoger el hombro o impulsarte con el cuerpo.'),
    alt_lateral_maquina: G('lateral', 'Deltoides lateral (el costado del hombro).', [
      'Ajusta el asiento para que el hombro quede alineado con el eje de la máquina.',
      'Sube los brazos hacia los costados hasta la altura del hombro.',
      'Baja lento sin soltar la tensión.',
    ], 'Encoger los hombros hacia las orejas.'),
    alt_sentadilla_smith: G('sentadilla_smith', 'Cuádriceps y glúteos.', [
      'Barra sobre los trapecios y pies un poco por delante de la barra.',
      'Baja hasta que el muslo quede paralelo al suelo, pecho alto.',
      'Sube empujando el suelo con todo el pie.',
    ], 'Que las rodillas se vayan hacia adentro.'),
    alt_sentadilla_hex: G('hex_peso', 'Cuádriceps, glúteos y espalda.', [
      'Dentro de la barra hexagonal, pies al ancho de cadera.',
      'Baja la cadera hasta tomar las asas con la espalda recta y el pecho alto.',
      'Empuja el suelo con las piernas hasta quedar de pie.',
    ], 'Hacerlo como un peso muerto con la cadera alta: aquí bajan las rodillas.'),
    alt_prensa: G('prensa', 'Cuádriceps y glúteos.', [
      'Espalda y cadera pegadas al respaldo, pies al ancho de hombros.',
      'Baja la plataforma hasta que las rodillas lleguen cerca del pecho.',
      'Empuja sin bloquear del todo las rodillas arriba.',
    ], 'Despegar la cadera del asiento al bajar.'),
    alt_rumano_hex: G('rumano', 'Isquiotibiales y glúteos.', [
      'Dentro de la barra hexagonal, rodillas apenas flexionadas.',
      'Lleva la cadera atrás y baja las asas, espalda recta.',
      'Sube empujando la cadera adelante.',
    ], 'Redondear la espalda o doblar mucho las rodillas.'),
    alt_rumano_mancuerna: G('rumano_mancuerna', 'Isquiotibiales y glúteos.', [
      'Mancuernas delante de los muslos, rodillas apenas flexionadas.',
      'Lleva la cadera atrás bajando las mancuernas pegadas a las piernas.',
      'Cuando sientas el tirón atrás del muslo, sube empujando la cadera.',
    ], 'Redondear la espalda o separar las mancuernas de las piernas.'),
    alt_bulgara_smith: G('bulgara_smith', 'Cuádriceps, glúteo y equilibrio.', [
      'Barra de la Smith en los trapecios y el pie de atrás en el banco.',
      'Baja recto hasta que la rodilla de atrás casi toque el suelo.',
      'Sube empujando con el talón delantero.',
    ], 'Que la rodilla delantera se vaya hacia adentro.'),
    alt_zancada_atras: G('zancada', 'Cuádriceps, glúteo y equilibrio.', [
      'De pie con las mancuernas a los costados.',
      'Da un paso largo atrás y baja hasta que la rodilla de atrás casi toque el suelo.',
      'Vuelve empujando con el pie de adelante.',
    ], 'Que el torso se vaya muy adelante o la rodilla hacia adentro.'),
    alt_gemelos_maquina: G('gemelos', 'Gemelos y sóleo.', [
      'Hombros bajo las almohadillas y las puntas en el borde.',
      'Baja el talón hasta estirar y aguanta 1 segundo.',
      'Sube lo más alto que puedas.',
    ], 'Rebotar abajo o doblar las rodillas.'),
    alt_gemelos_prensa: G('gemelos_prensa', 'Gemelos.', [
      'En la prensa, solo la punta de los pies en el borde de la plataforma.',
      'Piernas estiradas (sin bloquear): deja que la plataforma lleve tus tobillos atrás.',
      'Empuja con la punta de los pies lo más lejos que puedas.',
    ], 'Doblar las rodillas o quitar el seguro con los pies en la punta: hazlo con las piernas ya estiradas.'),
    alt_pallof_banda: G('pallof', 'Abdomen y oblicuos: aguantar sin girar.', [
      'Banda atada a la altura del pecho, de costado, manos juntas en el esternón.',
      'Estira los brazos al frente sin dejar que la banda te gire.',
      'Aguanta 2 segundos y vuelve al pecho.',
    ], 'Girar el torso hacia la banda.'),
    alt_militar_mancuerna: G('militar_mancuerna', 'Hombros, tríceps y abdomen.', [
      'Mancuernas a la altura de los hombros, abdomen apretado.',
      'Empuja hacia arriba hasta estirar los brazos.',
      'Baja controlado hasta los hombros.',
    ], 'Arquear la zona lumbar.'),
    alt_militar_smith: G('militar_smith', 'Hombros y tríceps.', [
      'Banco con respaldo vertical debajo de la barra.',
      'Baja la barra hasta la altura del mentón.',
      'Empuja hasta estirar los brazos.',
    ], 'Bajar la barra detrás de la nuca.'),
    alt_dominada: G('dominada', 'Dorsales, bíceps y agarre.', [
      'Cuélgate con un agarre algo más ancho que los hombros.',
      'Lleva los codos abajo y atrás hasta pasar el mentón sobre la barra.',
      'Baja controlado hasta estirar los brazos.',
    ], 'Balancearte o hacer medio recorrido.'),
    alt_banca_cerrada: G('banca', 'Tríceps y pecho bajo.', [
      'Agarre al ancho de los hombros, codos pegados al cuerpo.',
      'Baja la barra a la parte baja del pecho.',
      'Empuja hasta estirar los brazos.',
    ], 'Agarrar demasiado cerrado: fuerza las muñecas.'),
    alt_fondos_maquina: G('fondos', 'Pecho bajo, tríceps y hombro delantero.', [
      'Ajusta el asiento para que las manijas queden a la altura de las costillas.',
      'Empuja hacia abajo hasta estirar los brazos.',
      'Sube lento hasta que el brazo quede paralelo al suelo.',
    ], 'Encoger los hombros.'),
    alt_remo_maquina: G('remo_cable', 'Espalda media, dorsales y bíceps.', [
      'Pecho apoyado en el respaldo, brazos estirados.',
      'Tira llevando los codos atrás y juntando las escápulas.',
      'Estira los brazos controlado.',
    ], 'Despegar el pecho del apoyo.'),
    alt_cruce_poleas: G('cruce', 'Pecho.', [
      'Poleas altas, un paso adelante, codos un poco flexionados.',
      'Junta las manos delante del cuerpo, un poco hacia abajo.',
      'Abre lento hasta sentir que el pecho se estira.',
    ], 'Doblar los codos y convertirlo en un press.'),
    alt_aperturas_mancuerna: G('aperturas', 'Pecho.', [
      'Acostado, mancuernas arriba, codos un poco flexionados.',
      'Ábrelas hacia los lados en arco hasta sentir que el pecho se estira.',
      'Júntalas de nuevo arriba por el mismo arco.',
    ], 'Bajar demasiado o estirar del todo los codos.'),
    alt_pajaros_mancuerna: G('vuelos', 'Deltoides posterior y espalda alta.', [
      'Inclina el torso casi paralelo al suelo (o apoya el pecho en un banco).',
      'Abre los brazos hacia los lados con los codos casi estirados.',
      'Baja lento.',
    ], 'Juntar las escápulas y tirar con la espalda.'),
    alt_vuelos_maquina: G('vuelos', 'Deltoides posterior y espalda alta.', [
      'Siéntate mirando al respaldo, agarres a la altura de los hombros.',
      'Lleva los brazos atrás con los codos casi estirados.',
      'Vuelve lento.',
    ], 'Encoger los hombros.'),
    alt_martillo_mancuerna: G('curl_mancuerna', 'Braquial, antebrazo y bíceps.', [
      'De pie, mancuernas a los costados con las palmas mirándose.',
      'Sube doblando los codos, pegados al cuerpo.',
      'Baja lento hasta estirar.',
    ], 'Balancearte o adelantar los codos.'),
    alt_triceps_mancuerna_alto: G('triceps_mancuerna', 'Tríceps, sobre todo la cabeza larga.', [
      'Sujeta una mancuerna con las dos manos sobre la cabeza.',
      'Bájala detrás de la cabeza doblando los codos.',
      'Estira los brazos sin abrir los codos.',
    ], 'Arquear la espalda: aprieta el abdomen.'),
    alt_frances_barra: G('frances', 'Tríceps, sobre todo la cabeza larga.', [
      'Acostado, brazos estirados sobre la cara.',
      'Dobla solo los codos y baja la barra hacia la frente.',
      'Estira los brazos sin mover los codos.',
    ], 'Abrir los codos hacia los lados.'),
    alt_cargada_colgante: G('cargada', 'Potencia de cadera, piernas y espalda.', [
      'De pie con la barra; bájala hasta justo encima de las rodillas, espalda recta.',
      'Extiende la cadera con fuerza y sube la barra pegada al cuerpo.',
      'Mete los codos rápido y recibe la barra en los hombros.',
    ], 'Tirar con los brazos antes de extender la cadera.'),
    alt_high_pull: G('high_pull', 'Potencia de cadera y espalda alta.', [
      'Barra encima de las rodillas, espalda recta.',
      'Extiende la cadera con fuerza y sube a la punta de los pies.',
      'Deja que la barra siga subiendo hasta el pecho con los codos altos y abiertos.',
    ], 'Hacerlo lento: es un tirón explosivo.'),
    alt_salto_mancuernas: G('salto_mancuernas', 'Potencia de piernas.', [
      'Mancuernas ligeras colgando a los costados.',
      'Baja rápido un cuarto de sentadilla y salta lo más alto que puedas.',
      'Aterriza suave y reacomódate antes de la siguiente.',
    ], 'Usar mancuernas pesadas: si casi no despegas, es mucho.'),
    alt_cajon_barra: G('cajon_barra', 'Cuádriceps, glúteo y potencia.', [
      'Barra en los trapecios y el pie completo sobre el cajón.',
      'Sube rápido empujando con la pierna de arriba.',
      'Baja controlado con la misma pierna.',
    ], 'Impulsarte con la pierna de abajo.'),
    alt_femoral_acostado: G('femoral_acostado', 'Isquiotibiales (atrás del muslo).', [
      'Boca abajo, rodillas justo fuera del banco y el rodillo sobre los tobillos.',
      'Lleva los talones hacia los glúteos.',
      'Baja lento hasta estirar.',
    ], 'Levantar la cadera del banco.'),

    // Niveles de salto (el nivel 2 es lo del plan).
    plio1_pogo: G('pogo', 'Tobillos y tendón de Aquiles: aprender el rebote.', [
      'De pie, rodillas casi estiradas y tobillos firmes.',
      'Rebota bajito sobre la punta de los pies, cómodo.',
      'Busca un ritmo parejo antes que velocidad.',
    ], 'Apoyar los talones o hacer ruido al caer.'),
    plio1_caida: G('caida', 'Aterrizaje: frenar bien antes de rebotar.', [
      'Párate al borde del cajón de 30 cm.',
      'Déjate caer (no saltes) y aterriza con los dos pies a la vez.',
      'Frena en seco: rodillas alineadas con los pies y aguanta 2 segundos.',
    ], 'Que las rodillas se vayan hacia adentro o caer con los talones.'),
    plio1_vertical: G('salto_carrera', 'Salto vertical y coordinación.', [
      'De pie, pies al ancho de cadera.',
      'Baja rápido flexionando rodillas y cadera, brazos atrás.',
      'Salta lanzando los brazos arriba y toca lo más alto que puedas.',
    ], 'Bajar lento o hacer una pausa abajo.'),
    plio3_lateral: G('valla_lateral', 'Tobillos, cadera y cambios de dirección.', [
      'De costado a una valla baja, pies juntos.',
      'Salta por encima de lado a lado rebotando rápido.',
      'Toca el suelo lo mínimo, como un pogo hacia los costados.',
    ], 'Caer con las rodillas hacia adentro o detenerte entre saltos.'),
    plio3_drop_alto: G('drop_alto', 'Reactividad y potencia de piernas.', [
      'Párate al borde de un cajón de 40–45 cm.',
      'Déjate caer y aterriza con los dos pies.',
      'Rebota hacia arriba al instante, lo más rápido y alto que puedas.',
    ], 'Hundirte al caer: si el contacto se alarga, vuelve al cajón de 30 cm.'),
    plio3_una_pierna: G('salto_una', 'Salto a una pierna, como en una bandeja.', [
      'Toma 2 o 3 pasos de carrera.',
      'Despega con un pie y sube la otra rodilla con fuerza.',
      'Estírate hacia arriba y toca lo más alto posible. Alterna de pierna por serie.',
    ], 'Hacer la carrera larga: con 2–3 pasos basta.'),
    plio4_vallas: G('vallas', 'Reactividad y potencia de piernas.', [
      'Pon 4 o 5 vallas medianas en fila, a un paso largo entre ellas.',
      'Salta una tras otra con los dos pies, subiendo las rodillas.',
      'Rebota apenas tocas el suelo, sin pausas entre vallas.',
    ], 'Detenerte entre vallas: si lo necesitas, usa vallas más bajas.'),
    plio4_drop_una: G('drop_una', 'Reactividad a una pierna.', [
      'Párate en un cajón bajo (20–30 cm) sobre un pie.',
      'Déjate caer y aterriza con el mismo pie.',
      'Rebota hacia arriba al instante. Haz todas las reps con una pierna y cambia.',
    ], 'Cajón alto o rodilla hacia adentro al caer.'),
    plio4_valla_salto: G('valla_salto', 'Rebote y salto máximo.', [
      'Párate frente a una valla mediana.',
      'Sáltala con los dos pies y, apenas caigas, rebota directo hacia arriba.',
      'Toca lo más alto que puedas.',
    ], 'Pausar entre la valla y el salto: el chiste es el rebote.'),
  });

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
    pts.mano = pts.W; pts.cadera = pts.H; pts.tobillo = pts.A; pts.punta = pts.T;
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
      else if (o.t === 'placa') e = el(svg, 'line', { class: 'f-barra-fija', 'stroke-width': 6 });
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
      if (o.mas) pos = [pos[0] + o.mas[0], pos[1] + o.mas[1]];
      if (e.tagName === 'line') {
        e.setAttribute('x1', (pos[0] - o.d[0]).toFixed(1)); e.setAttribute('y1', (pos[1] - o.d[1]).toFixed(1));
        e.setAttribute('x2', (pos[0] + o.d[0]).toFixed(1)); e.setAttribute('y2', (pos[1] + o.d[1]).toFixed(1));
      } else if (e.tagName === 'rect') {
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
