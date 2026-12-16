// Laboratorio 03 · Formación de clases relacionales (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-03): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo, con otras figuras y otros nombres.
// Nada avanza solo: se avanza con el botón "Siguiente", el teclado o el control remoto.
// Especificación: docs/itaca/contenido/03-clases-relacionales.md, página "1 · El experimento".
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los estilos se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (frases, redes) e itaca-lab03.css (lo propio de este laboratorio).
// Solo el alumno guarda algo en su navegador (su paso y sus respuestas); el docente no guarda nada.
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · 1 2 3 elegir · F pantalla completa
//         I índice · N notas · P pausa (alumno) · R reiniciar · Esc cerrar paneles.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab03]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');

  // ---------- Estímulos ----------
  // Tres figuras abstractas de tres tamaños. La grande (g) es la que "vale menos" en la primera parte: el tamaño va en contra
  // de la clave a propósito. Formas provisionales (las definitivas se definen en Claude Design). Sin monedas, flechas ni signos.
  // Clase: GLIP (grande), SORN (mediana), TAKU (pequeña), "GLIP da 10 puntos". Alumno: JOSK, WIRB, DREL, "JOSK da 20 puntos".
  const CFG = ALUMNO ? { g: 'JOSK', m: 'WIRB', p: 'DREL', pts: 20 } : { g: 'GLIP', m: 'SORN', p: 'TAKU', pts: 10 };
  const NOM = { g: CFG.g, m: CFG.m, p: CFG.p };
  const TAM = { g: 'grande', m: 'mediana', p: 'pequeña' };
  const FORMAS = ALUMNO
    ? {
        g: 'M20 3 L37 12 V28 L20 37 L3 28 V12 Z',
        m: 'M20 4 Q34 18 34 26 Q34 36 20 36 Q6 36 6 26 Q6 18 20 4 Z',
        p: 'M5 32 Q5 12 20 9 Q35 12 35 32 Z',
      }
    : {
        g: 'M20 4 Q32 2 36 14 Q40 28 28 35 Q16 40 8 30 Q0 18 10 9 Q14 5 20 4 Z',
        m: 'M6 14 Q6 6 14 6 H26 Q34 6 34 14 V26 Q34 34 26 34 H14 Q6 34 6 26 Z',
        p: 'M20 5 Q23 5 25 9 L35 30 Q37 35 32 35 H8 Q3 35 5 30 L15 9 Q17 5 20 5 Z',
      };
  const RADIO = { g: 46, m: 35, p: 28 };
  const cap = (txt) => txt.charAt(0).toUpperCase() + txt.slice(1);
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
  function barajar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function ico(nombre, clase = '') {
    const s = svg('svg', { viewBox: '0 0 24 24', class: `il-ico ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' });
    for (const d of ICONOS[nombre]) s.append(svg('path', { d }));
    return s;
  }

  // ---------- Figuras, nombres y frases ----------
  // Una figura con su nombre adentro. El tamaño lo da la clase (fig3--g, fig3--m, fig3--p), no el contenido.
  function figura(id, clase = '') {
    const s = svg('svg', { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
    s.append(svg('path', { d: FORMAS[id], class: `forma forma--${id}` }));
    const tx = svg('text', { x: 20, y: id === 'p' ? 27 : 23, 'text-anchor': 'middle', class: 'fig3__nombre' });
    tx.textContent = NOM[id];
    s.append(tx);
    return el('span', { class: `fig3 fig3--${id} ${clase}`.trim(), role: 'img', 'aria-label': `figura ${TAM[id]}, ${NOM[id]}` }, s);
  }
  // Las tres figuras juntas, apoyadas en una línea, cada una en su tamaño real.
  function tira(clase = '') {
    return el('div', { class: `tira ${clase}`.trim() }, ['g', 'm', 'p'].map((id) => figura(id)));
  }
  // El nombre de una figura dentro de una frase: una pastilla con el color de su figura.
  const nombre = (id) => el('span', { class: `nom3 nom3--${id}`, text: NOM[id] });

  const PTS = CFG.pts;
  const unir = (partes) =>
    partes
      .map((p) => (p.startsWith('#') ? NOM[p.slice(1)] : p))
      .join(' ')
      .replace(/ ([.,…?])/g, '$1');
  // partes: '#g' = nombre de una figura · '___' = hueco · otro texto = tal cual.
  // relleno (opcional): texto que va en el hueco, en negrita.
  function frase3(partes, clase = '', relleno = null) {
    const nodos = [];
    partes.forEach((p, i) => {
      if (i && !/^[.,…?]$/.test(p)) nodos.push(' ');
      if (p.startsWith('#')) nodos.push(nombre(p.slice(1)));
      else if (p === '___') nodos.push(relleno ? el('strong', { class: 'relleno', text: relleno }) : el('span', { class: 'hueco', 'aria-label': 'hueco', text: ' ' }));
      else nodos.push(p);
    });
    const alt = relleno ? unir(partes).replace('___', relleno) : unir(partes).replace('___', '…');
    return el('span', { class: `frase3 ${clase}`.trim(), 'aria-label': alt }, nodos);
  }
  // Una fila del registro: la pregunta con la respuesta elegida.
  const filaFrase = (r) => (r.partes.includes('___') && r.eleccion !== 'ns' ? frase3(r.partes, 'frase3--chica', r.texto) : el('span', { class: 'frase-texto', text: `${unir(r.partes).replace('___', '…')} → ${r.texto}` }));

  // Frases de cada parte (se dicen sobre las mismas tres figuras)
  const FR = {
    comp: [['#m', 'vale más que', '#g', '.'], ['#p', 'vale más que', '#m', '.'], ['#g', 'da', String(PTS), 'puntos', '.']],
    opo: [['#g', 'es lo opuesto de', '#m', '.'], ['#m', 'es lo opuesto de', '#p', '.'], ['#g', 'da', String(PTS), 'puntos', '.']],
    dis: [['#g', 'es distinto de', '#m', '.'], ['#m', 'es distinto de', '#p', '.']],
  };
  const fraseFija = (partes) => frase3(partes, 'frase3--fija');

  // ---------- La red: figuras en su tamaño real y relaciones ----------
  // Relaciones: ens (lo que se dijo), der (lo que se derivó), igual (derivada sin dirección), no, gris (no se puede saber).
  const REL = {
    ens: { clase: 'rel--ens', punta: 'r-ens' },
    der: { clase: 'rel--der', punta: 'r-der' },
    igual: { clase: 'rel--der', punta: '' },
    no: { clase: 'rel--no', punta: '' },
    gris: { clase: 'rel--gris', punta: '' },
  };
  let contadorRedes = 0;
  // nodos: id → {x, y, tipo: 'f'|'w', clave, r?}. relaciones: {id, de, a, tipo, curva?, off?, rotulo?, rx?, ry?}
  function crearRed({ nodos, relaciones, ancho = 640, alto = 300, etiquetaAria }) {
    const uid = ++contadorRedes; // ids propios: si una red está oculta, las puntas de las otras no se pierden
    const s = svg('svg', { viewBox: `0 0 ${ancho} ${alto}`, class: 'red-crel', role: 'img', 'aria-label': etiquetaAria || 'Red de relaciones' });
    const defs = svg('defs');
    for (const [id, clase] of [
      ['r-ens', 'punta--ens'],
      ['r-der', 'punta--der'],
    ]) {
      const mk = svg('marker', { id: `${id}${uid}`, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '8', markerHeight: '8', markerUnits: 'userSpaceOnUse', orient: 'auto' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
      defs.append(mk);
    }
    s.append(defs);
    const capaLineas = svg('g');
    const capaNodos = svg('g');
    s.append(capaLineas, capaNodos);
    const anchoPastilla = (n) => Math.max(84, n.clave.length * 15 + 34);
    const radio = (n) => n.r ?? (n.tipo === 'f' ? RADIO[n.clave] : anchoPastilla(n) / 2);
    const mapa = new Map();
    for (const r of relaciones) {
      const a = nodos[r.de];
      const b = nodos[r.a];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const largo = Math.hypot(dx, dy) || 1;
      const px = -dy / largo;
      const py = dx / largo;
      const off = r.off || 0;
      const punta = REL[r.tipo].punta ? 6 : 0;
      const x1 = a.x + (dx / largo) * radio(a) + px * off;
      const y1 = a.y + (dy / largo) * radio(a) + py * off;
      const x2 = b.x - (dx / largo) * (radio(b) + punta) + px * off;
      const y2 = b.y - (dy / largo) * (radio(b) + punta) + py * off;
      const clase = `rel ${REL[r.tipo].clase} oculto-red`;
      let nodo;
      if (r.curva) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        nodo = svg('path', { d: `M${x1} ${y1} Q${mx + px * r.curva} ${my + py * r.curva} ${x2} ${y2}`, class: clase });
      } else {
        nodo = svg('line', { x1, y1, x2, y2, class: clase });
      }
      if (REL[r.tipo].punta) nodo.setAttribute('marker-end', `url(#${REL[r.tipo].punta}${uid})`);
      mapa.set(r.id, nodo);
      capaLineas.append(nodo);
      if (r.rotulo) {
        const tx = svg('text', { x: (x1 + x2) / 2 + (r.rx || 0), y: (y1 + y2) / 2 + (r.ry ?? -10), 'text-anchor': 'middle', class: `rel-rotulo rel-rotulo--${r.tipo} oculto-red` });
        tx.textContent = r.rotulo;
        mapa.set(`${r.id}:rotulo`, tx);
        capaLineas.append(tx);
      }
    }
    for (const n of Object.values(nodos)) {
      const g = svg('g', { class: 'red-crel__nodo' });
      if (n.tipo === 'f') {
        const r = RADIO[n.clave];
        const f = svg('g', { transform: `translate(${n.x - r} ${n.y - r}) scale(${(2 * r) / 40})` });
        f.append(svg('path', { d: FORMAS[n.clave], class: `forma forma--${n.clave}` }));
        g.append(f);
        const tx = svg('text', { x: n.x, y: n.y + (n.clave === 'p' ? 8 : 5), 'text-anchor': 'middle', class: `red-crel__fig red-crel__fig--${n.clave}` });
        tx.textContent = NOM[n.clave];
        g.append(tx);
      } else {
        const w = anchoPastilla(n);
        g.append(svg('rect', { x: n.x - w / 2, y: n.y - 24, width: w, height: 48, rx: 24, class: 'red-crel__pastilla' }));
        const tx = svg('text', { x: n.x, y: n.y + 6, 'text-anchor': 'middle', class: 'red-crel__palabra' });
        tx.textContent = n.clave;
        g.append(tx);
      }
      capaNodos.append(g);
    }
    return {
      svg: s,
      mostrar: (...ids) => ids.forEach((id) => {
        mapa.get(id)?.classList.remove('oculto-red');
        mapa.get(`${id}:rotulo`)?.classList.remove('oculto-red');
      }),
      todo: () => mapa.forEach((n) => n.classList.remove('oculto-red')),
    };
  }

  // Una red por marco, siempre con las mismas tres figuras.
  const REDES = {
    coord: {
      ancho: 480, alto: 190, nombre: 'Coordinación',
      nodos: { g: { x: 85, y: 125, tipo: 'f', clave: 'g' }, m: { x: 245, y: 125, tipo: 'f', clave: 'm' }, p: { x: 395, y: 125, tipo: 'f', clave: 'p' } },
      rels: [
        { id: 'g-m', de: 'g', a: 'm', tipo: 'igual', rotulo: 'igual' },
        { id: 'm-p', de: 'm', a: 'p', tipo: 'igual', rotulo: 'igual' },
        { id: 'g-p', de: 'g', a: 'p', tipo: 'igual', curva: -70, rotulo: 'igual', ry: -50 },
      ],
      aria: 'Las tres figuras, todas iguales entre sí',
    },
    comp: {
      ancho: 400, alto: 300, nombre: 'Comparación',
      nodos: { p: { x: 190, y: 34, tipo: 'f', clave: 'p' }, m: { x: 190, y: 130, tipo: 'f', clave: 'm' }, g: { x: 190, y: 250, tipo: 'f', clave: 'g' } },
      rels: [
        { id: 'm-g', de: 'm', a: 'g', tipo: 'ens', off: 12 },
        { id: 'p-m', de: 'p', a: 'm', tipo: 'ens', off: 12 },
        { id: 'g-m', de: 'g', a: 'm', tipo: 'der', off: 12 },
        { id: 'm-p', de: 'm', a: 'p', tipo: 'der', off: 12 },
        { id: 'p-g', de: 'p', a: 'g', tipo: 'der', curva: 230, off: 0 },
        { id: 'g-p', de: 'g', a: 'p', tipo: 'der', curva: 230, off: 0 },
      ],
      aria: `Escalera: ${CFG.p} arriba, ${CFG.m} en el medio y ${CFG.g} abajo. ${CFG.m} vale más que ${CFG.g} y ${CFG.p} vale más que ${CFG.m}`,
    },
    opo: {
      ancho: 480, alto: 300, nombre: 'Oposición',
      nodos: { g: { x: 80, y: 60, tipo: 'f', clave: 'g' }, p: { x: 80, y: 250, tipo: 'f', clave: 'p' }, m: { x: 390, y: 150, tipo: 'f', clave: 'm' } },
      rels: [
        { id: 'g-m', de: 'g', a: 'm', tipo: 'ens', off: 10 },
        { id: 'm-p', de: 'm', a: 'p', tipo: 'ens', off: 10 },
        { id: 'm-g', de: 'm', a: 'g', tipo: 'der', off: 10 },
        { id: 'p-m', de: 'p', a: 'm', tipo: 'der', off: 10 },
        { id: 'g-p', de: 'g', a: 'p', tipo: 'igual', rotulo: 'igual', rx: 34, ry: 0 },
      ],
      aria: `${CFG.g} y ${CFG.p} de un lado y ${CFG.m} del otro: ${CFG.g} y ${CFG.p} son opuestos de ${CFG.m} e iguales entre sí`,
    },
    dist: {
      ancho: 480, alto: 200, nombre: 'Distinción',
      nodos: { g: { x: 85, y: 135, tipo: 'f', clave: 'g' }, m: { x: 245, y: 135, tipo: 'f', clave: 'm' }, p: { x: 395, y: 135, tipo: 'f', clave: 'p' } },
      rels: [
        { id: 'g-m', de: 'g', a: 'm', tipo: 'ens', off: 10 },
        { id: 'm-p', de: 'm', a: 'p', tipo: 'ens', off: 10 },
        { id: 'm-g', de: 'm', a: 'g', tipo: 'der', off: 10 },
        { id: 'p-m', de: 'p', a: 'm', tipo: 'der', off: 10 },
        { id: 'g-p', de: 'g', a: 'p', tipo: 'gris', curva: -100, off: 0, rotulo: '?', ry: -58 },
      ],
      aria: `${CFG.g}, ${CFG.m} y ${CFG.p} en fila: cada par vecino es distinto, y entre ${CFG.g} y ${CFG.p} no se sabe`,
    },
  };
  function redMarco(clave) {
    const d = REDES[clave];
    return crearRed({ nodos: d.nodos, relaciones: d.rels, ancho: d.ancho, alto: d.alto, etiquetaAria: d.aria });
  }
  function chips(lista, clase = '') {
    return el('ul', { class: `funciones ${clase}`.trim() }, lista.map((txt) => el('li', { text: txt })));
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
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 03 de 09' }), el('span', { class: 'esc-nombre', text: 'Formación de clases relacionales' }))),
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
      { class: `diapo ${clase}` },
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

  // Muestra un ensayo y espera la elección. opciones: [{id, texto}]. Devuelve { eleccion, latencia, caja, boton, botones }.
  function presentarEnsayo({ etiqueta, total, hecho, marco = [], pregunta, opciones, pistaTexto }) {
    return cancelable((listo) => {
      const feedback = el('div', { class: 'ensayo-feedback', 'aria-live': 'polite' });
      const botones = opciones.map((o, i) => {
        const b = el('button', { type: 'button', class: 'opcion opcion--texto', 'aria-keyshortcuts': String(i + 1) }, el('span', { text: o.texto }), el('span', { class: 'opcion-tecla', text: String(i + 1) }));
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      const caja = el(
        'div',
        { class: 'ensayo' },
        el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: etiqueta }), el('div', { class: 'ensayo-cabecera__fila' }, total > 1 ? puntos(total, hecho) : null)),
        marco.length ? el('div', { class: 'ensayo-marco' }, marco) : null,
        el('div', { class: 'ensayo-muestra ensayo-muestra--frase' }, pregunta),
        el('div', { class: 'opciones opciones--texto' }, botones),
        feedback,
      );
      mostrar(caja);
      pista.textContent = pistaTexto || t('La clase elige: 1, 2 o 3', 'Elige tu respuesta');
      const inicio = performance.now();
      let respondido = false;
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        listo({ eleccion: opciones[i].id, latencia: performance.now() - inicio, caja, feedback, boton: botones[i], botones });
      }
      manejadorTecla = (e) => {
        const i = Number(e.key) - 1;
        if (i >= 0 && i < botones.length) {
          e.preventDefault();
          elegir(i);
          return true;
        }
        return false;
      };
    });
  }

  function marcar(btn, ok) {
    btn.append(el('span', { class: 'opcion-marca', 'aria-hidden': 'true' }, ico(ok ? 'check' : 'x')));
  }
  function mensaje(nodo, ok, texto) {
    nodo.replaceChildren(el('div', { class: `il-feedback il-feedback--${ok ? 'ok' : 'error'}` }, ico(ok ? 'check' : 'x'), el('span', { text: texto })));
  }


  // ---------- Rondas de prueba (sin retroalimentación) ----------
  const NS = { id: 'ns', texto: 'No se puede saber' };
  const MM = [
    { id: 'mas', texto: 'más' },
    { id: 'menos', texto: 'menos' },
  ];
  const textoElegido = (e, id) => [...e.opciones, NS].find((o) => o.id === id)?.texto || '';

  // ensayo: { tipo, partes, opciones: [{id, texto}], correcta: id, sinNS? }. La tercera opción es siempre «No se puede saber»;
  // las otras dos cambian de lugar. fijas: las frases que se quedan arriba durante toda la ronda.
  async function rondaPrueba({ etiqueta, fase, ensayos, fijas }) {
    // Instrucción explícita antes de cada ronda (16 dic 2026: nada misterioso).
    diapo({
      etiqueta,
      titulo: `${ensayos.length} preguntas sobre las figuras`,
      cuerpo: [
        t('Respondan usando **solo lo que dicen las frases**, no cómo se ven las figuras. Las frases quedan a la vista para consultarlas.', 'Responde usando **solo lo que dicen las frases**, no cómo se ven las figuras. Las frases quedan a la vista para consultarlas.'),
        t('Algunas preguntas tratan de cosas que las frases no dicen directamente: piensen si se pueden **deducir**. Si de verdad no se puede saber, elijan «No se puede saber».', 'Algunas preguntas tratan de cosas que las frases no dicen directamente: piensa si se pueden **deducir**. Si de verdad no se puede saber, elige «No se puede saber».'),
        t('No les diremos si acertaron hasta el final de la ronda.', 'No te diremos si acertaste hasta el final de la ronda.'),
      ],
      extra: el('div', { class: 'frases-lista' }, fijas.map(fraseFija)),
    });
    await esperarAvance('→ empezar la ronda');
    let hechas = 0;
    for (const e of ensayos) {
      const opciones = e.sinNS ? barajar(e.opciones) : [...barajar(e.opciones), NS];
      const pregunta = e.partes.includes('___') ? frase3(e.partes, 'frase3--grande') : el('p', { class: 'ensayo-texto-pregunta', text: unir(e.partes) });
      const r = await presentarEnsayo({ etiqueta, total: ensayos.length, hecho: hechas, marco: fijas.map(fraseFija), pregunta, opciones });
      estado.registro.push({ fase, tipo: e.tipo, partes: e.partes, eleccion: r.eleccion, texto: textoElegido(e, r.eleccion), correcta: textoElegido(e, e.correcta), consistente: r.eleccion === e.correcta, latencia: Math.round(r.latencia) });
      r.boton.classList.add('opcion--elegida');
      await esperar(500);
      mostrar();
      await esperar(250);
      hechas++;
    }
  }
  const registroDe = (fase) => estado.registro.filter((r) => r.fase === fase);

  const OP = [
    { id: 'op', texto: 'lo opuesto de' },
    { id: 'ig', texto: 'igual a' },
  ];
  const ENSAYOS = {
    comparacion: [
      { tipo: 'mutua', partes: ['#g', 'vale', '___', 'que', '#m'], opciones: MM, correcta: 'menos' },
      { tipo: 'combinatoria', partes: ['#p', 'vale', '___', 'que', '#g'], opciones: MM, correcta: 'mas' },
      { tipo: 'funcion', partes: ['#p', 'da', '___', 'puntos'], opciones: [{ id: 'mas', texto: `más de ${PTS}` }, { id: 'menos', texto: `menos de ${PTS}` }], correcta: 'mas' },
    ],
    oposicion: [
      { tipo: 'mutua', partes: ['#m', 'es', '___', '#g'], opciones: OP, correcta: 'op' },
      { tipo: 'combinatoria', partes: ['#g', 'es', '___', '#p'], opciones: OP, correcta: 'ig' },
      { tipo: 'funcion', partes: ['¿Cuál de las tres quita puntos?'], opciones: ['g', 'm', 'p'].map((id) => ({ id, texto: NOM[id] })), correcta: 'm', sinNS: true },
    ],
    distincion: [
      { tipo: 'mutua', partes: ['#m', 'es', '___', '#g'], opciones: [{ id: 'dis', texto: 'distinto de' }, { id: 'ig', texto: 'igual a' }], correcta: 'dis' },
      { tipo: 'combinatoria', partes: ['#g', 'y', '#p', 'son', '___'], opciones: [{ id: 'ig', texto: 'iguales' }, { id: 'dis', texto: 'distintos' }], correcta: 'ns' },
    ],
  };
  const FIJAS = { comparacion: FR.comp, oposicion: FR.opo, distincion: FR.dis };

  // ---------- Pantallas de resultados ----------
  function listaRespuestas(fase) {
    return el(
      'ul',
      { class: 'resumen-lista resumen-lista--dos' },
      registroDe(fase).map((r) =>
        el('li', { class: 'resumen-fila' }, filaFrase(r), el('span', { class: `resumen-fila__tag${r.consistente ? ' resumen-fila__tag--si' : ''}`, text: r.consistente ? 'Como diría la clave' : `La clave diría: ${r.correcta}` })),
      ),
    );
  }
  const cartelSidman = (texto, pregunta) => el('div', { class: 'cartel3 oculto' }, rt(texto, 'p', 'cartel3__texto'), el('p', { class: 'cartel3__pregunta', text: pregunta }));

  // acciones: [{ ver: [ids de relaciones], pie: texto, cartel?: nodo, chips?: nodo, cifra?: texto, pista? }], una por clic.
  async function pantallaResultado({ etiqueta, titulo, fase, red, pie0 = '', acciones, extraLateral = null }) {
    const r = redMarco(red);
    const pie = el('p', { class: 'red-pie', text: pie0 });
    const leyenda = el('p', { class: 'leyenda' }, el('span', { class: 'leyenda__ens', text: 'Lo que se dijo' }), el('span', { class: 'leyenda__der', text: 'Lo que se derivó' }));
    const izquierda = el('div', { class: 'red-marco red-marco--crel res3__red' }, r.svg, leyenda, pie);
    const lateral = el('div', { class: 'res3__lateral' }, el('p', { class: 'res3__rotulo', text: t('Lo que respondió la clase', 'Lo que respondiste') }), listaRespuestas(fase));
    for (const a of acciones) {
      if (a.cartel) lateral.append(a.cartel);
      if (a.chips) izquierda.append(a.chips);
      if (a.cifra) {
        a.cifraNodo = el('p', { class: 'cifra-grande oculto', text: a.cifra });
        lateral.append(a.cifraNodo);
      }
    }
    if (extraLateral) lateral.append(extraLateral);
    diapo({ etiqueta, titulo, extra: el('div', { class: 'res3' }, izquierda, lateral), clase: 'diapo--red diapo--res3' });
    for (const a of acciones) {
      await esperarAvance(a.pista || '→ seguir');
      r.mostrar(...(a.ver || []));
      if (a.pie != null) pie.textContent = a.pie;
      a.cartel?.classList.remove('oculto');
      a.chips?.classList.remove('oculto');
      a.cifraNodo?.classList.remove('oculto');
    }
    await esperarAvance();
  }

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab03-alumno-v1';
  const CAMPOS = ['fase', 'tipo', 'partes', 'eleccion', 'texto', 'correcta', 'consistente', 'latencia'];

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
      const texto = (x) => typeof x === 'string' && x.length < 120;
      const valido = g.registro.every((r) => r && texto(r.fase) && texto(r.tipo) && Array.isArray(r.partes) && r.partes.length < 12 && r.partes.every(texto) && texto(r.eleccion) && texto(r.texto) && texto(r.correcta) && (r.consistente === null || typeof r.consistente === 'boolean') && Number.isFinite(r.latencia));
      return valido ? g : null;
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Miras', 'Tres figuras y frases con claves distintas: «vale más que», «es lo opuesto de», «es distinto de».'],
      ['Respondes', 'Preguntas sobre relaciones que nadie te enseñó, sin que se diga si acertaste.'],
      ['Comparas', 'Al final ves qué red apareció con cada clave y cómo se llaman las propiedades.'],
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
      etiqueta: 'Laboratorio 03 de 09',
      titulo: 'Formación de clases relacionales',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo y con **otras figuras y otros nombres**.'],
      extra: el('div', { class: 'bienvenida' }, tira('tira--chica'), el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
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

  function resumenAlumno() {
    const fila = (r) => el('li', { class: 'resumen-fila' }, filaFrase(r), el('span', { class: `resumen-fila__tag${r.consistente ? ' resumen-fila__tag--si' : ''}`, text: r.consistente ? 'Como diría la clave' : `La clave diría: ${r.correcta}` }));
    const bloque = (titulo, fase) => [el('p', { class: 'diapo-texto resumen-titulo', text: titulo }), el('ul', { class: 'resumen-lista resumen-lista--dos' }, registroDe(fase).map(fila))];
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      cuerpo: ['Con las mismas tres figuras, estas fueron tus respuestas a lo que nadie te enseñó:'],
      extra: [
        ...bloque('Con «vale más que»', 'comparacion'),
        ...bloque('Con «es lo opuesto de»', 'oposicion'),
        ...bloque('Con «es distinto de»', 'distincion'),
        el('p', { class: 'resumen-nota', text: 'No hay respuestas buenas o malas en las pruebas. «Como diría la clave» marca lo que habría respondido alguien que usa la clave tal como se dijo. En la página «Qué acaba de pasar» lo vemos con calma.' }),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red',
    });
  }

  // ---------- Pantallas que se repiten ----------
  async function pasoMostrar({ etiqueta, titulo, texto, frases }) {
    const nodos = frases.map((f) => el('li', { class: 'oculto' }, frase3(f, 'frase3--grande')));
    diapo({ etiqueta, titulo, cuerpo: texto ? [texto] : [], extra: [tira('tira--chica'), el('ul', { class: 'frases-lista' }, nodos)] });
    await revelar(nodos, '→ mostrar la siguiente frase');
    await esperarAvance();
  }

  // Las dos redes que ya conocemos (labs 01 y 02), para el paso 3.
  function redClasica(a, b, c, aria) {
    return crearRed({
      ancho: 500,
      alto: 200,
      etiquetaAria: aria,
      nodos: { a: { x: 75, y: 60, tipo: 'w', clave: a }, b: { x: 245, y: 60, tipo: 'w', clave: b }, c: { x: 425, y: 60, tipo: 'w', clave: c } },
      relaciones: [
        { id: 'ab', de: 'a', a: 'b', tipo: 'ens', off: 12 },
        { id: 'bc', de: 'b', a: 'c', tipo: 'ens', off: 12 },
        { id: 'ba', de: 'b', a: 'a', tipo: 'der', off: 12, rotulo: 'simetría', ry: -12 },
        { id: 'ac', de: 'a', a: 'c', tipo: 'der', curva: 110, rotulo: 'transitividad', ry: 82 },
      ],
    });
  }

  // ---------- Los pasos ----------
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

  const PASOS = [
    {
      parte: 'Inicio',
      nombre: 'Portada',
      notas: 'Recuerda en una frase los labs 01 y 02: "aprendemos más de lo que nos enseñan, y una palabra como «es» le dice a nuestra conducta cómo relacionar". Hoy: ¿y si la palabra no es «es»?',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 03',
          titulo: 'Formación de clases relacionales',
          cuerpo: ['Tres figuras. Siempre las mismas. Vamos a ver cuántas redes distintas caben en ellas.'],
          extra: tira('tira--portada'),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Inicio',
      nombre: '¿Necesitaste verlos?',
      notas: 'La clase responde enseguida: "más chico". Pregunta: "¿Necesitaron verlos? ¿Alguien les enseñó cómo es C respecto de A?". No expliques nada todavía.',
      async ejecutar() {
        const pregunta = el('p', { class: 'diapo-texto oculto', text: t('¿Necesitaron verlos? ¿Alguien les enseñó cómo es C respecto de A?', '¿Necesitaste verlos? ¿Alguien te enseñó cómo es C respecto de A?') });
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: 'A es más grande que B. B es más grande que C.',
          cuerpo: [el('p', { class: 'cierre-linea', text: '¿Cómo es C respecto de A?' }), pregunta],
          clase: 'diapo--pregunta',
        });
        await esperarAvance('→ seguir');
        pregunta.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Inicio',
      nombre: 'Lo que ya sabemos: con «es», todo es como Sidman',
      notas: '"Hasta ahora, todo lo que derivamos lo pudimos nombrar con las palabras de Sidman. Las relaciones iban y volvían iguales, y se encadenaban iguales".',
      async ejecutar() {
        const r1 = redClasica('A', 'B', 'C', 'Red del laboratorio 01: A, B y C iguales entre sí');
        const r2 = redClasica(ALUMNO ? 'NAFI' : 'ZEMO', ALUMNO ? 'KORB' : 'DAX', ALUMNO ? 'pan' : 'manzana', 'Red del laboratorio 02: una palabra, otra y un objeto, todos iguales entre sí');
        const pie = el('p', { class: 'red-pie oculto', text: 'Con «es», todo lo que se derivó se podía nombrar con las palabras de Sidman.' });
        diapo({
          etiqueta: 'Lo que ya sabemos',
          titulo: 'Con «es», todo era como Sidman',
          extra: [
            el(
              'div',
              { class: 'columnas columnas--redes' },
              el('div', { class: 'columna' }, el('p', { class: 'columna__titulo', text: 'Laboratorio 01 · Equivalencia' }), r1.svg),
              el('div', { class: 'columna' }, el('p', { class: 'columna__titulo', text: 'Laboratorio 02 · La clave «es»' }), r2.svg),
            ),
            pie,
          ],
          clase: 'diapo--red',
        });
        await esperarAvance('→ lo que se enseñó');
        r1.mostrar('ab', 'bc');
        r2.mostrar('ab', 'bc');
        await esperarAvance('→ lo que se derivó');
        r1.mostrar('ba', 'ac');
        r2.mostrar('ba', 'ac');
        pie.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Inicio',
      nombre: '¿Qué pasa con las relaciones de no equivalencia?',
      notas: 'Deja que la clase opine. Pregunta: "Si A es más grande que B, ¿B es más grande que A?". Esa es la pregunta que guía todo el laboratorio.',
      async ejecutar() {
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: '¿Qué pasa con las relaciones de no equivalencia?',
          cuerpo: [
            'Hasta ahora todo fue «es»: cosas que funcionan **como iguales** (equivalencia). Pero muchas frases relacionan cosas que **no son iguales**:',
          ],
          extra: [
            el('ul', { class: 'claves-lista' }, ['es más grande que', 'es lo opuesto de', 'es distinto de'].map((c) => el('li', { text: c }))),
            rt('Si A es más grande que B, ¿B es más grande que A? ¿Sirven aquí los nombres de Sidman, como simetría y transitividad? **Eso vamos a investigar.**'),
          ],
          clase: 'diapo--pregunta',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Comparación',
      nombre: 'Tres figuras: ¿cuál vale más?',
      fase: 'antes',
      notas: 'Marca lo que dice la mayoría. Muchos eligen la grande: es responder por una propiedad física (responder relacional no arbitrario). Otros dicen "no se puede saber": también está bien. No comentes todavía.',
      async ejecutar() {
        const opciones = [...barajar([{ id: 'g', texto: NOM.g }, { id: 'm', texto: NOM.m }]), NS];
        const r = await presentarEnsayo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          total: 1,
          hecho: 0,
          marco: [tira()],
          pregunta: el('p', { class: 'ensayo-texto-pregunta', text: 'Si fueran monedas de un país inventado, ¿cuál valdría más?' }),
          opciones,
        });
        estado.registro.push({ fase: 'antes', tipo: 'antes', partes: ['¿Cuál valdría más?'], eleccion: r.eleccion, texto: opciones.find((o) => o.id === r.eleccion).texto, correcta: '', consistente: null, latencia: Math.round(r.latencia) });
        r.boton.classList.add('opcion--elegida');
        await esperar(500);
      },
    },
    {
      parte: 'Comparación',
      nombre: 'Mostrar: «vale más que»',
      notas: 'Lee las frases en voz alta, sin comentarlas. Que la clase note sola que la figura pequeña vale más. Las frases se quedan arriba durante la ronda siguiente.',
      ejecutar: () => pasoMostrar({ etiqueta: 'Comparación', titulo: 'Otro juego', texto: 'Las figuras son las mismas. Las frases, nuevas.', frases: FR.comp }),
    },
    {
      parte: 'Comparación',
      nombre: 'Ronda de prueba: comparación',
      fase: 'comparacion',
      notas: 'La clase elige 1, 2 o 3 y marcas la que diga la mayoría. Sin retroalimentación y sin reintento. Los tres ensayos prueban, en orden: implicación mutua, combinatoria y transformación de funciones.',
      ejecutar: () => rondaPrueba({ etiqueta: t('Respondan', 'Responde'), fase: 'comparacion', ensayos: ENSAYOS.comparacion, fijas: FIJAS.comparacion }),
    },
    {
      parte: 'Comparación',
      nombre: 'Resultados: ¿eso fue simetría?',
      notas: 'Primer quiebre: la relación sí se puede invertir, pero cambia al invertirse. Vuelve al paso 5: si la clase eligió la grande, "¿qué cambió entre el paso 5 y ahora? Solo dos frases".',
      ejecutar: () =>
        pantallaResultado({
          etiqueta: 'Comparación · Qué pasó',
          titulo: t('¿Qué respondieron?', '¿Qué respondiste?'),
          fase: 'comparacion',
          red: 'comp',
          pie0: 'Las figuras se ordenan por lo que dicen las frases, no por su tamaño.',
          acciones: [
            { ver: ['m-g', 'p-m'], pie: t(`La figura más pequeña vale más. Respondieron por la clave, no por el tamaño.`, `La figura más pequeña vale más. Respondiste por la clave, no por el tamaño.`) },
            { ver: ['g-m', 'm-p'], pie: `${CFG.m} vale más que ${CFG.g}. Entonces ${CFG.g} vale menos que ${CFG.m}. Nadie lo dijo.` },
            { cartel: cartelSidman('Sidman diría **simetría**: si A va con B, B va con A. Pero aquí no volvió lo mismo: volvió «menos».', '¿Eso fue simetría?') },
            { ver: ['p-g', 'g-p'], pie: `${CFG.p} vale más que ${CFG.g}, y por eso da más de ${PTS} puntos.`, chips: chips([`${CFG.g} da ${PTS} puntos`, `${CFG.p} da más de ${PTS}`, `${CFG.m} da más de ${PTS}`], 'funciones--calc oculto') },
            { cifra: '2 frases → 4 relaciones nuevas, y ninguna es «lo mismo que»' },
          ],
        }),
    },
    {
      parte: 'Oposición',
      nombre: 'Mostrar: «es lo opuesto de»',
      notas: 'Insiste en "olviden lo anterior". Que se note que los estímulos no cambiaron.',
      ejecutar: () => pasoMostrar({ etiqueta: 'Oposición', titulo: 'Otro juego', texto: t('Olviden lo anterior: las figuras son las mismas, las frases no.', 'Olvida lo anterior: las figuras son las mismas, las frases no.'), frases: FR.opo }),
    },
    {
      parte: 'Oposición',
      nombre: 'Ronda de prueba: oposición',
      fase: 'oposicion',
      notas: 'Igual que la ronda anterior. En el ensayo 2 suele haber dudas: es buena señal, es justo donde se rompe la idea de Sidman. En el ensayo 3 no hay «No se puede saber»: las opciones son las figuras.',
      ejecutar: () => rondaPrueba({ etiqueta: t('Respondan', 'Responde'), fase: 'oposicion', ensayos: ENSAYOS.oposicion, fijas: FIJAS.oposicion }),
    },
    {
      parte: 'Oposición',
      nombre: 'Resultados: ¿eso fue transitividad?',
      notas: 'Segundo quiebre: la combinación de dos relaciones produce una relación de otro tipo. Y la función también se invierte: SORN quita puntos aunque nadie lo dijo.',
      ejecutar: () =>
        pantallaResultado({
          etiqueta: 'Oposición · Qué pasó',
          titulo: t('¿Qué respondieron?', '¿Qué respondiste?'),
          fase: 'oposicion',
          red: 'opo',
          acciones: [
            { ver: ['g-m', 'm-p', 'm-g', 'p-m'], pie: `${CFG.g} y ${CFG.p} quedaron de un lado; ${CFG.m}, del otro.` },
            { ver: ['g-p'], pie: `Lo opuesto de lo opuesto es lo mismo: ${CFG.g} es igual a ${CFG.p}.` },
            { cartel: cartelSidman('Sidman diría **transitividad**: si A va con B y B va con C, A va con C… de la misma forma. Pero aquí dos «opuestos» dieron un «igual».', '¿Eso fue transitividad?') },
            { pie: `La función también se invirtió: ${CFG.m} quita puntos aunque nadie lo dijo.`, chips: chips([`${CFG.g} da ${PTS} puntos`, `${CFG.m} quita puntos`, `${CFG.p} da puntos, como ${CFG.g}`], 'funciones--calc oculto') },
            { cifra: 'Opuesto + opuesto = igual' },
          ],
        }),
    },
    {
      parte: 'Distinción',
      nombre: 'Mostrar y probar: «es distinto de»',
      fase: 'distincion',
      notas: 'En el ensayo 2 muchos dicen "distintos" por costumbre. Déjalos: se comenta en el paso siguiente.',
      async ejecutar() {
        await pasoMostrar({ etiqueta: 'Distinción', titulo: 'Último juego', texto: t('Las mismas figuras, otra clave.', 'Las mismas figuras, otra clave.'), frases: FR.dis });
        await rondaPrueba({ etiqueta: t('Respondan', 'Responde'), fase: 'distincion', ensayos: ENSAYOS.distincion, fijas: FIJAS.distincion });
      },
    },
    {
      parte: 'Distinción',
      nombre: 'Resultados: no siempre se puede saber',
      notas: 'Tercer hallazgo: hay marcos en los que la combinación no determina la relación. Si la clase respondió "distintos", es un buen ejemplo de cómo completamos las redes por costumbre.',
      ejecutar: () =>
        pantallaResultado({
          etiqueta: 'Distinción · Qué pasó',
          titulo: t('¿Qué respondieron?', '¿Qué respondiste?'),
          fase: 'distincion',
          red: 'dist',
          acciones: [
            { ver: ['g-m', 'm-p', 'm-g', 'p-m'], pie: `Se derivó en las dos direcciones: ${CFG.m} es distinto de ${CFG.g}; ${CFG.p}, de ${CFG.m}.` },
            { ver: ['g-p'], pie: `Entre ${CFG.g} y ${CFG.p}: nada preciso. Pueden ser iguales o distintos.` },
            { cartel: el('div', { class: 'cartel3 oculto' }, rt('Un perro es distinto de un gato. Un gato es distinto de un lobo.', 'p', 'cartel3__texto'), el('p', { class: 'cartel3__pregunta', text: '¿El perro y el lobo son distintos?' }), rt('Pueden ser parecidos o no: la frase no lo dice.', 'p', 'cartel3__texto')) },
          ],
        }),
    },
    {
      parte: 'Cierre',
      nombre: 'Los mismos tres, cuatro redes',
      notas: 'Este es el mensaje del laboratorio. La red no está en los estímulos: la pone la clave. Eso es lo que la RFT llama responder relacional arbitrariamente aplicable (RRAA): cualquier relación se puede aplicar a cualquier par de cosas, si el contexto lo indica.',
      async ejecutar() {
        const datos = [
          ['coord', '«es»'],
          ['comp', '«vale más que»'],
          ['opo', '«es lo opuesto de»'],
          ['dist', '«es distinto de»'],
        ];
        const celdas = datos.map(([k, clave]) => {
          const r = redMarco(k);
          r.todo();
          return el('figure', { class: 'celda oculto' }, r.svg, el('figcaption', { class: 'celda__pie' }, el('strong', { text: REDES[k].nombre }), ` · ${clave}`));
        });
        diapo({ etiqueta: 'Cierre', titulo: 'Los mismos tres, cuatro redes', cuerpo: ['Los estímulos no cambiaron. Cambió la clave.'], extra: el('div', { class: 'cuadricula' }, celdas), clase: 'diapo--red diapo--cuadricula' });
        await revelar(celdas, '→ mostrar la siguiente red');
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'De Sidman a la RFT: los nombres nuevos',
      notas: 'Respuesta a la pregunta del paso 4: con las relaciones de no equivalencia, los nombres de Sidman no alcanzan. La RFT no los descarta: la simetría es el caso de la implicación mutua cuando la relación es de coordinación.',
      async ejecutar() {
        const filas = [
          ['Simetría: A = B → B = A', 'Más que → menos que', 'Implicación mutua'],
          ['Transitividad y equivalencia: A = B, B = C → A = C', 'Opuesto + opuesto → igual', 'Implicación combinatoria'],
          ['(no existía)', 'GLIP da puntos → SORN quita', 'Transformación de funciones'],
          ['Clase de equivalencia', 'Cuatro redes con los mismos estímulos', 'La coordinación es un marco entre varios'],
        ].map((f) => (ALUMNO ? f.map((x) => x.replace('GLIP', CFG.g).replace('SORN', CFG.m)) : f));
        const cabecera = el('div', { class: 'tabla3__fila tabla3__fila--cabecera' }, ['Sidman (equivalencia)', 'Lo que vimos hoy', 'RFT (cualquier marco)'].map((x) => el('span', { text: x })));
        const nodos = filas.map(([a, b, c]) => el('div', { class: 'tabla3__fila oculto' }, el('span', { text: a }), el('span', { text: b }), el('strong', { text: c })));
        const marco = rt('Cuando se cumplen las tres propiedades bajo una clave, hablamos de un **marco relacional**.', 'p', 'tabla3__marco oculto');
        diapo({ etiqueta: 'De Sidman a la RFT', titulo: 'Los nombres nuevos', extra: el('div', { class: 'tabla3' }, cabecera, nodos, marco), clase: 'diapo--red' });
        await revelar([...nodos, marco], '→ mostrar la siguiente fila');
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Relacionaron las mismas figuras con otras palabras: «vale más que», «es lo opuesto de» y «es distinto de». Después respondieron lo que nadie les enseñó.', 'Relacionaste las mismas figuras con otras palabras: «vale más que», «es lo opuesto de» y «es distinto de». Después respondiste lo que nadie te enseñó.'),
          significa: 'Cada palabra hizo derivar a su manera: «más que» volvió como «menos que», opuesto de opuesto dio igual, y con «distinto de» a veces **no se puede saber**. Los nombres de Sidman no alcanzan: la RFT habla de implicación mutua, implicación combinatoria y transformación de funciones, y de **familias de marcos relacionales**.',
          responde: '¿Es el lenguaje solo una red de «igualdades»? No. Respondemos con muchas relaciones distintas, y la red no está en las cosas: la pone la clave. Eso es **responder relacional arbitrariamente aplicable** (RRAA).',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Más familias de marcos',
      notas: 'Solo un mapa; no se explica ninguna. Aclara una confusión frecuente: «1 es menor que 10» es comparación; jerarquía es «los gatos son un tipo de mamífero».',
      async ejecutar() {
        const hoy = ['Coordinación', 'Comparación', 'Oposición', 'Distinción'].map((n) => el('li', { class: 'familia familia--hoy' }, el('strong', { text: n }), el('span', { text: 'Hoy' })));
        const luego = [
          ['Jerarquía', '«es parte de», «es un tipo de»', 'Laboratorio 08'],
          ['Temporales y condicionales', '«antes / después», «si… entonces»', 'Laboratorio 07'],
          ['Deícticos', '«yo / tú», «aquí / allí», «ahora / entonces»', 'Laboratorio 09'],
        ].map(([n, ej, lab]) => el('li', { class: 'familia' }, el('strong', { text: n }), el('span', { text: ej }), el('span', { class: 'familia__lab', text: lab })));
        diapo({
          etiqueta: 'Cierre',
          titulo: 'Más familias de marcos',
          cuerpo: ['Hoy vimos cuatro. Hay más.'],
          extra: [el('ul', { class: 'familias familias--hoy' }, hoy), el('ul', { class: 'familias familias--luego' }, luego), rt('«1 es menor que 10» es comparación. La jerarquía es «los gatos son un tipo de mamífero».', 'p', 'resumen-nota')],
          clase: 'diapo--red',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'En consulta: «hoy mal, mañana peor»',
      notas: 'El ejemplo A < B < C de tus diapositivas (rumiación y predicción). Es comparación combinada con un marco temporal. No profundices: se trabaja en la página 5.',
      async ejecutar() {
        const lineas = ['Hoy estoy mal.', 'Mañana voy a estar peor.', 'Y el mes que viene, peor que mañana.'].map((x) => el('p', { class: 'cierre-linea oculto', text: x }));
        diapo({ etiqueta: 'En consulta', titulo: 'La misma escalera, en consulta', extra: el('div', { class: 'cierre-lista' }, lineas) });
        await revelar(lineas, '→ siguiente frase');
        await esperarAvance('→ la escalera');
        const red = crearRed({
          ancho: 520,
          alto: 300,
          etiquetaAria: 'Escalera: hoy, mañana y el mes que viene, cada uno peor que el anterior',
          nodos: { hoy: { x: 260, y: 50, tipo: 'w', clave: 'hoy', r: 24 }, man: { x: 260, y: 150, tipo: 'w', clave: 'mañana', r: 24 }, mes: { x: 260, y: 250, tipo: 'w', clave: 'el mes que viene', r: 24 } },
          relaciones: [
            { id: 'a', de: 'man', a: 'hoy', tipo: 'ens', off: 14, rotulo: 'peor que', rx: -70, ry: 0 },
            { id: 'b', de: 'mes', a: 'man', tipo: 'ens', off: 14, rotulo: 'peor que', rx: -70, ry: 0 },
            { id: 'c', de: 'mes', a: 'hoy', tipo: 'der', curva: 130, off: -4, rotulo: 'peor que', rx: 130, ry: 0 },
          ],
        });
        const pie = el('p', { class: 'red-pie oculto', text: 'Nada de eso pasó aún. Y ya duele hoy.' });
        diapo({ etiqueta: 'En consulta', titulo: 'Hoy mal. Mañana peor. El mes que viene, peor todavía.', extra: el('div', { class: 'red-marco red-marco--crel red-marco--angosta' }, red.svg, pie), clase: 'diapo--red' });
        await esperarAvance('→ lo que se enseñó');
        red.mostrar('a', 'b');
        await esperarAvance('→ lo que se derivó');
        red.mostrar('c');
        await esperarAvance('→ lo que pasa hoy');
        pie.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Adelanto: la función viaja según la relación',
      fase: 'adelanto',
      notas: 'Un gancho breve hacia el laboratorio 04 (transformación de funciones). La clase responde y marcas la opción que diga la mayoría. No lo comentes ni lo expliques aquí.',
      async ejecutar() {
        const opciones = [...barajar([{ id: 'miedo', texto: 'miedo' }, { id: 'calma', texto: 'calma' }]), NS];
        const r = await presentarEnsayo({
          etiqueta: 'Adelanto · Laboratorio 04',
          total: 1,
          hecho: 0,
          marco: [frase3(['#m', 'da miedo', '.'], 'frase3--fija'), frase3(['#g', 'es lo opuesto de', '#m', '.'], 'frase3--fija')],
          pregunta: frase3(['¿Qué sientes ante', '#g', '?'], 'frase3--grande'),
          opciones,
        });
        estado.registro.push({ fase: 'adelanto', tipo: 'adelanto', partes: [`¿Qué sientes ante ${CFG.g}?`], eleccion: r.eleccion, texto: opciones.find((o) => o.id === r.eleccion).texto, correcta: '', consistente: null, latencia: Math.round(r.latencia) });
        r.boton.classList.add('opcion--elegida');
        await esperar(500);
        diapo({ etiqueta: 'Adelanto · Laboratorio 04', titulo: 'La función viaja según la relación', cuerpo: ['Lo veremos en el laboratorio 04.'] });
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

  const nombreParte = (p) => p.parte;
  const pastillas = [];
  function dibujarBarraPasos() {
    const grupos = [];
    PASOS.forEach((p, i) => {
      let g = grupos.find((x) => x.parte === nombreParte(p));
      if (!g) grupos.push((g = { parte: nombreParte(p), pasos: [] }));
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
    const parteActual = nombreParte(PASOS[actual]);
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
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · 1 2 3 elegir · F pantalla completa · N notas · R reiniciar · Esc cerrar' }),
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
          el('p', { class: 'esc-notas__rotulo', text: `Notas para ti · ${nombreParte(p)}` }),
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
  const supuestos = () =>
    Object.fromEntries(
      Object.entries(ENSAYOS).map(([fase, lista]) => [fase, lista.map((e) => ({ tipo: e.tipo, partes: e.partes, eleccion: e.correcta, texto: textoElegido(e, e.correcta), correcta: textoElegido(e, e.correcta), consistente: true }))]),
    );

  function irA(i) {
    abortarTodo();
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
    const fasesPosteriores = new Set(PASOS.slice(i).map((p) => p.fase).filter(Boolean));
    estado.registro = estado.registro.filter((r) => !fasesPosteriores.has(r.fase));
    const sup = supuestos();
    for (const p of PASOS.slice(0, i)) {
      if (!sup[p.fase] || estado.registro.some((r) => r.fase === p.fase)) continue;
      for (const e of sup[p.fase]) estado.registro.push({ fase: p.fase, ...e, latencia: 0, supuesto: true });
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
