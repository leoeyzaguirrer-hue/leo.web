// Laboratorio 08 · Valores y jerarquía: «un "es" que solo baja» (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-08): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo, con otras palabras y el otro valor del original.
// Nada avanza solo: se avanza con el botón "Siguiente", el teclado o el control remoto (salvo la pausa de 5 segundos del paso 10).
// Especificación: docs/itaca/contenido/08-valores.md, página "1 · El experimento" (16 pasos y notas de desarrollo).
// Base: el motor de los labs 02 y 03 (misma escena, barra de pasos, índice, notas, pausa y guardado del alumno).
// Lo nuevo: el árbol que se dibuja (paso 8), la pirámide de tres niveles (pasos 10 a 15), la escala de 1 a 5 y las preguntas
// Sí · No · No se puede saber (teclas S, N y X, o 1, 2 y 3).
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los estilos se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (frases, resumen) e itaca-lab08.css (lo propio).
// Privacidad: no hay ningún campo de texto. Solo el alumno guarda algo en su navegador (su paso y sus respuestas).
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · S N X o 1 2 3 elegir · 1 a 5 en la escala
//         F pantalla completa · I índice · N notas (fuera de las preguntas) · P pausa (alumno) · R reiniciar · Esc cerrar paneles.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab08]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');

  // ---------- Estímulos ----------
  // Clase: ZIMA > VORK, PELT > LUSO, NIRA (dos tipos de VORK). Alumno: FASU > NOLK, DIRP > WEMA, YOTI.
  // Z = categoría de arriba, V = la del medio que tiene miembros, P = la otra del medio, L y N = miembros de abajo.
  const E = ALUMNO
    ? {
        Z: 'FASU', V: 'NOLK', P: 'DIRP', L: 'WEMA', N: 'YOTI',
        baja: { frase: 'Todos los FASU flotan en el agua.', corto: 'flota', pregN: '¿Un YOTI flota en el agua?', pregP: '¿Un DIRP flota en el agua?' },
        sube: { frase: 'Este WEMA tiene púas.', corto: 'púas', pregV: '¿Los NOLK tienen púas?', pregZ: '¿Los FASU tienen púas?', pregN: '¿Un YOTI tiene púas?' },
        valor: 'Vivir con honestidad',
        dirs: ['Decir la verdad', 'Responsabilidad personal', 'Ser consistente'],
        usada: 1,
        dirFrase: 'Una forma de vivir con honestidad es **la responsabilidad personal**.',
        accion: 'Decirle a tu equipo que el error del informe fue tuyo.',
        accionCorta: 'Decir que el error fue mío',
        union: 'Decirle a tu equipo que el error fue tuyo es una forma de asumir tu responsabilidad. Asumirla es una forma de vivir con honestidad.',
        pensar: 'Piensa en una situación tuya en la que decir la verdad te costó, o te costaría. No la escribas: solo tenla presente.',
        imaginaTitulo: '¿Y si decir la verdad estuviera unido a algo muy importante para ti?',
        imagina: 'Imagina que vivir con honestidad es algo que de verdad te importa. No por lo que piensen los demás, sino porque es la clase de persona que quieres ser, aunque nadie se entere.',
        nueva: 'Decir «no sé» en una reunión en la que todos parecen saber.',
        nuevaPorque: ['dices lo que de verdad pasa: no sabes, y no lo escondes', 'te haces cargo de lo que te falta, en vez de fingir que lo sabes', 'lo que muestras coincide con lo que sabes, también cuando cuesta'],
        nuevaDestino: [0],
        masDeUna: [0, 2],
        pregValor: '¿es una forma de vivir con honestidad?',
        falla: 'Por miedo, dejaste que culparan a otro del error.',
        pregFalla: 'Lo que falló fue una acción. ¿Esa falla sube hasta el valor y borra que te importe vivir con honestidad?',
        roja: 'Me callé. Soy un mentiroso. En verdad no me importa la honestidad.',
        meta: 'Decirle a tu equipo, el lunes, que el error del informe fue tuyo.',
        pregMeta: '¿Cuándo terminas de vivir con honestidad?',
        preg15: 'Si nadie fuera a enterarse nunca, ¿seguirías diciendo que el error fue tuyo?',
        cimaB: 'Vivir con honestidad',
      }
    : {
        Z: 'ZIMA', V: 'VORK', P: 'PELT', L: 'LUSO', N: 'NIRA',
        baja: { frase: 'Todos los ZIMA brillan en la oscuridad.', corto: 'brilla', pregN: '¿Un NIRA brilla en la oscuridad?', pregP: '¿Un PELT brilla en la oscuridad?' },
        sube: { frase: 'Este LUSO tiene alas.', corto: 'alas', pregV: '¿Los VORK tienen alas?', pregZ: '¿Los ZIMA tienen alas?', pregN: '¿Un NIRA tiene alas?' },
        valor: 'Contribuir al bienestar de otros',
        dirs: ['Cuidar', 'Acompañar', 'Formar'],
        usada: 1,
        dirFrase: 'Una forma de contribuir es **acompañar**.',
        accion: 'Pasar dos horas en una sala de espera, acompañando a alguien a una cita médica.',
        accionPersona: 'Pasar dos horas en una sala de espera, acompañando a esa persona a una cita médica.',
        accionCorta: 'Dos horas en la sala de espera',
        union: 'Dos horas de sala de espera son una forma de acompañar a esa persona. Acompañarla es una forma de contribuir a su bienestar.',
        pensar: 'Piensen en una persona concreta que les importe mucho. No digan quién.',
        imaginaTitulo: '¿Y si esas dos horas estuvieran unidas a algo muy importante para ustedes?',
        imagina: 'Imaginen que contribuir al bienestar de otros es algo que de verdad les importa. No porque alguien los mire, sino porque es la clase de persona que quieren ser.',
        nueva: 'Repasar la tarea con un sobrino sin darle la respuesta.',
        nuevaPorque: ['cuidas que aprenda, no solo que termine', 'estás a su lado mientras lo resuelve', 'lo ayudas a aprender a pensarla por sí mismo'],
        nuevaDestino: [2],
        masDeUna: [1, 2],
        pregValor: '¿es una forma de contribuir al bienestar de otros?',
        falla: 'El jueves te quedaste dormido y no fuiste a la cita.',
        pregFalla: 'Lo que falló fue una acción. ¿Esa falla sube hasta el valor y borra que les importe contribuir al bienestar de otros?',
        roja: 'No fui. Soy un desastre. En verdad no me importa nadie.',
        meta: 'Acompañar a mamá a la cita del jueves.',
        pregMeta: '¿Cuándo terminan de contribuir al bienestar de otros?',
        preg15: 'Si nadie fuera a enterarse nunca, ¿seguirías pasando esas dos horas en la sala de espera?',
        cimaB: 'Contribuir al bienestar de esa persona',
      };
  if (!E.accionPersona) E.accionPersona = E.accion;
  const FRASES = [
    `Un **${E.V}** es un tipo de **${E.Z}**.`,
    `Un **${E.P}** es un tipo de **${E.Z}**.`,
    `Un **${E.L}** es un tipo de **${E.V}**.`,
    `Un **${E.N}** es un tipo de **${E.V}**.`,
  ];
  const estado = { registro: [] };

  // ---------- Íconos ----------
  const ICONOS = {
    check: ['m5 12.5 4.5 4.5L19 7.5'],
    x: ['M6 6l12 12', 'M18 6 6 18'],
    arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
    pause: ['M8 5v14', 'M16 5v14'],
    expand: ['M4 9V4h5', 'M20 9V4h-5', 'M4 15v5h5', 'M20 15v5h-5'],
    list: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
    note: ['M5 4h14v16H5z', 'M9 9h6', 'M9 13h6'],
  };

  // ---------- Utilidades DOM ----------
  function el(tag, attrs = {}, ...hijos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === false || v == null) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const h of hijos.flat()) if (h != null && h !== false) n.append(h);
    return n;
  }
  function svg(tag, attrs = {}) {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  }
  function rt(texto, tag = 'p', clase = 'diapo-texto') {
    const partes = texto.split(/\*\*(.+?)\*\*/g);
    return el(tag, { class: clase }, partes.map((p, i) => (i % 2 ? el('strong', { text: p }) : p)));
  }
  const plano = (texto) => texto.replace(/\*\*/g, '');
  function ico(nombre, clase = '') {
    const s = svg('svg', { viewBox: '0 0 24 24', class: `il-ico ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' });
    for (const d of ICONOS[nombre]) s.append(svg('path', { d }));
    return s;
  }
  // Parte un texto en líneas de hasta "max" caracteres, para escribirlo dentro de un SVG.
  function envolver(texto, max) {
    const lineas = [];
    let linea = '';
    for (const p of texto.split(' ')) {
      if (linea && (linea + ' ' + p).length > max) {
        lineas.push(linea);
        linea = p;
      } else linea = linea ? `${linea} ${p}` : p;
    }
    if (linea) lineas.push(linea);
    return lineas;
  }
  function textoSvg(x, y, texto, { max = 20, alto = 20, clase = '' } = {}) {
    const lineas = envolver(texto, max);
    const tx = svg('text', { x, y: y - ((lineas.length - 1) * alto) / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: clase });
    lineas.forEach((l, i) => {
      const ts = svg('tspan', { x, dy: i ? alto : 0 });
      ts.textContent = l;
      tx.append(ts);
    });
    return { nodo: tx, lineas: lineas.length };
  }
  let contadorSvg = 0;
  function marcadores(s, uid, lista) {
    const defs = svg('defs');
    for (const nombre of lista) {
      const mk = svg('marker', { id: `m8-${nombre}-${uid}`, viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '14', markerHeight: '14', markerUnits: 'userSpaceOnUse', orient: 'auto' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: `p8-punta p8-punta--${nombre}` }));
      defs.append(mk);
    }
    s.append(defs);
  }
  // Distancia desde el centro de una caja hasta su borde, en la dirección (ux, uy).
  const alBorde = (hw, hh, ux, uy) => Math.min(ux ? hw / Math.abs(ux) : Infinity, uy ? hh / Math.abs(uy) : Infinity);

  // ---------- El árbol de la jerarquía (pasos 8 y 11) ----------
  // Se dibuja solo con lo que se enseñó: ZIMA arriba; VORK y PELT al medio; LUSO y NIRA abajo, colgando de VORK.
  function crearArbol({ mini = false } = {}) {
    const uid = ++contadorSvg;
    const W = 640;
    const H = mini ? 360 : 410;
    const P = { Z: [320, 48], V: [190, 176], P: [460, 176], L: [100, 304], N: [280, 304] };
    const NIVEL = { Z: 'arriba', V: 'medio', P: 'medio', L: 'abajo', N: 'abajo' };
    const ancho = (id) => Math.max(116, E[id].length * 20 + 44);
    const HH = 25;
    const desc = `Árbol: ${E.Z} arriba; ${E.V} y ${E.P} al medio, como tipos de ${E.Z}; ${E.L} y ${E.N} abajo, como tipos de ${E.V}.`;
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: `arbol8${mini ? ' arbol8--mini' : ''}`, role: 'img', 'aria-label': desc });
    marcadores(s, uid, ['ens', 'der', 'verde', 'gris']);
    const capaRamas = svg('g');
    const capaFlechas = svg('g');
    const capaNodos = svg('g');
    const capaChips = svg('g');
    s.append(capaRamas, capaFlechas, capaNodos, capaChips);
    const partes = new Map();
    const parte = (id, nodo) => {
      if (!partes.has(id)) partes.set(id, []);
      partes.get(id).push(nodo);
      nodo.classList.add('oculto-red');
      return nodo;
    };
    // Una línea entre dos nodos, recortada en el borde de cada caja. off: corrimiento perpendicular.
    function tramo(a, b, { off = 0, hastaMitad = false } = {}) {
      const [ax, ay] = P[a];
      const [bx, by] = P[b];
      const dx = bx - ax;
      const dy = by - ay;
      const largo = Math.hypot(dx, dy);
      const ux = dx / largo;
      const uy = dy / largo;
      const px = -uy;
      const py = ux;
      const da = alBorde(ancho(a) / 2, HH, ux, uy) + 4;
      const db = alBorde(ancho(b) / 2, HH, ux, uy) + 10;
      const x1 = ax + ux * da + px * off;
      const y1 = ay + uy * da + py * off;
      let x2 = bx - ux * db + px * off;
      let y2 = by - uy * db + py * off;
      if (hastaMitad) {
        x2 = (x1 + x2) / 2;
        y2 = (y1 + y2) / 2;
      }
      return { x1, y1, x2, y2, mx: (x1 + x2) / 2, my: (y1 + y2) / 2, px, py };
    }
    const RAMAS = [['Z', 'V'], ['Z', 'P'], ['V', 'L'], ['V', 'N']];
    RAMAS.forEach(([a, b], i) => {
      const r = tramo(a, b);
      const ln = svg('line', { x1: r.x1, y1: r.y1, x2: r.x2 + 0, y2: r.y2, class: `arbol8__rama arbol8__rama--${i + 1}`, pathLength: '1' });
      capaRamas.append(mini ? ln : parte('ramas', ln));
    });
    // Asimetría: LUSO «pertenece a» VORK; VORK «contiene» a LUSO.
    if (!mini) {
      const sube = tramo('L', 'V', { off: -16 });
      const baja = tramo('V', 'L', { off: -16 });
      capaFlechas.append(parte('asim', svg('line', { x1: sube.x1, y1: sube.y1, x2: sube.x2, y2: sube.y2, class: 'p8-flecha p8-flecha--ens', 'marker-end': `url(#m8-ens-${uid})`, pathLength: '1' })));
      capaFlechas.append(parte('asim', svg('line', { x1: baja.x1, y1: baja.y1, x2: baja.x2, y2: baja.y2, class: 'p8-flecha p8-flecha--der', 'marker-end': `url(#m8-der-${uid})`, pathLength: '1' })));
      const r1 = svg('text', { x: sube.mx - 92, y: sube.my - 4, 'text-anchor': 'middle', class: 'arbol8__rotulo arbol8__rotulo--ens' });
      r1.textContent = 'pertenece a';
      const r2 = svg('text', { x: baja.mx + 66, y: baja.my + 22, 'text-anchor': 'middle', class: 'arbol8__rotulo arbol8__rotulo--der' });
      r2.textContent = 'contiene';
      capaFlechas.append(parte('asim', r1), parte('asim', r2));
      // Combinatoria: LUSO → ZIMA, por fuera del árbol.
      const [lx, ly] = P.L;
      const [zx, zy] = P.Z;
      const x1 = lx - 30;
      const y1 = ly - HH - 4;
      const x2 = zx - ancho('Z') / 2 - 10;
      const y2 = zy;
      const comb = svg('path', { d: `M${x1} ${y1} C ${x1 - 40} ${y1 - 150}, ${x2 - 150} ${y2 + 10}, ${x2} ${y2}`, class: 'p8-flecha p8-flecha--der p8-flecha--punteada', 'marker-end': `url(#m8-der-${uid})`, pathLength: '1' });
      const rc = svg('text', { x: 92, y: 120, 'text-anchor': 'middle', class: 'arbol8__rotulo arbol8__rotulo--der' });
      rc.textContent = 'un tipo de';
      capaFlechas.append(parte('comb', comb), parte('comb', rc));
    }
    // Transformación de funciones: flechas verdes que bajan desde ZIMA. Y una que intenta subir desde LUSO y se detiene.
    RAMAS.forEach(([a, b], i) => {
      const r = tramo(a, b, { off: mini ? 13 : 15 });
      const f = svg('line', { x1: r.x1, y1: r.y1, x2: r.x2, y2: r.y2, class: `p8-flecha p8-flecha--verde p8-flecha--d${i}`, 'marker-end': `url(#m8-verde-${uid})`, pathLength: '1' });
      capaFlechas.append(parte('baja', f));
    });
    const etiquetaBaja = svg('g', { class: 'arbol8__func' });
    const wB = E.baja.corto.length * 13 + 30;
    etiquetaBaja.append(svg('rect', { x: P.Z[0] + ancho('Z') / 2 + 8, y: P.Z[1] - 17, width: wB, height: 34, rx: 17, class: 'arbol8__func-fondo arbol8__func-fondo--verde' }));
    const tb = svg('text', { x: P.Z[0] + ancho('Z') / 2 + 8 + wB / 2, y: P.Z[1] + 1, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'arbol8__func-texto' });
    tb.textContent = E.baja.corto;
    etiquetaBaja.append(tb);
    capaFlechas.append(parte('baja', etiquetaBaja));
    if (!mini) {
      const r = tramo('L', 'V', { off: 38, hastaMitad: true });
      capaFlechas.append(parte('sube', svg('line', { x1: r.x1, y1: r.y1, x2: r.x2, y2: r.y2, class: 'p8-flecha p8-flecha--gris p8-flecha--punteada', pathLength: '1' })));
      const q = svg('g', { class: 'arbol8__duda' });
      q.append(svg('circle', { cx: r.x2 + 4, cy: r.y2 - 10, r: 17, class: 'arbol8__duda-fondo' }));
      const tq = svg('text', { x: r.x2 + 4, y: r.y2 - 9, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'arbol8__duda-texto' });
      tq.textContent = '?';
      q.append(tq);
      const ta = svg('text', { x: r.x2 + 56, y: r.y2 + 4, 'text-anchor': 'start', class: 'arbol8__rotulo arbol8__rotulo--gris' });
      ta.textContent = E.sube.corto;
      capaFlechas.append(parte('sube', q), parte('sube', ta));
    }
    // Nodos
    for (const id of ['Z', 'V', 'P', 'L', 'N']) {
      const [x, y] = P[id];
      const w = ancho(id);
      const g = svg('g', { class: `arbol8__nodo arbol8__nodo--${NIVEL[id]}` });
      g.append(svg('rect', { x: x - w / 2, y: y - HH, width: w, height: HH * 2, rx: HH, class: 'arbol8__caja' }));
      const tx = svg('text', { x, y: y + 1, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'arbol8__palabra' });
      tx.textContent = E[id];
      g.append(tx);
      capaNodos.append(g);
    }
    // Chips con las respuestas de la clase en cada nodo.
    function chip(id, texto, tipo, desplazar = 0, grupo = 'chips', bajar = 0) {
      const [x, y0] = P[id];
      const y = y0 + bajar;
      const w = texto.length * 11.5 + 26;
      const cx = x + desplazar;
      const g = svg('g', { class: `arbol8__chip arbol8__chip--${tipo}` });
      g.append(svg('rect', { x: cx - w / 2, y: y + HH + 8, width: w, height: 30, rx: 15 }));
      const tx = svg('text', { x: cx, y: y + HH + 24, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      tx.textContent = texto;
      g.append(tx);
      capaChips.append(parte(grupo, g));
    }
    return {
      svg: s,
      chip,
      mostrar: (...ids) => ids.forEach((id) => (partes.get(id) || []).forEach((n) => n.classList.remove('oculto-red'))),
      ocultar: (...ids) => ids.forEach((id) => (partes.get(id) || []).forEach((n) => n.classList.replace('p8-atenuado', 'oculto-red'))),
      atenuar: (...ids) => ids.forEach((id) => (partes.get(id) || []).forEach((n) => n.classList.add('p8-atenuado'))),
    };
  }

  // ---------- La pirámide del valor (pasos 10 a 15) ----------
  // Arriba el valor, al medio las tres direcciones del original, abajo las acciones. Todo empieza oculto y se muestra por partes.
  const PX = [116, 320, 524];
  function crearPiramide() {
    const uid = ++contadorSvg;
    const W = 640;
    const H = 500;
    const Y = { valor: 62, dir: 214, acc: 392 };
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'piram8', role: 'img' });
    marcadores(s, uid, ['verde', 'roja']);
    s.append(svg('polygon', { points: `320,4 ${W - 4},${H - 6} 4,${H - 6}`, class: 'piram8__fondo' }));
    const capaLazos = svg('g');
    const capaCajas = svg('g');
    const capaFlechas = svg('g');
    s.append(capaLazos, capaCajas, capaFlechas);
    const partes = new Map();
    const parte = (id, nodo) => {
      if (!partes.has(id)) partes.set(id, []);
      partes.get(id).push(nodo);
      nodo.classList.add('oculto-red');
      return nodo;
    };
    const mostrar = (...ids) => ids.forEach((id) => (partes.get(id) || []).forEach((n) => n.classList.remove('oculto-red')));
    // Valor
    const gValor = svg('g', { class: 'piram8__valor' });
    gValor.append(svg('rect', { x: 320 - 170, y: Y.valor - 42, width: 340, height: 84, rx: 18 }));
    gValor.append(textoSvg(320, Y.valor, E.valor, { max: 20, alto: 28, clase: 'piram8__valor-texto' }).nodo);
    capaCajas.append(parte('valor', gValor));
    // Nombre de cada nivel, al margen izquierdo (16 dic 2026)
    [['valor', 'Valor', Y.valor + 5], ['dirUsada', 'Direcciones', 160], ['accion', 'Acción', 338]].forEach(([id, txt, y]) => {
      const n = svg('text', { x: 8, y, class: 'piram8__nivel' });
      n.textContent = txt;
      capaCajas.append(parte(id, n));
    });
    // Direcciones
    const gDirs = [];
    E.dirs.forEach((d, i) => {
      const g = svg('g', { class: `piram8__dir${i === E.usada ? ' piram8__dir--usada' : ''}` });
      g.append(svg('rect', { x: PX[i] - 99, y: Y.dir - 32, width: 198, height: 64, rx: 32 }));
      g.append(textoSvg(PX[i], Y.dir, d, { max: 14, alto: 22, clase: 'piram8__dir-texto' }).nodo);
      capaCajas.append(parte(i === E.usada ? 'dirUsada' : 'dirsOtras', g));
      gDirs.push(g);
      capaLazos.append(parte(i === E.usada ? 'dirUsada' : 'dirsOtras', svg('line', { x1: 320 + (PX[i] - 320) * 0.35, y1: Y.valor + 42, x2: PX[i], y2: Y.dir - 32, class: `piram8__lazo${i === E.usada ? '' : ' piram8__lazo--otro'}`, pathLength: '1' })));
    });
    // Tarjeta de acción, con un alto según su texto.
    function tarjeta(x, texto, clase, id) {
      const t0 = textoSvg(x, Y.acc, texto, { max: 19, alto: 21, clase: 'piram8__acc-texto' });
      const alto = t0.lineas * 21 + 26;
      const g = svg('g', { class: `piram8__acc ${clase}` });
      g.append(svg('rect', { x: x - 96, y: Y.acc - alto / 2, width: 192, height: alto, rx: 14 }));
      g.append(t0.nodo);
      capaCajas.append(parte(id, g));
      return { g, alto, top: Y.acc - alto / 2 };
    }
    const acc = tarjeta(PX[E.usada], E.accionCorta, 'piram8__acc--principal', 'accion');
    capaLazos.append(parte('accion', svg('line', { x1: PX[E.usada], y1: Y.dir + 32, x2: PX[E.usada], y2: acc.top, class: 'piram8__lazo', pathLength: '1' })));
    // Tachado (paso 13)
    const tachado = svg('g', { class: 'piram8__tachado' });
    tachado.append(svg('line', { x1: PX[E.usada] - 104, y1: Y.acc + acc.alto / 2 - 6, x2: PX[E.usada] + 104, y2: Y.acc - acc.alto / 2 + 6, pathLength: '1' }));
    capaFlechas.append(parte('tachar', tachado));
    // Flecha verde que baja desde el valor hasta la acción
    const xv = PX[E.usada] + 112;
    capaFlechas.append(parte('verde', svg('path', { d: `M${320 + 150} ${Y.valor + 26} C ${xv + 10} ${Y.valor + 70}, ${xv} ${Y.dir - 20}, ${xv} ${Y.dir + 10} L ${PX[E.usada] + 84} ${acc.top - 4}`, class: 'p8-flecha p8-flecha--verde p8-flecha--gruesa', 'marker-end': `url(#m8-verde-${uid})`, pathLength: '1' })));
    // Flecha roja que intenta subir desde la acción tachada hasta la cima (paso 13)
    const xr = PX[E.usada] - 112;
    capaFlechas.append(parte('roja', svg('path', { d: `M${PX[E.usada] - 84} ${acc.top - 4} L ${xr} ${Y.dir + 10} C ${xr} ${Y.dir - 30}, ${xr - 10} ${Y.valor + 70}, ${320 - 150} ${Y.valor + 26}`, class: 'p8-flecha p8-flecha--roja p8-flecha--gruesa', 'marker-end': `url(#m8-roja-${uid})`, pathLength: '1' })));

    // La acción nueva del paso 12: se coloca donde votó la clase (una o dos direcciones).
    let nueva = null;
    function ponerNueva(elegidas) {
      const lado = elegidas.find((i) => i !== E.usada);
      const x = PX[lado ?? E.nuevaDestino.find((i) => i !== E.usada) ?? (E.usada === 0 ? 2 : 0)];
      nueva = tarjeta(x, E.nueva.replace(/\.$/, ''), 'piram8__acc--nueva', 'nueva');
      for (const i of elegidas) capaLazos.append(parte('nueva', svg('line', { x1: PX[i] + (x - PX[i]) * 0.15, y1: Y.dir + 32, x2: x + (PX[i] - x) * 0.25, y2: nueva.top, class: 'piram8__lazo', pathLength: '1' })));
      const desde = elegidas.includes(lado) ? lado : elegidas[0];
      const xs = PX[desde] + (desde < 1 ? -104 : 104);
      capaFlechas.append(parte('verdeNueva', svg('path', { d: `M${320 + (desde < 1 ? -150 : 150)} ${Y.valor + 26} C ${xs} ${Y.valor + 70}, ${xs} ${Y.dir - 20}, ${xs} ${Y.dir + 10} L ${x + (desde < 1 ? -80 : 80)} ${nueva.top - 4}`, class: 'p8-flecha p8-flecha--verde p8-flecha--gruesa', 'marker-end': `url(#m8-verde-${uid})`, pathLength: '1' })));
      s.setAttribute('aria-label', descripcion(elegidas));
    }
    function descripcion(elegidas) {
      const dirsTexto = E.dirs.join(', ');
      let d = `Pirámide: arriba, ${E.valor}. Al medio, tres direcciones: ${dirsTexto}. Abajo, la acción «${E.accionCorta}», que pertenece a ${E.dirs[E.usada]}.`;
      if (elegidas) d += ` Y la acción nueva, «${plano(E.nueva)}», que pertenece a ${elegidas.map((i) => E.dirs[i]).join(' y ')}.`;
      return d;
    }
    s.setAttribute('aria-label', descripcion(null));
    return {
      svg: s,
      mostrar,
      gris: (v) => gDirs.forEach((g, i) => g.classList.toggle('piram8__dir--gris', v && i !== E.usada)),
      ponerNueva,
      tachar: () => {
        mostrar('tachar');
        acc.g.classList.add('piram8__acc--tachada');
      },
    };
  }

  // Pirámide pequeña de dos niveles (paso 15): una cima y la misma acción abajo.
  function piramideChica(cima, clase) {
    const s = svg('svg', { viewBox: '0 0 320 250', class: `piram8 piram8--chica ${clase}`, role: 'img', 'aria-label': `Arriba: ${cima}. Abajo: ${E.accionCorta}.` });
    s.append(svg('polygon', { points: '160,4 316,244 4,244', class: 'piram8__fondo' }));
    const gC = svg('g', { class: 'piram8__valor piram8__cima' });
    gC.append(svg('rect', { x: 28, y: 34, width: 264, height: 76, rx: 16 }));
    gC.append(textoSvg(160, 72, cima, { max: 20, alto: 24, clase: 'piram8__valor-texto piram8__valor-texto--chica' }).nodo);
    const lazo = svg('line', { x1: 160, y1: 110, x2: 160, y2: 160, class: 'piram8__lazo piram8__lazo--chica' });
    const gA = svg('g', { class: 'piram8__acc piram8__acc--principal' });
    gA.append(svg('rect', { x: 50, y: 160, width: 220, height: 64, rx: 14 }));
    gA.append(textoSvg(160, 192, E.accionCorta, { max: 20, alto: 22, clase: 'piram8__acc-texto' }).nodo);
    s.append(lazo, gC, gA);
    return s;
  }

  // Pirámide vacía de la portada
  function piramideVacia(clase = '') {
    const s = svg('svg', { viewBox: '0 0 400 280', class: `piram8-vacia ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' });
    s.append(svg('polygon', { points: '200,8 392,272 8,272', class: 'piram8-vacia__fondo' }));
    s.append(svg('rect', { x: 130, y: 52, width: 140, height: 40, rx: 12, class: 'piram8-vacia__caja piram8-vacia__caja--1' }));
    [70, 200, 330].forEach((x, i) => s.append(svg('rect', { x: x - 52, y: 136, width: 104, height: 34, rx: 17, class: `piram8-vacia__caja piram8-vacia__caja--2 piram8-vacia__d${i}` })));
    [70, 200, 330].forEach((x, i) => s.append(svg('rect', { x: x - 48, y: 210, width: 96, height: 40, rx: 10, class: `piram8-vacia__caja piram8-vacia__caja--3 piram8-vacia__d${i}` })));
    return s;
  }

  // ---------- Esqueleto de la escena ----------
  const emblema = escena.querySelector('[data-emblema] svg')?.cloneNode(true) || null;
  const URL_SIGUIENTE = escena.dataset.siguiente || '/itaca';
  const PREF_NOTAS = 'itaca-lab01-notas';

  const soltarFoco = (e) => {
    if (e.detail > 0) e.currentTarget.blur();
  };
  const boton = (texto, tecla, accion, icono) => {
    const b = el('button', { type: 'button', class: 'esc-btn', 'aria-keyshortcuts': tecla }, icono ? ico(icono) : null, texto);
    b.addEventListener('click', (e) => {
      soltarFoco(e);
      accion();
    });
    return b;
  };

  const contadorPasos = el('span', { class: 'esc-contador' });
  const barraPasos = el('div', { class: 'esc-pasos' });
  const btnPantalla = boton('Pantalla completa', 'F', () => pantallaCompleta(), 'expand');
  const btnIndice = ALUMNO ? null : boton('Índice', 'I', () => alternarIndice(), 'list');
  const btnNotas = ALUMNO ? null : boton('Notas', 'N', () => alternarNotas(), 'note');
  const btnPausa = ALUMNO ? boton('Pausa', 'P', () => pausar(), 'pause') : null;
  const barra = el(
    'div',
    { class: 'esc-barra' },
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 08 de 09' }), el('span', { class: 'esc-nombre', text: 'Valores y jerarquía' }))),
    el('div', { class: 'esc-acciones' }, btnIndice, btnNotas, btnPausa, escena.requestFullscreen ? btnPantalla : null),
  );
  const lienzo = el('div', { class: 'esc-lienzo', 'aria-live': 'polite' });
  const notas = el('aside', { class: 'esc-notas', 'aria-label': 'Notas para quien presenta' });
  const indice = el('nav', { class: 'esc-indice', hidden: true, 'aria-label': 'Índice de pasos' });
  const cuerpo = el('div', { class: 'esc-cuerpo' }, lienzo, ALUMNO ? null : notas);
  const pista = el('span', { class: 'esc-pista' });
  const btnAtras = el('button', { type: 'button', class: 'esc-icono esc-icono--atras', 'aria-label': 'Paso anterior', 'aria-keyshortcuts': 'ArrowLeft', title: 'Paso anterior (←)' }, ico('arrow'));
  btnAtras.addEventListener('click', (e) => {
    soltarFoco(e);
    irA(Math.max(0, actual - 1));
  });
  const textoSiguiente = el('span', { text: 'Siguiente' });
  const btnSiguiente = el('button', { type: 'button', class: 'esc-siguiente', hidden: true }, textoSiguiente, ico('arrow'));
  btnSiguiente.addEventListener('click', () => avanzar());
  const pie = el('div', { class: 'esc-pie' }, el('div', { class: 'esc-pie__izq' }, btnAtras, contadorPasos), pista, btnSiguiente);
  escena.replaceChildren(barra, barraPasos, cuerpo, pie, indice);

  let notasVisibles = true;
  if (!ALUMNO) {
    try {
      notasVisibles = localStorage.getItem(PREF_NOTAS) !== '0';
    } catch (e) {
      /* sin almacenamiento: visibles */
    }
  }
  function aplicarNotas() {
    if (ALUMNO) return;
    notas.hidden = !notasVisibles;
    cuerpo.classList.toggle('esc-cuerpo--con-notas', notasVisibles);
    btnNotas.setAttribute('aria-pressed', String(notasVisibles));
  }
  function alternarNotas() {
    notasVisibles = !notasVisibles;
    try {
      localStorage.setItem(PREF_NOTAS, notasVisibles ? '1' : '0');
    } catch (e) {
      /* sin almacenamiento */
    }
    aplicarNotas();
  }
  function alternarIndice() {
    const abrir = indice.hidden;
    indice.hidden = !abrir;
    if (abrir) indice.querySelector('.esc-indice__actual')?.focus();
  }
  aplicarNotas();

  function pantallaCompleta() {
    if (document.fullscreenElement) document.exitFullscreen();
    else escena.requestFullscreen?.();
  }
  document.addEventListener('fullscreenchange', () => {
    btnPantalla.lastChild.textContent = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa';
  });

  function mostrar(...nodos) {
    lienzo.replaceChildren(...nodos);
  }
  function diapo({ etiqueta, titulo, cuerpo = [], extra = null, clase = '' }) {
    const n = el(
      'div',
      { class: `diapo diapo8 ${clase}` },
      etiqueta && el('p', { class: 'diapo-etiqueta', text: etiqueta }),
      titulo && el('h2', { class: 'diapo-titulo', text: titulo }),
      cuerpo.map((c) => (typeof c === 'string' ? rt(c) : c)),
      extra,
    );
    mostrar(n);
    return n;
  }

  // ---------- Esperas que se pueden cancelar (al saltar de paso) ----------
  const pendientes = new Set();
  const temporizadores = new Set();
  let avance = null;
  let ultimoAvance = 0;
  let manejadorTecla = null;

  function cancelable(fn) {
    return new Promise((resolver, rechazar) => {
      const p = { rechazar };
      pendientes.add(p);
      fn((v) => {
        pendientes.delete(p);
        resolver(v);
      });
    });
  }
  const esperar = (ms) =>
    cancelable((listo) => {
      const id = setTimeout(() => {
        temporizadores.delete(id);
        listo();
      }, ms);
      temporizadores.add(id);
    });
  function abortarTodo() {
    for (const p of pendientes) p.rechazar(ABORT);
    pendientes.clear();
    for (const id of temporizadores) clearTimeout(id);
    temporizadores.clear();
    avance = null;
    manejadorTecla = null;
    btnSiguiente.hidden = true;
  }
  function esperarAvance(texto = '→ o espacio para seguir', etiqueta = 'Siguiente') {
    return cancelable((listo) => {
      avance = listo;
      pista.textContent = texto;
      textoSiguiente.textContent = etiqueta;
      btnSiguiente.hidden = false;
    });
  }
  function avanzar() {
    const ahora = performance.now();
    if (!avance || ahora - ultimoAvance < 150) return;
    ultimoAvance = ahora;
    const listo = avance;
    avance = null;
    btnSiguiente.hidden = true;
    pista.textContent = '';
    listo();
  }

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (k === 'Escape') {
      indice.hidden = true;
      return;
    }
    if (!indice.hidden) return;
    if (manejadorTecla && manejadorTecla(e)) return;
    if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(k)) {
      if (avance) {
        e.preventDefault();
        avanzar();
      }
      return;
    }
    if (['ArrowLeft', 'PageUp'].includes(k)) {
      e.preventDefault();
      irA(Math.max(0, actual - 1));
      return;
    }
    const l = k.toLowerCase();
    if (l === 'f') pantallaCompleta();
    else if (l === 'i' && !ALUMNO) alternarIndice();
    else if (l === 'n' && !ALUMNO) alternarNotas();
    else if (l === 'p' && ALUMNO) pausar();
    else if (l === 'r') reiniciar();
  });

  // Revela, uno por clic, una lista de nodos ocultos.
  async function revelar(nodos, texto = '→ mostrar el siguiente') {
    for (const n of nodos) {
      await esperarAvance(texto);
      n.classList.remove('oculto');
    }
  }
  function puntos(total, hechos) {
    return el(
      'ol',
      { class: 'puntos', 'aria-label': `Pregunta ${hechos + 1} de ${total}` },
      Array.from({ length: total }, (_, i) => el('li', { class: i < hechos ? 'punto punto--hecho' : i === hechos ? 'punto punto--actual' : 'punto' })),
    );
  }

  // ---------- Preguntas ----------
  const SNX = [
    { id: 'si', texto: 'Sí', tecla: 'S' },
    { id: 'no', texto: 'No', tecla: 'N' },
    { id: 'ns', texto: 'No se puede saber', tecla: 'X' },
  ];
  const ESCALA = ['Ninguna', 'Pocas', 'Algunas', 'Bastantes', 'Muchas'].map((texto, i) => ({ id: String(i + 1), texto, numero: i + 1 }));
  const textoDe = (opciones, id) => opciones.find((o) => o.id === id)?.texto || '';

  // Pone los botones de respuesta dentro de "cont" y espera la elección (clic, número o la letra de la opción).
  // Devuelve { eleccion, texto, latencia, boton, botones, caja }.
  function preguntar({ cont, opciones, clase = '', pistaTexto }) {
    return cancelable((listo) => {
      const escala = opciones === ESCALA;
      const botones = opciones.map((o, i) => {
        const tecla = o.tecla || String(i + 1);
        const contenido = escala ? [el('span', { class: 'escala8__num', text: String(o.numero) }), el('span', { class: 'escala8__txt', text: o.texto })] : [el('span', { text: o.texto })];
        const b = el('button', { type: 'button', class: `opcion opcion--texto${escala ? ' opcion--escala' : ''}`, 'aria-keyshortcuts': o.tecla ? `${o.tecla} ${i + 1}` : String(i + 1) }, contenido, escala ? null : el('span', { class: 'opcion-tecla', text: tecla }));
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      const caja = el('div', { class: `opciones opciones--texto ${escala ? 'opciones--escala' : ''} ${clase}`.trim() }, botones);
      cont.append(caja);
      const teclas = opciones.map((o) => o.tecla).filter(Boolean);
      pista.textContent = pistaTexto || (escala ? t('La clase elige: de 1 a 5', 'Elige de 1 a 5') : teclas.length ? t(`La clase responde: ${teclas.join(', ')} (o 1, 2, 3)`, 'Elige tu respuesta') : t(`La clase elige: 1 a ${opciones.length}`, 'Elige tu respuesta'));
      const inicio = performance.now();
      let respondido = false;
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        pista.textContent = '';
        botones.forEach((b) => (b.disabled = true));
        botones[i].classList.add('opcion--elegida');
        listo({ eleccion: opciones[i].id, texto: opciones[i].texto, latencia: performance.now() - inicio, boton: botones[i], botones, caja });
      }
      manejadorTecla = (e) => {
        const n = Number(e.key);
        let i = Number.isInteger(n) && e.key.trim() !== '' ? n - 1 : -1;
        if (i < 0 || i >= botones.length) i = opciones.findIndex((o) => o.tecla && o.tecla.toLowerCase() === e.key.toLowerCase());
        if (i >= 0) {
          e.preventDefault();
          elegir(i);
          return true;
        }
        return false;
      };
    });
  }
  // Guarda una respuesta en el registro del ensayo.
  function registrar({ fase, tipo, pregunta, r, esperado = '' }) {
    const fila = { paso: actual + 1, fase, tipo, pregunta: plano(pregunta), eleccion: r.eleccion, texto: r.texto, esperado, consistente: esperado ? r.texto === esperado : null, latencia: Math.round(r.latencia) };
    estado.registro.push(fila);
    return fila;
  }
  const registroDe = (fase) => estado.registro.filter((r) => r.fase === fase);

  // Un ensayo a pantalla completa: etiqueta, puntos, marco fijo arriba, la pregunta y las opciones.
  async function ensayo({ etiqueta, total = 1, hecho = 0, marco = null, pregunta, opciones = SNX, clase = '' }) {
    const caja = el(
      'div',
      { class: `ensayo ensayo8 ${clase}`.trim() },
      el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: etiqueta }), total > 1 ? el('div', { class: 'ensayo-cabecera__fila' }, puntos(total, hecho)) : null),
      marco,
      el('div', { class: 'ensayo-muestra ensayo-muestra--frase' }, typeof pregunta === 'string' ? rt(pregunta, 'p', 'ensayo-texto-pregunta') : pregunta),
    );
    mostrar(caja);
    const r = await preguntar({ cont: caja, opciones });
    return { ...r, caja };
  }

  // Las cuatro frases, pequeñas, arriba (pasos 5 a 7). "nueva": una frase más, destacada.
  function marcoFrases(nueva = null) {
    return el(
      'div',
      { class: 'marco8' },
      el('ul', { class: 'marco8__frases' }, FRASES.map((f) => rt(f, 'li', 'marco8__frase'))),
      nueva ? rt(nueva, 'p', 'marco8__nueva') : null,
    );
  }

  // Ensayos de las pruebas de la parte 1. correcta: id de SNX.
  const ENSAYOS = {
    p5: [
      { tipo: 'derivacion · mutua', pregunta: `¿Un **${E.Z}** es un tipo de **${E.V}**?`, correcta: 'no' },
      { tipo: 'derivacion · combinatoria', pregunta: `¿Un **${E.L}** es un tipo de **${E.Z}**?`, correcta: 'si' },
      { tipo: 'derivacion · mutua', pregunta: `¿Todo **${E.Z}** es un **${E.V}**?`, correcta: 'no' },
    ],
    p6: [
      { tipo: 'propiedad que baja', pregunta: E.baja.pregN, correcta: 'si' },
      { tipo: 'propiedad que baja', pregunta: E.baja.pregP, correcta: 'si' },
    ],
    p7: [
      { tipo: 'propiedad que sube', pregunta: E.sube.pregV, correcta: 'ns' },
      { tipo: 'propiedad que sube', pregunta: E.sube.pregZ, correcta: 'ns' },
      { tipo: 'propiedad que sube', pregunta: E.sube.pregN, correcta: 'ns' },
    ],
  };
  async function rondaPrueba({ fase, etiqueta, nueva = null }) {
    const lista = ENSAYOS[fase];
    // Instrucción explícita antes de cada ronda (16 dic 2026: nada misterioso).
    diapo({
      etiqueta,
      titulo: nueva ? 'Una frase nueva' : `${lista.length} preguntas sobre las cuatro frases`,
      cuerpo: [
        nueva ? 'Ahora se agrega una frase nueva: está abajo, en amarillo.' : t('Respondan con lo que se puede **deducir** de las cuatro frases, que quedan a la vista.', 'Responde con lo que se puede **deducir** de las cuatro frases, que quedan a la vista.'),
        nueva ? t('Las preguntas son si eso **vale también para otros** del árbol.', 'Las preguntas son si eso **vale también para otros** del árbol.') : 'Algunas preguntas no están dichas: piensa si salen juntando o dando vuelta las frases.',
        t('Si las frases no alcanzan para saberlo, elijan «No se puede saber». La respuesta se ve al final.', 'Si las frases no alcanzan para saberlo, elige «No se puede saber». La respuesta se ve al final.'),
      ],
      extra: marcoFrases(nueva),
    });
    await esperarAvance('→ empezar');
    for (let i = 0; i < lista.length; i++) {
      const e = lista[i];
      const r = await ensayo({ etiqueta, total: lista.length, hecho: i, marco: marcoFrases(nueva), pregunta: e.pregunta, clase: 'ensayo8--nombres' });
      registrar({ fase, tipo: e.tipo, pregunta: e.pregunta, r, esperado: textoDe(SNX, e.correcta) });
      // La respuesta de la clase queda marcada, sin corregir.
      await esperarAvance(i < lista.length - 1 ? '→ siguiente pregunta' : '→ seguir');
    }
  }

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab08-alumno-v2';
  const CAMPOS = ['paso', 'fase', 'tipo', 'pregunta', 'eleccion', 'texto', 'esperado', 'consistente', 'latencia'];

  function guardar(paso) {
    if (!ALUMNO) return;
    const registro = estado.registro.filter((r) => !r.supuesto).map((r) => Object.fromEntries(CAMPOS.map((c) => [c, r[c]])));
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ paso, registro }));
    } catch (e) {
      /* sin almacenamiento: el experimento sigue, solo que no se podrá retomar */
    }
  }
  function borrarGuardado() {
    try {
      localStorage.removeItem(CLAVE_GUARDADO);
    } catch (e) {
      /* sin almacenamiento */
    }
  }
  function leerGuardado() {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE_GUARDADO));
      if (!g || !Number.isInteger(g.paso) || g.paso < 1 || g.paso >= PASOS.length || !Array.isArray(g.registro)) return null;
      const texto = (x) => typeof x === 'string' && x.length < 200;
      const valido = g.registro.every((r) => r && Number.isInteger(r.paso) && texto(r.fase) && texto(r.tipo) && texto(r.pregunta) && texto(r.eleccion) && texto(r.texto) && texto(r.esperado) && (r.consistente === null || typeof r.consistente === 'boolean') && Number.isFinite(r.latencia));
      return valido ? g : null;
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'No escribes nada: tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Experimento', 'Cuántas ganas tienes de hacer una acción que cuesta, sola y dentro de algo que te importa.'],
      ['Tres estaciones', 'Lo de arriba baja (un árbol de criaturas inventadas) · tu pirámide · meta o valor.'],
      ['En consulta', 'Dos escenas de sesión donde se ve todo esto.'],
    ].map(([titulo, texto]) => el('li', {}, el('strong', { text: titulo }), texto));
    const acciones = [];
    if (guardado) {
      const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, `Seguir en el paso ${guardado.paso + 1} de ${PASOS.length}`, ico('arrow'));
      seguir.addEventListener('click', () => {
        estado.registro = guardado.registro.map((r) => ({ ...r }));
        irA(guardado.paso);
      });
      acciones.push(seguir);
    }
    diapo({
      etiqueta: 'Laboratorio 08 de 09',
      titulo: 'Valores y jerarquía',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo, con **otras palabras y otro valor**.'],
      extra: el('div', { class: 'bienvenida' }, piramideVacia('piram8-vacia--chica'), el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
    });
    await esperarAvance(guardado ? '→ o espacio para empezar de nuevo' : '→ o espacio para empezar', guardado ? 'Empezar de nuevo' : 'Empezar');
    borrarGuardado();
  }

  function pausar() {
    if (!ALUMNO || actual === 0 || !btnPausa || btnPausa.disabled) return;
    abortarTodo();
    guardar(actual);
    pista.textContent = 'Tu avance quedó guardado en este navegador.';
    const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, 'Continuar', ico('arrow'));
    seguir.addEventListener('click', () => irA(actual));
    diapo({
      etiqueta: 'En pausa',
      titulo: 'Tómate un respiro',
      cuerpo: [`Vas en el paso ${actual + 1} de ${PASOS.length}. Al continuar, este paso empieza desde su inicio y se conservan tus respuestas anteriores.`],
      extra: el('div', { class: 'pausa' }, el('span', { class: 'pausa__icono' }, ico('pause')), el('p', {}, seguir)),
    });
    seguir.focus();
  }

  function filaResumen(r) {
    const tag = r.consistente === null ? '' : r.consistente ? 'Como diría la jerarquía' : `La jerarquía diría: ${r.esperado}`;
    return el('li', { class: 'resumen-fila' }, el('span', { class: 'frase-texto', text: r.pregunta }), el('span', { class: 'resumen-fila__resp', text: r.texto }), el('span', { class: `resumen-fila__tag${r.consistente ? ' resumen-fila__tag--si' : ''}`, text: tag }));
  }
  function resumenAlumno() {
    const bloque = (titulo, fases) => [el('p', { class: 'diapo-texto resumen-titulo', text: titulo }), el('ul', { class: 'resumen-lista' }, fases.flatMap(registroDe).map(filaResumen))];
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      extra: [
        ...bloque('El marco de jerarquía', ['p5', 'p6', 'p7']),
        el('p', { class: 'diapo-texto resumen-titulo', text: 'La pirámide del valor' }),
        barras(),
        ...bloque('Lo que no sube', ['p12', 'p13', 'p14', 'p15', 'p16']),
        el('p', { class: 'resumen-nota', text: 'No hay respuestas buenas o malas. «Como diría la jerarquía» marca lo que habría respondido alguien que usa «es un tipo de» tal como se dijo. En la página «Qué acaba de pasar» lo vemos con calma.' }),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red diapo8--resumen',
    });
  }

  // Dos barras: la acción sola (paso 9) y dentro de la pirámide (paso 10).
  function barras() {
    const valor = (fase) => {
      const r = registroDe(fase)[0];
      return r ? Number(r.eleccion) : null;
    };
    const fila = (rotulo, fase, clase) => {
      const v = valor(fase);
      const barra = el('span', { class: `barras8__barra ${clase}` });
      if (v) barra.style.setProperty('--valor', String(v / 5));
      return el(
        'div',
        { class: 'barras8__fila' },
        el('span', { class: 'barras8__rotulo', text: rotulo }),
        el('span', { class: 'barras8__pista' }, barra),
        el('span', { class: 'barras8__valor', text: v ? `${v} · ${ESCALA[v - 1].texto}` : '—' }),
      );
    };
    const sola = valor('p9');
    const dentro = valor('p10');
    return el(
      'div',
      { class: 'barras8', role: 'img', 'aria-label': `Ganas de hacer la acción: sola, ${sola ?? 'sin respuesta'} de 5; dentro de la pirámide, ${dentro ?? 'sin respuesta'} de 5.` },
      fila('Sola', 'p9', 'barras8__barra--sola'),
      fila('Dentro de la pirámide', 'p10', 'barras8__barra--dentro'),
      el('div', { class: 'barras8__eje', 'aria-hidden': 'true' }, ESCALA.map((o) => el('span', { text: String(o.numero) }))),
    );
  }

  // Panel lateral con un texto que cambia en cada clic.
  function lado(...hijos) {
    return el('div', { class: 'lado8' }, ...hijos);
  }
  function cambiar(cont, ...nodos) {
    const n = el('div', { class: 'lado8__bloque' }, ...nodos);
    cont.replaceChildren(n);
    return n;
  }
  const yaRespondio = (texto) => el('p', { class: 'respondio8' }, el('span', { text: t('La clase respondió', 'Respondiste') }), el('strong', { text: texto }));

  // Respuesta elegida en el paso 12 (a qué dirección pertenece la acción nueva).
  function elegidasNueva() {
    const r = registroDe('p12').find((x) => x.tipo === 'ubicar');
    if (!r) return E.nuevaDestino;
    if (r.eleccion === 'mas') return E.masDeUna;
    return [Number(r.eleccion)];
  }

  // ---------- Los pasos ----------
  // ---------- Escena de consultorio (estaciones): dos personas sentadas y globos que aparecen por clics ----------
  // Estilos: src/styles/itaca-consultorio.css. lineas: [['t' | 'c', texto]]. cierre: texto con **negritas**.
  function figuraSentada(nombre, quien) {
    const NS = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 100 120');
    s.setAttribute('aria-hidden', 'true');
    const p = (d, clase) => { const n = document.createElementNS(NS, 'path'); n.setAttribute('d', d); n.setAttribute('class', clase); s.append(n); };
    const espejo = quien === 'c';
    const x = (v) => (espejo ? 100 - v : v);
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', x(46)); c.setAttribute('cy', 22); c.setAttribute('r', 12); c.setAttribute('class', 'cons__cuerpo');
    s.append(c);
    p(`M${x(46)} 36 L${x(44)} 72 L${x(70)} 74 L${x(72)} 108`, 'cons__cuerpo');
    p(`M${x(45)} 48 L${x(64)} 62`, 'cons__cuerpo');
    p(`M${x(30)} 60 L${x(32)} 80 L${x(76)} 80 M${x(34)} 80 L${x(34)} 112 M${x(74)} 80 L${x(74)} 112`, 'cons__silla');
    return el('div', { class: `cons__figura cons__figura--${quien}` }, s, el('span', { class: 'cons__nombre', text: nombre }));
  }
  async function consultorio({ etiqueta, titulo, persona, lineas, cierre, turno = null }) {
    const dialogo = el('div', { class: 'cons__dialogo', 'aria-live': 'polite' });
    const final = el('div', { class: 'cons__cierre oculto' });
    const zonaTurno = el('div', { class: 'cons__turno' });
    diapo({ etiqueta, titulo, extra: [el('div', { class: 'cons' }, figuraSentada('Terapeuta', 't'), dialogo, figuraSentada(persona, 'c')), zonaTurno, final], clase: 'diapo--cons' });
    const globo = (quien, texto) => {
      const g = el('p', { class: `cons__globo cons__globo--${quien}` }, el('span', { class: 'cons__quien', text: quien === 't' ? 'Terapeuta' : persona }));
      rt(texto, 'span', '').childNodes.forEach((n) => g.append(n.cloneNode(true)));
      dialogo.append(g);
      while (dialogo.children.length > 4) dialogo.firstChild.remove();
    };
    for (let i = 0; i < lineas.length; i++) {
      if (i > 0) await esperarAvance('→ sigue la sesión');
      globo(...lineas[i]);
    }
    if (turno) await turno({ zona: zonaTurno, globo });
    if (cierre) {
      await esperarAvance('→ qué pasó aquí');
      final.replaceChildren(rt(cierre, 'p', ''));
      final.classList.remove('oculto');
    }
    await esperarAvance();
  }

  // ---------- Cierre en tres partes (16 dic 2026): qué hiciste · qué significa · qué responde ----------
  async function cierreTres({ etiqueta = 'En resumen', titulo, hiciste, significa, responde }) {
    const bloques = [[t('Qué hicieron', 'Qué hiciste'), hiciste], ['Qué significa', significa], ['Qué responde', responde]].map(([r, tx]) =>
      el('div', { class: 'cierre3__bloque is-tapado' }, el('p', { class: 'cierre3__rotulo', text: r }), rt(tx, 'p', 'cierre3__texto')),
    );
    diapo({ etiqueta, titulo, extra: el('div', { class: 'cierre3' }, bloques), clase: 'diapo--cierre3' });
    for (const b of bloques) {
      await esperarAvance('→ siguiente');
      b.classList.remove('is-tapado');
    }
  }

  // ---------- Dibujos del «es» (16 dic 2026, pedido de Leo: lo abstracto, visual) ----------
  // Coordinación: dos nombres que señalan a la misma cosa. Jerarquía: un círculo dentro de otro.
  function textoEn(x, y, txt, clase) {
    const n = svg('text', { x, y, class: clase, 'text-anchor': 'middle' });
    n.textContent = txt;
    return n;
  }
  function dibujoCoord() {
    const uid = ++contadorSvg;
    const s = svg('svg', { viewBox: '0 0 300 150', class: 'es8 es8--coord', role: 'img', 'aria-label': 'Toby y Pancho son dos nombres que señalan al mismo perro' });
    const defs = svg('defs');
    const m = svg('marker', { id: `es8m${uid}`, viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' });
    m.append(svg('path', { d: 'M0 0 L10 5 L0 10 Z', class: 'es8__punta' }));
    defs.append(m);
    s.append(defs);
    s.append(svg('circle', { cx: 150, cy: 75, r: 38, class: 'es8__uno es8__a1' }));
    s.append(textoEn(150, 80, 'el perro', 'es8__dentro es8__a1'));
    s.append(textoEn(34, 81, 'Toby', 'es8__nombre es8__a2'));
    s.append(textoEn(270, 81, 'Pancho', 'es8__nombre es8__a2'));
    s.append(svg('line', { x1: 64, y1: 75, x2: 106, y2: 75, class: 'es8__flecha es8__a2', 'marker-end': `url(#es8m${uid})` }));
    s.append(svg('line', { x1: 232, y1: 75, x2: 194, y2: 75, class: 'es8__flecha es8__a2', 'marker-end': `url(#es8m${uid})` }));
    s.append(textoEn(150, 140, 'Dos nombres, el mismo perro', 'es8__pie es8__a3'));
    return s;
  }
  function dibujoAnidado() {
    const s = svg('svg', { viewBox: '0 0 280 170', class: 'es8 es8--anidado', role: 'img', 'aria-label': 'Toby está dentro del círculo de los perros, y los perros dentro del de los animales' });
    s.append(svg('ellipse', { cx: 140, cy: 82, rx: 134, ry: 76, class: 'es8__aro es8__aro--grande es8__a1' }));
    s.append(textoEn(58, 30, 'animales', 'es8__rotulo es8__a1'));
    [[34, 92], [52, 124], [244, 96]].forEach(([x, y]) => s.append(svg('circle', { cx: x, cy: y, r: 6, class: 'es8__otro es8__a1' })));
    s.append(svg('circle', { cx: 150, cy: 88, r: 58, class: 'es8__aro es8__a2' }));
    s.append(textoEn(150, 46, 'perros', 'es8__rotulo es8__rotulo--fuerte es8__a2'));
    [[180, 68], [190, 106], [166, 132], [112, 62]].forEach(([x, y]) => s.append(svg('circle', { cx: x, cy: y, r: 6, class: 'es8__otro es8__otro--perro es8__a3' })));
    s.append(svg('circle', { cx: 136, cy: 98, r: 22, class: 'es8__toby es8__a3' }));
    s.append(textoEn(136, 103, 'Toby', 'es8__dentro es8__a3'));
    return s;
  }

  const PASOS = [
    {
      parte: 'Experimento',
      nombre: 'Portada',
      notas: 'Une con el lab 07 en una frase: "En el lab anterior vimos que una frase puede cambiar cuánto vale algo. Hoy vemos dónde se guarda ese valor, y por qué una acción pequeña puede valer tanto".',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 08',
          titulo: 'Valores y jerarquía',
          cuerpo: ['Una acción pequeña, una palabra grande. ¿Qué las une?'],
          extra: piramideVacia('piram8-vacia--portada'),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Si nadie fuera a enterarse nunca…',
      fase: 'p2',
      notas: 'Deja unos segundos en silencio. Que no respondan en voz alta: es una pregunta para cada uno. Di solo: "Guárdenla. Volvemos a ella al final".',
      async ejecutar() {
        const guarda = el('p', { class: 'diapo-texto oculto', text: t('Guárdenla. Volvemos a ella al final.', 'Guárdala. Volvemos a ella al final.') });
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: 'Si nadie fuera a enterarse nunca, ¿qué seguirías haciendo igual?',
          cuerpo: [el('p', { class: 'diapo-texto silencio8', text: t('En silencio. Cada uno para sí.', 'En silencio. No hace falta escribirlo.') }), guarda],
          clase: 'diapo--pregunta diapo8--grande',
        });
        await esperarAvance('→ seguir');
        guarda.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Una acción sola',
      fase: 'p9',
      notas: 'Tono neutro. No des más contexto: es una acción sin red. Suele salir 1 o 2. Si alguien pregunta "¿a quién?", di "a alguien" y sigue.',
      async ejecutar() {
        const caja = el('div', { class: 'ensayo ensayo8' }, el('p', { class: 'diapo-etiqueta', text: 'Una acción sola' }), el('div', { class: 'tarjeta8 tarjeta8--grande' }, el('p', { text: E.accion })), rt(t('Si tuvieran que hacerlo mañana, ¿cuántas ganas tendrían?', 'Si tuvieras que hacerlo mañana, ¿cuántas ganas tendrías?'), 'p', 'escala8__pregunta'));
        mostrar(caja);
        const r = await preguntar({ cont: caja, opciones: ESCALA });
        registrar({ fase: 'p9', tipo: 'escala · sola', pregunta: plano(E.accion), r });
        await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'La misma acción, dentro de la pirámide',
      fase: 'p10',
      notas: 'Las dos horas no cambiaron. No hay premio nuevo ni nadie que mire. Lo único que cambió es a qué pertenece la acción. Es la misma estructura que los ZIMA: la acción es un LUSO; el valor, un ZIMA. Nadie dice en voz alta en quién piensa.',
      async ejecutar() {
        // Puente (16 dic 2026, pedido de Leo): antes de la pirámide, imaginar que la acción está unida a algo que importa.
        // Es augmenting motivador ligado al valor mismo, no a la mirada de otros (eso sería pliance).
        const sola = Number(registroDe('p9')[0]?.eleccion) || 0;
        const imag = [rt(E.imagina, 'p', 'diapo-texto oculto'), rt(E.pensar, 'p', 'diapo-texto oculto')];
        const barra = el('span', { class: 'respira8__barra' });
        const respira = el('div', { class: 'respira8 oculto', role: 'img', 'aria-label': 'Pausa de cinco segundos' });
        diapo({
          etiqueta: t('Antes de seguir, imaginen', 'Antes de seguir, imagina'),
          titulo: E.imaginaTitulo,
          cuerpo: [sola && sola <= 2 ? rt(t('Hace un momento, a la clase le dio pocas ganas. Es lo esperable: la acción estaba **sola**.', 'Hace un momento te dio pocas ganas. Es lo esperable: la acción estaba **sola**.'), 'p', 'diapo-texto silencio8') : null, ...imag, respira].filter(Boolean),
          clase: 'diapo--pregunta',
        });
        for (const n of imag) {
          await esperarAvance('→ seguir');
          n.classList.remove('oculto');
        }
        respira.append(barra);
        respira.classList.remove('oculto');
        await esperar(5000);
        await esperarAvance('→ seguir');
        const p = crearPiramide();
        const texto = el('div', { class: 'lado8__cuerpo' });
        diapo({ etiqueta: 'La pirámide del valor', extra: el('div', { class: 'dos8 dos8--piram' }, el('figure', { class: 'figura8' }, p.svg), lado(texto)), clase: 'diapo--red diapo8--ancha' });
        await esperarAvance('→ arriba: el valor');
        p.mostrar('valor');
        cambiar(texto, el('p', { class: 'lado8__rotulo', text: 'Arriba · El valor' }), rt(`**${E.valor}.**`, 'p', 'lado8__frase'), rt('Es lo más abstracto de la pirámide: una **cualidad de acción**, una manera de hacer las cosas. No es algo que se termina: se puede vivir hoy y mañana.', 'p', 'lado8__nota'));
        await esperarAvance('→ al medio: las direcciones');
        p.mostrar('dirUsada', 'dirsOtras');
        p.gris(true);
        cambiar(texto, el('p', { class: 'lado8__rotulo', text: 'Al medio · Las direcciones' }), rt(E.dirFrase, 'p', 'lado8__frase'), rt('Son **formas de vivir el valor**. Hay varias, y cada una baja a muchas acciones posibles.', 'p', 'lado8__nota'));
        await esperarAvance('→ abajo: la acción');
        p.mostrar('accion');
        cambiar(texto, el('p', { class: 'lado8__rotulo', text: 'Abajo · La acción' }), el('div', { class: 'tarjeta8' }, el('p', { text: E.accionPersona })), rt('Algo **concreto**: se hace en un momento y en un lugar.', 'p', 'lado8__nota'));
        await esperarAvance('→ cómo se unen');
        cambiar(texto, rt(E.union, 'p', 'lado8__frase'));
        await esperarAvance('→ la pregunta');
        const bloque = cambiar(texto, el('div', { class: 'tarjeta8 tarjeta8--chica' }, el('p', { text: E.accionPersona })), rt(t('Si tuvieran que hacerlo mañana, ¿cuántas ganas tendrían?', 'Si tuvieras que hacerlo mañana, ¿cuántas ganas tendrías?'), 'p', 'escala8__pregunta'));
        const r = await preguntar({ cont: bloque, opciones: ESCALA, clase: 'opciones--escala-lado' });
        registrar({ fase: 'p10', tipo: 'escala · en la pirámide', pregunta: plano(E.accionPersona), r });
        await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Resultados: la acción cambió de valor',
      notas: 'Cita a Luciano (2017): la función "de arriba" (la que integra) transforma la función de lo que está en los niveles de abajo. Por eso, en ACT, el trabajo con valores no busca que la acción sea agradable, sino que tenga sentido: que pertenezca. Ojo: el orden es fijo (primero sola, después en la pirámide) y se pensó en una persona querida; se comenta en la página 2.',
      async ejecutar() {
        const p = crearPiramide();
        p.mostrar('valor', 'dirUsada', 'dirsOtras', 'accion');
        p.gris(true);
        const sola = Number(registroDe('p9')[0]?.eleccion) || 0;
        const dentro = Number(registroDe('p10')[0]?.eleccion) || 0;
        const subio = !(sola && dentro) || dentro > sola;
        const lineas = [
          'Las dos horas de espera fueron las mismas.',
          t('Dentro de la pirámide, la acción pasó a **pertenecer** a algo que les importa.', 'Dentro de la pirámide, la acción pasó a **pertenecer** a algo que te importa.'),
          subio
            ? 'Lo que vale el valor **bajó** hasta la acción. En la estación 1 vemos por qué: en una jerarquía, lo de arriba baja.'
            : t('A la clase no le cambió las ganas. A muchas personas sí: cuando la acción pertenece al valor, lo que vale el valor **puede bajar** hasta ella. En la estación 1 vemos por qué.', 'A ti no te cambió las ganas. A muchas personas sí: cuando la acción pertenece al valor, lo que vale el valor **puede bajar** hasta ella. En la estación 1 vemos por qué.'),
          'Y el valor no se ganó con puntos: es una consecuencia **construida con palabras**. Eso es el **augmenting** del lab 07, organizado en una jerarquía.',
        ].map((x) => rt(ALUMNO && x.startsWith('Las dos horas') ? 'La acción fue la misma las dos veces.' : x, 'p', 'lado8__linea oculto'));
        diapo({
          etiqueta: 'Qué pasó',
          titulo: subio ? 'La acción cambió de valor' : '¿Cambió el valor de la acción?',
          extra: el('div', { class: 'dos8 dos8--res' }, el('div', { class: 'res8' }, barras(), el('div', { class: 'lineas8' }, lineas)), el('figure', { class: 'figura8' }, p.svg)),
          clase: 'diapo--red diapo8--ancha',
        });
        for (let i = 0; i < lineas.length; i++) {
          await esperarAvance('→ seguir');
          lineas[i].classList.remove('oculto');
          if (i === 2) p.mostrar('verde');
        }
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Valoraron dos veces la misma acción: primero sola y después dentro de una pirámide, con un valor arriba.', 'Valoraste dos veces la misma acción: primero sola y después dentro de una pirámide, con un valor arriba.'),
          significa: 'La acción no cambió; cambió **a qué pertenece**. En una jerarquía, lo que vale lo de arriba puede bajar a lo de abajo. Y ese valor no se ganó con puntos: se construyó con palabras (**augmenting**).',
          responde: '¿Cómo puede valer la pena algo que cuesta? Cuando pertenece a algo que nos importa. Es la base del trabajo con valores en ACT: no buscar que la acción sea agradable, sino que tenga sentido.',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · Lo de arriba baja',
      nombre: 'El mismo «es», dos veces',
      fase: 'p3',
      notas: 'Recuerda el lab 02: allí «es» funcionaba como coordinación (va y vuelve igual). Aquí la misma palabra hace otra cosa. Menciona el fallo del original del lab 05 ("SILAC es un tipo de perro" no es coordinación). La pregunta del laboratorio: ¿qué hace el «es» cuando significa "es un tipo de"?',
      async ejecutar() {
        const resp1 = el('div', { class: 'col8__resp' });
        const resp2 = el('div', { class: 'col8__resp' });
        const zona = el('div', { class: 'zona8' });
        const cierre = el('p', { class: 'cierre-linea cierre8 oculto' }, 'La misma palabra, «es». En la primera, se puede dar vuelta: es la misma cosa. En la segunda, ', el('strong', { text: 'no' }), ': Toby está dentro del círculo de los perros, pero en ese círculo hay muchos perros más.');
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: 'El mismo «es», dos veces',
          extra: [
            el(
              'div',
              { class: 'columnas col8' },
              el('div', { class: 'columna col8__col' }, el('p', { class: 'col8__frase' }, 'Toby ', el('strong', { text: 'es' }), ' Pancho.'), el('p', { class: 'col8__sub', text: 'El perro de la vecina tiene dos nombres.' }), resp1),
              el('div', { class: 'columna col8__col' }, el('p', { class: 'col8__frase' }, 'Toby ', el('strong', { text: 'es' }), ' un perro.'), el('p', { class: 'col8__sub', text: ' ' }), resp2),
            ),
            zona,
            cierre,
          ],
          clase: 'diapo--red',
        });
        const preguntas = [
          { texto: 'Entonces, ¿Pancho es Toby?', cont: resp1, esperado: 'Sí' },
          { texto: 'Entonces, ¿todos los perros son Toby?', cont: resp2, esperado: 'No' },
        ];
        for (const p of preguntas) {
          await esperarAvance('→ la pregunta');
          zona.replaceChildren(el('p', { class: 'ensayo-texto-pregunta zona8__preg', text: p.texto }));
          const r = await preguntar({ cont: zona, opciones: SNX, clase: 'opciones--compactas' });
          registrar({ fase: 'p3', tipo: 'apertura', pregunta: p.texto, r, esperado: p.esperado });
          p.cont.replaceChildren(el('p', { class: 'col8__preg', text: p.texto }), el('strong', { class: 'col8__elegida', text: r.texto }));
          await esperar(450);
          zona.replaceChildren();
        }
        // Lo mismo, dibujado: en la primera, dos nombres para una sola cosa; en la segunda, un círculo dentro de otro.
        await esperarAvance('→ dibujarlo');
        resp1.append(dibujoCoord());
        resp2.append(dibujoAnidado());
        await esperarAvance('→ seguir');
        cierre.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · Lo de arriba baja',
      nombre: `Cuatro frases sobre los ${E.Z}`,
      fase: 'p4',
      notas: 'Léelas una vez, sin dibujar nada en la pizarra. El árbol lo construye la clase en el paso 8. Después, dos ensayos de repaso con retroalimentación.',
      async ejecutar() {
        const nodos = FRASES.map((f) => rt(f, 'li', 'frases8__frase oculto'));
        diapo({ etiqueta: 'El marco de jerarquía', titulo: t(`Cuatro frases sobre los ${E.Z}`, `Cuatro frases sobre los ${E.Z}`), cuerpo: [t(`${E.Z}, ${E.V}, ${E.P}, ${E.L} y ${E.N} son palabras inventadas: solo sabemos lo que dicen estas frases. Léanlas con calma y apréndanlas: después hay un repaso y preguntas.`, `${E.Z}, ${E.V}, ${E.P}, ${E.L} y ${E.N} son palabras inventadas: solo sabes lo que dicen estas frases. Léelas con calma y apréndelas: después hay un repaso y preguntas. No hay dibujo a propósito.`)], extra: el('ul', { class: 'frases8' }, nodos) });
        await revelar(nodos, '→ mostrar la siguiente frase');
        await esperarAvance('→ repaso');
        const repaso = [
          { pregunta: `Un **${E.L}** es un tipo de **${E.V}**.`, correcta: 'v' },
          { pregunta: `Un **${E.V}** es un tipo de **${E.L}**.`, correcta: 'f' },
        ];
        const VF = [
          { id: 'v', texto: 'Verdadero' },
          { id: 'f', texto: 'Falso' },
        ];
        for (let i = 0; i < repaso.length; i++) {
          const e = repaso[i];
          const r = await ensayo({ etiqueta: 'Repaso · ¿verdadero o falso?', total: 2, hecho: i, pregunta: e.pregunta, opciones: VF, clase: 'ensayo8--nombres' });
          const ok = r.eleccion === e.correcta;
          registrar({ fase: 'p4', tipo: 'repaso', pregunta: e.pregunta, r, esperado: textoDe(VF, e.correcta) });
          r.boton.classList.remove('opcion--elegida');
          r.boton.classList.add(ok ? 'opcion--bien' : 'opcion--mal');
          r.boton.append(el('span', { class: 'opcion-marca', 'aria-hidden': 'true' }, ico(ok ? 'check' : 'x')));
          if (!ok) r.botones.find((b, k) => VF[k].id === e.correcta)?.classList.add('opcion--correcta');
          const fb = e.correcta === 'v' ? `Sí: un ${E.L} es un tipo de ${E.V}. Así se dijo.` : `No: es al revés. Un ${E.L} es un tipo de ${E.V}; un ${E.V} no es un tipo de ${E.L}.`;
          r.caja.append(el('div', { class: 'ensayo-feedback' }, el('div', { class: `il-feedback il-feedback--${ok ? 'ok' : 'error'}` }, ico(ok ? 'check' : 'x'), el('span', { text: fb }))));
          await esperarAvance(i ? '→ seguir' : '→ siguiente');
        }
      },
    },
    {
      parte: 'Estación 1 · Lo de arriba baja',
      nombre: '¿Qué se deduce?',
      fase: 'p5',
      notas: 'La pregunta 2 es la implicación combinatoria (LUSO → VORK → ZIMA). La 1 y la 3 son la asimetría: la relación vuelve, pero como otra relación ("pertenece a" vuelve como "contiene"), no como la misma. Marca la respuesta de la mayoría; no corrijas todavía.',
      ejecutar: () => rondaPrueba({ fase: 'p5', etiqueta: t('¿Qué se deduce?', '¿Qué se deduce?') }),
    },
    {
      parte: 'Estación 1 · Lo de arriba baja',
      nombre: `Una propiedad para los ${E.Z}`,
      fase: 'p6',
      notas: 'La propiedad se le dio solo a ZIMA, y la clase se la da a NIRA, que está dos niveles más abajo y nunca se relacionó con el brillo. Es transformación de funciones (lab 04), pero con una dirección.',
      ejecutar: () => rondaPrueba({ fase: 'p6', etiqueta: 'Una propiedad nueva', nueva: `**${E.baja.frase}**` }),
    },
    {
      parte: 'Estación 1 · Lo de arriba baja',
      nombre: `Una propiedad para un ${E.L}`,
      fase: 'p7',
      notas: 'Es el paso clave del laboratorio. Si alguien dice "sí" a la 2, no corrijas aún: se ve en el paso 8. Si la clase duda, mejor: la duda es justo lo que la jerarquía produce cuando se mira hacia arriba.',
      ejecutar: () => rondaPrueba({ fase: 'p7', etiqueta: 'Otra propiedad', nueva: `**${E.sube.frase}**` }),
    },
    {
      parte: 'Estación 1 · Lo de arriba baja',
      nombre: 'Resultados: el árbol y las flechas que solo bajan',
      notas: 'Precisión para quien pregunte: "1 es menor que 10" es comparación, no jerarquía (lab 03). Y la jerarquía de "tipo de" (clase y miembro) no es lo mismo que la de "parte de" (todo y parte): las dos son jerarquía, pero la de "parte de" es menos clara (Stewart et al., 2018). Hoy usamos la de "tipo de".',
      async ejecutar() {
        const a = crearArbol();
        const r5 = registroDe('p5');
        const r6 = registroDe('p6');
        const r7 = registroDe('p7');
        const corta = (r) => (!r ? '—' : r.eleccion === 'ns' ? '?' : r.texto);
        a.chip('L', `tipo de ${E.Z}: ${corta(r5[1])}`, 'der', 0, 'chipsComb');
        a.chip('P', `${E.baja.corto}: ${corta(r6[1])}`, 'verde', 0, 'chipsBaja');
        a.chip('N', `${E.baja.corto}: ${corta(r6[0])}`, 'verde', 0, 'chipsBaja');
        a.chip('V', `${E.sube.corto}: ${corta(r7[0])}`, 'gris', 136, 'chipsSube', -41);
        a.chip('Z', `${E.sube.corto}: ${corta(r7[1])}`, 'gris', -136, 'chipsSube', -41);
        a.chip('N', `${E.sube.corto}: ${corta(r7[2])}`, 'gris', 0, 'chipsSube', 36);
        const texto = el('div', { class: 'lado8__cuerpo' });
        diapo({
          etiqueta: t('Qué pasó', 'Qué pasó'),
          titulo: t('El árbol que dibujaron sus respuestas', 'El árbol que dibujaron tus respuestas'),
          extra: el('div', { class: 'dos8 dos8--arbol' }, el('figure', { class: 'figura8' }, a.svg, el('figcaption', { class: 'sr-only', text: `${E.Z} arriba; ${E.V} y ${E.P} al medio; ${E.L} y ${E.N} abajo, colgando de ${E.V}.` })), lado(texto)),
          clase: 'diapo--red diapo8--ancha',
        });
        await esperar(80);
        a.mostrar('ramas');
        const respuestas = [...r5, ...r6, ...r7];
        cambiar(
          texto,
          rt(t('Les enseñé **4 frases**. Ustedes respondieron **8 preguntas** que nadie les enseñó.', 'Te enseñé **4 frases**. Respondiste **8 preguntas** que nadie te enseñó.'), 'p', 'lado8__titular'),
          el('ul', { class: 'lista8' }, respuestas.map((r) => el('li', {}, el('span', { text: r.pregunta }), el('strong', { text: r.texto })))),
        );
        await esperarAvance('→ implicación mutua');
        a.mostrar('asim');
        cambiar(
          texto,
          el('p', { class: 'lado8__rotulo', text: 'Implicación mutua asimétrica' }),
          rt(`«${E.L} **pertenece a** ${E.V}» vuelve como «${E.V} **contiene** a ${E.L}».`, 'p', 'lado8__frase'),
          rt(`No vuelve como «${E.V} es un tipo de ${E.L}». La relación vuelve, pero **como otra relación**.`, 'p', 'lado8__nota'),
        );
        await esperarAvance('→ implicación combinatoria');
        a.atenuar('asim');
        a.mostrar('comb', 'chipsComb');
        cambiar(
          texto,
          el('p', { class: 'lado8__rotulo lado8__rotulo--der', text: 'Implicación combinatoria' }),
          rt(`${E.L} → ${E.V} → ${E.Z}. «Un ${E.L} es un tipo de ${E.Z}» **salió sola**.`, 'p', 'lado8__frase'),
        );
        await esperarAvance('→ transformación de funciones');
        a.atenuar('comb', 'chipsComb');
        a.mostrar('baja', 'chipsBaja');
        cambiar(
          texto,
          el('p', { class: 'lado8__rotulo lado8__rotulo--verde', text: 'Transformación de funciones' }),
          rt(`Se le dio a **${E.Z}**: «${E.baja.frase.replace(/\.$/, '')}». Bajó a todos los de abajo, aunque nadie lo dijo.`, 'p', 'lado8__frase'),
        );
        await esperarAvance('→ ¿y hacia arriba?');
        a.ocultar('asim', 'comb', 'chipsComb');
        a.mostrar('sube', 'chipsSube');
        cambiar(
          texto,
          el('p', { class: 'lado8__rotulo lado8__rotulo--gris', text: 'Lo de un miembro no sube' }),
          rt(`Se le dio a un **${E.L}**: «${E.sube.frase.replace(/\.$/, '')}». La flecha intenta subir y se detiene: **no se puede saber**.`, 'p', 'lado8__frase'),
          rt('Lo esperado: «sí» hacia abajo; «no se puede saber» hacia arriba.', 'p', 'lado8__nota'),
        );
        await esperarAvance('→ coordinación y jerarquía');
        const filas = [
          ['', 'Coordinación (lab 02)', 'Jerarquía (hoy)'],
          ['Ejemplo', '«Toby es Pancho»', '«Toby es un perro»'],
          ['¿Se da vuelta igual?', 'Sí', 'No: vuelve como «contiene»'],
          ['¿Hacia dónde viajan las funciones?', 'En las dos direcciones', 'De la categoría a sus miembros. Lo de un miembro no sube'],
        ];
        const nodos = filas.map((f, i) => el('div', { class: `tabla8__fila${i === 0 ? ' tabla8__fila--cabecera' : ' oculto'}` }, f.map((c, k) => el(k === 2 && i > 0 ? 'strong' : 'span', { text: c }))));
        const nombre = el('div', { class: 'cierre-concepto tabla8__nombre oculto' }, el('p', { class: 'cierre-concepto__rotulo', text: 'El nombre' }), el('p', { class: 'cierre-concepto__nombre', text: 'Marco de jerarquía' }), el('p', { class: 'cierre-frase', text: 'También: de inclusión, o de pertenencia.' }));
        const cifra = el('p', { class: 'cifra8 oculto' }, el('strong', { text: '4' }), ' frases enseñadas · ', el('strong', { text: '8' }), ' respuestas derivadas · ', el('strong', { text: '1' }), ' flecha que no sube');
        diapo({ etiqueta: 'Qué pasó', titulo: 'El mismo «es», dos marcos', extra: [el('div', { class: 'tabla8' }, nodos), nombre, cifra], clase: 'diapo--red diapo8--ancha' });
        const vuelta = rt('Lo mismo puede pasar con la acción del experimento: dentro de la pirámide queda **debajo** del valor, y lo que vale el valor **puede bajar** hasta ella.', 'p', 'cierre-frase oculto');
        cifra.after(vuelta);
        await revelar([...nodos.slice(1), nombre, cifra, vuelta], '→ mostrar la siguiente fila');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Tu pirámide',
      nombre: 'Desde abajo: una acción nueva',
      fase: 'p12',
      notas: 'Es la fase 5 del original ("desde abajo"), pero ahora la clase deriva: nadie le dijo que repasar la tarea fuera contribuir. Si eligen "a más de una", mejor todavía: una acción puede pertenecer a varias direcciones; la pirámide es una red, no un árbol con una sola rama por hoja.',
      async ejecutar() {
        // 16 dic 2026 (Leo): nada misterioso. Se explica qué es cada nivel antes de preguntar,
        // y la respuesta se devuelve explicando la unión: acción → dirección → valor, y por qué.
        const p = crearPiramide();
        p.mostrar('valor', 'dirUsada', 'dirsOtras', 'accion');
        const texto = el('div', { class: 'lado8__cuerpo' });
        diapo({ etiqueta: 'Desde abajo', extra: el('div', { class: 'dos8 dos8--piram' }, el('figure', { class: 'figura8' }, p.svg), lado(texto)), clase: 'diapo--red diapo8--ancha' });
        const minus = (x) => x.charAt(0).toLowerCase() + x.slice(1);
        const valorMin = minus(E.valor);
        cambiar(
          texto,
          el('p', { class: 'lado8__rotulo', text: 'Antes de la pregunta' }),
          rt(`Arriba está el **valor**: ${valorMin}.`, 'p', 'lado8__nota'),
          rt(`Al medio, las **direcciones**: formas distintas de vivir ese valor (${E.dirs.map(minus).join(', ').replace(/, ([^,]*)$/, ' y $1')}).`, 'p', 'lado8__nota'),
          rt('Abajo, las **acciones**: cosas concretas que se hacen.', 'p', 'lado8__nota'),
          rt(t('Ahora llega una acción nueva. La tarea: decidir **de qué dirección es un ejemplo**.', 'Ahora llega una acción nueva. Tu tarea: decidir **de qué dirección es un ejemplo**.'), 'p', 'lado8__frase'),
        );
        await esperarAvance('→ la acción nueva');
        const tarjeta = el('div', { class: 'tarjeta8 tarjeta8--nueva' }, el('p', { class: 'tarjeta8__rotulo', text: 'Una acción nueva' }), el('p', { text: E.nueva }));
        const q1 = cambiar(texto, tarjeta, el('p', { class: 'ensayo-texto-pregunta lado8__preg', text: `¿De qué forma de ${valorMin} es un ejemplo?` }), el('p', { class: 'lado8__nota', text: 'Elige una dirección. No hay una sola respuesta correcta.' }));
        const OPS = [...E.dirs.map((d, i) => ({ id: String(i), texto: d })), { id: 'mas', texto: 'A más de una' }];
        const r1 = await preguntar({ cont: q1, opciones: OPS, clase: 'opciones--lado opciones--cuatro' });
        registrar({ fase: 'p12', tipo: 'ubicar', pregunta: `¿A qué dirección pertenece? ${E.nueva}`, r: r1 });
        await esperar(450);
        const elegidas = elegidasNueva();
        const nombres = elegidas.map((i) => `**${minus(E.dirs[i])}**`);
        const lista = nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}` : nombres[0];
        cambiar(
          texto,
          el('div', { class: 'tarjeta8 tarjeta8--nueva tarjeta8--chica' }, el('p', { text: E.nueva })),
          yaRespondio(r1.texto),
          rt(`Bien: así, la acción queda unida a ${lista}.`, 'p', 'lado8__frase'),
          ...elegidas.map((i) => rt(`Es una forma de ${minus(E.dirs[i])} porque ${E.nuevaPorque[i]}.`, 'p', 'lado8__nota')),
        );
        await esperarAvance('→ la siguiente pregunta');
        const preg2 = `Entonces, ${E.pregValor}`;
        const q2 = cambiar(texto, el('div', { class: 'tarjeta8 tarjeta8--nueva tarjeta8--chica' }, el('p', { text: E.nueva })), el('p', { class: 'lado8__nota' }, 'Pista: mira hacia dónde suben las líneas de la pirámide.'), el('p', { class: 'ensayo-texto-pregunta lado8__preg', text: preg2 }));
        const r2 = await preguntar({ cont: q2, opciones: SNX, clase: 'opciones--lado' });
        registrar({ fase: 'p12', tipo: 'derivacion · combinatoria', pregunta: preg2, r: r2, esperado: 'Sí' });
        await esperarAvance('→ colocar la tarjeta');
        p.ponerNueva(elegidas);
        p.mostrar('nueva');
        const dirTexto = nombres.length > 1 ? `parte de ${lista}` : `parte de ${nombres[0]}`;
        cambiar(
          texto,
          el('p', { class: 'lado8__rotulo', text: 'Cómo se une' }),
          rt(`La acción es ${dirTexto}. Y ${nombres.length > 1 ? 'esas direcciones son formas' : 'esa dirección es una forma'} de ${valorMin}. **Entonces la acción también es parte del valor.**`, 'p', 'lado8__frase'),
          rt(r2.texto === 'Sí'
            ? t('Nadie les dijo esa última parte: **la derivaron**, juntando dos relaciones, como con los ZIMA (implicación combinatoria).', 'Nadie te dijo esa última parte: **la derivaste**, juntando dos relaciones, como con los ZIMA (implicación combinatoria).')
            : t('La mayoría responde «sí»: juntando las dos relaciones, la acción sube hasta el valor sin que nadie lo diga (implicación combinatoria, como con los ZIMA).', 'La mayoría responde «sí»: juntando las dos relaciones, la acción sube hasta el valor sin que nadie lo diga (implicación combinatoria, como con los ZIMA).'), 'p', 'lado8__nota'),
        );
        await esperarAvance('→ ¿qué baja hasta ella?');
        p.mostrar('verdeNueva');
        cambiar(texto, rt('Y lo que vale el valor **baja también hasta ella**.', 'p', 'lado8__frase'), rt('Por eso una acción pequeña, como esta, puede valer la pena aunque cueste: pertenece a algo que importa.', 'p', 'lado8__nota'));
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Tu pirámide',
      nombre: 'Hoy no fuiste',
      fase: 'p13',
      notas: 'Casi toda la clase dirá "no". Remarca que es fácil responder bien sobre los ZIMA y sobre un desconocido, y muy difícil cuando la acción es propia y la persona importa. Es el puente al lab 09.',
      async ejecutar() {
        const p = crearPiramide();
        p.mostrar('valor', 'dirUsada', 'dirsOtras', 'accion');
        const elegidas = elegidasNueva();
        p.ponerNueva(elegidas);
        p.mostrar('nueva');
        const texto = el('div', { class: 'lado8__cuerpo' });
        diapo({ etiqueta: 'Lo que no sube', extra: el('div', { class: 'dos8 dos8--piram' }, el('figure', { class: 'figura8' }, p.svg), lado(texto)), clase: 'diapo--red diapo8--ancha' });
        await esperar(350);
        p.tachar();
        const q = cambiar(texto, rt(E.falla, 'p', 'lado8__frase lado8__frase--falla'), el('p', { class: 'ensayo-texto-pregunta lado8__preg', text: E.pregFalla }));
        const r = await preguntar({ cont: q, opciones: SNX, clase: 'opciones--lado' });
        registrar({ fase: 'p13', tipo: 'propiedad que sube · propia', pregunta: E.pregFalla, r, esperado: 'No' });
        await esperarAvance(t('→ ¿se acuerdan del árbol?', '→ ¿te acuerdas del árbol?'));
        cambiar(
          texto,
          yaRespondio(r.texto),
          el('div', { class: 'recuerdo8' }, el('p', { class: 'recuerdo8__rotulo', text: `El árbol de los ${E.Z}` }), rt(`«${E.sube.frase.replace(/\.$/, '')}» → ${E.sube.pregZ} **No se puede saber.**`, 'p', 'recuerdo8__texto')),
          rt('Lo que le pasa a un miembro **no sube**.', 'p', 'lado8__frase'),
        );
        await esperarAvance('→ lo que dice mucha gente');
        p.mostrar('roja');
        const bocadillo = el('p', { class: 'bocadillo8' }, `«${E.roja}»`);
        texto.firstChild.append(bocadillo);
        await esperarAvance('→ seguir');
        cambiar(texto, el('p', { class: 'bocadillo8 bocadillo8--chico' }, `«${E.roja}»`), rt('Eso es tratar la jerarquía como si fuera **coordinación**: la falla de una acción se vuelve el valor, o el yo.', 'p', 'lado8__frase'));
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Tu pirámide',
      nombre: 'En consulta: «no me importa»',
      notas: 'Escena inventada para la clase. La acción falló y la persona concluye que el valor no le importa: es tratar la jerarquía como coordinación. La terapeuta no discute: pregunta qué dolió, y lo que duele apunta a la cima.',
      async ejecutar() {
        await consultorio({
          etiqueta: 'En consulta',
          titulo: 'Lo que falla no sube',
          persona: 'Marcos',
          lineas: [
            ['c', 'Le volví a gritar a mi hija. Supongo que en verdad **no me importa** ser un buen padre.'],
            ['t', 'Gritar fue una acción. ¿Qué te dolió de haberlo hecho?'],
            ['c', 'Que quiero que ella se sienta segura conmigo.'],
            ['t', 'Eso que te duele, ¿te dice que no te importa… o que te importa mucho?'],
          ],
          cierre: 'La acción falló; el valor **no se borró**. Lo que duele apunta hacia la cima de la pirámide.',
        });
      },
    },
    {
      parte: 'Estación 3 · Meta o valor',
      nombre: 'La meta se tacha, el valor no',
      fase: 'p14',
      notas: 'Es lo que dice el árbol de los ZIMA: nadie diría que "terminó" los ZIMA por haber visto un LUSO y un NIRA. Por eso, en consulta, cumplir una meta no agota un valor, y fallar una meta tampoco lo anula. Puedes intentar marcar la segunda casilla: no responde.',
      async ejecutar() {
        const casilla1 = el('button', { type: 'button', class: 'casilla8', role: 'checkbox', 'aria-checked': 'false', 'aria-label': `Marcar como hecho: ${E.meta}` }, ico('check'));
        const casilla2 = el('button', { type: 'button', class: 'casilla8 casilla8--bloqueada', role: 'checkbox', 'aria-checked': 'false', 'aria-disabled': 'true', 'aria-label': `${E.valor}: esta casilla no se puede marcar, porque un valor no se termina` });
        let marcada = false;
        const marcar = () => {
          if (marcada) return;
          marcada = true;
          casilla1.setAttribute('aria-checked', 'true');
          casilla1.classList.add('casilla8--marcada');
          meta.classList.add('meta8--hecha');
          estadoMeta.textContent = 'Hecho';
        };
        casilla1.addEventListener('click', marcar);
        casilla2.addEventListener('click', () => {
          casilla2.classList.remove('casilla8--niega');
          void casilla2.offsetWidth;
          casilla2.classList.add('casilla8--niega');
        });
        const estadoMeta = el('span', { class: 'meta8__estado', text: 'Por hacer' });
        const meta = el('div', { class: 'meta8' }, el('p', { class: 'meta8__rotulo', text: 'Una meta' }), el('div', { class: 'meta8__fila' }, casilla1, el('p', { class: 'meta8__texto', text: E.meta })), estadoMeta);
        const valor = el('div', { class: 'meta8 meta8--valor' }, el('p', { class: 'meta8__rotulo', text: 'Un valor' }), el('div', { class: 'meta8__fila' }, casilla2, el('p', { class: 'meta8__texto', text: `${E.valor}.` })), el('span', { class: 'meta8__estado', text: 'No se puede marcar' }));
        const zona = el('div', { class: 'zona8' });
        const cierre = rt('Una **meta** es un miembro: se cumple y se tacha. Un **valor** es una categoría: no se termina sumando miembros.', 'p', 'cierre-linea cierre8 oculto');
        diapo({ etiqueta: 'Lo que no sube', titulo: 'La meta se tacha, el valor no', extra: [el('div', { class: 'metas8' }, meta, valor), zona, cierre], clase: 'diapo--red' });
        await esperarAvance(t('→ marcar la meta como hecha', '→ marcar la meta como hecha'));
        marcar();
        await esperarAvance('→ la pregunta');
        zona.append(el('p', { class: 'ensayo-texto-pregunta zona8__preg', text: E.pregMeta }));
        const OPS = [
          { id: 'todas', texto: ALUMNO ? 'Cuando haga todas las acciones' : 'Cuando hagan todas las acciones' },
          { id: 'nunca', texto: 'Nunca: siempre hay una acción más' },
          { id: 'ns', texto: 'No se puede saber' },
        ];
        const r = await preguntar({ cont: zona, opciones: OPS, clase: 'opciones--compactas' });
        registrar({ fase: 'p14', tipo: 'meta y valor', pregunta: E.pregMeta, r, esperado: OPS[1].texto });
        await esperarAvance('→ seguir');
        cierre.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · Meta o valor',
      nombre: 'Si nadie fuera a enterarse nunca (otra vez)',
      fase: 'p15',
      notas: 'La misma acción, con dos cimas distintas, tiene funciones distintas. Conecta con el lab 06: algo que importa más que tener razón puede cambiar una elección. Y advierte la trampa: "debo contribuir al bienestar de otros" dicho como obligación pone un "debo" en la cima; ya no es un valor, es una regla (se vuelve a ver en la página 5).',
      async ejecutar() {
        const zona = el('div', { class: 'zona8' });
        const izq = el('figure', { class: 'cima8 oculto' }, piramideChica('Que me vean como buena persona', 'piram8--falsa'), el('figcaption', {}, rt('Si nadie se entera, **la cima desaparece**, y con ella lo que valía la acción. Es **pliance** (lab 07).', 'p', 'cima8__pie')));
        const der = el('figure', { class: 'cima8 oculto' }, piramideChica(E.cimaB, 'piram8--verdadera'), el('figcaption', {}, rt('Si nadie se entera, **la cima sigue ahí**. La consecuencia está en hacer la acción.', 'p', 'cima8__pie')));
        const cimas = el('div', { class: 'cimas8', hidden: true }, izq, der);
        const cierre = rt('Si en la cima está «que me vean», la acción vale mientras alguien mira. Si está lo que te importa, vale aunque nadie se entere.', 'p', 'cierre-linea cierre8 cierre8--chico oculto');
        diapo({ etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'), titulo: '¿Qué hay en la cima?', extra: [zona, cimas, cierre], clase: 'diapo--red diapo8--ancha' });
        zona.append(el('p', { class: 'ensayo-texto-pregunta zona8__preg', text: E.preg15 }));
        const OPS = [
          { id: 'si', texto: 'Sí', tecla: 'S' },
          { id: 'no', texto: 'No', tecla: 'N' },
          { id: 'ns', texto: 'No sé', tecla: 'X' },
        ];
        const r = await preguntar({ cont: zona, opciones: OPS, clase: 'opciones--compactas' });
        registrar({ fase: 'p15', tipo: 'apertura · otra vez', pregunta: E.preg15, r });
        await esperar(500);
        zona.replaceChildren(el('p', { class: 'zona8__preg zona8__preg--chica', text: E.preg15 }), yaRespondio(r.texto));
        await esperarAvance('→ una cima');
        cimas.hidden = false;
        izq.classList.remove('oculto');
        await esperar(900);
        izq.classList.add('cima8--se-va');
        await esperarAvance('→ otra cima');
        der.classList.remove('oculto');
        der.classList.add('cima8--queda');
        await esperarAvance('→ seguir');
        cierre.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · Meta o valor',
      nombre: 'En consulta: ¿valor o regla?',
      notas: 'Escena inventada para la clase. "Debo ser una buena madre" puede funcionar como valor o como regla (pliance, lab 07). La pregunta "si nadie fuera a enterarse nunca" separa lo uno de lo otro, sin discutir el contenido.',
      async ejecutar() {
        await consultorio({
          etiqueta: 'En consulta',
          titulo: '¿Valor o regla?',
          persona: 'Carla',
          lineas: [
            ['c', '**Debo** ser una buena madre. Hago todo: tareas, comidas, reuniones del colegio.'],
            ['t', 'Si nadie fuera a enterarse nunca de lo que haces por tus hijos, ¿qué seguirías haciendo igual?'],
            ['c', 'Las reuniones… no sé. Leerles antes de dormir, sí. Eso sí.'],
            ['t', 'Lo que seguirías haciendo aunque nadie mire nos habla de lo que **valoras**. Lo otro quizá lo haces para que te vean.'],
          ],
          cierre: 'La misma conducta puede servir a un **valor** o a una **regla** (pliance, lab 07). La pregunta «si nadie fuera a enterarse nunca» los separa.',
        });
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Adelanto: ¿dónde estás tú en la pirámide?',
      fase: 'p16',
      notas: 'Un gancho hacia el laboratorio 09 (la fábrica del yo): el yo como la cima de una jerarquía que contiene pensamientos, en lugar de estar coordinado con ellos. La clase responde y marcas. No lo comentes ni lo expliques aquí.',
      async ejecutar() {
        const caja = el(
          'div',
          { class: 'ensayo ensayo8' },
          el('p', { class: 'diapo-etiqueta', text: 'Adelanto · Laboratorio 09' }),
          el('div', { class: 'dosfrases8' }, el('p', { class: 'dosfrases8__f' }, el('span', { class: 'dosfrases8__n', text: '1' }), 'Soy un fracaso.'), el('p', { class: 'dosfrases8__f' }, el('span', { class: 'dosfrases8__n', text: '2' }), 'Tengo el pensamiento de que soy un fracaso.')),
          rt('¿En cuál el pensamiento es **una parte de ti** y no **todo tú**?', 'p', 'ensayo-texto-pregunta'),
        );
        mostrar(caja);
        const OPS = [
          { id: '1', texto: 'En la primera' },
          { id: '2', texto: 'En la segunda' },
          { id: 'ns', texto: 'No se puede saber' },
        ];
        const r = await preguntar({ cont: caja, opciones: OPS });
        registrar({ fase: 'p16', tipo: 'adelanto', pregunta: '¿En cuál el pensamiento es una parte de ti y no todo tú?', r });
        await esperarAvance('→ seguir');
        diapo({ etiqueta: 'Adelanto · Laboratorio 09', titulo: '¿Dónde estás tú en la pirámide?', cuerpo: ['Lo veremos en el laboratorio 09.'], extra: piramideVacia('piram8-vacia--chica'), clase: 'diapo--pregunta' });
        await esperarAvance('→ terminar', 'Terminar');
        if (ALUMNO) {
          borrarGuardado();
          resumenAlumno();
        } else {
          const volver = el('a', { class: 'il-btn il-btn--secondary', href: '/itaca/docente' }, 'Volver a la zona docente');
          diapo({ etiqueta: 'Fin', titulo: 'Fin del experimento', cuerpo: ['R para empezar de nuevo · I para ir a cualquier paso · ← para volver'], extra: el('p', { class: 'fin-acciones' }, volver) });
        }
        pista.textContent = '';
      },
    },
  ];

  // ---------- Recorrido ----------
  let actual = 0;

  const pastillas = [];
  function dibujarBarraPasos() {
    const grupos = [];
    PASOS.forEach((p, i) => {
      let g = grupos.find((x) => x.parte === p.parte);
      if (!g) grupos.push((g = { parte: p.parte, pasos: [] }));
      g.pasos.push(i);
    });
    barraPasos.replaceChildren(
      ...grupos.map((g) => {
        const fila = el('div', { class: 'esc-parte__fila' });
        const nodo = el('div', { class: 'esc-parte' }, el('span', { class: 'esc-parte__nombre', text: g.parte }), fila);
        nodo.style.flexGrow = String(g.pasos.length);
        nodo.dataset.parte = g.parte;
        for (const i of g.pasos) {
          let pastilla;
          if (ALUMNO) pastilla = el('span', { class: 'esc-paso-pastilla' });
          else {
            pastilla = el('button', { type: 'button', class: 'esc-paso-pastilla', 'aria-label': `Ir al paso ${i + 1}: ${PASOS[i].nombre}`, title: `${i + 1}. ${PASOS[i].nombre}` });
            pastilla.addEventListener('click', (e) => {
              soltarFoco(e);
              irA(i);
            });
          }
          pastillas[i] = pastilla;
          fila.append(pastilla);
        }
        return nodo;
      }),
    );
    if (ALUMNO) barraPasos.setAttribute('role', 'img');
  }
  function marcarPasos() {
    pastillas.forEach((n, i) => {
      n.classList.toggle('is-hecho', i < actual);
      n.classList.toggle('is-actual', i === actual);
      if (!ALUMNO) {
        if (i === actual) n.setAttribute('aria-current', 'step');
        else n.removeAttribute('aria-current');
      }
    });
    const parteActual = PASOS[actual].parte;
    barraPasos.querySelectorAll('.esc-parte').forEach((n) => n.classList.toggle('esc-parte--actual', n.dataset.parte === parteActual));
    if (ALUMNO) barraPasos.setAttribute('aria-label', `Paso ${actual + 1} de ${PASOS.length}. ${parteActual}.`);
  }

  function dibujarIndice() {
    const grupos = [];
    PASOS.forEach((p, i) => {
      let g = grupos.find((x) => x.parte === p.parte);
      if (!g) grupos.push((g = { parte: p.parte, pasos: [] }));
      g.pasos.push([p, i]);
    });
    indice.replaceChildren(
      el('p', { class: 'esc-indice__titulo', text: 'Ir a un paso' }),
      ...grupos.map((g) =>
        el(
          'div',
          { class: 'esc-indice__grupo' },
          el('p', { class: 'esc-indice__parte', text: g.parte }),
          el(
            'ol',
            {},
            g.pasos.map(([p, i]) => {
              const b = el('button', { type: 'button', class: i === actual ? 'esc-indice__actual' : null, text: `${i + 1}. ${p.nombre}` });
              b.addEventListener('click', () => {
                indice.hidden = true;
                irA(i);
              });
              return el('li', {}, b);
            }),
          ),
        ),
      ),
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · S N X o 1 2 3 elegir · 1 a 5 en la escala · F pantalla completa · N notas · R reiniciar · Esc cerrar' }),
    );
  }

  async function correr(desde) {
    for (let i = desde; i < PASOS.length; i++) {
      actual = i;
      const p = PASOS[i];
      contadorPasos.textContent = `Paso ${i + 1} de ${PASOS.length}`;
      btnAtras.disabled = i === 0;
      if (btnPausa) btnPausa.disabled = i === 0;
      marcarPasos();
      if (!ALUMNO) {
        const despuesDe = PASOS[i + 1];
        notas.replaceChildren(
          el('p', { class: 'esc-notas__rotulo', text: `Notas para ti · ${p.parte}` }),
          el('p', { class: 'esc-notas__titulo', text: `${i + 1}. ${p.nombre}` }),
          el('p', { text: p.notas }),
          ...(despuesDe ? [el('p', { class: 'esc-notas__siguiente' }, 'Después: ', el('strong', { text: despuesDe.nombre }))] : []),
        );
        dibujarIndice();
      }
      if (i > 0) guardar(i);
      try {
        await p.ejecutar();
      } catch (e) {
        if (e === ABORT) return;
        throw e;
      }
    }
  }

  // Respuestas "supuestas" cuando se salta hacia adelante sin responder: así los pasos de resultados se ven completos.
  // En las pruebas, lo que diría la jerarquía. En la escala no se inventa nada: la barra queda vacía.
  function supuestos(fase) {
    if (ENSAYOS[fase]) return ENSAYOS[fase].map((e) => ({ paso: 0, fase, tipo: e.tipo, pregunta: plano(e.pregunta), eleccion: e.correcta, texto: textoDe(SNX, e.correcta), esperado: textoDe(SNX, e.correcta), consistente: true }));
    if (fase === 'p12') return [{ paso: 0, fase, tipo: 'ubicar', pregunta: '', eleccion: String(E.nuevaDestino[0]), texto: E.dirs[E.nuevaDestino[0]], esperado: '', consistente: null }];
    return [];
  }

  function irA(i) {
    abortarTodo();
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
    const fasesPosteriores = new Set(PASOS.slice(i).map((p) => p.fase).filter(Boolean));
    estado.registro = estado.registro.filter((r) => !fasesPosteriores.has(r.fase));
    for (const p of PASOS.slice(0, i)) {
      if (!p.fase || estado.registro.some((r) => r.fase === p.fase)) continue;
      for (const e of supuestos(p.fase)) estado.registro.push({ ...e, latencia: 0, supuesto: true });
    }
    setTimeout(() => correr(i), 0);
  }

  function reiniciar() {
    estado.registro = [];
    borrarGuardado();
    irA(0);
  }

  dibujarBarraPasos();
  correr(0);
})();
